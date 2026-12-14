#!/usr/bin/env python3
"""python3 tools/concat.py  -> joins out/p01.mp4, p02.mp4 ... (only parts listed in parts/index.json that exist) into out/final.mp4 (NOT committed)."""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
idx = json.load(open(os.path.join(ROOT, 'parts', 'index.json')))
import re
files = [os.path.join(ROOT, 'out', p['name'] + '.mp4') for p in sorted(idx['parts'], key=lambda p: p['name']) if re.fullmatch(r'p\d+', p['name'])]  # only p01, p02... (demo parts are ignored)
missing = [f for f in files if not os.path.exists(f)]
if missing: sys.exit('missing: ' + ', '.join(os.path.basename(f) for f in missing))
lst = os.path.join(ROOT, 'out', 'concat.txt'); open(lst, 'w').write(''.join(f"file '{f}'\n" for f in files))
out = os.path.join(ROOT, 'out', 'final.mp4')
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', lst, '-c', 'copy', out], check=True)
print('final ->', out, round(os.path.getsize(out) / 1e6, 1), 'MB')
