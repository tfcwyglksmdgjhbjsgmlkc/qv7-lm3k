#!/bin/bash
# Rebuilds the work folder: the kit at the version used here + our own files.   bash n16/setup.sh <folder>
# Needs Python 3.10-3.13 and Blender 5.2. The music is not in this repo: put it at <folder>/aura/films/n16.mp3
set -e
HERE="$(cd "$(dirname "$0")" && pwd)"; W="${1:?folder}"
git clone -q https://github.com/cashddash/aura-kit "$W"; cd "$W"; git checkout -q c3abbb9
git apply "$HERE/kit.patch"; cp -r "$HERE/files/." .
python3 kit.py setup all
for c in hz vz lin oz nia pip tj; do .venv/bin/python aura/make_character.py $c; done
python3 kit.py voice n16; python3 kit.py check n16
