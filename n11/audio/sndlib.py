# Josephine Cochrane short: score + sound effects (all synthesized), then the Cartesia voices on top
import numpy as np, soundfile as sf, json
import os
SR = 44100; D = float(os.environ.get("DUR", 58.1)); N = int(SR * D); rng = np.random.default_rng(11)
mus = np.zeros((N, 2)); sfx = np.zeros((N, 2)); vo = np.zeros(N)
def env(n, a, r):
    e = np.ones(n); a = int(a * SR); r = int(r * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[n - r:] *= np.linspace(1, 0, r)
    return e
def put(buf, t, x, gain=1.0, pan=0.0):
    i = int(t * SR)
    if i >= N: return
    x = x[: N - i]
    if buf.ndim == 1: buf[i:i + len(x)] += x * gain
    else: buf[i:i + len(x), 0] += x * gain * (1 - pan); buf[i:i + len(x), 1] += x * gain * (1 + pan)
def onepole(x, a):
    y = np.empty_like(x); s = 0.0
    for i in range(len(x)): s += a * (x[i] - s); y[i] = s
    return y
def lpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (f / cut) ** 4); return np.fft.irfft(X, len(x))
def hpf(x, cut):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR); X *= 1 / (1 + (cut / np.maximum(f, 1)) ** 4); return np.fft.irfft(X, len(x))
def noise(d): return rng.standard_normal(int(d * SR))
def tone(fr, d, wave='sine'):
    t = np.arange(int(d * SR)) / SR
    if wave == 'saw': return 2 * ((t * fr) % 1) - 1
    if wave == 'tri': return 2 * np.abs(2 * ((t * fr) % 1) - 1) - 1
    return np.sin(2 * np.pi * fr * t)
def note(m): return 440 * 2 ** ((m - 69) / 12)
def tk_(d): return np.arange(int(d * SR)) / SR
# ---------------- sound effects
def whoosh(t, d, gain=0.35, up=True):
    x = noise(d); n = len(x); X = np.zeros(n)
    for j, seg in enumerate(np.array_split(np.arange(n), 24)):
        c = 300 + 3800 * ((j / 24) if up else (1 - j / 24)); X[seg] = lpf(x, c)[seg]
    put(sfx, t, X * np.sin(np.linspace(0, np.pi, n)) ** 2, gain, 0.4 if up else -0.4)
def boom(t, g=1.0):
    d = 3.5; tk = tk_(d)
    x = lpf(noise(d), 180) * np.exp(-tk * 1.4) * 3 + np.sin(2 * np.pi * (38 + 40 * np.exp(-tk * 6)) * tk) * np.exp(-tk * 2)
    x += hpf(noise(d), 2000) * np.exp(-tk * 6) * 0.5; put(sfx, t, x, 0.55 * g)
def thud(t, g=0.5): tk = tk_(0.4); put(sfx, t, (np.sin(2 * np.pi * 70 * tk) + lpf(noise(0.4), 300)) * np.exp(-tk * 14), g)
def step(t, g=0.18, pan=0): tk = tk_(0.12); put(sfx, t, lpf(noise(0.12), 900) * np.exp(-tk * 40), g, pan)
def cough(t, g=0.35, pan=0):
    for k in range(3):
        tk = tk_(0.16); x = lpf(noise(0.16), 1400) * np.exp(-tk * 18) * (1 + np.sin(2 * np.pi * 140 * tk)); put(sfx, t + k * 0.24, x, g * (1 - k * 0.2), pan)
def drip(t): tk = tk_(0.2); put(sfx, t, np.sin(2 * np.pi * (900 + 1200 * np.exp(-tk * 40)) * tk) * np.exp(-tk * 30), 0.05, rng.uniform(-0.6, 0.6))
def hiss(t0, t1, g): x = hpf(lpf(noise(t1 - t0), 5000), 1500) * env(int((t1 - t0) * SR), 0.4, 0.6); put(sfx, t0, x, g)
def rumble(t0, t1, g, cut=250): x = lpf(noise(t1 - t0), cut) * env(int((t1 - t0) * SR), 0.4, 0.6); put(sfx, t0, x, g)
def crowd(t0, t1, g):
    d = t1 - t0; x = np.zeros(int(d * SR))
    for k in range(10): x += lpf(noise(d), 700) * (0.6 + 0.4 * np.sin(2 * np.pi * rng.uniform(0.3, 1.2) * np.arange(len(x)) / SR + k))
    put(sfx, t0, x * env(len(x), 0.5, 0.7) / 10, g)
