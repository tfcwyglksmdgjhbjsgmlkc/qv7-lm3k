# One episode: the soldier who kept fighting for 29 years. Music and sound, all synthesized; voices.py lays the voices on top.
# A tense jungle pulse for the hook, a solemn drum for the orders, a plane's roar, a lonely flute-like line for the years,
# a light, cheeky pluck for the backpacker, and a warm swell for the end.
import os, sys
A = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, A)
from timeline import END, TITLE
os.environ['DUR'] = f'{END:.2f}'
from sndlib import *
TT = TITLE[0]
# ================================================================== music
# the hook: a low pulse, dark strings, a hit on "twenty-nine more years"
strings(0.0, 6.6, [38, 45, 50], 0.3, 700, 0.3, 0.4)
for k, tt in enumerate(np.arange(0.2, 6.4, 0.5)): timp(tt, 0.16 + 0.015 * k, 38)
timp(4.6, 0.5, 33); brass(4.6, 1.6, [38, 45, 50], 0.32)
# his orders, 1945: a slow military drum and a held brass chord
for k, tt in enumerate(np.arange(6.8, 13.8, 0.5)): put(sfx, tt, lpf(noise(0.12), 2400) * np.exp(-tk_(0.12) * 35), 0.1 + 0.05 * (k % 2 == 0))   # snare
strings(6.8, 13.9, [43, 50, 55, 59], 0.22, 900, 0.6, 0.4)
brass(10.6, 3.0, [43, 47, 50], 0.22)
# the leaflets: a bright string swell as they fall, then a sour hit on "a trick"
strings(14.0, 16.8, [62, 66, 69, 74], 0.18, 2200, 0.4, 0.3)
for m, tt in ((86, 15.0), (88, 15.3), (91, 15.6)): mbox(m, tt, 0.14, 0.3)
timp(16.9, 0.35, 35); brass(16.9, 1.2, [42, 45, 48], 0.25)
# the years: a lonely, slow line over a soft drone
strings(19.5, 27.7, [40, 47, 52], 0.2, 600, 0.8, 0.8)
for m, tt in ((64, 19.9), (62, 21.0), (59, 22.1), (57, 23.9), (55, 25.0), (52, 26.2)): piano(m, tt, 1.4, 0.16, 0.0)
timp(26.8, 0.3, 40)
# 1974, the backpacker: a light, cheeky pluck, a comic beat on each of his three things
for k, tt in enumerate(np.arange(28.0, 35.5, 0.42)): pluck([60, 67, 64, 67][k % 4], tt, 0.3, 0.12, 0.1)
for m, tt in ((79, 31.0), (83, 32.5), (86, 34.3)): mbox(m, tt, 0.2, 0.25)
timp(35.9, 0.5, 33); strings(35.9, 40.8, [41, 48, 53], 0.25, 900, 0.1, 0.5)   # out of the dark
# the commander comes: warm strings, the salute, then a big warm swell into the title
strings(41.0, 46.6, [48, 55, 60, 64], 0.24, 1300, 0.6, 0.4)
timp(44.0, 0.3, 36)
strings(46.6, END, [41, 48, 53, 57, 60, 65], 0.32, 1700, 0.8, 1.6)
for m, tt in ((72, 46.9), (74, 47.6), (77, 48.4), (76, 49.3), (72, 50.2)): piano(m, tt, 1.4, 0.2, 0.1)
timp(TT, 0.5, 29); brass(TT, 2.2, [41, 45, 48, 53], 0.36)
# ================================================================== sound
# the jungle by day: insects, birds, the creek
def jungle_bed(t0, t1, g=1.0):
    d = t1 - t0; tk = tk_(d)
    put(sfx, t0, hpf(noise(d), 5500) * (0.6 + 0.4 * np.abs(np.sin(2 * np.pi * 9 * tk))) * env(len(tk), 0.3, 0.3), 0.014 * g)
    birds(t0 + 0.2, t1 - 0.3, 0.02 * g)
    put(sfx, t0, lpf(noise(d), 1100) * env(len(tk), 0.3, 0.3), 0.035 * g)
