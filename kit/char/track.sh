#!/bin/bash
# Draws one character track in chunks of $CHUNK frames, one process per chunk, so memory stays low.
# The image library keeps every finished card's pixels until its process ends (36 MB per 3000x3000 card),
# so big full-HD cards need small chunks: CHUNK defaults to 40 at RES >= 1000 and 400 below.
# usage: track.sh NAME STEP RES
set -e
CJ=${CJ:-/home/user/cj}
cd "$(dirname "$0")"
RES=${3:-768}
if [ "$RES" -ge 1000 ]; then C=${CHUNK:-40}; else C=${CHUNK:-400}; fi
# only the frames this track is on screen (crowd sources span the whole film)
read -r FIRST LAST < <(node --input-type=module -e "
const F = +(process.env.FPS ?? 30); const { TRACKS } = await import('$(pwd)/acts.mjs');
const t = [...TRACKS].find(x => x.name === '$1');
console.log(t ? Math.max(1, Math.round(t.t0 * F) - 1) : 1, t ? Math.round(t.t1 * F) + 2 : Math.round(58.08 * F) + 1);")
for ((lo=FIRST; lo<=LAST; lo+=C)); do
  out=$(FR_LO=$lo FR_HI=$((lo+C-1)) node render.mjs "$1" "$2" "$RES")   # a crash stops the script (set -e)
  echo "$out" | grep -v " frames 0$" || true
done
