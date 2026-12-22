#!/bin/bash
# Voices + sound effects mix (no music), -14 LUFS master, captions, MP4s, glitch check, phone copies, contact sheet.
# finish.sh OUTDIR. Needs CJ, FPS, OW, OH, FONT.
set -eo pipefail
OUT=$1; mkdir -p "$OUT"; cd "$CJ"
python3 audio/mix_ep.py | tail -6
python3 audio/master.py
python3 audio/assemble_hd.py "$OUT/n11-hd"
python3 audio/glitch.py | tee /tmp/glitch.txt
python3 audio/contact.py "$OUT/n11-contact-sheet.jpg"
for n in n11-hd n11-hd-no-captions; do
  m=${n/-hd/-phone}
  ffmpeg -v error -y -i "$OUT/$n.mp4" -vf scale=720:1280:flags=lanczos -c:v libx264 -preset medium -crf 23 -pix_fmt yuv420p -c:a copy -movflags +faststart "$OUT/$m.mp4" \
    || ffmpeg -v error -y -i "$OUT/$n.mp4" -s 720x1280 -c:v libx264 -crf 23 -pix_fmt yuv420p -c:a aac -movflags +faststart "$OUT/$m.mp4"
done
ffmpeg -hide_banner -i "$OUT/n11-hd.mp4" -af ebur128=peak=true -f null - 2>&1 | grep -E "^\s+(I|Peak):" | tail -2 | tee /tmp/loud.txt
ls -la "$OUT"
