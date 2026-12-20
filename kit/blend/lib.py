"""v3 helpers: materials, primitives, cards, smoke, effects, camera with roll, render settings."""
import bpy, math, random, json, os, sys
CJ = os.environ.get('CJ', '/home/user/cj')
from mathutils import Vector, Matrix, Quaternion
FPS = int(os.environ.get('FPS', 30))
SMK = 3 if FPS <= 30 else 2   # smoke update step (frames)
F = lambda s: round(s * FPS) + 1
CHAR = CJ + "/char/frames/"
PLAN = os.environ.get("PLAN") == "1"
META = {} if PLAN else json.load(open(CJ + "/char/meta.json"))
def V3(*a): return Vector(a)

def reset(t0, t1):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    s = bpy.context.scene; s.render.fps = FPS; s.frame_start, s.frame_end = F(t0), F(t1)
    global scn; scn = s; random.seed(1886)
    return s

def new_mat(name):
    m = bpy.data.materials.new(name); m.use_nodes = True
    return m, m.node_tree.nodes, m.node_tree.links

def pbr(name, col, rough=0.5, metal=0.0, **kw):
    m, n, l = new_mat(name); b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*col, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal
    for k, v in kw.items(): b.inputs[k].default_value = v
    return m

def emit(name, col, strength):
    m, n, l = new_mat(name); n.remove(n["Principled BSDF"]); e = n.new("ShaderNodeEmission")
    e.inputs["Color"].default_value = (*col, 1); e.inputs["Strength"].default_value = strength
    l.new(e.outputs[0], n["Material Output"].inputs[0]); return m

def tex_mat(name, kind, c1, c2, scale=5, rough=0.6, bump=0.2, uv=None, metal=0.0, grime=0.45):
    m, n, l = new_mat(name); b = n["Principled BSDF"]; b.inputs["Metallic"].default_value = metal
    tc0 = n.new("ShaderNodeTexCoord"); src = tc0.outputs["Object"]
    if uv:
        mpn = n.new("ShaderNodeMapping"); mpn.inputs["Scale"].default_value = (*uv, 1); l.new(tc0.outputs["UV"], mpn.inputs[0]); src = mpn.outputs[0]
    if kind == "brick":
        t = n.new("ShaderNodeTexBrick"); t.inputs["Scale"].default_value = scale; t.inputs["Mortar Size"].default_value = 0.015
        t.inputs["Color1"].default_value = (*c1, 1); t.inputs["Color2"].default_value = (*c2, 1); t.inputs["Mortar"].default_value = (0.1, 0.09, 0.08, 1)
        l.new(src, t.inputs[0]); col, fac = t.outputs["Color"], t.outputs["Fac"]
    else:
        t = n.new({"noise": "ShaderNodeTexNoise", "voronoi": "ShaderNodeTexVoronoi", "wave": "ShaderNodeTexWave"}[kind])
        t.inputs["Scale"].default_value = scale
        if kind == "noise": t.inputs["Detail"].default_value = 10
        l.new(src, t.inputs[0])
        cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].color = (*c1, 1); cr.color_ramp.elements[1].color = (*c2, 1)
        out = t.outputs["Fac"] if kind != "voronoi" else t.outputs["Distance"]
        l.new(out, cr.inputs[0]); col, fac = cr.outputs[0], out
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 2.5; nz.inputs["Detail"].default_value = 6; l.new(tc0.outputs["Object"], nz.inputs[0])
    mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = grime
    l.new(col, mx.inputs[6]); l.new(nz.outputs["Color"], mx.inputs[7]); l.new(mx.outputs[2], b.inputs["Base Color"])
    bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; l.new(fac, bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    rm = n.new("ShaderNodeMapRange"); rm.inputs["To Min"].default_value = rough * 0.5; rm.inputs["To Max"].default_value = min(1, rough * 1.3)
    l.new(nz.outputs["Fac"], rm.inputs["Value"]); l.new(rm.outputs[0], b.inputs["Roughness"])
    return m

def wet_mat(name, col=(0.07, 0.06, 0.05), puddle=0.5, scale=1.4):
    m, n, l = new_mat(name); b = n["Principled BSDF"]; tc = n.new("ShaderNodeTexCoord")
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = scale; nz.inputs["Detail"].default_value = 8; l.new(tc.outputs["Object"], nz.inputs[0])
    cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].position = puddle - 0.05; cr.color_ramp.elements[0].color = (0.02, 0.02, 0.02, 1)
    cr.color_ramp.elements[1].position = puddle + 0.08; cr.color_ramp.elements[1].color = (0.65, 0.65, 0.65, 1); l.new(nz.outputs["Fac"], cr.inputs[0]); l.new(cr.outputs[0], b.inputs["Roughness"])
    vo = n.new("ShaderNodeTexVoronoi"); vo.inputs["Scale"].default_value = 30; l.new(tc.outputs["Object"], vo.inputs[0])
    bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; l.new(vo.outputs["Distance"], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    b.inputs["Base Color"].default_value = (*col, 1); return m

def box(name, loc, size, m=None, bevel=0, rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_cube_add(location=loc, rotation=rot); o = bpy.context.active_object; o.name = name
    o.scale = (size[0] / 2, size[1] / 2, size[2] / 2); bpy.ops.object.transform_apply(scale=True)
    if bevel: md = o.modifiers.new("b", "BEVEL"); md.width = bevel; md.segments = 2
    if m: o.data.materials.append(m)
    return o

def cyl(name, loc, r, d, m=None, rot=(0, 0, 0), v=24, caps=True):
    bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=d, location=loc, rotation=rot, end_fill_type="NGON" if caps else "NOTHING")
    o = bpy.context.active_object; o.name = name
    if m: o.data.materials.append(m)
    return o

def sphere(name, loc, r, m=None, sub=2):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=sub, radius=r, location=loc); o = bpy.context.active_object; o.name = name
    if m: o.data.materials.append(m)
    return o

def light(kind, loc, energy, col=(1, 0.8, 0.6), size=0.2, rot=(0, 0, 0)):
    bpy.ops.object.light_add(type=kind, location=loc, rotation=rot); o = bpy.context.active_object
    o.data.energy = energy; o.data.color = col
    if kind in ("POINT", "SPOT"): o.data.shadow_soft_size = size
    if kind == "AREA": o.data.size = size
    if kind == "SUN": o.data.angle = math.radians(size)
    return o

def key_light(o, seq):
    for t, e in seq: o.data.energy = e; o.data.keyframe_insert("energy", frame=F(t))

