#!/usr/bin/env python3
"""Original score, written and played by this file alone (no samples): a small 1900s street band.
Reads audio/T.json (timeline.py), writes audio/music.wav (stereo, 48 kHz). Every section starts and ends on the voice lines.

usage: music.py [OUT.wav]     needs numpy and scipy
"""
import json, os, sys, wave
import numpy as np
from scipy.signal import butter, fftconvolve, lfilter, sosfilt
HERE = os.path.dirname(os.path.abspath(__file__)); SR = 48000; TAU = 2 * np.pi
T = json.load(open(os.path.join(HERE, 'T.json'))); L = {l['id']: l for l in T['lines']}; END = T['end']; N = int(END * SR) + 1
rng = np.random.default_rng(12); dry = np.zeros((N + 4 * SR, 2)); wet = np.zeros((N + 4 * SR, 2))
hz = lambda m: 440 * 2 ** ((m - 69) / 12)
tt = lambda d: np.arange(int(d * SR)) / SR
def filt(x, f, kind='low', o=2): return sosfilt(butter(o, f, kind, fs=SR, output='sos'), x)
def env(d, a, r):   # attack, hold, release
    t = tt(d); return np.minimum(1, t / a) * np.minimum(1, np.maximum(0, (d - t)) / r)
def put(x, t, g, pan=0., rev=.25):
    i = max(0, int(t * SR)); x = x[:max(0, len(dry) - i)]; l, r = np.sqrt((1 - pan) / 2), np.sqrt((1 + pan) / 2)
    for b, k in ((dry, g), (wet, g * rev)): b[i:i + len(x), 0] += x * l * k; b[i:i + len(x), 1] += x * r * k

# ---- instruments: each returns one note ----
def piano(m, d, v=1.):
    f = hz(m); D = min(2.6, d + .5); t = tt(D); x = np.zeros(len(t))
    for det in (-.0011, .0013):                                            # two strings a hair apart: a bar-room upright
        for k in range(1, 13):
            fk = f * (1 + det) * k * np.sqrt(1 + .0004 * k * k)
            if fk > 11000: break
            x += np.sin(TAU * fk * t + k * 1.3) * np.exp(-t * (1.6 + .55 * k + f / 500)) / k ** (1.25 - .35 * v)
    x += filt(rng.standard_normal(len(t)), [1200, 4500], 'band') * np.exp(-t * 140) * .25
    return x * np.minimum(1, t / .002) * np.minimum(1, np.maximum(0, D - t) / .06) * np.where(t > d, np.exp(-(t - d) * 14), 1) * .4
def pluck(m, d, bright=.6, ring=.996):                                     # banjo / plucked strings
    P = SR / hz(m); n = int(P); D = min(1.6, d + .5); x = np.zeros(int(D * SR)); b = rng.uniform(-1, 1, n); x[:n] = bright * b + (1 - bright) * np.convolve(b, np.ones(5) / 5, 'same')
    fr = P - n; a = np.zeros(n + 2); a[0] = 1; a[n] = -ring * (1 - fr); a[n + 1] = -ring * fr
    y = lfilter([1], a, x); y = filt(y, 6500); t = tt(D)[:len(y)]; return y * np.exp(-t * 2.2) * np.minimum(1, np.maximum(0, D - t) / .05) * .55
def tuba(m, d, v=1.):
    d = max(.12, d); t = tt(d); f = hz(m) * (1 - .012 * np.exp(-t * 30)); p = TAU * np.cumsum(f) / SR
    x = sum(np.sin(k * p) * a * (1 - .5 * np.exp(-t * 40 / k)) for k, a in ((1, 1), (2, .55), (3, .32), (4, .15), (5, .07))); return x * env(d, .018, .06) * .42
def reed(m, d, v=1., vib=.004):                                            # clarinet
    d = max(.09, d); t = tt(d); p = TAU * np.cumsum(hz(m) * (1 + vib * np.sin(TAU * 5.4 * t) * np.minimum(1, t / .3))) / SR
    x = sum(np.sin(k * p) * a for k, a in ((1, 1), (2, .06), (3, .42), (4, .05), (5, .2), (7, .09), (9, .04)) if hz(m) * k < 12000); return x * env(d, .02, .045) * .3
