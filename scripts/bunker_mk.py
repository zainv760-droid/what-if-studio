"""Helper for the bunker parts: writes shots + edit cues + sound into src/episodes/<slug>/episode.json (script/voice untouched).
Usage (from a small script, see HANDOFF): from bunker_mk import build
  build('bunker-p06', shots, events, tail=0.5)
  shots  = [(size, note, start_seconds[, key_frame]), ...]   -> S1..Sn, cut at s:<start_seconds> (words.json times)
  events = [(seconds, clip, gain[, 'onset', 'until cue']), ...]  clips must already exist in an episode.json (prompts reused)
Then: python scripts/plan.py <slug>; python scripts/sfx.py <slug>; python scripts/mixcheck.py <slug>  (all offline)."""
"""Build src/episodes/<slug>/episode.json (shots, edit, sound) for a bunker part; clip prompts come from existing episodes."""
import json, glob, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'studio')
def catalog():
    cat = {}
    for f in sorted(glob.glob(f'{ROOT}/src/episodes/*/episode.json')):
        d = json.load(open(f))
        for n, pr in (d.get('sound', {}).get('clips', {}) or {}).items():
            cat.setdefault(n, pr)
    return cat
def build(slug, shots, events, tail=0.5, sfx_lu=-9, music_lu=-14, cast=('pip',), music_until=None):
    p = f'{ROOT}/src/episodes/{slug}/episode.json'
    d = json.load(open(p))
    d['tail'] = tail
    d['cast'] = list(cast)
    d['shots'] = [dict({'id': f'S{i+1}', 'size': s[0], 'set': '', 'note': s[1]}, **({'key': s[3]} if len(s) > 3 else {})) for i, s in enumerate(shots)]
    d['edit'] = [{'shot': f'S{i+1}', 'at': f's:{s[2]}'} for i, s in enumerate(shots)]
    d['fx'] = []
    cat = catalog()
    used = []
    for e in events:
        if e[1] not in used: used.append(e[1])
    used.append('music')
    missing = [u for u in used if u not in cat]
    assert not missing, missing
    d['sound'] = {
        'clips': {u: cat[u] for u in used},
        'events': [[f's:{e[0]}', e[1], e[2]] + list(e[3:]) for e in events],
        'music': {'clip': 'music'},
        'levels': {'sfx_lu': sfx_lu, 'music_lu': music_lu},
    }
    json.dump(d, open(p, 'w'), indent=1, ensure_ascii=False)
    print(slug, len(shots), 'shots', len(events), 'events')
