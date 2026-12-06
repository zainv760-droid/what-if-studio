# MUSE: grocery, render + join (saare 15 parts: grocery-p01 .. grocery-p15)

Footage ki zaroorat nahi (inbox/grocery-MUSE.md: koi footage slot nahi). Seedha render karo.
Rules: koi API key/token print ya commit mat karo. voice.py kabhi mat chalana (--force to bilkul nahi). sfx.py bhi dobara mat chalao:
voice.wav / sfx.wav / music.wav public/grocery-pNN/ mein pehle se hain.

## Setup (ek baar)
```
bash setup.sh
export REMOTION_BROWSER=<chrome ka path>   # optional, warna Remotion apna Chrome download karega
```
Sandbox note (sirf agar /tmp chhota ho): `export TMPDIR=<bari folder>` render se pehle, warna webpack bundle ENOSPC deta hai.

## Har part render + master (studio/ folder se)
```
cd studio
for n in 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15; do
  python ../scripts/master.py grocery-p$n
done
```
Output: out/grocery-pNN/grocery-pNN-final.mp4 (-14 LUFS). Title card sirf p01 mein hai ("WHAT IF YOUR CRUSH SAID / EAT A WHOLE STORE?").

## Join
```
python ../scripts/concat_parts.py grocery
```
Output: out/grocery/grocery-full.mp4 (15 parts, ~14:57, loudnorm -14 LUFS).

## Check
- ffprobe se length ~897 s honi chahiye (14:57).
- Har join (part boundary) par ek bar dekho/suno: awaaz ya picture jump na ho.
- Hero Survivron (peela coat, crow left shoulder) har part mein same; Emma ki lemon jacket sirf p05/p06/p10 ke aas-paas.
- out/ git mein nahi jata, final mp4 owner ko seedha do.
