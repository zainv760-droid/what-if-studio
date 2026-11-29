# HANDOFF — the current state of work

> Every Claude: update this file and push after each finished step. The next session starts from "Next action".

## Current video
- **Slug:** `bunker` (parts `bunker-p01` … `bunker-p13`), 10:58 of voice
- **Topic:** What if you had seven days to build a nuclear bunker in your basement, then had to live inside for 365
  days? Build week (tape, snack wall, steel door), the sirens, water / CO2 / scurvy / isolation, then Mr. Grant at
  the door with Mom and Lily, you open it, and he locks himself in with your food.
- **Voice:** `inbox/bunker.mp3` (ElevenLabs, owner-supplied). Script: `inbox/bunker.txt`. Don't change words.
- **Split:** one part per chapter: cold open+premise / One … Eleven / "Mr. Grant steps inside" (ending + CTA).
- **Rendering:** the owner renders final parts on his PC. Here: shots + storyboard + sound, then push.

## Cast and look (keep identical in every part)
- **You:** look `pip`. **Max (best friend):** `mo`. **Lily (little sister):** `sis`. **Mom:** `mom`.
  **Mr. Grant (gray suit, clean shoes, teeth-only smile):** `suit`. **Gary:** a can of beans with a label face.
- Sets: the basement bunker (new set `Basement`, the main location), stairwell (cold open sprint), kitchen/house
  upstairs (Mom), schematic (facts: water barrels, CO2 ppm, vitamin C, Mars-500, 7-10 rule).
- Props that recur: tape roll, the "LILY KEEP OUT" sign with a skull, snack wall of cans/rice, hand-crank radio,
  banana flashlight, steel door with inside-only lock, ONE bed / ONE chair / ONE mug, water barrels, vent pipe +
  little fan, day tally marks on the wall, baby monitor (hallway camera), Gary.
- Title card only in part 01: WHAT IF YOU HAD 7 DAYS / TO BUILD A BUNKER?

## Parts status
| part | voice | covers | shots written | storyboard ok | sound | mastered | who |
|---|---|---|---|---|---|---|---|
| bunker-p01 | 54.5 s | cold open (sirens, day 60, day 170 knock), premise, rules | done | done | done | pc | claude-zain |
| bunker-p02 | 49.7 s | One: the secret room | done | done | done | pc | claude-zain |
| bunker-p03 | 48.6 s | Two: the snack wall | done | done | done | pc | claude-zain |
| bunker-p04 | 51.2 s | Three: the one-person door (sirens, you close the door) | done | done | done | pc | claude-zain |
| bunker-p05 | 48.5 s | Four: the thirsty week (water) | todo | todo | todo | pc | |
| bunker-p06 | 50.4 s | Five: the stuffy air (CO2) | todo | todo | todo | pc | |
| bunker-p07 | 49.9 s | Six: the sore gums (scurvy) | todo | todo | todo | pc | |
| bunker-p08 | 49.8 s | Seven: the long quiet (Gary, Mars-500) | todo | todo | todo | pc | |
| bunker-p09 | 45.9 s | Eight: the tap (Mr. Grant on the monitor) | todo | todo | todo | pc | |
| bunker-p10 | 49.3 s | Nine: the torch | todo | todo | todo | pc | |
| bunker-p11 | 52.1 s | Ten: Mom's voice (7-10 rule) | todo | todo | todo | pc | |
| bunker-p12 | 52.7 s | Eleven: the choice (door opens) | todo | todo | todo | pc | |
| bunker-p13 | 55.8 s | Grant locks himself in, CTA | todo | todo | todo | pc | |

Status words: `todo` · `doing` · `done` · `pc` (= owner renders on his PC)

## Next action
Basement set done (`sets/basement.tsx`: `Basement` with a `stage` object, `BASEMENT`, `BULB`, `BASE_DOOR`, props `Can`,
`Gary`, `Barrel`, `TapeRoll`, `BananaLight`, `CrankRadio`, `Mug`, `SteelDoorFace`, `Tally`). p01 done (27 shots,
storyboard, sound). Shared bunker helpers are exported from `bunker-p01/shots.tsx`: `YOU`, `MOM`, `RED`, `STAGE`
(day1 / club / stocked / sealed / lived), `SPOT`, `standAt`, `WheelShot` (the SEALED wheel + stamp), `DayCard`.
p02 done too (32 shots; it has a reusable `Room` shot wrapper: set + camera + people + SEALED stamp; copy it).
p03 done too (33 shots, storyboard, sound). The Tag pill now auto-widens to fit its text (engine ui.tsx).
The basement mug is now `BaseMug` (the old props `Mug` name clashed).
p04 done too (30 shots, storyboard, sound; sfx_lu -13 because of the siren). p03 now exports `ItemPop` (flat insert).
Now: bunker-p05 ("Four: ..."; read inbox/bunker.txt): shot list + edit in `bunker-p05/episode.json` (cues `s:<sec>`
from `bunker-p05/words.json`), plan.py, shots.tsx, index.tsx, register in `src/episodes/index.ts`, stills+board,
sound (copy the p03 `sound` block style; clip prompts must come from existing episode.json files. `switch_click`
has NO known prompt, so use `copy_click`). Cast: YOU=pip, Max=`mo`, Mom=`mom`, Lily=`sis` (kid scale:
`stand(BASEMENT, u, w, 0.45)`). Stage: STAGE.sealed (steel door, ONE bed) from here on; check p04's ending (door shut, Mom+Lily out at the store).
Clunk for "Sealed": `switch_off` 0.15 in the pause before the word.
No siren clip in the library: p01 uses `drone_hit` for the sirens. If the owner adds a siren sfx on his PC, put it at s:0.0.
Sound tip: hits on `s:` cues inside pauses (read `words.json`), few events, `sfx_lu` around -9.
Kitchen set: `Kitchen`, `KITCHEN`, `stand(KITCHEN, u, 0.4)`. Stairwell set exists (`sets/stairwell.tsx`).
Trap: a `Hero` pose needs a full pose — wrap partial poses with `poseAt(t, [{ f: 0, p }])`.

## Fact notes (bunker; checked 2026-11-28, script is the owner's, voice already recorded)
- 1 gallon of water per person per day (Ready.gov): correct. 365 gal / 55 = 6.6 barrels ("almost seven"): correct.
  55 gal of water = ~459 lb + barrel: "about 480" fine.
- Stay inside at least 24 hours after a nuclear detonation (Ready.gov): correct.
- CO2: OSHA PEL 5,000 ppm (8-h TWA); NIOSH IDLH 40,000 ppm: correct.
- Scurvy below ~10 mg/day vitamin C for weeks (NIH ODS): correct.
- Mars-500: 6 men, 520 days; 4 of 6 had sleep/activity problems (Basner et al., PNAS 2013): correct.
- 7-10 rule of fallout decay: 7 h → 1/10, ~2 days → 1/100, ~2 weeks → 1/1000: correct.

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
- 2026-11-28 — [claude-zain] `bunker` voice split into 13 parts (one per chapter), voice.py offline. Next: Basement set, p01.
- 2026-11-28 — [claude-zain] Basement set + bunker-p01 shots/storyboard/sound done. Next: p02.
- 2026-11-28 — [claude-zain] bunker-p02 shots/storyboard/sound done. Next: p03.
- 2026-11-29 [claude-zain] — bunker p03: 33 shots + storyboard + sound done. Next: p04.
- 2026-11-29 [claude-zain] — bunker p04: 30 shots + storyboard + sound done. Next: p05.