def key_vis(o, t_on=None, t_off=None):
    """hide outside [t_on, t_off]"""
    for attr in ("hide_render",):
        if t_on is not None: setattr(o, attr, True); o.keyframe_insert(attr, frame=F(t_on) - 1); setattr(o, attr, False); o.keyframe_insert(attr, frame=F(t_on))
        if t_off is not None: setattr(o, attr, False); o.keyframe_insert(attr, frame=F(t_off) - 1); setattr(o, attr, True); o.keyframe_insert(attr, frame=F(t_off))

def world(col, strength, stars=False, sky=None):
    w = bpy.data.worlds.new("w"); bpy.context.scene.world = w; w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links; bg = n["Background"]; bg.inputs[0].default_value = (*col, 1); bg.inputs[1].default_value = strength
    if sky:   # vertical gradient sky: horizon colour -> zenith colour
        tc = n.new("ShaderNodeTexCoord"); sep = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Generated"], sep.inputs[0])
        cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].position = 0.5; cr.color_ramp.elements[0].color = (*sky[0], 1)
        cr.color_ramp.elements[1].position = 0.75; cr.color_ramp.elements[1].color = (*sky[1], 1); l.new(sep.outputs[2], cr.inputs[0]); l.new(cr.outputs[0], bg.inputs[0])
    if stars:
        vo = n.new("ShaderNodeTexVoronoi"); vo.inputs["Scale"].default_value = 500
        cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].position = 0.0; cr.color_ramp.elements[0].color = (2, 2, 2.2, 1)
        cr.color_ramp.elements[1].position = 0.03; cr.color_ramp.elements[1].color = (*col, 1)
        l.new(vo.outputs["Distance"], cr.inputs[0]); l.new(cr.outputs[0], bg.inputs[0])
    return w

