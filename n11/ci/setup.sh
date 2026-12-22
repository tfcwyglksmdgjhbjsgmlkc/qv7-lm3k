#!/bin/bash
# Make the work folder for this short: CJ=<dir> setup.sh. Copies the scenes, characters, audio scripts and voices.
set -e
G=$(cd "$(dirname "$0")/.." && pwd); CJ=${CJ:?set CJ}
if ! mkdir -p "$CJ" 2>/dev/null; then sudo mkdir -p "$CJ" && sudo chown -R "$(id -u)":"$(id -g)" "$CJ"; fi
mkdir -p "$CJ"/{char/frames,blend,render,vo,audio,seq,test}
cp "$G"/blend/*.py "$CJ"/blend/
cp "$G"/char/*.mjs "$G"/char/package*.json "$CJ"/char/
cp "$G"/audio/*.py "$G"/audio/T.json "$CJ"/audio/
cp "$G"/vo/* "$CJ"/vo/
[ -e "$CJ"/char/meta.json ] || echo "{}" > "$CJ"/char/meta.json   # lib.py reads it (no 2D-card metadata in this short)
echo "work folder ready in $CJ"
