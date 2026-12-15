#!/usr/bin/env python3
"""Split an owner voice-over into ~1 minute parts and estimate word times (offline, no API).

  python3 tools/split_voice.py inbox/voice.mp3 inbox/script.txt                 # parts p01, p02, ... (~60 s each)
  python3 tools/split_voice.py inbox/voice.mp3 inbox/script.txt --single demo    # whole voice = one part named `demo`

Writes parts/<name>/{voice.mp3, script.txt, words.json, meta.json} and parts/index.json.
NEVER overwrites scenes.py / SHOTLIST.md. Script words are never changed (only cut into sentences).
words.json = [{"w","s","e"}] seconds from the part start. Accuracy ~0.1-0.3 s: speech/pause map from the audio + syllable
weights; sentence starts snap to real speech onsets. meta.json also has the real pause map (speech segments) -> use it to
cut exactly on pauses.
"""
import argparse, json, os, re, subprocess, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SR, HOP = 16000, 160


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def speech_segments(x, drop_db=35, min_sil=25):
    n = len(x) // HOP
    fr = x[:n * HOP].reshape(n, HOP)
    db = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    sil = db < np.percentile(db, 95) - drop_db
    segs, j, start = [], 0, None
    while j < n:
        if not sil[j]:
            if start is None: start = j
            j += 1
        else:
            k = j
            while k < n and sil[k]: k += 1
            if start is not None and (k - j >= min_sil or k == n):
                segs.append((start / 100, j / 100)); start = None
            j = k
    if start is not None: segs.append((start / 100, n / 100))
    return segs


