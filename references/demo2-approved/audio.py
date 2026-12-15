#!/usr/bin/env python3
"""demo2 sound: synthesized music + SFX under the voice-over, muxed into out/demo2.mp4.
Run AFTER tools/render_part.py demo2 (which writes voice only):  python3 parts/demo2/audio.py"""
import os, subprocess, wave
import numpy as np

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(os.path.dirname(HERE))
SR, TOTAL = 44100, 30.61
N = int(SR * TOTAL)
R = np.random.default_rng(3)
music = np.zeros(N); sfx = np.zeros(N)


def tt(d): return np.arange(int(SR * d)) / SR


def put(bus, t, x, g=1.0):
    i = int(t * SR); x = x[:max(0, N - i)]
    bus[i:i + len(x)] += x * g


def env(x, a=.005, r=.05):
    n = len(x); e = np.ones(n); na, nr = min(n, int(SR * a)), min(n, int(SR * r))
    e[:na] *= np.linspace(0, 1, na); e[n - nr:] *= np.linspace(1, 0, nr)
    return x * e


def band(x, lo, hi):
    f = np.fft.rfft(x); q = np.fft.rfftfreq(len(x), 1 / SR)
    f[(q < lo) | (q > hi)] = 0
    y = np.fft.irfft(f, len(x))
    return y / (np.abs(y).max() + 1e-9)


def sine(f, d, decay=0.0):
    t = tt(d); return np.sin(2 * np.pi * f * t) * np.exp(-decay * t)


def sweep(f0, f1, d):
    t = tt(d); return np.sin(2 * np.pi * np.cumsum(np.linspace(f0, f1, len(t))) / SR)


def thud(d=.35): return env(sweep(110, 38, d) * np.exp(-9 * tt(d)) + .35 * band(R.standard_normal(len(tt(d))), 60, 500) * np.exp(-22 * tt(d)))


def clank(d=.5): return env(sum(sine(f, d, k) * a for f, k, a in ((523, 14, .5), (1187, 11, .35), (2093, 16, .2), (3141, 22, .12))))


def whoosh(d=.4, lo=300, hi=3500):
    x = band(R.standard_normal(len(tt(d))), lo, hi); return x * np.sin(np.pi * np.linspace(0, 1, len(x))) ** 2


def pluck(f, d=.9): return env(sine(f, d, 4.5) + .4 * sine(2 * f, d, 7) + .15 * sine(3 * f, d, 10))


def bell(f, d=1.6): return env(sine(f, d, 2.6) + .5 * sine(f * 2.76, d, 5) + .2 * sine(f * 5.4, d, 9))


def pad(freqs, d):
    t = tt(d)
    x = sum(np.sin(2 * np.pi * f * t) + np.sin(2 * np.pi * f * 1.004 * t) + .25 * np.sin(4 * np.pi * f * t) for f in freqs)
    return env(x / (2.3 * len(freqs)) * (1 + .15 * np.sin(2 * np.pi * .35 * t)), .6, .7)


def nf(n): return 440 * 2 ** ((n - 69) / 12)


# ---- music: dread (A minor) -> warm porch (C major) -> fever tension -> anklet mystery
for t0, d, notes in ((0, 4.5, (45, 52, 57, 60)), (4.3, 4.7, (41, 48, 57, 60)), (8.8, 4.6, (40, 47, 55, 59))):
    put(music, t0, pad([nf(n) for n in notes], d), 1.0)
for t in np.arange(0.0, 13.0, .5882):            # slow pulse at walking pace
    put(music, t, env(sine(nf(33), .4, 7)), .55)
for t0, notes in ((13.28, (48, 55, 64)), (15.5, (45, 52, 60)), (17.6, (41, 48, 57))):
    put(music, t0, pad([nf(n) for n in notes], 2.7), .6)
for i, n in enumerate((72, 76, 79, 76, 69, 72, 76, 72, 65, 69, 72, 69, 67, 71, 74, 79, 76, 72)):
    put(music, 13.4 + i * .375, pluck(nf(n)), .42)
put(music, 20.1, pad([nf(n) for n in (38, 45, 53)], 3.0), .9)
put(music, 22.8, pad([nf(n) for n in (37, 44, 52)], 4.4), .9)
for i, t in enumerate(np.arange(20.3, 27.0, .47)):
    put(music, t, pluck(nf(62 if i % 2 else 57), .35), .22)
put(music, 26.9, pad([nf(n) for n in (33, 45, 51, 56)], 3.7), 1.0)
for t, n in ((27.2, 81), (27.9, 87), (28.6, 80), (29.3, 76)):
    put(music, t, bell(nf(n)), .2)

# ---- sfx
CUTS = [1.4, 2.86, 4.0, 4.89, 7.28, 8.7, 10.12, 11.45, 14.69, 16.0, 17.6, 19.0, 20.21, 21.5, 22.82, 24.25, 25.45, 28.6, 29.7]
for c in CUTS:
    put(sfx, max(0, c - .14), whoosh(.28, 600, 5000), .10)
for k in range(1):
    put(sfx, 0, whoosh(.9, 100, 1500), .35); put(sfx, .02, thud(.6), .6)
for t in [(0.5 + k) / 1.7 for k in range(3) if (0.5 + k) / 1.7 < 1.4]:
    put(sfx, t, thud(), .45); put(sfx, t, clank(.3), .14)
for t in [1.4 + k / 1.7 for k in range(3)]:       # heavy 500 LB steps
    if t < 2.86: put(sfx, t, thud(.45), .95); put(sfx, t, clank(), .32)
