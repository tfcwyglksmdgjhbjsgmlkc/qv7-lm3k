"""The tower set shared by the episode's scenes: the sky (storm, day or a storm that clears at dawn), the top floor with the giant
damper ball hung over its pit, the tower below it, the crown above, the city far below and the storm's clouds, rain and lightning.
Everything that belongs to the building hangs from one empty ('bldg', at street level), so the whole tower can sway."""
import bpy, bmesh, math, random
from mathutils import Vector, Matrix
from lib import *
from toon3d import _mat

R = math.radians
FL, PIT, RW, CEIL = 0.0, 3.4, 9.0, 12.0
PIV = Vector((0, 0, CEIL)); BZ = 2.2; BR = 2.75
GROUND = -380.0


def _sky_nodes(n, l):
    """storm colour and dawn/day colours from the view direction; returns (storm, day) output sockets"""
    tc = n.new("ShaderNodeTexCoord"); sep = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Generated"], sep.inputs[0])
    mr = n.new("ShaderNodeMapRange"); mr.inputs[1].default_value = -0.05; mr.inputs[2].default_value = 0.7; l.new(sep.outputs[2], mr.inputs[0])
    gr = n.new("ShaderNodeValToRGB"); el = gr.color_ramp.elements
    el[0].position = 0.0; el[0].color = (0.75, 0.32, 0.12, 1); el[1].position = 1.0; el[1].color = (0.025, 0.03, 0.055, 1)
    e = el.new(0.1); e.color = (0.32, 0.14, 0.1, 1); e = el.new(0.3); e.color = (0.08, 0.07, 0.1, 1)
    l.new(mr.outputs[0], gr.inputs[0])
    no = n.new("ShaderNodeTexNoise"); no.inputs["Scale"].default_value = 2.2; no.inputs["Detail"].default_value = 8; no.inputs["Roughness"].default_value = 0.6
    l.new(tc.outputs["Generated"], no.inputs["Vector"])
    cr = n.new("ShaderNodeValToRGB"); ce = cr.color_ramp.elements; ce[0].position = 0.42; ce[0].color = (0, 0, 0, 1); ce[1].position = 0.68; ce[1].color = (1, 1, 1, 1)
    l.new(no.outputs["Fac"], cr.inputs[0])
    hz = n.new("ShaderNodeMath"); hz.operation = "GREATER_THAN"; hz.inputs[1].default_value = 0.02; l.new(sep.outputs[2], hz.inputs[0])
    mk = n.new("ShaderNodeMath"); mk.operation = "MULTIPLY"; l.new(cr.outputs[0], mk.inputs[0]); l.new(hz.outputs[0], mk.inputs[1])
    cc = n.new("ShaderNodeMixRGB"); cc.inputs[1].default_value = (0.05, 0.05, 0.065, 1); cc.inputs[2].default_value = (0.2, 0.17, 0.2, 1); l.new(no.outputs["Fac"], cc.inputs[0])
    storm = n.new("ShaderNodeMixRGB"); l.new(mk.outputs[0], storm.inputs[0]); l.new(gr.outputs[0], storm.inputs[1]); l.new(cc.outputs[0], storm.inputs[2])
    # day: pale warm horizon to deep blue, soft white clouds
    dg = n.new("ShaderNodeValToRGB"); de = dg.color_ramp.elements
    de[0].position = 0.0; de[0].color = (0.95, 0.78, 0.55, 1); de[1].position = 1.0; de[1].color = (0.12, 0.32, 0.72, 1)
    e = de.new(0.18); e.color = (0.6, 0.72, 0.88, 1)
    l.new(mr.outputs[0], dg.inputs[0])
    cl = n.new("ShaderNodeValToRGB"); ce2 = cl.color_ramp.elements; ce2[0].position = 0.55; ce2[0].color = (0, 0, 0, 1); ce2[1].position = 0.75; ce2[1].color = (1, 1, 1, 1)
    l.new(no.outputs["Fac"], cl.inputs[0])
    mk2 = n.new("ShaderNodeMath"); mk2.operation = "MULTIPLY"; l.new(cl.outputs[0], mk2.inputs[0]); l.new(hz.outputs[0], mk2.inputs[1])
    day = n.new("ShaderNodeMixRGB"); day.inputs[2].default_value = (1.0, 0.97, 0.94, 1); l.new(mk2.outputs[0], day.inputs[0]); l.new(dg.outputs[0], day.inputs[1])
    return storm.outputs[0], day.outputs[0]