def brass(m, d, v=1., slide=0.):                                           # cornet / trombone; slide in semitones over the note
    d = max(.1, d); t = tt(d); f = hz(m + slide * (t / d) ** 1.6) * (1 + .005 * np.sin(TAU * 5.6 * t) * np.minimum(1, t / .25)); p = TAU * np.cumsum(f) / SR
    x = sum(np.sin(k * p + .2 * k) * k ** -.95 * np.minimum(1, t / (.012 * k)) * np.exp(-k * .10 * (1.6 - v)) for k in range(1, 15) if hz(m) * k < 12000); return x * env(d, .02, .05) * .3
def bell(m, d, v=1.):                                                      # celesta / glockenspiel
    t = tt(1.8); f = hz(m); return (np.sin(TAU * f * t + 1.1 * np.exp(-t * 7) * np.sin(TAU * 4 * f * t)) * np.exp(-t * 3.2) + .25 * np.sin(TAU * 2.76 * f * t) * np.exp(-t * 11)) * np.minimum(1, t / .002) * np.minimum(1, (1.8 - t) / .1) * .35
def strings(m, d, v=1., trem=0):
    d = max(.2, d); t = tt(d); x = sum(np.sin(TAU * hz(m) * (1 + e) * k * t + 9 * e * 1e3 + k) / k for e in (-.004, -.0013, .0017, .0041) for k in range(1, 9) if hz(m) * k < 7000)
    x = x * (1 - trem * .45 * (1 + np.sin(TAU * 11 * t)) / 2); return x * env(d, min(.16, d / 3), min(.22, d / 3)) * .10
def snare(v=1.): t = tt(.16); return (filt(rng.standard_normal(len(t)), [900, 7500], 'band') * np.exp(-t * 32) + .5 * np.sin(TAU * 190 * t) * np.exp(-t * 45)) * .5 * v
def kick(v=1.): t = tt(.25); return np.sin(TAU * (52 * t + 5.5 * (1 - np.exp(-t * 28)))) * np.exp(-t * 15) * .8 * v
def block(v=1., f=1100): t = tt(.08); return np.sin(TAU * f * t) * np.exp(-t * 70) * .5 * v
def cymbal(d=1.4, v=1.): t = tt(d); return filt(rng.standard_normal(len(t)), 4200, 'high') * np.exp(-t * 4 / d) * .28 * v * np.minimum(1, (d - t) / .1)

# ---- the tune: 8 bars of 4 beats, (beat, length, note) ----
C4, Cs, D, Eb, E, F, Fs, G, Ab, A, Bb, B = range(60, 72); u = 12
TUNE = [[(0, .5, E+u), (.5, .25, G+u), (.75, .5, E+u), (1.25, .25, C4+u), (1.5, .5, A), (2, .25, C4+u), (2.25, .5, E+u), (2.75, .25, D+u), (3, .9, C4+u)],
        [(0, .5, Cs+u), (.5, .25, E+u), (.75, .5, G+u), (1.25, .25, E+u), (1.5, .5, Cs+u), (2, .5, A), (2.5, .5, B), (3, .9, Cs+u)],
        [(0, .5, Fs+u), (.5, .25, A+u), (.75, .5, Fs+u), (1.25, .25, D+u), (1.5, .5, C4+u), (2, .25, D+u), (2.25, .5, Fs+u), (2.75, .25, E+u), (3, .9, D+u)],
        [(0, .25, G), (.25, .25, A), (.5, .25, B), (.75, .5, D+u), (1.25, .25, F+u), (1.5, .5, D+u), (2, .5, B), (2.5, .25, C4+u), (2.75, .25, Cs+u), (3, .9, D+u)],
        [(0, .5, E+u), (.5, .25, G+u), (.75, .5, E+u), (1.25, .25, C4+u), (1.5, .5, A), (2, .25, C4+u), (2.25, .5, E+u), (2.75, .25, D+u), (3, .9, C4+u)],
        [(0, .5, E+u), (.5, .25, G+u), (.75, .5, Bb+u), (1.25, .25, G+u), (1.5, .5, E+u), (2, .25, F+u), (2.25, .5, A+u), (2.75, .25, F+u), (3, .9, C4+u)],
        [(0, .25, G+u), (.25, .25, E+u), (.5, .5, C4+u), (1, .25, E+u), (1.25, .5, G+u), (1.75, .25, F+u), (2, .25, D+u), (2.25, .5, B), (2.75, .25, D+u), (3, .9, F+u)],
        [(0, .5, E+u), (.5, .25, D+u), (.75, .25, B), (1, 1.2, C4+u), (2.5, .25, G), (2.75, .25, A), (3, .25, B), (3.25, .7, C4+u)]]
