# contact sheet: one frame per second, 10 x 6 tiles of 180x320. usage: contact.py OUT.jpg  (reads seq/s_####.png)
import os; CJ = os.environ.get('CJ', '/home/user/cj')
import glob, os, sys
from PIL import Image
FPS = int(os.environ.get('FPS', 30)); fs = sorted(glob.glob(CJ + '/seq/s_*.png'))[::FPS][:60]
sheet = Image.new('RGB', (1800, 1920))
for k, f in enumerate(fs): sheet.paste(Image.open(f).convert('RGB').resize((180, 320), Image.LANCZOS), (k % 10 * 180, k // 10 * 320))
sheet.save(sys.argv[1], quality=88); print('contact sheet', len(fs), 'frames')