# ------------------------------------------------------------------ smoke / gas cards
def smoke_mat(name, col, alpha, emitc=None, es=0.0, scale=2.2):
    m, n, l = new_mat(name); n.remove(n["Principled BSDF"])
    tc = n.new("ShaderNodeTexCoord"); nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = scale; nz.inputs["Detail"].default_value = 5
    nz.noise_dimensions = "4D"; nz.inputs["W"].default_value = random.uniform(0, 10)
    gr = n.new("ShaderNodeTexGradient"); gr.gradient_type = "SPHERICAL"
    sub = n.new("ShaderNodeVectorMath"); sub.operation = "SUBTRACT"; sub.inputs[1].default_value = (0.5, 0.5, 0.5); l.new(tc.outputs["Generated"], sub.inputs[0])
    sc = n.new("ShaderNodeVectorMath"); sc.operation = "SCALE"; sc.inputs["Scale"].default_value = 2.0; l.new(sub.outputs[0], sc.inputs[0]); l.new(sc.outputs[0], gr.inputs[0])
    l.new(tc.outputs["Object"], nz.inputs[0])
    mul = n.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; l.new(nz.outputs["Fac"], mul.inputs[0]); l.new(gr.outputs["Fac"], mul.inputs[1])
    cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].position = 0.1; cr.color_ramp.elements[0].color = (0, 0, 0, 1)
    cr.color_ramp.elements[1].position = 0.5; cr.color_ramp.elements[1].color = (alpha, alpha, alpha, 1); l.new(mul.outputs[0], cr.inputs[0])
    tr = n.new("ShaderNodeBsdfTransparent"); df = n.new("ShaderNodeBsdfDiffuse"); df.inputs["Color"].default_value = (*col, 1); surf = df
    if emitc:
        em = n.new("ShaderNodeEmission"); em.inputs["Color"].default_value = (*emitc, 1); em.inputs["Strength"].default_value = es
        ad = n.new("ShaderNodeAddShader"); l.new(df.outputs[0], ad.inputs[0]); l.new(em.outputs[0], ad.inputs[1]); surf = ad
    mx = n.new("ShaderNodeMixShader"); l.new(cr.outputs[0], mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(surf.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n["Material Output"].inputs[0]); m.blend_method = "HASHED"
    return m

SMOKE = []
def smoke(loc, size, col=(0.6, 0.6, 0.6), alpha=0.6, drift=(0, 0, 0.3), emitc=None, es=0.0, grow=0.0, t_on=None, spin=0.2, mats=None, life=None):
    bpy.ops.mesh.primitive_plane_add(size=1, location=loc); o = bpy.context.active_object; o.scale = (size, size, 1)
    o.data.materials.append(mats if mats else smoke_mat(f"smk{len(SMOKE)}", col, alpha, emitc, es)); o.visible_shadow = False
    o["rot0"] = random.uniform(0, 6.28)
    SMOKE.append(dict(o=o, base=Vector(loc), drift=Vector(drift), size=size, grow=grow, t_on=t_on, life=life, spin=spin * random.choice((-1, 1))))   # life: seconds, then it thins away over 0.8 s
    return o

# ------------------------------------------------------------------ characters as cards
CARDS = []; CLOSE = {}; SEEN = set(); BIG = {}   # PLAN checks: camera too near a character, stretches with nobody in shot
SIDE = {}; NEARL = {}; EDGE_OK = set(); NEAR = 1.0   # stricter framing checks: heads at the side edge, sweeps close past a character
def planned(t0, t1):
    """mark a planned prop or set shot (no head needed) so the framing checks skip it"""
    EDGE_OK.update(range(F(t0), F(t1) + 1))
def card(track, loc=None, path=None, emis=0.55, scale=None, z_lift=0.0, t0=None, t1=None, face=None, ride=False, fwd=0.0):
    """fwd: metres the card stands toward the camera from loc/path (a seated card sits in front of its seat, so the seat never hides the thighs).
    face: where the character faces when not walking, as [(t, yaw degrees)] keys (yaw 0 = +x, 90 = +y) or a function t -> yaw;
    walking faces the way it goes. The drawn view (profile, three-quarter, front) then follows the camera (see perf.mjs).
    ride: carried along (a seat that falls or spins), never walking: the face keys alone set where it faces."""
    if PLAN:
        s = scale; f0, f1 = F(t0), F(t1)
        bpy.ops.mesh.primitive_plane_add(size=2); o = bpy.context.active_object; o.name = track
    else:
        meta = META[track]; s = meta["scale"]; f0, f1 = F(meta["t0"]), F(meta["t1"])
        files = sorted(os.listdir(CHAR + track)); first = files[0]
        bpy.ops.mesh.primitive_plane_add(size=2); o = bpy.context.active_object; o.name = track
        img = bpy.data.images.load(CHAR + track + "/" + first); img.source = "SEQUENCE"
        m, n, l = new_mat("card_" + track); n.remove(n["Principled BSDF"])
        tx = n.new("ShaderNodeTexImage"); tx.image = img; tx.interpolation = "Cubic"
        iu = tx.image_user; iu.frame_duration = 4000; iu.frame_start = 1; iu.frame_offset = 0; iu.use_auto_refresh = True; iu.use_cyclic = False
        em = n.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 1.0
        df = n.new("ShaderNodeBsdfDiffuse"); ad = n.new("ShaderNodeMixShader"); ad.inputs[0].default_value = 1 - emis
        tr = n.new("ShaderNodeBsdfTransparent"); mx2 = n.new("ShaderNodeMixShader")
        l.new(tx.outputs["Color"], em.inputs["Color"]); l.new(tx.outputs["Color"], df.inputs["Color"])
        l.new(em.outputs[0], ad.inputs[1]); l.new(df.outputs[0], ad.inputs[2])
        l.new(tx.outputs["Alpha"], mx2.inputs[0]); l.new(tr.outputs[0], mx2.inputs[1]); l.new(ad.outputs[0], mx2.inputs[2])
        l.new(mx2.outputs[0], n["Material Output"].inputs[0]); m.blend_method = "HASHED"; o.data.materials.append(m)
        o["emis_node"] = ad.name
    for v in o.data.vertices: v.co.y += 0.95
    o.scale = (s, s, 1)
    o.hide_render = True; o.keyframe_insert("hide_render", frame=1); o.hide_render = False; o.keyframe_insert("hide_render", frame=f0)
    o.hide_render = True; o.keyframe_insert("hide_render", frame=f1 + 1)
    CARDS.append(dict(o=o, name=track, scale=s, loc=Vector(loc) if loc is not None else None, path=path, f0=f0, f1=f1, z=z_lift, face=face, ride=ride, fwd=fwd))
    return o

def card_emis(o, seq):
    """key the emission share of a card over time [(t, emis)]"""
    if PLAN: return
    m = o.data.materials[0]; nd = m.node_tree.nodes[o["emis_node"]]
    for t, e in seq: nd.inputs[0].default_value = 1 - e; nd.inputs[0].keyframe_insert("default_value", frame=F(t))

# ------------------------------------------------------------------ effects
def ballistic(o, t0, p0, v0, life, g=9.8, s0=1.0, spin=None, drag=0.0):
    """keyframe a flying piece: position under gravity, shrink to 0 at end of life"""
    o.hide_render = True; o.keyframe_insert("hide_render", frame=max(1, F(t0) - 1)); o.hide_render = False; o.keyframe_insert("hide_render", frame=F(t0))
    n = max(2, int(life * FPS / 2))
    for i in range(n + 1):
        tt = life * i / n; k = math.exp(-drag * tt)
        p = Vector(p0) + Vector(v0) * ((1 - k) / drag if drag else tt) + Vector((0, 0, -0.5 * g * tt * tt))
        o.location = p; o.keyframe_insert("location", frame=F(t0 + tt))
        sc = s0 * (1 - (i / n) ** 3); o.scale = (sc, sc, sc); o.keyframe_insert("scale", frame=F(t0 + tt))
        if spin: o.rotation_euler = (spin[0] * tt, spin[1] * tt, spin[2] * tt); o.keyframe_insert("rotation_euler", frame=F(t0 + tt))
    o.hide_render = True; o.keyframe_insert("hide_render", frame=F(t0 + life) + 1)

def sparks(origin, t0, n=12, spread=3.0, up=2.0, life=0.5, col=(1, 0.6, 0.2), es=60, dirv=(0, 0, 0)):
    m = emit("spark", col, es)
    for k in range(n):
        o = box(f"spark{t0}_{k}", (0, 0, 0), (0.012, 0.012, 0.05), m); o.visible_shadow = False
        v = (random.uniform(-1, 1) * spread + dirv[0], random.uniform(-1, 1) * spread + dirv[1], random.uniform(0.2, 1) * up + dirv[2])
        ballistic(o, t0 + random.uniform(0, 0.05), origin, v, life * random.uniform(0.6, 1.2), s0=random.uniform(0.6, 1.4), spin=(3, 5, 2))

def debris(origin, t0, n=20, speed=6.0, dirv=(0, -1, 0.3), col=(0.25, 0.17, 0.12), life=1.2, size=0.08):
    m = pbr("rock", col, 0.9)
    for k in range(n):
        s = random.uniform(0.4, 1.6) * size; o = box(f"deb{t0}_{k}", (0, 0, 0), (s, s * 0.8, s * 0.7), m)
        d = Vector(dirv).normalized() * speed * random.uniform(0.5, 1.2) + Vector((random.uniform(-2, 2), random.uniform(-2, 2), random.uniform(-1, 2)))
        ballistic(o, t0, origin, d, life * random.uniform(0.7, 1.2), spin=(random.uniform(-9, 9), random.uniform(-9, 9), random.uniform(-9, 9)), drag=0.6)

def fireball(loc, t0, r=1.6, dur=1.2, es=30):
    o = sphere("fireball", loc, 1, smoke_mat("fire", (1, 0.4, 0.1), 1.0, (1, 0.45, 0.12), es, scale=3.5), sub=3); o.visible_shadow = False
    for t, s in ((t0 - 0.02, 0.01), (t0 + 0.12, r * 0.7), (t0 + 0.5, r), (t0 + dur, r * 1.2), (t0 + dur + 0.05, 0.001)): o.scale = (s, s, s); o.keyframe_insert("scale", frame=F(t))
    L = light("POINT", loc, 0, (1, 0.55, 0.2), 0.8)
    key_light(L, ((t0 - 0.03, 0), (t0, 0), (t0 + 0.06, 90000), (t0 + 0.4, 15000), (t0 + dur, 1500), (t0 + dur + 0.6, 0)))
    return o, L

def flash(loc, t0, energy=8000, col=(1, 0.97, 0.9), dur=0.25, size=0.2):
    L = light("POINT", loc, 0, col, size); f0 = F(t0)
    for f, e in ((f0 - 1, 0), (f0, energy), (max(F(t0 + dur), f0 + 1), 0)):   # whole frames: at low fps two keys on one frame left the light on from the start
        L.data.energy = e; L.data.keyframe_insert("energy", frame=f)
    return L

def motes(center, size, n=60, t0=0, t1=60, col=(1, 0.85, 0.6), es=3.0, r=0.006, drift=0.12):
    m = emit("mote", col, es)
    for k in range(n):
        p = Vector(center) + Vector((random.uniform(-1, 1) * size[0], random.uniform(-1, 1) * size[1], random.uniform(-1, 1) * size[2]))
        o = sphere(f"mote{k}", p, r * random.uniform(0.6, 1.4), m, sub=1); o.visible_shadow = False
        if drift:      # slow wander so the air feels alive (a key every 0.5 s, smooth in between)
            sc = bpy.context.scene; ta, tb = (sc.frame_start - 1) / FPS, sc.frame_end / FPS; ph = [random.uniform(0, 6.283) for _ in range(3)]
            t = ta
            while t <= tb + 0.5:
                o.location = p + Vector((math.sin(t * 0.7 + ph[0]) * drift, math.sin(t * 0.55 + ph[1]) * drift, math.sin(t * 0.45 + ph[2]) * drift * 0.7 + 0.03 * (t - ta)))
                o.keyframe_insert("location", frame=F(t)); t += 0.5

def confetti(center, size, t0, t1, n=120, fall=1.2):
    cols = [(0.9, 0.15, 0.1), (0.95, 0.85, 0.2), (0.15, 0.35, 0.9), (0.95, 0.95, 0.95), (0.2, 0.7, 0.3)]
    mats = [pbr(f"conf{i}", c, 0.4, **{"Emission Color": (*c, 1), "Emission Strength": 0.4}) for i, c in enumerate(cols)]
    for k in range(n):
        o = box(f"conf{k}", (0, 0, 0), (0.05, 0.035, 0.002), random.choice(mats)); o.visible_shadow = False
        p = Vector(center) + Vector((random.uniform(-1, 1) * size[0], random.uniform(-1, 1) * size[1], random.uniform(0, 1) * size[2]))
        ts = t0 + random.uniform(0, 0.6)
        for i in range(0, 9):
            t = ts + (t1 - ts) * i / 8; dt = t - ts
            o.location = p + Vector((math.sin(dt * 3 + k) * 0.15, math.cos(dt * 2.4 + k) * 0.15, -fall * dt)); o.keyframe_insert("location", frame=F(t))
            o.rotation_euler = (dt * 7 + k, dt * 5, dt * 3 + k); o.keyframe_insert("rotation_euler", frame=F(t))
        key_vis(o, ts, t1)

def godray(loc, rot, length, radius, col=(1, 0.85, 0.6), es=0.6):
    """fake light shaft: cone with emission fading along its length"""
    m, n, l = new_mat("ray"); n.remove(n["Principled BSDF"]); tc = n.new("ShaderNodeTexCoord"); sep = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Generated"], sep.inputs[0])
    em = n.new("ShaderNodeEmission"); em.inputs["Color"].default_value = (*col, 1); tr = n.new("ShaderNodeBsdfTransparent"); ad = n.new("ShaderNodeAddShader")
    mth = n.new("ShaderNodeMath"); mth.operation = "MULTIPLY"; mth.inputs[1].default_value = es; l.new(sep.outputs[2], mth.inputs[0]); l.new(mth.outputs[0], em.inputs["Strength"])
    l.new(em.outputs[0], ad.inputs[0]); l.new(tr.outputs[0], ad.inputs[1]); l.new(ad.outputs[0], n["Material Output"].inputs[0])
    bpy.ops.mesh.primitive_cone_add(vertices=32, radius1=radius, radius2=radius * 0.15, depth=length, location=loc, rotation=rot, end_fill_type="NOTHING")
    o = bpy.context.active_object; o.data.materials.append(m); o.visible_shadow = False; o.visible_diffuse = False; o.visible_glossy = False
    return o

def text3d(body, loc, size, m, rot=(math.radians(90), 0, 0), extrude=0.05):
    bpy.ops.object.text_add(location=loc, rotation=rot); o = bpy.context.active_object; o.data.body = body
    o.data.size = size; o.data.extrude = extrude; o.data.align_x = "CENTER"; o.data.bevel_depth = extrude * 0.2
    fnt = "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf"
    if os.path.exists(fnt): o.data.font = bpy.data.fonts.load(fnt)
    o.data.materials.append(m); return o

# ------------------------------------------------------------------ camera: position + aim + focus + lens + fstop + roll, baked per frame
def camera():
    cd = bpy.data.cameras.new("cam"); cam = bpy.data.objects.new("cam", cd); bpy.context.scene.collection.objects.link(cam); bpy.context.scene.camera = cam
    cd.sensor_fit = "VERTICAL"; cd.sensor_height = 32; cd.clip_start = 0.03; cd.clip_end = 2000
    E = {k: bpy.data.objects.new(k, None) for k in ("cpos", "aim", "foc", "roll")}
    for o in E.values(): bpy.context.scene.collection.objects.link(o)
    cd.dof.use_dof = True; cd.dof.focus_object = E["foc"]
    return cam, E

def cam_keys(cam, E, K, interp="BEZIER"):
    """K: (t, campos, aim, focus, lens, fstop[, roll_deg])"""
    cd = cam.data
    for k in K:
        t, cp, ap, fp, lens, fs = k[:6]; roll = k[6] if len(k) > 6 else 0.0; f = F(t)
        E["cpos"].location = cp; E["cpos"].keyframe_insert("location", frame=f)
        E["aim"].location = ap; E["aim"].keyframe_insert("location", frame=f)
        E["foc"].location = fp; E["foc"].keyframe_insert("location", frame=f)
        E["roll"].location = (math.radians(roll), 0, 0); E["roll"].keyframe_insert("location", frame=f)
        cd.lens = lens; cd.keyframe_insert("lens", frame=f); cd.dof.aperture_fstop = fs; cd.dof.keyframe_insert("aperture_fstop", frame=f)
    for o in (E["cpos"], E["aim"], E["foc"], E["roll"], cd):
        for fc in o.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = interp; kp.handle_left_type = kp.handle_right_type = "AUTO_CLAMPED"

def shake(E, t0, t1, amp, scale=1.5):
    for nm in ("aim", "cpos"):
        for fc in E[nm].animation_data.action.fcurves:
            md = fc.modifiers.new("NOISE"); md.scale = scale * FPS / 30; md.strength = amp * (1 if nm == "aim" else 0.4); md.phase = random.uniform(0, 50)
            md.use_restricted_range = True; md.frame_start, md.frame_end = F(t0), F(t1); md.blend_in = round(2 * FPS / 30); md.blend_out = round(5 * FPS / 30)

def finalize(cam, E, name, samples=8, res=(432, 768), exposure=0.0, look="AgX - Punchy", glare=0.9, card_face=True):
    s = bpy.context.scene
    for f in range(s.frame_start, s.frame_end + 1):
        s.frame_set(f); t = (f - 1) / FPS
        cp = E["cpos"].matrix_world.translation.copy(); ap = E["aim"].matrix_world.translation.copy(); roll = E["roll"].location.x
        d = (ap - cp).normalized(); q = d.to_track_quat("-Z", "Y"); q = q @ Quaternion((0, 0, 1), roll)
        if "_q" in E and q.dot(E["_q"]) < 0: q.negate()        # keep the camera's turn continuous (no blur across a sign flip)
        E["_q"] = q.copy()
        cam.location = cp; cam.rotation_mode = "QUATERNION"; cam.rotation_quaternion = q
        cam.keyframe_insert("location", frame=f); cam.keyframe_insert("rotation_quaternion", frame=f)
        for c in CARDS:
            if f < c["f0"] - 1 or f > c["f1"] + 1: continue
            o = c["o"]; p = c["path"](t) if c["path"] else c["loc"]
            p = Vector(p)
            if c.get("fwd"):
                h = Vector((cp.x - p.x, cp.y - p.y, 0))
                if h.length > 1e-6: p = p + h.normalized() * c["fwd"]
            o.location = p + Vector((0, 0, c["z"])); o.keyframe_insert("location", frame=f)
            dd = cp - o.location; a = math.atan2(dd.x, -dd.y)
            if "_a" in c: a = c["_a"] + (a - c["_a"] + math.pi) % (2 * math.pi) - math.pi   # unwrap: a card turning past 180 degrees must not spin back the long way
            c["_a"] = a; o.rotation_euler = (math.radians(90), 0, a); o.keyframe_insert("rotation_euler", frame=f)
        if f % SMK == 1 % SMK or f == s.frame_end:
            for sm in SMOKE:
                o = sm["o"]; age = t - (sm["t_on"] if sm["t_on"] is not None else (s.frame_start - 1) / FPS)
                o.location = sm["base"] + sm["drift"] * max(0, age); dd = cp - o.location
                g = sm["size"] * (1 + sm["grow"] * max(0, age)) * (min(1, max(0.01, age * 2.5)) if sm["t_on"] is not None else 1)
                if sm.get("life") is not None: g *= max(0.001, min(1.0, 1 - (age - sm["life"]) / 0.8))
                o.scale = (g, g, 1); o.rotation_euler = (math.radians(90) - math.atan2(dd.z, dd.xy.length) * 0.0, sm["spin"] * age + o["rot0"], 0)
                # face the camera: rotate plane so its normal points at camera
                o.rotation_mode = "QUATERNION"; qq = dd.normalized().to_track_quat("Z", "Y") @ Quaternion((0, 0, 1), sm["spin"] * age + o["rot0"])
                if "_q" in sm and qq.dot(sm["_q"]) < 0: qq.negate()      # continuous: no spin through a sign flip
                sm["_q"] = qq.copy(); o.rotation_quaternion = qq; o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_quaternion", frame=f); o.keyframe_insert("scale", frame=f)
    if PLAN:
        out = {}
        s.render.resolution_x, s.render.resolution_y = res   # check framing in the real portrait shape (the default is landscape)
        # the checks count only frames where this scene is on screen (a scene can be cut in two around another)
        try:
            sys.path.insert(0, CJ + "/audio"); from timeline import SEG
            ON = {f for n_, a_, b_ in SEG if n_ == name[:1] for f in range(a_, b_ + 1)}
        except Exception: ON = set()
        if not ON: ON = set(range(s.frame_start, s.frame_end + 1))
        AWAY = {}
        for c in CARDS:
            fr = {}; hd_ = None; lastwalk = -1e9; face = c.get("face")
            for f in range(max(s.frame_start, c["f0"]), min(s.frame_end, c["f1"]) + 1):
                t = (f - 1) / FPS; p0 = c["path"](t - 0.5 / FPS) if c["path"] else c["loc"]; p1 = c["path"](t + 0.5 / FPS) if c["path"] else c["loc"]
                vel = (p1 - p0) * FPS; s.frame_set(f); cp = cam.matrix_world.translation
                if c.get("ride"): vel = Vector((0, 0, 0))
                o = c["o"]; dd = cp - o.location; a = math.atan2(dd.x, -dd.y); right = Vector((math.cos(a), math.sin(a), 0))
                vc = vel.dot(right) * 100 / c["scale"]
                # where on screen the feet and head are (0..1, y up), to check framing
                from bpy_extras.object_utils import world_to_camera_view as w2c
                ft = w2c(s, cam, o.location); hd = w2c(s, cam, o.location + Vector((0, 0, 1.75 * c["scale"])))
                # which way the character faces in the world: the way it walks, else its face keys; then the angle from facing the camera
                spd = math.hypot(vel.x, vel.y); raw = None; k_ = 1.0
                if spd > 0.25: raw = math.atan2(vel.y, vel.x); lastwalk = t; k_ = 1 - math.exp(-1 / FPS / 0.1)
                elif callable(face): raw = math.radians(face(t))
                else:
                    ks = [y for tk, y in (face or []) if tk <= t and tk > lastwalk]
                    raw = math.radians(ks[-1]) if ks else hd_; k_ = 1 - math.exp(-1 / FPS / 0.12)
                if raw is not None:
                    hd_ = raw if hd_ is None else hd_ + ((raw - hd_ + math.pi) % (2 * math.pi) - math.pi) * k_
                th = None
                if hd_ is not None:
                    tc = Vector((dd.x, dd.y)).normalized(); hv = Vector((math.cos(hd_), math.sin(hd_)))
                    th = round(math.atan2(hv.dot(Vector((right.x, right.y))), hv.dot(tc)), 3)
                    if f in ON and spd > 0.3 and abs(th) > 2.0: AWAY.setdefault(c["name"], []).append(f)
                fr[f] = [round(vc, 1), round(vel.length, 3), round(ft.x, 3), round(ft.y, 3), round(hd.y, 3), round(ft.z, 2), th]
                # never let the camera pass through or brush a character (Part 1: a hat swept across the lens)
                zc = min(max(cp.z, o.location.z), o.location.z + 1.95 * c["scale"])
                near = math.hypot(math.hypot(cp.x - o.location.x, cp.y - o.location.y), cp.z - zc)
                md = w2c(s, cam, o.location + Vector((0, 0, 0.9 * c["scale"])))
                if f in ON and near < 0.6 * c["scale"] and md.z > 0 and -0.6 < md.x < 1.6: CLOSE.setdefault(c["name"], []).append((f, round(near, 2)))
                if hd.z > 0 and 0.02 < hd.x < 0.98 and -0.1 < hd.y < 1.05: SEEN.add(f)
                # how far from the middle each head sits (a head only half in at the side is not a shot of it)
                hm = w2c(s, cam, o.location + Vector((0, 0, 1.6 * c["scale"])))
                if f in ON and hm.z > 0 and -0.1 < hm.y < 1.1 and -0.2 < hm.x < 1.2: SIDE.setdefault(f, []).append((abs(hm.x - 0.5), hm.y))
                if f in ON and near < NEAR * c["scale"] and md.z > 0 and -0.6 < md.x < 1.6: NEARL.setdefault(c["name"], []).append((f, round(near, 2)))
                # a head must not fill the screen or be cut off by the top edge while it is the subject
                hc = o.location + Vector((0, 0, 1.6 * c["scale"])); hcv = w2c(s, cam, hc); hrv = w2c(s, cam, hc + right * 0.34 * c["scale"])
                if f in ON and hcv.z > 0 and 0.15 < hcv.x < 0.85 and (abs(hrv.x - hcv.x) * 2 > 0.92 or (hcv.y + abs(hrv.x - hcv.x) * 9 / 16 > 1.0 and hcv.y < 1.0)): BIG.setdefault(c["name"], []).append(f)
            out[c["name"]] = dict(scale=c["scale"], f0=c["f0"], f1=c["f1"], frames=fr)
        json.dump(out, open(f"{CJ}/char/plan_{name}.json", "w"))
        for n_, L in AWAY.items():   # the rig now draws a true back view, so walking away is fine; noted so it is a choice
            runs = []
            for f_ in L:
                if runs and f_ - runs[-1][1] <= 2: runs[-1][1] = f_
                else: runs.append([f_, f_])
            runs = [r for r in runs if r[1] - r[0] + 1 >= 0.3 * FPS]
            if runs: print(f"note: {n_} walks away from the camera (back view): " + ", ".join(f"{a}-{b}" for a, b in runs))
        print("plan written", name)
        for n_, L in BIG.items():
            runs = []
            for f_ in L:
                if runs and f_ - runs[-1][1] <= 3: runs[-1][1] = f_
                else: runs.append([f_, f_])
            long_ = [r for r in runs if r[1] - r[0] + 1 >= 12]     # a flash shorter than about 0.25 s inside a camera move is only noted
            if long_: print(f"Error: {n_}'s head fills the screen or is cut by the top edge ({len(L)} frames: " + ", ".join(f"{a}-{b}" for a, b in long_) + ")")
            if len(long_) < len(runs): print(f"note: {n_}'s head brushes the edge briefly in a camera move: " + ", ".join(f"{a}-{b}" for a, b in runs if [a, b] not in long_))
        # a camera move that sweeps past a character closer than about a metre smears them across the lens
        for n_, L in NEARL.items():
            runs = []
            for f_, d_ in L:
                if runs and f_ - runs[-1][1] <= 2: runs[-1][1] = f_
                else: runs.append([f_, f_])
            runs = [r for r in runs if r[1] - r[0] + 1 >= 4]
            if runs: print(f"Error: camera sweeps close past {n_} (under {NEAR} m): " + ", ".join(f"{a}-{b}" for a, b in runs))
        # every shot keeps its subject in frame: the best-placed head must not sit only half in at a side edge or poke up from the bottom (Part 2 card wall)
        edge = sorted(f for f in ON if f in SIDE and not any(dx <= 0.42 and y >= 0.1 for dx, y in SIDE[f]) and f not in EDGE_OK); runs = []   # no head well in frame: all at a side or poking up from the bottom
        for f_ in edge:
            if runs and f_ - runs[-1][1] <= 2: runs[-1][1] = f_
            else: runs.append([f_, f_])
        for a, b in runs:
            if b - a + 1 >= 0.6 * FPS: print(f"Error: the only head in shot is cut by the side or bottom edge for {(b - a + 1) / FPS:.1f} s, frames {a}-{b}")
            elif b - a + 1 >= 8: print(f"note: head at the side edge briefly, frames {a}-{b}")
        for n_, L in CLOSE.items(): print(f"Error: camera too close to {n_} ({len(L)} frames, from frame {L[0][0]} to {L[-1][0]}, nearest {min(d for _, d in L)} m)")
        gap = [f for f in range(s.frame_start, s.frame_end + 1) if f in ON and f not in SEEN]; run = []
        for f in gap + [None]:
            if run and (f is None or f != run[-1] + 1):
                if len(run) >= FPS and not set(run) <= EDGE_OK: print(f"note: no character's head in shot for {len(run) / FPS:.1f} s, frames {run[0]}-{run[-1]} (fine only for a planned prop or set shot)")
                run = []
            if f is not None: run.append(f)
        if not os.environ.get("STILLS"): return
        ph, nn, ll = new_mat("placeholder"); nn.remove(nn["Principled BSDF"]); oo = nn["Material Output"]
        tc = nn.new("ShaderNodeTexCoord"); sp = nn.new("ShaderNodeSeparateXYZ"); ll.new(tc.outputs["UV"], sp.inputs[0])
        d = nn.new("ShaderNodeMath"); d.operation = "SUBTRACT"; d.inputs[1].default_value = 0.5; ll.new(sp.outputs[0], d.inputs[0])
        a = nn.new("ShaderNodeMath"); a.operation = "ABSOLUTE"; ll.new(d.outputs[0], a.inputs[0])
        lt = nn.new("ShaderNodeMath"); lt.operation = "LESS_THAN"; lt.inputs[1].default_value = 0.13; ll.new(a.outputs[0], lt.inputs[0])
        lt2 = nn.new("ShaderNodeMath"); lt2.operation = "LESS_THAN"; lt2.inputs[1].default_value = 0.85; ll.new(sp.outputs[1], lt2.inputs[0])
        mu = nn.new("ShaderNodeMath"); mu.operation = "MULTIPLY"; ll.new(lt.outputs[0], mu.inputs[0]); ll.new(lt2.outputs[0], mu.inputs[1])
        em = nn.new("ShaderNodeEmission"); em.inputs[0].default_value = (1, 0.1, 0.6, 1); em.inputs[1].default_value = 2
        tr = nn.new("ShaderNodeBsdfTransparent"); mx = nn.new("ShaderNodeMixShader"); ll.new(mu.outputs[0], mx.inputs[0]); ll.new(tr.outputs[0], mx.inputs[1]); ll.new(em.outputs[0], mx.inputs[2]); ll.new(mx.outputs[0], oo.inputs[0])
        for c in CARDS: c["o"].data.materials.clear(); c["o"].data.materials.append(ph)
    r = s.render; r.engine = "CYCLES"; s.cycles.device = "CPU"
    r.resolution_x, r.resolution_y = res
    s.cycles.samples = samples; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = 0.08; r.use_persistent_data = True
    s.cycles.use_denoising = True; s.cycles.denoiser = "OPENIMAGEDENOISE"
    s.cycles.max_bounces = 4; s.cycles.glossy_bounces = 2; s.cycles.diffuse_bounces = 2; s.cycles.transparent_max_bounces = 24; s.cycles.transmission_bounces = 2
    s.cycles.caustics_reflective = s.cycles.caustics_refractive = False; s.cycles.blur_glossy = 1.0; s.cycles.sample_clamp_indirect = 5
    r.use_motion_blur = True; r.motion_blur_shutter = 0.4
    s.view_settings.view_transform = "AgX"; s.view_settings.look = look; s.view_settings.exposure = exposure
    r.image_settings.file_format = "PNG"; r.image_settings.color_depth = "8"
    # compositor: bloom + slight chromatic fringe
    s.use_nodes = True; nt = s.node_tree; nt.nodes.clear()
    rl = nt.nodes.new("CompositorNodeRLayers"); gl = nt.nodes.new("CompositorNodeGlare"); gl.glare_type = "FOG_GLOW"; gl.quality = "MEDIUM"; gl.threshold = glare; gl.size = 8; gl.mix = -0.55
    ld = nt.nodes.new("CompositorNodeLensdist"); ld.inputs["Dispersion"].default_value = 0.012; ld.inputs["Distortion"].default_value = 0.0
    co = nt.nodes.new("CompositorNodeComposite")
    nt.links.new(rl.outputs["Image"], gl.inputs["Image"]); nt.links.new(gl.outputs[0], ld.inputs["Image"]); nt.links.new(ld.outputs[0], co.inputs["Image"])
    s.frame_set(s.frame_start)
    if os.environ.get("STILLS"):
        os.makedirs(f"{CJ}/test/{name}", exist_ok=True)
        for tt in os.environ["STILLS"].split(","):
            s.frame_set(F(float(tt))); r.filepath = f"{CJ}/test/{name}/t{float(tt):05.1f}.png"; bpy.ops.render.render(write_still=True)
        return
    bpy.ops.wm.save_as_mainfile(filepath=f"{CJ}/blend/{name}.blend"); print("saved", name, s.frame_start, s.frame_end)

def veil(cam, keys, col=(0.86, 0.87, 0.88)):
    """a sheet of steam right in front of the lens; keys [(t, opacity 0..1)] fade it in and out (hides a move between scenes)"""
    m, n, l = new_mat("veil"); n.remove(n["Principled BSDF"])
    tc = n.new("ShaderNodeTexCoord"); nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 6; nz.inputs["Detail"].default_value = 4
    l.new(tc.outputs["Generated"], nz.inputs[0])
    em = n.new("ShaderNodeEmission"); em.inputs["Strength"].default_value = 1.0
    cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.elements[0].color = (col[0] * 0.92, col[1] * 0.92, col[2] * 0.93, 1); cr.color_ramp.elements[1].color = (*col, 1)
    l.new(nz.outputs["Fac"], cr.inputs[0]); l.new(cr.outputs[0], em.inputs["Color"])
    va = n.new("ShaderNodeValue"); mul = n.new("ShaderNodeMath"); mul.operation = "MULTIPLY"; mul.use_clamp = True
    l.new(va.outputs[0], mul.inputs[0]); l.new(nz.outputs["Fac"], mul.inputs[1])
    # opacity = clamp(a * (0.6 + 0.8 * noise)): wispy while fading, solid at a = 1
    mad = n.new("ShaderNodeMath"); mad.operation = "MULTIPLY_ADD"; l.new(nz.outputs["Fac"], mad.inputs[0]); mad.inputs[1].default_value = 0.8; mad.inputs[2].default_value = 0.6
    mul2 = n.new("ShaderNodeMath"); mul2.operation = "MULTIPLY"; mul2.use_clamp = True; l.new(va.outputs[0], mul2.inputs[0]); l.new(mad.outputs[0], mul2.inputs[1])
    tr = n.new("ShaderNodeBsdfTransparent"); mx = n.new("ShaderNodeMixShader"); l.new(mul2.outputs[0], mx.inputs[0]); l.new(tr.outputs[0], mx.inputs[1]); l.new(em.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], n["Material Output"].inputs[0]); m.blend_method = "HASHED"
    for t, a in keys: va.outputs[0].default_value = a; va.outputs[0].keyframe_insert("default_value", frame=F(t))
    bpy.ops.mesh.primitive_plane_add(size=1); vo = bpy.context.active_object; vo.name = "veil"; vo.data.materials.append(m)
    vo.visible_shadow = False; vo.visible_diffuse = vo.visible_glossy = vo.visible_transmission = False
    vo.parent = cam; vo.location = (0, 0, -0.05); vo.scale = (0.3, 0.3, 1)
    lo, hi = keys[0][0], keys[-1][0]
    key_vis(vo, lo if keys[0][1] == 0 else None, hi if keys[-1][1] == 0 else None)
    return vo


