#!/usr/bin/env python3
"""Footage / photo slots for documentary-style videos (Muse does the downloading on the owner's PC).

  python scripts/footage.py todo <slug>   -> writes inbox/<slug>-MUSE.md : exact tasks for Muse (what to download, where)
  python scripts/footage.py scan          -> updates studio/src/footage-index.json from studio/public/footage/**
  python scripts/footage.py status <slug> -> which slots are filled / missing

Each episode lists its slots in studio/src/episodes/<slug>/footage.json:
  [{"id":"boat-approach","kind":"video","want":"POV from a rubber boat ...","search":"antarctica zodiac boat pov",
    "source":"Pexels","credit":"Footage: Karson / Pexels","seconds":6,"license":"free to use / CC"}]
"""
import json, os, sys, glob
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
STU = os.path.join(ROOT, 'studio')
PUB = os.path.join(STU, 'public', 'footage')
IDX = os.path.join(STU, 'src', 'footage-index.json')
EXT = ('.mp4', '.mov', '.webm', '.jpg', '.jpeg', '.png', '.webp')

def slots(slug):
    p = os.path.join(STU, 'src', 'episodes', slug, 'footage.json')
    if not os.path.exists(p): sys.exit(f'no {p} (list the slots first)')
    return json.load(open(p))

def scan():
    idx = {}
    for f in sorted(glob.glob(os.path.join(PUB, '*', '*'))):
        if f.lower().endswith(EXT):
            slug = os.path.basename(os.path.dirname(f)); name = os.path.splitext(os.path.basename(f))[0]
            idx[f'{slug}/{name}'] = f'footage/{slug}/{os.path.basename(f)}'
    json.dump(idx, open(IDX, 'w'), indent=1)
    print(f'{len(idx)} files indexed ->', IDX)

def status(slug):
    idx = json.load(open(IDX))
    for s in slots(slug):
        print(('OK      ' if f"{slug}/{s['id']}" in idx else 'MISSING ') + s['id'])

def todo(slug):
    out = [f'# MUSE TASKS: footage for "{slug}"', '',
           'You (Muse) have internet and file access on the owner\'s PC. Do ALL tasks below, then run the last command.', '',
           f'Save every file into:  studio/public/footage/{slug}/   (the file name MUST be exactly the id, keep the extension)', '',
           'Rules: use only free-to-use sources (Pexels, Pixabay, Wikimedia Commons, NASA, Unsplash). 1920x1080 or bigger, landscape.',
           'Videos: trim to the requested length (ffmpeg -ss <start> -t <seconds> -c copy or re-encode to h264 mp4, no audio needed).',
           'Photos: jpg/png. Do NOT use watermarked or paid previews. Write the real author name + source for the credit.', '']
    for i, s in enumerate(slots(slug), 1):
        ext = 'mp4' if s.get('kind', 'video') == 'video' else 'jpg'
        out += [f'## {i}. {s["id"]}  ({s.get("kind","video")}{", about %ss" % s["seconds"] if s.get("seconds") else ""})',
                f'- Need: {s["want"]}',
                f'- Search: {s.get("search", s["want"])}   (preferred source: {s.get("source","Pexels")})',
                f'- Save as: studio/public/footage/{slug}/{s["id"]}.{ext}',
                f'- Credit text to show: {s.get("credit","Footage: <author> / <source>")}  (if the real author differs, tell the owner the right credit)', '']
    out += ['## LAST STEP (after all files are saved)', '```', 'cd what-if-studio', 'python scripts/footage.py scan', 'python scripts/footage.py status ' + slug,
            'git add -A && git commit -m "[muse] ' + slug + ': footage added" && git push', '```',
            'Then tell the owner which slots are still MISSING (if any) and the final credits you used.']
    p = os.path.join(ROOT, 'inbox', f'{slug}-MUSE.md'); os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w').write('\n'.join(out) + '\n'); print('wrote', p)

if __name__ == '__main__':
    a = sys.argv[1:]
    if a[:1] == ['scan']: scan()
    elif a[:1] == ['status'] and len(a) > 1: status(a[1])
    elif a[:1] == ['todo'] and len(a) > 1: todo(a[1])
    else: print(__doc__)
