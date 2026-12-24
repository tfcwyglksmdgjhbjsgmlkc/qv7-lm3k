#!/usr/bin/env python3
"""Word times for the captions and the lips: runs faster-whisper on audio/voice.wav, line by line, and fits the clean script to it.
Writes audio/words.json: [{line, w, s, e}]. Any line it can't hear well falls back to an even spread by word length.

usage: words.py [--even]     (--even needs no model)
"""
import difflib, json, os, re, sys, wave
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); T = json.load(open(os.path.join(HERE, 'T.json')))
with wave.open(os.path.join(HERE, 'voice.wav')) as f: SR = f.getframerate(); v = np.frombuffer(f.readframes(f.getnframes()), '<i2').astype(np.float32) / 32768
norm = lambda x: re.sub(r'[^a-z0-9]', '', x.lower()); model = None
if '--even' not in sys.argv:
    try:
        from faster_whisper import WhisperModel
        model = WhisperModel('small.en', device='cpu', compute_type='int8')
    except Exception as ex: print('no listening model (%s), spreading words evenly' % type(ex).__name__)
out, heard = [], 0
for l in T['lines']:
    ws = l['text'].split(); dur = l['e'] - l['s']
    wt = [len(norm(w)) ** .8 + .9 + (1.2 if w[-1] in ',.!?' and i < len(ws) - 1 else 0) for i, w in enumerate(ws)]; c = np.cumsum([0] + wt) / sum(wt); st = [[dur * c[i], dur * c[i + 1]] for i in range(len(ws))]
    if model:
        a = v[int(max(0, l['s'] - .05) * SR):int((l['e'] + .05) * SR)]; n = len(a) // 3; a16 = a[:n * 3].reshape(-1, 3).mean(1) if SR == 48000 else a
        seg, _ = model.transcribe(np.concatenate([np.zeros(3200, np.float32), a16, np.zeros(3200, np.float32)]), word_timestamps=True, language='en', beam_size=5, initial_prompt=l['text']); hw = [w for q in seg for w in (q.words or [])]
        known = {}
        for m in difflib.SequenceMatcher(None, [norm(w) for w in ws], [norm(w.word) for w in hw], autojunk=False).get_matching_blocks():
            for k in range(m.size): known[m.a + k] = (max(0, hw[m.b + k].start - .25), min(dur, hw[m.b + k].end - .25))
        if len(known) >= .5 * len(ws):
            heard += 1; i = 0; prev = 0.
            while i < len(ws):
                if i in known: st[i] = [max(prev, known[i][0]), max(prev + .06, known[i][1])]; prev = st[i][1]; i += 1; continue
                j = i
                while j < len(ws) and j not in known: j += 1
                nxt = known[j][0] if j < len(ws) else dur; nxt = max(nxt, prev + .08 * (j - i))
                for k in range(i, j): st[k] = [prev + (nxt - prev) * (k - i) / (j - i), prev + (nxt - prev) * (k - i + 1) / (j - i)]
                prev = nxt; i = j
    out += [dict(line=l['id'], w=w, s=round(l['s'] + a, 3), e=round(l['s'] + b, 3)) for w, (a, b) in zip(ws, st)]
json.dump(out, open(os.path.join(HERE, 'words.json'), 'w'), indent=0); print(len(out), 'words,', heard, 'of', len(T['lines']), 'lines timed by listening')
