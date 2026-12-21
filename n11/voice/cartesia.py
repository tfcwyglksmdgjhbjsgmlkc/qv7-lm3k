#!/usr/bin/env python3
"""Makes one Cartesia MP3 per line of lines.json, plus durations.json and voices.json (the voice used for each character).

usage: cartesia.py OUT_DIR [LINE_ID ...]   (needs the CARTESIA_API_KEY environment variable)
With line ids, only those lines are made again. The key is read from the environment and never printed.
Only the Python standard library and ffprobe are used.
"""
import json, os, subprocess, sys, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
out = sys.argv[1]; os.makedirs(out, exist_ok=True)
only = set(sys.argv[2:])
PART = os.environ.get('PART', '').strip()   # make only this part's lines (empty: every part)
doc = json.load(open(os.path.join(HERE, 'lines.json')))
KEY = os.environ.get('CARTESIA_API_KEY', '').strip()
if not KEY:
    sys.exit('The CARTESIA_API_KEY secret is missing. Add it under Settings > Secrets and variables > Actions with exactly that name.')

def get_voices(query):
    req = urllib.request.Request('https://api.cartesia.ai/voices?' + urllib.parse.urlencode(query),
                                 headers={'Authorization': 'Bearer ' + KEY, 'Cartesia-Version': '2026-08-14'})
    try:
        with urllib.request.urlopen(req, timeout=60) as r: return json.loads(r.read()).get('data', [])
    except urllib.error.HTTPError as e:
        sys.exit(f"Cartesia said {e.code} when searching voices: {e.read().decode(errors='replace')[:300]}")

# characters with an empty voice_id get the first matching voice no other character uses
used = {c['voice_id'] for c in doc['characters'].values() if c.get('voice_id')}
picked = {}
for name, c in doc['characters'].items():
    if c.get('voice_id'): picked[name] = {'id': c['voice_id'], 'name': c.get('voice_name', '')}; continue
    for q in ([c['search']] if c.get('search') else []) + [None]:
        query = {'limit': 50, 'language': doc.get('language', 'en')}
        if c.get('gender'): query['gender'] = c['gender']
        if q: query['q'] = q
        found = [v for v in get_voices(query) if v['id'] not in used]
        # a voice asked for by name wins over the first match (e.g. an emotive voice for the narrator)
        v = next((v for v in found if c.get('name') and v.get('name', '').strip().lower() == c['name'].lower()), None) or next(iter(found), None)
        if v: break
    if not v:   # every match is taken: share one rather than stop
        v = next(iter(get_voices({'limit': 50, 'language': doc.get('language', 'en'), **({'gender': c['gender']} if c.get('gender') else {})})), None)
        if not v: sys.exit(f'No Cartesia voice found for {name}. Put a voice id in lines.json.')
        print(f'(no unused voice left for {name}, sharing one)', flush=True)
    c['voice_id'] = v['id']; used.add(v['id']); picked[name] = {'id': v['id'], 'name': v.get('name', '')}
for name, v in picked.items(): print(f"voice for {name}: {v['name']} ({v['id']})", flush=True)
json.dump(picked, open(os.path.join(out, 'voices.json'), 'w'), indent=1)

def post(body):
    req = urllib.request.Request('https://api.cartesia.ai/tts/bytes', data=json.dumps(body).encode(), method='POST',
                                 headers={'Authorization': 'Bearer ' + KEY, 'Cartesia-Version': '2026-08-14', 'Content-Type': 'application/json'})
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=120) as r: return 200, r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors='replace')[:300]
            if e.code in (429, 500, 502, 503) and attempt < 3: continue
            return e.code, msg
        except urllib.error.URLError:
            if attempt == 3: raise
    return 0, 'no answer'

def tts(ln):
    body = {'model_id': doc['model_id'], 'transcript': ln['text'], 'language': doc['language'],
            'voice': {'id': doc['characters'][ln['character']]['voice_id']},
            'output_format': {'container': 'mp3', 'sample_rate': 44100, 'bit_rate': 192000}}
    gc = {}
    speed = ln.get('speed', doc['characters'][ln['character']].get('speed'))
    if speed: gc['speed'] = speed
    if ln.get('emotion') and ln['emotion'] != 'neutral': gc['emotion'] = ln['emotion']
    if gc:
        code, data = post(dict(body, generation_config=gc))
        if code == 200: return data
        print(f"  ({ln['id']}: Cartesia did not take {gc} ({code}), making it plain)", flush=True)
    code, data = post(body)
    if code != 200: sys.exit(f"Cartesia said {code} for line {ln['id']}: {data}")
    return data

def dur(p):
    r = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True)
    return round(float(r.stdout.strip() or 0), 3)

for ln in doc['lines']:
    dst = os.path.join(out, ln['id'] + '.mp3')
    if only and ln['id'] not in only: continue
    if PART and str(ln['part']) != PART: continue
    audio = tts(ln)
    if not audio or len(audio) < 1000: sys.exit(f"Cartesia sent no audio for line {ln['id']}.")
    open(dst, 'wb').write(audio)
    print(f"{ln['id']:4s} {ln['character']:9s} {len(audio) // 1000:4d} kB  {ln['text']}", flush=True)

durs = {ln['id']: dur(os.path.join(out, ln['id'] + '.mp3')) for ln in doc['lines'] if os.path.exists(os.path.join(out, ln['id'] + '.mp3'))}
json.dump(durs, open(os.path.join(out, 'durations.json'), 'w'), indent=1)
print('voices ready:', len(durs), ' total speech:', round(sum(durs.values()), 1), 's')
