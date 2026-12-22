# Phoneme visemes timed to each voice line's energy. Output char/speech.json: per speaker, per global frame (30 fps):
# [vis, open, accent] where vis is a mouth shape, open 0..1 the jaw, accent 1 on a stressed loud syllable.
import os; CJ = os.environ.get('CJ', '/home/user/cj')
import json, numpy as np, soundfile as sf, sys, os
sys.path.insert(0, CJ + '/audio'); from timeline import T
FPS = int(os.environ.get('FPS', 30))
info = json.load(open(CJ + '/vo/info.json'))
VOW = {'A': set('ɑaæʌɐəɚɜ'), 'E': set('eɛiɪᵻ'), 'O': set('oɔʊu')}
CON = {'MBP': set('mbp'), 'FV': set('fv'), 'U': set('w'), 'T': set('θðtdnlszʔɾ'), 'K': set('kgŋhɡ'), 'SH': set('ʃʒ'), 'R': set('ɹr'), 'E': set('j')}
def vis_of(c):
    for k, s in VOW.items():
        if c in s: return k, 2.0
    for k, s in CON.items():
        if c in s: return k, 0.9 if k != 'MBP' else 1.1
    return None, 0
out = {}
for lid, t0 in T.items():
    d = info[lid]; a, sr = sf.read(f'{CJ}/vo/{lid}.wav'); hop = sr // FPS
    env = np.array([np.sqrt(np.mean(a[i:i + hop] ** 2)) for i in range(0, len(a), hop)]); env = env / env.max()
    # units: phoneme list with weights; stressed vowel after ˈ gets accent
    units = []; stress = False
    for ch in d['ph']:
        if ch == 'ˈ': stress = True; continue
        if ch in ' ,.!?:…': units.append(('REST', 0.6 if ch in ',.!?:' else 0.0, False)); continue
        v, w = vis_of(ch)
        if v is None: continue
        acc = stress and v in ('A', 'E', 'O')
        if v in ('A', 'E', 'O'): stress = False
        units.append((v, w * (1.3 if acc else 1), acc))
    # map cumulative weight onto cumulative energy^0.7 (syllables land where the voice is loud)
    ce = np.cumsum(np.maximum(env, 0.02) ** 0.7); ce = ce / ce[-1]
    cw = np.cumsum([u[1] for u in units]); cw = cw / cw[-1]
    n = len(env); frames = [['REST', 0, 0] for _ in range(n)]
    starts = np.concatenate([[0], cw[:-1]])
    for (v, w, acc), s, e in zip(units, starts, cw):
        if w == 0: continue
        f0 = int(np.searchsorted(ce, s)); f1 = max(f0 + 1, int(np.searchsorted(ce, e)))
        if v == 'MBP': f1 = max(f1, f0 + round(0.067 * FPS))                       # hold closed lips 2 frames
        for f in range(f0, min(n, f1)):
            if frames[f][0] == 'MBP' and v != 'MBP': continue
            frames[f] = [v, 0, 1 if acc and f == f0 else 0]
    for f in range(n):
        base = {'A': 0.85, 'E': 0.55, 'O': 0.65, 'U': 0.3, 'T': 0.3, 'K': 0.4, 'SH': 0.3, 'R': 0.35, 'FV': 0.15, 'MBP': 0, 'REST': 0}[frames[f][0]]
        loud = min(1, env[f] * 1.6)
        frames[f][1] = round(base * (0.35 + 0.65 * loud), 3) if loud > 0.06 or frames[f][0] == 'MBP' else 0
        if loud <= 0.06 and frames[f][0] != 'MBP': frames[f][0] = 'REST'
    g0 = round(t0 * FPS) + 1 - round(0.067 * FPS)                                  # mouth leads the sound by 2 frames
    sp = out.setdefault(d['spk'], {})
    for f, fr in enumerate(frames): sp[str(g0 + f)] = fr
    print(lid, d['spk'], g0, n, ''.join(x[0][0] for x in frames[:60]))
json.dump(out, open(CJ + '/char/speech.json', 'w'))
