"""Sets for the episode: a row of three plane seats, the stormy sky and the rainforest canopy, the cabin, the jungle creek.
One set per scene, built once, with fixed lights: nothing appears, vanishes or moves unless the story makes it (lightning, falling)."""
import bpy, math, random
from mathutils import Vector
from lib import *
R = math.radians
def M_(name, col, rough=0.5, metal=0.0): return pbr(name, col, rough, metal)

def join(objs, name):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); o = bpy.context.active_object; o.name = name
    return o

_SEAT = {}
def seat_row(name, n=3, w=0.47, col=(0.1, 0.17, 0.42), belts=(0,), broken=False):
    """three seats side by side along x, facing -y, built at the origin (move it with location/rotation afterwards)"""
    if "fab" not in _SEAT:
        _SEAT["fab"] = tex_mat("seatfab", "noise", col, tuple(c * 1.35 for c in col), scale=40, rough=0.9, bump=0.15, grime=0.2)
        _SEAT["frame"] = M_("seatframe", (0.3, 0.31, 0.33), 0.6, 0.3)
        _SEAT["belt"] = M_("seatbelt", (0.12, 0.12, 0.13), 0.7)
        _SEAT["buckle"] = M_("buckle", (0.8, 0.8, 0.78), 0.2, 1.0)
    fab, frame, belt = _SEAT["fab"], _SEAT["frame"], _SEAT["belt"]; P = []
    x0 = -(n - 1) * w / 2
    for i in range(n):
        x = x0 + i * w
        P.append(box(f"{name}c{i}", (x, -0.02, 0.4), (w - 0.04, 0.46, 0.12), fab, bevel=0.03))                    # cushion
        P.append(box(f"{name}b{i}", (x, 0.22, 0.76), (w - 0.04, 0.11, 0.66), fab, bevel=0.03, rot=(R(-8), 0, 0)))   # back
        P.append(box(f"{name}h{i}", (x, 0.27, 1.06), (w - 0.1, 0.08, 0.14), M_("headrest", (0.85, 0.84, 0.8), 0.8), bevel=0.02))
        if i in belts:
            for s in (-1, 1): P.append(box(f"{name}bl{i}{s}", (x + s * 0.12, -0.18, 0.47), (0.05, 0.22, 0.012), belt, rot=(0, 0, s * 0.35)))
            P.append(box(f"{name}bk{i}", (x, -0.27, 0.48), (0.07, 0.05, 0.015), _SEAT["buckle"]))
    for i in range(n + 1):
        x = x0 - w / 2 + i * w
        P.append(box(f"{name}a{i}", (x, -0.02, 0.6), (0.05, 0.42, 0.05), frame, bevel=0.01))                       # armrests
    P.append(box(f"{name}bar", (0, 0.0, 0.3), (n * w, 0.05, 0.05), frame))
    for x in (x0 + 0.05, -x0 - 0.05):
        P.append(box(f"{name}lg{x:.1f}", (x, -0.12, 0.15), (0.04, 0.04, 0.3), frame)); P.append(box(f"{name}lh{x:.1f}", (x, 0.12, 0.15), (0.04, 0.04, 0.3), frame))
        P.append(box(f"{name}ft{x:.1f}", (x, 0.0, 0.015), (0.05, 0.36, 0.03), frame))
    o = join(P, name)
    if broken: o.rotation_euler = (0, R(4), 0)
    return o

def leafy(name, c1, c2, scale=3.0):
    return tex_mat(name, "voronoi", c1, c2, scale=scale, rough=0.75, bump=0.6, grime=0.35)

def crown(name, loc, r, m, sub=3, squash=0.75, seed=0):
    o = sphere(name, loc, r, m, sub=sub); o.scale = (1, 1, squash)
    tx = bpy.data.textures.get("crowntex") or bpy.data.textures.new("crowntex", "CLOUDS"); tx.noise_scale = 0.6
    d = o.modifiers.new("d", "DISPLACE"); d.texture = tx; d.strength = r * 0.35; d.texture_coords = "GLOBAL"
    return o

