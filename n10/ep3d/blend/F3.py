"""Scene F: a beach on the island, February 1945 (6.7-14.0 s). His last orders: hold out, never surrender. The young lieutenant salutes.
His commander, in a peaked cap: 'It may take years. But we will come back for you.'"""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from lib import *
from eset import *
from story3d import *
from toon3d import perform
T0, T1 = 6.7, 14.0
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
beach()
OA, SA = (0.75, 0.0), (-0.75, 0.0)
O = person("off_F", "officer"); S = person("sold_F", "soldier"); gun = rifle("gun_F")
perform(O, FR, FPS, OA, facing(OA, SA, R(-32)), [
    (T0, P("neutral", "att"), 0.3),
    (10.6, P("neutral", "open"), 0.35),          # 'It may take years.'
    (12.2, P("happy", "open", hroll=4), 0.35),   # we will come back for you
    (13.4, P("happy", "att"), 0.5)], blink=(7.9, 11.6))
perform(S, FR, FPS, SA, facing(SA, OA, R(32)), [
    (T0, P("neutral", "att"), 0.3),
    (8.7, P("neutral", "salute"), 0.25),         # never surrender: a sharp salute
    (10.4, P("neutral", "att"), 0.3),
    (12.4, P("happy", "att"), 0.4)], blink=(7.4, 10.9, 13.1))
hold(S, gun, FR, FPS, [(T0, "back", 0.3)])
OF = Vector((0.75, 0.0, 1.62)); SO = Vector((-0.75, 0.0, 1.55)); MID = (OF + SO) / 2
cam, E = camera()
KC = [
    (6.7, (0.2, 4.2, 1.5), MID + Vector((0, 0, -0.25)), MID, 24, 5.0),
    (8.6, (0.1, 3.5, 1.5), MID + Vector((0, 0, -0.15)), MID, 26, 4.0),
    (8.85, (0.05, 3.25, 1.52), MID + Vector((-0.2, 0, -0.08)), SO, 27, 4.0),   # the salute: a punch in on the snap
    (10.5, (-0.3, 2.9, 1.55), OF + Vector((-0.1, 0, -0.12)), OF, 28, 3.2),
    (14.0, (-0.45, 2.45, 1.58), OF + Vector((-0.05, 0, -0.1)), OF, 30, 3.0),
]
cam_keys(cam, E, whip_out(whip_in(KC, T0, (0, 0, 3.0)), T1, (0, 0, 9.0)))   # in from the canopy whip, out up into the sky
shake(E, 8.7, 9.2, 0.05, 1.0); shake(E, T0, T1, 0.012, 4.0)
finalize(cam, E, "F", samples=8, res=(288, 512), exposure=-0.35)
finish("F", [(O, "off_F"), (S, "sold_F")])
