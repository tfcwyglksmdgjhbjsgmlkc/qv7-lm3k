#!/bin/bash
# draw.sh <kit folder> <blenders at once> <pictures per blender> <WxH> <samples> <picture numbers...>
# Draws the missing pictures in short batches (Blender's memory grows with every picture) and tries again after a crash.
K=$1 P=$2 B=$3 R=$4 S=$5; shift 5; F=$K/aura/out/n16/frames; mkdir -p "$F"; read WA WB < "$K/aura/out/n16/war.txt"; BAKE=bake.json; [ "$1" -ge $WA ] && [ "$1" -lt $WB ] && BAKE=bake_war.json          # one call = one place
NUMS="$*"
miss(){ for i in $NUMS; do [ -s "$F/$(printf %04d $i).png" ] || echo $i; done; }
for try in 1 2 3 4; do
  [ -z "$(miss)" ] && break
  miss | xargs -n $B | tr ' ' ',' | xargs -P $P -I{} bash -c 's=$(date +%s); xvfb-run -a -s "-screen 0 1280x1024x24" /usr/bin/time -f "%M KB peak" blender -b --python '"$K"'/aura/aura_render.py -- '"$K"'/aura/out/n16/'$BAKE' '"$F"' --res '"$R"' --samples '"$S"' --blur 0 --stills {} 2>&1 | grep -E "KB peak|Error|Traceback|Killed" | tail -4; echo "{}: $(( $(date +%s) - s )) s"'
done
[ -z "$(miss)" ] || { echo "MISSING:" $(miss); exit 1; }
