"""Scene N: night by the creek, 1974 (27.85-40.95 s). A young backpacker at his campfire, a list in his hand: the lost soldier, a panda,
the Abominable Snowman. Out of the dark walks the soldier, rifle in hand. 'I surrender only if my commander orders it.'"""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from lib import *
from eset import *
from story3d import *
from toon3d import perform, animate
T0, T1 = 27.85, 40.95
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
jungle(); night()
tent((-4.3, 0.35))
FIRE = campfire("fire", (-2.45, -0.85), T0, T1, big=0.9, power=55, glow=0.3)
LOGC, LOGYAW = (-1.6, -0.25), -20               # he faces three-quarters to us, the fire at his right
log_seat("seatlog", LOGC, LOGYAW, 1.4)
YAW = R(LOGYAW - 90); fwd = Vector((math.cos(YAW), math.sin(YAW), 0))
BA = tuple((Vector((*LOGC, 0)) + fwd * 0.17)[:2])
B = person("pack_N", "backpacker"); lst = paper("list_N", B.arm["R"][2], (0.9, 0.86, 0.7))
perform(B, FR, FPS, BA, YAW, [
    (T0, P("neutral", "read", sit=1.0, hpitch=12), 0.3),                 # his list
    (30.8, P("happy", "read", sit=1.0, hpitch=0, hyaw=10), 0.3),         # the lost soldier
    (32.4, P("neutral", "open", sit=1.0, hroll=6), 0.3),                 # a panda
    (34.0, P("laugh", "open", sit=1.0), 0.3),                            # and the Abominable Snowman
    (35.6, P("scared", "handsup", sit=1.0, hyaw=60, hpitch=-6), 0.15),   # a rifle: hands up
    (37.6, P("surprised", "open", sit=1.0, hyaw=60, hpitch=-8), 0.5),
    (39.6, P("happy", "lap", sit=1.0, hyaw=55, hpitch=-8), 0.4)], chair=(-0.17, 0.42), blink=(29.4, 33.1, 38.7))
# the soldier walks out of the dark to the fire, rifle at the ready, and stops facing the backpacker
SA, SB = Vector((2.6, -0.5)), Vector((-0.35, -0.75)); W0, W1 = 34.7, 36.7
def path(t):
    u = max(0.0, min(1.0, (t - W0) / (W1 - W0))); e = u * u * (3 - 2 * u); p = SA.lerp(SB, e); return (p.x, p.y)
face = math.atan2(BA[1] - SB.y, BA[0] - SB.x)
S = person("sold_N", "soldier_old"); gun = rifle("gun_N")
# the walk runs on until his steps have settled (no turn at the stop, so the head never swings), then he acts on the spot,
# turning his head to the backpacker
TS = 37.3
FW = [f for f in FR if (f - 1) / FPS < TS]; FS = [f for f in FR if (f - 1) / FPS >= TS]
animate(S, FW, FPS, path, lambda t: math.pi, gesture=gesture_from(ARMS["ready"]), blink=(31.0,))
y_end = S.root.rotation_euler.z
look = math.degrees(((face - y_end) + math.pi) % (2 * math.pi) - math.pi)
perform(S, FS, FPS, tuple(SB), y_end, [
    (TS, P("neutral", "ready"), 0.3),
    (37.5, P("angry", "ready", hpitch=4, hyaw=look), 0.45)], blink=(37.9,))       # 'I surrender only if my commander orders it.'
hold(S, gun, FR, FPS, [(T0, "hands", 0.3)])
BP = Vector((-1.6, -0.25, 1.2)); SH = Vector((-0.35, -0.75, 1.6)); MID = (BP + SH) / 2
cam, E = camera()
FV = Vector(FIRE)
KC = [
    (27.85, (FV.x + 0.03, FV.y - 0.18, 0.5), FV, FV, 22, 8.0),                # out of the flames of another fire, years later...
    (28.6, (-1.5, -2.6, 1.0), BP + Vector((-0.3, 0, -0.2)), BP, 26, 5.0),    # ...pulling back to the backpacker
    (30.0, (-1.3, -3.3, 1.25), BP + Vector((0, 0, -0.15)), BP, 28, 4.0),
    (33.0, (-1.2, -2.9, 1.22), BP + Vector((0, 0, -0.1)), BP, 31, 3.5),
    (35.4, (-0.7, -3.4, 1.35), MID + Vector((0.2, 0, -0.2)), BP, 24, 5.0),
    (37.4, (-0.85, -3.0, 1.4), MID + Vector((0, 0, -0.15)), MID, 26, 4.5),
    (40.95, (-0.8, -2.8, 1.45), SH + Vector((-0.2, 0, -0.15)), SH, 28, 4.0),
]
cam_keys(cam, E, whip_out(KC, T1, right_of((-0.8, -2.8), SH) * -3.0))
shake(E, 35.55, 36.1, 0.07, 1.0); shake(E, T0, T1, 0.012, 4.0)
finalize(cam, E, "N", samples=8, res=(288, 512), exposure=1.0)
finish("N", [(B, "pack_N"), (S, "sold_N")])
