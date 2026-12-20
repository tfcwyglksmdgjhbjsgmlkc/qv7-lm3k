#!/bin/bash
# build one scene: head angles, drawn heads, then the scene with heads and baked cloth. usage: scene.sh K "sold_K" [stills]
set -e; S=$1; TR=$2; ST=$3
cd $CJ/blend
HEADPASS=1 python3 ${S}3.py > /tmp/hp_$S.log 2>&1 || { grep -iE "error|traceback|line [0-9]" /tmp/hp_$S.log | head; exit 1; }
cd $CJ/char; for t in $TR; do CARD_SIZE=600 node heads3d.mjs $t; done
cd $CJ/blend; SHOTS=$ST python3 ${S}3.py > /tmp/b_$S.log 2>&1 || { grep -iE "error|traceback|line [0-9]" /tmp/b_$S.log | head; exit 1; }
grep -E "cloth baked" /tmp/b_$S.log
