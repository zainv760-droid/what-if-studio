#!/usr/bin/env python3
"""Build the final soundtrack of a part: voice + SFX cues + ambience beds + dark drone, ducked under the voice, loudness-normalised.
  python3 tools/mix_audio.py p03      -> out/p03.mix.wav (+ out/p03.mix.json report)    (render_part.py runs this automatically)
Sources of cues (all merged):
  1. SHOTS opts in parts/pNN/scenes.py : trans -> whoosh/glitch/..., amb -> crossfaded ambience bed, sfx=[(dt,name,gain_db),...]
  2. parts/pNN/sound.json : {"cues":[{"t":2.1,"sfx":"ping","gain":-16}], "beds":[{"sfx":"wind","t0":0,"t1":9,"gain":-28}],
                             "music":{"drone":-33, "swells":[{"t":22,"dur":4,"gain":-24}]}  (music:false = no drone)}
"""
import importlib.util, json, os, subprocess, sys
import numpy as np
from scipy.io import wavfile
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
from engine import sfx, music as mus
SR = sfx.SR
DEFAULT_GAIN = dict(whoosh=-17, whoosh_hi=-18, whoosh_down=-18, impact=-10, slam=-8, thud=-12, fall=-11, step=-19, heavy_step=-15, clank=-15, chain=-16,
                    heartbeat=-15, riser=-19, swell=-23, sting=-13, tick=-24, ping=-19, spoon=-24, glitch=-19, gasp=-19)
BED_GAIN = dict(crickets=-29, wind=-27, traffic=-29, room=-35, birds=-29, hum=-36, monitor=-27, drone=-32)
TRANS_SFX = dict(whip='whoosh', push='whoosh_down', zoom='whoosh_hi', glitch='glitch', dip='swell_short', flashwhite='riser_short', dissolve=None, cut=None)


def db(g): return 10 ** (g / 20)


def load_voice(path):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', path, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(raw, np.float32).copy()


def put(buf, x, t, gain_db, pan=0.0):
    i = int(max(t, 0) * SR)
    if i >= buf.shape[0]: return
    x = x[:buf.shape[0] - i] * db(gain_db); a = (pan + 1) * np.pi / 4
    buf[i:i + len(x), 0] += x * np.cos(a) * 1.414; buf[i:i + len(x), 1] += x * np.sin(a) * 1.414


