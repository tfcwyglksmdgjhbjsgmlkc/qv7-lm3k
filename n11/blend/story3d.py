"""The episode's people on the kit's 3D body (drawn flat, with the drawn 2D head): their clothes, their props (a rifle, a paper)
and the arm poses the story needs (attention, salute, rifle at the ready, holding out the rifle, reading, hands up...)."""
import bpy, math
from mathutils import Vector, Matrix, Quaternion
from toon3d import Toon, _mat, _obj, _cyl, R, pose, POSES, NEUTRAL

# ---------------------------------------------------------------- clothes (linear colours; the drawn heads come from cast.mjs)
KINDS = {
    "soldier": dict(),
    "soldier_old": dict(col=dict(coat=(0.17, 0.155, 0.075), coatD=(0.09, 0.08, 0.04), trousers=(0.15, 0.135, 0.065), puttee=(0.22, 0.2, 0.11))),
    "officer": dict(col=dict(coat=(0.13, 0.12, 0.055), coatD=(0.06, 0.055, 0.025), trousers=(0.12, 0.11, 0.05), puttee=(0.05, 0.03, 0.02),
                             button=(0.62, 0.42, 0.1))),
    "officer_old": dict(plain=True, tie=True, col=dict(coat=(0.05, 0.05, 0.06), coatD=(0.025, 0.025, 0.03), trousers=(0.045, 0.045, 0.055),
                                                       button=(0.02, 0.02, 0.02), shoes=(0.02, 0.02, 0.02))),
    "backpacker": dict(plain=True, col=dict(coat=(0.6, 0.11, 0.025), coatD=(0.36, 0.05, 0.012), trousers=(0.04, 0.075, 0.16),
                                            button=(0.3, 0.04, 0.01), shoes=(0.2, 0.09, 0.03))),
}


def person(name, kind):
    return Toon(name, **KINDS[kind])


# ---------------------------------------------------------------- arm poses: side -> (fwd, out, elbow_fwd, elbow_in), degrees
ARMS = {
    "att":     {"L": (0, 5, 4, 0), "R": (0, 5, 4, 0)},
    "salute":  {"L": (0, 5, 4, 0), "R": (40, 62, 150, 75)},
    "ready":   {"L": (52, 4, 55, 30), "R": (18, 14, 72, 40)},
    "holdout": {"L": (68, 6, 18, 30), "R": (68, 6, 18, 30)},
    "read":    {"L": (40, 8, 80, 45), "R": (40, 8, 80, 45)},
    "lap":     {"L": (12, 8, 40, 30), "R": (12, 8, 40, 30)},
    "handsup": {"L": (30, 55, 120, 0), "R": (30, 55, 120, 0)},
    "open":    {"L": (25, 18, 60, 8), "R": (25, 18, 60, 8)},
    "point":   {"L": (2, 5, 8, 0), "R": (82, 10, 8, 0)},
    "reach":   {"L": (2, 5, 8, 0), "R": (150, 12, 12, 0)},
    "toss":    {"L": (12, 8, 40, 30), "R": (55, 18, 15, 0)},
    "fist":    {"L": (4, 7, 12, 0), "R": (20, 12, 95, 35)},
}
POSES["thinking"]["arms"] = {"L": (25, 4, 75, 60), "R": (38, 26, 132, 4)}   # the chin hand comes up from the side, not across the chest


def P(emotion="neutral", arms=None, **over):
    p = pose(emotion, **over)
    if arms: p["arms"] = {k: tuple(v) for k, v in ARMS[arms].items()}
    return p


# ---------------------------------------------------------------- props
def _box(name, size, mat, parent, loc=(0, 0, 0), rot=(0, 0, 0), ink=0.01):
    return _obj(name, lambda: bpy.ops.mesh.primitive_cube_add(size=1), mat, parent, loc=loc, rot=rot, scale=size, ink=ink, smooth=False)


def rifle(name):
    """a bolt-action rifle about 1.1 m long, along +x from the grip (x = 0 is where the trigger hand holds it)"""
    root = bpy.data.objects.new(name, None); bpy.context.scene.collection.objects.link(root); root.rotation_mode = "QUATERNION"
    wood = _mat(name + "_wood", (0.22, 0.1, 0.035)); steel = _mat(name + "_steel", (0.025, 0.025, 0.03))
    _box(name + "_butt", (0.3, 0.035, 0.085), wood, root, loc=(-0.2, 0, -0.025), rot=(0, R(-6), 0))
    _box(name + "_stock", (0.56, 0.032, 0.045), wood, root, loc=(0.25, 0, 0.0))
    _obj(name + "_barrel", _cyl(0.011, 0.4, 10), steel, root, loc=(0.7, 0, 0.012), rot=(0, R(90), 0), ink=0.008)
    _obj(name + "_bolt", _cyl(0.008, 0.06, 8), steel, root, loc=(0.05, -0.035, 0.03), rot=(R(90), 0, 0), ink=0.006)
    return root


