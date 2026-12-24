#!/usr/bin/env python3
"""Places every voice line on the clock. Reads voice/lines.json and voice/mp3, writes audio/T.json and audio/voice.wav.

usage: timeline.py [VOICE_DIR]     needs numpy and ffmpeg
Silence at both ends of each file is cut; GAP is the pause before each line (room for the action).
"""
import json, os, subprocess, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE); SR = 48000
src = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'voice', 'mp3')
GAP = dict(a01=.12, a02=.12, a03=.60, a04=.10, a05=.45, a06=.10, a07=.40, a08=.12, a09=.40, a10=.45, a11=.45, a12=.12, a13=.18,
           a14=.35, a15=.70, a16=.55, a17=.25, a18=.12, a19=.45, a20=.35, a21=.40, a22=.55, a23=.15)
TAIL = 1.7
lines = json.load(open(os.path.join(ROOT, 'voice', 'lines.json')))['lines']

def load(p):
    raw = subprocess.run(['ffmpeg', '-nostdin', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).astype(np.float64)

def find(i):
    for e in ('mp3', 'wav'):
        p = os.path.join(src, i + '.' + e)
        if os.path.exists(p): return p
    sys.exit('No voice file for ' + i)

t, out, clips = 0.0, [], []
for ln in lines:
    a = load(find(ln['id'])); w = int(.02 * SR)
    env = np.sqrt(np.convolve(a * a, np.ones(w) / w, 'same')); on = np.where(env > max(.004, env.max() * .035))[0]
    i0, i1 = max(0, on[0] - int(.03 * SR)), min(len(a), on[-1] + int(.07 * SR)); c = a[i0:i1].copy()
    loud = env[on]; c *= .11 / np.sqrt((loud ** 2).mean())
    f = int(.008 * SR); c[:f] *= np.linspace(0, 1, f); c[-f:] *= np.linspace(1, 0, f)
    t += GAP.get(ln['id'], .3); out.append(dict(id=ln['id'], who=ln['character'], s=round(t, 3), e=round(t + len(c) / SR, 3), src0=round(i0 / SR, 3), text=ln['text'])); clips.append((t, c)); t += len(c) / SR
end = round(t + TAIL, 2); v = np.zeros(int(end * SR) + 1)
for t0, c in clips: i = int(t0 * SR); v[i:i + len(c)] += c
v = np.tanh(v / .9) * .9
json.dump(dict(end=end, lines=out), open(os.path.join(HERE, 'T.json'), 'w'), indent=1)
with wave.open(os.path.join(HERE, 'voice.wav'), 'wb') as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(v, -1, 1) * 32767).astype('<i2').tobytes())
print('timeline', end, 's,', len(out), 'lines, speaking', round(sum(o['e'] - o['s'] for o in out), 1), 's')