def syl(w):
    w = re.sub(r'[^a-z0-9]', '', w.lower())
    if not w: return 0.5
    if w.isdigit(): return 2.0
    c = len(re.findall(r'[aeiouy]+', w))
    if w.endswith('e') and not w.endswith('le') and c > 1: c -= 1
    return max(1, c)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('voice'); ap.add_argument('script')
    ap.add_argument('--single', default=''); ap.add_argument('--target', type=float, default=60)
    ap.add_argument('--prefix', default='p')
    a = ap.parse_args()
    x = load(a.voice); total = len(x) / SR
    segs = speech_segments(x)
    sp_total = sum(e - s for s, e in segs)
    cum = [0.0]
    for s, e in segs: cum.append(cum[-1] + (e - s))

    def real(sp):  # speech-axis -> real time
        sp = min(max(sp, 0), sp_total)
        for k, (s, e) in enumerate(segs):
            if sp < cum[k + 1] - 1e-9: return s + (sp - cum[k])   # strict: a boundary belongs to the NEXT segment's onset
        return segs[-1][1]

    def speech_pos(t):  # real time -> speech axis
        for k, (s, e) in enumerate(segs):
            if t <= e: return cum[k] + max(0.0, t - s)
        return sp_total

    text = open(a.script, encoding='utf-8').read().replace('\n', ' ')
    sents = [s.strip() for s in re.split(r'(?<=[.!?])["\')\]]*\s+', text) if s.strip()]
    words = [s.split() for s in sents]
    wt = [[syl(w) for w in ws] for ws in words]
    sw = [sum(w) for w in wt]; S = sum(sw)
    est, acc = [], 0.0
    for k in range(len(sents)):
        est.append(real(acc / S * sp_total)); acc += sw[k]
    onsets = [s for s, e in segs]
    ofrac = [cum[k] / sp_total for k in range(len(segs))]
    sfrac, acc = [], 0.0
    for k in range(len(sents)):
        sfrac.append(acc / S); acc += sw[k]
    # DP: match each sentence start to a speech onset (increasing), or leave it unsnapped (penalty)
    M, N, PEN, SKIP = len(onsets), len(sents), 0.05, 0.04
    GAPW = 0.04   # longer pause before an onset = more likely a sentence start
    gaps = [0.0] + [segs[k][0] - segs[k - 1][1] for k in range(1, len(segs))]
    INF = 1e9
    best = [[INF] * (M + 1) for _ in range(N)]   # index M = "unsnapped"
    back = [[None] * (M + 1) for _ in range(N)]
    best[0][0] = 0.0
    for i in range(1, N):
        for j in range(M + 1):
            if j < M:
                cost = abs(sfrac[i] - ofrac[j]) - GAPW * min(gaps[j], 1.5)
                for pj in range(0, j):
                    c2 = best[i - 1][pj] + cost + SKIP * (j - pj - 1)
                    if c2 < best[i][j]: best[i][j] = c2; back[i][j] = pj
                if best[i - 1][M] + cost < best[i][j]:
                    # previous unsnapped: look back to last real onset
                    best[i][j] = best[i - 1][M] + cost; back[i][j] = M
            else:
                for pj in range(0, M + 1):
                    if best[i - 1][pj] + PEN < best[i][M]: best[i][M] = best[i - 1][pj] + PEN; back[i][M] = pj
    j = min(range(M + 1), key=lambda j: best[N - 1][j]); path = [j]
    for i in range(N - 1, 0, -1):
        j = back[i][j]; path.append(j)
    path = path[::-1]
    snapped, prev = [], -1.0
    for i, j in enumerate(path):
        t_ = onsets[j] if j < M else real(sfrac[i] * sp_total)
        t_ = max(t_, prev + 0.15); snapped.append(t_); prev = t_
    sp_start = [speech_pos(t) for t in snapped] + [sp_total]
    W_ = []
    for k, ws in enumerate(words):
        a0, a1 = sp_start[k], sp_start[k + 1]
        tot = sum(wt[k]); c = 0.0
        for w, wgt in zip(ws, wt[k]):
            W_.append(dict(w=w, s=round(real(a0 + c / tot * (a1 - a0)), 3), e=round(real(a0 + (c + wgt * 0.92) / tot * (a1 - a0)), 3), sent=k))
            c += wgt
    # cut points between parts (at sentence starts, middle of the pause before)
    def cut_before(k):
        t_ = snapped[k]; prev_end = max([e for s, e in segs if e <= t_ + 0.01] or [t_ - 0.2])
        return (prev_end + t_) / 2
    bounds = [0.0]
    if not a.single:
        while total - bounds[-1] > a.target * 1.3:
            lo, hi, want = bounds[-1] + a.target * 0.7, bounds[-1] + a.target * 1.3, bounds[-1] + a.target
            cands = [k for k in range(1, len(sents)) if lo <= cut_before(k) <= hi]
            if not cands: break
            def score(k):   # prefer cuts near the target, before a new story section, and on longer pauses
                bonus = 8.0 if re.match(r'(Year|Day|Month|Week|Hour|First|Then|Ten years earlier|That night|By )', sents[k]) else 0.0
                pause = max(0.0, snapped[k] - max([e for s_, e in segs if e <= snapped[k] + 0.01] or [snapped[k]]))
                return abs(cut_before(k) - want) - bonus - 4.0 * min(pause, 1.0)
            k = min(cands, key=score); bounds.append(cut_before(k))
    bounds.append(total)
    names = [a.single] if a.single else [f'{a.prefix}{i + 1:02d}' for i in range(len(bounds) - 1)]
    idx = []
    for i, name in enumerate(names):
        t0, t1 = bounds[i], bounds[i + 1]
        pd = os.path.join(ROOT, 'parts', name); os.makedirs(pd, exist_ok=True)
        assert os.path.abspath(a.voice) != os.path.abspath(os.path.join(pd, 'voice.mp3')), 'source voice must live in inbox/, not inside parts/'
        subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t0:.3f}', '-to', f'{t1:.3f}', '-i', a.voice, '-c:a', 'libmp3lame', '-q:a', '2', os.path.join(pd, 'voice.mp3')], check=True)
        ks = [k for k in range(len(sents)) if t0 - 1e-6 <= snapped[k] < t1 + (1e-6 if i == len(names) - 1 else 0)]
        if i == len(names) - 1: ks = [k for k in range(len(sents)) if snapped[k] >= t0 - 1e-6]
        open(os.path.join(pd, 'script.txt'), 'w', encoding='utf-8').write('\n'.join(sents[k] for k in ks) + '\n')
        pw = [dict(w=w['w'], s=round(max(0.0, w['s'] - t0), 3), e=round(min(t1 - t0, w['e'] - t0), 3)) for w in W_ if w['sent'] in ks]
        json.dump(pw, open(os.path.join(pd, 'words.json'), 'w'), indent=0)
        ps = [(round(s - t0, 2), round(e - t0, 2)) for s, e in segs if e > t0 and s < t1]
        meta = dict(name=name, duration=round(t1 - t0, 3), start_in_full=round(t0, 3), end_in_full=round(t1, 3),
                    sentences=[dict(text=sents[k], start=round(snapped[k] - t0, 2)) for k in ks], speech_segments=ps)
        json.dump(meta, open(os.path.join(pd, 'meta.json'), 'w'), indent=1)
        idx.append(dict(name=name, duration=meta['duration'], first_words=' '.join(sents[ks[0]].split()[:8]) if ks else ''))
        print(f'{name}: {t0:7.2f}-{t1:7.2f} ({t1 - t0:5.1f}s) {len(ks)} sentences, {len(pw)} words | {idx[-1]["first_words"]}...')
    ip = os.path.join(ROOT, 'parts', 'index.json')
    old = json.load(open(ip)) if os.path.exists(ip) else dict(parts=[])
    keep = [p for p in old['parts'] if p['name'] not in names]
    json.dump(dict(parts=sorted(keep + idx, key=lambda p: p['name'])), open(ip, 'w'), indent=1)


if __name__ == '__main__':
    main()