def paper(name, hand, col=(0.85, 0.82, 0.72)):
    """a sheet of paper held up in one hand, facing the holder"""
    m = _mat(name + "_m", col)
    return _box(name, (0.004, 0.17, 0.22), m, hand, loc=(0.03, 0.0, -0.08), rot=(0, 0, 0), ink=0.006)


def _sm(u): u = max(0.0, min(1.0, u)); return u * u * (3 - 2 * u)


def hold(T, prop, frames, fps, keys, back=None, world=None, grip=0.03):
    """place a two-handed prop every frame (keyframed). keys: [(t, mode, ease_s)], mode 'hands' (gripped at the right hand,
    pointing at the left), 'back' (slung across his back) or 'world' (resting where `world` says). Moves blend smoothly."""
    sc = bpy.context.scene
    if back is None:   # slung across the back: barrel up behind the right shoulder, butt behind the left hip
        dq = Vector((-0.1, -0.55, 0.83)).normalized().to_track_quat("X", "Z")
        back = Matrix.Translation((-0.205, 0, 0.32)) @ dq.to_matrix().to_4x4() @ Matrix.Translation((-0.27, 0, 0))
    def mat(mode):
        if mode == "hands":
            hr = T.arm["R"][2].matrix_world @ Vector((0, 0, -0.03)); hl = T.arm["L"][2].matrix_world @ Vector((0, 0, -0.03))
            d = (hl - hr); d = d.normalized() if d.length > 1e-4 else Vector((1, 0, 0))
            q = d.to_track_quat("X", "Z"); return Matrix.Translation(hr - d * grip) @ q.to_matrix().to_4x4()
        if mode == "handR":
            return T.arm["R"][2].matrix_world @ Matrix.Translation((0.03, 0.0, -0.08))
        if mode == "back":
            return T.torso.matrix_world @ back
        return world
    def state(t):
        cur = keys[0][1]; prev = cur; u = 1.0
        for t1, m, d in keys[1:]:
            if t < t1: break
            prev, cur = cur, m; u = _sm((t - t1) / max(d, 1e-3))
        return prev, cur, u
    prevq = None
    for f in frames:
        sc.frame_set(f); t = (f - 1) / fps; a, b, u = state(t)
        ma, mb = mat(a), mat(b)
        la, qa = ma.to_translation(), ma.to_quaternion(); lb, qb = mb.to_translation(), mb.to_quaternion()
        if qa.dot(qb) < 0: qb.negate()
        q = qa.slerp(qb, u); l = la.lerp(lb, u)
        if prevq is not None and q.dot(prevq) < 0: q.negate()
        prevq = q.copy()
        prop.location = l; prop.rotation_quaternion = q
        prop.keyframe_insert("location", frame=f); prop.keyframe_insert("rotation_quaternion", frame=f)
    for fc in prop.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = "LINEAR"


def show_between(o, t0, t1, frames, fps):
    """a prop that is there only from t0 to t1 (shown at full size, otherwise shrunk to nothing), switched on whole frames"""
    base = tuple(o.scale)
    for f in frames:
        t = (f - 1) / fps; on = t0 <= t < t1
        o.scale = base if on else (1e-4, 1e-4, 1e-4); o.keyframe_insert("scale", frame=f)
    for fc in o.animation_data.action.fcurves:
        for kp in fc.keyframe_points: kp.interpolation = "CONSTANT"


def facing(a, b, toward_cam=0.0):
    """yaw (rad) for someone at a looking at b, turned toward_cam radians (positive = counter-clockwise)"""
    return math.atan2(b[1] - a[1], b[0] - a[0]) + toward_cam


# ---------------------------------------------------------------- hand targets: solve the arm angles that put the hand where a pose needs it
def _hand_pos(side, a):
    fw, out, ef, ei = a; sg = 1 if side == "L" else -1
    from mathutils import Euler
    rs = Euler((R(out) * sg, -R(fw), 0)).to_matrix(); re = Euler((-R(ei) * sg, -R(ef), 0)).to_matrix()
    sh = Vector((0, 0.185 * sg, 0.43)); el = sh + rs @ Vector((0, 0, -Toon.UPPER))
    return el, el + rs @ re @ Vector((0, 0, -Toon.FORE - 0.03))


