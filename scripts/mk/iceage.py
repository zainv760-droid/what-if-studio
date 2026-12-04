#!/usr/bin/env python3
"""Shared builder for iceage parts: writes episode.json shots / edit / sound from a compact list.
Sound clips are library clips only (exact prompts from earlier episode.json files, so sfx.py never calls the API)."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EPS = os.path.join(ROOT, 'studio', 'src', 'episodes')

CLIPS = {}
for slug in ['bunker-p13', 'bunker-p12', 'jungle-p01']:
    CLIPS.update(json.load(open(os.path.join(EPS, slug, 'episode.json')))['sound']['clips'])


# any other library clip: take its exact prompt from whichever episode used it (jungle prompts win)
for other in sorted(os.listdir(EPS)):
    q = os.path.join(EPS, other, 'episode.json')
    if os.path.isfile(q):
        for k, v in json.load(open(q)).get('sound', {}).get('clips', {}).items():
            CLIPS.setdefault(k, v)


def build(part, shots, events, music=True, title=None):
    """shots: [(second, note) or (second, note, id)] in time order; without id they number S1..Sn. events: [(second, clip, gain)]."""
    slug = f'iceage-p{part:02d}'
    p = os.path.join(EPS, slug, 'episode.json')
    ep = json.load(open(p))
    ep['title'] = title or []
    full, k = [], 0
    for sh in shots:
        if len(sh) > 2:
            full.append(sh)
        else:
            k += 1
            full.append((sh[0], sh[1], f'S{k}'))
    ep['shots'] = [{'id': i, 'size': 'wide', 'set': 'iceage', 'note': n} for _, n, i in full]
    ep['edit'] = [{'shot': i, 'at': f's:{s}'} for s, _, i in full]
    ep['cast'], ep['fx'] = [], []
    for _, c, _ in events:
        assert c in CLIPS, f'unknown clip {c}'
    used = {c for _, c, _ in events} | ({'music'} if music else set())
    ep['sound'] = {
        'clips': {k: CLIPS[k] for k in CLIPS if k in used},
        'events': [[f's:{s}', c, g] for s, c, g in events],
        'levels': {'sfx_lu': -13.5, 'music_lu': -15},
    }
    if music:
        ep['sound']['music'] = {'clip': 'music'}
    json.dump(ep, open(p, 'w'), indent=1)
    print(slug, len(shots), 'shots', len(events), 'events')
