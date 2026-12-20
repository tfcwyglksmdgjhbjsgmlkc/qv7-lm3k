"""Sets for the episode (a jungle island, 1945-1974): the rainforest by the creek (day and night), a beach, an old propeller plane,
falling leaflets, a soldier's camp, a backpacker's tent and campfire. One set per scene, fixed lights: nothing appears, vanishes
or moves unless the story makes it (a plane passing, leaflets falling, a fire flickering)."""
import bpy, bmesh, math, random
from mathutils import Vector
from lib import *
from jungle_set import jungle, crown, leafy, CREEK_Y, M_
R = math.radians

def night(fire_at=None):
    """turn the jungle to night: dark blue world, a cold moon, a campfire's warm flickering light"""
    for o in list(bpy.data.objects):
        if o.type == "LIGHT" and o.data.type == "SUN": bpy.data.objects.remove(o)
    world((0.02, 0.03, 0.06), 0.5, sky=((0.03, 0.04, 0.08), (0.01, 0.015, 0.04)))
    light("SUN", (0, 0, 10), 0.35, (0.55, 0.65, 1.0), 2.0, rot=(R(55), 0, R(120)))

def campfire(name, at, t0, t1, big=1.0, power=110, glow=1.0):
    """stones, crossed logs, flame shapes, a warm point light that flickers smoothly (no jumps)"""
    x, y = at
    stone = M_("firestone", (0.25, 0.24, 0.22), 0.8); log = M_("firelog", (0.2, 0.12, 0.06), 0.8)
    for k in range(8):
        a = 2 * math.pi * k / 8; o = sphere(f"{name}st{k}", (x + math.cos(a) * 0.32, y + math.sin(a) * 0.32, 0.05), 0.08, stone, sub=1); o.scale = (1.2, 1, 0.7)
    for k in range(3):
        o = cyl(f"{name}log{k}", (x, y, 0.08), 0.045, 0.55, log, rot=(R(80), 0, R(60 * k)), v=8)
    flame = emit(f"{name}flame", (1.0, 0.36, 0.06), 2.2 * glow); core = emit(f"{name}core", (1.0, 0.68, 0.25), 3.0 * glow)
    for k, (dx, dy, h, r, m) in enumerate(((0, 0, 0.42, 0.14, flame), (0.07, 0.04, 0.3, 0.1, flame), (-0.06, -0.03, 0.34, 0.1, flame), (0, 0, 0.22, 0.07, core))):
        bpy.ops.mesh.primitive_cone_add(vertices=10, radius1=r * big, radius2=0.0, depth=h * big, location=(x + dx, y + dy, 0.1 + h * big / 2))
        o = bpy.context.active_object; o.name = f"{name}fl{k}"; o.data.materials.append(m); o.visible_shadow = False
        for j, t in enumerate([t0 + i * 0.1 for i in range(int((t1 - t0) / 0.1) + 2)]):
            s = 1 + 0.18 * math.sin(t * 9.1 + k * 1.7) + 0.1 * math.sin(t * 15.3 + k); o.scale = (1, 1, s); o.keyframe_insert("scale", frame=F(t))
    L = light("POINT", (x, y, 0.55), power * big, (1.0, 0.6, 0.3), 0.25)
    for t in [t0 + i * 0.1 for i in range(int((t1 - t0) / 0.1) + 2)]:
        L.data.energy = power * big * (1 + 0.12 * math.sin(t * 8.3) + 0.06 * math.sin(t * 13.9)); L.data.keyframe_insert("energy", frame=F(t))
    return Vector((x, y, 0.3))

def log_seat(name, at, yaw, length=1.4):
    """a fallen log to sit on, its top 0.42 m up, lying across the sitter's facing direction"""
    return cyl(name, (at[0], at[1], 0.21), 0.21, length, tex_mat("seatlog", "wave", (0.24, 0.17, 0.1), (0.34, 0.25, 0.15), scale=10, rough=0.85, bump=0.3), rot=(0, R(90), R(yaw)), v=14)