def _keyrange():
    sc = bpy.context.scene; return (sc.frame_start - 1) / FPS, sc.frame_end / FPS

def birds(center, n=5, radius=6.0, spread=1.5, speed=0.6, span=0.45, col=(0.08, 0.07, 0.07), seed=0):
    """a few dark birds wheeling on wide circles, wings flapping with glides; keyed every 1/25 s"""
    rnd = random.Random(seed); m = pbr(f"bird{seed}", col, 0.7); ta, tb = _keyrange()
    for k in range(n):
        g = bpy.data.objects.new("bird", None); bpy.context.scene.collection.objects.link(g)
        body = box("birdbody", (0, 0, 0), (span * 0.42, span * 0.09, span * 0.07), m); body.parent = g; body.visible_shadow = False
        wings = []
        for sgn in (1, -1):
            h = bpy.data.objects.new("hinge", None); bpy.context.scene.collection.objects.link(h); h.parent = g
            w = box("wing", (0.0, sgn * span * 0.25, 0), (span * 0.2, span * 0.5, span * 0.012), m); w.parent = h; w.visible_shadow = False
            wings.append((h, sgn))
        r = radius * rnd.uniform(0.6, 1.1); a0 = rnd.uniform(0, 6.283); om = speed / r * rnd.choice((1, -1)); z0 = center[2] + rnd.uniform(-spread, spread)
        fq = rnd.uniform(5.5, 7.5); ph = rnd.uniform(0, 6.283); t = ta
        while t <= tb + 0.04:
            a = a0 + om * t; x = center[0] + r * math.cos(a) * 1.4; y = center[1] + r * math.sin(a); z = z0 + 0.4 * math.sin(t * 0.8 + ph)
            g.location = (x, y, z); g.rotation_euler = (0, 0, a + (math.pi / 2 if om > 0 else -math.pi / 2)); g.keyframe_insert("location", frame=F(t)); g.keyframe_insert("rotation_euler", frame=F(t))
            glide = 0.5 + 0.5 * math.sin(t * 0.9 + ph)                 # flap in bursts, glide between
            fl = math.sin(t * fq * 6.283) * (0.75 if glide > 0.35 else 0.12) + 0.1
            for h, sgn in wings: h.rotation_euler = (sgn * fl, 0, 0); h.keyframe_insert("rotation_euler", frame=F(t))
            t += 0.04