put(sfx, 3.0, sweep(900, 220, 1.0) * np.linspace(0, 1, len(tt(1.0))) ** 1.5, .14)   # falling
put(sfx, 3.0, whoosh(1.1, 400, 4000), .35)
put(sfx, 4.14, thud(.7), 1.2); put(sfx, 4.14, band(R.standard_normal(len(tt(.3))), 200, 2500) * np.exp(-12 * tt(.3)), .4)
for i in range(10):                               # step counter ticks
    put(sfx, 4.89 + .25 + .15 * (i + 1) - .15, env(sine(900 + 70 * i, .09, 35)), .3)
x = tt(1.3)                                        # scream echo / ringing
ring = env(sum(np.sin(2 * np.pi * np.cumsum(f * (1 + .03 * np.sin(2 * np.pi * 7 * x))) / SR) for f in (880, 1320)) / 2 * np.exp(-1.8 * x), .08, .3)
for k, g in enumerate((.2, .11, .06)):
    put(sfx, 7.45 + k * .42, ring, g)
for t in (8.75, 9.2, 9.65):
    put(sfx, t, thud(.22), .55); put(sfx, t + .16, thud(.2), .35)
for k in range(3):
    t = 10.12 + k / 2.0
    put(sfx, t, thud(.45), .9); put(sfx, t, clank(), .3)
for k in range(3):
    put(sfx, 11.6 + k * .55, thud(.3), .5 * .75 ** k); put(sfx, 11.6 + k * .55, clank(.3), .14 * .75 ** k)
put(sfx, 12.4, whoosh(.95, 200, 6000) * np.linspace(0, 1, len(tt(.95))), .55)      # rewind into flashback
put(sfx, 13.28, bell(1046), .28); put(sfx, 13.28, bell(1568), .18)


def chirp():
    return env(sweep(2800, 4300, .09), .01, .03)


for t in (13.6, 13.75, 14.9, 16.4, 16.55, 16.7, 18.0, 19.3, 19.45):
    put(sfx, t, chirp(), .09)
for k in range(30):                                # spoon clinks on the bowl
    t = k / 1.15
    if 14.69 < t < 17.6: put(sfx, t, env(sine(2450, .12, 30) + .6 * sine(3700, .12, 40)), .2)
put(sfx, 17.85, env(sweep(300, 900, .12)), .35); put(sfx, 17.85, bell(1318, .8), .2)     # "18"
for k in range(2):
    put(sfx, 19.15 + k * .52, env(sweep(250, 520, .14)), .18)
for t in (20.35, 21.15, 21.95):                     # heartbeat
    put(sfx, t, thud(.25), .6); put(sfx, t + .22, thud(.22), .42)
for t in (21.62, 21.82, 22.02):
    put(sfx, t, env(sine(1900, .1)), .14)
for t in (22.85, 23.55, 24.3, 25.05):               # hospital monitor
    put(sfx, t, env(sine(988, .13), .005, .02), .16)
for i in range(3):
    put(sfx, 22.92 + .28 * i, env(sweep(420 - 40 * i, 250 - 30 * i, .18)), .2)
put(sfx, 25.9, whoosh(.45, 150, 1200), .35); put(sfx, 26.15, env(sweep(90, 55, 1.0), .05, .4), .5)
put(sfx, 27.08, thud(.8), .7)
for t in np.arange(27.15, 29.6, .42):               # crickets
    for j in range(3):
        put(sfx, t + j * .05, env(sine(4200, .03), .004, .008), .06)
put(sfx, 28.95, clank(.7), .18)
put(sfx, 29.72, clank(1.0), .55); put(sfx, 29.72, bell(622, 1.0), .35); put(sfx, 29.72, thud(.7), .8)

# ---- mix: music ducks under the voice
raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', os.path.join(HERE, 'voice.mp3'), '-f', 'f32le', '-ac', '1', '-ar', str(SR), '-'],
                     capture_output=True, check=True).stdout
v = np.zeros(N); a = np.frombuffer(raw, np.float32)[:N]; v[:len(a)] = a
rms = lambda x: np.sqrt(np.mean(x ** 2) + 1e-12)
win = int(SR * .12)
talk = np.convolve((np.abs(v) > .02).astype(float), np.ones(win) / win, 'same')
talk = np.convolve((talk > .15).astype(float), np.ones(win * 2) / (win * 2), 'same')
vr = rms(v[talk > .5])
music *= vr * .32 / rms(music)                      # about -10 dB against the voice in pauses
music *= 1 - .45 * talk                             # about -15 dB while speaking
sfx *= .5 * np.abs(v).max() / .8
sfx *= 1 - .25 * talk
fade = np.ones(N); n = int(SR * .35); fade[-n:] = np.linspace(1, 0, n)
music *= fade
mix = v + music + sfx
mix = np.tanh(mix * 1.05) if np.abs(mix).max() > .97 else mix
mix *= min(1.0, .95 / np.abs(mix).max())
print(f"speaking: voice {20*np.log10(vr):.1f} dB | music {20*np.log10(rms(music[talk > .5])):.1f} dB | sfx {20*np.log10(rms(sfx[talk > .5])):.1f} dB | peak {np.abs(mix).max():.2f}")

wav = '/tmp/demo2_mix.wav'
with wave.open(wav, 'wb') as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix * 32767).astype(np.int16).tobytes())
mp4 = os.path.join(ROOT, 'out', 'demo2.mp4'); tmp = '/tmp/demo2_av.mp4'
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', mp4, '-i', wav, '-map', '0:v', '-map', '1:a', '-c:v', 'copy',
                '-c:a', 'aac', '-b:a', '192k', '-shortest', tmp], check=True)
subprocess.run(['cp', tmp, mp4], check=True)
print('muxed ->', mp4)
