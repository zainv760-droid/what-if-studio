#!/usr/bin/env python3
"""Re-assign script text + word timings of parts pNN to what is REALLY in each part's voice.mp3.
The splitter cut the audio at real pauses, but its offline aligner mislabelled the sentences near each cut.
Method: pocketsphinx decodes every part's audio; ASR words are matched to the script words of the part (difflib),
unmatched words are interpolated. Needs START (first sentence of every part, found by ASR at the cut)."""
import json, os, re, subprocess, sys, difflib
from pocketsphinx import Decoder
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
STARTS = {  # first sentence that is spoken at the start of each part's audio (checked by ASR)
    'p01': 'Day three thousand', 'p02': 'You walk past her.', 'p03': 'Normal people rest for six weeks.',
    'p04': 'On page nine, one line', 'p05': 'Lily calls it the washing machine.', 'p06': 'Then she comes down and takes your hand.',
    'p07': 'At sunset the anklet will open.', 'p08': 'The stage hits the road behind you.'}
full = open('inbox/full_script.txt').read().replace('\n', ' ')
sents = [x.strip() for x in re.split(r'(?<=[.!?])["\')\]]*\s+', full) if x.strip()]
names = sorted(STARTS)
first = [next(i for i, s in enumerate(sents) if s.startswith(STARTS[n])) for n in names]
bounds = first + [len(sents)]
norm = lambda w: re.sub(r"[^a-z0-9']", '', w.lower())


def asr(n):
    wav = f'/tmp/{n}.raw'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', f'parts/{n}/voice.mp3', '-ac', '1', '-ar', '16000', '-f', 's16le', wav], check=True)
    d = Decoder(samprate=16000, loglevel='FATAL'); d.start_utt()
    raw = open(wav, 'rb').read(); d.process_raw(raw, False, True); d.end_utt()   # whole part in one utterance: frames are absolute
    out = []
    for s in d.seg():
        if s.word.startswith('<') or s.word.startswith('[') or s.word == '(NULL)': continue
        out.append((re.sub(r'\(\d+\)', '', s.word), s.start_frame / 100.0, s.end_frame / 100.0))
    return out


for k, n in enumerate(names):
    ps = sents[bounds[k]:bounds[k + 1]]
    m = json.load(open(f'parts/{n}/meta.json')); dur = m['duration']
    words = []                                    # (word, sent index)
    for si, s in enumerate(ps):
        for w in s.split():
            if norm(w): words.append((w, si))
    a = asr(n); A = [norm(x[0]) for x in a]; B = [norm(w) for w, _ in words]
    sm = difflib.SequenceMatcher(None, A, B, autojunk=False)
    t = [None] * len(words)
    for blk in sm.get_matching_blocks():
        for j in range(blk.size): t[blk.b + j] = (a[blk.a + j][1], a[blk.a + j][2])
    idx = [i for i, v in enumerate(t) if v]
    cover = len(idx) / len(words)
    # interpolate
    for i in range(len(words)):
        if t[i]: continue
        lo = max([j for j in idx if j < i], default=None); hi = min([j for j in idx if j > i], default=None)
        if lo is None: lo_t = 0.1; lo = -1
        else: lo_t = t[lo][1]
        if hi is None: hi_t = dur - 0.1; hi = len(words)
        else: hi_t = t[hi][0]
        span = hi - lo; pos = i - lo
        st = lo_t + (hi_t - lo_t) * (pos - 1) / (span - 1 + 1e-9) if span > 1 else lo_t
        t[i] = (lo_t + (hi_t - lo_t) * (pos - 1) / max(span - 1, 1), lo_t + (hi_t - lo_t) * pos / max(span - 1, 1))
    W = []
    prev_e = 0
    for (w, si), (s0, e0) in zip(words, t):
        s0 = max(prev_e - 0.0, s0) if False else s0
        W.append(dict(w=w, s=round(max(0, s0), 3), e=round(min(dur, max(e0, s0 + 0.05)), 3), sent=si))
    for i in range(1, len(W)):                    # monotonic
        if W[i]['s'] < W[i - 1]['s']: W[i]['s'] = W[i - 1]['s']
        if W[i]['e'] < W[i]['s']: W[i]['e'] = W[i]['s'] + .05
    sent_meta = []
    for si, s in enumerate(ps):
        ws = [x for x in W if x['sent'] == si]
        sent_meta.append(dict(start=ws[0]['s'], text=s))
    for x in W: del x['sent']
    open(f'parts/{n}/script.txt', 'w').write('\n'.join(ps) + '\n')
    json.dump(W, open(f'parts/{n}/words.json', 'w'))
    m['sentences'] = sent_meta
    json.dump(m, open(f'parts/{n}/meta.json', 'w'), indent=1)
    print(f'{n}: sentences {bounds[k]}-{bounds[k+1]-1} ({len(ps)}), words {len(words)}, ASR-matched {cover:.0%}, first "{ps[0][:36]}" last "{ps[-1][:36]}"')
