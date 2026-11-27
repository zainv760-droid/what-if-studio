"""Offline word timings for a voiceover you already have (no ElevenLabs API needed).

python scripts/align_offline.py <voice.mp3> <script.txt> <out_words.json>

How it works: finds the speech (non-silent) stretches in the audio, then spreads the script's words over the speech
time in proportion to their syllables, snapping each sentence start to the nearest speech onset. Accurate enough for
cutting on words (usually within ~0.1-0.2 s); check cuts on the motion grids.
Output format is the same as ElevenLabs words: [{"w", "s", "e", "p"}] (p = punctuation after the word).
"""
import json, re, subprocess, sys
import numpy as np

SR, HOP = 16000, 160  # 10 ms frames


def load(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32)


def speech_segments(x, drop_db=35, min_sil=8):
    """Speech stretches = everything between silences of at least min_sil frames (10 ms each)."""
    n = len(x) // HOP
    fr = x[: n * HOP].reshape(n, HOP)
    db = 20 * np.log10(np.sqrt((fr ** 2).mean(1)) + 1e-9)
    sil = db < np.percentile(db, 95) - drop_db
    runs, j = [], 0
    while j < n:
        if sil[j]:
            k = j
            while k < n and sil[k]:
                k += 1
            if k - j >= min_sil or j == 0 or k == n:
                runs.append((j, k))
            j = k
        else:
            j += 1
    segs, prev = [], 0
    for a, b in runs:
        if a > prev:
            segs.append((prev, a))
        prev = b
    if prev < n:
        segs.append((prev, n))
    return [(a / 100, b / 100) for a, b in segs if b - a >= 4]


def syl(w):
    w = w.lower().replace("'", '').replace('’', '')
    if re.fullmatch(r'\d+', w):
        return max(1, len(w))
    k = len(re.findall(r'[aeiouy]+', w))
    if w.endswith('e') and not w.endswith(('le', 'ee')) and k > 1:
        k -= 1
    return max(1, k)


def tokens(text):
    return [(m.group(1), m.group(2)) for m in re.finditer(r"([\w'’]+)([^\w'’\s]*)", text)]


def phrases_of(toks):
    """Split the word list at punctuation into phrases (index ranges)."""
    out, a = [], 0
    for i, (_, p) in enumerate(toks):
        if re.search(r'[.!?,;:\u2026\u2014-]', p) or i == len(toks) - 1:
            out.append((a, i + 1)); a = i + 1
    return out


def spread(words_idx, toks, wts, segs, out):
    """Place words over a run of speech segments, by syllable weight, over speech time only."""
    total = sum(b - a for a, b in segs); W = sum(wts[i] for i in words_idx)
    def real(st):
        acc = 0.0
        for a, b in segs:
            if st <= acc + (b - a) + 1e-9:
                return a + (st - acc)
            acc += b - a
        return segs[-1][1]
    st = 0.0
    for i in words_idx:
        d = total * wts[i] / W
        out[i] = {'w': toks[i][0], 's': round(real(st), 3), 'e': round(real(st + d * 0.94), 3), 'p': toks[i][1]}
        st += d


def align(segs, text):
    toks = tokens(text)
    wts = [syl(w) + 0.6 for w, _ in toks]
    P = phrases_of(toks)
    psyl = [sum(wts[a:b]) for a, b in P]
    sdur = [b - a for a, b in segs]
    rate = sum(sdur) / sum(psyl)
    nP, nS = len(P), len(segs)
    INF = float('inf')
    cost = [[INF] * (nS + 1) for _ in range(nP + 1)]
    back = [[None] * (nS + 1) for _ in range(nP + 1)]
    cost[0][0] = 0.0
    MAXG = 6
    for i in range(nP + 1):
        for j in range(nS + 1):
            c0 = cost[i][j]
            if c0 == INF:
                continue
            # one phrase over k segments, or k phrases inside one segment
            for k in range(1, MAXG + 1):
                if i + 1 <= nP and j + k <= nS:
                    ex, got = psyl[i] * rate, sum(sdur[j:j + k])
                    inner = sum(segs[q + 1][0] - segs[q][1] for q in range(j, j + k - 1))  # pauses inside one phrase are rare and short
                    c = c0 + (got - ex) ** 2 / max(ex, 0.2) + 0.15 * (k - 1) + 3.0 * inner
                    if c < cost[i + 1][j + k]:
                        cost[i + 1][j + k] = c; back[i + 1][j + k] = (i, j)
                if k > 1 and i + k <= nP and j + 1 <= nS:
                    ex, got = sum(psyl[i:i + k]) * rate, sdur[j]
                    c = c0 + (got - ex) ** 2 / max(ex, 0.2) + 0.6 * (k - 1)
                    if c < cost[i + k][j + 1]:
                        cost[i + k][j + 1] = c; back[i + k][j + 1] = (i, j)
    out = [None] * len(toks)
    i, j = nP, nS
    while (i, j) != (0, 0):
        pi, pj = back[i][j]
        idx = [w for a, b in P[pi:i] for w in range(a, b)]
        spread(idx, toks, wts, segs[pj:j], out)
        i, j = pi, pj
    return out


if __name__ == '__main__':
    mp3, txt, out = sys.argv[1:4]
    text = open(txt, encoding='utf8').read()
    segs = speech_segments(load(mp3))
    words = align(segs, text)
    json.dump(words, open(out, 'w'), indent=1)
    print(f'{len(words)} words over {len(segs)} speech stretches -> {out}')
