#!/bin/bash
# Lip-sync, head angles, every drawn head, then the three Blender scenes with baked cloth. Needs CJ, FPS, CARD_SIZE.
set -eo pipefail
cd "$CJ"
python3 audio/lipsync.py | tail -2
TRACKS_S="eng_S"; TRACKS_D="eng_D boss_D tour1_D tour2_D"; TRACKS_T="eng_T boss_T"
# several scenes at once, as many as the cores and free memory allow (3 GB each, to be safe)
FREE_GB=$(awk '/MemAvailable/ {print int($2/1048576)}' /proc/meminfo); P=$(( FREE_GB / 3 )); [ $P -gt $(nproc) ] && P=$(nproc); [ $P -lt 1 ] && P=1; [ $P -gt 3 ] && P=3
echo "head angles: $P scenes at once"
cd "$CJ/blend"
printf '%s\n' S D T | xargs -P $P -I{} sh -c 'HEADPASS=1 python3 {}.py > /tmp/hp_{}.log 2>&1 || { tail -20 /tmp/hp_{}.log; exit 1; }; grep -c "head angles written" /tmp/hp_{}.log > /dev/null'
ls "$CJ"/char/heads_*.json
# drawn heads: a fresh node process for every 300 frames, at most 3 at once (runner memory)
cd "$CJ/char"
jobs_file=/tmp/head_jobs.txt; : > $jobs_file
for t in $TRACKS_S $TRACKS_D $TRACKS_T; do
  python3 -c "import json,sys; k=sorted(map(int,json.load(open('heads_$t.json')))); [print('$t', a, min(a+299, k[-1])) for a in range(k[0], k[-1]+1, 300)]" >> $jobs_file
done
for t in $TRACKS_S $TRACKS_D $TRACKS_T; do rm -rf "$CJ/char/frames/head_$t"; done
wc -l < $jobs_file
xargs -P 3 -L 1 sh -c 'node heads3d.mjs "$0" "$1" "$2" > /dev/null' < $jobs_file
for t in $TRACKS_S $TRACKS_D $TRACKS_T; do echo "$t $(ls $CJ/char/frames/head_$t | wc -l) heads"; done
# the scenes with heads and baked cloth
cd "$CJ/blend"
printf '%s\n' S D T | xargs -P $P -I{} sh -c 'python3 {}.py > /tmp/b_{}.log 2>&1 || { tail -20 /tmp/b_{}.log; exit 1; }; grep "cloth baked" /tmp/b_{}.log'
for s in S D T; do test -s $s.blend || { echo "scene $s.blend was not saved"; exit 1; }; done
ls -la "$CJ"/blend/*.blend