def sky(mode):
    """mode 'storm' or 'day'; 'clearing' mixes from storm to day with the 'skymix' value (keyed by the scene)"""
    w = bpy.data.worlds.new("sky"); bpy.context.scene.world = w; w.use_nodes = True
    n, l = w.node_tree.nodes, w.node_tree.links; bg = n["Background"]
    storm, day = _sky_nodes(n, l)
    mx = n.new("ShaderNodeMixRGB"); mx.name = "skymix"; mx.inputs[0].default_value = {"storm": 0.0, "day": 1.0}.get(mode, 0.0)
    l.new(storm, mx.inputs[1]); l.new(day, mx.inputs[2]); l.new(mx.outputs[0], bg.inputs[0])
    bg.inputs[1].default_value = 1.0
    return w, bg, mx


def facade(name, lit=1.0):
    """green-blue glass with thin horizontal lines of lit windows"""
    m, n, l = new_mat(name); b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.05, 0.16, 0.15, 1); b.inputs["Roughness"].default_value = 0.22; b.inputs["Metallic"].default_value = 0.75
    tc = n.new("ShaderNodeTexCoord")
    wv = n.new("ShaderNodeTexWave"); wv.wave_type = "BANDS"; wv.bands_direction = "Z"; wv.inputs["Scale"].default_value = 0.7; wv.inputs["Distortion"].default_value = 0
    l.new(tc.outputs["Object"], wv.inputs["Vector"])
    rows = n.new("ShaderNodeValToRGB"); re = rows.color_ramp.elements; re[0].position = 0.78; re[0].color = (0, 0, 0, 1); re[1].position = 0.8; re[1].color = (1, 1, 1, 1)
    l.new(wv.outputs["Fac"], rows.inputs[0])
    warm = n.new("ShaderNodeRGB"); warm.outputs[0].default_value = (1.0, 0.6, 0.28, 1)
    mul = n.new("ShaderNodeMixRGB"); mul.blend_type = "MULTIPLY"; mul.inputs[0].default_value = 1.0; l.new(rows.outputs[0], mul.inputs[1]); l.new(warm.outputs[0], mul.inputs[2])
    l.new(mul.outputs[0], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 0.7 * lit
    return m


def ball_material():
    """steel grey, painted gold from the bottom up as the 'paint' value goes 0 -> 1 (1 = all gold)"""
    m, n, l = new_mat("ballm"); b = n["Principled BSDF"]; n.remove(b); out = n["Material Output"]
    g = n.new("ShaderNodeBsdfPrincipled"); g.inputs["Base Color"].default_value = (0.95, 0.62, 0.18, 1); g.inputs["Metallic"].default_value = 1.0; g.inputs["Roughness"].default_value = 0.22
    st = n.new("ShaderNodeBsdfPrincipled"); st.inputs["Base Color"].default_value = (0.32, 0.33, 0.35, 1); st.inputs["Metallic"].default_value = 0.85; st.inputs["Roughness"].default_value = 0.38
    tc = n.new("ShaderNodeTexCoord"); sp = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Object"], sp.inputs[0])
    v = n.new("ShaderNodeValue"); v.name = "paint"; v.outputs[0].default_value = 1.0
    lvl = n.new("ShaderNodeMapRange"); lvl.inputs[1].default_value = 0; lvl.inputs[2].default_value = 1; lvl.inputs[3].default_value = -3.0; lvl.inputs[4].default_value = 3.0
    l.new(v.outputs[0], lvl.inputs[0])
    lt = n.new("ShaderNodeMath"); lt.operation = "LESS_THAN"; l.new(sp.outputs[2], lt.inputs[0]); l.new(lvl.outputs[0], lt.inputs[1])
    mx = n.new("ShaderNodeMixShader"); l.new(lt.outputs[0], mx.inputs[0]); l.new(st.outputs[0], mx.inputs[1]); l.new(g.outputs[0], mx.inputs[2])
    l.new(mx.outputs[0], out.inputs[0])
    return m, v


def build(mode, lamps_on=True):
    """mode: 'storm', 'day' or 'typhoon'. Returns a dict of the parts the scenes animate."""
    rnd = random.Random(7)
    before = set(bpy.data.objects)
    gold_band = pbr("goldband", (0.55, 0.32, 0.08), rough=0.35, metal=1.0)
    steel = pbr("steel", (0.18, 0.19, 0.2), rough=0.4, metal=0.8)
    yellow = pbr("yellow", (0.9, 0.62, 0.02), rough=0.5)
    concrete = pbr("concrete", (0.16, 0.16, 0.17), rough=0.8)
    floorm = pbr("floor", (0.1, 0.1, 0.11) if mode != "day" else (0.28, 0.28, 0.3), rough=0.45)
    frame_m = pbr("frame", (0.06, 0.12, 0.12), rough=0.35, metal=0.6)
    ceil_m = pbr("ceil", (0.1, 0.1, 0.11) if mode != "day" else (0.55, 0.55, 0.57), rough=0.7)
    lamp_m = emit("lamp", (1.0, 0.85, 0.6), 6.0)
    lit = 0.08 if mode == "day" else 1.0
    fac = facade("facade", 0.55 * lit); fac_dim = facade("facade_dim", 0.35 * lit)
    # floor ring round the pit
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=RW + 0.4, depth=0.4, location=(0, 0, FL - 0.2)); floor = bpy.context.active_object; floor.name = "floor"
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=PIT, depth=1.0, location=(0, 0, FL - 0.2)); cut = bpy.context.active_object
    md = floor.modifiers.new("pit", "BOOLEAN"); md.object = cut; md.operation = "DIFFERENCE"
    bpy.context.view_layer.objects.active = floor; bpy.ops.object.modifier_apply(modifier="pit"); bpy.data.objects.remove(cut)
    floor.data.materials.append(floorm)
    bpy.ops.mesh.primitive_cylinder_add(vertices=64, radius=PIT, depth=4.0, location=(0, 0, FL - 2.0), end_fill_type="NOTHING")
    pw = bpy.context.active_object; pw.name = "pitwall"; pw.data.materials.append(concrete)
    box("pitfloor", (0, 0, FL - 4.0), (PIT * 2, PIT * 2, 0.1), concrete)
    for zr in (0.55, 1.05):
        bpy.ops.mesh.primitive_torus_add(major_radius=PIT + 0.15, minor_radius=0.03, major_segments=96, minor_segments=8, location=(0, 0, FL + zr))
        bpy.context.active_object.data.materials.append(yellow)
    for k in range(28):
        a = 2 * math.pi * k / 28; cyl(f"post{k}", (math.cos(a) * (PIT + 0.15), math.sin(a) * (PIT + 0.15), FL + 0.53), 0.025, 1.06, yellow, v=8)
    bpy.ops.mesh.primitive_torus_add(major_radius=PIT + 0.45, minor_radius=0.12, major_segments=96, minor_segments=4, location=(0, 0, FL + 0.002))
    o = bpy.context.active_object; o.scale.z = 0.02; o.data.materials.append(yellow)
    # pillars, sill and high beam: open window gaps
    for k in range(8):
        a = math.radians(22.5 + 45 * k)
        p = box(f"pillar{k}", (0, 0, 0), (0.7, 0.7, CEIL), frame_m); p.location = (math.cos(a) * RW, math.sin(a) * RW, CEIL / 2); p.rotation_euler = (0, 0, a)
        for zb, hb in ((0.45, 0.9), (8.2, 0.35)):
            am = a + math.radians(22.5); L = 2 * RW * math.sin(math.radians(22.5)) * math.cos(math.radians(22.5)) * 1.03
            b = box(f"beam{k}_{zb}", (0, 0, 0), (0.35, L, hb), frame_m)
            b.location = (math.cos(am) * RW * math.cos(math.radians(22.5)), math.sin(am) * RW * math.cos(math.radians(22.5)), zb); b.rotation_euler = (0, 0, am)
    bpy.ops.mesh.primitive_cylinder_add(vertices=8, radius=RW + 1.3, depth=0.8, location=(0, 0, CEIL + 0.4)); c = bpy.context.active_object; c.rotation_euler.z = math.radians(22.5)
    c.data.materials.append(ceil_m)
    for k in range(16):
        a = 2 * math.pi * k / 16; cyl(f"lamp{k}", (math.cos(a) * 6.5, math.sin(a) * 6.5, CEIL - 0.05), 0.25, 0.08, lamp_m, v=12)
    light("AREA", (0, 0, CEIL - 0.6), 900 if mode != "day" else 500, col=(1.0, 0.82, 0.6), size=12)
    light("POINT", (-3.5, -5.5, 3.5), 180, col=(1.0, 0.75, 0.45), size=1.0)
    # the ball on its pivot
    ballm, paint = ball_material()
    pivot = bpy.data.objects.new("pivot", None); bpy.context.scene.collection.objects.link(pivot); pivot.location = PIV
    ball = sphere("ball", (0, 0, BZ), BR, ballm, sub=4); ball.parent = pivot; ball.location = (0, 0, BZ - CEIL)
    bpy.ops.object.shade_smooth()
    for k, zb in enumerate((-1.6, -0.8, 0.0, 0.8, 1.6)):
        rr = math.sqrt(BR * BR - zb * zb) + 0.012
        bpy.ops.mesh.primitive_torus_add(major_radius=rr, minor_radius=0.045, major_segments=96, minor_segments=8, location=(0, 0, 0))
        o = bpy.context.active_object; o.name = f"band{k}"; o.data.materials.append(gold_band if mode != "day" else steel); o.parent = pivot; o.location = (0, 0, BZ - CEIL + zb)
    bands = [bpy.data.objects[f"band{k}"] for k in range(5)]
    for k in range(8):
        a = 2 * math.pi * k / 8 + 0.2; lo = Vector((math.cos(a) * 1.2, math.sin(a) * 1.2, BZ - CEIL + 2.45)); hi = Vector((math.cos(a) * 2.2, math.sin(a) * 2.2, 0))
        d = hi - lo; o = cyl(f"cable{k}", (0, 0, 0), 0.06, d.length, steel, v=8)
        o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y"); o.parent = pivot; o.location = (lo + hi) / 2
    for k in range(8):
        a = 2 * math.pi * k / 8; lo = Vector((math.cos(a) * BR * 0.92, math.sin(a) * BR * 0.92, BZ - 1.1)); hi = Vector((math.cos(a) * PIT, math.sin(a) * PIT, FL - 1.6))
        d = hi - lo; o = cyl(f"damper{k}", (0, 0, 0), 0.09, d.length, steel, v=10); o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y"); o.location = (lo + hi) / 2
        o2 = cyl(f"damperY{k}", (0, 0, 0), 0.13, d.length * 0.35, yellow, v=10); o2.rotation_mode = "QUATERNION"; o2.rotation_quaternion = o.rotation_quaternion; o2.location = hi - d * 0.2
    light("POINT", (0, 0, FL - 1.0), 250, col=(1.0, 0.6, 0.25), size=1.5)
    # tower below, crown and spire above

    def flare(name, z0, h, r0, r1, m):
        bpy.ops.mesh.primitive_cone_add(vertices=4, radius1=r0, radius2=r1, depth=h, location=(0, 0, z0 + h / 2)); o = bpy.context.active_object
        o.name = name; o.rotation_euler.z = math.radians(45); o.data.materials.append(m); return o
    for k in range(6):
        flare(f"seg{k}", FL - 0.4 - 8.0 * (k + 1), 8.0, 9.0, 11.2, fac if k else fac_dim)
    cyl("trunk", (0, 0, (GROUND - 48.4) / 2), 9.0, -48.4 - GROUND, fac_dim, v=4).rotation_euler.z = math.radians(45)
    flare("crown1", CEIL + 0.8, 4.0, 9.0, 8.2, fac_dim)
    flare("crown2", CEIL + 4.8, 3.0, 6.4, 5.6, fac_dim)
    cyl("spire", (0, 0, CEIL + 7.8 + 14), 0.9, 28, frame_m, v=12)
    cyl("spire2", (0, 0, CEIL + 7.8 + 32), 0.35, 12, frame_m, v=8)
    sphere("aircraft_light", (0, 0, CEIL + 7.8 + 38.2), 0.3, emit("redlight", (1.0, 0.05, 0.02), 30.0), sub=2)
    building = [o for o in bpy.data.objects if o not in before]
    bldg = bpy.data.objects.new("bldg", None); bpy.context.scene.collection.objects.link(bldg); bldg.location = (0, 0, GROUND)
    bpy.context.view_layer.update()
    for o in building:
        if o.parent is None:
            mw = o.matrix_world.copy(); o.parent = bldg; o.matrix_world = mw
    # the city far below
    bm = bmesh.new()
    for i in range(2600):
        a = rnd.uniform(0, 2 * math.pi); r = 30 + rnd.expovariate(1 / 220)
        x, y = math.cos(a) * r, math.sin(a) * r; sx, sy = rnd.uniform(8, 22), rnd.uniform(8, 22); hz = rnd.uniform(8, 45) * (2.2 if r < 150 else 1.0)
        bmesh.ops.create_cube(bm, size=1.0, matrix=Matrix.Translation((x, y, GROUND + hz / 2)) @ Matrix.Diagonal((sx, sy, hz, 1)))
    me = bpy.data.meshes.new("city"); bm.to_mesh(me); bm.free(); city = bpy.data.objects.new("city", me); bpy.context.scene.collection.objects.link(city)
    cm_ = facade("cityfac", 0.3 * lit); cb_ = cm_.node_tree.nodes["Principled BSDF"]
    cb_.inputs["Base Color"].default_value = (0.012, 0.018, 0.022, 1) if mode != "day" else (0.32, 0.34, 0.38, 1); cb_.inputs["Metallic"].default_value = 0.2; cb_.inputs["Roughness"].default_value = 0.5
    city.data.materials.append(cm_)
    m, n, l = new_mat("streets"); b = n["Principled BSDF"]; b.inputs["Base Color"].default_value = (0.015, 0.02, 0.025, 1) if mode != "day" else (0.16, 0.2, 0.15, 1); b.inputs["Roughness"].default_value = 0.9
    tc = n.new("ShaderNodeTexCoord"); br = n.new("ShaderNodeTexBrick"); l.new(tc.outputs["Object"], br.inputs["Vector"])
    br.inputs["Scale"].default_value = 0.014; br.inputs["Mortar Size"].default_value = 0.022; br.offset = 0.0; br.squash = 1.0
    br.inputs["Brick Width"].default_value = 1.0; br.inputs["Row Height"].default_value = 1.0
    br.inputs["Color1"].default_value = (0, 0, 0, 1); br.inputs["Color2"].default_value = (0, 0, 0, 1); br.inputs["Mortar"].default_value = (1.0, 0.5, 0.15, 1)
    l.new(br.outputs["Color"], b.inputs["Emission Color"]); b.inputs["Emission Strength"].default_value = 0.7 * lit
    box("ground", (0, 0, GROUND - 1), (4000, 4000, 1), m)
    return dict(pivot=pivot, ball=ball, bands=bands, paint=paint, bldg=bldg, gold_band=gold_band, steel=steel, yellow=yellow, rnd=rnd)