# ================================================================== A: the stormy sky over the rainforest
def sky(axis=(0, 0)):
    """clouds from 140 m to 300 m (none within 7 m of the fall line, so none crosses the lens), the canopy below at ~26 m"""
    random.seed(21)
    world((0.2, 0.23, 0.28), 0.6, sky=((0.28, 0.31, 0.36), (0.1, 0.12, 0.17)))
    light("SUN", (0, 0, 10), 1.4, (0.82, 0.86, 1.0), 1.6, rot=(R(35), 0, R(30)))
    ax = Vector((*axis, 0))
    grey = [smoke_mat(f"cloud{k}", (0.12 + 0.03 * k, 0.13 + 0.03 * k, 0.16 + 0.03 * k), 0.6, scale=3.2) for k in range(4)]   # storm grey, not white
    for z in range(140, 300, 7):
        for j in range(5):
            a = random.uniform(0, 2 * math.pi); d = random.uniform(9 if z < 250 else 18, 40)
            p = ax + Vector((math.cos(a) * d, math.sin(a) * d, z + random.uniform(-3, 3)))
            smoke(p, min(random.uniform(8, 16), 2 * (d - 4.5)), alpha=0.6, drift=(random.uniform(-0.3, 0.3), 0, 0), spin=0.02, mats=grey[j % 4])
    # thin mist under the cloud base, far from the fall line
    mist = smoke_mat("mist", (0.3, 0.33, 0.35), 0.4, scale=1.2)
    for k in range(24):
        a = random.uniform(0, 2 * math.pi); d = random.uniform(14, 60)
        smoke(ax + Vector((math.cos(a) * d, math.sin(a) * d, random.uniform(40, 110))), random.uniform(12, 22), alpha=0.4, drift=(0, 0, 0), spin=0.01, mats=mist)
    # the rainforest: a sea of crowns, a brown river winding through
    ground = M_("forestfloor", (0.03, 0.06, 0.02), 0.95)
    bpy.ops.mesh.primitive_plane_add(size=8000, location=(0, 0, 0)); g = bpy.context.active_object; g.data.materials.append(ground)
    river = M_("riverbrown", (0.2, 0.14, 0.08), 0.15)
    for k in range(40):
        x = -300 + k * 15; y = 70 + 40 * math.sin(k * 0.35)
        box(f"rv{k}", (x, y, 0.3), (16, 9, 0.2), river, rot=(0, 0, math.atan2(40 * 0.35 * math.cos(k * 0.35), 15)))
    greens = [leafy(f"canopy{k}", c1, c2, 2.0) for k, (c1, c2) in enumerate((((0.04, 0.12, 0.03), (0.12, 0.26, 0.06)), ((0.06, 0.15, 0.04), (0.16, 0.3, 0.08)), ((0.03, 0.1, 0.04), (0.1, 0.22, 0.1))))]
    for k in range(460):
        a = random.uniform(0, 2 * math.pi); d = 160 * math.sqrt(random.random())
        x, y = ax.x + math.cos(a) * d, ax.y + math.sin(a) * d
        if abs(y - (70 + 40 * math.sin((x + 300) / 15 * 0.35))) < 10: continue
        if d < 9: continue
        r = random.uniform(4, 7.5); crown(f"cr{k}", (x, y, random.uniform(17, 22)), r, greens[k % 3], sub=2)
    # the tree she lands in, right under the fall line
    crown("landtree", ax + Vector((0.4, 0.3, 20.5)), 6.5, greens[0], sub=3)
    cyl("landtrunk", ax + Vector((0.4, 0.3, 8)), 0.7, 16, M_("bark", (0.16, 0.12, 0.08), 0.9), v=12)

def bolt(name, top, bottom, t0, dur=0.16, seed=0, es=60):
    """a jagged lightning bolt, on screen for a moment only"""
    random.seed(seed); m = emit(name + "m", (0.85, 0.9, 1.0), es); pts = [Vector(top)]; n = 9
    for k in range(1, n + 1):
        u = k / n; p = Vector(top).lerp(Vector(bottom), u) + Vector((random.uniform(-1, 1) * 4 * (1 - u * 0.5), random.uniform(-1, 1) * 2, 0))
        pts.append(p)
    segs = []
    for a, b in zip(pts, pts[1:]):
        mid = (a + b) / 2; d = b - a
        o = cyl(f"{name}s", mid, 0.35, d.length, m, v=6); o.rotation_mode = "QUATERNION"; o.rotation_quaternion = d.to_track_quat("Z", "Y"); segs.append(o)
    for o in segs: key_vis(o, t0, t0 + dur); o.visible_shadow = False
    return segs

