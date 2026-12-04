# What If Studio — instructions for any Claude working in this repo

This repo makes "What If" stick-figure animation videos (Remotion + SVG, no image AI). Several Claude sessions, on
different accounts, take turns on the same video. **The repo is the only shared memory.** Read this file, then
`HANDOFF.md`, before doing anything.

## Owner style rules (read before drawing)
- Hero of the `grocery` video is the locked Survivron character (see HANDOFF "OWNER DECISION"). Soft rim only (`rimSoft`), minimal glow, rich layered environments with depth. Details in HANDOFF.

## Start of every session
1. Read `HANDOFF.md` — it says which video, which part, which step, and the exact next action.
2. Read `SKILL.md` and the `references/` it points to before writing shots (look.md, kit.md, traps.md, formula.md).
3. Set up once: `bash setup.sh` (installs studio deps; works offline-from-Google-Fonts).
   - If Chromium is pre-installed (cloud sandbox), export `REMOTION_BROWSER=<path to chrome>`; setup.sh tries to find it.
4. Working on the `survivron` video? Also read `references/survivron-cast.md` (locked hero, crow, cast, world) and look at `references/survivron/character-sheet.jpg`.
5. Continue from the exact next action. Do not redo finished parts.

## Save often — the session can end at any moment
- After **every finished step** (shots of a part written, storyboard checked, sound done, part mastered):
  update `HANDOFF.md` (status table + "Next action") and `git add -A && git commit -m "..." && git push`.
- Never leave more than ~15 minutes of work unpushed.
- Write the "Next action" so a stranger could continue: file, shot id, what is left, what you were about to change.

## Long videos (10–12 min)
- The voiceover is split into ~1-minute parts with `scripts/split_long.py`; each part is its own episode
  `<slug>-pNN` with its own `shots.tsx`, rendered and mastered on its own, then joined by `scripts/concat_parts.py`.
- Only part 01 has the title card. All parts share the same cast/look; keep characters and sets consistent with
  earlier parts (open the previous part's `shots.tsx` for the placements you reuse).
- Aim ~25–35 shots per minute of voice (about one cut every 2 s).
- Rendering: the owner renders ALL final parts on his PC. Do NOT render final videos in the sandbox (slow, eats the
  session limit, and out/ is not in git so the files are lost). A part counts as "ready" when shots + storyboard +
  sound (sfx.wav in public/) are pushed; mark the `mastered` column `pc` and move on.

## No ElevenLabs API from the sandbox
- The owner supplies the voiceover MP3. Word timings come from `scripts/align_offline.py` (offline). Never call
  voice.py with `--force` (that would hit the API). sfx.py works offline only for clips already in
  `studio/library/sfx` — reuse those clips' exact prompts (see existing episode.json files).

## Who did what
- Give yourself a short name in the HANDOFF "who" column and in the session log (e.g. `claude-zain`, `claude-bhai`),
  and start every commit message with it: `[claude-bhai] p03: sound done`.

## Commit messages
Short, Roman Urdu or English, saying the part and step, e.g. `p03: shots S1-S18 likhe, S19+ baqi`.

## Real footage / photos
Never try to download stock footage in the sandbox. Use `<Footage .../>` slots + `references/footage.md`; Muse (owner's PC agent) fills them.