def clouds(n=14, col=(0.16, 0.14, 0.17), alpha=0.75):
    rnd = random.Random(11); CM = []
    for i in range(n):
        a = rnd.uniform(0.2 * math.pi, 0.85 * math.pi); r = rnd.uniform(90, 220)
        smoke((math.cos(a) * r, math.sin(a) * r, rnd.uniform(-20, 40)), rnd.uniform(60, 110), col=col, alpha=alpha, drift=(rnd.uniform(-2, 2), 0, 0), spin=0.01, mats=CM)


def bolt(name, top, bottom, t, seed):
    r2 = random.Random(seed); pts = [Vector(top)]
    for i in range(1, 14):
        u = i / 13; p = Vector(top).lerp(Vector(bottom), u); p.x += r2.uniform(-9, 9); p.y += r2.uniform(-4, 4); pts.append(p)
    m = emit(name + "_m", (0.8, 0.88, 1.0), 40.0)
    for i in range(len(pts) - 1):
        d = pts[i + 1] - pts[i]; o = cyl(f"{name}{i}", (0, 0, 0), 0.9, d.length, m, v=6); o.rotation_mode = "QUATERNION"
        o.rotation_quaternion = d.to_track_quat("Z", "Y"); o.location = (pts[i] + pts[i + 1]) / 2; o.visible_shadow = False
        key_vis(o, t, t + 0.25)


