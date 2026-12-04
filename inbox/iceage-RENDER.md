# MUSE: iceage, footage + render + join (saare 20 parts: iceage-p01 .. iceage-p20)

Pehle inbox/iceage-MUSE.md ke 11 footage slots bharo (python scripts/footage.py scan, status). Phir render.
Rules: koi API key/token print ya commit mat karo. voice.py kabhi mat chalana (--force to bilkul nahi). Stock footage sirf free sources se, MUSE.md ke rules ke mutabiq.

## Setup (ek baar)
```
bash setup.sh
export REMOTION_BROWSER=<chrome ka path>   # optional, warna Remotion apna Chrome download karega
```

## Har part render + master (studio/ folder se)
```
cd studio
for n in 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17 18 19 20; do
  python ../scripts/master.py iceage-p$n
done
```
Output: out/iceage-pNN/iceage-pNN-final.mp4 (-14 LUFS). sfx.wav/voice.wav/music.wav public/iceage-pNN/ mein pehle se hain; sfx.py ya voice.py dobara chalane ki zaroorat nahi.
Footage MISSING ho to part render mat karo, owner ko batao (python ../scripts/footage.py status iceage-pNN).

## Join
```
python ../scripts/concat_parts.py iceage
```
Output: out/iceage/iceage-full.mp4 (20 parts, ~20:17, loudnorm -14 LUFS).

## Check
- ffprobe se length ~1217 s honi chahiye.
- Har join (part boundary) par ek bar dekho/suno: awaaz ya picture jump na ho.
- out/ git mein nahi jata, final mp4 owner ko seedha do.
