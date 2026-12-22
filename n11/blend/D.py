"""Scene D (10.85-30.2 s), the day the ball goes in (flashback, bright day). The camera comes down out of the sky onto the tower
and flies in through a window gap: the plain steel ball hangs from its cables, the engineer shows it off; his boss storms in
('Are we building an office tower, or a wrecking ball?'); the engineer sprays it gold from the bottom up, tourists walk in and stare
and one takes a photo; the ball barely moves for years and the boss crowns it with a giant red Christmas bow. Whip out at the end."""
import bpy, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector, Matrix
from lib import *
from story3d import *
from toon3d import perform, animate, _mat, _obj, _sph, _cyl
from tower_set import *
T0, T1 = 10.85, 30.2
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
w, bg, _ = sky("day"); bg.inputs[1].default_value = 1.15
light("SUN", (0, 0, 50), 3.2, col=(1.0, 0.93, 0.82), size=2, rot=(R(50), 0, R(-30)))
S_ = build("day")
clouds(8, col=(0.85, 0.85, 0.88), alpha=0.55)
paint = S_["paint"]
for t, v in ((T0, 0.0), (20.3, 0.0), (22.0, 1.0)): paint.outputs[0].default_value = v; paint.outputs[0].keyframe_insert("default_value", frame=F(t))
# the bands turn gold with the paint (switched as the paint line passes them)
gb = S_["gold_band"]
for k, b in enumerate(S_["bands"]):
    tz = 20.3 + 1.7 * (k + 1) / 6
    b2 = b.copy(); b2.data = b.data.copy(); bpy.context.scene.collection.objects.link(b2); b2.data.materials[0] = gb
    key_vis(b, None, tz); key_vis(b2, tz, None)      # the steel band hides as the paint line passes; the gold one appears
# sparkle of fresh paint: glints on the ball while it is painted
for i in range(10):
    a = 2 * math.pi * i / 10 - 1.2; z = -2.2 + 4.4 * i / 9
    gl = sphere(f"glint{i}", (0, 0, 0), 0.05, emit(f"glintm{i}", (1, 0.9, 0.5), 30), sub=1); gl.parent = S_["pivot"]
    rr = math.sqrt(max(0.01, BR * BR - z * z)) + 0.03; gl.location = (math.cos(a) * rr - 0.0, -abs(math.sin(a)) * rr - 0.05, BZ - CEIL + z)
    tt = 20.3 + 1.7 * (z + 3) / 6; key_vis(gl, tt, tt + 0.35)
# a big red Christmas bow and ornament cap on top of the ball (the boss's joke, ~27.4 s)
red = _mat("bowred", (0.75, 0.02, 0.02)); capm = pbr("capm", (0.8, 0.72, 0.4), rough=0.3, metal=1.0)
bow = bpy.data.objects.new("bow", None); bpy.context.scene.collection.objects.link(bow); bow.parent = S_["pivot"]; bow.location = (0, -0.3, BZ - CEIL + BR + 0.35)
_obj("bow_knot", _sph(0.22, 16, 8), red, bow, loc=(0, 0, 0), ink=0.03)
for sgn in (1, -1):
    _obj(f"bow_loop{sgn}", _sph(0.4, 16, 8), red, bow, loc=(sgn * 0.48, 0, 0.12), scale=(1.0, 0.35, 0.62), rot=(0, R(-20 * sgn), 0), ink=0.03)
    _obj(f"bow_tail{sgn}", lambda: bpy.ops.mesh.primitive_cube_add(size=1), red, bow, loc=(sgn * 0.3, -0.02, -0.45), scale=(0.16, 0.04, 0.7), rot=(0, R(18 * sgn), 0), ink=0.02)
_obj("orn_cap", _cyl(0.45, 0.35, 24), capm, S_["pivot"], loc=(0, 0, BZ - CEIL + BR + 0.05), ink=0.02)
for o in [bow, bpy.data.objects["orn_cap"]]:
    base = o.scale.copy()
    for f in FR:
        t = (f - 1) / FPS; u = (t - 27.35) / 0.35
        k = 0 if u <= 0 else (1 + 0.35 * math.sin(math.pi * min(u, 1.0)) if u < 1 else 1.0)
        o.scale = base * max(1e-4, k); o.keyframe_insert("scale", frame=f)
