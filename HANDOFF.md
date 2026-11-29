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
| bunker-p08 | 47.7 s | Seven: the long quiet (Gary, Mars-500) | done | done | done | pc | claude-sis |
| bunker-p09 | 45.9 s | Eight: the tap (Mr. Grant on the monitor) | done | done | done | pc | claude-sis |
| bunker-p10 | 49.3 s | Nine: the torch | done | done | done | pc | claude-sis |
| bunker-p11 | 52.1 s | Ten: Mom's voice (7-10 rule) | done | done | done | pc | claude-sis |
| bunker-p12 | 52.7 s | Eleven: the choice (door opens) | done | done | done | pc | claude-sis |
| bunker-p13 | 55.8 s | Grant locks himself in, CTA | todo | todo | todo | pc | |

Status words: `todo` · `doing` · `done` · `pc` (= owner renders on his PC)

## Next action
Now: **bunker-p13** ("Mr. Grant steps inside" + CTA, the ending; read inbox/bunker.txt last two paragraphs, words in `bunker-p13/words.json`): same workflow. Build script pattern: `scripts/mk/p12.py` (copy to `scripts/mk/p13.py`; run `python3 ../scripts/mk/p13.py` from `studio/`), then `python3 ../scripts/plan.py bunker-p13`, shots.tsx, index.tsx (copy p12's, change slug + ids length), register in `src/episodes/index.ts`, `npx tsc --noEmit`, `node ../scripts/stills.mjs bunker-p13`, `python3 ../scripts/sheet.py bunker-p13` (3x3 contact sheets `out/<slug>/sheet_NN.jpg`, view those), fix, `python3 ../scripts/board.py bunker-p13`, `sfx.py`, `mixcheck.py`. Set `tail` 0.5. When p13 is done set its row to done/done/done/pc and the whole video is ready for the owner to render all 13 parts on his PC (then `scripts/concat_parts.py`).
Story: p12 ended on Grant in the doorway with two men + carts: "Thank you, we needed that door open." p13: Grant steps inside, his men follow, they tear open the rice and stack the cans onto carts. Mom pulls Lily close. "You can't," you say. "Of course I can," he says gently. "You opened the door." Your stomach drops: you didn't just open a door, you opened everything. Lily squeezes your hand, she looks sorry; Mom looks angry, not at you, at him. He picks up Gary, studies the label, sets him down: "Cute." He walks to the steel door and pulls it shut. Click. The lock works from the inside only, and he's on the inside. Mr. Grant smiles. "Sealed." (SEALED stamp: `WheelShot stampT`, clunk = `switch_off` in the pause before the word.) Then the CTA (comments: would you have opened the door or stayed sealed, subscribe) and the last line about the lock / not holding the key / how long can this much food feed this many mouths (end on a dark beat, tally wall or the closed door).
Cast now in the basement (stage `open: 1` until Grant shuts the door, then `open` back to 0 with `kf`): you `pip`, Mom `mom`, Lily `sis` (scale 0.7: `stand(R,u,w,0.62*0.7)`), Grant `suit` via `GrantFig` (works in room coords: `x s feet grin`), two men = `Silhouette` (dark suit, `brightness(.14)` filter) + `Cart`.
Run everything from `studio/` (plan.py, stills.mjs, board.py, sfx.py, mixcheck.py all need that folder); `export REMOTION_BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome` first.
Shared helpers (import, don't copy):
- `bunker-p01/shots`: `YOU`, `MOM`, `RED`, `STAGE`, `SPOT`, `standAt`, `WheelShot`, `DayCard`.
- `bunker-p03/shots`: `ItemPop`. `bunker-p04/shots`: `Room` (set + camera + people + stamp), `YouClose` (head close-up), `Slab`, `Lock`, `YOUSPOT`.
- `bunker-p05/shots`: `Card` (flat coloured insert), `FloorCard`, `SchFrame` (schematic ground), `Jug`, `LbScale`, `ShowerHead`, `Cross`, `Stink`. `wake-p01/shots`: `shk`, `headOf`, `ChapterCard`, `Waves`. `wake-p02/shots`: `Stamp`, `full`.
- `bunker-p08/shots` (NEW, local helpers: copy what you need, they are not exported except the shots): `Rm` (like `Room` but with `bulb` flicker, `shakeT`, `back`), `YC` (head close-up with `Rm`),
  `GaryAt` (Gary on the crate: `GP` = his world position/scale; `plain` = no face), `LilyGhost`, `Man` (schematic person icon), `Dots` (the "..." bubble), `pulse(t, at)`, `BigBulb`, `Clock`.
Lessons from p12: `bunker-p12/shots.tsx` has local `DoorLight` (use it in the `back` prop of `Rm`, so it draws behind the people: bright door rect + floor wedge + glow, props `k open`), `GrantDoor`/`GPOS` (Grant just inside the door), `Silhouette` + `Cart` (the two men), `Bars` (cage bars slam), `Snow`, `Notes` (humming), `WArm` (arm on the wheel: radius 140 puts the hand ON the rim; 300 floats off it), `pathPos` (door -> floor point, then `stand(R,u,w)` each frame). p11 now exports `Fig`, `headAt`, `VentRings`, `Wave`, `Hand`, `Cot`. RIG ARMS: an arm swings OUTWARD from its own side (`armL` a>0 points screen-left, `armR` a>0 points screen-right, front view); to reach right with both arms use `armL a<0`, `armR a>0`. A hug works as: you first, Lily (0.7) in front, Mom last (drawn on top), Mom `armL -66, armR 68`, Lily arms 52/34. Self-hug in the cold: both arms `a -15, b -80`. Door open: `stage {..., open: 0..1}` (the leaf narrows, hinge on the left, `open 1` hides it). Keys must be <= shot length (S13 key 16, not 24). mixcheck: heartbeats right after a word kept flagging (+0.5..2 dB) even at gain .03 in the 0.3 s pause, so two were removed (0 flags, 5 library clips, 0 credits: switch_off, heartbeat, clink, sparkle, land; music_lu -15.5 cleared the one music flag on "Gary.").
Lessons from p11: `bunker-p11/shots` exports nothing new that p12 needs except what is local: `Fig` (any look on the monitor feed: `look x s feet yaw face arm`, Mom `x 770 s 1.12 feet 850`, Lily `s 0.72-0.8 feet 850`, Grant behind at `feet 786 s 1.22`), `VentRings` (warm / static rings out of the vent pipe), `Wave` (a wave line; `broken` draws a gap + jagged tail), `Hand` (a mitten + sleeve), `Trefoil`, `Decay` (the 7-10 rule bars, one chart cropped three ways with `cam`), `Cot`. A buckling knee is `legL/legR {a: 38, b: -78}` + hip y dropped by `LEG_LEN*scale*0.22` (squash + tilt looks like a fold). Tears must start at the eye height of the close-up (about y 490 in `YC` screen coords, x 815 / 1000) and travel only ~150 px, or they land on the chest. Feed tears: start at `head.y - 4`, travel 60. Tiny things (tears, breath) need to be big: 30 px wide in feed coords reads as a speck at zoom 2.5. For heartbeat / clunk hits that border a word the mixcheck windows false-flag: drop the gain to 0.03-0.035 and put the hit in the pause right after the word (`door` ends 34.86 -> clunk 34.9); one heartbeat flagged on every try was simply removed (0 flags).
Lessons from p10: `bunker-p10/shots` has local `Sparks`, `DoorCut` (steel door close-up, camera follows the torch tip, `cut` pair 0..1), `TorchProp` (Grant's gas tank + nozzle in the monitor feed), `Chair` (ours; use stage `bed: false` while a chair is moving, the set's chair is part of `bed`), `Smoke`. The engine's torch tip is a white ball on an orange line (fine, it is the set's own look). Stills: a contact-sheet helper is quick: 3x3 of the board PNGs at 640x360 with PIL, then look at them (the full storyboard.jpg is too big to read). Clip choices: `bulb_pop` for sparks / the torch lighting, `land` for the chair, `switch_off` for the hissing stopping; mixcheck 0 flags after moving hits into the pauses (cue = next word start - 0.2).
Lessons from p09: `bunker-p09/shots` exports `MonFeed` (big baby-monitor screen with scanlines/REC/clock: props `fz` zoom pair, `fc` feed centre, `hall`, `lamp`, `glitch`, `over` = UI drawn on the monitor frame, not zoomed), `Hall` (the hallway), `GrantFig` (Mr. Grant at feet y 830 scale 1.25, `grin` 0..1 = teeth-only smile over a flat face), `SCR`. `bunker-p08/shots` helpers are now exported (`Rm`, `YC`, `GaryAt`, `GP`, `Man`, `Dots`, `pulse`, `Table`, `BigCan`, `HEART`...). The monitor feed hallway has the lamp at the ceiling far end (y 205): keep heads below it or it reads as a halo (dim `lamp`). `Tag` is centred on x and ~35 px per char wide: inside a zoomed feed it clips, put it in `over`. Sound: `clink` taps in the pauses (cue = next word start - 0.22) at gain 0.07, `bulb_pop` for the light flicker, `scan_beep` for the crosshair, `pop` for the padlock, 3 heartbeats: mixcheck 0 flags.
Lessons from p08: Gary's face only from p08 on; stage `gary: true` always draws `calm`, so use `gary: false` + `GaryAt face=` when he must smile / be plain. In medium shots Gary is small:
frame the talk shots with the camera centre between head and Gary at zoom 2.3-2.8 (`cy = mid - 20..-40` so the head is not cut). `shk()` + `Room` shake is only for stamps: use `Rm shakeT`. `kf(t, pairs, easeOut)` takes the easing as the 3rd argument.
Heartbeat clip is the best "dread" hit (`dread_drone` runs 2.5 s and covers words: mixcheck flagged 4 moments; replaced by one `heartbeat` in the pause, 0 flags). Gains 0.04-0.08, `sfx_lu` -9, `music_lu` -14.
The real voice ends 0.2 s after the last word; plan.py length = last word end + tail (p08: 48.0 s, the HANDOFF "voice" column is the mp3 length). Keep the last shot >= 0.8 s and its key <= its length.
Keys (4th item of a shot tuple) must be <= the shot's frame length (30 fps); things that appear late or fade out are invisible at the default key frame: set `key` on them.
Lessons from p07: `bunker-p07/shots` has `Teeth`, `Brush`, `Arm` (sleeve + hand), `Weeks`, `Ship`/`Sea`, `Parrot`, `Burst` (local, copy if needed); p03's `S3/S4/S5` (rice/beans/pasta inserts) can be re-exported as shots.
Lessons from p06: an eye-pair drawn on a can reads as Gary (keep eyes off other cans); tags (`Tag`) must sit beside the person, not on the head; heartbeat hits go in the pause after the word (cue = next word start - 0.15).
Lessons from p05: put `key` on shots whose end state matters; keep 3+ schematic cards in a row to a minimum; sfx hits go in the 0.3 s pauses (cue = next word start - 0.22).
Clip prompts must come from existing episode.json files. `switch_click` has NO known prompt, so use `copy_click`. No siren/water/creak/knock clip in the library (water: `fall_whoosh`; creak: `dread_drone` low;
metal tap: `clink`). Clunk for "Sealed": `switch_off` 0.15 in the pause before the word.
Trap: a `Hero` pose needs a full pose: wrap partial poses with `poseAt(t, [{ f: 0, p }])` (`full(t, p)`).
No ElevenLabs API: never run voice.py --force.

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
- 2026-11-29 [claude-sis] — bunker p08: 31 shots + storyboard + sound done (mixcheck: 0 flags, 5 library clips). Next: p09.
- 2026-11-29 [claude-sis] — bunker p09: 34 shots + storyboard + sound done (mixcheck: 0 flags, 6 library clips). Next: p10.
- 2026-11-29 [claude-sis] — bunker p10: 39 shots + storyboard + sound done (mixcheck: 0 flags, 5 library clips). Next: p11.
- 2026-11-29 [claude-sis] — bunker p11: 40 shots + storyboard + sound done (mixcheck: 0 flags, 8 library clips). Next: p12.
- 2026-11-30 [claude-sis] — bunker p12: 45 shots + storyboard + sound done (mixcheck: 0 flags, 5 library clips, 0 credits). Next: p13.