jungle_bed(0.0, 6.7); jungle_bed(14.0, 19.45); jungle_bed(19.45, 27.85); jungle_bed(40.95, END)
# the hook: two rifle shots crack through the jungle, birds scatter, he works the bolt
def gunshot(t, g=1.0):
    tk = tk_(0.9); crack = hpf(noise(0.9), 1800) * np.exp(-tk * 55); body = lpf(noise(0.9), 700) * np.exp(-tk * 9)
    put(sfx, t, crack * 0.9 + body * 0.8, 0.55 * g); boom(t, 0.35 * g)
    put(sfx, t + 0.18, lpf(noise(0.9), 1200) * np.exp(-tk * 5), 0.05 * g)       # the echo off the trees
for st in (0.15, 1.65): gunshot(st); click(st + 0.55, 0.12); click(st + 0.7, 0.1)
birds(0.3, 1.8, 0.06); rustle(0.2, 1.2, 0.09); click(3.3, 0.08)
# one continuous take: a whoosh carries each camera whip between scenes
for tt, up in ((6.55, True), (13.85, True), (19.3, False), (40.8, False)): whoosh(tt, 0.4, 0.22, up)
whoosh(27.4, 0.6, 0.2); rumble(27.5, 28.4, 0.12, 400)                                # diving into the fire and out of another
# the beach: waves and wind
d = 14.0 - 6.7; put(sfx, 6.7, lpf(noise(d), 700) * (0.6 + 0.4 * np.sin(2 * np.pi * 0.18 * tk_(d))) * env(int(d * SR), 0.3, 0.3), 0.12)
for tt in (8.7,): step(tt, 0.12); click(tt + 0.05, 0.06)                       # the salute: heels together
# the plane: a rising, passing propeller roar
d = 3.6; tk = tk_(d); x = lpf(noise(d), 500) + 0.5 * np.sin(2 * np.pi * (55 + 10 * tk) * tk) * (1 + 0.5 * np.sin(2 * np.pi * 22 * tk))
put(sfx, 14.0, x * np.sin(np.pi * tk / d) ** 2, 0.35)
rustle(15.2, 1.4, 0.06); rustle(16.6, 0.3, 0.08); rustle(18.3, 0.4, 0.1)    # paper fluttering, caught, crumpled
# the camp: a crackling fire, the letter burns
def crackle(t0, t1, g):
    for tt in np.arange(t0, t1, 0.09): click(tt + rng.uniform(0, 0.08), g * rng.uniform(0.3, 1.0))
    d = t1 - t0; put(sfx, t0, lpf(noise(d), 400) * env(int(d * SR), 0.3, 0.3), g * 0.8)
crackle(19.45, 27.85, 0.05); whoosh(22.85, 0.5, 0.08)
for k, tt in enumerate(np.arange(26.0, 26.9, 0.42)): step(tt, 0.1, 0.1)
# the night: crickets, the fire, his footsteps out of the dark
d = 40.95 - 27.85; tk = tk_(d); put(sfx, 27.85, hpf(noise(d), 4000) * (np.sin(2 * np.pi * 14 * tk) > 0.6) * env(len(tk), 0.4, 0.4), 0.02)
crackle(27.85, 40.95, 0.045)
for k, tt in enumerate(np.arange(34.7, 36.7, 0.5)): step(tt, 0.14, 0.4 - 0.15 * k)
click(36.0, 0.1)
# the commander: a paper unfolds, the salute, the rifle handed over
rustle(41.1, 0.5, 0.07); step(44.3, 0.1); click(44.35, 0.06); clank(47.1, 0.08)
boom(TT, 0.15)
# ================================================================== gentle fade at the end
fade = np.ones(N); fade[int((END - 0.9) * SR):] = np.linspace(1, 0, N - int((END - 0.9) * SR)); mus *= fade[:, None]; sfx *= fade[:, None]
pk = max(1e-9, np.abs(mus).max(), np.abs(sfx).max())
sf.write(f'{A}/music.wav', (mus / pk * 0.8).astype(np.float32), SR)
sf.write(f'{A}/sfx.wav', (sfx / pk * 0.8).astype(np.float32), SR)
print('stems written', END)
