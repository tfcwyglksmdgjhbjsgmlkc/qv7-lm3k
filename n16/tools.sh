#!/bin/bash
# Blender, a screen for it, ffmpeg and the caption font.   tools.sh [noblender]
set -e
sudo apt-get update -qq
sudo apt-get install -y -qq ffmpeg time fonts-dejavu fonts-liberation xvfb libgl1 libegl1 libgl1-mesa-dri libxrender1 libxxf86vm1 libxfixes3 libxi6 libxkbcommon0 libsm6 libxext6 > /dev/null
[ "$1" = noblender ] && exit 0
SUM=cb46b4a3f2cb033e4a1813d024ca5b184bd8738194e5aca8e6d313cd8a4cde4e                # the official checksum of this file
if [ ! -x ~/bl/$BL/blender ]; then
  mkdir -p ~/bl; T=$(mktemp)
  for m in https://mirrors.ocf.berkeley.edu/blender https://mirror.clarkson.edu/blender https://mirrors.dotsrc.org/blender https://ftp.nluug.nl/pub/graphics/blender; do
    curl -fsSL --retry 2 --max-time 400 -o $T $m/release/Blender5.2/$BL.tar.xz && echo "$SUM  $T" | sha256sum -c --status && break; echo "no luck: $m"
  done
  echo "$SUM  $T" | sha256sum -c; tar -xJf $T -C ~/bl; rm $T
fi
sudo ln -sf ~/bl/$BL/blender /usr/local/bin/blender; blender --version | head -1
