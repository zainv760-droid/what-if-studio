#!/usr/bin/env python3
"""python3 tools/concat.py  -> joins out/p01.mp4 ... into out/final.mp4 (NOT committed).
Sync-safe: every part's audio is trimmed/padded to EXACTLY its video length before joining, so the tiny
audio/video length differences of the parts can never add up over 8 parts."""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx = json.load(open(os.path.join(ROOT, 'parts', 'index.json')))
files = [os.path.join(ROOT, 'out', p['name'] + '.mp4') for p in sorted(idx['parts'], key=lambda p: p['name']) if re.fullmatch(r'p\d+', p['name'])]
missing = [f for f in files if not os.path.exists(f)]
if missing: sys.exit('missing: ' + ', '.join(os.path.basename(f) for f in missing))
tmp = '/tmp/final_join'; os.makedirs(tmp, exist_ok=True)
dur = lambda f, s: float(subprocess.run(['ffprobe', '-v', 'error', '-select_streams', s, '-show_entries', 'stream=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout.strip().split()[0])
wavs = []; total = 0
for f in files:
    n = os.path.basename(f)[:-4]; vd = dur(f, 'v:0'); total += vd
    w = f'{tmp}/{n}.wav'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f, '-vn', '-af', f'apad=whole_dur={vd:.4f},atrim=0:{vd:.4f}', '-ar', '44100', '-ac', '2', w], check=True)
    wavs.append(w); print(f'{n}: video {vd:.3f}s audio {dur(f, "a:0"):.3f}s -> audio fitted to video')
open(f'{tmp}/v.txt', 'w').write(''.join(f"file '{f}'\n" for f in files)); open(f'{tmp}/a.txt', 'w').write(''.join(f"file '{w}'\n" for w in wavs))
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/v.txt', '-c', 'copy', f'{tmp}/v.mp4'], check=True)
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{tmp}/a.txt', '-c', 'copy', f'{tmp}/a.wav'], check=True)
out = os.path.join(ROOT, 'out', 'final.mp4')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'{tmp}/v.mp4', '-i', f'{tmp}/a.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-shortest', out], check=True)
print('final ->', out, round(os.path.getsize(out) / 1e6, 1), 'MB', f'(video {total:.2f}s, voice-over source 455.00s)')
