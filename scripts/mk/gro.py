"""Builder for grocery-pNN episode.json (shots, edit cues, sound). Usage: from gro import build; build('11', SHOTS, EVENTS, music_from='S30')
SHOTS: [(start_sec, size, note), ...] -> ids S1..Sn in order. EVENTS: [(cue, clip, gain[, align[, until]]), ...]"""
import json, pathlib

ROOT = pathlib.Path(__file__).resolve().parents[2] / 'studio'
CLIPS = json.load(open(pathlib.Path(__file__).with_name('clips.json')))


def build(n, shots, events, music_from=None, sfx_lu=-11, music_lu=-14.8, use=None, repeats=None):
    p = ROOT / f'src/episodes/grocery-p{n}/episode.json'
    d = json.load(open(p))
    d['id'] = f'GroceryP{n}'
    d['shots'] = [{'id': f'S{i+1}', 'size': s[1], 'key': 20, 'note': s[2]} for i, s in enumerate(shots)]
    d['edit'] = [{'shot': f'S{i+1}', 'at': f's:{s[0]}'} for i, s in enumerate(shots)]
    d['fx'] = []
    d['cast'] = ['survivron', 'mo', 'suit', 'crush', 'sis', 'mom']
    names = set(e[1] for e in events) | ({'music'} if music_from else set())
    if repeats:
        names |= set(r['clip'] for r in repeats)
    missing = [x for x in names if x not in CLIPS]
    assert not missing, f'unknown clips {missing}'
    sound = {'clips': {k: CLIPS[k] for k in sorted(names)}, 'events': [list(e) for e in events], 'levels': {'sfx_lu': sfx_lu, 'music_lu': music_lu}}
    if repeats:
        sound['repeats'] = repeats
    if music_from:
        sound['music'] = {'clip': 'music', 'from': music_from}
    d['sound'] = sound
    json.dump(d, open(p, 'w'), indent=1)
    print(f'p{n}: {len(shots)} shots, {len(events)} events')