CH = [['C', 'C'], ['A7', 'A7'], ['D7', 'D7'], ['G7', 'G7'], ['C', 'C'], ['C7', 'F'], ['C', 'G7'], ['C', 'C']]
NOTES = dict(C=(48, [E, G, C4+u]), A7=(45, [E, G, Cs+u]), D7=(50, [Fs, A, C4+u]), G7=(43, [F, G, B]), C7=(48, [E, G, Bb]), F=(41, [F, A, C4+u]), Am=(45, [E, A, C4+u]), Dm=(50, [F, A, D+u]), E7=(40, [E, Ab, D+u]), Fm=(41, [F, Ab, C4+u]), G=(43, [G, B, D+u]), Cm=(48, [Eb, G, C4+u]), Edim=(40, [E, G, Bb]))
def bars(t0, t1, bpm, beats=4): n = max(1, round((t1 - t0) * bpm / 60 / beats)); return n, (t1 - t0) / n / beats
def pick(n): return list(range(8))[:n] if n in (1, 8) else ([0, 1, 2, 3, 4, 5, 6, 7] * 3)[:n - 2] + [6, 7] if n > 2 else [6, 7]
def rag(t0, t1, bpm, lead=(piano,), g=1., drums=1., banjo=0., up=0, last=None):
    """oom-pah left hand, syncopated tune on top"""
    n, b = bars(t0, t1, bpm)
    for k, q in enumerate(pick(n)):
        s = t0 + k * 4 * b
        for h in (0, 1):
            root, ch = NOTES[CH[q][h]]
            for j in (0, 1):
                bt = s + (h * 2 + j) * b
                if j == 0: put(tuba((root if h == 0 else root - 5 if root > 45 else root + 7) - 12 + up, b * .8), bt, .50 * g, -.1); put(piano(root + up, b * .5), bt, .26 * g, -.2)
                else: [put(piano(c - 12 + up + (12 if c < 64 else 0), b * .3, .7), bt, .15 * g, -.25) for c in ch]
                if drums: put(kick() if j == 0 else snare(.6), bt, .30 * g * drums, .05); put(snare(.25), bt + b * .5, .25 * g * drums, .1); put(snare(.18), bt + b * .75, .25 * g * drums, .1)
                if banjo:
                    for z in range(4): put(pluck(ch[(z * 2 + j) % 3] + up, b * .25), bt + z * b / 4 + rng.uniform(0, .004), .17 * g * banjo * (1.2 if z == 0 else .85), .4)
        for bt, d, m in TUNE[q]:
            for i, ins in enumerate(lead):
                put(ins(m + up, d * b * .92), s + bt * b, (.42 if ins is piano else .30) * g / len(lead) ** .5, .2 - .35 * i)
                if ins is piano and d >= .5: put(piano(m + up - 12, d * b * .8, .7), s + bt * b, .14 * g, .15)
    return b

# ---- the film, section by section ----
s = lambda i: L[i]['s']; e = lambda i: L[i]['e']
cue = dict(heat=s('a03') - .45, legs=s('a05') - .2, car=s('a07') - .25, dog=s('a09') - .2, nap=s('a10') - .1, sneak=s('a11') - .2, car2=s('a14') - .2, bang=e('a14') - .30, run=s('a15') - .15,
           shame=s('a18') - .05, ban=s('a20') - .2, carry=s('a21') - .2, fly=s('a22') - .25, foot=s('a23') + .55)
put(cymbal(1.2), 0, .5, .3); rag(0, cue['heat'], 126, (piano, reed), banjo=1)                 # hook

