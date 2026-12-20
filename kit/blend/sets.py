"""Shared sets: rooms (embassy, office, hotel, safe house, bookshop), streets and beaches.
Floor at z=0. Rooms: back wall at y=BACK, side walls at x=+-HALF, the camera looks toward +y. Each builder returns a dict of handy points."""
import bpy, math, random
from mathutils import Vector
from lib import *
from props import stripes, plank
R = math.radians

def M_(name, col, rough=0.5, metal=0.0): return pbr(name, col, rough, metal)

def map_mat(name, sea=(0.42, 0.52, 0.55), land=(0.8, 0.72, 0.52), scale=2.6, glow=0.12):
    m, n, l = new_mat(name); b = n["Principled BSDF"]; tc = n.new("ShaderNodeTexCoord")
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = scale; nz.inputs["Detail"].default_value = 8; nz.inputs["Roughness"].default_value = 0.62
    l.new(tc.outputs["Object"], nz.inputs[0]); cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.interpolation = "CONSTANT"
    cr.color_ramp.elements[0].color = (*sea, 1); cr.color_ramp.elements[1].position = 0.52; cr.color_ramp.elements[1].color = (*land, 1)
    l.new(nz.outputs["Fac"], cr.inputs[0]); l.new(cr.outputs[0], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = 0.85
    b.inputs["Emission Color"].default_value = (*land, 1); b.inputs["Emission Strength"].default_value = glow
    return m

def books(x0, x1, y, z, depth=0.22, h=(0.2, 0.3), seed=0, axis='x', lean=True):
    """a row of book spines along x (axis='x', spines face -y) or along y (spines face +x/-x)"""
    rnd = random.Random(seed); pos = x0
    cols = [(0.35, 0.06, 0.05), (0.08, 0.14, 0.3), (0.12, 0.22, 0.1), (0.45, 0.3, 0.12), (0.3, 0.26, 0.2), (0.5, 0.42, 0.3), (0.18, 0.08, 0.16), (0.55, 0.5, 0.42)]
    mats = [pbr(f"book{seed}_{i}", c, 0.7) for i, c in enumerate(cols)]
    k = 0
    while pos < x1 - 0.03:
        w = rnd.uniform(0.025, 0.06); hh = rnd.uniform(*h); m = mats[rnd.randrange(len(mats))]
        if axis == 'x': box(f"bk{seed}_{k}", (pos + w / 2, y, z + hh / 2), (w, depth, hh), m)
        else: box(f"bk{seed}_{k}", (y, pos + w / 2, z + hh / 2), (depth, w, hh), m)
        pos += w + 0.003; k += 1
        if rnd.random() < 0.06: pos += rnd.uniform(0.05, 0.12)

def shelf(name, x, y, w, h, m, rows=5, seed=0, depth=0.32, face=-1, axis='x'):
    """bookcase against a wall: axis x = along the back wall (books face -y); axis y = along a side wall"""
    if axis == 'x':
        box(name + "bk", (x, y + depth / 2, h / 2), (w, 0.03, h), m)
        for s in (-1, 1): box(name + f"sd{s}", (x + s * w / 2, y, h / 2), (0.04, depth, h), m)
        for r in range(rows + 1):
            z = 0.08 + r * (h - 0.1) / rows; box(name + f"sh{r}", (x, y, z), (w, depth, 0.03), m)
            if r < rows: books(x - w / 2 + 0.03, x + w / 2 - 0.03, y - 0.02, z + 0.015, depth * 0.75, seed=seed * 10 + r)
    else:
        box(name + "bk", (x - face * depth / 2, y, h / 2), (0.03, w, h), m)
        for s in (-1, 1): box(name + f"sd{s}", (x, y + s * w / 2, h / 2), (depth, 0.04, h), m)
        for r in range(rows + 1):
            z = 0.08 + r * (h - 0.1) / rows; box(name + f"sh{r}", (x, y, z), (depth, w, 0.03), m)
            if r < rows: books(y - w / 2 + 0.03, y + w / 2 - 0.03, x, z + 0.015, depth * 0.75, seed=seed * 10 + r, axis='y')

def desk(name, x, y, w=1.5, d=0.75, m=None, top=None, rot=0):
    top = top or m
    box(name + "top", (x, y, 0.76), (w, d, 0.05), top)
    for s in (-1, 1):
        box(name + f"ped{s}", (x + s * (w / 2 - 0.22), y, 0.38), (0.4, d - 0.06, 0.74), m)
        for k in range(3): box(name + f"dr{s}{k}", (x + s * (w / 2 - 0.22), y - d / 2 + 0.025, 0.15 + k * 0.22), (0.34, 0.02, 0.18), m)
    return Vector((x, y, 0.785))

def chair(name, x, y, m, rot=0, h=0.46):
    o = []
    o.append(box(name + "seat", (x, y, h), (0.44, 0.42, 0.05), m))
    o.append(box(name + "back", (x - 0.2 * math.sin(rot), y + 0.2 * math.cos(rot), h + 0.4), (0.44 if abs(math.sin(rot)) < 0.5 else 0.05, 0.05 if abs(math.sin(rot)) < 0.5 else 0.44, 0.75), m))
    for dx in (-0.19, 0.19):
        for dy in (-0.18, 0.18): o.append(box(name + f"l{dx}{dy}", (x + dx, y + dy, h / 2), (0.04, 0.04, h), m))
    return o

def lamp(name, p, shade=(0.1, 0.3, 0.15), energy=40, col=(1, 0.8, 0.55)):
    """green banker's lamp on a desk at point p"""
    brass = pbr("lampbrass", (0.9, 0.7, 0.35), 0.25, 1.0)
    cyl(name + "base", p + Vector((0, 0, 0.015)), 0.08, 0.03, brass); cyl(name + "stem", p + Vector((0, 0, 0.18)), 0.012, 0.33, brass, v=8)
    sh = cyl(name + "shade", p + Vector((0, -0.05, 0.36)), 0.1, 0.12, emit(name + "shadem", shade, 1.2), rot=(0, R(90), 0), v=20)
    return light("POINT", p + Vector((0, -0.08, 0.3)), energy, col, 0.06)

def typewriter(name, p, rot=0):
    blk = pbr("twblack", (0.03, 0.03, 0.03), 0.25, 0.2); keys = pbr("twkeys", (0.85, 0.82, 0.75), 0.4)
    box(name + "b", p + Vector((0, 0, 0.06)), (0.34, 0.3, 0.12), blk, rot=(0, 0, rot))
    cyl(name + "roll", p + Vector((0, 0.1, 0.16)), 0.03, 0.42, blk, rot=(0, R(90), rot), v=12)
    box(name + "pap", p + Vector((0, 0.12, 0.24)), (0.22, 0.01, 0.16), pbr("twpaper", (0.9, 0.88, 0.82), 0.8), rot=(R(-10), 0, rot))
    for i in range(4):
        for j in range(9): box(name + f"k{i}{j}", p + Vector((-0.12 + j * 0.03 + i * 0.008, -0.1 + i * 0.035, 0.12 + i * 0.012)), (0.018, 0.018, 0.012), keys)

def radio_set(name, p, glow_seq=None):
    """a wartime suitcase radio: brown case, dials, a glowing valve window, a morse key"""
    case = pbr("radiocase", (0.22, 0.14, 0.08), 0.5); panel = pbr("radiopanel", (0.08, 0.08, 0.07), 0.35, 0.3); knob = pbr("radioknob", (0.02, 0.02, 0.02), 0.3)
    box(name + "case", p + Vector((0, 0.05, 0.03)), (0.62, 0.42, 0.06), case)
    box(name + "lid", p + Vector((0, 0.27, 0.25)), (0.62, 0.04, 0.44), case)
    box(name + "panel", p + Vector((0, 0.05, 0.12)), (0.56, 0.36, 0.14), panel)
    for k in range(4): cyl(name + f"kn{k}", p + Vector((-0.2 + k * 0.13, -0.08, 0.2)), 0.025, 0.03, knob, v=12)
    g = box(name + "dial", p + Vector((0.0, 0.08, 0.195)), (0.24, 0.08, 0.01), emit(name + "dialm", (1, 0.6, 0.25), 3))
    box(name + "key", p + Vector((0.42, -0.1, 0.03)), (0.14, 0.06, 0.03), panel)
    box(name + "keyarm", p + Vector((0.42, -0.1, 0.055)), (0.1, 0.015, 0.01), pbr("brassk", (0.9, 0.7, 0.35), 0.25, 1.0))
    L = light("POINT", p + Vector((0, -0.05, 0.3)), 6, (1, 0.6, 0.3), 0.05)
    return L

def phone(name, p):
    blk = pbr("phoneblk", (0.02, 0.02, 0.02), 0.2)
    box(name + "b", p + Vector((0, 0, 0.04)), (0.16, 0.2, 0.08), blk); cyl(name + "d", p + Vector((0, -0.02, 0.085)), 0.05, 0.01, pbr("dial", (0.8, 0.78, 0.72), 0.4), v=16)
    box(name + "h", p + Vector((0, 0.02, 0.12)), (0.24, 0.045, 0.04), blk)

def papers(name, p, n=6, spread=0.35, seed=0, m=None):
    rnd = random.Random(seed); m = m or pbr("paper", (0.86, 0.83, 0.74), 0.85)
    for k in range(n): box(f"{name}{k}", p + Vector((rnd.uniform(-spread, spread), rnd.uniform(-spread * 0.6, spread * 0.6), 0.002 + k * 0.002)), (0.21, 0.29, 0.002), m, rot=(0, 0, rnd.uniform(-0.5, 0.5)))

def frame_pic(name, p, w, h, m_pic, rot_z=0, m_frame=None):
    m_frame = m_frame or pbr("gilt", (0.75, 0.55, 0.25), 0.3, 1.0)
    box(name + "f", p, (w + 0.08, 0.04, h + 0.08), m_frame, rot=(0, 0, rot_z))
    box(name + "p", p + Vector((-0.025 * math.sin(rot_z), -0.025 * math.cos(rot_z), 0)), (w, 0.01, h), m_pic, rot=(0, 0, rot_z))

def cabinet(name, x, y, m, h=1.3, rot=0, drawers=4):
    box(name, (x, y, h / 2), (0.5, 0.6, h), m, rot=(0, 0, rot))
    hm = pbr("cabhandle", (0.75, 0.72, 0.65), 0.3, 1.0)
    for k in range(drawers):
        z = 0.2 + k * (h - 0.25) / drawers
        if abs(rot) < 0.1: box(name + f"h{k}", (x, y - 0.31, z + 0.12), (0.12, 0.02, 0.025), hm)
        else: box(name + f"h{k}", (x + 0.31 * (1 if rot > 0 else -1), y, z + 0.12), (0.02, 0.12, 0.025), hm)

def window(name, x0, yc, zc, w, h, wall_x=None, back_y=None, view=None, m_frame=None, glass_es=1.6, curtains=None):
    """window in a side wall (wall_x) or back wall (back_y); 'view' = (sky_bottom, sky_top) colours of the emissive backdrop"""
    m_frame = m_frame or pbr("winframe", (0.85, 0.82, 0.75), 0.4)
    sky = view or ((0.75, 0.82, 0.9), (0.45, 0.6, 0.85))
    m, n, l = new_mat(name + "sky"); n.remove(n["Principled BSDF"]); em = n.new("ShaderNodeEmission"); tc = n.new("ShaderNodeTexCoord")
    sep = n.new("ShaderNodeSeparateXYZ"); l.new(tc.outputs["Generated"], sep.inputs[0]); cr = n.new("ShaderNodeValToRGB")
    cr.color_ramp.elements[0].color = (*sky[0], 1); cr.color_ramp.elements[1].color = (*sky[1], 1); l.new(sep.outputs[2], cr.inputs[0]); l.new(cr.outputs[0], em.inputs[0])
    em.inputs[1].default_value = glass_es; l.new(em.outputs[0], n["Material Output"].inputs[0])
    if wall_x is not None:
        s = 1 if wall_x > 0 else -1
        box(name + "bd", (wall_x + s * 2.5, yc, zc), (0.05, w * 4, h * 4), m)
        for dz in (-h / 2, 0, h / 2): box(name + f"tz{dz}", (wall_x, yc, zc + dz), (0.12, w, 0.05), m_frame)
        for dy in (-w / 2, 0, w / 2): box(name + f"ty{dy}", (wall_x, yc + dy, zc), (0.12, 0.05, h), m_frame)
        box(name + "sill", (wall_x - s * 0.08, yc, zc - h / 2 - 0.03), (0.22, w + 0.2, 0.05), m_frame)
        if curtains:
            for dy in (-1, 1): box(name + f"cur{dy}", (wall_x - s * 0.12, yc + dy * (w / 2 + 0.12), zc + 0.1), (0.05, 0.36, h + 0.5), curtains)
        return Vector((wall_x + s * 2.4, yc, zc))
    else:
        box(name + "bd", (x0, back_y + 2.5, zc), (w * 4, 0.05, h * 4), m)
        for dz in (-h / 2, 0, h / 2): box(name + f"tz{dz}", (x0, back_y, zc + dz), (w, 0.12, 0.05), m_frame)
        for dx in (-w / 2, 0, w / 2): box(name + f"tx{dx}", (x0 + dx, back_y, zc), (0.05, 0.12, h), m_frame)
        box(name + "sill", (x0, back_y - 0.08, zc - h / 2 - 0.03), (w + 0.2, 0.22, 0.05), m_frame)
        if curtains:
            for dx in (-1, 1): box(name + f"cur{dx}", (x0 + dx * (w / 2 + 0.12), back_y - 0.12, zc + 0.1), (0.36, 0.05, h + 0.5), curtains)
        return Vector((x0, back_y + 2.4, zc))

def walls(HALF, BACK, FRONT, H, m_wall, m_floor, m_wain=None, m_ceil=None, holes_left=(), holes_back=(), wain_h=1.0, right=True, holes_right=()):
    """floor, ceiling, back wall and side walls; holes = [(c, w, z0, z1)] openings left in the wall for windows/doors"""
    box("floor", (0, (BACK + FRONT) / 2, -0.05), (2 * HALF + 0.4, BACK - FRONT, 0.1), m_floor)
    box("ceiling", (0, (BACK + FRONT) / 2, H + 0.05), (2 * HALF + 0.4, BACK - FRONT, 0.1), m_ceil or m_wall)
    def wall(axis, pos, lo, hi, holes, nm):
        edges = [lo]
        for c, w, z0, z1 in sorted(holes): edges += [c - w / 2, c + w / 2]
        edges.append(hi)
        for i in range(0, len(edges), 2):
            a, b = edges[i], edges[i + 1]
            if b - a > 0.01: _wb(axis, pos, (a + b) / 2, b - a, 0, H, nm + f"s{i}")
        for c, w, z0, z1 in holes:
            if z0 > 0.01: _wb(axis, pos, c, w, 0, z0, nm + f"lo{c}")
            if z1 < H - 0.01: _wb(axis, pos, c, w, z1, H, nm + f"hi{c}")
    def _wb(axis, pos, c, w, z0, z1, nm):
        if axis == 'y': box(nm, (c, pos, (z0 + z1) / 2), (w, 0.2, z1 - z0), m_wall)
        else: box(nm, (pos, c, (z0 + z1) / 2), (0.2, w, z1 - z0), m_wall)
    wall('y', BACK + 0.1, -HALF - 0.2, HALF + 0.2, holes_back, "wb")
    wall('x', -HALF - 0.1, FRONT, BACK, holes_left, "wl")
    if right: wall('x', HALF + 0.1, FRONT, BACK, holes_right, "wr")
    if m_wain:
        box("wainB", (0, BACK - 0.02, wain_h / 2), (2 * HALF, 0.04, wain_h), m_wain)
        box("wainL", (-HALF + 0.02, (BACK + FRONT) / 2, wain_h / 2), (0.04, BACK - FRONT, wain_h), m_wain)
        if right: box("wainR", (HALF - 0.02, (BACK + FRONT) / 2, wain_h / 2), (0.04, BACK - FRONT, wain_h), m_wain)
        box("wainrail", (0, BACK - 0.05, wain_h + 0.02), (2 * HALF, 0.06, 0.05), m_wain)
    box("skirtB", (0, BACK - 0.03, 0.06), (2 * HALF, 0.05, 0.12), m_wain or m_floor)

def ceiling_lamp(name, p, energy=80, col=(1, 0.8, 0.55), drop=0.6):
    cyl(name + "cord", p + Vector((0, 0, drop / 2)), 0.006, drop, pbr("cord", (0.02, 0.02, 0.02), 0.5), v=6)
    sh = cyl(name + "shade", p + Vector((0, 0, 0.05)), 0.22, 0.12, pbr("shadeglass", (0.85, 0.8, 0.65), 0.3), v=24)
    sphere(name + "bulb", p, 0.06, emit(name + "bulbm", col, 8)).visible_shadow = False
    return light("POINT", p - Vector((0, 0, 0.05)), energy, col, 0.12)

def union_flag(name, p, w=0.9, h=0.55, rot_z=0):
    """a simple Union flag on a short wall staff (blue field, white and red crosses)"""
    blue, white, red = M_("ufblue", (0.03, 0.06, 0.25), 0.8), M_("ufwhite", (0.8, 0.8, 0.78), 0.8), M_("ufred", (0.55, 0.04, 0.05), 0.8)
    box(name + "f", p, (w, 0.01, h), blue)
    for a in (math.atan2(h, w), -math.atan2(h, w)):
        box(name + f"d{a:.2f}", p + Vector((0, -0.006, 0)), (math.hypot(w, h) * 0.98, 0.006, 0.07), white, rot=(0, a, 0))
        box(name + f"dr{a:.2f}", p + Vector((0, -0.009, 0)), (math.hypot(w, h) * 0.98, 0.006, 0.025), red, rot=(0, a, 0))
    box(name + "hw", p + Vector((0, -0.012, 0)), (w, 0.006, h * 0.3), white); box(name + "vw", p + Vector((0, -0.012, 0)), (h * 0.3 * 0.75, 0.006, h), white)
    box(name + "hr", p + Vector((0, -0.016, 0)), (w, 0.006, h * 0.17), red); box(name + "vr", p + Vector((0, -0.016, 0)), (h * 0.17 * 0.75, 0.006, h), red)

def pins_and_strings(name, origin, w, h, n=10, seed=0, col=(0.85, 0.08, 0.06), facing='y'):
    rnd = random.Random(seed); pm = emit(name + "pinm", col, 1.5); sm = pbr(name + "str", col, 0.6)
    pts = [origin + Vector((rnd.uniform(-w / 2, w / 2), -0.02, rnd.uniform(-h / 2, h / 2))) for _ in range(n)]
    for k, q in enumerate(pts): sphere(f"{name}pin{k}", q, 0.015, pm, sub=1)
    for k in range(n - 1):
        a, b = pts[k], pts[k + 1]; mid = (a + b) / 2; L = (b - a).length; ang = math.atan2(b.z - a.z, b.x - a.x)
        box(f"{name}s{k}", mid + Vector((0, -0.005, 0)), (L, 0.003, 0.004), sm, rot=(0, -ang, 0))
    return pts

def office(kind, night=False):
    """the interiors. kind: embassy, berlin, mi5, hotel, safehouse, shop. Returns points of interest."""
    random.seed(hash(kind) % 1000)
    HALF, BACK, FRONT, H = 3.6, 3.0, -6.0, 3.4
    P = {}
    if kind == 'embassy':      # British embassy, Madrid 1941: cream walls, dark panels, a clerk's desk with a brass rail in front
        wallm = stripes("embwall", (0.62, 0.56, 0.44), (0.55, 0.49, 0.38), damask=True); wain = tex_mat("embwain", "wave", (0.16, 0.08, 0.04), (0.25, 0.13, 0.06), scale=4, rough=0.35, bump=0.04)
        floor = plank("embfloor", (0.22, 0.13, 0.07), (0.3, 0.18, 0.09)); walls(HALF, BACK, FRONT, H, wallm, floor, wain, holes_left=[(0.0, 1.4, 0.9, 2.9)], wain_h=1.1)
        window("embwin", 0, 0.0, 1.9, 1.4, 2.0, wall_x=-HALF - 0.1, view=((1.0, 0.9, 0.7), (0.5, 0.7, 0.95)), glass_es=2.5, curtains=M_("embcur", (0.35, 0.05, 0.06), 0.9))
        sun = light("AREA", (-HALF + 0.4, 0.0, 1.9), 220, (1, 0.88, 0.7), 1.6, rot=(0, R(-90), 0))
        godray((-HALF + 1.4, 0.2, 1.5), (R(-15), R(-60), R(5)), 3.0, 0.7, col=(1, 0.88, 0.68), es=0.1)
        D = desk("desk", 0.3, 1.6, 1.8, 0.85, wain, top=M_("leathertop", (0.06, 0.2, 0.1), 0.6)); P['desk'] = D
        lamp("dlamp", D + Vector((0.65, 0.1, 0))); papers("dpap", D + Vector((-0.2, 0.05, 0)), 5)
        cyl("inkwell", D + Vector((0.3, 0.2, 0.03)), 0.04, 0.06, M_("inkglass", (0.05, 0.05, 0.1), 0.1), v=12)
        box("stamp", D + Vector((-0.55, 0.15, 0.04)), (0.06, 0.06, 0.08), M_("stampwood", (0.3, 0.15, 0.06), 0.4))
        chair("dchair", 0.3, 2.3, M_("chairleather", (0.25, 0.07, 0.05), 0.5))
        frame_pic("king", Vector((0.3, BACK - 0.03, 2.35)), 0.6, 0.8, map_mat("kingpic", (0.12, 0.1, 0.09), (0.3, 0.22, 0.16), 5, 0.02))
        union_flag("ukflag", Vector((-1.6, BACK - 0.05, 2.25)), 0.95, 0.6)
        cabinet("cab1", 2.6, BACK - 0.4, wain, 1.4); cabinet("cab2", 3.15, BACK - 0.4, wain, 1.4)
        clock = cyl("clock", (2.0, BACK - 0.05, 2.5), 0.2, 0.05, M_("clockface", (0.9, 0.88, 0.8), 0.3), rot=(R(90), 0, 0), v=32)
        for x in (-3.0, -0.8, 1.6): box(f"bench{x}", (x, -2.6, 0.45), (1.4, 0.4, 0.06), wain)
        ceiling_lamp("cl1", Vector((0.3, 0.6, 2.7)), 30)
        box("door", (2.4, -3.2, 1.1), (0.05, 1.0, 2.2), wain) if False else None
        door = box("doorleaf", (HALF - 0.12, -2.4, 1.1), (0.06, 1.0, 2.2), wain); box("doorframe", (HALF - 0.14, -2.4, 2.25), (0.08, 1.2, 0.1), wain)
        world((0.5, 0.45, 0.4), 0.25)
        P.update(clerk=(0.3, 2.25), front=(0.3, 0.75), door=(HALF - 0.6, -2.4))
    elif kind in ('berlin',):  # Abwehr office, Berlin: grey-green walls, a big wall map of Europe with pins, map table, steel cabinets
        wallm = tex_mat("bwall", "noise", (0.3, 0.33, 0.29), (0.36, 0.39, 0.34), scale=3, rough=0.9, bump=0.05, grime=0.5)
        floor = plank("bfloor", (0.12, 0.08, 0.05), (0.18, 0.12, 0.07)); wain = tex_mat("bwain", "wave", (0.1, 0.07, 0.05), (0.16, 0.11, 0.07), scale=4, rough=0.4, bump=0.03)
        walls(HALF, BACK, FRONT, H, wallm, floor, wain, holes_left=[(-0.5, 1.2, 0.9, 2.9)], wain_h=0.9)
        window("bwin", 0, -0.5, 1.9, 1.2, 2.0, wall_x=-HALF - 0.1, view=((0.55, 0.58, 0.62), (0.35, 0.4, 0.5)), glass_es=1.4, curtains=M_("bcur", (0.15, 0.15, 0.13), 0.9))
        light("AREA", (-HALF + 0.4, -0.5, 1.9), 120, (0.85, 0.9, 1.0), 1.5, rot=(0, R(-90), 0))
        mp = map_mat("euromap", (0.35, 0.45, 0.5), (0.78, 0.72, 0.55), 2.2, 0.08)
        box("wallmapbg", (0.2, BACK - 0.03, 2.0), (3.2, 0.02, 1.9), M_("mapedge", (0.12, 0.1, 0.08), 0.6))
        box("wallmap", (0.2, BACK - 0.045, 2.0), (3.0, 0.01, 1.75), mp); P['map'] = Vector((0.2, BACK - 0.06, 2.0))
        pins_and_strings("wpins", Vector((0.2, BACK - 0.05, 2.0)), 2.6, 1.4, 12, seed=3)
        T = desk("mtable", 0.4, 0.6, 2.2, 1.3, wain, top=mp); P['table'] = T
        for k in range(10): cyl(f"marker{k}", T + Vector((random.uniform(-0.9, 0.9), random.uniform(-0.5, 0.5), 0.03)), 0.03, 0.06, M_(f"mk{k % 2}", ((0.15, 0.15, 0.4), (0.5, 0.08, 0.05))[k % 2], 0.4), v=10)
        lamp("blamp", T + Vector((0.95, 0.45, 0)), shade=(0.25, 0.2, 0.12), energy=30)
        for x in (2.3, 2.85, 3.3): cabinet(f"scab{x}", x, BACK - 0.4, M_("steel", (0.28, 0.3, 0.27), 0.4, 0.4), 1.4)
        phone("bphone", T + Vector((-0.9, 0.4, 0)))
        ceiling_lamp("bcl", Vector((0.4, 0.6, 2.6)), 70, (1, 0.85, 0.65))
        box("bdoor", (HALF - 0.12, -2.4, 1.1), (0.06, 1.0, 2.2), wain)
        world((0.35, 0.37, 0.4), 0.25)
        P.update(officer=(-0.6, 1.55), front=(0.4, -0.3))
    elif kind == 'mi5':        # MI5, London: brown panelling, bookcases, a map of Britain, a cluttered desk under a lamp
        wain = tex_mat("mwain", "wave", (0.18, 0.1, 0.05), (0.27, 0.16, 0.08), scale=4, rough=0.35, bump=0.04)
        wallm = tex_mat("mwall", "noise", (0.42, 0.36, 0.27), (0.5, 0.43, 0.33), scale=3, rough=0.9, bump=0.05, grime=0.45)
        floor = plank("mfloor", (0.16, 0.1, 0.06), (0.24, 0.15, 0.08)); walls(HALF, BACK, FRONT, H, wallm, floor, wain, holes_left=[(-1.0, 1.2, 0.9, 2.8)], wain_h=1.0,
                                                                              holes_right=[(-1.6, 1.0, 0.0, 2.2)])
        # a door in the right wall, a lit corridor behind it
        hinge = bpy.data.objects.new("doorhinge", None); bpy.context.scene.collection.objects.link(hinge); hinge.location = (HALF + 0.05, -2.1, 0)
        leaf = [box("dleaf", (0, 0.5, 1.1), (0.05, 0.98, 2.18), wain), box("dglass", (-0.03, 0.5, 1.6), (0.01, 0.6, 0.7), M_("frosted", (0.75, 0.75, 0.68), 0.35)),
                cyl("dknob", (-0.06, 0.88, 1.0), 0.03, 0.06, pbr("knob", (0.9, 0.7, 0.35), 0.25, 1.0), rot=(0, R(90), 0), v=12)]
        for o in leaf: o.parent = hinge
        box("dframe", (HALF + 0.02, -1.6, 2.25), (0.12, 1.2, 0.1), wain)
        cor = tex_mat("corwall", "noise", (0.55, 0.5, 0.42), (0.62, 0.57, 0.48), scale=3, rough=0.9, bump=0.05)
        box("corfloor", (HALF + 1.2, -1.6, -0.05), (2.2, 4, 0.1), floor); box("corback", (HALF + 2.3, -1.6, 1.7), (0.1, 4, 3.4), cor)
        box("corL", (HALF + 1.2, -3.3, 1.7), (2.2, 0.1, 3.4), cor); box("corR", (HALF + 1.2, 0.1, 1.7), (2.2, 0.1, 3.4), cor); box("corceil", (HALF + 1.2, -1.6, 3.0), (2.2, 4, 0.1), cor)
        light("POINT", (HALF + 1.4, -1.6, 2.6), 60, (1, 0.8, 0.55), 0.2)
        P['door_hinge'] = hinge; P['door'] = (HALF + 0.9, -1.6)
        rain = night
        window("mwin", 0, -1.0, 1.85, 1.2, 1.9, wall_x=-HALF - 0.1, view=((0.2, 0.22, 0.3), (0.08, 0.09, 0.15)) if night else ((0.75, 0.78, 0.8), (0.55, 0.6, 0.68)), glass_es=1.4, curtains=M_("mcur", (0.25, 0.2, 0.12), 0.9))
        light("AREA", (-HALF + 0.4, -1.0, 1.9), 30 if night else 140, (0.8, 0.85, 1.0), 1.4, rot=(0, R(-90), 0))
        shelf("shA", -2.4, BACK - 0.2, 1.6, 2.4, wain, rows=6, seed=11)
        shelf("shB", 2.3, BACK - 0.2, 1.6, 2.4, wain, rows=6, seed=12)
        box("ukmapbg", (0.0, BACK - 0.03, 1.95), (1.5, 0.02, 1.9), M_("ukmapframe", (0.1, 0.07, 0.04), 0.5))
        box("ukmap", (0.0, BACK - 0.045, 1.95), (1.35, 0.01, 1.75), map_mat("ukmapm", (0.4, 0.5, 0.55), (0.75, 0.7, 0.5), 3.4, 0.08)); P['map'] = Vector((0, BACK - 0.06, 1.95))
        pins_and_strings("ukpins", Vector((0.0, BACK - 0.05, 1.95)), 1.1, 1.4, 9, seed=5)
        D = desk("mdesk", 0.2, 1.2, 1.9, 0.9, wain, top=M_("mleather", (0.2, 0.07, 0.04), 0.6)); P['desk'] = D
        lamp("mlamp", D + Vector((0.7, 0.15, 0)), energy=45 if night else 25); papers("mpap", D + Vector((-0.1, 0.0, 0)), 8, seed=2)
        phone("mphone", D + Vector((-0.7, 0.2, 0))); typewriter("mtw", D + Vector((0.25, 0.05, 0)))
        for k in range(3): box(f"folder{k}", D + Vector((-0.45, -0.15, 0.01 + k * 0.025)), (0.25, 0.33, 0.02), M_(f"fold{k}", (0.6, 0.5, 0.3), 0.8), rot=(0, 0, 0.1 * k))
        chair("mchair", 0.2, 1.9, M_("mchairl", (0.22, 0.08, 0.05), 0.5)); chair("mchair2", -0.6, 0.3, M_("mchairl", (0.22, 0.08, 0.05), 0.5))
        union_flag("mflag", Vector((1.15, BACK - 0.06, 2.55)), 0.7, 0.45)
        ceiling_lamp("mcl", Vector((0.2, 0.6, 2.7)), 25 if night else 50)
        cabinet("mcab", 3.2, 1.0, wain, 1.3, rot=R(90))
        world((0.45, 0.4, 0.35) if not night else (0.08, 0.09, 0.13), 0.22)
        motes((0.2, 0.8, 1.8), (2.5, 2.5, 1.2), n=50, t0=0, t1=200, col=(1, 0.9, 0.75), es=1.2)
        P.update(boss=(0.2, 1.85), front=(0.2, 0.25))
    elif kind == 'hotel':      # Lisbon hotel room, 1941: patterned wallpaper, bed, writing desk at a window over the rooftops
        wallm = stripes("hwall", (0.62, 0.5, 0.38), (0.55, 0.42, 0.32)); floor = plank("hfloor", (0.25, 0.15, 0.08), (0.33, 0.2, 0.1))
        tile = tex_mat("htile", "brick", (0.75, 0.72, 0.65), (0.25, 0.4, 0.6), scale=12, rough=0.3, bump=0.05)
        walls(HALF, BACK, FRONT, H, wallm, floor, tile, holes_back=[(-0.6, 1.5, 0.9, 2.9)], wain_h=0.8)
        V = window("hwin", -0.6, 0, 1.9, 1.5, 2.0, back_y=BACK + 0.1, view=((1.0, 0.75, 0.5), (0.4, 0.55, 0.85)), glass_es=2.2, curtains=M_("hcur", (0.85, 0.8, 0.65), 0.9))
        roof = tex_mat("roofs", "brick", (0.6, 0.25, 0.12), (0.5, 0.2, 0.1), scale=30, rough=0.7, bump=0.1)
        whitew = M_("lisbonwhite", (0.85, 0.8, 0.7), 0.8)
        for k in range(9):   # Lisbon rooftops outside
            x = -2.4 + k * 0.6 + random.uniform(-0.1, 0.1); hgt = random.uniform(0.4, 1.4); yy = BACK + 1.2 + random.uniform(0, 1.0)
            box(f"bld{k}", (x, yy, hgt - 0.2), (0.55, 0.5, hgt * 2), whitew); box(f"rf{k}", (x, yy, hgt * 2 - 0.15), (0.6, 0.55, 0.08), roof, rot=(0.15, 0, 0))
        light("SUN", (0, 0, 8), 2.2, (1, 0.82, 0.62), 1.0, rot=(R(55), R(-20), R(200)))
        light("AREA", (-0.6, BACK - 0.4, 1.9), 160, (1, 0.85, 0.65), 1.5, rot=(R(90), 0, 0))
        D = desk("hdesk", -0.6, BACK - 0.55, 1.3, 0.65, M_("hwood", (0.3, 0.17, 0.08), 0.4)); P['desk'] = D
        lamp("hlamp", D + Vector((0.5, 0.1, 0)), shade=(0.8, 0.65, 0.35), energy=20)
        chair("hchair", -0.6, BACK - 1.25, M_("hchairw", (0.3, 0.17, 0.08), 0.4), rot=R(180))
        bk = M_("guidebook", (0.12, 0.3, 0.5), 0.6); box("guide", D + Vector((-0.35, 0.05, 0.02)), (0.2, 0.28, 0.04), bk, rot=(0, 0, 0.2))
        box("timetable", D + Vector((0.15, 0.12, 0.01)), (0.18, 0.25, 0.02), M_("ttable", (0.7, 0.2, 0.12), 0.6), rot=(0, 0, -0.3))
        papers("hpap", D + Vector((-0.05, -0.1, 0)), 4, 0.2, seed=4); P['paper'] = D + Vector((-0.05, -0.1, 0.01))
        for k in range(3): box(f"mag{k}", (1.4 + k * 0.05, 1.6, 0.47 + k * 0.012), (0.24, 0.32, 0.01), M_(f"magm{k}", ((0.7, 0.6, 0.3), (0.3, 0.4, 0.6), (0.7, 0.3, 0.3))[k], 0.5), rot=(0, 0, k * 0.4))
        bed = M_("bedcover", (0.55, 0.15, 0.12), 0.9); box("bed", (2.2, 1.4, 0.3), (1.6, 2.2, 0.5), bed); box("pillow", (2.2, 2.3, 0.6), (1.3, 0.35, 0.15), M_("pill", (0.9, 0.88, 0.82), 0.9))
        box("headboard", (2.2, 2.6, 0.75), (1.7, 0.08, 1.4), M_("hwood2", (0.3, 0.17, 0.08), 0.4))
        box("suitcase", (1.6, -0.2, 0.2), (0.7, 0.25, 0.42), M_("suitc", (0.4, 0.22, 0.12), 0.5))
        frame_pic("hpic", Vector((2.2, BACK - 0.03, 2.1)), 0.7, 0.5, map_mat("seascape", (0.3, 0.45, 0.6), (0.6, 0.65, 0.5), 2, 0.05))
        world((0.55, 0.5, 0.45), 0.3)
        P.update(juan=(-0.6, BACK - 1.05), front=(-0.3, 0.4))
    elif kind == 'safehouse':  # MI5 safe house, London: a big table of files and typewriters, the board of 27 invented agents, the radio corner
        wallm = stripes("swall", (0.5, 0.48, 0.4), (0.45, 0.43, 0.36)); floor = plank("sfloor", (0.2, 0.14, 0.09), (0.27, 0.19, 0.12))
        wain = tex_mat("swain", "wave", (0.2, 0.14, 0.09), (0.28, 0.2, 0.13), scale=4, rough=0.4, bump=0.03)
        walls(HALF, BACK, FRONT, H, wallm, floor, wain, holes_left=[(-0.5, 1.2, 0.9, 2.8)], wain_h=0.9)
        window("swin", 0, -0.5, 1.85, 1.2, 1.9, wall_x=-HALF - 0.1, view=((0.08, 0.08, 0.14), (0.02, 0.02, 0.05)) if night else ((0.7, 0.72, 0.75), (0.5, 0.55, 0.62)), glass_es=1.2,
               curtains=M_("blackout", (0.06, 0.06, 0.07), 0.9))
        light("AREA", (-HALF + 0.4, -0.5, 1.9), 10 if night else 110, (0.85, 0.9, 1.0), 1.4, rot=(0, R(-90), 0))
        cork = tex_mat("cork", "noise", (0.45, 0.3, 0.16), (0.55, 0.38, 0.2), scale=40, rough=0.9, bump=0.2)
        box("board", (0.1, BACK - 0.04, 1.95), (2.8, 0.03, 1.6), cork); P['board'] = Vector((0.1, BACK - 0.07, 1.95))
        cardm = M_("agentcard", (0.88, 0.85, 0.76), 0.8); photo = M_("agentphoto", (0.25, 0.22, 0.2), 0.6)
        cards = []
        for i in range(27):   # the 27 agents who never existed: an index card each, a dark photo square, red string between some
            r_, c_ = divmod(i, 9); q = Vector((0.1 - 1.2 + c_ * 0.3 + random.uniform(-0.03, 0.03), BACK - 0.065, 1.95 + 0.5 - r_ * 0.5 + random.uniform(-0.04, 0.04)))
            box(f"ac{i}", q, (0.2, 0.004, 0.27), cardm, rot=(0, random.uniform(-0.08, 0.08), 0)); box(f"ap{i}", q + Vector((0, -0.004, 0.04)), (0.11, 0.003, 0.12), photo)
            cards.append(q)
        P['cards'] = cards
        sm = pbr("redstring", (0.7, 0.05, 0.04), 0.6)
        for a, b in ((0, 10), (10, 20), (4, 13), (13, 23), (7, 16), (2, 11), (11, 21), (16, 26), (5, 14)):
            A, B = cards[a], cards[b]; mid = (A + B) / 2; L = (B - A).length; ang = math.atan2(B.z - A.z, B.x - A.x)
            box(f"str{a}{b}", mid + Vector((0, -0.008, 0)), (L, 0.002, 0.005), sm, rot=(0, -ang, 0))
        T = desk("stable", 0.2, 1.0, 2.2, 1.0, wain); P['table'] = T
        typewriter("stw1", T + Vector((-0.6, 0.05, 0))); typewriter("stw2", T + Vector((0.6, 0.1, 0)), rot=0.2)
        papers("spap", T + Vector((0.0, -0.15, 0)), 10, 0.45, seed=7)
        lamp("slamp", T + Vector((0.0, 0.35, 0)), energy=50 if night else 20)
        RD = desk("rdesk", 2.6, 0.2, 1.0, 1.2, wain); P['radiodesk'] = RD
        P['radiolight'] = radio_set("radio", RD + Vector((0, 0.15, 0)))
        chair("rchair", 2.0, 0.2, M_("rch", (0.2, 0.12, 0.07), 0.5), rot=R(-90))
        chair("schair", 0.2, 1.75, M_("rch", (0.2, 0.12, 0.07), 0.5))
        ceiling_lamp("scl", Vector((0.2, 0.7, 2.7)), 15 if night else 55)
        box("clockS", (-1.9, BACK - 0.05, 2.65), (0.35, 0.04, 0.35), M_("clockfaceS", (0.9, 0.88, 0.8), 0.3))
        world((0.4, 0.4, 0.4) if not night else (0.03, 0.035, 0.06), 0.2)
        motes((0.6, 0.6, 1.6), (3, 2.5, 1.2), n=60, t0=0, t1=200, col=(1, 0.85, 0.65), es=1.0)
        P.update(juan=(0.2, 1.7), radio=(2.05, 0.2), front=(0.2, 0.0))
    elif kind == 'shop':       # a little bookshop in Venezuela: shelves to the ceiling, a counter, bright sun through the shop window
        wallm = tex_mat("shwall", "noise", (0.85, 0.72, 0.5), (0.9, 0.78, 0.56), scale=3, rough=0.9, bump=0.05, grime=0.3)
        floor = tex_mat("shtile", "brick", (0.6, 0.3, 0.18), (0.55, 0.27, 0.16), scale=8, rough=0.5, bump=0.06)
        wood = M_("shwood", (0.32, 0.18, 0.08), 0.45)
        walls(HALF, BACK, FRONT, H, wallm, floor, None, holes_left=[(-1.5, 2.0, 0.6, 2.8)])
        window("shwin", 0, -1.5, 1.7, 2.0, 2.2, wall_x=-HALF - 0.1, view=((1.0, 0.9, 0.65), (0.45, 0.7, 1.0)), glass_es=3.5)
        light("SUN", (0, 0, 8), 3.5, (1, 0.9, 0.7), 1.0, rot=(R(50), R(-35), R(-80)))
        light("AREA", (-HALF + 0.4, -1.5, 1.7), 220, (1, 0.92, 0.75), 2.0, rot=(0, R(-90), 0))
        for k, x in enumerate((-2.2, -0.6, 1.0, 2.6)): shelf(f"bs{k}", x, BACK - 0.2, 1.5, 2.8, wood, rows=7, seed=20 + k)
        shelf("bsR", HALF - 0.2, 0.3, 2.6, 2.6, wood, rows=6, seed=30, face=1, axis='y')
        C = desk("counter", 0.6, 0.9, 2.0, 0.7, wood); P['counter'] = C
        box("till", C + Vector((0.65, 0.1, 0.12)), (0.35, 0.3, 0.25), M_("tillbrass", (0.8, 0.6, 0.3), 0.3, 0.8))
        for k in range(5): box(f"stack{k}", C + Vector((-0.5 + k * 0.05, 0.0, 0.02 + k * 0.04)), (0.22, 0.3, 0.04), M_(f"stk{k}", ((0.5, 0.1, 0.1), (0.1, 0.3, 0.5), (0.2, 0.4, 0.2))[k % 3], 0.6), rot=(0, 0, k * 0.12))
        P['paper'] = C + Vector((-0.1, -0.15, 0.01))
        cyl("fanrod", (0.6, 0.6, 3.1), 0.015, 0.6, wood, v=8)
        fan = bpy.data.objects.new("fan", None); bpy.context.scene.collection.objects.link(fan); fan.location = (0.6, 0.6, 2.8)
        for k in range(4):
            bl = box(f"blade{k}", (0.6 + 0.35 * math.cos(k * math.pi / 2), 0.6 + 0.35 * math.sin(k * math.pi / 2), 2.8), (0.6 if k % 2 == 0 else 0.12, 0.12 if k % 2 == 0 else 0.6, 0.015), wood)
            bl.parent = fan; bl.matrix_parent_inverse = fan.matrix_world.inverted()
        fan.rotation_euler = (0, 0, 0); fan.keyframe_insert("rotation_euler", frame=1); fan.rotation_euler = (0, 0, 80); fan.keyframe_insert("rotation_euler", frame=4000)
        for fc in fan.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
        for k, p in enumerate(((-3.0, 0.6), (-2.9, -2.6))):
            cyl(f"pot{k}", (p[0], p[1], 0.2), 0.18, 0.4, M_("terracotta", (0.6, 0.3, 0.15), 0.7), v=16)
            for j in range(7): box(f"leaf{k}{j}", (p[0] + 0.15 * math.cos(j), p[1] + 0.15 * math.sin(j), 0.7), (0.06, 0.4, 0.02), M_("leafm", (0.1, 0.35, 0.1), 0.6), rot=(R(40) * math.cos(j), R(40) * math.sin(j), j))
        world((0.7, 0.65, 0.55), 0.35)
        motes((0.0, 0.0, 1.6), (3, 3, 1.4), n=80, t0=0, t1=200, col=(1, 0.92, 0.75), es=2.0)
        P.update(juan=(0.6, 1.55), front=(0.3, -0.2))
    return P

# ================================================================== streets
def street(kind):
    """kind: madrid (warm night, cafe), london (cold wet night), orleans (New Orleans, golden evening, iron balconies)"""
    random.seed(hash(kind) % 997)
    night = kind in ('madrid', 'london')
    wet = kind == 'london'
    stone = wet_mat("cobbles", (0.08, 0.075, 0.07), 0.6) if wet else tex_mat("cobbles", "voronoi", (0.32, 0.28, 0.24), (0.2, 0.18, 0.15), scale=9, rough=0.7, bump=0.25)
    box("road", (0, 0, -0.05), (40, 40, 0.1), stone)
    curb = M_("curb", (0.4, 0.38, 0.35), 0.8); pave = tex_mat("pave", "brick", (0.42, 0.4, 0.37), (0.38, 0.36, 0.33), scale=6, rough=0.7, bump=0.05)
    box("pavement", (0, 3.6, 0.07), (40, 3.4, 0.14), pave)
    fac = {'madrid': [(0.72, 0.55, 0.38), (0.65, 0.48, 0.34), (0.78, 0.66, 0.5)], 'london': [(0.3, 0.2, 0.16), (0.25, 0.18, 0.15), (0.35, 0.3, 0.27)],
           'orleans': [(0.85, 0.55, 0.45), (0.55, 0.65, 0.55), (0.9, 0.75, 0.5), (0.55, 0.6, 0.75)]}[kind]
    win_on = emit("winwarm", (1.0, 0.72, 0.4), 1.6 if night else 1.2)
    if kind == 'london': win_on = emit("winblackout", (1.0, 0.7, 0.4), 0.15)   # blackout: curtains drawn, only a faint edge of light
    win_off = M_("windark", (0.05, 0.06, 0.08), 0.15)
    iron = M_("iron", (0.03, 0.03, 0.03), 0.4, 0.5); trim = M_("trim", (0.85, 0.82, 0.75), 0.6)
    x = -9.0; k = 0
    while x < 9:
        w = random.uniform(2.4, 3.4); h = random.uniform(6, 9); c = fac[k % len(fac)]
        m = tex_mat(f"fac{k}", "brick", c, tuple(v * 0.85 for v in c), scale=14, rough=0.8, bump=0.08) if kind == 'london' else tex_mat(f"fac{k}", "noise", c, tuple(v * 0.9 for v in c), scale=3, rough=0.9, bump=0.05, grime=0.4)
        box(f"bld{k}", (x + w / 2, 6.0, h / 2), (w, 1.0, h), m)
        box(f"cornice{k}", (x + w / 2, 5.45, h - 0.2), (w, 0.15, 0.25), trim)
        for fl in range(3):
            z = 1.3 + fl * 2.2
            for j in range(2):
                wx = x + w * (0.3 + 0.4 * j); lit = random.random() < (0.15 if kind == 'london' else 0.55 if night else 0.1)
                box(f"w{k}{fl}{j}", (wx, 5.49, z), (0.7, 0.02, 1.3), win_on if lit else win_off)
                box(f"wf{k}{fl}{j}", (wx, 5.47, z - 0.68), (0.85, 0.08, 0.06), trim)
                if lit and night and fl == 0 and kind != 'london': light("POINT", (wx, 5.2, z), 15, (1.0, 0.72, 0.4), 0.3)
            if kind == 'orleans' and fl > 0:   # wrought-iron balcony across the facade
                box(f"bal{k}{fl}", (x + w / 2, 5.1, z - 0.85), (w - 0.1, 0.8, 0.05), iron)
                box(f"rail{k}{fl}", (x + w / 2, 4.72, z - 0.3), (w - 0.1, 0.03, 0.03), iron)
                for b in range(int(w / 0.12)): box(f"bal{k}{fl}{b}", (x + 0.08 + b * 0.12, 4.72, z - 0.58), (0.015, 0.015, 0.55), iron)
                if random.random() < 0.6:
                    for p in range(4): sphere(f"fl{k}{fl}{p}", (x + 0.4 + p * 0.5, 4.75, z - 0.25), 0.1, M_(f"flm{p % 3}", ((0.8, 0.1, 0.2), (0.9, 0.6, 0.1), (0.2, 0.5, 0.15))[p % 3], 0.6), sub=1)
        if kind != 'orleans': box(f"door{k}", (x + w * 0.5, 5.47, 1.1), (1.0, 0.06, 2.1), M_(f"doorm{k}", (0.2, 0.1, 0.05), 0.5))
        x += w; k += 1
    lamps = []
    for k, lx in enumerate((-5.5, {'madrid': -1.8, 'orleans': 3.6}.get(kind, 0.5), 6.5)):
        cyl(f"lp{k}", (lx, 2.3, 1.7), 0.05, 3.4, iron, v=10)
        box(f"lh{k}", (lx, 2.3, 3.55), (0.28, 0.28, 0.4), emit(f"lgm{k}", (1.0, 0.8, 0.5), 4.0 if night else 0.5))
        L = light("POINT", (lx, 2.3, 3.5), 130 if night else 0, (1.0, 0.75, 0.45), 0.2); lamps.append(L)
    P = {}
    if kind == 'madrid':   # a cafe terrace: tables, chairs, an awning, warm light spilling out
        aw = stripes("awning", (0.6, 0.1, 0.08), (0.85, 0.8, 0.7), period=0.25)
        box("awn", (0.6, 4.7, 2.75), (5.0, 1.6, 0.05), aw, rot=(R(-14), 0, 0))
        box("cafewin", (0.6, 5.47, 1.3), (3.2, 0.03, 1.8), emit("cafeglow", (1.0, 0.75, 0.45), 1.4))
        light("AREA", (0.6, 5.0, 1.6), 160, (1.0, 0.72, 0.42), 3.0, rot=(R(-90), 0, 0))
        tm = M_("marble", (0.85, 0.83, 0.78), 0.25); chm = M_("cafechair", (0.15, 0.08, 0.04), 0.5)
        for k, (tx, ty) in enumerate(((0.0, 3.2), (-2.2, 3.6), (2.4, 3.5))):
            cyl(f"tt{k}", (tx, ty, 0.88), 0.35, 0.03, tm, v=24); cyl(f"tl{k}", (tx, ty, 0.5), 0.03, 0.74, iron, v=8); cyl(f"tb{k}", (tx, ty, 0.15), 0.2, 0.02, iron, v=16)
            if k: chair(f"cc{k}a", tx - 0.55, ty, chm, rot=R(90), h=0.6); chair(f"cc{k}b", tx + 0.55, ty, chm, rot=R(-90), h=0.6)
            cyl(f"cup{k}", (tx + 0.1, ty - 0.1, 0.94), 0.04, 0.08, M_("cupw", (0.9, 0.9, 0.88), 0.3), v=12)
        P['table'] = Vector((0.0, 3.2, 0.9))
        world((0.04, 0.05, 0.12), 0.5, stars=True)
    elif kind == 'london':
        world((0.05, 0.06, 0.1), 0.4)
        light("SUN", (0, 0, 10), 0.9, (0.6, 0.7, 1.0), 1.0, rot=(R(60), 0, R(20)))   # moonlight over the blacked-out street
        [smoke((x, y, 0.5), 2.6, col=(0.5, 0.55, 0.65), alpha=0.22, drift=(0.15, 0, 0.02), spin=0.05) for x in range(-6, 7, 2) for y in (4.2, 5.1)]
    else:
        world((1.0, 0.75, 0.5), 0.9, sky=((1.0, 0.7, 0.45), (0.4, 0.55, 0.85)))
        light("SUN", (0, 0, 10), 3.5, (1.0, 0.78, 0.55), 1.0, rot=(R(72), 0, R(-40)))
        box("tram", (-14, -2.5, 1.6), (9, 2.4, 3.0), M_("tramred", (0.55, 0.1, 0.08), 0.5))
    P['lamps'] = lamps
    return P

# ================================================================== beaches
def beach(kind):
    """kind: calais (night 1944: German soldiers, a bunker, beach obstacles, a searchlight) or normandy (June 1984: calm sea, sun, a memorial)"""
    random.seed(7 if kind == 'calais' else 8)
    night = kind == 'calais'
    sand = tex_mat("sand", "noise", (0.55, 0.48, 0.36) if not night else (0.3, 0.28, 0.24), (0.7, 0.62, 0.47) if not night else (0.38, 0.35, 0.3), scale=6, rough=0.95, bump=0.3, grime=0.25)
    bpy.ops.mesh.primitive_plane_add(size=80, location=(0, 10, 0)); g = bpy.context.active_object; g.name = "sand"; g.data.materials.append(sand)
    md = g.modifiers.new("sub", "SUBSURF"); md.subdivision_type = "SIMPLE"; md.levels = md.render_levels = 6
    tx = bpy.data.textures.new("dunes", "CLOUDS"); tx.noise_scale = 4.0; d = g.modifiers.new("disp", "DISPLACE"); d.texture = tx; d.strength = 0.35
    # the sea: a dark glossy plane further out, with slow waves
    sea = new_mat("sea")[0]; n, l = sea.node_tree.nodes, sea.node_tree.links; b = n["Principled BSDF"]
    b.inputs["Base Color"].default_value = ((0.02, 0.04, 0.06, 1) if night else (0.08, 0.25, 0.32, 1)); b.inputs["Roughness"].default_value = 0.08
    wv = n.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 1.5; wv.inputs["Distortion"].default_value = 6; bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.3
    l.new(wv.outputs["Fac"], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    tcn = n.new("ShaderNodeTexCoord"); mpn = n.new("ShaderNodeMapping"); l.new(tcn.outputs["Object"], mpn.inputs[0]); l.new(mpn.outputs[0], wv.inputs[0])
    mpn.inputs["Location"].default_value = (0, 0, 0); mpn.inputs["Location"].keyframe_insert("default_value", frame=1)
    mpn.inputs["Location"].default_value = (0, 40, 0); mpn.inputs["Location"].keyframe_insert("default_value", frame=4000)
    for fc in sea.node_tree.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = "LINEAR"
    box("sea", (0, 70, 0.05), (300, 100, 0.02), sea)
    foam = emit("foam", (0.9, 0.92, 0.95), 0.6 if night else 1.2)
    for k in range(5): box(f"foam{k}", (random.uniform(-6, 6), 20.3 + k * 0.4, 0.07), (random.uniform(4, 12), 0.08, 0.01), foam)
    P = {}
    if night:
        world((0.03, 0.04, 0.08), 0.6, stars=True)
        moon = sphere("moon", (-30, 160, 45), 4, emit("moonm", (0.95, 0.95, 1.0), 6))
        light("SUN", (0, 0, 10), 0.35, (0.6, 0.7, 1.0), 1.0, rot=(R(70), 0, R(170)))
        conc = tex_mat("concrete", "noise", (0.3, 0.3, 0.29), (0.4, 0.4, 0.38), scale=8, rough=0.9, bump=0.15)
        box("bunker", (3.2, 4.5, 1.1), (3.5, 3.0, 2.2), conc); box("bunkerroof", (3.2, 4.3, 2.3), (4.0, 3.6, 0.35), conc)
        box("slit", (3.2, 2.98, 1.4), (2.2, 0.05, 0.3), emit("slitglow", (1.0, 0.6, 0.3), 2.0))
        cyl("gun", (3.2, 2.6, 1.4), 0.08, 1.4, M_("gunm", (0.05, 0.05, 0.05), 0.4, 0.5), rot=(R(90), 0, 0), v=12)
        steel = M_("rust", (0.18, 0.1, 0.06), 0.7, 0.3)
        for k in range(14):   # Czech hedgehogs: three crossed beams
            hx, hy = random.uniform(-8, 8), random.uniform(9, 18)
            for a in range(3): box(f"hh{k}{a}", (hx, hy, 0.55), (1.6, 0.12, 0.12), steel, rot=(R(45) * (a == 0), R(45) * (a == 1), R(60 * a)))
        for k in range(18): cyl(f"post{k}", (-9 + k * 1.0, 6.5, 0.5), 0.04, 1.0, M_("postw", (0.2, 0.15, 0.1), 0.8), v=6)
        box("wire", (-0.5, 6.5, 0.75), (18, 0.01, 0.01), M_("wirem", (0.3, 0.3, 0.3), 0.4, 0.8)); box("wire2", (-0.5, 6.5, 0.45), (18, 0.01, 0.01), M_("wirem", (0.3, 0.3, 0.3), 0.4, 0.8))
        sl = godray((5.5, 4.0, 2.6), (R(70), 0, R(-15)), 30, 1.4, col=(0.9, 0.95, 1.0), es=0.25); P['searchlight'] = sl
        box("searchlamp", (5.5, 4.0, 2.6), (0.6, 0.6, 0.6), M_("slbody", (0.1, 0.1, 0.1), 0.4))
        P.update(soldiers=[(-1.6, 4.2), (0.4, 5.0), (1.5, 3.4)], front=(0, -2))
    else:
        world((0.95, 0.7, 0.5), 0.55, sky=((1.0, 0.72, 0.48), (0.32, 0.45, 0.75)))       # late afternoon, golden
        light("SUN", (0, 0, 10), 3.2, (1.0, 0.8, 0.58), 1.0, rot=(R(66), 0, R(150)))
        granite = tex_mat("granite", "noise", (0.42, 0.42, 0.42), (0.55, 0.55, 0.53), scale=10, rough=0.7, bump=0.1)
        box("memorial", (2.6, 4.2, 0.9), (1.2, 0.6, 1.8), granite); box("memtop", (2.6, 4.2, 1.85), (1.4, 0.7, 0.12), granite)
        text3d("6 JUNE\n1944", (2.6, 3.88, 1.15), 0.2, M_("memtxt", (0.72, 0.6, 0.35), 0.3, 0.9), extrude=0.01)
        pole = M_("polem", (0.85, 0.85, 0.85), 0.3, 0.6); fw, fh = 0.65, 0.42
        for k in range(3): cyl(f"fpole{k}", (1.4 + k * 0.7, 5.2, 2.5), 0.03, 5.0, pole, v=8)
        # France, Britain, America
        P0 = Vector((1.4 + fw / 2 + 0.02, 5.2, 4.6))
        for j, c in enumerate(((0.05, 0.12, 0.45), (0.85, 0.85, 0.83), (0.7, 0.05, 0.06))):
            box(f"ffr{j}", P0 + Vector(((j - 1) * fw / 3, 0, 0)), (fw / 3, 0.01, fh), M_(f"ffrc{j}", c, 0.8))
        union_flag("fuk", Vector((2.1 + fw / 2 + 0.02, 5.2, 4.6)), fw, fh)
        P2 = Vector((2.8 + fw / 2 + 0.02, 5.2, 4.6))
        for j in range(7): box(f"fus{j}", P2 + Vector((0, 0, fh / 2 - (j + 0.5) * fh / 7)), (fw, 0.01, fh / 7), M_("fusr" if j % 2 == 0 else "fusw", (0.7, 0.05, 0.06) if j % 2 == 0 else (0.85, 0.85, 0.83), 0.8))
        box("fusb", P2 + Vector((-fw / 4, -0.008, fh / 4)), (fw / 2, 0.01, fh / 2), M_("fusbl", (0.05, 0.08, 0.3), 0.8))
        for k in range(40): box(f"grass{k}", (random.uniform(-6, 6), random.uniform(3.5, 6.5), 0.25), (0.02, 0.02, 0.5), M_("grassm", (0.45, 0.5, 0.25), 0.8), rot=(random.uniform(-0.3, 0.3), random.uniform(-0.3, 0.3), 0))
        for k in range(6): birds((random.uniform(-8, 8), 25, random.uniform(6, 10)), n=3, radius=3, seed=k)
        P.update(front=(0, -2))
    return P
