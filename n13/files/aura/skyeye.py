"""headphones that slide off the ears (crown=dict(off=0..1)) and the thing that sleeps behind the sky (aura: eye 0..1 how far it is open, look -1..1)."""
import math, os
import bpy
import numpy as np
import gearlib as G
from people import tube
cos, sin, rad = math.cos, math.sin, math.radians


class Phones:
    def __init__(self, who, rig, glow):
        k = G.Gear("phones"); self.root = k.root; self.head = rig["parts"]["Head"]; tr, bl = who + ":trim", who + ":black"
        for s in (-1, 1):
            k.cyl(.35, .22, (s * .95, 0, 0), tr, rot=(0, 90, 0), rough=.25, bevel=.06); k.cyl(.30, .12, (s * .82, 0, 0), bl, rot=(0, 90, 0), rough=.7)
            for a in range(0, 360, 30): tube(k, [(s * 1.07, .22 * cos(rad(a)), .22 * sin(rad(a))), (s * 1.07, .22 * cos(rad(a + 30)), .22 * sin(rad(a + 30)))], .026, .026, glow, n=1, emit=2.4)
        tube(k, [(cos(rad(a)) * .95, 0, .04 + sin(rad(a)) * 1.0) for a in range(0, 181, 18)], .085, .085, tr, .3, n=2)
        self.obs = list(self.root.children_recursive); self.root.parent = self.head

    def set(self, st, vis):
        u = max(0, min(1, st.get("off", 0))); a = u * u * (3 - 2 * u)
        self.root.location = (0, -.02 + .30 * a, .04 - .50 * a); self.root.rotation_euler = (rad(78 * a), 0, 0); g = 1 + .10 * sin(math.pi * u) + .13 * a; self.root.scale = (g, g, g)
        for o in self.obs: o.hide_render = not vis


def iris(n=1024):
    """The picture of the eye: fire threads round a black pupil."""
    y, x = np.mgrid[-1:1:n * 1j, -1:1:n * 1j]; r, t = np.hypot(x, y), np.arctan2(y, x); R = np.random.RandomState(3)
    f = sum(np.sin(t * k + R.rand() * 6.3 + r * R.uniform(-5, 5)) * R.uniform(.4, 1) for k in (23, 41, 67, 97, 131, 180)) / 3.2; f = np.clip(.5 + .5 * f, 0, 1)
    body = np.clip((r - .30) / .05, 0, 1) * np.clip((.80 - r) / .05, 0, 1); ring = np.exp(-((r - .36) / .05) ** 2); edge = np.exp(-((r - .78) / .035) ** 2); white = np.clip((r - .84) / .25, 0, 1) * .05
    rgb = np.stack([body * (.35 + .9 * f) + ring * 1.3 + white * 1.2, body * (.08 + .50 * f ** 1.6) + ring * .95 + white * .7, body * (.01 + .10 * f ** 3) + ring * .5 + white * 1.4], -1) * (1 - .6 * edge[..., None])
    gl = np.exp(-(((x + .30) / .09) ** 2 + ((y - .32) / .13) ** 2)); return np.clip(rgb + gl[..., None], 0, 1)


class Eye:
    def __init__(self):
        im = bpy.data.images.new("iris", 1024, 1024); p = np.ones((1024, 1024, 4), np.float32); p[..., :3] = iris(); im.pixels.foreach_set(p.ravel()); im.pack()
        m = bpy.data.materials.new("skyeye"); m.use_nodes = True; m["no_haze"] = True; m.surface_render_method = "BLENDED"; nt = m.node_tree; nt.nodes.clear(); N, L = nt.nodes.new, nt.links.new
        def M(op, a, b=0.0, clamp=False):
            n = N("ShaderNodeMath"); n.operation = op; n.use_clamp = clamp
            for i, v in enumerate((a, b)): L(v, n.inputs[i]) if not isinstance(v, (int, float)) else setattr(n.inputs[i], "default_value", v)
            return n.outputs[0]
        def V(): n = N("ShaderNodeValue"); return n.outputs[0]
        self.open, self.look = V(), V(); sp = N("ShaderNodeSeparateXYZ"); L(N("ShaderNodeTexCoord").outputs["Object"], sp.inputs[0]); x, y = sp.outputs[0], sp.outputs[1]
        lid = M("MULTIPLY", M("SUBTRACT", 1, M("POWER", M("ABSOLUTE", M("DIVIDE", x, 1.95)), 1.7)), M("MULTIPLY", self.open, 1.0)); d = M("SUBTRACT", lid, M("ABSOLUTE", y))          # > 0 inside the eye
        inside = M("MULTIPLY", d, 26, True); glow = M("MULTIPLY", M("POWER", M("SUBTRACT", 1, M("MULTIPLY", M("ABSOLUTE", d), 3.6, True), True), 4), M("MULTIPLY", self.open, 6, True))
        side = M("SUBTRACT", 1, M("POWER", M("ABSOLUTE", M("DIVIDE", x, 2.1)), 6), True); glow = M("MULTIPLY", glow, side)
        cb = N("ShaderNodeCombineXYZ"); L(M("ADD", M("MULTIPLY", M("SUBTRACT", x, self.look), .5), .5), cb.inputs[0]); L(M("ADD", M("MULTIPLY", y, .5), .5), cb.inputs[1])
        tx = N("ShaderNodeTexImage"); tx.image = im; tx.extension = "EXTEND"; L(cb.outputs[0], tx.inputs[0]); sh = N("ShaderNodeMix"); sh.data_type = "RGBA"; sh.inputs[6].default_value = (1, .42, .06, 1); L(inside, sh.inputs[0]); L(tx.outputs[0], sh.inputs[7])
        ad = N("ShaderNodeMix"); ad.data_type = "RGBA"; ad.blend_type = "ADD"; L(M("MULTIPLY", glow, .9), ad.inputs[0]); L(sh.outputs[2], ad.inputs[6]); ad.inputs[7].default_value = (1, .55, .12, 1)
        e = N("ShaderNodeEmission"); e.inputs[1].default_value = 1.9; L(ad.outputs[2], e.inputs[0]); tr = N("ShaderNodeBsdfTransparent"); mx = N("ShaderNodeMixShader"); L(M("ADD", inside, glow, True), mx.inputs[0]); L(tr.outputs[0], mx.inputs[1]); L(e.outputs[0], mx.inputs[2]); o = N("ShaderNodeOutputMaterial"); L(mx.outputs[0], o.inputs[0])
        me = bpy.data.meshes.new("skyeye"); me.from_pydata([(-2.3, -1.3, 0), (2.3, -1.3, 0), (2.3, 1.3, 0), (-2.3, 1.3, 0)], [], [(0, 1, 2, 3)]); me.materials.append(m); self.ob = bpy.data.objects.new("skyeye", me); bpy.context.scene.collection.objects.link(self.ob); self.ob.visible_shadow = False
        q = rad(30); D = 280; self.ob.location = (0, 6 - cos(q) * D, sin(q) * D); self.ob.scale = (66, 66, 66); self.ob.rotation_euler = (rad(90) - q, 0, rad(180))          # above the army, looks down at the hero

    def set(self, a): u = a.get("eye", 0); self.ob.hide_render = u <= .004; self.open.default_value = u; self.look.default_value = a.get("look", 0)
