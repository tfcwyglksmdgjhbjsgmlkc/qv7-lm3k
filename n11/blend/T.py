"""Scene T (30.25-68.2 s), the typhoon. Outside in the storm, the camera flies in through the window gap: the room sways (lamps
swing, a cup of coffee tips over), the ball wakes up and swings over a metre; out again to see the whole tower lean one way while the
ball pulls the other (arrows); back in, the engineer leans against the sway holding a bowl of soup that never spills; out and up as
the storm clears at dawn and the tower stands straight; back in to the boss ('Okay... can we give it a name?') and the Damper Babies
mascots pop up and wave."""
import bpy, bmesh, math, sys, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from mathutils import Vector, Matrix
from lib import *
from story3d import *
from toon3d import perform, _mat, _obj, _sph, _cyl
from tower_set import *
T0, T1 = 30.25, 68.2
s = reset(T0, T1); FR = range(s.frame_start, s.frame_end + 1)
TT = lambda f: (f - 1) / FPS
def sm(u): u = max(0.0, min(1.0, u)); return u * u * (3 - 2 * u)
w, bg, skymix = sky("clearing")
for t, v in ((T0, 0.0), (56.8, 0.0), (60.4, 1.0)): skymix.inputs[0].default_value = v; skymix.inputs[0].keyframe_insert("default_value", frame=F(t))
STRIKES = (31.0, 33.9, 38.7, 43.6, 49.7)
strikes(bg, STRIKES)
sun = light("SUN", (0, 0, 50), 0.8, col=(1.0, 0.62, 0.42), size=3, rot=(R(62), 0, R(-35)))
for t, v in ((T0, 0.8), (56.8, 0.8), (60.4, 3.0)): sun.data.energy = v; sun.data.keyframe_insert("energy", frame=F(t))
S_ = build("typhoon"); bldg = S_["bldg"]; pivot = S_["pivot"]
bolt("boltA", (-60, 260, 140), (-75, 240, -300), STRIKES[0], 3)
bolt("boltB", (110, 300, 150), (95, 280, GROUND), STRIKES[2], 8)
bolt("boltC", (-90, 330, 150), (-70, 320, GROUND), STRIKES[4], 9)
clouds()
rn = rain(T0, T1); key_vis(rn, None, 58.6)
bpy.context.view_layer.update()
REST = bldg.matrix_world.copy()
def attach(o):
    """hang an object (or a character's root) on the building so it sways with it; its own keys stay in world coordinates at rest"""
    o.parent = bldg; o.matrix_parent_inverse = REST.inverted()
# ---------------------------------------------------------------- the building's sway (seen from outside) and the ball's swing
def sway(t):     # degrees about y; negative = the top leans left (toward -x)
    k = sm((t - 47.3) / 0.8) * (1 - sm((t - 51.2) / 0.9))
    return -0.22 * k * math.sin(2 * math.pi * (t - 47.6) / 3.2 + math.pi / 2) if k > 0 else 0.0
def ball_amp(t):
    if t < 35.5: return 1.2
    if t < 41.8: return 1.2 + 2.0 * sm((t - 35.5) / 5.0)
    if t < 47.2: return 3.2 + 3.2 * sm((t - 41.8) / 1.0)          # the ball wakes up: over a metre
    if t < 56.6: return 3.4
    return 3.4 - 3.0 * sm((t - 56.6) / 3.5)
for f in FR:
    t = TT(f); sw = sway(t); bldg.rotation_euler = (0, R(sw), 0); bldg.keyframe_insert("rotation_euler", frame=f)
    if 47.3 < t < 52.1:   # outside: the ball pulls against the lean
        ay = -sw * 22.0
    else:
        ay = ball_amp(t) * math.sin(2 * math.pi * (t - T0) / 3.0)
    ax = 0.35 * ball_amp(t) * math.sin(2 * math.pi * (t - T0) / 3.0 + 1.1)
    pivot.rotation_euler = (R(ax), R(ay), 0); pivot.keyframe_insert("rotation_euler", frame=f)