# ================================================================== C: the cabin of a 1971 airliner in a storm (front of the plane toward -y)
CAB_W = 1.72
def cabin(flashes=()):
    random.seed(5)
    world((0.02, 0.02, 0.03), 0.2)
    wall = M_("cabwall", (0.78, 0.76, 0.7), 0.6); carpet = tex_mat("carpet", "noise", (0.25, 0.1, 0.08), (0.32, 0.14, 0.1), scale=30, rough=0.95, bump=0.1, grime=0.3)
    box("floor", (0, 0, -0.05), (CAB_W * 2, 16, 0.1), carpet)
    box("ceil", (0, 0, 2.15), (CAB_W * 2, 16, 0.1), wall)
    bins = M_("bins", (0.7, 0.68, 0.62), 0.5)
    for s in (-1, 1):
        x = s * CAB_W
        box(f"wlow{s}", (x, 0, 0.42), (0.1, 16, 0.84), wall); box(f"whi{s}", (x - s * 0.12, 0, 1.62), (0.1, 16, 0.6), wall, rot=(0, s * R(-14), 0))
        box(f"bin{s}", (x - s * 0.38, 0, 1.86), (0.62, 16, 0.38), bins, bevel=0.02)
        box(f"binlip{s}", (x - s * 0.7, 0, 1.68), (0.04, 16, 0.04), M_("binlip", (0.4, 0.38, 0.35), 0.4))
    # windows: a pane of stormy sky every 0.82 m; behind each a soft light that flashes only on lightning
    sky_m, sn, sl = new_mat("stormpane"); sn.remove(sn["Principled BSDF"]); em = sn.new("ShaderNodeEmission"); em.inputs["Color"].default_value = (0.32, 0.36, 0.45, 1)
    em.inputs["Strength"].default_value = 0.6; sl.new(em.outputs[0], sn["Material Output"].inputs[0])
    for t, e in [(0, 0.6)] + [x for t0 in flashes for x in ((t0 - 0.02, 0.6), (t0, 9.0), (t0 + 0.06, 2.0), (t0 + 0.12, 7.0), (t0 + 0.3, 0.6))]:
        em.inputs["Strength"].default_value = e; em.inputs["Strength"].keyframe_insert("default_value", frame=F(t))
    frame_m = M_("winframe", (0.86, 0.85, 0.8), 0.4)
    for s in (-1, 1):
        for k in range(-8, 9):
            y = k * 0.82 + 0.1
            box(f"pane{s}{k}", (s * (CAB_W - 0.04), y, 1.05), (0.02, 0.26, 0.36), sky_m, bevel=0.06)
            box(f"wf{s}{k}", (s * (CAB_W - 0.055), y, 1.05), (0.012, 0.34, 0.44), frame_m, bevel=0.08)
            if k in (-1, 0, 1):
                L = light("AREA", (s * (CAB_W + 0.3), y, 1.05), 0, (0.75, 0.82, 1.0), 0.4, rot=(0, R(-90 * s), 0))
                key_light(L, [(0, 0)] + [x for t0 in flashes for x in ((t0 - 0.02, 0), (t0, 900), (t0 + 0.06, 150), (t0 + 0.12, 700), (t0 + 0.3, 0))])
    # warm reading lights in the bins: steady all scene
    strip = emit("striplight", (1.0, 0.86, 0.66), 3.0)
    for s in (-1, 1): box(f"strip{s}", (s * (CAB_W - 0.7), 0, 1.66), (0.03, 15, 0.03), strip)
    for k in range(-4, 6): light("POINT", (0, k * 1.6, 1.95), 22, (1.0, 0.84, 0.64), 0.4)
    # rows of seats, both sides of the aisle
    rows = {}
    for s in (-1, 1):
        for k in range(-6, 8):
            y = k * 0.82
            if (s, k) == (1, -1): continue          # no row in front of hers, so the camera sees the three of them whole
            o = seat_row(f"row{s}{k}", belts=(0, 1, 2) if (s, k) == (1, 0) else ())
            o.location = (s * 0.92, y, 0); rows[(s, k)] = o
    return rows

