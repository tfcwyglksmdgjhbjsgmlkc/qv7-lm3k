#!/bin/bash
# Render one chunk of a list of frame ranges: render_list.sh CHUNK CHUNKS "745-907,1246-1420". Needs CJ, FPS, RW, RH, SPP.
# Only frames that a scene uses are counted (the take skips the one frame at each seam between scenes).
set -eo pipefail
CH=$1; N=$2; RANGES=$3
cd "$CJ/audio"
RUNS=$(python3 -c "
from timeline import SEG
used = {f for n, a, b in SEG for f in range(a, b + 1)}
fs = sorted({f for r in '$RANGES'.split(',') for f in range(int(r.split('-')[0]), int(r.split('-')[1]) + 1)} & used)
per = -(-len(fs) // $N); mine = fs[$CH * per:($CH + 1) * per]
runs = []
for f in mine:
    if runs and f == runs[-1][1] + 1: runs[-1][1] = f
    else: runs.append([f, f])
print(' '.join(f'{a}-{b}' for a, b in runs))")
echo "chunk $CH: $RUNS"
[ -z "$RUNS" ] && exit 0
cd "$CJ/blend"
for r in $RUNS; do python3 render_range.py ${r%-*} ${r#*-} | grep -E "^scene|Error" || true; done
cd "$CJ/audio" && python3 -c "
import os
from timeline import SEG
need = [(n, f) for r in '$RUNS'.split() for n, a, b in SEG for f in range(max(a, int(r.split('-')[0])), min(b, int(r.split('-')[1])) + 1)]
miss = [f for n, f in need if not os.path.exists(f'$CJ/render/{n}/f_{f:04d}.png')]
print(len(need) - len(miss), 'of', len(need), 'frames rendered')
raise SystemExit('frames missing: ' + str(miss[:10]) if miss else 0)"