# ---------------------------------------------------------------- swinging pendant lamps
shade = _mat("shade", (0.75, 0.55, 0.18)); bulb = emit("bulb", (1.0, 0.82, 0.55), 25.0); cordm = _mat("cord", (0.02, 0.02, 0.02))
LAMPS = []
for k, (x, y) in enumerate(((-5.0, -4.6), (5.0, -4.4), (-6.0, 1.4), (6.0, 1.2), (2.6, -6.2))):
    pv = bpy.data.objects.new(f"lpiv{k}", None); bpy.context.scene.collection.objects.link(pv); pv.location = (x, y, CEIL)
    L = 6.0 if k < 4 else 6.1
    _obj(f"lcord{k}", _cyl(0.012, L, 6), cordm, pv, loc=(0, 0, -L / 2), ink=0.0)
    _obj(f"lshade{k}", lambda: bpy.ops.mesh.primitive_cone_add(vertices=20, radius1=0.32, radius2=0.08, depth=0.28), shade, pv, loc=(0, 0, -L - 0.1), ink=0.012)
    _obj(f"lbulb{k}", _sph(0.09, 12, 6), bulb, pv, loc=(0, 0, -L - 0.22), ink=0.0)
    lt = bpy.data.lights.new(f"lamp_l{k}", "POINT"); lt.energy = 40; lt.color = (1.0, 0.8, 0.55); lt.shadow_soft_size = 0.2
    lo = bpy.data.objects.new(f"lamp_l{k}", lt); bpy.context.scene.collection.objects.link(lo); lo.parent = pv; lo.location = (0, 0, -L - 0.35)
    attach(pv); LAMPS.append((pv, k))
def lamp_amp(t):
    a = 3.0
    if 35.2 < t < 42.5: a = 3 + 11 * sm((t - 35.2) / 2.5)
    elif 51.0 < t < 57.2: a = 9
    elif t >= 57.2: a = 9 - 8 * sm((t - 57.2) / 3)
    return a
for f in FR:
    t = TT(f)
    for pv, k in LAMPS:
        pv.rotation_euler = (R(0.4 * lamp_amp(t) * math.sin(2 * math.pi * t / 2.4 + k)), R(lamp_amp(t) * math.sin(2 * math.pi * t / 2.4 + 0.5 * k)), 0)
        pv.keyframe_insert("rotation_euler", frame=f)
# ---------------------------------------------------------------- the desk and the cup of coffee that tips over (~40.5 s)
from props3d import table
TB = table((3.15, -5.85), R(-20), name="desk")
for o in [TB["top"]] + TB["legs"]: attach(o)
white = _mat("cupw", (0.92, 0.92, 0.9)); coffee = _mat("coffee", (0.16, 0.07, 0.025))
cupp = bpy.data.objects.new("cup_pivot", None); bpy.context.scene.collection.objects.link(cupp); cupp.location = (2.95, -5.72, 0.75)
_obj("cup", _cyl(0.085, 0.17, 16), white, cupp, loc=(0, 0.085, 0.085), ink=0.008)
_obj("cupcoffee", _cyl(0.075, 0.005, 16), coffee, cupp, loc=(0, 0.085, 0.168), ink=0.0)
attach(cupp)
pud = _obj("puddle", _cyl(0.38, 0.004, 24), coffee, None, loc=(2.95, -5.9, 0.752), ink=0.0); attach(pud)
for f in FR:
    t = TT(f); u = sm((t - 40.45) / 0.22)
    cupp.rotation_euler = (R(95 * u), 0, 0); cupp.keyframe_insert("rotation_euler", frame=f)
    g = sm((t - 40.55) / 0.9); pud.scale = (max(1e-3, g), max(1e-3, g * 0.8), 1); pud.keyframe_insert("scale", frame=f)