# the ball barely moves: a slow small sway
for f in FR:
    t = (f - 1) / FPS; S_["pivot"].rotation_euler = (R(0.25 * math.sin(t * 2 * math.pi / 6.5)), R(0.15 * math.sin(t * 2 * math.pi / 8.0 + 1)), 0)
    S_["pivot"].keyframe_insert("rotation_euler", frame=f)
# ---------------------------------------------------------------- people
AT = (-1.35, -4.35); YAW = R(-62)
E_ = engineer("eng_D"); E_.collide()
KE = [(T0, P("happy", "open", hyaw=40, hpitch=-12), 0.2),                  # showing off his ball
      (13.2, P("happy", "open", hyaw=-10, hpitch=-4), 0.4),
      (15.6, P("surprised", hyaw=-60, hpitch=0), 0.25),                    # the boss bursts in
      (16.6, P("scared", hyaw=-60, hpitch=2), 0.3),                        # shrinks under the shouting
      (17.9, P("sad", hyaw=-40, hpitch=6), 0.4),                           # hurt, eyes welling
      (18.7, P("cry", hyaw=-10), 0.4),                                     # wipes his tears
      (19.75, P("thinking", hyaw=30, hpitch=-10), 0.4),                    # it gets weirder
      (20.2, P("happy", "point", hyaw=55, hpitch=-14), 0.3),               # sprays it gold
      (22.3, P("happy", "open", hyaw=-10), 0.35),                          # opens it to tourists
      (24.9, P("sad", hyaw=10), 0.5),                                      # years of nothing
      (25.9, P("cry", hyaw=-20), 0.45),                                    # 'priciest Christmas ornament': he cries
      (27.6, P("angry", hyaw=-50), 0.3)]                                   # the bow: angry, still teary                                   # the bow
perform(E_, FR, FPS, AT, YAW, KE, blink=(11.9, 14.4, 18.2, 21.5, 25.8, 29.0))
BAT = (1.45, -4.65); BYAW = R(-125)
B_ = boss("boss_D"); B_.collide()
BW0, BW1 = 13.6, 15.7     # walks in from the right
def bpath(t):
    u = max(0.0, min(1.0, (t - BW0) / (BW1 - BW0))); u = u * u * (3 - 2 * u)
    return (6.2 + (BAT[0] - 6.2) * u, -4.9 + (BAT[1] + 4.9) * u)
walk_fr = [f for f in FR if (f - 1) / FPS < BW1 + 0.2]
animate(B_, walk_fr, FPS, bpath, lambda t: BYAW, blink=(14.5,))
KB = [(BW1 + 0.2, P("angry", hyaw=10), 0.3),
      (16.2, P("angry", "point", hyaw=40, hpitch=-6), 0.25),             # 'Are we building an office tower...'
      (17.5, P("angry", "open", hyaw=0), 0.25),                           # '...or a wrecking ball?'
      (18.6, P("laugh", hyaw=30), 0.3),                                   # laughs at him
      (19.6, P("angry", hyaw=50, hpitch=-14), 0.4),
      (22.4, P("surprised", hyaw=60, hpitch=-10), 0.3),
      (23.6, P("thinking", hyaw=40, hpitch=-8), 0.4),
      (25.0, P("happy", hyaw=0), 0.4),
      (26.9, P("laugh", "reach", hyaw=40, hpitch=-16), 0.3),             # hangs the bow, laughing
      (28.3, P("laugh", hyaw=0), 0.3)]
perform(B_, [f for f in FR if f not in walk_fr], FPS, BAT, BYAW, KB, blink=(18.9, 23.9, 29.5))
TOUR = []
for nm, coat, trou, a, b_, yaw_ in (("tour1_D", (0.12, 0.45, 0.3), (0.25, 0.2, 0.12), (-6.4, -6.3), (-0.25, -5.5), R(25)),
                                    ("tour2_D", (0.6, 0.12, 0.42), (0.08, 0.08, 0.1), (6.4, -6.5), (0.55, -5.75), R(-150))):
    Tt = tourist(nm, coat, trou); Tt.collide(); TOUR.append((Tt, nm))
    w0, w1 = (22.2, 24.0) if nm.startswith("tour1") else (22.5, 24.3)
    def tp(t, a=a, b_=b_, w0=w0, w1=w1):
        u = max(0.0, min(1.0, (t - w0) / (w1 - w0))); u = u * u * (3 - 2 * u); return (a[0] + (b_[0] - a[0]) * u, a[1] + (b_[1] - a[1]) * u)
    wf = [f for f in FR if (f - 1) / FPS < w1 + 0.2]
    animate(Tt, wf, FPS, tp, lambda t, y=yaw_: y, blink=(23.0,))
    KT = [(w1 + 0.2, P("surprised", hyaw=30 if nm.startswith("tour1") else -30, hpitch=-24), 0.3),
          (24.9, P("happy", "open", hyaw=20 if nm.startswith("tour1") else -20, hpitch=-20), 0.35),
          (25.5, P("happy", "read", hyaw=0, hpitch=-14), 0.4),   # photo
          (27.6, P("laugh", hyaw=-50 if nm.startswith("tour1") else 50), 0.3),
          (29.0, P("happy", hyaw=-30 if nm.startswith("tour1") else 30), 0.4)]
    perform(Tt, [f for f in FR if f not in wf], FPS, b_, yaw_, KT, blink=(26.4, 29.3))
    if nm.startswith("tour2"): flash(Vector((0.6, -5.0, 1.6)), 26.0, energy=400)