def strikes(bg, times, sky_base=1.0):
    """lightning: the sky and a blue-white sun flash at each time"""
    sl = light("SUN", (0, 0, 50), 0.0, col=(0.75, 0.82, 1.0), size=2, rot=(R(30), 0, R(160)))
    kb = [(0, sky_base)]; kl = [(0, 0.0)]
    for st in times:
        kb += [(st - 0.05, sky_base), (st, 6.0), (st + 0.1, 2.0), (st + 0.16, 4.5), (st + 0.45, sky_base)]
        kl += [(st - 0.05, 0.0), (st, 16.0), (st + 0.1, 3.0), (st + 0.16, 11.0), (st + 0.45, 0.0)]
    for t, v in kb: bg.inputs[1].default_value = v; bg.inputs[1].keyframe_insert("default_value", frame=max(1, F(t)))
    for t, v in kl: sl.data.energy = v; sl.data.keyframe_insert("energy", frame=max(1, F(t)))
    return sl


def rain(t0, t1, n=2500, seed=5):
    """rain streaks round the tower but never in the camera's way inside or just outside the windows (r > 26 m, behind and to the
    sides), falling fast; one mesh whose pattern repeats every 30 m, moved down and wrapped"""
    r2 = random.Random(seed); bm = bmesh.new(); H = 30.0
    for i in range(n):
        while True:
            x, y = r2.uniform(-120, 120), r2.uniform(-60, 160)
            if math.hypot(x, y) > 26 and (y > 8 or abs(x) > 30): break
        z = r2.uniform(0, H); ln = r2.uniform(1.2, 2.2)
        for k in range(4):   # stack the pattern so it covers 120 m of height
            v1 = bm.verts.new((x, y, z + k * H - 60)); v2 = bm.verts.new((x + 0.25, y, z + k * H - 60 + ln)); bm.edges.new((v1, v2))
    me = bpy.data.meshes.new("rain"); bm.to_mesh(me); bm.free(); o = bpy.data.objects.new("rain", me); bpy.context.scene.collection.objects.link(o)
    sk = o.modifiers.new("skin", "WIREFRAME"); sk.thickness = 0.04
    o.data.materials.append(emit("rainm", (0.6, 0.65, 0.75), 0.6)); o.visible_shadow = False
    sc = bpy.context.scene
    for f in range(sc.frame_start, sc.frame_end + 1):
        t = (f - 1) / FPS; o.location = (0, 0, -((t * 28.0) % H)); o.keyframe_insert("location", frame=f)
    for fc in o.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = "CONSTANT"
    return o