# ---------------------------------------------------------------- people
AT = (-1.35, -4.35); YAW = R(-62); BAT = (1.25, -4.7); BYAW = R(-125)
E_ = engineer("eng_T"); E_.collide(); B_ = boss("boss_T"); B_.collide()
attach(E_.root); attach(B_.root)
KE = [(T0, P("scared", "open", hyaw=40, hpitch=-8), 0.2),
      (31.0, P("terror", hyaw=30), 0.15),                            # lightning: flinches, arms up
      (32.6, P("pant", hyaw=40, hpitch=-10), 0.4),                   # heaving breaths
      (35.6, P("scared", "open", hyaw=20, lean=-6), 0.3),            # the tower sways
      (38.75, P("terror", hyaw=30, hpitch=-10), 0.15),               # lightning: flinches
      (39.6, P("pant", hyaw=30, hpitch=-14), 0.4),                   # heaving breaths
      (40.5, P("terror", hyaw=-40), 0.2),                            # coffee
      (42.0, P("surprised", hyaw=55, hpitch=-20), 0.25),            # the ball wakes up
      (44.6, P("happy", "open", hyaw=50, hpitch=-16), 0.4),
      (47.2, P("happy", hyaw=-10), 0.4),
      (51.4, P("happy", "read", hyaw=-14, hpitch=6, lean=9), 0.5),   # the soup: he leans against each sway
      (52.9, P("happy", "read", hyaw=-14, hpitch=6, lean=-9), 0.9),
      (54.4, P("happy", "read", hyaw=-14, hpitch=6, lean=9), 0.9),
      (55.9, P("happy", "read", hyaw=-14, hpitch=6, lean=-6), 0.9),
      (57.0, P("relief", hyaw=-20), 0.6),                            # the storm passes: one long breath out
      (59.6, P("happy", hyaw=-30), 0.5),
      (61.5, P("happy", hyaw=-80), 0.4),                             # looks at his boss
      (63.7, P("laugh", hyaw=-30), 0.3),
      (65.6, P("happy", "open", hyaw=-20), 0.4)]
perform(E_, FR, FPS, AT, YAW, KE, blink=(33.2, 37.0, 46.0, 49.5, 54.7, 59.6, 62.8, 66.9))
KB = [(T0, P("scared", hyaw=-30, hpitch=-6), 0.2),
      (31.0, P("terror", hyaw=-20), 0.15),
      (33.4, P("scared", hyaw=-30, hpitch=-6), 0.4),
      (36.4, P("scared", "handsup", hyaw=-10), 0.3),
      (38.75, P("terror", hyaw=-30, hpitch=-6), 0.15),               # lightning
      (39.5, P("surprised", hyaw=-30, hpitch=-24), 0.3),             # lamps swing over him
      (40.5, P("surprised", hyaw=60, hpitch=10), 0.2),               # his coffee!
      (41.3, P("angry", hyaw=60, hpitch=12), 0.25),
      (42.0, P("terror", hyaw=-50, hpitch=-10), 0.25),
      (45.0, P("surprised", hyaw=-50, hpitch=-16), 0.4),
      (47.4, P("pant", hyaw=-40), 0.5),                              # catches his breath
      (51.5, P("thinking", hyaw=-40), 0.5),
      (57.0, P("relief", hyaw=-30), 0.5),                            # the storm passes
      (60.3, P("cry", hyaw=-20), 0.5),                               # breaks down in relieved tears
      (61.5, P("sad", "point", hyaw=10, hpitch=-6), 0.4),            # 'Okay... can we give it a name?' (sniffling)
      (62.4, P("happy", "open", hyaw=0), 0.3),
      (64.0, P("laugh", hyaw=20), 0.3),
      (66.0, P("happy", hyaw=0), 0.4)]
