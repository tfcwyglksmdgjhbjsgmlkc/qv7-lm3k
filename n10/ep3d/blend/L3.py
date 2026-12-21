"""Scene L: a clearing in the jungle, late 1945 (14.0-19.45 s). A plane roars over the trees; paper leaflets flutter down: THE WAR IS OVER.
The soldier reaches up and catches one, reads it, crumples it in his fist: 'A trick. They want us to give up.'"""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from lib import *
from eset import *
from story3d import *
from toon3d import perform
T0, T1 = 14.0, 19.45
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
jungle()
pl = plane_model()
for t in (T0, 17.4):    # it crosses the sky right where the camera looks up: about 13 m a second, overhead at 15.1 s
    pl.location = (-1.0 + 13.0 * (t - 15.1), -16.0, 26.0); pl.rotation_euler = (R(4), 0, 0); pl.keyframe_insert("location", frame=F(t))
for fc in pl.animation_data.action.fcurves:
    for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
CATCH = 16.6
AT = (2.0, -1.0); YAW = R(55)
S = person("sold_L", "soldier"); gun = rifle("gun_L"); pap = free_paper("leaf_L", (0.92, 0.9, 0.84))
perform(S, FR, FPS, AT, YAW, [
    (T0, P("surprised", "att", hpitch=-30, hyaw=-20), 0.3),     # a plane overhead
    (16.0, P("neutral", "reach", hpitch=-24, hyaw=-8), 0.3),    # reaches up
    (16.6, P("neutral", "read", hpitch=10, hyaw=-10), 0.3),     # reads it
    (18.25, P("angry", "fist", hpitch=4, hyaw=-14), 0.2)], blink=(15.2, 17.6))   # crumples it: a trick
hold(S, gun, FR, FPS, [(T0, "back", 0.3)])
hold(S, pap, FR, FPS, [(T0, "handR", 0.3)])
scale_keys(pap, FR, FPS, [(T0, 0, 0), (CATCH, 1.0, 0), (18.25, (8.0, 0.25, 0.2), 0.3)])
sc = bpy.context.scene; sc.frame_set(F(CATCH)); hp = S.arm["R"][2].matrix_world @ Vector((0.03, 0, -0.08))
fl = leaflets((2.0, -12.0), 14.6, T1, n=70, spread=12, z0=24, land=(hp.x, hp.y, CATCH, hp.z))
key_vis(fl[0], 14.6, CATCH)              # from here the one he caught is the sheet in his hand
HD = Vector((2.0, -1.0, 1.6))
cam, E = camera()
KC = [
    (14.0, (3.35, 0.85, 0.9), Vector((-9.0, -16.0, 25.0)), HD, 20, 9.0),    # the plane coming over the trees, his whole face low in frame
    (14.9, (2.55, 1.1, 0.75), Vector((-2.0, -16.0, 24.5)), HD, 20, 9.0),    # right overhead, leaflets spilling out
    (15.5, (2.5, 0.95, 0.95), Vector((1.5, -9.0, 9.0)), HD, 20, 9.0),       # the leaflets flutter down
    (15.95, (2.48, 0.95, 1.1), HD + Vector((0, 0, 0.55)), HD, 24, 6.0),      # down to him reaching up, his head always in frame
    (16.4, (2.45, 0.95, 1.2), HD + Vector((0, 0, 0.1)), HD, 28, 4.0),
    (18.2, (2.3, 0.7, 1.3), HD + Vector((0, 0, -0.05)), HD, 32, 3.2),
    (19.45, (2.25, 0.6, 1.32), HD + Vector((0, 0, -0.05)), HD, 33, 3.0),
]
KC = whip_in(KC, T0, (0, 0, 8.0))
cam_keys(cam, E, whip_out(KC, T1, right_of((2.25, 0.6), HD) * 3.0))
shake(E, 14.3, 15.9, 0.06, 1.5)                    # the plane's roar shakes the air
shake(E, 18.2, 18.6, 0.05, 1.0); shake(E, T0, T1, 0.012, 4.0)
planned(14.0, 15.9)
finalize(cam, E, "L", samples=8, res=(288, 512), exposure=0.45)
finish("L", [(S, "sold_L")])
