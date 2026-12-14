"""Procedural sound effects (numpy/scipy, no downloads). All return float32 mono arrays at SR=44100, peak ~1.0.
Use via make(name, **params). Names: see SFX at the bottom and docs/SOUND.md."""
import numpy as np
from scipy import signal

SR = 44100


def _n(d): return int(d * SR)
def _t(d): return np.arange(_n(d), dtype=np.float32) / SR
def _noise(d, seed=0): return np.random.default_rng(seed).standard_normal(_n(d)).astype(np.float32)
def _sos(kind, f, order=2): return signal.butter(order, f, btype=kind, fs=SR, output='sos')
def _lp(x, fc, order=2): return signal.sosfilt(_sos('low', min(fc, SR / 2 - 200), order), x).astype(np.float32)
def _hp(x, fc, order=2): return signal.sosfilt(_sos('high', fc, order), x).astype(np.float32)
def _bp(x, lo, hi, order=2): return signal.sosfilt(_sos('band', [lo, min(hi, SR / 2 - 200)], order), x).astype(np.float32)
def _norm(x, peak=1.0): return (x / (np.max(np.abs(x)) + 1e-9) * peak).astype(np.float32)


def _fade(x, a=0.004, r=0.03):
    x = x.copy(); na, nr = max(1, _n(a)), max(1, min(_n(r), len(x) // 2))
    x[:na] *= np.linspace(0, 1, na); x[-nr:] *= np.linspace(1, 0, nr); return x


def _reverb(x, wet=0.25, tail=0.8, seed=1):
    ir = _noise(tail, seed) * np.exp(-_t(tail) * 6.0 / tail); ir = _lp(ir, 5000)
    ir[:int(0.012 * SR)] *= np.linspace(0, 1, int(0.012 * SR))
    y = signal.fftconvolve(x, ir / (np.sqrt(np.sum(ir ** 2)) + 1e-9))
    out = np.zeros(len(y), np.float32); out[:len(x)] = x; out += wet * y.astype(np.float32); return out


def whoosh(dur=0.55, up=True, bright=1.0, seed=0):
    t = _t(dur); out = np.zeros(len(t), np.float32)
    for k, fc in enumerate(np.geomspace(220, 5200 * bright, 8)):
        pk = ((k / 7 if up else 1 - k / 7) * 0.65 + 0.1) * dur
        out += _bp(_noise(dur, seed + k), fc / 1.35, fc * 1.35) * np.exp(-((t - pk) / (0.17 * dur)) ** 2)
    return _fade(_norm(out * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 0.7))


def impact(dur=0.9, f0=48, seed=0, punch=1.0, wet=0.18):
    t = _t(dur); f = f0 + 85 * np.exp(-t * 22); body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 6.5)
    nz = _lp(_noise(dur, seed), 1200) * np.exp(-t * 38) * 0.9
    click = _hp(_noise(dur, seed + 1), 2500) * np.exp(-t * 160) * 0.35 * punch
    x = np.tanh(1.8 * (body + nz + click)); x = _reverb(x, wet, 0.5)[:_n(dur)]
    return _fade(_norm(x))


def slam(dur=1.4, seed=0):
    x = impact(dur, f0=40, seed=seed, punch=1.4, wet=0.0); return _fade(_norm(_reverb(x, 0.45, 1.0)[:_n(dur)]))


def thud(dur=0.4, seed=0):
    t = _t(dur); body = np.sin(2 * np.pi * np.cumsum(40 + 40 * np.exp(-t * 25)) / SR) * np.exp(-t * 12)
    nz = _lp(_noise(dur, seed), 500) * np.exp(-t * 30); return _fade(_norm(np.tanh(1.5 * (body + 0.7 * nz))))


def fall(dur=0.6, seed=0):
    t = _t(dur); cloth = _bp(_noise(dur, seed), 200, 2200) * np.exp(-t * 14) * 0.5
    x = np.zeros(_n(dur), np.float32); th = thud(0.4, seed); x[:len(th)] += th; x += cloth; return _fade(_norm(x))


def step(dur=0.25, heavy=False, seed=0):
    t = _t(dur); fc, dk, f = (700, 38, 62) if heavy else (1500, 60, 95)
    x = _lp(_noise(dur, seed), fc) * np.exp(-t * dk) + np.sin(2 * np.pi * f * t) * np.exp(-t * (28 if heavy else 40)) * 0.9
    if heavy:
        c = clank(0.2, seed=seed + 3, pitch=1.5); x[:len(c)] += 0.35 * c[:len(x)]
    return _fade(_norm(x), 0.002, 0.02)


def clank(dur=0.8, seed=0, pitch=1.0):
    t = _t(dur); r = np.random.default_rng(seed); x = np.zeros(len(t), np.float32)
    for f, a, dk in ((430, 1.0, 7), (1130, .7, 9), (1870, .5, 12), (2790, .35, 15), (4100, .25, 20)):
        f2 = f * pitch * (1 + 0.04 * r.standard_normal()); x += a * np.sin(2 * np.pi * f2 * t + r.uniform(0, 6)) * np.exp(-t * dk)
    x += _hp(_noise(dur, seed), 3000) * np.exp(-t * 200) * 0.5
    return _fade(_norm(x), 0.001, 0.05)


def chain(dur=1.0, seed=0, hits=8):
    r = np.random.default_rng(seed); x = np.zeros(_n(dur + 0.4), np.float32)
    for k, tt in enumerate(np.sort(r.uniform(0, dur * 0.8, hits))):
        c = clank(0.35, seed=seed + k, pitch=r.uniform(0.9, 1.7)) * (0.9 - 0.07 * k); i = int(tt * SR); x[i:i + len(c)] += c[:len(x) - i]
    return _fade(_norm(x[:_n(dur)]))


def heartbeat(dur=1.0, seed=0):
    t = _t(dur); x = np.zeros(len(t), np.float32)
    for off, a in ((0.0, 1.0), (0.30, 0.75)):
        tt = np.clip(t - off, 0, None); x += a * np.sin(2 * np.pi * 52 * tt) * np.exp(-tt * 16) * (t >= off)
    return _fade(_norm(np.tanh(1.4 * x)))


def riser(dur=2.5, seed=0):
    t = _t(dur); w = whoosh(dur, up=True, bright=1.2, seed=seed)[:len(t)]; w = np.pad(w, (0, len(t) - len(w)))
    tone = np.sin(2 * np.pi * np.cumsum(150 + 1350 * (t / dur) ** 2) / SR) * 0.35
    return _fade(_norm((w * 0.8 + tone) * (t / dur) ** 1.6), 0.01, 0.01)


def swell(dur=3.0, notes=(110.0, 164.8, 220.0, 261.6), seed=0):
    t = _t(dur); x = sum(np.sin(2 * np.pi * f * t) + 0.4 * np.sin(2 * np.pi * 2 * f * t * 1.002) for f in notes)
    x = _lp(x.astype(np.float32), 1400) * np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 2
    return _fade(_norm(_reverb(x, 0.3, 1.2)[:_n(dur)]), 0.05, 0.2)


def drone(dur=10.0, f=55.0, seed=0):
    t = _t(dur); x = np.zeros(len(t), np.float32)
    for ff in (f, f * 1.007, f * 1.5):
        x += sum(np.sin(2 * np.pi * k * ff * t) / k for k in range(1, 9))
    x = _lp(x, 420) * (1 + 0.12 * np.sin(2 * np.pi * 0.13 * t))
    fi = min(_n(1.5), len(x) // 2); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi); return _norm(x)


def wind(dur=5.0, seed=0):
    t = _t(dur); slow = _lp(_noise(dur, seed + 9), 0.6, 1); slow = 0.55 + 0.45 * slow / (np.max(np.abs(slow)) + 1e-9)
    x = _bp(_noise(dur, seed), 140, 900) * slow
    fi = min(_n(.6), len(x) // 2); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi); return _norm(x)


def crickets(dur=5.0, seed=0):
    t = _t(dur); r = np.random.default_rng(seed); x = np.zeros(len(t), np.float32)
    for v in range(3):
        f = 4100 + 250 * v; ph = r.uniform(0, 1); per = 0.42 + 0.05 * v
        gate = ((((t + ph) % per) < 0.16) & (((t * 26 + ph * 7) % 1) < 0.62)).astype(np.float32)
        x += np.sin(2 * np.pi * f * t) * _lp(gate, 200, 1) * 0.5
    return _norm(x * 0.9)


def birds(dur=5.0, seed=0):
    r = np.random.default_rng(seed); x = np.zeros(_n(dur), np.float32)
    for tt in np.sort(r.uniform(0, max(dur - 0.4, 0.1), max(3, int(dur * 1.4)))):
        d = r.uniform(0.09, 0.22); t = _t(d); f1, f2 = r.uniform(2600, 4800), r.uniform(2600, 5200)
        f = np.linspace(f1, f2, len(t)) + 90 * np.sin(2 * np.pi * 28 * t); c = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / d) ** 1.5
        i = int(tt * SR); x[i:i + len(c)] += (c * r.uniform(.4, 1))[:len(x) - i]
    return _norm(x)


def traffic(dur=6.0, seed=0):
    t = _t(dur); x = _lp(_noise(dur, seed), 260) * 0.8; r = np.random.default_rng(seed)
    for pk in r.uniform(0.2 * dur, 0.9 * dur, 2):
        x += _bp(_noise(dur, seed + 5), 350, 1600) * np.exp(-((t - pk) / 0.9) ** 2) * 0.5
    fi = min(_n(.6), len(x) // 2); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi); return _norm(x)


def hum(dur=5.0, f=120.0, seed=0):
    t = _t(dur); x = sum(np.sin(2 * np.pi * f * k * t) / k for k in (1, 2, 3, 4)) + 0.15 * _noise(dur, seed)
    fi = min(_n(.4), len(x) // 2); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi); return _norm(_lp(x.astype(np.float32), 900))


def room(dur=5.0, seed=0):
    x = _lp(_noise(dur, seed), 380) * (1 + 0.2 * np.sin(2 * np.pi * 0.2 * _t(dur)))
    fi = min(_n(.5), len(x) // 2); x[:fi] *= np.linspace(0, 1, fi); x[-fi:] *= np.linspace(1, 0, fi); return _norm(x)


def monitor(dur=5.0, seed=0):
    t = _t(dur); x = np.zeros(len(t), np.float32)
    for tt in np.arange(0.2, dur - 0.15, 1.05):
        d = _t(0.11); b = np.sin(2 * np.pi * 1000 * d) * np.exp(-d * 18); i = int(tt * SR); x[i:i + len(b)] += b
    return _norm(x + 0.02 * _noise(dur, seed))


def tick(dur=0.08, seed=0):
    t = _t(dur); return _fade(_norm(np.sin(2 * np.pi * 1800 * t) * np.exp(-t * 90) + _hp(_noise(dur, seed), 3000) * np.exp(-t * 150) * 0.3), 0.0005, 0.01)


def ping(dur=0.9, f=1320.0):
    t = _t(dur); x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.5 * t) + 0.25 * np.sin(2 * np.pi * f * 2.01 * t)) * np.exp(-t * 5.5)
    return _fade(_norm(_reverb(x.astype(np.float32), .25, .6)[:_n(dur)]), 0.001, 0.1)


def spoon(dur=0.3, seed=0):
    t = _t(dur); x = (np.sin(2 * np.pi * 3300 * t) + .6 * np.sin(2 * np.pi * 4950 * t)) * np.exp(-t * 28); return _fade(_norm(x), 0.0005, 0.05)


def glitch(dur=0.25, seed=0):
    r = np.random.default_rng(seed); x = np.zeros(_n(dur), np.float32)
    for _ in range(7):
        i = int(r.uniform(0, dur * 0.8) * SR); l = int(r.uniform(0.01, 0.05) * SR); seg = _noise(0.06, int(r.integers(0, 999)))[:l]
        seg = np.round(seg * 3) / 3; x[i:i + l] += seg[:len(x) - i] * r.uniform(.4, 1)
    return _fade(_norm(x), 0.001, 0.02)


def gasp(dur=0.5, seed=0):
    t = _t(dur); x = _bp(_noise(dur, seed), 700, 3500) * (t / 0.12).clip(0, 1) * np.exp(-np.clip(t - 0.12, 0, None) * 7); return _fade(_norm(x), 0.01, 0.05)


def sting(dur=2.8, seed=0):
    t = _t(dur); im = impact(1.0, f0=44, seed=seed); sw = swell(dur, notes=(110.0, 130.8, 164.8), seed=seed)
    x = np.zeros(len(t), np.float32); x[:len(im)] += im; x += 0.55 * sw[:len(x)] * np.exp(-t * 0.6)
    return _fade(_norm(_reverb(x, .3, 1.2)[:_n(dur)]), 0.002, 0.3)


SFX = dict(whoosh=whoosh, whoosh_hi=lambda dur=0.4, seed=0: whoosh(dur, True, 1.6, seed), whoosh_down=lambda dur=0.5, seed=0: whoosh(dur, False, 1.0, seed),
           impact=impact, slam=slam, thud=thud, fall=fall, step=step, heavy_step=lambda dur=0.3, seed=0: step(dur, True, seed), clank=clank, chain=chain,
           heartbeat=heartbeat, riser=riser, swell=swell, drone=drone, wind=wind, crickets=crickets, birds=birds, traffic=traffic, hum=hum, room=room,
           monitor=monitor, tick=tick, ping=ping, spoon=spoon, glitch=glitch, gasp=gasp, sting=sting)
BEDS = {'crickets', 'wind', 'traffic', 'room', 'birds', 'hum', 'monitor', 'drone'}
_cache = {}


def make(name, **params):
    key = (name, tuple(sorted(params.items())))
    if key not in _cache:
        if name not in SFX: raise KeyError(f'unknown sfx {name!r}; available: {sorted(SFX)}')
        _cache[key] = SFX[name](**params).astype(np.float32)
    return _cache[key]