perform(B_, FR, FPS, BAT, BYAW, KB, blink=(34.0, 38.0, 47.5, 53.0, 58.5, 63.5, 67.0))
# the soup bowl between his hands, kept level (51.0-56.9 s)
bowlm = _mat("bowl", (0.85, 0.3, 0.15)); soup = _mat("soup", (0.85, 0.55, 0.15))
bowl = bpy.data.objects.new("bowl", None); bpy.context.scene.collection.objects.link(bowl)
_obj("bowl_m", _sph(0.13, 20, 10), bowlm, bowl, loc=(0, 0, 0.02), scale=(1, 1, 0.55), ink=0.012)
_obj("bowl_soup", _cyl(0.115, 0.01, 20), soup, bowl, loc=(0, 0, 0.065), ink=0.0)
key_vis(bowl, 51.1, 57.1)
for o in bowl.children: key_vis(o, 51.1, 57.1)
sc = bpy.context.scene
for f in FR:
    t = TT(f)
    if 51.0 <= t <= 57.2:
        sc.frame_set(f); hl = E_.arm["L"][2].matrix_world.translation; hr = E_.arm["R"][2].matrix_world.translation
        bowl.location = (hl + hr) / 2 + Vector((0, 0, 0.03))
    else: bowl.location = (AT[0], AT[1], -5)
    bowl.keyframe_insert("location", frame=f)
# ---------------------------------------------------------------- arrows (outside, 48.4-51.3 s): the tower leans left, the ball pulls right
def arrow(name, col, at, dirx, length=7.0, h=1.6):
    bm = bmesh.new(); sx = 1 if dirx > 0 else -1
    pts = [(0, -h * 0.3), (length * 0.62, -h * 0.3), (length * 0.62, -h * 0.6), (length, 0), (length * 0.62, h * 0.6), (length * 0.62, h * 0.3), (0, h * 0.3)]
    vs = [bm.verts.new((sx * (x - length / 2), 0, z)) for x, z in pts]; bm.faces.new(vs)
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(o)
    o.data.materials.append(emit(name + "_m", col, 6.0)); o.location = at; o.visible_shadow = False
    sol = o.modifiers.new("ink", "SOLIDIFY"); sol.thickness = 0.15
    return o
A1 = arrow("arrow_tower", (1.0, 0.12, 0.08), (-4.0, -13.0, 23.0), -1)
A2 = arrow("arrow_ball", (1.0, 0.75, 0.15), (3.5, -13.0, 3.2), 1, length=6.0, h=1.4)
for o, t0 in ((A1, 48.5), (A2, 49.4)):
    base = o.scale.copy()
    for f in FR:
        t = TT(f); u = (t - t0) / 0.3; k = 0 if u <= 0 else (1 + 0.3 * math.sin(math.pi * min(u, 1)) if u < 1 else 1)
        k *= 1 - sm((t - 51.0) / 0.25)
        o.scale = base * max(1e-4, k); o.keyframe_insert("scale", frame=f)
        o.location.x = (-4.0 if o is A1 else 3.5) + (-0.8 if o is A1 else 0.8) * math.sin(2 * math.pi * max(0, t - t0) / 1.0) * (1 if t > t0 else 0); o.keyframe_insert("location", frame=f)
