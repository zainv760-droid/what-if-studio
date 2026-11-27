"""Split a LONG voiceover (e.g. 10-12 min) into ~1-minute parts, each one its own episode, ready for the normal
per-episode pipeline (voice.py -> plan.py -> shots -> sfx.py -> master.py). Run from studio/.

python ../scripts/split_long.py <slug> <voice.mp3> <script.txt> [part_seconds=60] [--at "Two: the mirror" --at "Five: the phone"]

--at cuts right before each given phrase (story beats) instead of the nearest sentence end to each part boundary.

Creates, for each part NN:
  src/episodes/<slug>-pNN/episode.json   (id, slug, the part's script text, title only on part 01)
  public/<slug>-pNN/voice_raw.mp3        (the cut audio)
  out/<slug>-pNN/words_raw.json          (offline word timings, shifted to the part)
  out/<slug>-pNN/voice_meta.json         (so voice.py reuses this take and never calls ElevenLabs)
and HANDOFF parts table rows printed at the end. Cuts land in the pause after a sentence nearest each part boundary.
"""
import hashlib, json, pathlib, re, subprocess, sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from align_offline import load, speech_segments, align  # noqa: E402

args = sys.argv[1:]
at_phrases = []
while '--at' in args:
    k = args.index('--at'); at_phrases.append(args[k + 1]); del args[k:k + 2]
slug, mp3, txt = args[0], args[1], args[2]
part_s = float(args[3]) if len(args) > 3 else 60.0
studio = pathlib.Path('.')
assert (studio / 'src/episodes').exists(), 'run from studio/'

text = re.sub(r'\s+', ' ', open(txt, encoding='utf8').read()).strip()
x = load(mp3)
total = len(x) / 16000
segs = speech_segments(x)
words = align(segs, text)

# candidate cuts: after a sentence end, at the middle of the following pause
cands = []
for i in range(len(words) - 1):
    if re.search(r'[.!?]', words[i]['p']):
        cands.append((i, (words[i]['e'] + words[i + 1]['s']) / 2))
cuts, k = [], 1
def norm(w):
    return re.sub(r"[^a-z0-9']", '', w.lower())
for ph in at_phrases:
    target = [norm(w) for w in re.findall(r"[\w'’]+", ph)]
    hits = [i for i in range(1, len(words)) if [norm(w['w']) for w in words[i:i + len(target)]] == target]
    assert hits, f'phrase not found: {ph}'
    i = hits[0]
    cuts.append((i - 1, (words[i - 1]['e'] + words[i]['s']) / 2))
cuts.sort(key=lambda c: c[1])
while not at_phrases and k * part_s < total - part_s * 0.4:
    target = k * part_s
    best = min((c for c in cands if not cuts or c[1] > cuts[-1][1] + part_s * 0.5), key=lambda c: abs(c[1] - target), default=None)
    if best is None:
        break
    cuts.append(best)
    k += 1

bounds = [(-1, 0.0)] + cuts + [(len(words) - 1, total)]
V = {'id': 'TX3LPaxmHKxFdv7VOQHJ', 'model': 'eleven_multilingual_v2', 'settings': {'stability': 0.4, 'similarity_boost': 0.8, 'style': 0.35, 'use_speaker_boost': True}}
camel = ''.join(p.capitalize() for p in re.split(r'[^a-zA-Z0-9]+', slug) if p)
rows = []
for n in range(len(bounds) - 1):
    (wi0, t0), (wi1, t1) = bounds[n], bounds[n + 1]
    pw = words[wi0 + 1: wi1 + 1]
    ps = f'{slug}-p{n + 1:02d}'
    ptext = ' '.join(w['w'] + w['p'] for w in pw)
    ep_dir = studio / 'src/episodes' / ps
    ep_dir.mkdir(parents=True, exist_ok=True)
    ep_path = ep_dir / 'episode.json'
    ep = json.loads(ep_path.read_text()) if ep_path.exists() else {}
    ep.update({'id': f'{camel}P{n + 1:02d}', 'slug': ps, 'part': n + 1, 'parts': len(bounds) - 1,
               'script': [{'beat': f'part {n + 1}', 'text': ptext}],
               'voice': {'note': 'user-supplied voiceover, split by split_long.py, aligned offline'}})
    ep.setdefault('title', ['TITLE LINE 1', 'TITLE LINE 2'] if n == 0 else [])
    ep.setdefault('tail', 0.0 if n < len(bounds) - 2 else 1.0)
    ep_path.write_text(json.dumps(ep, indent=1))
    pub = studio / 'public' / ps
    out = studio / 'out' / ps
    pub.mkdir(parents=True, exist_ok=True); out.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', mp3, '-ss', f'{t0:.3f}', '-to', f'{t1:.3f}', '-c:a', 'libmp3lame', '-q:a', '2', str(pub / 'voice_raw.mp3')], check=True)
    shifted = [{**w, 's': round(w['s'] - t0, 3), 'e': round(w['e'] - t0, 3)} for w in pw]
    (out / 'words_raw.json').write_text(json.dumps(shifted, indent=1))
    full_text = ' '.join(b['text'].strip() for b in ep['script'])
    VV = dict(V); VV.update(ep.get('voice', {}))
    sig = hashlib.sha1(json.dumps([full_text, VV], sort_keys=True).encode()).hexdigest()[:12]
    (out / 'voice_meta.json').write_text(json.dumps({'sig': sig, 'chars': len(full_text), 'offline': True}))
    rows.append(f'| {ps} | {t1 - t0:5.1f}s | {len(pw)} words | split |')

print(f'{len(rows)} parts from {total:.1f}s of voice')
print('| part | length | words | status |\n|---|---|---|---|')
print('\n'.join(rows))