def mist(col=(0.06, 0.035, 0.04), k=0.7, start=40, depth=520):
    sc = bpy.context.scene; sc.view_layers[0].use_pass_mist = True
    ms = sc.world.mist_settings; ms.start = start; ms.depth = depth; ms.falloff = "QUADRATIC"
    nt = sc.node_tree; rl = nt.nodes["Render Layers"]; gl = [x for x in nt.nodes if x.bl_idname == "CompositorNodeGlare"][0]
    mx = nt.nodes.new("CompositorNodeMixRGB"); mx.inputs[2].default_value = (*col, 1)
    mpw = nt.nodes.new("CompositorNodeMath"); mpw.operation = "MULTIPLY"; mpw.inputs[1].default_value = k
    nt.links.new(rl.outputs["Mist"], mpw.inputs[0]); nt.links.new(mpw.outputs[0], mx.inputs[0]); nt.links.new(rl.outputs["Image"], mx.inputs[1]); nt.links.new(mx.outputs[0], gl.inputs["Image"])
    return mx, mpw


def engineer(name="eng"):
    from toon3d import Toon
    T = Toon(name, plain=True, col=dict(coat=(0.85, 0.22, 0.02), coatD=(0.5, 0.1, 0.01), trousers=(0.03, 0.05, 0.12),
                                         shoes=(0.05, 0.03, 0.02), button=(0.75, 0.75, 0.75)))
    neck_fix(T, (0.03, 0.05, 0.12)); return T


def boss(name="boss"):
    from story3d import person
    T = person(name, "officer_old"); neck_fix(T, (0.05, 0.05, 0.06)); return T   # dark collar: a white one read as a neck


def tourist(name, coat, trousers):
    from toon3d import Toon
    T = Toon(name, plain=True, col=dict(coat=coat, coatD=tuple(c * 0.6 for c in coat), trousers=trousers, button=coat))
    neck_fix(T, tuple(c * 0.6 for c in coat)); return T


def neck_fix(T, collar_col):
    """no neck (Dec 22: "Remove neck always"): the drawn head sits straight on a tall stand collar, overlapping its top"""
    c = bpy.data.objects[T.root.name + "_collar"]; c.hide_render = True; c.hide_viewport = True
    for ch in c.children: ch.hide_render = True
    T.head.location.z = 0.265   # the chin overlaps the top of the jacket: the shoulders start right at the head's outline
