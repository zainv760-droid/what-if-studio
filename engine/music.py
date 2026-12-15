"""Story music (ported 1:1 from the owner-approved demo2 score): pads, plucks, bells, pulse. Mono float arrays at SR.
Score spec (list of dicts, see docs/SOUND.md):
  {"t":0,   "pad":[45,52,57,60], "dur":4.5, "gain":1.0}       chord pad, MIDI notes (69 = A4)
  {"t":13.4,"seq":[72,76,79],    "step":0.375,"inst":"pluck","gain":0.42}   melody: one note every `step` s (inst pluck|bell)
  {"t":27.2,"bell":81,"gain":0.2}                              single bell
  {"t0":0,"t1":13,"pulse":33,"step":0.5882,"gain":0.55}        low pulse (e.g. walking pace)
"""
import numpy as np
SR = 44100


def nf(n): return 440 * 2 ** ((n - 69) / 12)
def tt(d): return np.arange(int(SR * d)) / SR


def env(x, a=.005, r=.05):
    n = len(x); e = np.ones(n); na, nr = min(n, int(SR * a)), min(n, int(SR * r))
    e[:na] *= np.linspace(0, 1, na); e[n - nr:] *= np.linspace(1, 0, nr)
    return x * e


def sine(f, d, decay=0.0):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-decay * t)


def pluck(f, d=.9): return env(sine(f, d, 4.5) + .4 * sine(2 * f, d, 7) + .15 * sine(3 * f, d, 10))
def bell(f, d=1.6): return env(sine(f, d, 2.6) + .5 * sine(f * 2.76, d, 5) + .2 * sine(f * 5.4, d, 9))


def pad(freqs, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * f * t) + np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t) for f in freqs)
    return env(x / (2.3 * len(freqs)) * (1 + .15 * np.sin(2 * np.pi * .35 * t)), .6, .7)


def _put(bus, t, x, g=1.0):
    i = int(t * SR)
    if i >= len(bus): return
    x = x[:max(0, len(bus) - i)]; bus[i:i + len(x)] += x * g


def render_score(spec, total):
    bus = np.zeros(int(total * SR))
    for it in spec:
        g = it.get('gain', 1.0)
        if 'pad' in it: _put(bus, it['t'], pad([nf(n) for n in it['pad']], it['dur']), g)
        elif 'seq' in it:
            inst = pluck if it.get('inst', 'pluck') == 'pluck' else bell
            for i, n in enumerate(it['seq']): _put(bus, it['t'] + i * it.get('step', .375), inst(nf(n), it.get('dur', .9 if inst is pluck else 1.6)), g)
        elif 'bell' in it: _put(bus, it['t'], bell(nf(it['bell']), it.get('dur', 1.6)), g)
        elif 'pluck' in it: _put(bus, it['t'], pluck(nf(it['pluck']), it.get('dur', .9)), g)
        elif 'pulse' in it:
            for t in np.arange(it['t0'], it['t1'], it.get('step', .5882)): _put(bus, t, env(sine(nf(it['pulse']), .4, 7)), g)
    return bus
