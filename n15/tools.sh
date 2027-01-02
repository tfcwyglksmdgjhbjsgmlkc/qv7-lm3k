#!/bin/bash
# Blender, a screen for it, ffmpeg and the caption font.   tools.sh [noblender]
set -e
sudo apt-get update -qq
sudo apt-get install -y -qq ffmpeg time fonts-dejavu fonts-liberation xvfb libgl1 libegl1 libgl1-mesa-dri libxrender1 libxxf86vm1 libxfixes3 libxi6 libxkbcommon0 libsm6 libxext6 > /dev/null
[ "$1" = noblender ] && exit 0
if [ ! -x ~/bl/$BL/blender ]; then mkdir -p ~/bl; curl -fsSL --retry 5 https://download.blender.org/release/Blender5.2/$BL.tar.xz | tar -xJ -C ~/bl; fi
sudo ln -sf ~/bl/$BL/blender /usr/local/bin/blender; blender --version | head -1
