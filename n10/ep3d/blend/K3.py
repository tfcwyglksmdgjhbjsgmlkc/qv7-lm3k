"""Scene K: the jungle, 1974 (0-6.7 s). The hook: through the leaves, a soldier in a faded uniform crouches with his rifle, watching;
he turns his head to us. 'World War Two ended in 1945. This soldier kept fighting... for twenty-nine more years.'"""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from lib import *
from eset import *
from story3d import *
from toon3d import perform
T0, T1 = 0.0, 6.7
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
jungle()
g = leafy("nearleaf", (0.05, 0.16, 0.04), (0.2, 0.4, 0.09), 2.5)
for k, (x, y, r) in enumerate(((1.0, -1.9, 0.65), (3.4, -1.7, 0.7), (0.4, 0.9, 0.8), (3.8, 1.1, 0.75))): crown(f"near{k}", (x, y, 0.35), r, g, sub=2, squash=0.8)
AT = (2.2, 0.6); YAW = R(-55)           # three-quarters to the camera, aiming off to screen right
T = person("sold_K", "soldier_old"); gun = rifle("gun_K")
SHOTS = (0.15, 1.65)
CR = dict(sit=0.62)
K = [(T0, P("angry", "aim", hyaw=8, **CR), 0.2)]
for st in SHOTS:   # each shot: the rifle kicks him back, then he settles and works the bolt
    K += [(st, P("angry", "aim", lean=-11, hpitch=-6, hyaw=8, **CR), 0.05), (st + 0.12, P("angry", "aim", hyaw=8, **CR), 0.3)]
K += [(2.6, P("angry", "ready", hyaw=30, **CR), 0.35),           # lowers the rifle, scanning the trees
      (3.3, P("neutral", "ready", hyaw=-6, **CR), 0.3),          # whips his head round to us
      (5.2, P("angry", "ready", hyaw=-6, hpitch=2, **CR), 0.5)]
perform(T, FR, FPS, AT, YAW, K, chair=(-0.12, 0.5), blink=(1.2, 4.4))
hold(T, gun, FR, FPS, [(T0, "hands", 0.3)])
muzzle_flash(gun, SHOTS, FPS)
HD = Vector((2.2, 0.6, 1.25))
cam, E = camera()
KC = [
    (0.0, (3.05, -5.0, 0.95), HD + Vector((0.3, 0, 0.1)), HD, 26, 5.0),     # rushing in through the leaves as the shot rings out
    (0.9, (2.75, -4.0, 1.0), HD + Vector((0.1, 0, 0.1)), HD, 28, 4.5),
    (2.2, (2.55, -3.6, 1.05), HD + Vector((0.0, 0, 0.05)), HD, 28, 4.0),
    (3.3, (2.45, -2.6, 1.1), HD, HD, 31, 3.0),                               # he turns to us: a punch in
    (3.55, (2.38, -2.25, 1.1), HD, HD, 33, 3.0),
    (6.7, (2.3, -1.85, 1.12), HD + Vector((0.0, 0, -0.02)), HD, 34, 2.8),
]
cam_keys(cam, E, whip_out(KC, T1, (0, 0, 4.0)))                         # up into the canopy: the seam to 1945
for st in SHOTS: shake(E, st - 0.02, st + 0.8, 0.22, 1.0)                   # the shots jolt the camera
shake(E, 0.0, 3.0, 0.05, 2.5); shake(E, 3.25, 3.7, 0.08, 1.0); shake(E, 3.7, T1, 0.015, 4.0)
finalize(cam, E, "K", samples=8, res=(288, 512), exposure=0.45)
finish("K", [(T, "sold_K")])