def clap(t0, t1, g):
    for k in range(int((t1 - t0) * 45)):
        tt = t0 + rng.uniform(0, t1 - t0); tk = tk_(0.05); put(sfx, tt, hpf(noise(0.05), 900) * np.exp(-tk * 90), g, rng.uniform(-0.7, 0.7))
def bell(t, g=0.2):
    tk = tk_(2.5); x = sum(np.sin(2 * np.pi * f * tk) * a for f, a in ((880, 1), (1320, 0.5), (2210, 0.3))) * np.exp(-tk * 2.2); put(sfx, t, x, g)
def click(t, g=0.3): tk = tk_(0.05); put(sfx, t, hpf(noise(0.05), 2500) * np.exp(-tk * 120), g)
def ding(t, g=0.25): tk = tk_(1.2); put(sfx, t, (np.sin(2 * np.pi * 1568 * tk) + 0.4 * np.sin(2 * np.pi * 2350 * tk)) * np.exp(-tk * 4), g)
def flashpop(t, g=0.3):  # old magnesium flash: pop + fizz
    tk = tk_(0.5); put(sfx, t, (hpf(noise(0.5), 1200) * np.exp(-tk * 12) + lpf(noise(0.5), 400) * np.exp(-tk * 40) * 2), g, rng.uniform(-0.3, 0.3))
def screech(t, d, g=0.15, f0=2300):
    tk = tk_(d); fr = f0 + 220 * np.sin(2 * np.pi * 9 * tk) - 500 * tk / d
    x = np.sin(2 * np.pi * np.cumsum(fr) / SR) + 0.3 * hpf(noise(d), 3000); put(sfx, t, x * env(len(x), 0.03, 0.25), g)
def horn(t, d, fs, g=0.04, pan=0.4): x = sum(tone(f, d, 'saw') for f in fs) * env(int(d * SR), 0.01, 0.08); put(sfx, t, lpf(x, 2200), g, pan)
def shimmer(t, g=0.12):
    for i, f in enumerate((2093, 2637, 3136, 4186)): tk = tk_(1.5); put(sfx, t + i * 0.04, np.sin(2 * np.pi * f * tk) * np.exp(-tk * 3), g / 2)
def clank(t, g=0.3):
    tk = tk_(0.9); x = sum(np.sin(2 * np.pi * f * tk) * a for f, a in ((310, 1), (697, 0.6), (1181, 0.4))) * np.exp(-tk * 6) + lpf(noise(0.9), 500) * np.exp(-tk * 20)
    put(sfx, t, x, g)


# ---------------- instruments
def pluck(m, t, d=0.6, g=0.3, pan=0.0, bright=1.0):
    tk = tk_(d); f = note(m); x = sum(np.sin(2 * np.pi * f * k * tk) * (bright ** (k - 1)) / k for k in range(1, 6))
    put(mus, t, x * np.exp(-tk * 7) * env(len(tk), 0.004, 0.05), g * 0.25, pan)
def mbox(m, t, g=0.3, pan=0.0):
    tk = tk_(2.0); f = note(m); x = np.sin(2 * np.pi * f * tk) + 0.25 * np.sin(2 * np.pi * f * 3.01 * tk) * np.exp(-tk * 6)
    put(mus, t, x * np.exp(-tk * 2.2) * env(len(tk), 0.003, 0.2), g * 0.22, pan)
def piano(m, t, d=1.2, g=0.3, pan=0.0):
    tk = tk_(d); f = note(m); x = sum(np.sin(2 * np.pi * f * k * (1 + 0.0004 * k * k) * tk) * np.exp(-tk * (2 + k)) / k ** 1.3 for k in range(1, 7))
    put(mus, t, x * env(len(tk), 0.003, 0.15), g * 0.3, pan)
def brass(t, d, chord, g=0.3):
    x = np.zeros(int(d * SR))
    for m in chord:
        for det in (-0.15, 0.15): x += tone(note(m) * (1 + det / 100), d, 'saw')
    tk = tk_(d); x = lpf(x, 2600) * env(len(x), 0.06, 0.35) * (0.8 + 0.2 * np.exp(-tk * 3)); put(mus, t, x, g * 0.05)
def timp(t, g=0.4, m=41):
    tk = tk_(1.6); x = np.sin(2 * np.pi * note(m) * (1 + 0.06 * np.exp(-tk * 12)) * tk) * np.exp(-tk * 2.5) + lpf(noise(1.6), 200) * np.exp(-tk * 18) * 0.6
    put(mus, t, x, g)
def roll(t0, t1, g=0.12, m=41):
    for k in range(int((t1 - t0) * 16)): tt = t0 + k / 16; timp(tt, g * (0.4 + 0.6 * (tt - t0) / (t1 - t0)), m)
