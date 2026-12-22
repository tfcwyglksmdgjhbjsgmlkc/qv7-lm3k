"""Scene S (0-10.8 s), the hook: the ball room in a storm at night. Lightning cracks, the ball lurches, the engineer staggers and
grins at us; the camera pulls back out through the window gap, up and away until the whole tower stands over the city, a fault
line glowing under the streets; more lightning; then the camera whips up into the clouds (the seam into the day scene)."""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector
from lib import *
from story3d import *
from toon3d import perform
from tower_set import *
T0, T1 = 0.0, 10.8
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
w, bg, _ = sky("storm")
STRIKES = (0.12, 3.85, 8.9)
strikes(bg, STRIKES)
light("SUN", (0, 0, 50), 1.2, col=(1.0, 0.62, 0.42), size=3, rot=(R(62), 0, R(-35)))
S_ = build("storm")
bolt("boltA", (-60, 260, 140), (-75, 240, -300), STRIKES[1], 3)
bolt("boltB", (120, 420, 150), (95, 400, GROUND), STRIKES[2], 8)
clouds()
rain(T0, T1)
# the fault line: a jagged crack in the ground near the tower that glows red as it is named (~7.0 s)
import random as _r
r2 = _r.Random(4); pts = [Vector((-700, -260 + i * 0, GROUND + 0.6)) for i in range(1)]
for i in range(1, 40):
    p = Vector((-700 + i * 36, -260 + i * 13 + r2.uniform(-9, 9), GROUND + 0.6)); pts.append(p)
fm = emit("faultm", (1.0, 0.12, 0.03), 0.0)
for i in range(len(pts) - 1):
    d = pts[i + 1] - pts[i]; o = cyl(f"fault{i}", (0, 0, 0), 6.5, d.length, fm, v=6); o.rotation_mode = "QUATERNION"
    o.rotation_quaternion = d.to_track_quat("Z", "Y"); o.location = (pts[i] + pts[i + 1]) / 2; o.visible_shadow = False
es = fm.node_tree.nodes["Emission"].inputs["Strength"]
for t, v in ((6.6, 0.0), (7.3, 40.0), (8.4, 28.0), (10.8, 28.0)): es.default_value = v; es.keyframe_insert("default_value", frame=F(t))
# ball: a lurch at each of the first two strikes
def swing(t):
    ax = ay = 0.0
    for st, amp in ((STRIKES[0], 5.5), (STRIKES[1], 2.5)):
        if t > st:
            u = t - st; e = math.exp(-u / 2.2) * min(1.0, u / 0.25)
            ax += amp * e * math.sin(2 * math.pi * u / 2.6); ay += amp * 0.35 * e * math.sin(2 * math.pi * u / 2.6 + 0.9)
    return ax, ay
for f in FR:
    ax, ay = swing((f - 1) / FPS); S_["pivot"].rotation_euler = (R(ax), R(ay), 0); S_["pivot"].keyframe_insert("rotation_euler", frame=f)
# the engineer
AT = (-1.35, -4.35); YAW = R(-62)
T = engineer("eng_S"); T.collide()
K = [(T0, P("happy", hyaw=55, hpitch=-14), 0.2),
     (STRIKES[0] + 0.06, P("terror", hyaw=40, hpitch=-6, lean=-20), 0.12),   # the strike: he flinches back, arms up
     (0.85, P("pant", hyaw=45, hpitch=-14), 0.35),                            # catching his breath, hands toward his knees
     (2.35, P("happy", "open", hyaw=-18, hpitch=-2), 0.35),                   # grins at us
     (3.85, P("scared", hyaw=40, hpitch=-14), 0.2),                            # second strike
     (4.6, P("surprised", hyaw=45, hpitch=-18), 0.3),
     (5.4, P("thinking", hyaw=30, hpitch=-10), 0.5)]
perform(T, FR, FPS, AT, YAW, K, blink=(0.9, 2.7, 4.4, 6.5, 9.0))
HD = Vector((AT[0], AT[1], 1.45))
cam, E = camera()
KC = [
    (0.0, (-1.45, -8.6, 1.8), HD + Vector((0.3, 0.9, 0.85)), HD, 24, 3.2),
    (0.9, (-0.8, -7.05, 1.45), HD + Vector((0.3, 0.9, 0.85)), HD, 24, 3.2),
    (1.6, (-0.68, -6.8, 1.5), HD + Vector((0.32, 1.0, 0.95)), HD, 24, 3.2),
    (2.4, (-0.62, -6.6, 1.6), HD + Vector((0.12, 0.6, 0.55)), HD, 25, 3.5),
    (3.1, (-1.1, -8.5, 3.0), Vector((-0.6, -1.6, 2.1)), Vector((-0.6, -1.6, 2.1)), 22, 8.0),
    (4.0, (0.4, -19.0, 8.5), Vector((0, 0, 3.0)), Vector((0, 0, 3.0)), 20, 16.0),
    (5.0, (4.0, -38.0, 20.0), Vector((0, 0, -4.0)), Vector((0, 0, -4.0)), 19, 16.0),
    (6.6, (30.0, -150.0, 70.0), Vector((0, 0, -120.0)), Vector((0, 0, -120.0)), 20, 16.0),     # the whole tower over the city
    (8.4, (40.0, -230.0, 95.0), Vector((-40, 0, -260.0)), Vector((-40, 0, -260.0)), 22, 16.0),  # down to the glowing fault line
    (10.5, (44.0, -250.0, 105.0), Vector((0, 60, -150.0)), Vector((0, 60, -150.0)), 22, 16.0),
]
cam_keys(cam, E, whip_out(KC, T1, (0, 0, 160), d=0.35))
shake(E, STRIKES[0], STRIKES[0] + 1.0, 0.3, 1.0)
shake(E, 0.0, T1, 0.015, 4.0)
shake(E, STRIKES[1], STRIKES[1] + 0.6, 0.35, 1.2)
shake(E, STRIKES[2], STRIKES[2] + 0.6, 0.5, 1.2)
finalize(cam, E, "S", samples=8, res=(288, 512), exposure=0.15)
mist()
finish("S", [(T, "eng_S")])
