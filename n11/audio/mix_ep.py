# episode mix: Cartesia voices at their timeline slots + synthesized sound effects only (no music; lal adds music).
# Writes mix.wav and words.json (word start times for the captions).
import os; os.environ["DUR"] = "68.2"
import numpy as np, soundfile as sf, json
from sndlib import *
CJ = os.environ["CJ"]; T = json.load(open(f"{CJ}/audio/T.json")); info = json.load(open(f"{CJ}/vo/info.json"))
words = {}
for lid, t0 in T.items():
    a, sr = sf.read(f"{CJ}/vo/{lid}.wav"); put(vo, t0, a, 1.0)
    hop = SR // 100; env_ = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)]); env_ /= env_.max()
    ce = np.cumsum(env_ > 0.06); ce = ce / ce[-1]
    ws = info[lid]["text"].split()
    wl = np.array([max(2, len(w.strip('.,?!'))) + (6 if '-' in w else 0) for w in ws], float); cw = np.concatenate([[0], np.cumsum(wl)[:-1]]) / wl.sum()
    words[lid] = [[w, round(t0 + int(np.searchsorted(ce, c + 1e-6)) / 100, 3)] for w, c in zip(ws, cw)] + [["", round(t0 + len(a) / SR, 3)]]
json.dump(words, open(f"{CJ}/audio/words.json", "w"), indent=0)
def crack(t, g=0.9):
    d = 0.5; tk = tk_(d); x = hpf(noise(d), 1500) * np.exp(-tk * 9) * (1 + np.sign(np.sin(2 * np.pi * 40 * tk)) * 0.5)
    put(sfx, t, x, 0.5 * g); boom(t + 0.05, 0.9 * g); rumble(t + 0.2, t + 2.6, 0.5 * g, 140)
def windbed(t0, t1, g0, g1, gain=0.45):
    d = t1 - t0; tk = tk_(d); x = lpf(noise(d), 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.35 * tk + 1.0)); g = np.interp(tk, [0, d], [g0, g1])
    put(sfx, t0, x * g * env(len(x), 0.3, 0.5), gain, -0.2)
    y = hpf(lpf(noise(d), 4000), 1200) * g * env(len(x), 0.3, 0.5); put(sfx, t0, y, gain * 0.27, 0.3)
def pop(t, g=0.25): tk = tk_(0.12); put(sfx, t, np.sin(2 * np.pi * (300 + 900 * tk / 0.12) * tk) * np.exp(-tk * 30), g)
# Levels (Dec 22: "Reduce volume from background and no music in it"): the voices lead clearly. The constant beds (wind,
# rumble) sit far under them, thunder and booms are brought down, the short story effects stay quieter than the voices, and
# nothing tonal or held (chimes, shimmers, hums) is used, so nothing can be heard as music. Each group is built on its own and
# scaled, then measured against the voices (printed below).
BED, HIT, FX = float(os.environ.get("BED", 0.16)), float(os.environ.get("HIT", 0.09)), float(os.environ.get("FX", 0.18))
def take():
    x = sfx.copy(); sfx[:] = 0; return x
# beds: the wind and the low rumble
windbed(0.0, 10.9, 0.25, 0.6); windbed(10.85, 30.3, 0.12, 0.12, 0.35)
windbed(30.25, 58.8, 0.5, 0.9, 0.5); windbed(58.6, 68.2, 0.15, 0.05, 0.3)
rumble(41.8, 47.0, 0.25, 90)
beds = take()
# hits: lightning cracks with their boom and roll
for st in (0.12, 3.85, 8.9): crack(st)
for st in (31.0, 33.9, 38.7, 43.6, 49.7): crack(st, 0.8)
hits = take()
# story effects
for t, gg in ((0.35, 0.09), (1.35, 0.07), (2.55, 0.05), (4.05, 0.06)): creak(t, 0.9, gg)
clank(0.18, 0.25); whoosh(2.75, 1.1, 0.4, up=True); whoosh(10.35, 0.9, 0.45, up=True)
for k in range(5): step(13.7 + k * 0.42, 0.22, 0.3)                       # the boss strides in
hiss(20.3, 22.0, 0.08)                                                    # spray paint
for k in range(5): step(22.25 + k * 0.4, 0.14, -0.3); step(22.55 + k * 0.4, 0.14, 0.3)
flashpop(26.0, 0.25)                                                      # a tourist's photo
pop(27.35, 0.3)                                                           # the bow
whoosh(29.9, 0.8, 0.45, up=True)
for t in np.arange(36.0, 41.8, 1.2): creak(t, 1.0, 0.07)                 # the building groans, lamps swing
chink(40.45, 0.25); splash(40.6, 0.2)                                     # coffee spills
for t in np.arange(42.0, 47.0, 1.5): creak(t, 1.2, 0.08)                 # the cables strain as the ball swings
whoosh(47.0, 1.0, 0.4, up=True)
whoosh(51.1, 0.9, 0.4, up=False)
for t in np.arange(52.0, 57.0, 1.5): creak(t, 1.0, 0.05)
whoosh(57.3, 1.0, 0.35, up=True); birds(59.2, 63.0, 0.02); whoosh(59.9, 1.0, 0.35, up=False)
for k in range(4): pop(63.7 + 0.25 * k, 0.25)
fx = take()
def db(x): return 20 * np.log10(np.sqrt(np.mean(x ** 2)) + 1e-12)
sfx[:] = beds * BED + hits * HIT + fx * FX
for nm_, g_ in (("beds", beds * BED), ("hits", hits * HIT), ("fx", fx * FX)): print(nm_, round(db(g_.mean(1)), 1), "dB rms,", round(20 * np.log10(np.abs(g_).max() + 1e-9), 1), "dB peak")
# measure: voices against everything else, in the speech and overall (RMS, dB)
sp = np.abs(vo) > 0; hop = SR // 10; act = np.array([np.sqrt(np.mean(vo[i:i + hop] ** 2)) for i in range(0, len(vo), hop)]) > 0.01
m = np.repeat(act, hop)[:len(vo)]; bg = sfx.mean(1)
print("voice", round(db(vo[m] * 0.9), 1), "dB | background under speech", round(db(bg[m]), 1), "dB | background between lines", round(db(bg[~m]), 1),
      "| loudest background moment", round(20 * np.log10(np.abs(bg).max()), 1), "dB peak")
out = sfx.copy(); out[:, 0] += vo * 0.9; out[:, 1] += vo * 0.9
out = np.tanh(out / 0.9) * 0.9
sf.write(f"{CJ}/audio/mix.wav", out, SR); print("peak", round(20 * np.log10(np.abs(out).max()), 1), "dB")