def camp(at=(6.0, -0.2)):
    """a soldier's hidden camp: a lean-to of poles and palm thatch, a log, a small fire pit, a mess tin"""
    x, y = at
    pole = tex_mat("campole", "wave", (0.3, 0.22, 0.14), (0.42, 0.32, 0.2), scale=10, rough=0.85, bump=0.3)
    thatch = tex_mat("campthatch", "wave", (0.35, 0.3, 0.12), (0.5, 0.44, 0.2), scale=30, rough=0.95, bump=0.8)
    for dx in (-1.1, 1.1):
        cyl(f"lp{dx}", (x + dx, y + 1.3, 0.9), 0.05, 1.8, pole, v=8)
    r = box("leanroof", (0, 0, 0), (2.6, 1.7, 0.08), thatch); r.location = (x, y + 1.15, 1.25); r.rotation_euler = (R(-48), 0, 0)
    box("bedding", (x, y + 1.05, 0.06), (1.6, 0.8, 0.08), M_("matting", (0.45, 0.38, 0.22), 0.9))
    cyl("messtin", (x + 0.75, y + 0.4, 0.05), 0.07, 0.08, M_("tin", (0.45, 0.45, 0.42), 0.4, 0.8), v=14)

def tent(at=(-3.2, -0.6), yaw=0):
    """a small orange 1970s ridge tent"""
    x, y = at; can = M_("tentcanvas", (0.85, 0.42, 0.12), 0.8)
    for s in (-1, 1):
        o = box(f"tent{s}", (0, 0, 0), (1.9, 1.05, 0.03), can); o.location = (x, y + s * 0.42, 0.42); o.rotation_euler = (R(s * 52), 0, 0)
    box("tentback", (x + 0.95, y, 0.35), (0.03, 1.3, 0.7), can)
    box("pack", (x - 1.3, y + 0.2, 0.3), (0.35, 0.25, 0.6), M_("rucksack", (0.2, 0.35, 0.5), 0.7), bevel=0.03)

def plane_model(name="plane"):
    """a twin-engine propeller plane of the 1940s, built along +x at the origin (move the root)"""
    alu = M_("planealu", (0.62, 0.64, 0.6), 0.4, 0.7); dark = M_("planedark", (0.12, 0.12, 0.13), 0.5)
    root = bpy.data.objects.new(name, None); bpy.context.collection.objects.link(root); parts = []
    parts.append(cyl(name + "fus", (0, 0, 0), 1.1, 14, alu, rot=(0, R(90), 0), v=20))
    parts.append(sphere(name + "nose", (7.0, 0, 0), 1.1, alu, sub=2)); parts[-1].scale = (1.3, 1, 1)
    parts.append(box(name + "wing", (1.0, 0, -0.2), (3.2, 22, 0.3), alu))
    parts.append(box(name + "tailp", (-6.4, 0, 0.3), (1.8, 7, 0.2), alu)); parts.append(box(name + "fin", (-6.6, 0, 1.8), (1.8, 0.2, 2.8), alu))
    for s in (-1, 1):
        parts.append(cyl(name + f"eng{s}", (2.2, s * 4.2, -0.2), 0.7, 3.2, alu, rot=(0, R(90), 0), v=16))
        parts.append(box(name + f"prop{s}", (3.9, s * 4.2, -0.2), (0.12, 0.25, 3.0), dark))
    for k in range(5): parts.append(box(name + f"win{k}", (3.5 - k * 1.6, 1.08, 0.35), (0.7, 0.05, 0.4), dark))
    for p in parts: p.parent = root
    return root

