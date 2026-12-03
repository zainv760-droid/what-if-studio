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
| bunker-p13 | 55.8 s | Grant locks himself in, CTA | done | done | done | pc | claude-sis |

Status words: `todo` · `doing` · `done` · `pc` (= owner renders on his PC)

## Next action
**All 13 bunker parts are ready** (shots + storyboard + sound pushed, mastered column `pc`). Nothing is left for the sandbox.
Owner (on his PC): `export REMOTION_BROWSER=...` (or default), then for each part `python3 scripts/master.py bunker-pNN` from `studio/` (p01 has the title card), then `python3 scripts/concat_parts.py bunker` to join the 13 parts. Check p13 once with sound: S30 SEALED stamp lands on `switch_off` (37.75 s, just before the word "Sealed"), CTA cards S31-S36 are flat UI (comments, OPENED IT / STAYED SEALED, typing, SUBSCRIBE, bell).
p13 notes for whoever touches it: builder `scripts/mk/p13.py` (42 shots, 7 library clips: clink, land, heartbeat, copy_click, switch_off + music; mixcheck 0 flags, 0 credits). New in the engine: `Expr 'angry'` (V brows + frown) in `rig.tsx`. `bunker-p12/shots` now exports `DoorLight`, `Cart`, `Silhouette`, `pathPos`, `GPOS`, `GFEET`, `DOOR_C/TL/BR`, `LIGHT`, `ST`. Huddle order matters: Mom first, Lily (0.7) drawn on top, Mom arms `-38/40` (the p12 hug angles `-66/68` put Mom's arm across Lily's face in a wide). The pop for "subscribe" was removed (it flagged on "why"); `copy_click` for "Click" at gain 0.03.
Run everything from `studio/` with `export REMOTION_BROWSER=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome`.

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
- 2026-11-30 [claude-sis] — bunker p13: 42 shots + storyboard + sound done (mixcheck: 0 flags, 5 library clips + music, 0 credits). ALL 13 PARTS READY for the owner to render on his PC.

## NEW VIDEO: "jungle" (documentary-illustration look, NOT stick figures)
- Voice: inbox/jungle.mp3, script: inbox/jungle.txt (only a 33 s hook so far; owner will send the rest). Slug jungle-p01.
- Look: studio/src/engine/sets/jungle.tsx (Jungle, Leopard, Hippo, Gorilla, Monkey, Explorer, WorldMap, Caption, AnimalIcon, Cross).
  Two tones: congo (warm) and other (cold teal). The other jungle is NOT named yet: show it only as "?" on the map.
- Real footage: <Footage/> slots + inbox/jungle-p01-MUSE.md (owner gives it to Muse). See references/footage.md.
- Status: jungle-p01 shots + storyboard + sound DONE (15 shots, mixcheck 0 flags). mastered = pc: owner gives inbox/jungle-MUSE.md to Muse, which fills the footage and renders. [claude-zain]
- Next action: when the owner sends the rest of the jungle script/voice: split_long.py jungle ... (parts p02+), same look; name the other jungle only when the script does.