# ---------------------------------------------------------------- camera: down from the sky, in through the window, then the room
HD = Vector((AT[0], AT[1], 1.45)); BH = Vector((BAT[0], BAT[1], 1.5)); MID = (HD + BH) / 2
cam, E = camera()
KC = [
    (T0 + 0.3, (14.0, -60.0, 40.0), Vector((0, 0, 4.0)), Vector((0, 0, 4.0)), 22, 16.0),          # the tower top in the sun
    (12.2, (2.0, -22.0, 7.0), Vector((0, 0, 3.0)), Vector((0, 0, 3.0)), 21, 12.0),
    (13.1, (0.0, -9.3, 3.4), Vector((0, 0, 2.6)), Vector((0, 0, 2.6)), 21, 8.0),                 # through the window gap
    (14.2, (-0.9, -7.6, 2.0), HD + Vector((0.5, 1.2, 1.0)), HD, 22, 4.0),                       # the engineer and his ball
    (15.6, (-0.45, -8.9, 1.85), MID + Vector((-0.3, 0.8, 0.5)), MID + Vector((-0.3, 0, 0)), 19, 4.0),      # both in frame (the engineer was cut at the left)
    (15.95, (-0.4, -8.85, 1.85), MID + Vector((-0.3, 0.8, 0.5)), MID + Vector((-0.3, 0, 0)), 19, 4.0),     # hold on both, then a quick push to the boss
    (16.3, (0.6, -6.9, 1.6), BH + Vector((-0.2, 0.6, 0.25)), BH, 24, 3.2),                     # the boss shouts
    (18.8, (0.75, -6.75, 1.6), BH + Vector((-0.1, 0.6, 0.2)), BH, 25, 3.2),
    (19.35, (-1.3, -7.0, 1.6), HD + Vector((0.0, 0.9, 0.55)), HD, 23, 3.2),                     # his tears
    (20.1, (-0.6, -7.6, 1.6), Vector((-0.4, -1.0, 2.6)), Vector((-0.4, -1.0, 2.6)), 21, 6.0),    # the spray: up the ball
    (21.9, (-0.4, -7.9, 2.2), Vector((-0.3, -0.5, 3.6)), Vector((-0.3, -0.5, 3.6)), 21, 6.0),
    (23.2, (0.0, -8.75, 2.4), Vector((0, -3.0, 1.8)), Vector((0, -5.0, 1.4)), 18, 8.0),           # tourists come in
    (24.8, (0.1, -8.7, 2.3), Vector((0, -3.0, 1.9)), Vector((0, -5.0, 1.4)), 18, 8.0),
    (27.0, (0.05, -8.4, 2.1), Vector((0.0, -2.4, 2.7)), Vector((0.05, -4.6, 1.6)), 17.5, 6.0),     # the bow (wider: the engineer stays in frame)
    (29.85, (0.1, -8.2, 2.0), Vector((0.05, -2.4, 2.6)), Vector((0.05, -4.6, 1.6)), 17.5, 6.0),
]
KC = whip_in(KC, T0, (0, 0, -140), d=0.3)
cam_keys(cam, E, whip_out(KC, T1, (40, 0, 0), d=0.35))
shake(E, T0, T1, 0.012, 4.0)
shake(E, 16.2, 16.7, 0.08, 1.0)
finalize(cam, E, "D", samples=8, res=(288, 512), exposure=0.0)
mist(col=(0.55, 0.65, 0.8), k=0.55, start=60, depth=700)
finish("D", [(E_, "eng_D"), (B_, "boss_D")] + TOUR)
