#!/usr/bin/env python3
"""Render one part.
  python3 tools/render_part.py p03                 -> out/p03.mp4  (voice muxed, 1280x720, 30 fps)
  python3 tools/render_part.py p03 --stills 1.2,5  -> out/stills/p03/still_*.png   (LOOK at them!)
  python3 tools/render_part.py p03 --sheet         -> out/sheets/p03.jpg  (a frame every 2 s with time labels)
"""
import argparse, importlib.util, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import cv2, numpy as np
from PIL import Image, ImageDraw

ap = argparse.ArgumentParser()
ap.add_argument('part'); ap.add_argument('--stills', default=''); ap.add_argument('--sheet', action='store_true')
ap.add_argument('--out', default=''); ap.add_argument('--no-sound', action='store_true')
a = ap.parse_args()
pdir = os.path.join(ROOT, 'parts', a.part)
sp = importlib.util.spec_from_file_location('scenes_' + a.part, os.path.join(pdir, 'scenes.py'))
m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m)
W, H, FPS = 1280, 720, 30

if a.stills:
    d = os.path.join(ROOT, 'out', 'stills', a.part); os.makedirs(d, exist_ok=True)
    for s in a.stills.split(','):
        t = float(s); cv2.imwrite(os.path.join(d, f'still_{t:06.2f}.png'), m.render(t))
    print('stills ->', d); sys.exit()
if a.sheet:
    ts = [min(0.3 + 2 * k, m.TOTAL - 0.05) for k in range(int(m.TOTAL // 2) + 1)]
    cols = 4; rows = (len(ts) + cols - 1) // cols
    sheet = Image.new('RGB', (480 * cols, 270 * rows))
    for k, t in enumerate(ts):
        im = Image.fromarray(m.render(t)[:, :, ::-1]).resize((480, 270))
        ImageDraw.Draw(im).text((8, 6), f'{t:.1f}s', fill=(255, 255, 0))
        sheet.paste(im, ((k % cols) * 480, (k // cols) * 270))
    d = os.path.join(ROOT, 'out', 'sheets'); os.makedirs(d, exist_ok=True)
    sheet.save(os.path.join(d, a.part + '.jpg'), quality=85); print('sheet ->', d); sys.exit()

out = a.out or os.path.join(ROOT, 'out', a.part + '.mp4'); os.makedirs(os.path.dirname(out), exist_ok=True)
audio = os.path.join(pdir, 'voice.mp3')
if not a.no_sound:
    sys.path.insert(0, os.path.join(ROOT, 'tools')); import mix_audio
    audio = mix_audio.build(a.part)
n = int(round(m.TOTAL * FPS))
cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-',
       '-i', audio, '-c:v', 'libx264', '-preset', 'medium', '-crf', '24', '-maxrate', '3500k', '-bufsize', '7000k',
       '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '160k', '-shortest', out]
pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
for i in range(n):
    pr.stdin.write(m.render(i / FPS).tobytes())
    if i % 90 == 0: print(f'{a.part}: frame {i}/{n}', flush=True)
pr.stdin.close(); pr.wait(); print('done', out)
