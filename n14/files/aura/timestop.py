"""One clock for the whole world. TIMESTOP = (slow, stop, go) in the film file.
aura: kit 0 none / 1 kitten on the road / 2 in his arms, dial 1 = the watch close up, face 0..1 = the clock of light (fx, fy, fz its place, fs its size), fire 0/1, met 0/1."""
import math, random
import bpy, bmesh
from mathutils import Vector
import gearlib as G, sets as S, packs as K
from people import tube
cos, sin, rad, pi = math.cos, math.sin, math.radians, math.pi
ST = {}; KITTEN = (1.6, -4.5); SMASH = 23.9; END = (0, -15, 41)


def clock(t):
    if not ST.get("when"): return t
    a, b, c = ST["when"]
    if t < a: return t
    q = .42 * (1 - math.exp(-(min(t, b) - a) * 1.1)); return a + q + max(0, t - c)


def _link(o): bpy.context.scene.collection.objects.link(o); return o
def _all(r): return [o for o in r.children_recursive]
def _show(obs, on):
    for o in obs: o.hide_render = not on


def _cat():
    k = G.Gear("cat"); c, w, e = "#ff9a3c", "#fff3e0", "#52e0a0"
    k.sphere(.3, (0, 0, .28), c, scale=(.85, 1, 1), rough=.7); k.sphere(.28, (0, .16, .70), c, scale=(1.12, .95, .92), rough=.7); k.sphere(.11, (0, .40, .62), w, scale=(1.25, .6, .7), rough=.7); k.sphere(.03, (0, .475, .65), "#ff7a90"); k.sphere(.18, (0, .22, .26), w, scale=(.9, .7, 1.1), rough=.7)
    tube(k, [(0, -.25, .15), (.28, -.42, .18), (.46, -.25, .42), (.42, -.1, .66)], .065, .045, c, .7)
    for s in (-1, 1): tube(k, [(s * .17, .12, .86), (s * .24, .12, 1.12)], .12, .01, c, .7, .6, n=1); k.sphere(.095, (s * .12, .385, .73), e, scale=(1, .5, 1.15), rough=.1, emit=.5); k.sphere(.058, (s * .12, .425, .73), "#0b0b0e", scale=(1, .5, 1.25), rough=.1); k.sphere(.02, (s * .12 + .025, .46, .77), "#ffffff", emit=2); k.sphere(.09, (s * .13, .26, .06), w, scale=(1, 1.3, .7), rough=.7)
    return k.root


