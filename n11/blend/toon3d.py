"""A real 3D cartoon character (no flat cards): a jointed body built from simple shapes, cartoon colours and a thick ink outline,
so it keeps the 2D stickman look but turns through every angle for real.

Body: big round head with dot eyes and a smile, cap, coat, sleeves, trousers, shoes. Joints (empties): root -> hips -> legs
(thigh, knee, ankle) and hips -> torso -> shoulders (upper arm, elbow, hand) and torso -> neck -> head.
Motion (from walk-cycle guides): contact / down / passing / up keys; the planted foot sweeps back at exactly the walking speed
(no sliding, solved with two-bone IK), the swing foot arcs forward with heel strike and toe-off; hips bob, sway and rotate,
shoulders counter-rotate, arms swing opposite the legs with the elbow bending more on the forward swing; the head leads turns;
turning on the spot steps the feet; gestures are keyed poses blended in.

Outline: an inverted hull per part (a slightly larger copy whose camera-facing side is see-through), so the ink line stays the
same thickness at every angle. Colours: mostly flat (emission) with a little real light so it sits in the world.
"""
import bpy, bmesh, math, os
from mathutils import Vector, Euler

R = math.radians
INK = (0.02, 0.018, 0.016)


def _mat(name, col, flat=1.0, rough=0.8):   # flat = 1: pure flat colour, no light or shade (a 2D drawing)
    m = bpy.data.materials.get(name)
    if m: return m
    m = bpy.data.materials.new(name); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links
    for x in list(n): n.remove(x)
    out = n.new("ShaderNodeOutputMaterial"); mix = n.new("ShaderNodeMixShader"); mix.inputs[0].default_value = flat
    d = n.new("ShaderNodeBsdfDiffuse"); d.inputs["Color"].default_value = (*col, 1); d.inputs["Roughness"].default_value = rough
    e = n.new("ShaderNodeEmission"); e.inputs["Color"].default_value = (*col, 1); e.inputs["Strength"].default_value = 1.0
    l.new(d.outputs[0], mix.inputs[1]); l.new(e.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], out.inputs[0])
    return m


def _ink():
    m = bpy.data.materials.get("toon_ink")
    if m: return m
    m = bpy.data.materials.new("toon_ink"); m.use_nodes = True; n, l = m.node_tree.nodes, m.node_tree.links
    for x in list(n): n.remove(x)
    out = n.new("ShaderNodeOutputMaterial"); mix = n.new("ShaderNodeMixShader"); geo = n.new("ShaderNodeNewGeometry")
    e = n.new("ShaderNodeEmission"); e.inputs["Color"].default_value = (*INK, 1); e.inputs["Strength"].default_value = 1.0
    tr = n.new("ShaderNodeBsdfTransparent")
    # the hull's normals are flipped: its near side faces away from the camera (see-through), its far side shows as the rim
    l.new(geo.outputs["Backfacing"], mix.inputs[0]); l.new(e.outputs[0], mix.inputs[1]); l.new(tr.outputs[0], mix.inputs[2]); l.new(mix.outputs[0], out.inputs[0])
    return m


def _outline(o, w):
    if w <= 0: return
    o.data.materials.append(_ink())
    md = o.modifiers.new("ink", "SOLIDIFY"); md.thickness = w; md.offset = 1.0; md.use_flip_normals = True; md.use_rim = False
    md.material_offset = len(o.data.materials) - 1
    o.visible_shadow = True


def _obj(name, mesh_fn, mat, parent, loc=(0, 0, 0), rot=(0, 0, 0), scale=(1, 1, 1), ink=0.023, smooth=True):
    mesh_fn(); o = bpy.context.active_object; o.name = name
    o.data.materials.append(mat)
    if smooth:
        for p in o.data.polygons: p.use_smooth = True
    o.parent = parent; o.location = loc; o.rotation_euler = rot; o.scale = scale
    _outline(o, ink)
    return o


