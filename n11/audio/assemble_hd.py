# final assembly for any size: render/<scene>/f_####.png -> graded frames -> two MP4s (with and without captions) piped
# straight into ffmpeg (no full-size frames on disk), with the mastered mix (audio/mix_master.wav, -14 LUFS).
# Small copies of every captioned frame go to seq/ for the glitch check and the contact sheet.
# usage: OW=1080 OH=1920 assemble_hd.py OUT_BASENAME   (writes OUT.mp4 and OUT-no-captions.mp4)
import os, sys, json, glob, subprocess, numpy as np
from PIL import Image, ImageDraw, ImageFont
CJ = os.environ["CJ"]; FPS = int(os.environ.get("FPS", 20)); OUT = sys.argv[1]
W, H = int(os.environ.get("OW", 720)), int(os.environ.get("OH", 1280)); K = W / 720
FONT = os.environ.get("FONT", "/usr/share/fonts/opentype/inter/Inter-ExtraBold.otf")
words = json.load(open(f"{CJ}/audio/words.json"))
SMALL = {"a", "the", "of", "at", "to", "his", "her", "an", "in", "he", "it", "on", "so", "and", "or", "we"}
CAPS = []
for lid, ws in words.items():
    end = ws[-1][1]; ws = ws[:-1]; i = 0
    while i < len(ws):
        txt, t0 = ws[i]; j = i + 1
        while txt.split()[-1].lower() in SMALL and j < len(ws) and len(txt.split()) < 3: txt += " " + ws[j][0]; j += 1
        t1 = ws[j][1] if j < len(ws) else end + 0.1
        CAPS.append((t0, t1 - 0.01, txt)); i = j
fnt = {}
def font(sz):
    if sz not in fnt: fnt[sz] = ImageFont.truetype(FONT, sz)
    return fnt[sz]
yy, xx = np.mgrid[0:H, 0:W].astype(np.float32); r = np.hypot(xx - W / 2, yy - H / 2) / np.hypot(W / 2, H / 2)
VIG = (0.82 + 0.18 * np.cos(np.pi / 2.2 * r) ** 2)[..., None]; del yy, xx, r
def grade(im):
    a = np.asarray(im, np.float32); y = a.mean(2, keepdims=True)
    a = y + (a - y) * 1.12; a = (a - 128) * 1.05 + 132; a = a * VIG
    return Image.fromarray(a.clip(0, 255).astype(np.uint8))
def caption(im, t):
    for a, b, s in CAPS:
        if a <= t <= b:
            u = (t - a) / 0.1; sz = int(40 * K * (0.85 + 0.15 * min(1, u)))
            im = im.copy(); d = ImageDraw.Draw(im); f = font(sz)
            x0, y0, x1, y1 = d.textbbox((0, 0), s, font=f); x = (W - (x1 - x0)) / 2 - x0; y = H * 0.70 - (y1 - y0) / 2 - y0
            d.text((x, y), s, font=f, fill=(255, 255, 255), stroke_width=max(2, round(4 * K)), stroke_fill=(0, 0, 0))
    return im
sys.path.insert(0, f"{CJ}/audio"); from timeline import SEG
fs = [f"{CJ}/render/{n}/f_{f:04d}.png" for n, a, b in SEG for f in range(a, b + 1)]
miss = [p for p in fs if not os.path.exists(p)]
if miss: sys.exit(f"missing {len(miss)} frames, first {miss[0]}")
os.makedirs(f"{CJ}/seq", exist_ok=True)
for p in glob.glob(f"{CJ}/seq/*.png"): os.remove(p)
def enc(o):
    return subprocess.Popen(["ffmpeg", "-v", "error", "-y", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
                             "-i", f"{CJ}/audio/mix_master.wav", "-map", "0:v", "-map", "1:a", "-c:v", "libx264", "-preset", os.environ.get("PRESET", "slow"),
                             "-crf", os.environ.get("CRF", "18"), "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "192k", "-ar", "44100", "-shortest",
                             "-movflags", "+faststart", o], stdin=subprocess.PIPE)
pc, pn = enc(OUT + ".mp4"), enc(OUT + "-no-captions.mp4")
for i, p in enumerate(fs):
    g = grade(Image.open(p).convert("RGB").resize((W, H), Image.LANCZOS)); c = caption(g, i / FPS)
    pn.stdin.write(g.tobytes()); pc.stdin.write(c.tobytes())
    c.resize((180, 320), Image.LANCZOS).save(f"{CJ}/seq/s_{i:04d}.png")
    if i % 200 == 0: print("frame", i, "of", len(fs), flush=True)
for p_ in (pc, pn):
    p_.stdin.close()
    if p_.wait() != 0: sys.exit("ffmpeg failed")
print("wrote", OUT + ".mp4", "and", OUT + "-no-captions.mp4")