def heat(t0, t1):                                                                              # too hot to move: a lazy slide tune
    n, b = bars(t0, t1, 84); PR = ['C', 'Am', 'Dm', 'G7']; ME = [[(0, 1.4, E), (1.5, .5, G), (2, 1.8, A)], [(0, 1.4, G), (1.5, .5, E), (2, 1.8, C4)], [(0, .9, F), (1, .9, A), (2, 1.8, D+u)], [(0, 1.4, B), (1.5, .5, A), (2, 1.8, G)]]
    for k in range(n):
        q = k % 4; root, ch = NOTES[PR[q]]; st = t0 + k * 4 * b
        for j in (0, 2): put(tuba(root - 12 + (7 if j else 0), b * 1.2), st + j * b, .40, -.1)
        for j in (1, 3): [put(pluck(c, b * .6, .3), st + j * b + .012 * i, .20, .35) for i, c in enumerate(ch)]
        for bt, d, m in ME[q]: put(reed(m + 12, d * b, vib=.009), st + bt * b, .27, .15, .5)
        for j in range(4): put(block(.5, 900 + 150 * (j % 2)), st + (j + .5) * b, .10, -.4)
        put(strings(ch[0] - 12, 4 * b), st, .35, -.3, .5); put(strings(ch[1] - 12, 4 * b), st, .35, .3, .5)
heat(cue['heat'], cue['legs'])

def legs(t0, t1):                                                                              # his legs go: steps down, then a tired slide
    seq = [C4+u, B, Bb, A, Ab, G, Fs, F]; b = (t1 - t0) / 9
    for i, m in enumerate(seq): put(piano(m, b * .8), t0 + i * b, .34, .1); put(tuba(m - 24, b * .7), t0 + i * b, .36, -.1); put(pluck(m - 12, b * .6, .3), t0 + (i + .5) * b, .22, .3)
    put(brass(G - 12, b * 2.0, .6, -3), t0 + 6.8 * b, .22, -.2, .5); put(strings(43, t1 - t0), t0, .4, 0, .5)
    for i in range(6): put(snare(.3 + .1 * i), t1 - (6 - i) * .055, .22, .1)
legs(cue['legs'], cue['car'])
put(cymbal(1.), cue['car'], .4, .3); rag(cue['car'], cue['dog'], 132, (reed, piano), g=1.02, banjo=1.2)

def chase(t0, t1):                                                                             # the dog: a gallop in minor
    n, b = bars(t0, t1, 160); PR = ['Am', 'E7', 'Am', 'E7', 'Dm', 'Am', 'E7', 'Am']
    for k in range(n):
        root, ch = NOTES[PR[(k if k < n - 1 else 6) % 8]]; st = t0 + k * 4 * b; run = [ch[0], ch[1], ch[2], ch[1], ch[2], ch[0] + 12, ch[2], ch[1]]
        for j in range(4): put(tuba(root - (12 if root > 44 else 0) + (0 if j % 2 == 0 else 7), b * .5), st + j * b, .44, -.1); put(kick(.8), st + j * b, .3); put(snare(.5), st + (j + .5) * b, .28, .1); put(snare(.25), st + (j + .75) * b, .28, .1)
        for j, m in enumerate(run * 2): put(piano(m + 12, b * .22), st + j * b / 4 * 1.0, .22, .2); put(block(.6, hz(m) * 2), st + j * b / 4, .16, -.35)
        put(brass(ch[2], b * .35, .9), st + 3 * b, .20, -.3); put(brass(ch[1], b * .35, .9), st + 3.5 * b, .20, -.3)
chase(cue['dog'], cue['nap'])

def nap(t0, t1):                                                                               # lullaby in three
    n, b = bars(t0, t1, 118, 3); PR = ['C', 'F', 'G7', 'C']; ME = [[(0, 1.9, G+u), (2, .9, E+u)], [(0, 1.9, A+u), (2, .9, F+u)], [(0, .9, D+u), (1, .9, F+u), (2, .9, B)], [(0, 2.6, C4+u)]]
    for k in range(n):
        q = 3 if k == n - 1 else k % 3; root, ch = NOTES[PR[q]]; st = t0 + k * 3 * b; put(strings(root, 3 * b + .2), st, .55, -.2, .6); put(strings(ch[0], 3 * b + .2), st, .5, .3, .6)
        for j in (1, 2): [put(pluck(c, b * .7, .15), st + j * b, .13, .3) for c in ch]
        for bt, d, m in ME[q]: put(bell(m + 12, d * b), st + bt * b, .30, .15, .7)