def _empty(name, parent, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(e); e.parent = parent; e.location = loc
    e.rotation_mode = "XYZ"; return e


def _cyl(r, d, v=16, caps=True):
    return lambda: bpy.ops.mesh.primitive_cylinder_add(vertices=v, radius=r, depth=d, end_fill_type="NGON" if caps else "NOTHING")


def _sph(r, seg=24, rings=12):
    return lambda: bpy.ops.mesh.primitive_uv_sphere_add(segments=seg, ring_count=rings, radius=r)


def _limb(name, r, length, mat, parent, ink):
    """a capsule hanging down from its joint (along -Z), with a ball at the far end so the next joint looks round"""
    _obj(name, _cyl(r, length, caps=False), mat, parent, loc=(0, 0, -length / 2), ink=ink)   # open tube: no ink line across the knee or elbow
    _obj(name + "_j", _sph(r * 1.0, 16, 8), mat, parent, loc=(0, 0, -length), ink=ink)   # inked like the tubes, so a bent knee or elbow keeps one clean outline (no jagged notch)


class Toon:
    """the 1945 soldier, about 1.75 m tall (big cartoon head)"""
    HIP, THIGH, SHIN, ANK = 0.84, 0.40, 0.39, 0.056
    UPPER, FORE = 0.27, 0.25

    def __init__(self, name="toon", col=None, plain=False, tie=False):
        """plain: a jacket or suit with no uniform details (no pockets, straps, buckle or leg wraps); tie: a white shirt and a tie"""
        self.plain = plain
        c = dict(skin=(0.866, 0.694, 0.539), coat=(0.25, 0.22, 0.085), coatD=(0.13, 0.115, 0.04), trousers=(0.22, 0.19, 0.07), puttee=(0.34, 0.30, 0.15), buckle=(0.75, 0.55, 0.16),
                 shoes=(0.12, 0.08, 0.05), cap=(0.38, 0.34, 0.16), visor=(0.10, 0.07, 0.04), hair=(0.12, 0.08, 0.05), button=(0.2, 0.17, 0.08))
        c.update(col or {}); self.c = c
        M = {k: _mat(f"{name}_{k}", v) for k, v in c.items()}
        M["eye"] = _mat(f"{name}_eye", INK, flat=1.0); M["white"] = _mat(f"{name}_white", (1, 1, 1), flat=1.0)
        self.root = _empty(name, None)
        self.hips = _empty(name + "_hips", self.root, (0, 0, self.HIP))
        self.torso = _empty(name + "_torso", self.hips, (0, 0, 0))
        # coat: the body of the coat (waist to shoulders) moves with the chest; below the belt hangs a skirt of real cloth
        # (simulated: pinned at the belt, it swings with the steps, drapes over the thighs when he sits and never passes through the legs)
        _obj(name + "_coat", lambda: bpy.ops.mesh.primitive_cone_add(vertices=24, radius1=0.19, radius2=0.165, depth=0.46), M["coat"], self.torso,
             loc=(0, 0, 0.22), scale=(0.82, 1.0, 1.0), ink=0.023)
        _obj(name + "_shoulders", _sph(0.165, 24, 12), M["coat"], self.torso, loc=(0, 0, 0.43), scale=(0.82, 1.14, 0.42), ink=0.023)   # wide enough that the sleeves grow out of it
        for k in range(3):
            zb = 0.36 - 0.12 * k; rb = (0.19 + (0.165 - 0.19) * (zb - (-0.01)) / 0.46) * 0.82
            _obj(f"{name}_btn{k}", _sph(0.014, 10, 6), M["button"], self.torso, loc=(rb + 0.004, 0, zb), ink=0.0)
        _obj(name + "_belt", _cyl(0.19, 0.04, 24), M["coatD"], self.torso, loc=(0, 0, 0.0), scale=(0.84, 1.02, 1.0), ink=0.011)
        self.skirt = self._skirt(name, M["coat"])
        if not plain: self._details(name, M)
        if tie:
            M["shirt"] = _mat(f"{name}_shirt", (0.85, 0.84, 0.8)); M["tie"] = _mat(f"{name}_tie", (0.03, 0.05, 0.14))
            _obj(name + "_shirt", lambda: bpy.ops.mesh.primitive_cone_add(vertices=3, radius1=0.07, radius2=0.0, depth=0.16), M["shirt"], self.torso,
                 loc=(0.152, 0, 0.4), rot=(0, R(90), 0), scale=(1.0, 1.0, 0.08), ink=0.0, smooth=False)
            _obj(name + "_tie", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["tie"], self.torso, loc=(0.163, 0, 0.36), scale=(0.01, 0.03, 0.15), ink=0.0, smooth=False)
        # neck: one slim neck in the face's own skin colour, rising from a collar into the drawn head (no second neck drawn)
        self.neck = _empty(name + "_neck", self.torso, (0, 0, 0.47))
        _obj(name + "_neckm", _cyl(0.034, 0.12), M["skin"], self.neck, loc=(0, 0, 0.05), ink=0.009)
        _obj(name + "_collar", _cyl(0.068, 0.06, 24), M["coatD"], self.torso, loc=(0, 0, 0.51), scale=(1.5, 1.65, 1.6), ink=0.012)
        bpy.data.objects[name + "_collar"].hide_render = True   # no collar either: it read as a neck
        self.head = _empty(name + "_head", self.neck, (0, 0, 0.265))   # no neck (Dec 22): the chin overlaps the top of the jacket
        HR = 0.245; self.HR = HR
        _obj(name + "_skull", _sph(HR, 40, 20), M["skin"], self.head, ink=0.030)
        # hair at the back of the head, under the cap
        _obj(name + "_hair", _sph(HR * 1.012, 32, 16), M["hair"], self.head, loc=(-0.02, 0, 0.035), scale=(0.97, 1.0, 0.86), ink=0.0)
        self._cut(name + "_hair", keep=lambda v: v.co.x < -0.05 * HR and v.co.z > -0.62 * HR)
        # eyes (dots with a glint), brows and a smile, sitting on the face
        self.eyes = []
        for s in (1, -1):
            ex, ey, ez = self._on(HR, 27 * s, 4)
            e = _obj(f"{name}_eye{s}", _sph(0.038, 16, 8), M["eye"], self.head, loc=(ex, ey, ez), scale=(1.0, 0.85, 1.25), ink=0.0)
            e.rotation_euler = (0, 0, math.atan2(ey, ex)); self.eyes.append(e)
            gx, gy, gz = self._on(HR + 0.026, 27 * s - 3, 9)
            _obj(f"{name}_glint{s}", _sph(0.008, 8, 4), M["white"], self.head, loc=(gx, gy, gz), ink=0.0)
        # brows: a bar on a pivot that faces out of the face (raise = move up, tilt = turn about the outward axis)
        self.brows = {}
        for s in (1, -1):
            bx, by, bz = self._on(HR + 0.004, 27 * s, 21)
            pv = _empty(f"{name}_browp{s}", self.head, (bx, by, bz)); pv.rotation_euler = (0, 0, math.atan2(by, bx))
            b = _obj(f"{name}_brow{s}", _cyl(0.01, 0.075, 8), M["eye"], pv, rot=(R(90), 0, 0), ink=0.0)
            self.brows[s] = (pv, b, (bx, by, bz))
        self.eye0 = [tuple(e.location) for e in self.eyes]
        self._smile(name, M["eye"], HR)
        self._mouths(name, M, HR)
        # cap: crown and a visor that points forward
        _obj(name + "_cap", _sph(HR * 1.06, 32, 16), M["cap"], self.head, loc=(0, 0, 0.105), scale=(1.0, 1.0, 0.74), ink=0.027)
        self._cut(name + "_cap", keep=lambda v: v.co.z > 0.18 * HR)
        _obj(name + "_band", _cyl(HR * 1.045, 0.055, 32), M["coatD"], self.head, loc=(0, 0, 0.12), ink=0.015)
        _obj(name + "_visor", _cyl(0.17, 0.016, 24), M["visor"], self.head, loc=(0.2, 0, 0.09), rot=(0, R(-8), 0), scale=(0.75, 1.0, 1.0), ink=0.015)
        self._cut(name + "_visor", keep=lambda v: v.co.x > -0.02)
        # legs (L = +Y, R = -Y)
        self.leg = {}
        _obj(name + "_seatm", _sph(0.15, 24, 12), M["trousers"], self.hips, loc=(0, 0, -0.04), scale=(0.78, 1.02, 0.55), ink=0.02)   # the trousers' seat joins both legs under the hem
        for s, side in ((1, "L"), (-1, "R")):
            th = _empty(f"{name}_thigh{side}", self.hips, (0, 0.085 * s, 0))
            _limb(f"{name}_thighm{side}", 0.06, self.THIGH, M["trousers"], th, 0.02)
            kn = _empty(f"{name}_knee{side}", th, (0, 0, -self.THIGH))
            _limb(f"{name}_shinm{side}", 0.046, self.SHIN, M["trousers"], kn, 0.02)
            for k in range(0 if plain else 5):   # puttees: cloth bands wound round the shin
                _obj(f"{name}_puttee{side}{k}", _cyl(0.052, 0.05, 16), M["puttee"], kn, loc=(0, 0, -self.SHIN + 0.05 + 0.055 * k), rot=(R(7) * (1 if k % 2 else -1), 0, 0), ink=0.007)
            an = _empty(f"{name}_ankle{side}", kn, (0, 0, -self.SHIN))
            _obj(f"{name}_shoe{side}", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["shoes"], an, loc=(0.045, 0, -0.025), scale=(0.17, 0.085, 0.06), ink=0.01)
            self.leg[side] = (th, kn, an)
        # arms
        self.arm = {}
        for s, side in ((1, "L"), (-1, "R")):
            sh = _empty(f"{name}_shoulder{side}", self.torso, (0, 0.185 * s, 0.43))
            _obj(f"{name}_shcap{side}", _sph(0.052, 16, 8), M["coat"], sh, ink=0.0)   # the sleeve's top, merged into the shoulder (no ink line across the body)
            _limb(f"{name}_upper{side}", 0.045, self.UPPER, M["coat"], sh, 0.02)
            el = _empty(f"{name}_elbow{side}", sh, (0, 0, -self.UPPER))
            _limb(f"{name}_fore{side}", 0.04, self.FORE, M["coat"], el, 0.02)
            _obj(f"{name}_cuff{side}", _cyl(0.046, 0.04, 16), M["coatD"], el, loc=(0, 0, -self.FORE + 0.03), ink=0.008)
            hd = _empty(f"{name}_hand{side}", el, (0, 0, -self.FORE))
            _obj(f"{name}_handm{side}", _sph(0.05, 16, 8), M["skin"], hd, loc=(0, 0, -0.03), ink=0.021)
            self.arm[side] = (sh, el, hd)
        self.all = [o for o in bpy.data.objects if o.name.startswith(name)]

    def _details(self, name, M):
        """what makes it a designed uniform and not a test figure: breast pockets with flaps and buttons, shoulder straps,
        a stand collar, a belt buckle (the cuffs and wrapped lower legs are added with the limbs)"""
        def front(z, y):
            r = (0.19 + (0.165 - 0.19) * (z + 0.01) / 0.46); a, b = r * 0.82, r
            x = a * math.sqrt(max(0.0, 1 - (y / b) ** 2)); ang = math.atan2(y * a * a, x * b * b)   # surface normal angle on the ellipse
            return x, ang
        for s_ in (1, -1):
            y = 0.078 * s_; x, ang = front(0.3, y)
            _obj(f"{name}_pocket{s_}", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["coat"], self.torso, loc=(x + 0.004, y, 0.3), rot=(0, 0, ang),
                 scale=(0.012, 0.085, 0.09), ink=0.009, smooth=False)
            x2, _ = front(0.35, y)
            _obj(f"{name}_flap{s_}", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["coatD"], self.torso, loc=(x2 + 0.01, y, 0.345), rot=(0, R(-8), ang),
                 scale=(0.014, 0.092, 0.03), ink=0.009, smooth=False)
            _obj(f"{name}_pbtn{s_}", _sph(0.011, 8, 6), M["button"], self.torso, loc=(x2 + 0.02, y, 0.338), ink=0.0)
            _obj(f"{name}_strap{s_}", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["coatD"], self.torso, loc=(0.0, 0.13 * s_, 0.497), rot=(R(-14) * s_, 0, 0),
                 scale=(0.12, 0.05, 0.014), ink=0.008, smooth=False)
        _obj(name + "_buckle", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["buckle"], self.torso, loc=(0.162, 0, 0.0), scale=(0.012, 0.055, 0.045), ink=0.008, smooth=False)

    def _skirt(self, name, mat, rings=6, seg=24, top=0.03, hem=-0.13, r0=0.196, r1=0.212):   # a short fitted hem over the hips, not a skirt
        """the coat's skirt: a cloth tube from the belt down to the hem, pinned at the belt (top two rings)"""
        me = bpy.data.meshes.new(name + "_skirt"); bm = bmesh.new(); vs = []
        for i in range(rings):
            u = i / (rings - 1); z = top + (hem - top) * u; r = r0 + (r1 - r0) * u
            vs.append([bm.verts.new((r * 0.86 * math.cos(2 * math.pi * j / seg), r * math.sin(2 * math.pi * j / seg), z)) for j in range(seg)])
        for i in range(rings - 1):
            for j in range(seg):
                bm.faces.new((vs[i][j], vs[i][(j + 1) % seg], vs[i + 1][(j + 1) % seg], vs[i + 1][j]))
        bm.normal_update(); bm.to_mesh(me); bm.free()
        o = bpy.data.objects.new(name + "_skirt", me); bpy.context.scene.collection.objects.link(o)
        o.data.materials.append(mat)
        for p in o.data.polygons: p.use_smooth = True
        o.parent = self.hips
        vg = o.vertex_groups.new(name="pin")
        vg.add(list(range(0, seg)), 1.0, "REPLACE"); vg.add(list(range(seg, 2 * seg)), 0.85, "REPLACE")
        cl = o.modifiers.new("cloth", "CLOTH"); st = cl.settings
        st.quality = 8; st.mass = 0.12; st.tension_stiffness = 12; st.compression_stiffness = 12; st.shear_stiffness = 6; st.bending_stiffness = 0.6
        st.air_damping = 1.5; st.vertex_group_mass = "pin"; st.pin_stiffness = 1.0
        cs = cl.collision_settings; cs.use_collision = True; cs.distance_min = 0.008; cs.use_self_collision = False; cs.collision_quality = 4
        _outline(o, 0.023)
        return o

    def collide(self, extra=()):
        """the legs (and anything given, like a chair seat) push the cloth away. The legs collide through hidden solid
        capsules (the visible limbs are open tubes with an ink shell, which a cloth solver handles badly); the thigh capsule
        starts a little below the belt so it never fights the pinned top of the skirt"""
        prox = []
        for side, (tj, kj, aj) in self.leg.items():
            for par, r, ln, top in ((tj, 0.058, self.THIGH - 0.07, -0.07), (kj, 0.05, self.SHIN, 0.0)):
                bpy.ops.mesh.primitive_cylinder_add(vertices=12, radius=r, depth=ln)
                o = bpy.context.active_object; o.name = f"{self.root.name}_legcol{side}{len(prox)}"; o.parent = par; o.location = (0, 0, top - ln / 2)
                o.hide_render = True; o.visible_camera = False; o.visible_shadow = False; prox.append(o)
        for o in prox + list(extra):
            if not any(m.type == "COLLISION" for m in o.modifiers):
                o.modifiers.new("collide", "COLLISION"); o.collision.thickness_outer = 0.01; o.collision.cloth_friction = 2.0
        self.all += prox

    def bake_cloth(self, f0, f1, blend_path):
        """simulate the cloth once for the whole shot and keep it in the saved file (renders read the baked frames)"""
        pc = self.skirt.modifiers["cloth"].point_cache; pc.frame_start = f0; pc.frame_end = f1
        bpy.ops.wm.save_as_mainfile(filepath=blend_path)
        sc = bpy.context.scene
        with bpy.context.temp_override(scene=sc, point_cache=pc):
            bpy.ops.ptcache.bake(bake=True)
        bpy.ops.wm.save_as_mainfile(filepath=blend_path)

    @staticmethod
    def _on(r, yaw_deg, pitch_deg):
        """a point on a sphere of radius r: yaw from the front (+X) toward +Y, pitch up"""
        a, b = R(yaw_deg), R(pitch_deg)
        return (r * math.cos(b) * math.cos(a), r * math.cos(b) * math.sin(a), r * math.sin(b))

    def _cut(self, oname, keep):
        o = bpy.data.objects[oname]; bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if not keep(v)], context="VERTS"); bm.to_mesh(o.data); bm.free()

    def _smile(self, name, mat, HR):
        bpy.ops.mesh.primitive_torus_add(major_radius=0.09, minor_radius=0.011, major_segments=32, minor_segments=8)
        o = bpy.context.active_object; o.name = name + "_smile"; o.data.materials.append(mat)
        bm = bmesh.new(); bm.from_mesh(o.data)
        bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > -0.054], context="VERTS"); bm.to_mesh(o.data); bm.free()
        for p in o.data.polygons: p.use_smooth = True
        # stand it on the face: torus in the XY plane -> turn it to the YZ plane, lower arc down, pushed to the skin
        o.parent = self.head; o.rotation_euler = (R(90), 0, R(90)); o.location = (HR * 0.97, 0, -0.02)
        o.scale = (1.0, 1.0, 0.6)
        self.smile = o

    def _mouths(self, name, M, HR):
        """flat mouth shapes, one shown at a time (like a drawn mouth chart): smile, frown, flat, O, laugh, grimace; plus a tear and a sweat drop"""
        red = _mat(name + "_tongue", (0.75, 0.22, 0.2)); blue = _mat(name + "_drop", (0.55, 0.8, 1.0))
        self.mouth = {"smile": self.smile}
        bpy.ops.mesh.primitive_torus_add(major_radius=0.085, minor_radius=0.011, major_segments=32, minor_segments=8)
        o = bpy.context.active_object; o.name = name + "_frown"; o.data.materials.append(M["eye"])
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y < 0.05], context="VERTS"); bm.to_mesh(o.data); bm.free()
        o.parent = self.head; o.rotation_euler = (R(90), 0, R(90)); o.location = (HR * 0.95, 0, -0.125); o.scale = (1.0, 1.0, 0.55); self.mouth["frown"] = o
        self.mouth["flat"] = _obj(name + "_flat", _cyl(0.011, 0.1, 8), M["eye"], self.head, loc=(0.238, 0, -0.07), rot=(R(90), 0, 0), ink=0.0)
        self.mouth["O"] = _obj(name + "_O", _sph(0.042, 20, 10), M["eye"], self.head, loc=(0.229, 0, -0.088), scale=(0.3, 0.75, 1.1), ink=0.0)
        bpy.ops.mesh.primitive_cylinder_add(vertices=32, radius=0.078, depth=0.01)
        o = bpy.context.active_object; o.name = name + "_laugh"; o.data.materials.append(M["eye"])
        bm = bmesh.new(); bm.from_mesh(o.data); bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y > 0.004], context="VERTS"); bm.to_mesh(o.data); bm.free()
        o.parent = self.head; o.rotation_euler = (R(90), 0, R(90)); o.location = (0.236, 0, -0.035); self.mouth["laugh"] = o
        t = _obj(name + "_tongue", _sph(0.026, 16, 8), red, o, loc=(0, -0.058, 0.006), scale=(1.0, 0.45, 0.25), ink=0.0)
        g = _obj(name + "_grim", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["eye"], self.head, loc=(0.234, 0, -0.075), scale=(0.012, 0.12, 0.042), ink=0.0, smooth=False)
        _obj(name + "_teeth", lambda: bpy.ops.mesh.primitive_cube_add(size=1), M["white"], g, loc=(0.4, 0, 0.0), scale=(0.5, 0.86, 0.32), ink=0.0, smooth=False)
        self.mouth["grimace"] = g
        tx, ty, tz = self._on(HR + 0.006, 30, -16)
        self.tear = _obj(name + "_tear", _sph(0.016, 12, 8), blue, self.head, loc=(tx, ty, tz), scale=(0.5, 0.75, 1.3), ink=0.006)
        sx, sy, sz = self._on(HR + 0.01, -58, 2)
        self.sweat = _obj(name + "_sweat", _sph(0.02, 12, 8), blue, self.head, loc=(sx, sy, sz), scale=(0.5, 0.8, 1.35), ink=0.006)
        self.base_scale = {o.name: tuple(o.scale) for o in list(self.mouth.values()) + [self.tear, self.sweat]}

    def show(self, o, on, f):
        bs = self.base_scale[o.name]; o.scale = bs if on else (1e-4, 1e-4, 1e-4); o.keyframe_insert("scale", frame=f)

    # ------------------------------------------------------------------ motion
    def key(self, f):
        for o in self.all:
            if o.type == "EMPTY":
                o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_euler", frame=f)
        for e in self.eyes: e.keyframe_insert("scale", frame=f)

    @staticmethod
    def ik(hip, foot, l1, l2):
        """two-bone IK in the side plane (x forward, z up): returns the thigh and shin angles from straight down (+ = forward)"""
        dx, dz = foot[0] - hip[0], foot[1] - hip[1]; d = min(math.hypot(dx, dz), l1 + l2 - 1e-4)
        base = math.atan2(dx, -dz)
        k = math.acos(max(-1, min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))))
        th = base + k                                    # knee forward
        kx, kz = hip[0] + l1 * math.sin(th), hip[1] - l1 * math.cos(th)
        sh = math.atan2(foot[0] - kx, -(foot[1] - kz))
        return th, sh


