#!/usr/bin/env python3
"""Shared builder for iceage parts: writes episode.json shots / edit / sound from a compact list.
Sound clips are library clips only (exact prompts from earlier episode.json files, so sfx.py never calls the API)."""
import json, os

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
EPS = os.path.join(ROOT, 'studio', 'src', 'episodes')

CLIPS = {}
for slug in ['jungle-p01']:
    CLIPS.update(json.load(open(os.path.join(EPS, slug, 'episode.json')))['sound']['clips'])


def build(part, shots, events, music=True, title=None):
    """shots: [(second, note)] in order -> S1..Sn. events: [(second, clip, gain)]."""
    slug = f'iceage-p{part:02d}'
    p = os.path.join(EPS, slug, 'episode.json')
    ep = json.load(open(p))
    ep['title'] = title or []
    ep['shots'] = [{'id': f'S{i+1}', 'size': 'wide', 'set': 'iceage', 'note': n} for i, (_, n) in enumerate(shots)]
    ep['edit'] = [{'shot': f'S{i+1}', 'at': f's:{s}'} for i, (s, _) in enumerate(shots)]
    ep['cast'], ep['fx'] = [], []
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