nap(cue['nap'], cue['sneak'])

def sneak(t0, t1):                                                                             # the "medicine": tiptoe in minor
    n, b = bars(t0, t1, 112); PR = ['Am', 'Dm', 'E7', 'Am']; ME = [[(0, .3, A), (.5, .3, C4+u), (1, .3, B), (1.5, .3, A), (2, .3, Ab), (3, .6, E)], [(0, .3, D), (.5, .3, F), (1, .3, E), (1.5, .3, D), (2, .3, Cs), (3, .6, A)], [(0, .3, E), (.5, .3, Ab), (1, .3, B), (1.5, .3, D+u), (2, .3, C4+u), (3, .6, Ab)], [(0, .3, A), (.5, .3, E), (1, .3, Eb), (1.5, .3, E), (2, .6, A)]]
    for k in range(n):
        q = k % 4; root, ch = NOTES[PR[q]]; st = t0 + k * 4 * b
        for j in range(4): put(pluck(root - (12 if root > 44 else 0) + (0, 7, 12, 7)[j], b * .5, .25), st + j * b, .42, -.2); put(block(.4, 700), st + (j + .5) * b, .13, .4)
        for bt, d, m in ME[q]: put(reed(m - 12, d * b), st + bt * b, .27, .1, .4); put(pluck(m, d * b, .5), st + bt * b, .22, .3)
        put(strings(root + 12, 4 * b, trem=1), st, .40, 0, .5)
sneak(cue['sneak'], cue['car2'])
rag(cue['car2'], cue['bang'], 138, (reed, piano), banjo=1.2)

def crash(t0, t1):                                                                             # the band falls down the stairs
    put(cymbal(1.6), t0, .7, .2, .5); [put(piano(m, .5), t0, .30, 0, .5) for m in (36, 37, 42, 43)]; put(brass(60, max(.5, t1 - t0 + .1), .8, -14), t0 + .05, .28, -.3, .4); put(reed(84, max(.4, t1 - t0), vib=.02), t0 + .05, .06, .3)
    for i in range(6): put(snare(.3 + .12 * i), t1 - (6 - i) * .06, .26, .1)
crash(cue['bang'], cue['run'])

def march(t0, t1, up, fin=False):                                                              # stadium: the tune on brass
    put(cymbal(1.5), t0, .5, .3); b = rag(t0, t1, 132, (brass, reed), g=1.08, drums=1.2, banjo=.7, up=up); n, b = bars(t0, t1, 132)
    for k, q in enumerate(pick(n)):
        for h in (0, 1): _, ch = NOTES[CH[q][h]]; [put(strings(c + up, 2 * b), t0 + (k * 4 + h * 2) * b, .45, p, .5) for c, p in zip(ch, (-.5, 0, .5))]
march(cue['run'], cue['shame'], 5)

def shame(t0, t1, t2):                                                                         # caught: one low shiver, then the slide of shame
    put(brass(41, .45, 1.), t0, .30, -.2, .5); put(tuba(29, .6), t0, .5); [put(strings(m, t1 - t0 + .3, trem=1), t0, .75, p, .6) for m, p in ((45, -.3), (46, .3), (52, 0))]
    for i in range(int((t1 - t0) / .5)): put(pluck(33 + (i % 2), .3, .2), t0 + .45 + i * .5, .34, 0)
    b = (t2 - t1) / 5
    for i, (m, sl) in enumerate(((58, -.4), (57, -.4), (56, -.4), (55, -2.5))): put(brass(m, b * (.85 if i < 3 else 1.9), .7, sl), t1 + i * b, .30, -.15, .45); put(tuba(m - 24, b * .8), t1 + i * b, .34)
    put(strings(43, t2 - t1), t1, .5, 0, .5)