def chicken(loc, heading=0.0, seed=0, col=(0.92, 0.88, 0.8)):
    """a hen pecking at the yard: body, neck that dips to peck, comb, tail; turns now and then"""
    rnd = random.Random(seed); ta, tb = _keyrange()
    mb = pbr(f"hen{seed}", col, 0.85); mr = pbr("comb", (0.75, 0.08, 0.06), 0.6); my = pbr("beak", (0.9, 0.65, 0.15), 0.5); mk = pbr("henleg", (0.85, 0.6, 0.2), 0.6)
    g = bpy.data.objects.new("hen", None); bpy.context.scene.collection.objects.link(g); g.location = loc
    b = sphere("henbody", (0, 0, 0.2), 0.13, mb, sub=2); b.scale = (1.35, 0.9, 0.95); b.parent = g
    t_ = sphere("hentail", (-0.15, 0, 0.29), 0.07, mb, sub=1); t_.scale = (0.7, 0.45, 1.3); t_.parent = g
    for dy in (-0.04, 0.04): c = cyl("henleg", (0.0, dy, 0.05), 0.008, 0.1, mk, v=6); c.parent = g
    nk = bpy.data.objects.new("henneck", None); bpy.context.scene.collection.objects.link(nk); nk.parent = g; nk.location = (0.12, 0, 0.26)
    h = sphere("henhead", (0.06, 0, 0.1), 0.055, mb, sub=2); h.parent = nk
    n_ = sphere("henneckm", (0.03, 0, 0.05), 0.05, mb, sub=1); n_.scale = (0.8, 0.8, 1.3); n_.parent = nk
    cm = sphere("hencomb", (0.06, 0, 0.16), 0.03, mr, sub=1); cm.scale = (1.3, 0.4, 0.8); cm.parent = nk
    bk = box("henbeak", (0, 0, 0), (0.04, 0.02, 0.02), my); bk.parent = nk; bk.location = (0.125, 0, 0.095)
    for o in (b, t_, h, n_, cm, bk): o.visible_shadow = True
    t = ta; hd = heading; nextturn = ta + rnd.uniform(1, 3); pecks = []
    tp = ta + rnd.uniform(0.2, 1.0)
    while tp < tb: pecks.append(tp); tp += rnd.uniform(0.7, 1.8)
    while t <= tb + 0.04:
        if t >= nextturn: hd += rnd.uniform(-0.9, 0.9); nextturn = t + rnd.uniform(1.5, 3.5)
        g.rotation_euler = (0, 0, hd); g.keyframe_insert("rotation_euler", frame=F(t))
        dip = 0.0
        for p in pecks:
            u = (t - p) / 0.28
            if 0 <= u <= 1: dip = max(dip, math.sin(math.pi * u))
        nk.rotation_euler = (0, math.radians(75) * dip, 0); nk.keyframe_insert("rotation_euler", frame=F(t))
        t += 0.04
    for o in (g, nk):
        for fc in o.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = "LINEAR"

