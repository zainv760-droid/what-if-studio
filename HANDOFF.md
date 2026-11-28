# HANDOFF — the current state of work

> Every Claude: update this file and push after each finished step. The next session starts from "Next action".

## Current video
- **Slug:** `wake` (parts `wake-p01` … `wake-p04`)
- **Topic:** What if you (Jake, 25, bearded) woke up as a woman for one day? Six ways the day gets worse; the twist
  (the Y chromosome in every cell) says it can't happen; it was a dream (pizza at midnight).
- **Voice:** `inbox/wake-up-as-woman.mp3` (ElevenLabs Adam, owner-supplied, 2:17). Script: `inbox/wake-up-as-woman.txt`.
- **Split:** `split_long.py wake ... --at "Two: the mirror" --at "Four: the pickle jar" --at "Six: the twist"`
- **Total after pause tightening:** ~132 s.

## Cast and look (keep identical in every part)
- **Jake (man):** look `jake` in `studio/src/engine/rig.tsx` (short messy hair, beard, blue tee, grey joggers).
- **Jake (woman):** look `jakeLong` — same clothes as `jake`, long hair, no beard (based on `pipLong`).
- **Mike:** look `mo`. **Mom:** look `mom`. Bank: a phone/app UI, no person.
- Sets: bedroom (wake, mirror, phone calls), kitchen (pickle jar, top shelf), schematic (vocal cords, Y chromosome).
- No title card except in part 01 (title: WHAT IF YOU WOKE UP / AS A WOMAN?).

## Parts status
| part | voice | covers | shots written | storyboard ok | sound | mastered | who |
|---|---|---|---|---|---|---|---|
| wake-p01 | 30.7 s | intro, "One: the voice" | done | done | done | done | claude-zain |
| wake-p02 | 29.6 s | "Two: the mirror", "Three: the bathroom", monthly bill | done | done | done | done | claude-zain |
| wake-p03 | 31.7 s | "Four: the pickle jar", "Five: the phone calls" | done | done | done | done | claude-zain |
| wake-p04 | 39.8 s | "Six: the twist", dream ending, CTA | done | done | done | done | claude-zain |

Status words: `todo` · `doing` · `done`

## Next action
`wake` is DONE: all 4 parts mastered and joined -> `studio/out/wake/wake-full.mp4` (2:12.6), delivered to the owner.
Next video: start a new slug (put the voice + script in `inbox/`, split_long.py, then part 01).
Rendering is done on the owner's PC from now on (see CLAUDE.md). Old tip, only if asked to render here: a full-part render takes >10 min and background jobs are killed between turns. Render in
chunks: `npx remotion render src/index.ts <Id> out/chunks/a.mp4 --frames=0-319 --muted` (about 4.5 min per 320
frames), then audio `--codec=wav`, ffmpeg concat + mux into `out/<slug>/<slug>-raw.mp4`, then `master.py <slug> --skip-render`.
Sound tip (learned on p02): the voice is dense, pauses are ~0.3 s. Put hits on `s:` cues inside pauses (read
`words.json`), keep few events, and keep `sfx_lu` around -9 (sfx.py levels the whole stem, so a sparse stem gets loud).
Reusable from `wake-p02/shots.tsx` (export them if needed): `Mirror`, `Sheet`, `Stamp`, `Mono`, `Lines`, `Body` (schematic outline), `TableLight`.
From `wake-p01/shots.tsx` (exported): `SIT`, `sitBase`, `STAND`, `Morning`, `Waves`, `Sparkle`, `ChapterCard`, `headOf`, `shk`, `PINK`.
Trap: a `Hero` pose needs a full pose — wrap partial poses with `poseAt(t, [{ f: 0, p }])` (see `full()` in p02).
Kitchen set (pickle jar, top shelf) for p03: `Kitchen`, `KITCHEN`, `stand(KITCHEN, u, 0.4)`, `KitchenIsland`.

## Fact notes (script is the owner's, voice already recorded — don't change words)
- Shorter, thinner vocal folds in women → higher pitch: correct.
- Fat stored more on hips/thighs (gynoid) in women: correct.
- Upper-body strength: women average roughly 50–60% of men's: "roughly half" is fair.
- Height: average gap about 5 in (US) / ~12 cm globally: "about four inches" is a slight understatement, fine.
- "Every one of your trillions of cells carries a Y chromosome": nearly — red blood cells have no nucleus, and some
  blood cells lose the Y with age. Fine for the video; don't put "100%" on screen.

## Finished videos
| slug | length | notes |
|---|---|---|
| wake | 2:12.6 | 4 parts, made across sessions with the HANDOFF system |
| girl-for-a-day | 26 s | first test short; pipLong character added to the rig |

## Session log
- 2026-11-27 — repo created from the working studio (offline fonts, pipLong look, merged sound library, offline aligner, split/concat tools).
- 2026-11-27 — `wake` voice split into 4 parts (beat cuts), voice.py run offline for each. Next: part 01 shots.
- 2026-11-27 — p01: jake/jakeLong looks, 17 shots written, storyboard checked; Bedroom got a `day` prop.
- 2026-11-27 — p01: sound done (17 library clips, mixcheck ok). Next: master p01, then p02 shots.
- 2026-11-27 — p01 mastered (30.6 s, -14.0 LUFS, 0 credits). Next: p02 shots.
- 2026-11-27 — p02: 23 shots written + storyboard checked (tags/framing fixed). Next: p02 sound, then p03.
- 2026-11-27 — p02: sound done (mixcheck ok). Next: master p02, then p03 shots.
- 2026-11-27 — p03: 23 shots written + storyboard checked. Next: p03 sound (p02 master rendering).
- 2026-11-27 — p02 mastered. p03: sound done. Next: master p03, then p04 shots.
- 2026-11-28 — p04: 26 shots + storyboard. Next: p04 sound, master p03/p04, concat.
- 2026-11-28 — all parts mastered (chunked renders), joined: wake-full.mp4 delivered.