def animate(T, frames, fps, path, face_at, gesture=None, blink=(1.3, 3.1, 4.4)):
    """path(t) -> (x, y) ground position; face_at(t) -> yaw (rad) when standing; gesture(t) -> dict of arm overrides.
    Walk built from the guides: stride from the speed, cadence about 1.9 steps a second, planted feet never slide."""
    yaw = None; phase = 0.0; prevp = None; W = 0.0; prev_yaw = None; turnphase = 0.0; yawH = None; lead = 0.0
    for f in frames:
        t = (f - 1) / fps; dt = 1 / fps
        p0 = Vector((*path(t - 0.5 * dt), 0)); p1 = Vector((*path(t + 0.5 * dt), 0)); v = (p1 - p0) / dt; spd = v.length
        tgt = math.atan2(v.y, v.x) if spd > 0.2 else face_at(t)
        if yaw is None: yaw = tgt
        d = (tgt - yaw + math.pi) % (2 * math.pi) - math.pi
        yaw += d * (1 - math.exp(-dt / (0.08 if spd > 0.2 else 0.16)))
        om = 0.0 if prev_yaw is None else (yaw - prev_yaw) / dt; prev_yaw = yaw
        # the head leads a turn: it looks ahead to where the body is going
        lead += (max(-0.5, min(0.5, om * 0.22)) - lead) * (1 - math.exp(-dt / 0.1))
        W += ((1.0 if spd > 0.25 else 0.0) - W) * (1 - math.exp(-dt / 0.15))
        turning = 1.0 if (spd < 0.25 and abs(om) > 0.9) else 0.0
        cad = max(0.95, spd / 1.25)                         # cycles per second (two steps per cycle)
        phase += cad * dt * max(W, 0.0) + 1.6 * dt * turning * (1 - W)
        p = phase % 1.0
        x, y = path(t)
        T.root.location = (x, y, 0); T.root.rotation_euler = (0, 0, yaw)
        # ---- legs: planted foot moves back at the walking speed (no sliding), swing foot arcs forward
        st = 0.6; stride = spd / cad * st if W > 0.05 else 0.0
        bob = -0.028 * W * math.cos(4 * math.pi * (p - 0.09))
        hipz = T.HIP - 0.02 * W + bob - 0.012 * turning * abs(math.sin(2 * math.pi * p))
        T.hips.location = (0, 0.018 * W * math.sin(2 * math.pi * p), hipz)
        T.hips.rotation_euler = (R(2.5) * W * math.sin(2 * math.pi * p), 0, R(9) * W * math.sin(2 * math.pi * p))   # pelvis tilt and turn
        T.torso.rotation_euler = (0, R(3) * W, -R(14) * W * math.sin(2 * math.pi * p))                                 # lean forward a touch, shoulders counter-rotate
        swing = {}
        for side, o in (("L", 0.0), ("R", 0.5)):
            q = (p + o) % 1.0; lift = max(W, turning)
            if q < st:
                u = q / st; fx = (stride / 2 - stride * u) * W; fz = 0.0
                pitch = (R(-14) * (1 - u / 0.12) if u < 0.12 else (R(22) * (u - 0.75) / 0.25 if u > 0.75 else 0.0)) * lift   # heel strike, flat, toe-off
            else:
                u = (q - st) / (1 - st); e = 0.5 - 0.5 * math.cos(math.pi * u)
                fx = (-stride / 2 + stride * e) * W; fz = (0.11 * W + 0.06 * turning) * math.sin(math.pi * u)
                pitch = (R(30) * (1 - u / 0.3) if u < 0.3 else R(-10) * (u - 0.3) / 0.7) * lift
            hip = (0.0, hipz)
            th, sh = T.ik(hip, (fx, fz + T.ANK), T.THIGH, T.SHIN)
            tj, kj, aj = T.leg[side]
            tj.rotation_euler = (0, -th, 0); kj.rotation_euler = (0, -(sh - th), 0); aj.rotation_euler = (0, pitch + sh, 0)   # foot pitch: + = toe down
            swing[side] = th
        # ---- arms: pendulums opposite the legs, elbow bends more on the forward swing, a little out from the coat
        for side, opp, s in (("L", "R", 1), ("R", "L", -1)):
            sj, ej, hj = T.arm[side]
            a = 0.95 * swing[opp] * W
            sj.rotation_euler = (R(7) * s, -a, 0); ej.rotation_euler = (0, -(R(12) + max(0.0, a) * 0.9), 0)
        if gesture:
            g = gesture(t)
            for side, (sr, er) in g.items():
                sj, ej, hj = T.arm[side]; k = sr.pop("k", 1.0)
                cur_s, cur_e = Euler(sj.rotation_euler), Euler(ej.rotation_euler)
                sj.rotation_euler = tuple(cur_s[i] * (1 - k) + sr.get("xyz"[i], cur_s[i]) * k for i in range(3))
                ej.rotation_euler = tuple(cur_e[i] * (1 - k) + er.get("xyz"[i], cur_e[i]) * k for i in range(3))
        # ---- head: leads turns, counters the bob a little
        T.neck.rotation_euler = (0, R(-2) * W, lead * 0.6 - T.torso.rotation_euler.z * 0.6)
        T.head.rotation_euler = (0, R(3) * W * math.cos(4 * math.pi * p), lead * 0.4)
        for e in T.eyes:
            b = min([abs(t - tb) for tb in blink]); e.scale = (1.0, 0.85, 1.25 * (0.12 if b < 0.05 else (0.5 if b < 0.09 else 1.0)))
        T.key(f)
    # smooth curves (bezier) between the per-frame keys are fine; make them linear so nothing overshoots
    for o in T.all:
        ad = o.animation_data
        if ad and ad.action:
            for fc in ad.action.fcurves:
                for kp in fc.keyframe_points: kp.interpolation = "LINEAR"


