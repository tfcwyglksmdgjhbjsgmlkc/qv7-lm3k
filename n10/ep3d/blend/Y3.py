"""Scene Y: his hidden camp, the years after (19.45-27.85 s). A letter from his family: fake, he decides, and throws it in the fire.
Years pass. His men are gone. Alone by the fire, then on his feet with his rifle: still he fights on."""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector, Matrix
from lib import *
from eset import *
from story3d import *
from toon3d import perform
T0, T1 = 19.45, 27.85
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
jungle()
camp((6.0, -0.2))
FIRE = campfire("fire", (6.05, -1.0), T0, T1)
LOGC, LOGYAW = (6.0, -0.15), 65
log_seat("seatlog", LOGC, LOGYAW, 1.5)
YAW = R(LOGYAW - 90); fwd = Vector((math.cos(YAW), math.sin(YAW), 0)); left = Vector((math.cos(YAW + R(90)), math.sin(YAW + R(90)), 0))
AT = tuple((Vector((*LOGC, 0)) + fwd * 0.17)[:2])
S = person("sold_Y", "soldier_old"); gun = rifle("gun_Y"); let = free_paper("letter_Y")
perform(S, FR, FPS, AT, YAW, [
    (T0, P("neutral", "read", sit=1.0, hpitch=12), 0.3),                  # a letter from his family
    (20.3, P("neutral", "read", sit=1.0, hpitch=2, hyaw=30), 0.25),       # he listens
    (21.3, P("neutral", "read", sit=1.0, hpitch=12), 0.3),
    (22.6, P("angry", "toss", sit=1.0, hpitch=10, hyaw=-24), 0.2),        # into the fire
    (23.7, P("sad", "lap", sit=1.0, hpitch=14), 0.6),                     # years pass, alone
    (25.8, P("neutral", "att", sit=0.0), 1.1),                            # gets up
    (26.8, P("neutral", "ready", hyaw=24), 0.45)],                        # still he fights on
    chair=(-0.17, 0.42), blink=(20.9, 24.6, 27.2))
# the rifle leans on the log at his left (away from the camera, never across his face) until he picks it up
rest = Vector((*AT, 0)) + left * 0.45 - fwd * 0.08
lean = Vector((0.12, 0.0, 1.0)).normalized().to_track_quat("X", "Z").to_matrix().to_4x4()
hold(S, gun, FR, FPS, [(T0, "world", 0.3), (26.3, "hands", 0.55)], world=Matrix.Translation(rest + Vector((0, 0, 0.4))) @ lean)
hold(S, let, FR, FPS, [(T0, "handR", 0.3), (22.75, "world", 0.3)], world=Matrix.Translation(Vector(FIRE) + Vector((0, 0, 0.05))))
scale_keys(let, FR, FPS, [(T0, 1.0, 0), (23.05, 0, 0)])    # it burns
HD = Vector((6.0, -0.15, 1.2)); HDS = Vector((6.0, -0.15, 1.6))
cam, E = camera()
FV = Vector(FIRE)
KC = [
    (19.45, (6.7, -3.1, 1.15), HD + Vector((0, 0, -0.15)), HD, 28, 4.0),
    (22.6, (6.45, -2.6, 1.15), HD + Vector((0, 0, -0.12)), HD, 32, 3.2),
    (23.8, (6.9, -3.6, 1.6), HD, HD, 26, 5.0),
    (26.0, (7.3, -4.4, 2.1), HDS + Vector((0, 0, -0.1)), HDS, 24, 6.0),
    (26.9, (7.0, -3.9, 1.7), HDS + Vector((0, 0, -0.1)), HDS, 26, 6.0),     # still he fights on
    (27.45, (6.35, -2.2, 0.95), FV + Vector((0, 0, 0.1)), FV, 24, 6.0),      # then we dive into his fire...
    (27.85, (6.08, -1.18, 0.5), FV, FV, 22, 8.0),                            # ...the flames fill the frame: the seam to 1974
]
cam_keys(cam, E, whip_in(KC, T0, right_of((6.7, -3.1), HD) * 3.0))
shake(E, 22.55, 22.95, 0.04, 1.0); shake(E, 26.7, 27.1, 0.05, 1.0); shake(E, T0, T1, 0.012, 4.0)
finalize(cam, E, "Y", samples=8, res=(288, 512), exposure=0.45)
finish("Y", [(S, "sold_Y")])
