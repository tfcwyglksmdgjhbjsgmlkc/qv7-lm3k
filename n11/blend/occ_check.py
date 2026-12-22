"""Set-in-the-way and framing check for a saved scene: python occ_check.py SCENE [STEP]
For every STEP-th frame, each character's feet, hips and head that the camera sees: a ray from the camera must reach it
without hitting the set (another character in front is fine), and a character whose body is in frame must not have its head
or feet cut off at a side edge. Prints one line per problem stretch."""
import bpy, sys, os
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view
name = sys.argv[-2] if sys.argv[-1].isdigit() else sys.argv[-1]; STEP = int(sys.argv[-1]) if sys.argv[-1].isdigit() else 2
CJ = os.environ.get("CJ", "/home/user/cj"); FPS = int(os.environ.get("FPS", 20))
bpy.ops.wm.open_mainfile(filepath=f"{CJ}/blend/{name}.blend"); sc = bpy.context.scene; cam = sc.camera
r = sc.render; r.resolution_x, r.resolution_y = 1080, 1920   # portrait, as delivered
people = sorted({o.name.rsplit("_", 1)[0] for o in bpy.data.objects if o.name.endswith("_hips")})
IGN = ("rain", "mist", "fog", "cloud", "hc_", "spark", "bolt", "flash")
probs = {}
for f in range(sc.frame_start, sc.frame_end + 1, STEP):
    sc.frame_set(f); dg = bpy.context.evaluated_depsgraph_get(); cp = cam.matrix_world.translation.copy(); t = (f - 1) / FPS
    for p in people:
        pts = {k: bpy.data.objects[f"{p}_{k}"].matrix_world.translation.copy() for k in ("ankleL", "ankleR", "hips", "head") if f"{p}_{k}" in bpy.data.objects}
        if "head" in pts: pts["head"] = pts["head"] + Vector((0, 0, 0.25))
        vis = {k: world_to_camera_view(sc, cam, v) for k, v in pts.items()}
        inview = {k: 0 <= v.x <= 1 and 0 <= v.y <= 1 and v.z > 0 for k, v in vis.items()}
        if not inview.get("hips"): continue
        for k, v in pts.items():
            if not inview[k]: continue
            d = v - cp; hit, loc, nor, idx, obj, mat = sc.ray_cast(dg, cp, d.normalized(), distance=max(0.0, d.length - 0.35))
            if hit and not any(obj.name.startswith(q + "_") for q in people) and not obj.name.lower().startswith(IGN):
                probs.setdefault((p, "hidden by " + obj.name), []).append(t)
        for k in ("head", "ankleL"):
            if k in vis and vis[k].z > 0 and (vis[k].x < 0.03 or vis[k].x > 0.97) and 0 <= vis[k].y <= 1:
                probs.setdefault((p, k + " at the side edge"), []).append(t)
for (p, what), ts in sorted(probs.items(), key=lambda kv: kv[1][0]):
    runs = []; a = b = ts[0]
    for x in ts[1:]:
        if x - b > STEP / FPS * 1.5: runs.append((a, b)); a = x
        b = x
    runs.append((a, b))
    for a, b in runs: print(f"{name}: {p} {what}: {a:.2f}-{b:.2f} s")
print(f"{name}: checked {len(people)} people, {len(probs)} problem kinds")