# ================================================================== acting on the spot: sitting, standing, emotions
# A pose sets the body (sit, lean, head, arms) and the face (brows, eyes, mouth). Numbers ease from one key to the next
# (smoothstep over each key's ease time); the mouth shape, tear and sweat switch at the middle of the ease, like a drawn mouth chart.
# arms: side -> (fwd, out, elbow_fwd, elbow_in) in degrees (fwd: arm forward, out: away from the body, elbow_in: forearm toward the chest)
NEUTRAL = dict(sit=0.0, lean=0.0, hpitch=0.0, hyaw=0.0, hroll=0.0, bounce=0.0, shake=0.0,
               arms={"L": (4, 7, 12, 0), "R": (4, 7, 12, 0)},
               brow_up={1: 0.0, -1: 0.0}, brow_in={1: 0.0, -1: 0.0}, eye_open=1.0, eye_size=1.0, eye_up=0.0, mouth="smile", tear=0, sweat=0, name="neutral")
POSES = {
    "neutral": {},
    "happy": dict(hroll=6, hpitch=-4, arms={"L": (8, 14, 20, 0), "R": (8, 14, 20, 0)}, brow_up={1: 0.012, -1: 0.012}, mouth="smile", eye_size=1.05),
    "laugh": dict(hpitch=-14, lean=-4, bounce=1.0, arms={"L": (28, 8, 95, 35), "R": (28, 8, 95, 35)}, brow_up={1: 0.016, -1: 0.016}, eye_open=0.12, mouth="laugh"),
    "sad": dict(hpitch=18, lean=9, arms={"L": (2, 3, 5, 0), "R": (2, 3, 5, 0)}, brow_up={1: 0.006, -1: 0.006}, brow_in={1: 18, -1: 18}, eye_open=0.62, mouth="frown", tear=1),
    "angry": dict(hpitch=6, lean=8, arms={"L": (10, 22, 70, 28), "R": (10, 22, 70, 28)}, brow_up={1: -0.012, -1: -0.012}, brow_in={1: -24, -1: -24}, eye_open=0.7, mouth="grimace", shake=0.35),
    "surprised": dict(hpitch=-8, lean=-6, arms={"L": (35, 32, 80, 0), "R": (35, 32, 80, 0)}, brow_up={1: 0.03, -1: 0.03}, eye_size=1.35, mouth="O"),
    "scared": dict(hpitch=4, lean=-8, shake=1.0, arms={"L": (62, 14, 95, 30), "R": (62, 14, 95, 30)}, brow_up={1: 0.022, -1: 0.022}, brow_in={1: 20, -1: 20}, eye_size=1.3, mouth="grimace", sweat=1),
    "thinking": dict(hroll=-8, hyaw=-12, hpitch=-6, arms={"L": (25, 4, 75, 60), "R": (52, 10, 128, 22)}, brow_up={1: 0.02, -1: -0.004}, brow_in={1: -6, -1: 10}, eye_up=0.02, mouth="flat"),
    # drama (Dec 22): crying with a hand wiping the eyes, a long relieved exhale, terror, out-of-breath panting
    "cry": dict(hpitch=16, lean=11, arms={"L": (30, 6, 100, 50), "R": (38, 26, 132, 4)}, brow_up={1: 0.01, -1: 0.01}, brow_in={1: 20, -1: 20}, eye_open=0.5, mouth="frown", tear=1),
    "relief": dict(hpitch=-12, lean=-7, arms={"L": (6, 22, 18, 0), "R": (6, 22, 18, 0)}, brow_up={1: 0.01, -1: 0.01}, brow_in={1: 14, -1: 14}, mouth="smile"),
    "terror": dict(hpitch=8, lean=-12, shake=1.4, arms={"L": (72, 26, 112, 34), "R": (72, 26, 112, 34)}, brow_up={1: 0.03, -1: 0.03}, brow_in={1: 22, -1: 22}, eye_size=1.4, mouth="O", sweat=1),
    "pant": dict(lean=20, hpitch=-16, arms={"L": (34, 12, 10, 0), "R": (34, 12, 10, 0)}, brow_in={1: 14, -1: 14}, mouth="O", sweat=1),
}
# breathing per emotion: (breaths per second, depth). Calm is slow and small; fear pants; sadness and relief take deep slow breaths
BREATH = {"neutral": (0.27, 1.0), "happy": (0.33, 1.1), "laugh": (0.5, 1.0), "sad": (0.2, 2.1), "cry": (0.32, 1.7), "angry": (0.5, 2.0),
          "surprised": (0.5, 2.0), "scared": (1.15, 2.3), "terror": (1.5, 2.5), "pant": (1.3, 3.0), "thinking": (0.22, 1.3), "relief": (0.15, 2.8)}