def solve_arm(side, target, hint=(20, 10, 60, 10), elbow=None):
    """arm angles (fwd, out, elbow_fwd, elbow_in) that put the hand on target (torso space: x forward, y left, z up), close to the hint,
    with the elbow kept outside the body"""
    import random
    tg = Vector(target); rng = random.Random(7)
    def cost(a):
        el, h = _hand_pos(side, a)
        c = (h - tg).length ** 2 * 400
        if elbow is not None: c += (el - Vector(elbow)).length ** 2 * 60
        if a[1] > 110: c += (a[1] - 110) * 0.05
        c += 0.00002 * sum((a[i] - hint[i]) ** 2 for i in range(4))
        rin = math.hypot(el.x / 0.82, el.y) if -0.05 < el.z < 0.5 else 1
        if rin < 0.22: c += (0.22 - rin) * 60
        if not (0 <= a[2] <= 165): c += 5
        return c
    best = list(hint); bc = cost(best)
    for step in (30, 15, 8, 4, 2, 1, 0.5):
        for _ in range(60):
            cand = [best[i] + rng.uniform(-step, step) for i in range(4)]
            cc = cost(cand)
            if cc < bc: best, bc = cand, cc
    return tuple(round(x, 1) for x in best)


def reach(**sides):
    """{'L': (target, hint), 'R': ...} -> an arms dict for a pose"""
    out = {}
    for side, v in sides.items(): out[side] = solve_arm(side, *v)
    return out


ARMS["salute"] = {"L": (0, 5, 4, 0), "R": solve_arm("R", (0.2, -0.2, 0.79), (30, 70, 140, 40), (0.1, -0.42, 0.47))}
ARMS["read"] = reach(L=((0.3, 0.08, 0.47), (40, 8, 80, 45)), R=((0.3, -0.08, 0.47), (40, 8, 80, 45)))
ARMS["handsup"] = reach(L=((0.08, 0.36, 0.86), (20, 50, 120, 0), (0.02, 0.42, 0.42)), R=((0.08, -0.36, 0.86), (20, 50, 120, 0), (0.02, -0.42, 0.42)))
ARMS["holdout"] = reach(L=((0.44, 0.17, 0.36), (60, 6, 20, 20)), R=((0.44, -0.17, 0.36), (60, 6, 20, 20)))
ARMS["ready"] = reach(L=((0.36, 0.06, 0.38), (52, 4, 55, 30)), R=((0.2, -0.14, 0.17), (18, 14, 72, 40)))


def free_paper(name, col=(0.85, 0.82, 0.72)):
    """a sheet of paper that is not parented (moved with hold(..., 'handR' / 'world'))"""
    o = _box(name, (0.004, 0.17, 0.22), _mat(name + "_m", col), None)
    o.rotation_mode = "QUATERNION"; return o


def scale_keys(o, frames, fps, keys):
    """keys: [(t, factor, ease_s)] on the object's own size; factor 0 = gone (switched at once, never shrinking into view)"""
    base = Vector(o.scale)
    def at(t):
        i = 0
        for j, k in enumerate(keys):
            if t >= k[0]: i = j
        cur = keys[i][1]
        if i == 0: return cur
        prev, t1, d = keys[i - 1][1], keys[i][0], keys[i][2]
        if cur == 0 or prev == 0 or d <= 0: return cur
        u = _sm((t - t1) / d)
        if isinstance(cur, tuple) or isinstance(prev, tuple):
            c = cur if isinstance(cur, tuple) else (cur,) * 3; p_ = prev if isinstance(prev, tuple) else (prev,) * 3
            return [p_[k] + (c[k] - p_[k]) * u for k in range(3)]
        return prev + (cur - prev) * u
    for f in frames:
        v = at((f - 1) / fps)
        if v == 0: o.scale = (1e-4, 1e-4, 1e-4)
        elif isinstance(v, (list, tuple)): o.scale = (base.x * v[0], base.y * v[1], base.z * v[2])
        else: o.scale = base * v
        o.keyframe_insert("scale", frame=f)
    for fc in o.animation_data.action.fcurves:
        if fc.data_path == "scale":
            for kp in fc.keyframe_points: kp.interpolation = "CONSTANT"


def gesture_from(arms):
    """animate()'s gesture override from an arms dict (so a walker can carry a rifle at the ready)"""
    def g(t):
        out = {}
        for side, (fw, outa, ef, ei) in arms.items():
            sg = 1 if side == "L" else -1
            out[side] = ({"x": R(outa) * sg, "y": -R(fw), "z": 0.0, "k": 1.0}, {"x": -R(ei) * sg, "y": -R(ef), "z": 0.0})
        return out
    return g