# ---------------------------------------------------------------- the Damper Babies: little round mascots that pop up and wave (63.7 s)
INK_ = _mat("mink", (0.01, 0.01, 0.01)); WH = _mat("mwh", (1, 1, 1))
BABIES = []
for k, (x, y, col, t0) in enumerate(((-0.55, -5.7, (0.8, 0.05, 0.04), 63.7), (0.6, -5.95, (0.95, 0.7, 0.05), 63.95),
                                     (-1.15, -5.15, (0.05, 0.45, 0.12), 64.2), (1.2, -5.3, (0.05, 0.05, 0.06), 64.45))):
    root = bpy.data.objects.new(f"baby{k}", None); bpy.context.scene.collection.objects.link(root)
    bm_ = _mat(f"babym{k}", col)
    _obj(f"baby{k}_body", _sph(0.26, 24, 12), bm_, root, loc=(0, 0, 0.36), ink=0.018)
    for sgn in (1, -1):
        _obj(f"baby{k}_eyew{sgn}", _sph(0.07, 12, 6), WH, root, loc=(-0.2, sgn * 0.09, 0.44), scale=(0.5, 1, 1.25), ink=0.008)
        _obj(f"baby{k}_eye{sgn}", _sph(0.035, 10, 5), INK_, root, loc=(-0.235, sgn * 0.08, 0.43), ink=0.0)
        _obj(f"baby{k}_leg{sgn}", _cyl(0.018, 0.14, 6), INK_, root, loc=(0, sgn * 0.09, 0.07), ink=0.0)
        _obj(f"baby{k}_foot{sgn}", _sph(0.04, 10, 5), INK_, root, loc=(-0.02, sgn * 0.09, 0.015), scale=(1.4, 1, 0.6), ink=0.0)
    _obj(f"baby{k}_mouth", lambda: bpy.ops.mesh.primitive_torus_add(major_radius=0.07, minor_radius=0.014, major_segments=20, minor_segments=6), INK_, root,
         loc=(-0.24, 0, 0.33), rot=(0, R(90), 0), scale=(1, 1, 0.6), ink=0.0)
    arms = []
    for sgn in (1, -1):
        ap = bpy.data.objects.new(f"baby{k}_arm{sgn}", None); bpy.context.scene.collection.objects.link(ap); ap.parent = root; ap.location = (0, sgn * 0.25, 0.38)
        _obj(f"baby{k}_armm{sgn}", _cyl(0.016, 0.2, 6), INK_, ap, loc=(0, sgn * 0.1, 0), rot=(R(90), 0, 0), ink=0.0)
        _obj(f"baby{k}_hand{sgn}", _sph(0.035, 10, 5), WH, ap, loc=(0, sgn * 0.2, 0), ink=0.006)
        arms.append((ap, sgn))
    root.location = (x, y, 0)
    yaw = math.atan2(-8.4 - y, 0.1 - x) ; root.rotation_euler = (0, 0, yaw + math.pi)   # faces the camera (local -x is the face)
    attach(root); BABIES.append((root, arms, t0, k))
for f in FR:
    t = TT(f)
    for root, arms, t0, k in BABIES:
        u = (t - t0) / 0.35; sc_ = 0 if u <= 0 else (1 + 0.35 * math.sin(math.pi * min(u, 1)) if u < 1 else 1)
        root.scale = (max(1e-4, sc_),) * 3; root.keyframe_insert("scale", frame=f)
        hop = abs(math.sin(2 * math.pi * 1.6 * max(0, t - t0 - 0.35) + k)) * 0.12 if t > t0 + 0.35 else 0
        root.location.z = hop; root.keyframe_insert("location", index=2, frame=f)
        for ap, sgn in arms:
            wv = R(50 + 30 * math.sin(2 * math.pi * 2.2 * t + k)) if (t > t0 + 0.3 and sgn == (1 if k % 2 else -1)) else R(-35)
            ap.rotation_euler = (sgn * wv, 0, 0); ap.keyframe_insert("rotation_euler", frame=f)