def pose(name, **over):
    p = {k: (dict(v) if isinstance(v, dict) else v) for k, v in NEUTRAL.items()}; p["name"] = name
    for k, v in {**POSES.get(name, {}), **over}.items():
        p[k] = dict(v) if isinstance(v, dict) else v
    return p


def perform(T, frames, fps, at, yaw, keys, chair=None, blink=()):
    """at: (x, y) where he stands; yaw: where he faces (rad); keys: [(t, pose, ease_s)]. chair: local x of the seat's middle
    (behind him) and its height, e.g. (-0.16, 0.45).
    Never a frozen pose (the guides' rules): he always breathes and shifts his weight; every move winds up a little the other way
    first and overshoots before it settles (ease in-out back); the head trails the body and the arms trail a beat (overlap);
    each emotion has its own action while it is held (a bounce, a sigh, a shaking fist, a recoil, a crouch and tremble, a chin tap).
    Sitting lowers the hips back onto the seat over the feet, leaning forward on the way down and up."""
    def sm(u): u = max(0.0, min(1.0, u)); return u * u * (3 - 2 * u)
    def back(u, c1=1.25):
        u = max(0.0, min(1.0, u)); c2 = c1 * 1.525
        return ((2 * u) ** 2 * ((c2 + 1) * 2 * u - c2)) / 2 if u < 0.5 else ((2 * u - 2) ** 2 * ((c2 + 1) * (u * 2 - 2) + c2) + 2) / 2
    def state(t):
        cur = keys[0][1]
        for i in range(1, len(keys)):
            t1, p1, d = keys[i]
            if t < t1: break
            x = (t - t1) / max(d, 1e-3); us, ub = sm(x), back(x); prev = cur; cur = {}
            for k, v in p1.items():
                a = prev[k]; u = us if k == "sit" else ub
                if isinstance(v, dict): cur[k] = {kk: (tuple(a[kk][j] + (v[kk][j] - a[kk][j]) * u for j in range(len(v[kk]))) if isinstance(v[kk], tuple) else a[kk] + (v[kk] - a[kk]) * u) for kk in v}
                elif isinstance(v, str): cur[k] = v if us >= 0.5 else a
                else: cur[k] = a + (v - a) * u
        return cur
    def active(t):
        i = 0
        for j, (t1, _, _) in enumerate(keys):
            if t >= t1: i = j
        return keys[i][1].get("name", "neutral"), t - keys[i][0]
    sx, sz = chair if chair else (-0.16, 0.45)
    TAU = 2 * math.pi
    T._breath = getattr(T, "_breath", {}); bph = 0.0; brate = None; bamp = None; tprev = None
    for f in frames:
        t = (f - 1) / fps; P = state(t); PA = state(max(0.0, t - 0.05)); PH = state(max(0.0, t - 0.09))
        name, tb = active(t); w = sm(tb / 0.35)
        # ---- breathing that shows: rate and depth follow the emotion, eased so the rhythm never jumps; phase integrated
        r0, a0 = BREATH.get(name, BREATH["neutral"]); dt = 1.0 / fps if tprev is None else max(1e-3, t - tprev); tprev = t
        if brate is None: brate, bamp = r0, a0
        brate += (r0 - brate) * min(1.0, dt / 0.5); bamp += (a0 - bamp) * min(1.0, dt / 0.5); bph += TAU * brate * dt
        bb_ = math.sin(bph); BA = bamp * bb_          # + = breathing in
        T._breath[f] = (round(bb_, 3), round(bamp, 3))
        T.root.location = (*at, 0); T.root.rotation_euler = (0, 0, yaw)
        k = sm(P["sit"]); mid = math.sin(math.pi * k); stand = 1 - k
        # ---- always alive: breathing, a slow weight shift, small head drift
        breath = math.sin(TAU * 0.27 * t); sway = math.sin(TAU * 0.3 * t + 0.7)
        # ---- each emotion's own action while it is held
        bz = 0.0; blean = 0.0; broll = 0.0; byaw = 0.0; bpitch = 0.0; arm_extra = {"L": [0, 0, 0, 0], "R": [0, 0, 0, 0]}
        if name == "happy":
            bz += 0.014 * abs(math.sin(TAU * 1.6 * tb)) * w * stand; broll += 5 * math.sin(TAU * 0.8 * tb) * w
        elif name == "laugh":
            blean += 4 * math.sin(TAU * 3.2 * tb) * w; byaw += 6 * math.sin(TAU * 0.9 * tb) * w
        elif name == "sad":
            sigh = math.sin(math.pi * min(1.0, tb / 1.1)); blean -= 5 * sigh * w; bpitch -= 8 * sigh * w; byaw += 5 * math.sin(TAU * 0.35 * tb) * w
            for sd in ("L", "R"): arm_extra[sd][1] += 4 * sigh * w
        elif name == "angry":
            arm_extra["R"][2] += 16 * math.sin(TAU * 3.0 * tb) * w; arm_extra["L"][2] += 10 * math.sin(TAU * 3.0 * tb + 1.6) * w
            blean += 2.5 * math.sin(TAU * 1.5 * tb) * w; bpitch += 3 * math.sin(TAU * 1.5 * tb) * w
        elif name == "surprised":
            hop = math.exp(-((tb - 0.16) / 0.09) ** 2); bz += 0.04 * hop * stand; blean -= 4 * hop; bpitch -= 6 * hop
        elif name == "scared":
            bz -= 0.055 * w * stand; byaw += 8 * math.sin(TAU * 0.6 * tb) * w
        elif name == "cry":   # sobs: bursts of quick shudders in the shoulders and head, the wiping hand rubs the eye
            burst = (0.5 + 0.5 * math.sin(TAU * 0.75 * tb)) ** 3; sob = burst * math.sin(TAU * 6.5 * tb)
            bz += 0.008 * sob * w * stand; bpitch += 4 * sob * w; blean += 2 * sob * w; broll += 3 * math.sin(TAU * 0.4 * tb) * w
            arm_extra["R"][2] += 9 * math.sin(TAU * 2.4 * tb) * w; arm_extra["R"][1] += 3 * math.sin(TAU * 2.4 * tb + 1) * w
        elif name == "relief":   # one long sigh out: the shoulders drop, the head rolls back, then he straightens a little
            sigh = math.sin(math.pi * min(1.0, tb / 1.6)); bz -= 0.025 * sigh * w * stand; bpitch -= 6 * sigh * w; blean += 5 * sigh * w
            for sd in ("L", "R"): arm_extra[sd][1] -= 6 * sigh * w
        elif name == "terror":
            bz -= 0.08 * w * stand; byaw += 12 * math.sin(TAU * 0.9 * tb) * w; bpitch += 4 * math.sin(TAU * 1.3 * tb) * w
        elif name == "pant":
            bz -= 0.04 * w * stand
        elif name == "thinking":
            arm_extra["R"][2] += 7 * (0.5 + 0.5 * math.sin(TAU * 2.2 * tb)) * w; broll += 6 * math.sin(TAU * 0.4 * tb) * w; byaw += 4 * math.sin(TAU * 0.25 * tb) * w
        bounce = P["bounce"] * 0.02 * abs(math.sin(TAU * 3.2 * t)); shake = P["shake"] * 0.006 * math.sin(TAU * 11 * t)
        hipx = sx * k + shake; hipz = T.HIP + (sz + 0.06 - T.HIP) * k - 0.02 * mid + bounce + bz + 0.005 * BA * stand
        T.hips.location = (hipx, 0.009 * sway * stand, hipz); T.hips.rotation_euler = (R(1.5) * sway * stand, 0, R(2) * sway * stand)
        lean = R(P["lean"] + blean) + R(32) * mid - R(4) * k - R(1.5) * BA
        T.torso.rotation_euler = (-R(1.5) * sway * stand, lean, -R(2) * sway * stand)
        for side in ("L", "R"):
            fx = 0.30 * k; th, shn = T.ik((hipx, hipz), (fx, T.ANK), T.THIGH, T.SHIN)
            tj, kj, aj = T.leg[side]
            tj.rotation_euler = (0, -th, 0); kj.rotation_euler = (0, -(shn - th), 0); aj.rotation_euler = (0, shn, 0)
        for side, sg in (("L", 1), ("R", -1)):
            fw, out, ef, ei = PA["arms"][side]; ex = arm_extra[side]; sj, ej, hj = T.arm[side]
            fw += 25 * mid + 2.0 * BA + ex[0]; out += ex[1] + 2.4 * BA; ef += ex[2]; ei += ex[3]
            sj.rotation_euler = (R(out) * sg, -R(fw), 0); ej.rotation_euler = (-R(ei) * sg, -R(ef), 0)
        hr, hp, hy = PH["hroll"] + broll, PH["hpitch"] + bpitch + 1.5 * math.sin(TAU * 0.21 * t + 1) - 2.4 * BA, PH["hyaw"] + byaw
        T.neck.rotation_euler = (R(hr) * 0.5, R(hp) * 0.5 - lean * 0.4, R(hy) * 0.5)
        T.head.rotation_euler = (R(hr) * 0.5, R(hp) * 0.5, R(hy) * 0.5)
        # modelled face (hidden when the drawn 2D head is used)
        for s_ in (1, -1):
            pv, b, base = T.brows[s_]
            pv.location = (base[0], base[1], base[2] + P["brow_up"][s_]); b.rotation_euler = (R(90) - R(P["brow_in"][s_]) * s_, 0, 0)
        bl = min([abs(t - tb_) for tb_ in blink] + [9])
        lid = 0.12 if bl < 0.05 else (0.5 if bl < 0.09 else 1.0)
        for i, e in enumerate(T.eyes):
            x0, y0, z0 = T.eye0[i]; e.location = (x0, y0, z0 + P["eye_up"])
            sz_ = P["eye_size"]; e.scale = (1.0, 0.85 * sz_, 1.25 * sz_ * P["eye_open"] * lid)
        for nm, o in T.mouth.items(): T.show(o, nm == P["mouth"], f)
        T.show(T.tear, P["tear"] > 0.5, f); T.show(T.sweat, P["sweat"] > 0.5, f)
        for s_ in (1, -1):
            T.brows[s_][0].keyframe_insert("location", frame=f); T.brows[s_][1].keyframe_insert("rotation_euler", frame=f)
        for e in T.eyes: e.keyframe_insert("location", frame=f)
        T.key(f)
    for o in T.all + list(T.mouth.values()) + [T.tear, T.sweat] + [b for _, b, _ in T.brows.values()]:
        ad = o.animation_data
        if ad and ad.action:
            for fc in ad.action.fcurves:
                const = fc.data_path == "scale" and (o in T.mouth.values() or o in (T.tear, T.sweat))
                for kp in fc.keyframe_points: kp.interpolation = "CONSTANT" if const else "LINEAR"