def finish(name, people, props_bake=()):
    """people: [(Toon, track)]. HEADPASS=1: write each head's angle to the camera and stop. Otherwise put the drawn heads on,
    bake the cloth of everyone and save <name>.blend (STILLS="t,t,..." renders test stills instead)."""
    import os, sys
    from toon3d import head_angles, face_card
    CJ = os.environ["CJ"]; sc = bpy.context.scene; cam = sc.camera; FR = range(sc.frame_start, sc.frame_end + 1)
    stills = os.environ.get("SHOTS")
    if os.environ.get("HEADPASS"):
        for T, tr in people: head_angles(T, cam, FR, f"{CJ}/char/heads_{tr}.json")
        print("head angles written"); sys.exit(0)
    for T, tr in people: face_card(T, cam, FR, f"{CJ}/char/frames/head_{tr}", name="hc_" + tr)
    path = f"{CJ}/blend/{name}.blend"
    for T, tr in people:
        pc = T.skirt.modifiers["cloth"].point_cache; pc.frame_start = sc.frame_start; pc.frame_end = sc.frame_end
    bpy.ops.wm.save_as_mainfile(filepath=path)
    with bpy.context.temp_override(scene=sc):
        bpy.ops.ptcache.bake_all(bake=True)
    bpy.ops.wm.save_as_mainfile(filepath=path); print("cloth baked, saved", path)
    if stills:
        from lib import F
        os.makedirs(f"{CJ}/test/{name}", exist_ok=True)
        for tt in stills.split(","):
            sc.frame_set(F(float(tt))); sc.render.filepath = f"{CJ}/test/{name}/t{float(tt):05.2f}.png"; bpy.ops.render.render(write_still=True)

ARMS["aim"] = reach(L=((0.55, -0.02, 0.47), (60, -4, 20, 20)), R=((0.2, -0.14, 0.45), (30, 20, 110, 40)))   # rifle at the shoulder, pointing ahead


def muzzle_flash(gun, times, fps):
    """a bright flash at the muzzle and a burst of light on each shot, two frames long"""
    from lib import F
    bpy.ops.mesh.primitive_cone_add(vertices=8, radius1=0.07, radius2=0.0, depth=0.28); o = bpy.context.active_object
    o.name = gun.name + "_flashm"; o.data.materials.append(_glow(gun.name + "_glow", (1.0, 0.7, 0.25), 25.0)); o.parent = gun
    o.location = (1.06, 0, 0.012); o.rotation_euler = (0, R(90), 0); o.visible_shadow = False
    L = bpy.data.lights.new(gun.name + "_flashl", "POINT"); L.color = (1.0, 0.7, 0.35); L.shadow_soft_size = 0.05
    lo = bpy.data.objects.new(gun.name + "_flashl", L); bpy.context.scene.collection.objects.link(lo); lo.parent = gun; lo.location = (1.0, 0, 0.05)
    on = set()
    for t in times: on |= {F(t), F(t) + 1}
    sc = bpy.context.scene
    for f in range(sc.frame_start, sc.frame_end + 1):
        k = f in on; o.scale = (1, 1, 1) if k else (1e-4, 1e-4, 1e-4); o.keyframe_insert("scale", frame=f)
        L.energy = (900 if f in {F(t) for t in times} else 350) if k else 0.0; L.keyframe_insert("energy", frame=f)
    for fc in list(o.animation_data.action.fcurves) + list(L.animation_data.action.fcurves):
        for kp in fc.keyframe_points: kp.interpolation = "CONSTANT"


def _glow(name, col, strength):
    m = bpy.data.materials.new(name); m.use_nodes = True; n = m.node_tree.nodes; l = m.node_tree.links
    for x in list(n): n.remove(x)
    e = n.new("ShaderNodeEmission"); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = strength
    out = n.new("ShaderNodeOutputMaterial"); l.new(e.outputs[0], out.inputs[0]); return m


# ---------------------------------------------------------------- one continuous take: scenes join inside fast camera whips
def whip_out(K, t1, vec, d=0.3):
    """the scene's last key holds until t1-d, then the camera whips: aim moves by vec at the seam and keeps going after it"""
    last = K[-1]; base = (t1 - d, *last[1:])
    t, cp, ap, fp, *rest = last
    vec = Vector(vec)
    K[-1] = base
    K.append((t1, cp, ap + vec, fp, *rest)); K.append((t1 + d, cp, ap + vec * 2, fp, *rest))
    return K


def whip_in(K, t0, vec, d=0.3):
    """the scene starts mid-whip: aim arrives from -vec, still moving the same way, and settles on the first key by t0+d"""
    first = K[0]; t, cp, ap, fp, *rest = first; vec = Vector(vec)
    K[0] = (t0 + d, *first[1:])
    return [(t0 - d, cp, ap - vec * 2, fp, *rest), (t0, cp, ap - vec, fp, *rest)] + K


def right_of(cam_pos, aim):
    f = Vector((aim[0] - cam_pos[0], aim[1] - cam_pos[1])).normalized(); return Vector((f.y, -f.x, 0))
