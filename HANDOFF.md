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
| bunker-p05 | 48.5 s | Four: the thirsty week (water) | done | done | done | pc | claude-bhai |
| bunker-p06 | 50.4 s | Five: the stuffy air (CO2) | done | done | done | pc | claude-sis |
| bunker-p07 | 49.9 s | Six: the sore gums (scurvy) | done | done | done | pc | claude-sis |
| bunker-p08 | 49.8 s | Seven: the long quiet (Gary, Mars-500) | todo | todo | todo | pc | |
| bunker-p09 | 45.9 s | Eight: the tap (Mr. Grant on the monitor) | todo | todo | todo | pc | |
| bunker-p10 | 49.3 s | Nine: the torch | todo | todo | todo | pc | |
| bunker-p11 | 52.1 s | Ten: Mom's voice (7-10 rule) | todo | todo | todo | pc | |
| bunker-p12 | 52.7 s | Eleven: the choice (door opens) | todo | todo | todo | pc | |
| bunker-p13 | 55.8 s | Grant locks himself in, CTA | todo | todo | todo | pc | |

Status words: `todo` · `doing` · `done` · `pc` (= owner renders on his PC)

## Next action
Now: **bunker-p08** ("Seven: the long quiet (Gary, Mars-500)"; read inbox/bunker.txt): shot list + edit in `bunker-p08/episode.json` (cues `s:<sec>`
from `bunker-p08/words.json`; helper `build(slug, shots, events, tail=0.5)` in `scripts/bunker_mk.py`: write a small script like p07's (calls build,
then run plan.py from `studio/`)), shots.tsx, index.tsx, register in `src/episodes/index.ts`, stills + board (LOOK at every shot, fix, re-render),
sound (library clips only; `build` asserts that), mixcheck. Set `tail` 0.5.
Cast: YOU=pip. GARY (can of beans with a face) first appears here: `Gary` / `Can face=` in the engine; set `stage.gary: true` (STAGE.lived has it). Lily's voice is only
imagined (use a thought bubble or her `sis` look in a haze, kid scale `stand(BASEMENT, u, w, 0.45)`). Stage: `STAGE.lived` + `tally: 150`, near the end tally almost full (170).
Run everything from `studio/` (plan.py, stills.mjs, board.py, sfx.py, mixcheck.py all need that folder); export REMOTION_BROWSER first.
Shared helpers (import, don't copy):
- `bunker-p01/shots`: `YOU`, `MOM`, `RED`, `STAGE`, `SPOT`, `standAt`, `WheelShot`, `DayCard`.
- `bunker-p03/shots`: `ItemPop`. `bunker-p04/shots`: `Room` (set + camera + people + stamp), `YouClose` (head close-up), `Slab`, `Lock`, `YOUSPOT`.
- `bunker-p05/shots`: `Card` (flat coloured insert), `FloorCard` (concrete wall+floor insert), `SchFrame` (schematic ground), `Jug`, `LbScale`,
  `ShowerHead`, `Cross` (red X drawing on), `Stink` (green wavy lines). `bunker-p06/shots`: `Person`-style schematic icons are local; reuse `PpmBar` idea for gauges. `wake-p01/shots`: `shk`, `headOf`, `ChapterCard`. `wake-p02/shots`: `Stamp`, `full`.
Lessons from p07: `bunker-p07/shots` has `Teeth`, `Brush`, `Arm` (sleeve + hand), `Weeks`, `Ship`/`Sea`, `Parrot`, `Burst` (local, copy if needed); p03's `S3/S4/S5` (rice/beans/pasta inserts) can be re-exported as shots; mixcheck flag at 6.2 s is music inside a pause (accepted).
Lessons from p06: an eye-pair drawn on a can reads as Gary, so keep eyes off cans (Gary only from p08); tags (`Tag`) must sit beside the person, not on the head; `Room` wrapped in `<g transform=rotate>` is fine for a tilt if the zoom is >= 1.6; heartbeat hits go in the pause after the word (cue = next word start - 0.15); mixcheck was 0 flags with gains 0.03-0.05.
Lessons from p05: put `key` (4th tuple item in the shot list) on shots whose end state matters (crosses, tags, counters) so the board shows it;
keep 3+ schematic cards in a row to a minimum (alternate with `Card`/`FloorCard`/room shots); a close-up next to a close-up needs a different zoom;
droplets/tags appearing late are invisible at the default key frame; sfx hits go in the 0.3 s pauses (cue = next word start - 0.22).
Clip prompts must come from existing episode.json files. `switch_click` has NO known prompt, so use `copy_click`. No siren/water/creak clip in the
library (water: `fall_whoosh`; creak: `dread_drone` low). Clunk for "Sealed": `switch_off` 0.15 in the pause before the word.
Sound tip: few events, gains 0.03-0.08, `sfx_lu` -9, `music_lu` -14 (p04 used -13 because of the siren).
Trap: a `Hero` pose needs a full pose: wrap partial poses with `poseAt(t, [{ f: 0, p }])` (`full(t, p)`).
No ElevenLabs API: never run voice.py --force. The push token is in `~/.git-credentials` of the sandbox (never in the repo).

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
- 2026-11-29 [claude-bhai] — bunker p05: 31 shots + storyboard + sound done (mixcheck: 4 window flags, all in true silence). Next: p06.
- 2026-11-29 [claude-sis] — bunker p06: 31 shots + storyboard + sound done (mixcheck: 0 flags). Next: p07.
- 2026-11-29 [claude-sis] — bunker p07: 34 shots + storyboard + sound done (mixcheck: 1 flag, music in a pause). Next: p08.