# ================================================================== the drawn 2D head on the 3D body
HEAD_PARTS = ("_neckm", "_skull", "_hair", "_eye", "_glint", "_brow", "_smile", "_frown", "_flat", "_O", "_laugh", "_tongue", "_grim", "_teeth",
              "_tear", "_sweat", "_cap", "_band", "_visor")
K_UNIT = 0.245 / 23          # metres per drawing unit (the drawn head's radius is 23 units, the 3D head's 0.245 m)
BOX = (-49, 47, -20, 74)     # the drawn head's box around the neck point, in drawing units (l, r, b, t); the drawn neck reaches 18 units down, into the collar


def head_angles(T, cam, frames, path_json):
    """for each frame: the head's angle to the camera (0 = facing it, + toward screen right), as the 2D drawing needs it.
    Also writes the body's breathing (<path>_br.json: frame -> [in/out -1..1, depth]) so the drawn face breathes with it."""
    import json
    br = getattr(T, "_breath", None)
    if br: json.dump({f: br[f] for f in frames if f in br}, open(path_json.replace(".json", "_br.json"), "w"))
    sc = bpy.context.scene; out = {}
    for f in frames:
        sc.frame_set(f); m = T.head.matrix_world; hp = m.translation; cp = cam.matrix_world.translation
        fw = (m.to_3x3() @ Vector((1, 0, 0))); hv = Vector((fw.x, fw.y)); hv = hv.normalized() if hv.length > 1e-6 else Vector((1, 0))
        dd = cp - hp; a = math.atan2(dd.x, -dd.y); right = Vector((math.cos(a), math.sin(a))); tc = Vector((dd.x, dd.y)).normalized()
        out[f] = round(math.atan2(hv.dot(right), hv.dot(tc)), 4)
    json.dump(out, open(path_json, "w"))


