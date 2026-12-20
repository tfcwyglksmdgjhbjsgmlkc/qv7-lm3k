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
AT = (2.2, 0.6); YAW = R(-55)           # three-quarters to the camera; his head first watches the creek, then turns to us
T = person("sold_K", "soldier_old"); gun = rifle("gun_K")
K = [(T0, P("neutral", "ready", sit=0.62, hyaw=55, hpitch=4), 0.3),
     (3.3, P("neutral", "ready", sit=0.62, hyaw=-6, hpitch=0), 0.45),
     (5.2, P("angry", "ready", sit=0.62, hyaw=-6, hpitch=2), 0.5)]
perform(T, FR, FPS, AT, YAW, K, chair=(-0.12, 0.5), blink=(1.2, 4.4))
hold(T, gun, FR, FPS, [(T0, "hands", 0.3)])
HD = Vector((2.2, 0.6, 1.25))
cam, E = camera()
cam_keys(cam, E, [
    (0.0, (2.9, -5.6, 1.0), HD + Vector((0.0, 0, 0.2)), HD, 24, 6.0),
    (2.2, (2.55, -3.6, 1.05), HD + Vector((0.0, 0, 0.05)), HD, 28, 4.0),
    (3.6, (2.4, -2.4, 1.1), HD, HD, 32, 3.0),
    (6.7, (2.3, -1.85, 1.12), HD + Vector((0.0, 0, -0.02)), HD, 34, 2.8),
])
finalize(cam, E, "K", samples=8, res=(288, 512), exposure=0.45)
finish("K", [(T, "sold_K")])