shame(cue['shame'], cue['ban'], cue['carry'])

def woozy(t0, t1):                                                                             # carried home: a dizzy waltz
    n, b = bars(t0, t1, 168, 3); PR = ['C', 'Edim', 'Dm', 'Fm', 'C', 'G7']; ME = [[(0, 1.9, E+u), (2, .9, Eb+u)], [(0, 1.9, E+u), (2, .9, G+u)], [(0, 1.9, F+u), (2, .9, E+u)], [(0, 1.9, Ab+u), (2, .9, G+u)], [(0, .9, G+u), (1, .9, E+u), (2, .9, C4+u)], [(0, 1.9, D+u), (2, .9, B)]]
    for k in range(n):
        q = 5 if k == n - 1 else k % 5; root, ch = NOTES[PR[q]]; st = t0 + k * 3 * b; put(tuba(root - (12 if root > 44 else 0), b), st, .46, -.1); put(kick(.6), st, .25)
        for j in (1, 2): [put(piano(c, b * .4, .6), st + j * b, .12, -.25) for c in ch]; put(snare(.35), st + j * b, .2, .1)
        for bt, d, m in ME[q]: put(reed(m, d * b, vib=.022), st + bt * b, .26, .1, .5); put(bell(m + 12, .5), st + bt * b, .13, .35, .6)
woozy(cue['carry'], cue['fly'])
march(cue['fly'], cue['foot'], 7)                                                              # one year later, one step higher
for j, (d0, ms) in enumerate(((0, (43, 55, 59, 62, 67)), (.30, (48, 60, 64, 67, 72)))):        # cadence and button, in G's home: G then the last chord
    for m in ms: k = m + (7 if j else 7) - 0; put(piano(k - 12, 1.2 if j else .22), cue['foot'] + d0, .32, 0, .4); put(brass(k, .9 if j else .2, 1.), cue['foot'] + d0, .15, -.2, .4)
    put(tuba(ms[0] - 5, .7 if j else .2), cue['foot'] + d0, .5); put(kick(), cue['foot'] + d0, .5); put(cymbal(1.3 if j else .3), cue['foot'] + d0, .5, .3)

# ---- room and level ----
ir = np.stack([rng.standard_normal(int(1.1 * SR)) * np.exp(-tt(1.1) * 6.5) for _ in (0, 1)], 1); ir = np.stack([filt(filt(ir[:, c], 5200), 250, 'high') for c in (0, 1)], 1); ir /= np.sqrt((ir ** 2).sum(0))
x = dry + .9 * np.stack([fftconvolve(wet[:, c], ir[:, c])[:len(wet)] for c in (0, 1)], 1); x = x[:N]
w = int(.4 * SR); lv = np.sqrt(np.convolve((x ** 2).mean(1), np.ones(w) / w, 'same')) + 1e-5; ref = np.median(lv)      # evens the sections out a little, so none drops away or jumps
g = np.clip((ref / lv) ** .55, .5, 2.); g = np.convolve(g, np.ones(w) / w, 'same'); g[-w:] = g[-w - 1]; x *= g[:, None]
fo = int(.5 * SR); x[-fo:] *= np.linspace(1, 0, fo)[:, None]; x *= .8 / np.abs(x).max(); x = np.tanh(x * 1.3) / np.tanh(1.3 * .8) * .8
out = sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'music.wav')
with wave.open(out, 'wb') as f: f.setnchannels(2); f.setsampwidth(2); f.setframerate(SR); f.writeframes((np.clip(x, -1, 1) * 32767).astype('<i2').tobytes())
json.dump({k: round(v, 3) for k, v in cue.items()}, open(os.path.join(HERE, 'cues.json'), 'w'), indent=1)
q = np.sqrt((x ** 2).mean(1)); h = int(.5 * SR); r = [20 * np.log10(np.sqrt((q[i:i + h] ** 2).mean()) + 1e-6) for i in range(0, N - h, h)]
print('music', round(END, 2), 's, level per half second from', round(min(r[:-3]), 1), 'to', round(max(r), 1), 'dB, quietest at', r[:-3].index(min(r[:-3])) * .5, 's')
