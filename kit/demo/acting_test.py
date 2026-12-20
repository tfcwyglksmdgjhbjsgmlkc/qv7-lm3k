"""Acting test (0-14 s) with the drawn 2D head (the 2D character's own face and expressions) on the 3D body: he sits down on a chair, smiles, stands up, then shows each emotion:
happy, laughing, sad, angry, surprised, scared, thinking. One fixed set (the beach), one steady camera."""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector, Matrix
from lib import *
from eset import *
from toon3d import Toon, perform, pose, head_angles, face_card
T0, T1 = 0.0, 14.0
s = reset(T0, T1); R = math.radians
beach()
AT, YAW = (0.0, 0.3), R(-58)                  # facing three-quarters to the camera, so a seated pose reads
SX, SZ = -0.17, 0.45
# a simple wooden chair behind him, turned the same way
wood = tex_mat("chairwood", "wave", (0.42, 0.27, 0.14), (0.52, 0.35, 0.2), scale=12, rough=0.8, bump=0.2)
def place(local, size, name):
    o = box(name, (0, 0, 0), size, wood); m = Matrix.Rotation(YAW, 4, "Z")
    o.location = Vector((*AT, 0)) + m @ Vector(local); o.rotation_euler = (0, 0, YAW); return o
SEAT = place((SX, 0, SZ - 0.025), (0.44, 0.44, 0.05), "seat")
place((SX - 0.2, 0, SZ + 0.32), (0.04, 0.44, 0.6), "chairback")
for dx in (-0.19, 0.19):
    for dy in (-0.19, 0.19): place((SX + dx, dy, (SZ - 0.05) / 2), (0.04, 0.04, SZ - 0.05), f"cleg{dx}{dy}")
T = Toon("sold3d"); T.collide(extra=[SEAT])
K = [(0.0, pose("neutral"), 0.3),
     (0.7, pose("neutral", sit=1.0), 1.1),          # sits down
     (2.0, pose("happy", sit=1.0), 0.35),
     (3.2, pose("neutral", sit=0.0), 1.1),          # stands up
     (4.4, pose("happy", hyaw=-28), 0.3),
     (5.8, pose("laugh", hyaw=-28), 0.3),
     (7.2, pose("sad", hyaw=-28), 0.45),
     (8.6, pose("angry", hyaw=-28), 0.3),
     (10.0, pose("surprised", hyaw=-28), 0.18),
     (11.3, pose("scared", hyaw=-28), 0.3),
     (12.6, pose("thinking", hyaw=-22), 0.45)]
perform(T, range(s.frame_start, s.frame_end + 1), FPS, AT, YAW, K, chair=(SX, SZ), blink=(1.5, 4.9, 9.2, 13.4))
MID = Vector((AT[0], AT[1], 1.05))
cam, E = camera()
cam_keys(cam, E, [
    (0.0, (0.1, -3.1, 1.35), MID + Vector((0, 0, -0.2)), MID, 32, 6.0),
    (3.6, (0.1, -2.9, 1.35), MID + Vector((0, 0, -0.1)), MID, 32, 6.0),
    (4.3, (0.05, -2.3, 1.5), MID + Vector((0, 0, 0.12)), MID + Vector((0, 0, 0.4)), 32, 5.0),   # closer for the faces
    (14.0, (0.05, -2.2, 1.52), MID + Vector((0, 0, 0.14)), MID + Vector((0, 0, 0.4)), 32, 5.0),
])
stills = os.environ.pop("STILLS", None)
finalize(cam, E, "E", samples=8, res=(288, 512), exposure=-0.35)
FR = range(s.frame_start, s.frame_end + 1)
if os.environ.get("HEADPASS"):            # pass 1: the head's angle to the camera for every frame, for drawing the 2D heads
    head_angles(T, bpy.context.scene.camera, FR, f"{CJ}/char/heads_E.json"); print("head angles written"); sys.exit(0)
face_card(T, bpy.context.scene.camera, FR, f"{CJ}/char/frames/head_E")
sc = bpy.context.scene
T.bake_cloth(sc.frame_start, sc.frame_end, f"{CJ}/blend/E.blend"); print("cloth baked")
sc.frame_set(sc.frame_start)
if stills:
    os.makedirs(f"{CJ}/test/E", exist_ok=True)
    for tt in stills.split(","):
        sc.frame_set(F(float(tt))); sc.render.filepath = f"{CJ}/test/E/t{float(tt):05.1f}.png"; bpy.ops.render.render(write_still=True)
else:
    bpy.ops.wm.save_as_mainfile(filepath=f"{CJ}/blend/E.blend"); print("saved with drawn heads")
