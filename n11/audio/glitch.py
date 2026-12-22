# frame-by-frame check on the rendered preview frames: missing textures (magenta), black/white frames,
# one-frame pops and flicker between neighbours. usage: glitch.py  (reads seq/s_####.png)
import os; CJ = os.environ.get('CJ', '/home/user/cj')
import glob, numpy as np
from PIL import Image
import sys
fs = sorted(glob.glob((sys.argv[1] if len(sys.argv) > 1 else CJ + '/seq') + '/s_*.png')); W, H = 108, 192
ST = int(__import__('os').environ.get('ST', 1 if len(fs) > 1000 else 2))
v = []; mag = []
for f in fs:
    im = np.asarray(Image.open(f).convert('RGB').resize((W, H)), np.float32); v.append(im.mean(2))
    mag.append(((im[..., 0] > 190) & (im[..., 1] < 90) & (im[..., 2] > 190)).mean())
v = np.array(v); m = v.mean((1, 2)); d = np.abs(np.diff(v, axis=0)).mean((1, 2)); FPS = int(__import__('os').environ.get('FPS', 30)); t = lambda i: f'{i * ST / FPS:.2f}s (frame {ST * i + 1})'
print('frames', len(v), 'mean step', round(d.mean(), 2))
for i in range(len(v)):
    if mag[i] > 0.002: print('magenta (missing texture) at', t(i), round(mag[i] * 100, 2), '%')
    if m[i] < 6 or m[i] > 240: print('dark/white frame', t(i), round(m[i], 1))
for i in range(1, len(d) - 1):
    if d[i] > 16 and d[i] > 3 * d[i - 1] and d[i] > 3 * d[i + 1]: print('jump', t(i), '->', t(i + 1), round(d[i], 1))
    if d[i] > 9 and d[i + 1] > 9 and np.abs(v[i] - v[i + 2]).mean() < 0.4 * d[i]: print('one-frame flicker at', t(i + 1), round(d[i], 1))