def leaflets(center, t0, t1, n=60, spread=14.0, z0=24.0, seed=4, land=None):
    """paper leaflets scattered from the plane: each flutters down on its own gentle, swaying path; land = (x, y, t) puts one at a spot"""
    random.seed(seed); pap = M_("leafletpaper", (0.92, 0.9, 0.84), 0.8); objs = []
    for k in range(n):
        o = box(f"leaflet{k}", (0, 0, 0), (0.21, 0.15, 0.002), pap); objs.append(o)
        x0 = center[0] + random.uniform(-spread, spread); y0 = center[1] + random.uniform(-spread * 0.6, spread * 0.6); zz = z0 + random.uniform(-4, 4)
        vz = random.uniform(1.3, 2.2); ph = random.uniform(0, 6.3); sw = random.uniform(0.4, 1.0)
        lz = land[3] if land and len(land) > 3 else 1.2
        if land and k == 0: x0, y0 = land[0], land[1]; vz = (zz - lz) / (land[2] - t0)
        for t in [t0 + i * 0.1 for i in range(int((t1 - t0) / 0.1) + 2)]:
            u = t - t0; z = max(0.02 if not (land and k == 0) else lz, zz - vz * u)
            fade = 1.0 if not (land and k == 0) else max(0.0, min(1.0, (land[2] - t) / 1.2))   # the caught one ends exactly at the hand
            o.location = (x0 + fade * sw * math.sin(u * 2.1 + ph), y0 + fade * sw * 0.6 * math.cos(u * 1.7 + ph), z)
            o.rotation_euler = (0.6 * math.sin(u * 2.6 + ph), 0.5 * math.cos(u * 2.2 + ph), u * 0.8 + ph)
            o.keyframe_insert("location", frame=F(t)); o.keyframe_insert("rotation_euler", frame=F(t))
    return objs

def beach():
    """a beach on the island, 1945: pale sand, a calm sea, palms, the jungle edge behind"""
    random.seed(12)
    world((0.5, 0.62, 0.78), 0.7, sky=((0.72, 0.8, 0.88), (0.22, 0.45, 0.85)))
    light("SUN", (0, 0, 10), 2.8, (1.0, 0.92, 0.78), 1.5, rot=(R(45), 0, R(-150)))
    sand = tex_mat("sand", "noise", (0.78, 0.7, 0.52), (0.86, 0.79, 0.62), scale=3, rough=0.9, bump=0.1, grime=0.15)
    bpy.ops.mesh.primitive_plane_add(size=200, location=(0, 0, 0)); g = bpy.context.active_object; g.name = "sand"; g.data.materials.append(sand)
    sea = M_("sea", (0.05, 0.25, 0.32), 0.05)
    box("sea", (0, -105, 0.02), (400, 200, 0.02), sea)
    box("wetsand", (0, -4.6, 0.012), (400, 1.4, 0.01), M_("wetsand", (0.5, 0.42, 0.3), 0.3))
    bark = tex_mat("palmbark", "wave", (0.35, 0.28, 0.2), (0.45, 0.38, 0.28), scale=18, rough=0.85, bump=0.4)
    frond = leafy("palmfrond", (0.1, 0.3, 0.06), (0.22, 0.45, 0.12), 3.0)
    for k, (x, y) in enumerate(((-6, 3.5), (5.5, 4.5), (-12, 6), (11, 7), (1.5, 9), (-3, 12), (16, 11))):
        h = random.uniform(6, 8.5); lean = random.uniform(-10, 10)
        t = cyl(f"palm{k}", (x, y, h / 2), 0.18, h, bark, rot=(R(lean * 0.4), R(lean), 0), v=10)
        top = Vector((x + math.sin(R(lean)) * h / 2, y, h))
        for j in range(7):
            a = 2 * math.pi * j / 7; o = box(f"pf{k}{j}", (0, 0, 0), (2.6, 0.5, 0.03), frond)
            o.location = top + Vector((math.cos(a) * 1.1, math.sin(a) * 1.1, -0.3)); o.rotation_euler = (R(25), R(20), a)
    greens = [leafy(f"bl{k}", c1, c2, 2.5) for k, (c1, c2) in enumerate((((0.05, 0.14, 0.03), (0.18, 0.36, 0.07)), ((0.07, 0.17, 0.05), (0.22, 0.4, 0.1))))]
    for k in range(70):   # the jungle edge behind the beach
        x = random.uniform(-40, 40); y = random.uniform(8, 22)
        crown(f"edge{k}", (x, y, random.uniform(1.5, 7)), random.uniform(2.0, 4.5), greens[k % 2], sub=2, squash=0.9)