def _meteor():
    """A burning mountain: black rock, light in the cracks, a tail of fire."""
    rng = random.Random(8); bm = bmesh.new(); bmesh.ops.create_icosphere(bm, subdivisions=5, radius=1)
    from mathutils import noise
    for v in bm.verts: n = noise.fractal(v.co * 1.6, 1, 2, 4); v.co *= 1 + .34 * n + .14 * noise.noise(v.co * 4)
    me = bpy.data.meshes.new("meteor"); bm.to_mesh(me); bm.free(); m = bpy.data.materials.new("meteor"); m.use_nodes = True; m["no_haze"] = True; nt = m.node_tree; b = nt.nodes["Principled BSDF"]; N, L = nt.nodes.new, nt.links.new
    tc = N("ShaderNodeTexCoord"); v = N("ShaderNodeTexVoronoi"); v.feature = "DISTANCE_TO_EDGE"; v.inputs["Scale"].default_value = 3.4; ns = N("ShaderNodeTexNoise"); ns.inputs["Scale"].default_value = 2.2; ns.inputs["Detail"].default_value = 6; L(tc.outputs["Object"], ns.inputs["Vector"]); wp = N("ShaderNodeVectorMath"); wp.operation = "MULTIPLY_ADD"; wp.inputs[1].default_value = (.55,) * 3; L(ns.outputs["Color"], wp.inputs[0]); L(tc.outputs["Object"], wp.inputs[2]); L(wp.outputs[0], v.inputs["Vector"]); r = N("ShaderNodeValToRGB"); e = r.color_ramp.elements; e[0].color = (1, .62, .18, 1); e[0].position = .0; e[1].color = (0, 0, 0, 1); e[1].position = .075; x = e.new(.028); x.color = (1, .16, .02, 1); L(v.outputs["Distance"], r.inputs[0]); L(r.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 4.5; b.inputs["Base Color"].default_value = (.035, .022, .02, 1); b.inputs["Roughness"].default_value = .95
    me.materials.append(m); [setattr(p, "use_smooth", False) for p in me.polygons]; root = _link(bpy.data.objects.new("met_root", None)); o = _link(bpy.data.objects.new("meteor", me)); o.parent = root; o.scale = (12,) * 3; o.visible_shadow = False
    for i in range(13):                                            # the tail, back along the way it came
        u = i / 12; q = K.build("flip/fire_0%d_8x8@s0" % (1 + i % 4) if i % 2 == 0 else "fx/smoke_0%d:#ff6a1c" % (1 + i % 6), "#ff6a1c"); q.parent = root; q.location = Vector((.28, -.66, .70)).normalized() * (9 + u * 62) + Vector([rng.uniform(-3, 3) * (1 + u) for _ in range(3)]); q.scale = (4.4 - 1.6 * u,) * 3
    lt = S.point((0, 0, 0), "#ff7a2c", 60000., 8); lt.parent = root; lt.location = (0, 6, -15); return root, o


CARS = (("city/car_taxi", (-7.6, -6), 9.5, (38, 24, 40)), ("city/car_sedan", (7.6, -3.5), 14.5, (-50, 30, -40)), ("city/car_police", (7.8, -17), 10.5, (40, -50, 30)), ("city/car_hatchback", (-7.8, -22), 21.0, (24, -34, 50)), ("city/car_stationwagon", (-7.2, -38), 15., (60, 20, 10)), ("city/car_taxi", (7.4, 17), 11., (30, -20, 40)))


def _dial(big):
    """Clock hands and ticks. big = light in the air, else the watch on his wrist (close up)."""
    k = G.Gear("clock"); c, w = "#ff4f9a", "#fff0f7"
    if big:
        for r, t, e in ((1.0, .030, 5), (.90, .010, 4), (.55, .008, 3)): tube(k, [(r * cos(rad(a)), 0, r * sin(rad(a))) for a in range(0, 361, 6)], t, t, c, n=1, emit=e)
        for i in range(60): a = rad(i * 6); l = .13 if i % 5 == 0 else .05; tube(k, [(.88 * cos(a), 0, .88 * sin(a)), ((.88 - l) * cos(a), 0, (.88 - l) * sin(a))], .014 if i % 5 == 0 else .006, .014 if i % 5 == 0 else .006, w if i % 5 == 0 else c, n=1, emit=6)
    else:
        sk, mint, met = "#a86b46", "#6fd6b4", "#d9dde6"
        k.cyl(1.02, 5.2, (0, .95, 0), sk, rot=(0, 90, 0), rough=.55, bevel=.3); k.cyl(1.25, 2.6, (3.4, .95, 0), mint, rot=(0, 90, 0), rough=.85, bevel=.12); k.cyl(1.33, .42, (2.1, .95, 0), c, rot=(0, 90, 0), rough=.6, bevel=.1); k.cyl(1.08, 1.0, (0, .95, 0), c, rot=(0, 90, 0), rough=.45, bevel=.05)
        k.cyl(1.0, .34, (0, -.16, 0), met, rot=(90, 0, 0), rough=.2, bevel=.07, sides=64); k.cyl(.86, .06, (0, -.34, 0), "#10131f", rot=(90, 0, 0), rough=.3, sides=64); k.cyl(.12, .3, (1.08, -.16, 0), met, rot=(0, 90, 0), rough=.25)
        for i in range(60): a = rad(i * 6); l = .15 if i % 5 == 0 else .05; tube(k, [(.80 * cos(a), -.39, .80 * sin(a)), ((.80 - l) * cos(a), -.39, (.80 - l) * sin(a))], .022 if i % 5 == 0 else .008, .022 if i % 5 == 0 else .008, w, n=1, emit=1.2)
    hands = []; d = 0 if big else -.42
    for l, t, col, e in ((.48, .038, w, 6), (.74, .026, w, 6), (.80, .012, c, 9)):
        h = G.Gear("hand"); tube(h, [(0, 0, -.10), (0, 0, l)], t, t * .5, col, n=1, emit=e if big else e * .3); h.root.parent = k.root; h.root.location = (0, d, 0); d += -.012; hands.append(h.root)
    return k.root, hands


def build(rig, when):
    rng = random.Random(21); ST.update(when=when, torso=rig["parts"]["Torso"]); ST["cat"] = _cat(); ST["met"], ST["rock"] = _meteor(); ST["cars"] = []
    for n, p, z, spin in CARS:
        r = _link(bpy.data.objects.new("car", None)); K.put(n, 0, 0, -2.0, 0, parent=r); ST["cars"].append((r, p, z, spin, rng.uniform(-14, 14)))
    ST["bits"] = []; mats = [S.mat("bit%d" % i, c, .9) for i, c in enumerate(("#3a3f4c", "#565c6a", "#23262e"))]
    for i in range(130):
        bm = bmesh.new(); bmesh.ops.create_cube(bm, size=rng.choice((.2, .3, .45, .7))); [setattr(v, "co", Vector([a * rng.uniform(.5, 1.2) for a in v.co])) for v in bm.verts]; me = bpy.data.meshes.new("bit"); bm.to_mesh(me); bm.free(); me.materials.append(rng.choice(mats)); o = _link(bpy.data.objects.new("bit", me)); s = rng.choice((-1, 1)); ST["bits"].append((o, (s * rng.uniform(3.8, 9), rng.uniform(-30, 2)), rng.uniform(2, 17), [rng.uniform(-3, 3) for _ in range(3)], rng.uniform(0, .5)))
    em = S.emit_mat("ember", "#ff8a2c", 7.0, .95); vs, fs = [], []
    for _ in range(900):
        x, y, z, w = rng.uniform(-22, 22), rng.uniform(-60, 42), rng.uniform(0, 36), rng.uniform(.02, .05); i = len(vs); vs += [(x + w, y, z), (x - w, y, z), (x, y + w, z), (x, y - w, z), (x, y, z + w * 1.5), (x, y, z - w * 1.5)]; fs += [(i, i + 2, i + 4), (i + 2, i + 1, i + 4), (i + 1, i + 3, i + 4), (i + 3, i, i + 4), (i + 2, i, i + 5), (i + 1, i + 2, i + 5), (i + 3, i + 1, i + 5), (i, i + 3, i + 5)]
    me = bpy.data.meshes.new("embers"); me.from_pydata(vs, [], fs); me.materials.append(em); ST["embers"] = [_link(bpy.data.objects.new("embers", me)) for _ in range(2)]; [setattr(o, "visible_shadow", False) for o in ST["embers"]]
    ST["fire"] = []
    for i, (x, y, z, s) in enumerate(((-11, 20, 3.2, 1.0), (12, 12, 3.6, 1.1), (-12.5, 2, 4, 1.25), (12.5, -7, 4.2, 1.3), (-12, -20, 4.6, 1.4), (12.5, -31, 5, 1.6), (-13, -44, 6, 1.9), (14, -60, 8, 2.4), (-15, -84, 9, 3.), (0, -120, 12, 4.5), (20, 4, 23, 1.6), (-20, -24, 25, 1.9), (11, 27, 3, .9), (-13, 38, 4, 1.3), (13, 46, 5, 1.6))): r = K.build("flip/fire_0%d_8x8@s%.2f" % (1 + i % 4, -i * .37), "#ff7a2c"); r.location = (x, y, z); r.scale = (s,) * 3; ST["fire"].append(r)
    for x, y, e in ((-9, 20, 1800), (9, 8, 1600), (-9, -6, 1800), (9, -24, 2600)): S.point((x, y, 5), "#ff7a30", float(e), 2).data.use_shadow = False
    ST["big"], ST["bigh"] = _dial(True); ST["dial"], ST["dialh"] = _dial(False); ST["wl"] = S.point((-3.5, 1.5, 9), "#fff0e0", 700., 2); ST["lists"] = {k: _all(ST[k]) for k in ("cat", "met", "big", "dial")}


def _hang(c, z, late=0.0, t0=SMASH):
    """Thrown up at the smash so that it is z high when time stops."""
    u = c - t0 - late * .3
    if u <= 0: return 0.0
    T = max(.6, when_c() - t0 - late * .3); v = z / T + 9 * T; h = v * u - 9 * u * u; return max(0.0, h)


def when_c(): a, b, _ = ST["when"]; return clock(b)


def update(t, fr):
    if "cars" not in ST: return
    a = fr.get("aura") or {}; c = clock(t); L = ST["lists"]
    for (r, p, z, spin, yaw) in ST["cars"]:
        h = _hang(c, z); hop = sum(1.6 * 4 * x * (1 - x) for s in (11.72, 12.53, 13.33) for x in [(c - s) / .42] if 0 < x < 1); g = max(0, c - SMASH) / max(.1, when_c() - SMASH) if h else 0
        r.location = (p[0] * (1 - .10 * min(1, g)), p[1], 2.0 + h + hop); r.rotation_euler = [rad(s * g + (6 * hop if i == 0 else 0)) for i, s in enumerate(spin)]; r.rotation_euler[2] += rad(yaw)
    for o, p, z, sp, late in ST["bits"]: h = _hang(c, z, late); o.location = (p[0], p[1], h - .6 if not h else h); o.rotation_euler = [s * (c - SMASH) if h else 0 for s in sp]
    for i, o in enumerate(ST["embers"]): o.location = (.6 * sin(c * .8), 0, (c * 2.6) % 36 - 36 * i)
    on = a.get("met", 0) > .5; _show(L["met"], on); u = max(0, min(1.25, (c - 15.9) / (when_c() - 15.9))); A = Vector((48, -150, 205)); E = Vector(END); ST["met"].location = A.lerp(E, 1 - (1 - min(1, u)) ** 1.15) + Vector((0, 0, -60)) * max(0, c - when_c()) * 1.6; ST["rock"].rotation_euler = (c * .35, c * .22, 0)
    k = round(a.get("kit", 0)); _show(L["cat"], k > 0); q = ST["cat"]
    if k == 1: q.parent = None; q.location = (*KITTEN, .06); q.rotation_euler = (0, 0, rad(-8)); q.scale = (1.25,) * 3
    elif k == 2: q.parent = ST["torso"]; q.location = (-.1, .92, -.25); q.rotation_euler = (rad(-6), 0, rad(8)); q.scale = (1.15,) * 3
    f = a.get("face", 0); _show(L["big"], f > .01); g = ST["big"]; z = a.get("fs", 7) * (.3 + .7 * min(1, f)); g.location = (a.get("fx", 0), a.get("fy", 8), a.get("fz", 5)); g.scale = (z,) * 3; cp = Vector(fr["cam"]["pos"]) - g.location; g.rotation_euler = (0, 0, math.atan2(cp.y, cp.x) + pi / 2)
    w = max(0, t - ST["when"][1]); sp = math.exp(-w * 2.2)                                            # the light clock runs wild, then stands still at 8:00
    for h, deg in zip(ST["bigh"], (240 - 400 * sp, 0 - 2400 * sp, 0 - 9000 * sp)): h.rotation_euler = (0, rad(deg), 0)
    d = a.get("dial", 0) > .5; _show(L["dial"], d); ST["wl"].hide_render = not d; g = ST["dial"]; g.location = (0, 6, 5.0); g.rotation_euler = (rad(-8), rad(-6), 0)
    s = ST["when"][0]; b = ST["when"][1]; x = 57 + 3 * max(0, min(1, (t - 27.4) / (b - 27.4))); tick = math.floor(x) + min(1, (x % 1) * 9 if x % 1 < .11 else 1) - 1 if x < 60 else 60
    for h, deg in zip(ST["dialh"], (239.5, 354 + tick * .1, max(57, tick) * 6)): h.rotation_euler = (0, rad(deg), 0)
