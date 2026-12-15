#!/usr/bin/env python3
"""Render one part. A tool call stops at 300 s and rendering costs ~5 s per video second, so LONG PARTS ARE RENDERED IN CHUNKS:
  python3 tools/render_part.py p03 --plan                 -> prints the exact chunk commands (<= 28 s each)
  python3 tools/render_part.py p03 --span 0 28            -> out/chunks/p03_0000.00.mp4 (video only)
  python3 tools/render_part.py p03 --finish               -> joins the chunks + mixes the sound -> out/p03.mp4
(a part <= 28 s can still be rendered in one go with no options)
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
ap.add_argument('--plan', action='store_true'); ap.add_argument('--span', nargs=2, type=float); ap.add_argument('--finish', action='store_true')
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

CH = 28.0
if a.plan:
    n_ch = int(-(-m.TOTAL // CH)); step = m.TOTAL / n_ch
    for k in range(n_ch):
        print(f'python3 tools/render_part.py {a.part} --span {k * step:.2f} {min((k + 1) * step, m.TOTAL):.2f}')
    print(f'python3 tools/render_part.py {a.part} --finish'); sys.exit()
if a.span:
    A, B = a.span; cd = os.path.join(ROOT, 'out', 'chunks'); os.makedirs(cd, exist_ok=True)
    f0, f1 = int(round(A * FPS)), min(int(round(B * FPS)), int(round(m.TOTAL * FPS)))
    cp = os.path.join(cd, f'{a.part}_{A:07.2f}.mp4')
    cmd = ['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'bgr24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-', '-an', '-c:v', 'libx264', '-preset', 'medium',
           '-crf', '24', '-maxrate', '3500k', '-bufsize', '7000k', '-pix_fmt', 'yuv420p', cp]
    pr = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for i in range(f0, f1):
        pr.stdin.write(m.render(i / FPS).tobytes())
        if (i - f0) % 90 == 0: print(f'{a.part}: frame {i}/{f1}', flush=True)
    pr.stdin.close(); pr.wait(); print('chunk ->', cp, f'({f1 - f0} frames)'); sys.exit()
if a.finish:
    import glob
    cd = os.path.join(ROOT, 'out', 'chunks'); files = sorted(glob.glob(os.path.join(cd, a.part + '_*.mp4')))
    if not files: sys.exit('no chunks: run --plan first')
    tot = sum(int(subprocess.run(['ffprobe', '-v', 'error', '-count_frames', '-select_streams', 'v:0', '-show_entries', 'stream=nb_read_frames', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip() or 0) for f in files)
    want = int(round(m.TOTAL * FPS))
    if abs(tot - want) > 2: sys.exit(f'chunks have {tot} frames, part needs {want}: a chunk is missing or overlaps (delete out/chunks/{a.part}_*.mp4 and redo --plan)')
    lst = os.path.join(cd, a.part + '_list.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
    vid = os.path.join(cd, a.part + '_video.mp4'); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', vid], check=True)
    audio = os.path.join(pdir, 'voice.mp3')
    if not a.no_sound:
        sys.path.insert(0, os.path.join(ROOT, 'tools')); import mix_audio; audio = mix_audio.build(a.part)
    out = a.out or os.path.join(ROOT, 'out', a.part + '.mp4')
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', vid, '-i', audio, '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', '-shortest', out], check=True)
    for f in files + [lst, vid]: os.remove(f)
    print('done', out); sys.exit()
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
