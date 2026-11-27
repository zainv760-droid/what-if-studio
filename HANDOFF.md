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
| wake-p02 | 29.6 s | "Two: the mirror", "Three: the bathroom", monthly bill | done | done | todo | todo | claude-zain |
| wake-p03 | 31.7 s | "Four: the pickle jar", "Five: the phone calls" | todo | todo | todo | todo | |
| wake-p04 | 39.8 s | "Six: the twist", dream ending, CTA | todo | todo | todo | todo | |

Status words: `todo` · `doing` · `done`

## Next action
Part 02: shots.tsx (23 shots S1-S23), index.tsx, plan.py, registry — all done; storyboard checked by Claude
(`node ../scripts/stills.mjs wake-p02` + `board.py`, run from `studio/` with `REMOTION_BROWSER` set; stills are not in git).
Left for p02: sound (add `sound` to `wake-p02/episode.json`: reuse library clips with their exact prompts, copy the
`sound` block of `wake-p01/episode.json` as a base; stamp hits at S12+10 "NOT APPROVED" and S23+6 "NO REFUNDS" -> `land`/`drone_hit`;
pop for S20 bill), `sfx.py wake-p02`, `mixcheck.py wake-p02`, then `master.py wake-p02` (~9 min render).
Part 03 can start in parallel: write shot list + edit in `wake-p03/episode.json`, plan.py, shots.tsx, index.tsx, register.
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
| girl-for-a-day | 26 s | first test short; pipLong character added to the rig |

## Session log
- 2026-11-27 — repo created from the working studio (offline fonts, pipLong look, merged sound library, offline aligner, split/concat tools).
- 2026-11-27 — `wake` voice split into 4 parts (beat cuts), voice.py run offline for each. Next: part 01 shots.
- 2026-11-27 — p01: jake/jakeLong looks, 17 shots written, storyboard checked; Bedroom got a `day` prop.
- 2026-11-27 — p01: sound done (17 library clips, mixcheck ok). Next: master p01, then p02 shots.
- 2026-11-27 — p01 mastered (30.6 s, -14.0 LUFS, 0 credits). Next: p02 shots.
- 2026-11-27 — p02: 23 shots written + storyboard checked (tags/framing fixed). Next: p02 sound, then p03.