CARD_PITCH = 0.25   # how much the head card tips up or down toward the camera (1 = fully, the old way)


def face_card(T, cam, frames, png_dir, name="headcard", fwd=0.03):
    """hide the modelled head and put the drawn 2D head on a card that always faces the camera, on the 3D head's position,
    turned with the head's roll (a head tilt)"""
    from mathutils import Quaternion
    for o in T.all:
        if any(p in o.name for p in HEAD_PARTS): o.hide_render = True
    for o in list(T.mouth.values()) + [T.tear, T.sweat]:
        o.hide_render = True
        for c in o.children: c.hide_render = True
    l, r, b, t = BOX; w, h = (r - l) * K_UNIT, (t - b) * K_UNIT
    bpy.ops.mesh.primitive_plane_add(size=1); o = bpy.context.active_object; o.name = name; o.scale = (w, h, 1)
    files = sorted(x for x in os.listdir(png_dir) if x.endswith(".png"))
    img = bpy.data.images.load(os.path.join(png_dir, files[0])); img.source = "SEQUENCE"
    m = bpy.data.materials.new(name); m.use_nodes = True; n, lk = m.node_tree.nodes, m.node_tree.links
    for x in list(n): n.remove(x)
    out = n.new("ShaderNodeOutputMaterial"); tx = n.new("ShaderNodeTexImage"); tx.image = img; tx.interpolation = "Cubic"
    last = int("".join(ch for ch in files[-1] if ch.isdigit()))   # files are named by the scene frame number
    iu = tx.image_user; iu.frame_duration = last; iu.frame_start = 1; iu.frame_offset = 0; iu.use_auto_refresh = True
    em = n.new("ShaderNodeEmission"); tr = n.new("ShaderNodeBsdfTransparent"); mx = n.new("ShaderNodeMixShader")
    lk.new(tx.outputs["Color"], em.inputs["Color"]); lk.new(tx.outputs["Alpha"], mx.inputs[0]); lk.new(tr.outputs[0], mx.inputs[1]); lk.new(em.outputs[0], mx.inputs[2])
    lk.new(mx.outputs[0], out.inputs[0]); m.blend_method = "HASHED"; o.data.materials.append(m); o.visible_shadow = True
    # the box's centre sits (l+r)/2 across and (b+t)/2 up from the neck point; the drawn head's centre is 26 units above the neck
    up_off = ((b + t) / 2 - 26) * K_UNIT
    sc = bpy.context.scene; prevq = None
    o.rotation_mode = "QUATERNION"
    for f in frames:
        sc.frame_set(f); mw = T.head.matrix_world; hp = mw.translation.copy(); cp = cam.matrix_world.translation
        d = (cp - hp); d.z *= CARD_PITCH; d = d.normalized(); q = d.to_track_quat("Z", "Y")   # the card stays near upright: tipping it toward a high camera brought the drawn neck out in front of the collar
        cr = cam.matrix_world.to_3x3() @ Vector((1, 0, 0)); cu = cam.matrix_world.to_3x3() @ Vector((0, 1, 0))
        hu = mw.to_3x3() @ Vector((0, 0, 1)); roll = math.atan2(hu.dot(cr), hu.dot(cu))
        q = q @ Quaternion((0, 0, 1), -roll)
        if prevq is not None and q.dot(prevq) < 0: q.negate()
        prevq = q.copy()
        o.rotation_quaternion = q; o.location = hp + (q @ Vector((0, 1, 0))) * up_off + d * fwd
        o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_quaternion", frame=f)
    return o
