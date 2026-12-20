"""Saves the kit's reusable pieces as ready Blender files in kit/assets (append them, or rebuild from the builders):
  character.blend  the soldier (3D body, cloth coat skirt with leg collisions, flat colours, ink outline), standing at the origin
  chair.blend      a wooden chair
  beach.blend      the island beach (sand, sea, palms, jungle edge, sun)
  jungle.blend     the jungle (trees, undergrowth, creek)
  night.blend      the jungle at night with a campfire and a tent
usage: CJ=<work folder> FPS=20 python build_assets.py <kit/assets folder>"""
import bpy, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from lib import reset
import eset, props3d
from toon3d import Toon

out = os.path.abspath(sys.argv[-1]); os.makedirs(out, exist_ok=True)
def save(name): bpy.ops.wm.save_as_mainfile(filepath=os.path.join(out, name + ".blend")); print("saved", name)

reset(0, 1); T = Toon("soldier"); T.collide(); save("character")
reset(0, 1); props3d.chair((0, 0), 0); save("chair")
reset(0, 1); eset.beach(); save("beach")
reset(0, 1); eset.jungle(); save("jungle")
reset(0, 1); eset.jungle(); eset.night(); eset.campfire("fire", (0, 0), 0, 1); eset.tent(); eset.log_seat("log", (0, 0.8), 0); save("night")
