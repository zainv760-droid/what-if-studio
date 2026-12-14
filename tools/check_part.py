#!/usr/bin/env python3
"""python3 tools/check_part.py p03  -> checks out/p03.mp4: duration == voice, has audio, no black/frozen stretches, size."""
import os, subprocess, sys, json
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = sys.argv[1]; mp4 = os.path.join(ROOT, 'out', p + '.mp4'); voice = os.path.join(ROOT, 'parts', p, 'voice.mp3')
def dur(f): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
flags = []
dv, dm = dur(voice), dur(mp4)
if abs(dv - dm) > 0.15: flags.append(f'duration mismatch voice {dv:.2f}s vs video {dm:.2f}s')
streams = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'stream=codec_type', '-of', 'csv=p=0', mp4], capture_output=True, text=True).stdout
if 'audio' not in streams: flags.append('NO AUDIO')
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', mp4, '-vf', 'fps=4,scale=64:36,format=gray', '-f', 'rawvideo', '-'], capture_output=True).stdout
fr = np.frombuffer(raw, np.uint8).reshape(-1, 36 * 64).astype(np.float32)
bright = fr.mean(1)
for i, b in enumerate(bright):
    if b < 6 and 0.5 < i / 4 < dm - 1.0: flags.append(f'black frame at {i/4:.1f}s')
diff = np.abs(np.diff(fr, axis=0)).mean(1)
run = 0
for i, d in enumerate(diff):
    run = run + 1 if d < 0.25 else 0
    if run == 16: flags.append(f'frozen picture ~4 s ending near {i/4:.1f}s (add camera move / cut)')
mb = os.path.getsize(mp4) / 1e6
if mb > 90: flags.append(f'file {mb:.0f} MB > 90 MB (GitHub limit 100)')
print(f'{p}: video {dm:.2f}s, voice {dv:.2f}s, {mb:.1f} MB')
print('FLAGS:', 'none' if not flags else ''); [print(' -', f) for f in flags]
sys.exit(1 if flags else 0)
