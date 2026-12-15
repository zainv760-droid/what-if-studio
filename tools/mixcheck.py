#!/usr/bin/env python3
"""python3 tools/mixcheck.py pNN -> flags for out/pNN.mix.wav: loudness (-16 LUFS +-1.5), true peak, voice still clearly on top, enough sound design."""
import json, os, re, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
p = sys.argv[1]; wav = os.path.join(ROOT, 'out', p + '.mix.wav'); rj = os.path.join(ROOT, 'out', p + '.mix.json')
flags = []
if not os.path.exists(wav) or not os.path.exists(rj): sys.exit(f'run: python3 tools/mix_audio.py {p}')
rep = json.load(open(rj))
r = subprocess.run(['ffmpeg', '-nostats', '-i', wav, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]); TP = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)[-1])
if not -17.5 <= I <= -14.5: flags.append(f'loudness {I} LUFS (want -16 +-1.5)')
if TP > -1.0: flags.append(f'true peak {TP} dBFS (want <= -1.0)')
if rep['voice_over_effects_db'] < 9: flags.append(f"effects too loud: voice only {rep['voice_over_effects_db']} dB above them (want >= 9)")
if rep['voice_over_effects_db'] > 30: flags.append('almost no effects/beds under the voice (want a real sound design)')
per10 = rep['cues'] / max(rep['duration'], 1) * 10
if per10 < 3: flags.append(f"only {rep['cues']} cues ({per10:.1f} per 10 s; want >= 3): add impacts/steps/whooshes on the action")
if not rep['beds']: flags.append('no ambience beds (set amb=... on shots)')
if not rep.get('has_score'): flags.append('no story music: add "score" to parts/<p>/sound.json (see references/demo2-approved/sound.example.json)')
print(f"{p}: {I} LUFS, true peak {TP} dBFS, voice {rep['voice_over_effects_db']} dB above effects, {rep['cues']} cues, {len(rep['beds'])} beds")
print('FLAGS:', 'none' if not flags else ''); [print(' -', f) for f in flags]
sys.exit(1 if flags else 0)
