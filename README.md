# What If Studio (Zain)

Stick-figure "What If" videos: Remotion + SVG. Claude sessions take turns; the repo carries the progress.

## Kaam ka tareeqa (Roman Urdu)

1. Claude ko topic, poori script (.txt) aur voiceover (.mp3) do.
2. Claude voice ko 1-1 minute ke parts mein kaatega, aur har part ke shots likh kar GitHub par push karta rahega.
3. Agar Claude ki limit khatam ho jaye, to doosre Claude (bhai ka account) ko ye prompt do:

```
Ye GitHub repo clone karo: <tumhara-username>/what-if-studio
Pehle CLAUDE.md aur HANDOFF.md parho. HANDOFF.md mein "Next action" se kaam continue karo.
Har step ke baad HANDOFF.md update karo aur git push karo.
```

4. Saare parts ban jaane par video apne PC par render karo (neeche dekho).

## Apne PC par render (Windows)

Ek dafa install karna hai:
- Node.js 20+ (nodejs.org), Python 3 (python.org), Git (git-scm.com), ffmpeg (`winget install ffmpeg`)

Phir Git Bash mein:
```
git clone https://github.com/<tumhara-username>/what-if-studio.git
cd what-if-studio
bash setup.sh
cd studio
python ../scripts/master.py <slug>-p01        # har part ke liye (p01, p02, ...)
python ../scripts/concat_parts.py <slug>      # sab parts jor kar out/<slug>/<slug>-full.mp4
```
Agla update lena ho to: `git pull`.

## Folder map
- `CLAUDE.md` — Claude ke liye rules (handoff, push).
- `HANDOFF.md` — abhi kya chal raha hai, agla step kya hai.
- `SKILL.md`, `references/` — asal What If skill (Jackson AI) ki guide.
- `scripts/` — pipeline scripts, plus offline additions: `align_offline.py`, `split_long.py`, `concat_parts.py`.
- `studio/` — Remotion project: `src/engine` (rig, sets, props), `src/episodes/<slug>/` (har video), `library/sfx` (sound clips).
