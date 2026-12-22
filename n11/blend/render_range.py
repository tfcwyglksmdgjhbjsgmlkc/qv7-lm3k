"""Renders global frames FIRST..LAST of a scene set with Blender (Cycles), opening each scene's .blend in turn.

usage: python render_range.py FIRST LAST
Environment: RW, RH (size, default 1080x1920), SPP (samples, default 8), STEP (1 = every frame, 2 = odd frames for a preview),
CJ (work folder, default /home/user/cj). Writes $CJ/render/<scene>/f_####.png with global frame numbers. Blender sometimes
crashes in a long render, so each scene runs in its own process and is restarted, skipping finished frames, until all exist.
"""
import os; CJ = os.environ.get('CJ', '/home/user/cj')
import os, subprocess, sys, time
G = CJ; STEP = int(os.environ.get('STEP', 1))
FPS = int(os.environ.get('FPS', 30)); F = lambda s: round(s * FPS) + 1
sys.path.insert(0, CJ + '/audio'); from timeline import SEG
WORKER = r'''
import bpy, os, sys
name, lo, hi = sys.argv[-3], int(sys.argv[-2]), int(sys.argv[-1]); G = os.environ.get('CJ', '/home/user/cj')
bpy.ops.wm.open_mainfile(filepath=f'{G}/blend/{name}.blend'); sc = bpy.context.scene; r = sc.render
r.resolution_x, r.resolution_y, r.resolution_percentage = int(os.environ.get('RW', 1080)), int(os.environ.get('RH', 1920)), 100
sc.cycles.samples = int(os.environ.get('SPP', 8)); sc.frame_start, sc.frame_end, sc.frame_step = lo, hi, int(os.environ.get('STEP', 1))
r.filepath = f'{G}/render/{name}/f_'; r.image_settings.file_format = 'PNG'; r.use_overwrite = False; r.use_placeholder = False
bpy.ops.render.render(animation=True)
'''
a, b = int(sys.argv[-2]), int(sys.argv[-1])
for name, s, e in SEG:
    lo, hi = max(a, s), min(b, e)
    if STEP == 2 and lo % 2 == 0: lo += 1
    if lo > hi: continue
    os.makedirs(f'{G}/render/{name}', exist_ok=True)
    def missing():
        return [f for f in range(lo, hi + 1, STEP) if not os.path.exists(p := f'{G}/render/{name}/f_{f:04d}.png') or os.path.getsize(p) == 0]
    t = time.time(); n = len(missing())
    for attempt in range(6):
        for f in missing():
            p = f'{G}/render/{name}/f_{f:04d}.png'
            if os.path.exists(p): os.remove(p)
        if not missing(): break
        if attempt: print(f'scene {name}: Blender stopped, starting again at frame {min(missing())}', flush=True)
        m = missing(); subprocess.run([sys.executable, '-c', WORKER, name, str(m[0]), str(hi)], stdout=subprocess.DEVNULL)
    left = missing()
    if left: sys.exit(f'scene {name}: {len(left)} frames could not be rendered, first {left[0]}')
    print(f'scene {name} frames {lo}-{hi}: {time.time() - t:.0f} s, {(time.time() - t) / max(1, n):.1f} s per frame', flush=True)
