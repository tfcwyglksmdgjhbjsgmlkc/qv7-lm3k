"""Scene C: the clearing, March 1974 (40.95 s to the end). His old commander flies in, now a bookseller in a suit and glasses.
He reads the order: 'Lieutenant. You are relieved of duty.' The soldier salutes, then holds out his rifle. Up over the jungle for the title."""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from lib import *
from eset import *
from story3d import *
from toon3d import perform
sys.path.insert(0, os.environ.get('CJ', '/home/user/cj') + '/audio')
from timeline import END
T0, T1 = 40.95, END
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
jungle()
OA, SA = (1.35, 0.4), (2.45, 0.4)
O = person("off_C", "officer_old"); S = person("sold_C", "soldier_old"); gun = rifle("gun_C")
order = paper("order_C", O.arm["R"][2])
perform(O, FR, FPS, OA, facing(OA, SA, R(-30)), [
    (T0, P("neutral", "read", hpitch=10), 0.3),                  # reads the order
    (43.9, P("neutral", "read", hpitch=0), 0.3),                 # 'Lieutenant. You are relieved of duty.'
    (46.7, P("happy", "att"), 0.5)], blink=(42.4, 45.6, 49.8))
perform(S, FR, FPS, SA, facing(SA, OA, R(30)), [
    (T0, P("neutral", "att"), 0.3),
    (44.3, P("neutral", "salute"), 0.25),                        # a last salute
    (46.0, P("sad", "att"), 0.35),
    (47.0, P("sad", "holdout", hpitch=10), 0.6),                 # hands over his rifle
    (49.4, P("neutral", "holdout", hpitch=2), 0.6)], blink=(43.1, 48.6, 51.6))
hold(S, gun, FR, FPS, [(T0, "back", 0.3), (47.0, "hands", 0.6)])
OF = Vector((1.35, 0.4, 1.62)); SO = Vector((2.45, 0.4, 1.55)); MID = (OF + SO) / 2
cam, E = camera()
cam_keys(cam, E, whip_in([
    (40.95, (1.75, -3.1, 1.45), MID + Vector((0, 0, -0.2)), MID, 24, 5.0),
    (43.6, (1.7, -2.5, 1.5), MID + Vector((-0.15, 0, -0.12)), OF, 25, 3.5),
    (46.6, (1.85, -2.5, 1.5), MID + Vector((0.0, 0, -0.15)), SO, 24, 4.0),
    (49.6, (1.9, -2.8, 1.5), MID + Vector((0.0, 0, -0.2)), MID, 22, 5.0),
    (END, (2.0, -9.0, 9.5), MID + Vector((0, 0, 0.5)), MID, 22, 14.0),
], T0, right_of((1.75, -3.1), (1.9, 0.4)) * -3.0))
shake(E, 44.25, 44.6, 0.04, 1.0); shake(E, 47.0, 47.5, 0.04, 1.0); shake(E, T0, END, 0.012, 4.0)
planned(51.3, END)
finalize(cam, E, "C", samples=8, res=(288, 512), exposure=0.45)
finish("C", [(O, "off_C"), (S, "sold_C")])