# ================================================================== J: the jungle creek, one set from the wreck to the hut
CREEK_Y = -3.4
def jungle():
    random.seed(33)
    world((0.3, 0.4, 0.32), 1.6, sky=((0.22, 0.32, 0.2), (0.4, 0.55, 0.58)))
    light("SUN", (0, 0, 10), 3.2, (1.0, 0.9, 0.72), 2.0, rot=(R(42), 0, R(-35)))
    mud = tex_mat("leaflitter", "voronoi", (0.12, 0.09, 0.05), (0.24, 0.18, 0.09), scale=6, rough=0.95, bump=0.5, grime=0.4)
    bpy.ops.mesh.primitive_plane_add(size=140, location=(0, 0, 0)); g = bpy.context.active_object; g.name = "ground"; g.data.materials.append(mud)
    md = g.modifiers.new("sub", "SUBSURF"); md.subdivision_type = "SIMPLE"; md.levels = md.render_levels = 6
    tx = bpy.data.textures.new("bumps", "CLOUDS"); tx.noise_scale = 2.0; d = g.modifiers.new("disp", "DISPLACE"); d.texture = tx; d.strength = 0.12
    # the creek: brown water with slow moving ripples along +x (downstream)
    w = new_mat("creek")[0]; n, l = w.node_tree.nodes, w.node_tree.links; b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = (0.13, 0.1, 0.05, 1); b.inputs["Roughness"].default_value = 0.06
    wv = n.new("ShaderNodeTexNoise"); wv.inputs["Scale"].default_value = 3.0; bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.15
    l.new(wv.outputs["Fac"], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    tcn = n.new("ShaderNodeTexCoord"); mpn = n.new("ShaderNodeMapping"); l.new(tcn.outputs["Object"], mpn.inputs[0]); l.new(mpn.outputs[0], wv.inputs[0])
    mpn.inputs["Location"].default_value = (0, 0, 0); mpn.inputs["Location"].keyframe_insert("default_value", frame=1)
    mpn.inputs["Location"].default_value = (-30, 0, 0); mpn.inputs["Location"].keyframe_insert("default_value", frame=4000)
    for fc in w.node_tree.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
    box("creek", (0, CREEK_Y, 0.06), (140, 2.6, 0.02), w)
    box("bed", (0, CREEK_Y, 0.03), (140, 3.2, 0.02), M_("bankmud", (0.09, 0.07, 0.04), 0.4))
    rock = tex_mat("rock", "noise", (0.2, 0.19, 0.16), (0.34, 0.32, 0.27), scale=8, rough=0.8, bump=0.3)
    for k in range(40):
        x = random.uniform(-22, 26); s = random.choice((-1, 1)); y = CREEK_Y + s * random.uniform(1.25, 1.8)
        o = sphere(f"rock{k}", (x, y, 0.04), random.uniform(0.12, 0.35), rock, sub=1); o.scale = (1.3, 1, 0.55)
    # trees: tall trunks and high crowns, the river's own clearing left open
    bark = tex_mat("bark", "wave", (0.18, 0.14, 0.1), (0.3, 0.25, 0.18), scale=12, rough=0.9, bump=0.5)
    greens = [leafy(f"leaf{k}", c1, c2, 2.5) for k, (c1, c2) in enumerate((((0.05, 0.14, 0.03), (0.18, 0.36, 0.07)), ((0.07, 0.17, 0.05), (0.22, 0.4, 0.1)), ((0.04, 0.12, 0.05), (0.14, 0.3, 0.12))))]
    keep = [(-6.0, 0.6, 2.4), (6.0, -0.4, 2.6)]   # wreck and hut stay in the open
    for k in range(170):
        x = random.uniform(-40, 45); y = random.choice((random.uniform(2.8, 30), random.uniform(-34, -7.5)))
        if any(math.hypot(x - a, y - b_) < r for a, b_, r in keep): continue
        if -6 < x < 20 and -32 < y < -6: continue      # the camera rises here at the end
        h = random.uniform(8, 15); r = random.uniform(0.22, 0.5)
        cyl(f"trunk{k}", (x, y, h / 2), r, h, bark, v=10)
        crown(f"crown{k}", (x, y, h + random.uniform(0, 1.5)), random.uniform(3.2, 5.5), greens[k % 3], sub=2, squash=0.6)
    # a wall of far trees all round, so no bare sky shows between the trunks
    for k in range(150):
        a = 2 * math.pi * k / 150 + random.uniform(-0.02, 0.02); d = random.uniform(34, 46)
        x, y = 3 + math.cos(a) * d, CREEK_Y + math.sin(a) * d * 0.9
        if abs(y - CREEK_Y) < 3: y += 4 if y > CREEK_Y else -4
        crown(f"far{k}", (x, y, random.uniform(3.5, 9)), random.uniform(4.5, 7.5), greens[k % 3], sub=1, squash=1.0)
    # undergrowth: bushes and big leaves near the ground (none on the paths she walks)
    paths = lambda x, y: (y < 1.2 and -8 < x < 18) or math.hypot(x + 6, y - 0.6) < 2.8
    for k in range(260):
        x = random.uniform(-26, 30); y = random.uniform(0.6, 12) if k % 3 else random.uniform(-14, -8.5)
        if paths(x, y) or (-6 < x < 20 and -32 < y < -6): continue
        crown(f"bush{k}", (x, y, random.uniform(0.2, 0.6)), random.uniform(0.45, 1.2), greens[(k + 1) % 3], sub=2, squash=0.7)
    for k in range(14):   # a few vines hanging from the crowns
        x = random.uniform(-16, 18); y = random.uniform(3, 9); h = random.uniform(4, 7)
        cyl(f"vine{k}", (x, y, 9 - h / 2), 0.03, h, M_("vine", (0.12, 0.16, 0.06), 0.8), v=6)
    return dict()

def wreck(at=(-6.0, 0.6), yaw=200):
    """where she lands: her seat row, a piece of the plane's skin, scattered suitcases"""
    row = seat_row("wreckrow", belts=(0,), broken=True); row.location = (*at, 0.0); row.rotation_euler = (R(2), R(3), R(yaw))
    alu = M_("planeskin", (0.72, 0.73, 0.75), 0.35, 0.8)
    p = box("skin", (0, 0, 0), (2.4, 0.05, 1.3), alu, bevel=0.02); p.location = (at[0] - 2.3, at[1] + 1.8, 0.4); p.rotation_euler = (R(70), R(12), R(25))
    stripe = box("skinstripe", (0, 0, 0), (2.4, 0.06, 0.18), M_("livery", (0.55, 0.12, 0.08), 0.4)); stripe.location = p.location + Vector((0, 0, 0.12)); stripe.rotation_euler = p.rotation_euler
    for k, (dx, dy, c) in enumerate(((-1.8, -0.6, (0.42, 0.22, 0.1)), (1.6, 1.2, (0.15, 0.2, 0.32)), (-3.2, 0.9, (0.5, 0.42, 0.3)), (2.2, -0.2, (0.3, 0.1, 0.1)))):
        o = box(f"case{k}", (0, 0, 0), (0.55, 0.2, 0.4), M_(f"case{k}m", c, 0.55), bevel=0.02); o.location = (at[0] + dx, at[1] + dy, 0.12); o.rotation_euler = (R(80), R(random.uniform(-10, 10)), R(random.uniform(0, 180)))
    return row

def hut(at=(6.0, -0.4)):
    """an empty shelter on the bank: four poles, a thatched roof, a log bench, a fuel can; a dugout canoe on the bank"""
    pole = tex_mat("pole", "wave", (0.3, 0.22, 0.14), (0.42, 0.32, 0.2), scale=10, rough=0.85, bump=0.3)
    x, y = at
    for dx in (-1.3, 1.3):
        for dy in (-0.9, 0.9): cyl(f"pole{dx}{dy}", (x + dx, y + dy, 1.2), 0.07, 2.4, pole, v=8)
    thatch = tex_mat("thatch", "wave", (0.42, 0.33, 0.16), (0.6, 0.5, 0.26), scale=30, rough=0.95, bump=0.8, uv=None)
    for s in (-1, 1):
        r = box(f"roof{s}", (0, 0, 0), (3.2, 1.35, 0.12), thatch); r.location = (x, y + s * 0.55, 2.55); r.rotation_euler = (R(-s * 26), 0, 0)
    box("ridge", (x, y, 2.85), (3.3, 0.14, 0.1), pole)
    log = cyl("bench", (x, y - 0.55, 0.2), 0.19, 1.9, pole, rot=(0, R(90), 0), v=12)
    box("fuelcan", (x + 1.0, y + 0.6, 0.22), (0.28, 0.18, 0.42), M_("canred", (0.55, 0.08, 0.05), 0.4, 0.3), bevel=0.02)
    canoe = sphere("canoe", (0, 0, 0), 1, M_("canoewood", (0.3, 0.2, 0.12), 0.7), sub=3); canoe.scale = (2.4, 0.38, 0.22); canoe.location = (x + 2.6, CREEK_Y + 0.9, 0.12); canoe.rotation_euler = (0, 0, R(-8))
    return dict(seat=(x, y - 0.72))