def strings(t0, t1, chord, g, cut=1600, a=0.6, r=0.8):
    d = t1 - t0; x = np.zeros(int(d * SR)); tk = tk_(d)
    for m in chord:
        for det in (-0.2, 0.0, 0.2): x += tone(note(m) * (1 + det / 100) * (1 + 0.002 * np.sin(2 * np.pi * 5.2 * tk)), d, 'saw')
    put(mus, t0, lpf(x, cut) * env(len(x), a, r), g * 0.03)
F_, Bb, C7, Dm, Gm, Am = [53, 57, 60], [46, 50, 53], [48, 52, 55, 58], [50, 53, 57], [43, 46, 50], [45, 48, 52]
def waltz(t0, t1, bpm, chords, g=0.3, melody=None):
    b = 60 / bpm; t = t0; i = 0
    while t < t1 - 0.05:
        c = chords[i % len(chords)]
        pluck(c[0] - 12, t, 0.7, g * 1.2, -0.2)
        for k in (1, 2):
            if t + k * b < t1: [pluck(m, t + k * b, 0.35, g * 0.55, 0.25) for m in c]
        t += 3 * b; i += 1
    if melody:
        for (bt, m, ln) in melody:
            if t0 + bt * b < t1: piano(m, t0 + bt * b, ln * b + 0.4, g * 1.1, 0.1)

# ---------------- sound effects
def scrub(t0, t1, g=0.08):
    for tt in np.arange(t0, t1, 0.32): tk = tk_(0.25); put(sfx, tt, hpf(lpf(noise(0.25), 3500), 600) * np.sin(np.linspace(0, np.pi, len(tk))), g, -0.3)
def slosh(t, g=0.12): tk = tk_(0.6); put(sfx, t, lpf(noise(0.6), 900) * np.exp(-tk * 6) * (1 + 0.5 * np.sin(2 * np.pi * 7 * tk)), g, -0.3)
def shatter(t, g=0.6):
    tk = tk_(1.4); put(sfx, t, (hpf(noise(1.4), 2500) * np.exp(-tk * 9) + lpf(noise(1.4), 600) * np.exp(-tk * 30) * 1.5), g)
    for k in range(26): f = rng.uniform(2500, 6500); tt = t + rng.uniform(0, 0.7); tq = tk_(0.25); put(sfx, tt, np.sin(2 * np.pi * f * tq) * np.exp(-tq * 30), 0.06, rng.uniform(-0.8, 0.8))
def chink(t, g=0.18): tk = tk_(0.5); put(sfx, t, (np.sin(2 * np.pi * 3400 * tk) + 0.6 * np.sin(2 * np.pi * 5100 * tk)) * np.exp(-tk * 18) + hpf(noise(0.5), 3000) * np.exp(-tk * 60), g)
def tick(t, g=0.05): tk = tk_(0.04); put(sfx, t, hpf(noise(0.04), 3000) * np.exp(-tk * 150), g, 0.5)
def rustle(t, d=0.6, g=0.1): x = hpf(noise(d), 2500) * env(int(d * SR), 0.05, 0.2) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 6 * tk_(d)))); put(sfx, t, x, g)
def tap(t, g=0.2): tk = tk_(0.2); put(sfx, t, (np.sin(2 * np.pi * 1900 * tk) * np.exp(-tk * 40) + lpf(noise(0.2), 1500) * np.exp(-tk * 50)), g, 0.2)
def squeak(t, d=0.35, g=0.05): screech(t, d, g, 1700)
def ratchet(t0, t1, r0, r1, g=0.12):
    t = t0
    while t < t1: click(t, g); t += 1 / (r0 + (r1 - r0) * (t - t0) / (t1 - t0))
def creak(t, d=0.7, g=0.06):
    tk = tk_(d); fr = 240 + 60 * np.sin(2 * np.pi * 1.3 * tk); x = np.sign(np.sin(2 * np.pi * np.cumsum(fr) / SR)) * (0.5 + 0.5 * np.abs(np.sin(2 * np.pi * 23 * tk)))
    put(sfx, t, lpf(x, 1800) * env(len(x), 0.08, 0.2), g)
def splash(t, g=0.12): tk = tk_(0.5); put(sfx, t, lpf(noise(0.5), 2500) * np.exp(-tk * 9), g, rng.uniform(-0.5, 0.5))
def birds(t0, t1, g=0.03):
    for tt in np.arange(t0, t1, 1.3):
        for k in range(3): tq = tk_(0.09); put(sfx, tt + rng.uniform(0, 0.6) + k * 0.11, np.sin(2 * np.pi * (3200 + 900 * np.sin(2 * np.pi * 14 * tq)) * tq) * env(len(tq), 0.01, 0.04), g, 0.6)