# ---------------------------------------------------------------- camera
HD = Vector((AT[0], AT[1], 1.45)); BH = Vector((BAT[0], BAT[1], 1.5)); MID = (HD + BH) / 2
cam, E = camera()
KC = [
    (T0 + 0.3, (-30.0, -60.0, 8.0), Vector((0, 0, 4.0)), Vector((0, 0, 4.0)), 22, 16.0),
    (33.8, (-8.0, -24.0, 5.0), Vector((0, 0, 3.5)), Vector((0, 0, 3.5)), 21, 12.0),
    (35.3, (-1.2, -12.5, 4.0), Vector((0, 0, 3.0)), Vector((0, 0, 3.0)), 21, 8.0),
    (36.2, (-0.5, -8.4, 3.2), Vector((-0.3, -3.0, 2.2)), Vector((-0.3, -3.0, 2.2)), 21, 6.0),
    (37.6, (0.0, -8.5, 1.9), MID + Vector((0, 1.0, 0.4)), MID, 19, 4.0),
    (39.5, (0.3, -8.1, 1.55), Vector((1.5, -5.2, 3.2)), Vector((1.25, -4.7, 1.6)), 19, 6.0),          # lamps swing over the boss
    (40.4, (2.05, -7.25, 1.4), Vector((3.0, -5.75, 0.85)), Vector((3.0, -5.75, 0.85)), 26, 4.0),    # coffee spills
    (41.5, (2.05, -7.2, 1.35), Vector((2.95, -5.7, 0.8)), Vector((2.95, -5.7, 0.8)), 26, 4.0),
    (42.4, (0.1, -7.8, 0.95), Vector((0, 0, 3.2)), Vector((0, 0, 3.2)), 17, 6.0),                   # the ball wakes up
    (44.6, (0.0, -7.85, 1.05), Vector((0.0, 0, 3.0)), Vector((0, 0, 3.0)), 14.5, 6.0),        # wide lens, inside the window frames: both men stay in frame
    (46.6, (-0.1, -7.9, 2.6), Vector((0, -1.0, 3.0)), Vector((0, -1.0, 3.0)), 16.5, 8.0),
    (47.3, (0.0, -9.9, 3.8), Vector((0, 0, 3.0)), Vector((0, 0, 3.0)), 20, 10.0),                  # out through the window
    (48.4, (0.0, -42.0, 9.0), Vector((0, 0, 4.0)), Vector((0, 0, 4.0)), 20, 16.0),
    (50.9, (0.0, -45.0, 9.5), Vector((0, 0, 4.5)), Vector((0, 0, 4.5)), 20, 16.0),
    (51.75, (-0.3, -12.0, 3.4), Vector((-0.6, -3.0, 1.8)), Vector((-0.6, -3.0, 1.8)), 21, 8.0),     # back in
    (52.5, (-1.0, -7.9, 1.75), HD + Vector((0.1, 0.4, 0.0)), HD, 23, 4.0),
    (53.2, (-1.15, -6.85, 1.5), HD + Vector((0.08, 0.3, -0.1)), HD, 25, 3.2),                      # the soup
    (56.3, (-1.1, -6.95, 1.55), HD + Vector((0.08, 0.3, -0.1)), HD, 25, 3.2),
    (57.6, (0.0, -10.6, 5.0), Vector((0, 0, 3.0)), Vector((0, 0, 3.0)), 21, 10.0),                 # out and up
    (59.2, (12.0, -80.0, 30.0), Vector((0, 0, -40.0)), Vector((0, 0, -40.0)), 22, 16.0),            # the tower stands straight at dawn
    (60.4, (2.0, -20.0, 6.0), Vector((0, 0, 2.5)), Vector((0, 0, 2.5)), 21, 12.0),
    (61.25, (0.85, -7.15, 1.65), BH + Vector((-0.2, 0.6, 0.15)), BH, 24, 3.5),                      # the boss
    (63.0, (0.8, -7.2, 1.7), BH + Vector((-0.25, 0.6, 0.15)), BH, 24, 3.5),
    (64.4, (0.2, -8.3, 2.0), Vector((0, -3.6, 1.3)), Vector((0, -4.6, 1.0)), 21, 6.0),              # the Damper Babies
    (68.2, (0.1, -8.6, 2.15), Vector((0, -3.3, 1.45)), Vector((0, -4.6, 1.0)), 21, 6.0),
]
cam_keys(cam, E, whip_in(KC, T0, (40, 0, 0), d=0.3))
# the room sways: the camera rolls gently with the building (inside only)
fc = [c for c in E["roll"].animation_data.action.fcurves if c.data_path == "location" and c.array_index == 0][0]
for a, b, amp in ((35.8, 47.0, 0.05), (52.0, 57.3, 0.06)):
    md = fc.modifiers.new("FNGENERATOR"); md.function_type = "SIN"; md.amplitude = amp; md.phase_multiplier = 2 * math.pi / (2.4 * FPS)
    md.use_additive = True; md.use_restricted_range = True; md.frame_start, md.frame_end = F(a), F(b); md.blend_in = md.blend_out = round(0.5 * FPS)
shake(E, T0, T1, 0.02, 4.0)
for st in STRIKES: shake(E, st, st + 0.6, 0.25, 1.2)
shake(E, 42.0, 46.8, 0.06, 2.0)
finalize(cam, E, "T", samples=8, res=(288, 512), exposure=0.15)
mist()
finish("T", [(E_, "eng_T"), (B_, "boss_T")])