def bulbs(a, b, n=20, sag=0.4, r=0.035, es=6.0, col=(1.0, 0.86, 0.6), wire=None, lights_every=0):
    """a string of glowing electric bulbs hanging in a curve from a to b"""
    m = emit("bulb", col, es); a, b = Vector(a), Vector(b)
    pts = [a.lerp(b, i / (n - 1)) - Vector((0, 0, sag * math.sin(math.pi * i / (n - 1)))) for i in range(n)]
    for i, p in enumerate(pts):
        o = sphere("bulb", p - Vector((0, 0, 0.05)), r, m, sub=1); o.visible_shadow = False
        if lights_every and i % lights_every == 0: light("POINT", p - Vector((0, 0, 0.08)), 25, col, 0.05)
    if wire is not None:
        for i in range(n - 1):
            c = (pts[i] + pts[i + 1]) / 2; d = pts[i + 1] - pts[i]
            o = box("bwire", (0, 0, 0), (d.length, 0.008, 0.008), wire); o.location = c
            o.rotation_euler = (0, -math.atan2(d.z, math.hypot(d.x, d.y)), math.atan2(d.y, d.x))

def pennants(a, b, n=16, sag=0.5, size=0.28, mats=(), seed=0):
    """triangular pennants on a sagging line, each swinging a little in the air"""
    rnd = random.Random(seed); a, b = Vector(a), Vector(b); ta, tb = _keyrange(); hd = math.atan2((b - a).y, (b - a).x)
    for i in range(n):
        u = (i + 0.5) / n; p = a.lerp(b, u) - Vector((0, 0, sag * math.sin(math.pi * u)))
        me = bpy.data.meshes.new("pen"); w = size * 0.5
        me.from_pydata([(-w, 0, 0), (w, 0, 0), (0, 0, -size * 1.3)], [], [(0, 1, 2)]); me.materials.append(mats[i % len(mats)])
        o = bpy.data.objects.new("pennant", me); bpy.context.scene.collection.objects.link(o); o.location = p
        sol = o.modifiers.new("s", "SOLIDIFY"); sol.thickness = 0.006
        ph = rnd.uniform(0, 6.283); t = ta
        while t <= tb + 0.25:
            o.rotation_euler = (0.18 * math.sin(t * 2.1 + ph), 0, hd + 0.05 * math.sin(t * 1.3 + ph)); o.keyframe_insert("rotation_euler", frame=F(t)); t += 0.25