def build(part, out_wav=None, quiet=False):
    pdir = os.path.join(ROOT, 'parts', part)
    voice = load_voice(os.path.join(pdir, 'voice.mp3')); n = len(voice)
    sp = np.abs(voice[voice != 0]); ref = np.percentile(sp, 95) if len(sp) else 1.0
    voice = voice / ref * 0.55                                   # speech peaks around -5 dBFS
    cues, beds = [], []
    try:  # shot-level opts
        spec = importlib.util.spec_from_file_location('scenes_' + part, os.path.join(pdir, 'scenes.py')); m = importlib.util.module_from_spec(spec); spec.loader.exec_module(m)
        from engine.shots import TRANS_D
        for sh in sorted(m.SHOTS, key=lambda s: s[0]):
            t0, t1 = sh[0], sh[1]; o = sh[3] if len(sh) > 3 else {}
            k = o.get('trans', 'cut'); d = o.get('d', TRANS_D.get(k, 0)); name = TRANS_SFX.get(k)
            if name and t0 > 0.05:
                if name == 'swell_short': cues.append(dict(t=t0 - d * .5, sfx='swell', params=dict(dur=1.2), gain=-24))
                elif name == 'riser_short': cues.append(dict(t=t0 - d, sfx='riser', params=dict(dur=0.8), gain=-22))
                else: cues.append(dict(t=t0 - d * .55 if name.startswith('whoosh') else t0 - d * .3, sfx=name, gain=DEFAULT_GAIN.get(name, -18)))
            if o.get('amb'): beds.append(dict(sfx=o['amb'], t0=t0 - 0.2, t1=t1 + 0.2, gain=o.get('amb_gain', BED_GAIN.get(o['amb'], -33)), duck=5))
            for e in o.get('sfx', []):
                dt, nm, g = e[0], e[1], (e[2] if len(e) > 2 else DEFAULT_GAIN.get(e[1], -14)); pr = e[3] if len(e) > 3 else {}
                cues.append(dict(t=t0 + dt, sfx=nm, gain=g, params=pr))
    except Exception as ex:
        print('(no shot opts read:', ex, ')')
    sj = os.path.join(pdir, 'sound.json'); music = {'drone': BED_GAIN['drone']}
    if os.path.exists(sj):
        j = json.load(open(sj)); cues += j.get('cues', []); beds += j.get('beds', [])
        if 'music' in j: music = j['music']
    L = np.zeros((n, 2), np.float32)
    voice_env = np.sqrt(np.convolve(voice ** 2, np.ones(int(0.04 * SR)) / int(0.04 * SR), 'same'))
    act = (voice_env > 0.03).astype(np.float32)
    k_att, k_rel = np.exp(-1 / (0.04 * SR)), np.exp(-1 / (0.30 * SR)); sm_ = np.zeros(n, np.float32); y = 0.0
    for i in range(0, n, 1):  # smoothed voice activity (attack 40 ms / release 300 ms)
        y = k_att * y + (1 - k_att) * act[i] if act[i] > y else k_rel * y + (1 - k_rel) * act[i]; sm_[i] = y
    def duck(db_amt): return 10 ** (-(db_amt * sm_) / 20)
    bed_mix = np.zeros((n, 2), np.float32)
    for b in beds:
        t0, t1 = max(b['t0'], 0), min(b['t1'], n / SR)
        if t1 - t0 < 0.3: continue
        x = sfx.make(b['sfx'], dur=round(t1 - t0, 2)) if b['sfx'] in sfx.BEDS else sfx.make(b['sfx'])
        x = x.copy(); f = min(len(x) // 2, int(0.3 * SR)); x[:f] *= np.linspace(0, 1, f); x[-f:] *= np.linspace(1, 0, f)
        i = int(t0 * SR); seg = np.zeros(n, np.float32); seg[i:i + len(x)] = x[:n - i] * db(b.get('gain', BED_GAIN.get(b['sfx'], -33)))
        seg *= duck(b.get('duck', 5)); bed_mix[:, 0] += seg; bed_mix[:, 1] += seg
    score = None
    if os.path.exists(sj) and 'score' in json.load(open(sj)):
        score = mus.render_score(json.load(open(sj))['score'], n / SR); music = False   # story score replaces the drone
    if music:
        g = music.get('drone', BED_GAIN['drone']) if isinstance(music, dict) else None
        if g is not None:
            x = sfx.make('drone', dur=round(n / SR, 1)); seg = np.zeros(n, np.float32); seg[:min(n, len(x))] = x[:n] * db(g); seg *= duck(8); bed_mix[:, 0] += seg; bed_mix[:, 1] += seg
        for s_ in (music.get('swells', []) if isinstance(music, dict) else []):
            x = sfx.make('swell', dur=s_['dur']); i = int(s_['t'] * SR); seg = np.zeros(n, np.float32); xx = x[:n - i]; seg[i:i + len(xx)] = xx * db(s_.get('gain', -24)); seg *= duck(5)
            bed_mix[:, 0] += seg; bed_mix[:, 1] += seg
    if score is not None:   # approved levels: music rms ~ -10 dB under the speech level in pauses, ~ -15 dB while speaking, fade out at the end
        sc_rms = np.sqrt(np.mean(score ** 2) + 1e-12); sp_r = np.sqrt(np.mean(voice[sm_ > .5] ** 2) + 1e-12) if (sm_ > .5).any() else 0.1
        score = score * (sp_r * 0.32 / sc_rms) * (1 - 0.45 * sm_); fo = int(SR * .35); score[-fo:] *= np.linspace(1, 0, fo)
        bed_mix[:, 0] += score.astype(np.float32); bed_mix[:, 1] += score.astype(np.float32)
    cue_mix = np.zeros((n, 2), np.float32)
    for c in cues:
        pr = dict(c.get('params', {})); nm = c['sfx']
        if nm in ('step', 'heavy_step', 'clank', 'chain', 'impact', 'slam', 'thud', 'fall', 'glitch', 'whoosh', 'whoosh_hi', 'whoosh_down'): pr.setdefault('seed', int(c['t'] * 100) % 97)
        put(cue_mix, sfx.make(nm, **pr), c['t'], c.get('gain', DEFAULT_GAIN.get(nm, -14)), c.get('pan', 0.0))
    mix = bed_mix + cue_mix; mix[:, 0] += voice; mix[:, 1] += voice
    peak = float(np.max(np.abs(mix))) or 1.0
    if peak > 0.98: mix *= 0.98 / peak
    # report: how loud are bed+cues relative to the voice while the voice speaks
    sp_mask = sm_ > 0.5; v_rms = float(np.sqrt(np.mean(voice[sp_mask] ** 2))) if sp_mask.any() else 1.0
    o_rms = float(np.sqrt(np.mean((bed_mix + cue_mix)[sp_mask] ** 2))) if sp_mask.any() else 0.0
    out_wav = out_wav or os.path.join(ROOT, 'out', part + '.mix.wav'); os.makedirs(os.path.dirname(out_wav), exist_ok=True)
    tmp = out_wav + '.tmp.wav'; wavfile.write(tmp, SR, mix.astype(np.float32))
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', tmp, '-af', 'loudnorm=I=-16:TP=-1.5:LRA=11,aresample=44100', '-ac', '2', '-c:a', 'pcm_s16le', out_wav], check=True); os.remove(tmp)
    rep = dict(part=part, duration=round(n / SR, 2), has_score=score is not None, cues=len(cues), cue_list=sorted([(round(c['t'], 2), c['sfx']) for c in cues]), beds=[(round(b['t0'], 2), round(b['t1'], 2), b['sfx']) for b in beds],
               voice_over_effects_db=round(20 * np.log10(v_rms / (o_rms + 1e-9)), 1))
    json.dump(rep, open(os.path.join(ROOT, 'out', part + '.mix.json'), 'w'), indent=1)
    if not quiet: print(f'{part}: mix -> {out_wav}  cues={len(cues)} beds={len(beds)} voice is {rep["voice_over_effects_db"]} dB above effects')
    return out_wav


if __name__ == '__main__':
    build(sys.argv[1])
