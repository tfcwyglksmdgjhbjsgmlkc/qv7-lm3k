#!/bin/bash
# Render one chunk of the whole take: render.sh CHUNK CHUNKS. Needs CJ, FPS, RW, RH, SPP.
set -eo pipefail
CH=$1; N=$2
TOTAL=$(cd "$CJ/audio" && python3 -c "from timeline import SEG; print(SEG[-1][2])")
PER=$(( (TOTAL + N - 1) / N )); F0=$(( CH * PER + 1 )); F1=$(( F0 + PER - 1 )); [ $F1 -gt $TOTAL ] && F1=$TOTAL
echo "frames $F0 to $F1 of $TOTAL"
[ $F0 -gt $TOTAL ] && exit 0
cd "$CJ/blend"; python3 render_range.py $F0 $F1 | grep -E "^scene|Error" || true
# every frame of this chunk that a scene uses must exist (the take skips the one frame at each seam between scenes)
cd "$CJ/audio" && python3 -c "
import os
from timeline import SEG
need = [(n, f) for n, a, b in SEG for f in range(max(a, $F0), min(b, $F1) + 1)]
miss = [f for n, f in need if not os.path.exists(f'$CJ/render/{n}/f_{f:04d}.png')]
print(len(need) - len(miss), 'of', len(need), 'frames rendered')
raise SystemExit('frames missing: ' + str(miss[:10]) if miss else 0)"
