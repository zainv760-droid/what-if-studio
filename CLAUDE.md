# !!! STRICT RULE #1 (owner, 2026-12-16): SMALL STEPS, PUSH IMMEDIATELY !!!
Your limit can hit at ANY second and unpushed work is LOST. Therefore:
- Work in MICRO-STEPS of at most ~10 minutes (e.g. 6 shots, half a shotlist, half the sound score, ONE render chunk).
- The moment a micro-step works: `bash tools/push.sh "[claude-<name>] pNN: <micro-step>"`, THEN start the next. Never do two micro-steps before a push.
- After every push, update your HANDOFF row `who` cell with the progress marker (e.g. `part3 - scenes 12/30`) in the same push.
- Render chunks (`out/chunks/*.mp4`) are pushed too (small): push after EACH chunk, so a dead session never repeats a finished chunk.
- RESUME: if the part is already claimed/started (see HANDOFF row + `git log --oneline -- parts/pNN`), continue at the FIRST unfinished micro-step. Never redo finished steps, never restart the part.
- Near your limit: push, write "Next action" in HANDOFF (exact next micro-step), push again.

# RAIL STUDIO — instructions for EVERY Claude (manager and workers)

Branch `rail` of github.com/zainv760-droid/what-if-studio. **Never touch branch `main` or any other project's files.** This branch is a separate, self-contained project.
Owner writes Roman Urdu/Hindi + English. Talk to him in Roman Urdu, short. He gives only: voice-over mp3 + script. Everything else is done by Claudes.

## What we make
A long (10+ min) YouTube video, 1280x720, 30 fps, **100% code-rendered** (Python/OpenCV, no Muse, no AI images, no PC): locked look = `LOOK.md` (owner approved the 24 s `demo`; see `references/demo-stills/` and `out/demo.mp4`).
Owner rules: never change script words; every part is rendered fully (picture + voice) to mp4; the LOOK is locked (hero stickman yellow hoodie/black shorts/hair/small shoes, lifter human rival, a DIFFERENT environment per scene).

## Shared assets (reuse, don't duplicate)
Environments/props that already exist: `from engine.extra.story_props import anklet, fig` (importing registers ~20 environments in ENVS, see docs/STORY.md). If you create a reusable env/prop, put it in `engine/extra/<name>.py`, `import` it from your scenes, and PUSH IMMEDIATELY so other workers can reuse it (never edit another worker's file; add a new one).

## Setup (once per sandbox)
```
git clone -b rail --single-branch https://github.com/zainv760-droid/what-if-studio.git rail && cd rail
export CLAUDE_NAME=<yourname>; bash tools/setup.sh
export GH_TOKEN=<token the owner gave you>      # never print it, never write it into a file, never commit it
```
## PUSH AFTER EVERY STEP (limits can hit any second)
`bash tools/push.sh "[claude-<name>] pNN: <step>"` — commits everything, rebases, pushes to `rail`. Do it after: claiming the part, shotlist, every ~10 shots coded, stills checked, render done. If you are about to run out of context, push FIRST and write "Next action" in HANDOFF.md.
HANDOFF.md: edit only your own part's row + append lines to the log at the bottom (avoids merge conflicts). If rebase conflicts: keep both sides' lines.

## Pipeline per ~1 minute part (ONE worker per part; claim it in HANDOFF `who` first and push)
1. `tools/split_voice.py` was already run by the manager: `parts/pNN/{voice.mp3,script.txt,words.json,meta.json}` exist. Never re-split, never edit voice.mp3, never change script words.
2. Write `parts/pNN/SHOTLIST.md` (template in `parts/_template/`): cut every 1-2 s on the words, new environment per beat, camera move per shot, impact flashes, a text chip only where the script says a number/label. ~30-40 shots per minute.
3. Code it: copy `parts/_template/scenes.py` to `parts/pNN/scenes.py`, use `engine/` (see `docs/ENGINE.md`). New location/prop? add in `parts/pNN/props.py` (register `ENVS['name']=...`). Do not edit `engine/core.py` character functions (LOOK is locked) — only additive changes, and pull first.
4. LOOK at pictures: `python3 tools/render_part.py pNN --sheet` then **view `out/sheets/pNN.jpg`**; `--stills t1,t2,...` for single frames at full size. Check: hero hoodie+shorts+hair+small shoes correct, lifter is a human, nothing cut off, text readable, every shot has a visible subject, environment changes. Fix and re-check.
5. Render IN CHUNKS (a tool call dies at 300 s and rendering costs ~5 s per video second): `python3 tools/render_part.py pNN --plan` prints the commands; run each `--span A B` line as its OWN tool call (each takes ~2.5 min, push after each is not needed), then `python3 tools/render_part.py pNN --finish` (joins chunks + mixes the sound, writes `out/pNN.mp4`). If a chunk fails, only redo that chunk.
6. `python3 tools/check_part.py pNN` AND `python3 tools/mixcheck.py pNN` must both print `FLAGS: none`. Commit `out/pNN.mp4` (≤ 90 MB) with push.sh. Mark the row `done`.
SOUND + MUSIC + TRANSITIONS + TEXT ARE MANDATORY: read `docs/SOUND.md` and study `references/demo2-approved/` (owner-approved quality bar). Put `trans/amb/sfx` opts on every shot, chips for script numbers/names, captions on (`words=`). Then `python3 tools/mix_audio.py pNN && python3 tools/mixcheck.py pNN` must say `FLAGS: none` (render_part runs the mix automatically).

## Manager only
`python3 tools/concat.py` joins all `out/pNN.mp4` in `parts/index.json` into `out/final.mp4` (not committed, >100 MB). Manager delivers it to the owner with `present_files` in the chat, after viewing contact sheets of all parts for consistency.
