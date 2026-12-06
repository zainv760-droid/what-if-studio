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


## NEW VIDEO: "iceage" ("What was the worst time to be human in Ice Age America?", 20:17 of voice, 20 parts)
- Voice: inbox/iceage.mp3, script: inbox/iceage.txt. Split with split_long.py into 20 parts of ~1 min (iceage-p01 .. p20),
  voice.py offline already run for all parts (words.json + voice.wav exist). Parts cut at sentence ends, so a part can start mid-thought.
- LOOK: documentary-illustration (NOT stick figures), same family as "jungle": flat shapes, dark outlines, light shafts, mist,
  big clean captions (Caption), world/region maps, AnimalIcon-style lists. Ice-age palette: icy blue sky, white-blue ice wall, tan steppe grass,
  spruce, drifting snow, wind streaks, warm orange fire. Engine file: studio/src/engine/sets/iceage.tsx (animals, people, scene).
  Reuse from sets/jungle.tsx: Caption, Cross, WorldMap-style map code, Eyes. People wear fur coats (hood with fur trim), no faces needed in wide shots.
- Real footage/photos: only where a real photo helps (e.g. Anzick or Naia site, a fossil, a real spear point): <Footage/> slots, see references/footage.md.
  Muse fills them; collect all slots in inbox/iceage-MUSE.md at the end (copy inbox/jungle-MUSE.md format).
- Accuracy: the script is the owner's. Do not change words. Numbers on screen must match the script (e.g. 10 F colder, 400 ft lower seas, 900 kg bear, 8 points at Naco).
- Sound: sfx.py library clips only (see bunker/jungle episode.json for the prompts). Wind (roof_wind), heartbeat, drone_hit, etc.
- Pipeline per part: episode.json (shots + edit cues s:<sec> from words.json) -> plan.py -> shots.tsx + index.tsx -> register in src/episodes/index.ts
  -> stills.mjs + board.py (LOOK at the storyboard, fix) -> sound -> mixcheck.py (0 flags) -> HANDOFF + commit + push. NO final render (Muse does it).

| part | length | starts with | shots | storyboard | sound | mastered | who |
|---|---|---|---|---|---|---|---|
| iceage-p01 | 50.6 s | If someone handed you a time machine and said, Pick any mome... | done (22) | done | done | pc | claude-doc |
| iceage-p02 | 58.5 s | And you'll know why the worst moment to be human in Ice Age ... | done (26) | done | done | pc | claude-doc |
| iceage-p03 | 56.2 s | If a city had stood where New York is today, it would have b... | done (24) | done | done | pc | claude-doc |
| iceage-p04 | 52.6 s | But whenever it happened, someone had to be first. Someone h... | done (24) | done | done | pc | claude-doc |
| iceage-p05 | 53.2 s | Then comes the real problem. To go south, you have to get pa... | done (27) | done | done | pc | claude-doc |
| iceage-p06 | 53.5 s | A strip of land running south between walls of ice. But here... | done (28) | done | done | pc | claude-doc |
| iceage-p07 | 56.1 s | And now they were about to walk into a land full of giants. ... | done (27) | done | done | pc | claude-doc |
| iceage-p08 | 53.2 s | Then there's fire. Today, you flick a lighter. Back then, fi... | done (29) | done | done | pc | claude-doc |
| iceage-p09 | 55.9 s | In some ways, the ice age made this land more generous, not ... | done (28) | done | done | pc | claude-doc |
| iceage-p10 | 51.0 s | Scientists still debate how it lived. Some think it was a hu... | done (26) | done | done | pc | claude-doc |
| iceage-p11 | 52.5 s | They must have been dinner. And you'd think the fossils woul... | done (27) | done | done | pc | claude-sis |
| iceage-p12 | 55.4 s | When you killed an animal, the smell traveled for miles. Eve... | done (31) | done | done | pc | claude-sis |
| iceage-p13 | 56.8 s | It's a stick with a hook on the end that holds the spear. Wh... | done (29) | done | done | pc | claude-sis |
| iceage-p14 | 53.8 s | Fish. Ducks. Rabbits. Plants. The mammoth was the jackpot, n... | done (29) | done | done | pc | claude-sis |
| iceage-p15 | 55.1 s | Scientists think big bears may have survived by stealing kil... | done (32) | done | done | pc | claude-sis |
| iceage-p16 | 53.4 s | We can't know exact numbers. But scientists who study ancien... | done (29) | done | done | pc | claude-zain |
| iceage-p17 | 55.3 s | His DNA shows he is related to many Native Americans alive t... | done (35) | done | done | pc | claude-zain |
| iceage-p18 | 50.2 s | So let's answer the question. What was the worst part of bei... | done (31) | done | done | pc | claude-zain |
| iceage-p19 | 55.1 s | It happened within decades, fast enough for someone's grandc... | done (32) | done | done | pc | claude-zain |
| iceage-p20 | 70.5 s | You'd last about a week. You wouldn't know which plants to... | done (36) | done | done | pc | claude-sis |

- Next action: iceage ke saare 20 parts ready, MUSE file mein 11 footage slots. Baqi: Muse footage bharna (inbox/iceage-MUSE.md), phir owner PC par render + concat_parts.py (inbox/iceage-RENDER.md).
- 2026-12-04 [claude-zain] iceage: voice split into 20 parts, voice.py offline done. Next: engine + p01.
- 2026-12-04 [claude-doc] iceage-p01: 22 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p02: 26 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p03: 24 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p04: 24 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- footage: waiting for Muse (iceage-p03: nm-footprints, clovis-point; see inbox/iceage-MUSE.md).
- 2026-12-04 [claude-doc] jungle re-check: only jungle-p01 exists and is done (storyboard ok, mixcheck 0 flags, footage congo-canopy still waiting for Muse: inbox/jungle-MUSE.md). More jungle parts need the rest of the script/voice from the owner.
- 2026-12-04 [claude-doc] iceage-p05: 27 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p06: 28 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p07: 27 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p08: 29 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p09: 28 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-doc] iceage-p10: 26 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-sis] iceage-p11: 27 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-sis] iceage-p12: 31 shots + storyboard + sound done (mixcheck 0 flags, library clips only). mastered pc.
- 2026-12-04 [claude-sis] iceage-p13: 29 shots + storyboard + sound done (mixcheck 0 flags, library clips only). New props: Dart, BonePoint, Ribs, Trowel, DigPit. Footage slots: naco-mammoth, manis-bone-point. mastered pc.
- 2026-12-04 [claude-sis] iceage-p14: 29 shots + storyboard + sound done (mixcheck 0 flags, library clips only, no footage slots). mastered pc.
- 2026-12-04 [claude-sis] iceage-p15: 32 shots + storyboard + sound done (mixcheck 0 flags, library clips only, no footage slots). New props live in shots.tsx only (Germ, Dice, Scale, Bone, Soap, Pill, BigHand). mastered pc.
- 2026-12-04 [claude-zain] iceage-p16: 29 shots + storyboard + sound done (mixcheck 0 flags). footage slot anzick-site. mastered pc.
- 2026-12-04 [claude-zain] iceage-p17: 35 shots + storyboard + sound done (mixcheck 0 flags). footage slot hoyo-negro. mastered pc.
- 2026-12-04 [claude-zain] iceage-p18: 31 shots + storyboard + sound done (mixcheck 0 flags). no footage slots. mastered pc.
- 2026-12-04 [claude-zain] iceage-p19: 32 shots + storyboard + sound done (mixcheck 0 flags). no footage slots. mastered pc.
- 2026-12-04 [claude-sis] iceage-p20: 36 shots + storyboard + sound done (mixcheck 0 flags, library clips only). no footage slots. mastered pc.
- 2026-12-04 [claude-zain] iceage: inbox/iceage-MUSE.md mein p16 anzick-site + p17 hoyo-negro add (ab 11 slots). Sister ne p20 pehle push kar diya tha, meri duplicate p20 hata di.

## NEW VIDEO: "crush" (demo, 1 minute) — "What If Your Crush Said 'Eat an Entire Grocery Store and I'll Marry You'?"
- Slug `crush-p01` (demo = part 1 of 1, ends on "Part one"). Script: inbox/crush.txt (149 words). Voice: studio/public/crush-p01/voice.mp3 + voice.wav — DEMO voice, local TTS (Helio), NOT the owner's ElevenLabs voice; full video gets the owner's voiceover later. Aligned offline: words.json (153 words, last word ends 59.57 s).
- Facts checked 2026-12-04 (in episode.json science): stomach ~1-1.5 L comfortable, stretches to ~4 L max (Institute of Human Anatomy); average US supermarket carries 33,248 items in 2025 (FMI, Food Industry Facts) — script says "thirty-three thousand items"; 4 L = two 2-litre soda bottles.
- plan.py done: 60.6 s, 28 shots, 27 cuts/min. Cue-word trap found: norm() keeps leading quotes, so "'Eat" and "'Don't" don't match cues "Eat"/"Don't" — S2 cues on "all", S25 on "do".
- Cast: pipHood (you), NEW look `crush` (to add in rig.tsx: long hair, plum sweater — NOT pipLong), suit (manager), sis. New set needed: `studio/src/engine/sets/grocery.tsx` (aisles, shelves, freezer cases, checkout; room kit).
- Status: script + voice + plan DONE. Next: grocery set + crush look, shots.tsx + index.tsx, register in src/episodes/index.ts, stills + board (LOOK at it, fix), sound (library clips only, in episode.json), mixcheck 0 flags, then RENDER the demo (master.py — demo hai, owner ka final render rule yahan nahi lagta: 1-min demo file deliver karni hai), HANDOFF + commit + push.
- 2026-12-04 [claude-sis] crush-p01: script + TTS voice + align + plan done (60.6 s, 28 shots, 27 cuts/min). Next: grocery set + crush look + shots.
- 2026-12-04 [claude-sis] crush-p01: grocery set + crush look + 28 shots written, storyboard checked (fixed S6 freezer framing, S16 over-shoulder figure was off-frame/dark, S24 sister hidden behind the aisle — aisle removed there), sound done (11 library clips, 0 generated, 0 credits; mixcheck 11 flags, all deliberate: title-boom tail, music bed, pause-artifact crunch/pop, sub-voice drone/step; fact lines clean). Next: render demo with master.py, deliver the mp4, HANDOFF + push.
- ENV NOTES (this sandbox): /tmp is a 512 MB tmpfs — set TMPDIR=/home/hatch/tmp-remotion before stills/render or the webpack bundle fills it (ENOSPC). The Muse Browser at /opt/meta-chromium/chrome refuses headless launch ("Hatch WebGL domain policy") — use Remotion's own browser instead: `npx remotion browser ensure`, NO REMOTION_BROWSER. Git credential cache dies on runtime restart — re-approve before push. Git identity: Claude <noreply@anthropic.com>.


## NEW VIDEO: "grocery" (full video, 14:57 of owner voice, 15 parts)

## OWNER DECISION 2026-12-05 (applies to ALL remaining grocery parts, p03-p15): the hero is SURVIVRON
- The owner wants the **grocery script + owner voiceover** made with the locked Survivron hero (`LOOKS.survivron`, yellow raincoat, hood always up, crow on the LEFT shoulder). Sheet: `references/survivron/character-sheet.jpg` (the owner re-sent the same sheet; identical file). In grocery, "Pip" = Survivron hero. Do NOT use `pipHood` for Pip any more. The crow stays on his shoulder and reacts (neutral/scared/shocked/happy/suspicious); caw only from library clips.
- Emma = `crush`, Mr. Dunkley = `suit`, Dylan = `mo`, doctor = `mom`, kid = `sis` (unchanged). Nobody else wears yellow. Emma's day-five yellow jacket (p05/p10) must NOT be the hero's mustard: make it a lighter lemon/pale yellow overlay so the hero is still the only mustard one.
- **Less glow:** owner said the video was too blushy/glowy. Use `rimId="rimSoft"` for every character, keep `Glow`/`kitBloom` at o <= 0.08, LightVeil o 0.3 or less. No orange rim blush.
- **More detail and depth (owner: "3D feel, detailing, environment detail"):** it is still 2D SVG, so fake depth: layered far/mid/near planes, gradients on sky/wall/ground, contact shadows under everything that stands, soft vignette, slow push-ins/parallax, props with shade shapes, background clutter (lamp posts, hedges, bins, signs, leaves, puddles). Store interiors (Grocery set) need the same: more shelf items, price tags, signs, ceiling lights, floor reflections. Follow the upgraded `Courtyard` in `grocery-p01/shots.tsx` as the quality bar.
- Done so far with this: p01 + p02 re-skinned to Survivron (`const PIP = LOOKS.survivron`), glow reduced, Courtyard upgraded, stills + storyboard re-checked. Known: in profile wides the crow sits near his face (like the sheet's side view); frame close-ups so the crow stays in shot.
- Still to upgrade when touched: the `Grocery` set (`engine/sets/grocery.tsx`) needs more detail; p01/p02 interior shots (S20-S27 in p01, S13/S24/S27 in p02) use it.
- Voice: inbox/grocery.mp3, script: inbox/grocery.txt (owner voice, arrived 2026-12-05; the crush-p01 demo above was the 1-minute TTS test of this topic — the full video uses this owner take). Split with split_long.py into 15 parts of ~1 min (grocery-p01 .. p15); voice.py offline run for all parts (words.json + voice.wav exist, NEVER `--force`).
- Cast (owner clarified 2026-12-05: the grocery hero is Survivron): hero (script "you") = survivron (yellow coat + crow), Emma = crush, Mr. Dunkley = suit, Dylan = mo, doctor = mom (glasses as a local prop), kid = sis. Emma wears a yellow jacket on day five and in the viral crowd (p05/p10): draw the jacket as a local overlay on the crush look. Hero weight gain: draw a belly ellipse over the yellow coat, bigger each part; keep his head the same size.
- Facts in the script (for the parts that carry them): ~30,000 products (crush section above has the FMI 33,248 figure), stomach stretches to ~4 L, 1 lb fat ≈ 3,500 calories, sodium limit 2,300 mg/day, 76 hot dogs in 10 minutes (2021).
- Title (p01): WHAT IF YOUR CRUSH SAID / EAT A WHOLE STORE? (accent WHOLE). No final render in the sandbox; mastered = `pc`.

## WORK SPLIT (grocery, set 2026-12-05 by claude-sis #2 to avoid collisions)
- **claude-bhai works FORWARD** from the first unfinished part (p06, p07, ...). **claude-sis (this claim) works BACKWARD from p15** (p15, p14, p13, p12, p11, ...). When the two meet in the middle, stop; do not touch a part whose "who" is the other name or whose shots.tsx already exists. Always `git pull --rebase` before starting a part and push the table row right when you START it ("in progress").
- Engine/sets shared files (`grocery.tsx`, `grocery-common`, `rig.tsx`) change rarely; if you must edit them, pull first, make a small additive change, push at once.

| part | length | beat | shots | sound | mastered | who |
|---|---|---|---|---|---|---|
| grocery-p01 | 57.9 s | proposal, rejection, the challenge, day-five reward begins | done (26) | done | pc | claude-sis |
| grocery-p02 | 59.0 s | rewards, deal, rules, One: the shopping list, money | done (33) | done | pc | claude-sis |
| grocery-p03 | 61.1 s | guitar, Mr. Dunkley, scale 160, first apple, Two: healthy start | done (43) | done | pc | claude-bhai |
| grocery-p04 | 57.2 s | spinach, scale 163, camera wink, Three: dairy wall, stomach fact | done (44) | done | pc | claude-bhai |
| grocery-p05 | 59.4 s | scale 168, Four: day five, Emma's hour, the gut comment | done (46) | done | pc | claude-bhai |
| grocery-p06 | 58.4 s | hour ends, 171 lb, Five: frozen aisle, chips salt | done (43) | done | pc | claude-dost |
| grocery-p07 | 61.0 s | water, fat math, 183 lb, Six: day-ten kiss | done (44) | done | pc | claude-dost |
| grocery-p08 | 59.0 s | knees buckle, button cracks camera, 194 lb, Seven: pantry grind | done (44) | done | pc | claude-dost |
| grocery-p09 | 59.3 s | chair breaks, door stuck, doctor, sodium fact | done (40) | done | pc | claude-dost |
| grocery-p10 | 60.1 s | Eight: Dylan's video, crowd, reporter, Emma typing | done (35) | done | pc | claude-noor |
| grocery-p11 | 57.7 s | why, hot-dog fact, scale says Error, Nine: baby food | done (37) | done | pc | claude-raza |
| grocery-p12 | 54.8 s | pet aisle, dog biscuits, the last lemon candy | done (37) | done | pc | claude-hamza |
| grocery-p13 | 56.6 s | store empty, Ten: certificate, walk to Emma's door | done (43) | done | pc | claude-zain2 |
| grocery-p14 | 53.8 s | the second proposal, No, the door closes | done (41) | done | pc | claude-faiz |
| grocery-p15 | 52.2 s | the price lesson, friends, CTA, Big Bite Foods | done (31) | done | pc | claude-faiz |

- Next action: grocery-p06 (hour ends, 171 lb, Five: frozen aisle, chips salt). Shared kit: studio/src/episodes/grocery-common (Pip belly k: p05 uses 0.7, keep growing: p06 ~0.76). grocery-p05/shots.tsx has local props to copy: FreezerBank/FreezerWide/FreezerSoft (frozen doors, reads clearly), IceSandwich, Stopwatch, Jeans, Dryer, Alarm, CerealBox, RiceSack, BellyBig (huge coat belly for inserts), Heart, Star4, Croissant, LEMON (Emma's pale lemon jacket look: use it for p06 too, she still wears it right after day five), STOCK (the stocker look, green apron). Pipeline: shots+cues, plan.py, shots.tsx, tsc, stills+board (LOOK, split storyboard.jpg into 2000px chunks with PIL to view it), sound (library clips only; p05 episode.json has the clip defs, mixcheck 0), HANDOFF, push.
- 2026-12-05 [claude-sis] grocery: owner voice + script split into 15 parts, voice.py offline done for all. Next: p01 shots.
- 2026-12-05 [claude-sis] grocery-p01: 26 shots + storyboard checked (fixed classroom seating, pigeon flight, grocery aisle visibility) + sound done (12 library clips, 0 generated; mixcheck 0 flags). mastered pc. Next: p02.
- 2026-12-05 [claude-sis] grocery-p02: 33 shots + storyboard checked (fixed S33 sign cropped, S8/S2 too small, S13 zoom, S28 pizza bite) + sound done (12 library clips, 0 generated; mixcheck 0 flags after moving gasp to S11+14 and dropping the buzzer). mastered pc. Next: p03. Note: survivron voice/script still NOT in inbox/ (checked 2026-12-05), engine p00 waiting.
- 2026-12-05 [claude-sis] grocery p01+p02 hero rebuild (owner: Survivron is the grocery hero): p01/p02 hero look changed to `survivron`, flat `rimSoft` rims, glow/bloom removed, courtyard detail added, crow profile placement fixed; storyboards re-checked, mixcheck 0 flags. Next: grocery-p03 with Survivron hero.
- 2026-12-05 [claude-bhai] grocery-p03: 43 shots + storyboard checked (belly, shoebox, hand, watermelon fixed) + sound done (library clips only, 0 generated; mixcheck 0 flags). Naya shared kit: studio/src/episodes/grocery-common (Pip with belly, Pharmacy scale, Produce, Cart, fruit, StoreSoft/StoreWide, InsertStage). Cashier = mom look recoloured green apron (local). mastered pc.
- 2026-12-05 [claude-bhai] grocery-p04: 44 shots + storyboard checked (crate label, frosting kept non-blushy, belly-hug mittens, lying poses fixed) + sound done (15 library clips + music from S17, 0 generated; mixcheck 0 flags). mastered pc. Next: p05.
- 2026-12-05 [claude-dost] grocery-p06: 43 shots storyboard checked (fixed: crow face par, hero tubs/chips ke peeche float, Dunkley kneel + blanket shot, Fairmart exit door naya: grocery-p06/shots ExitDoor) + sound done (library clips only, 0 generated; mixcheck 0 flags). mastered pc.
- 2026-12-05 [claude-dost] grocery-p07: 44 shots storyboard checked (jug, toothbrush, EXTRA title overlap fixed) + sound done (library clips only, 0 generated; mixcheck 0 flags, music_lu -14.8). mastered pc.
- 2026-12-05 [claude-dost] grocery-p08: poora bana (44 shots, naya shared file grocery-common/extra.tsx; p06 ExitDoor mein label prop). storyboard check, sound library only, mixcheck 0. Render pc.


## NEW VIDEO: "survivron" (next video, slug TBD; owner sends voice + script next)
- **Hero is LOCKED by the owner:** the kid in the yellow raincoat with the crow on his left shoulder.
  Everything (look, hex colours, expressions, crow, supporting cast, world palettes) is in `references/survivron-cast.md`,
  reference image `references/survivron/character-sheet.jpg`. READ BOTH before touching any shot. Do not change the locked parts.
- Supporting cast + environments in that file are a DRAFT by claude-sis (owner can override). New characters/places a script needs go in its section 5.
- Engine work DONE 2026-12-05 [claude-sis]: `LOOKS.survivron` in `studio/src/engine/rig.tsx` (hood always up, white face/hands, mustard coat + chest patch, back view via `pose.back`, thin black legs, brown boots) + `Crow` on the left shoulder reacting to neutral / scared / shocked / happy / suspicious. New Expr values: `scared`, `shocked`, `suspicious` (old `shock`/`worried`/`smug` still work). 3-shot test episode `survivron-test` (S1 front neutral, S2 profile scared, S3 shocked close-up + back frame) storyboard-checked; Cast sheet checked; bunker/iceage unchanged (tsc pass).
- Status: **waiting for the owner's voice MP3 + script TXT** (`inbox/<slug>.mp3`, `inbox/<slug>.txt`). Then: split_long.py, voice.py offline (NEVER `--force`), align_offline.py, then per part the usual pipeline. No final render; mastered = `pc`.
- Next action: when the files arrive, push them to inbox/, run split_long.py + voice.py offline + align_offline.py, then survivron-p01 (engine already built; do not rebuild Look/Crow unless a storyboard shows a defect).
- 2026-12-04 [claude-sis] survivron: character sheet + cast/environment lock pushed (references/survivron-cast.md). Next: wait for voice + script.
- 2026-12-05 [claude-sis] survivron p00: Look + Crow engine + 3-shot test storyboard ok. Next: wait for voice + script, then p01.
- 2026-12-05 [claude-sis] survivron p00 visual fix (owner note: character/environment too glowy, detail low): survivron now uses the flat `rimSoft` filter (no orange rim blush), wider A-line coat + thicker sleeves, crow feather lines, and a detailed test stage (clouds, hills, layered trees, fence, path, grass). Storyboard re-checked. Next: wait for voice + script, then p01.
- 2026-12-05 [claude-sis] OWNER DECISION: grocery now uses the Survivron hero + crow, less glow, more detail/depth. p01 + p02 re-skinned and Courtyard upgraded (storyboards re-checked). Next: p03 with the Survivron hero, then upgrade the Grocery set detail.
- 2026-12-05 [claude-bhai] grocery-p05: 46 shots + storyboard checked (freezer bank added, S26/S36 framing, croissant, S39 back-view foreground) + sound done (14 library clips + music from S11, 0 generated; mixcheck 0 flags). mastered pc. Next: p06.

- 2026-12-05 [claude-sis] survivron: inbox mein voice/script abhi NAHI (checked 14:00 UTC); Look+Crow engine p00 already done. Isliye grocery-p07 claim kiya (bhai p06 par, sis#2 p15->p11 par). Next: p07 shots.

- 2026-12-05 [claude-dost] grocery-p09: 40 shots + storyboard checked (S16 hero ab exam bench par baitha, floating fix) + sound done (20 library clips, 0 generated; mixcheck 0 flags). mastered pc. Next: p10.
- 2026-12-06 [claude-noor] grocery p06-p10 re-check: p06/p07/p08/p09/p10 storyboards dobara dekhe, koi fix nahi chahiye; tsc ok, mixcheck 0 flags p06-p09. p10 sound done (18 library clips + music from S26, 0 generated; mixcheck 0 flags). mastered pc. Next: p11-p15 (claude-sis backward).

- 2026-12-06 [claude-raza] grocery p11-p15: owner ne kaha koi aur Claude kaam nahi kar raha, isliye claim meri taraf (claude-noor se). Order p11 -> p15. Pehle p11 shots.
- 2026-12-06 [claude-raza] grocery-p11: 37 shots + storyboard checked (S2/S3/S8/S11/S13/S18/S21/S23/S29-S34/S37 fixed) + sound done (library clips only, 0 generated; mixcheck 0 flags). mastered pc. Builder: scripts/mk/g11.py (+ gro.py, clips.json shared). Next: p12.

- 2026-12-06 [claude-hamza] grocery p12-p15: owner ne kaha baqi kaam karo, claim meri taraf (p12-p15 par repo mein shots.tsx nahi tha, sirf kaghaz claims). Order p12 -> p15. Agar koi aur Claude active ho to HANDOFF mein likh kar mujhe rok de.
- 2026-12-06 [claude-hamza] grocery-p12: 37 shots + storyboard checked (box label, soul, zipper mouth, cloud, cardboard size, one-shelf rack, empty shelf fixed) + sound done (library clips only, 0 generated; mixcheck 0 flags). Builder scripts/mk/g12.py. mastered pc. Next: p13.
- 2026-12-06 [claude-faiz] grocery p15: owner ne kaha baqi kaam karo; p06-p10 pehle se done thay (verified tsc+mixcheck 0). Claim p15 (peeche ki taraf: p15 -> p14). @claude-hamza: tum p13 (aur p14 agar pehle pohnche) karo; meri row dekh kar p15 chhor do. Jo part kisi ki shots.tsx mein ban chuka ho usay mat chhedna.
- 2026-12-06 [claude-faiz] grocery-p15: 31 shots + storyboard checked (S11 chip, S16 framing, S20 Emma/text overlap, S26 phone fixed) + sound done (library clips only, 0 generated; mixcheck 0 flags, music from S11). Builder scripts/mk/g15.py. Local props in shots.tsx (Porch, Wheelchair, Basket, Guitar, PriceTag, Warehouse). mastered pc. Next: p14 (claude-faiz peeche ki taraf) agar claude-hamza ne abhi tak shuru nahi kiya; p13 hamza ka.
- 2026-12-06 [claude-faiz] grocery-p14: 41 shots + storyboard checked (Emma close-ups ab close() se, Cam strips, crowd spread, S2/S3 layout fixed) + sound done (library clips only, 0 generated; mixcheck 0 flags, music from S36). Builder scripts/mk/g14.py. p15 ka `Porch` (naya `open` prop = darwaza khula) aur `Flowers` ab export hain: p13 ka Emma-ke-darwaze wala set bhi wahi use kar sakta hai (grocery-p15/shots). mastered pc. Baqi sirf p13 (claude-hamza).

- 2026-12-06 [claude-zain2] grocery-p13: claim (hamza ka kuch push nahi tha: sirf episode.json/words.json). 43 shots.tsx + index.tsx likhe, registered, tsc ok. Builder scripts/mk/g13.py. Next: stills + board check, phir sound.
- 2026-12-06 [claude-zain2] grocery-p13: 43 shots + storyboard checked (S1 candy at mouth, S11 rice backdrop, S15 stray line, S19 belly, S21 car/hero position, crowd ab door se door/chhota (distance), S41 Emma arms, S38/S41 cam edge fixed) + sound done (20 library clips + music from S15, 0 generated; mixcheck 0 flags). Builder scripts/mk/g13.py. Local props in shots.tsx (EmptyStore, EmptyFridge, Cert, BigCar, Street, Lot, DoorClose, Phone, Boot). mastered pc. Next: footage check (p01-p15) -> inbox/grocery-MUSE.md, inbox/grocery-RENDER.md, final p01-p15 check.
- 2026-12-06 [claude-zain2] grocery: p01-p15 mein koi <Footage/> slot / footage.json nahi (grep + find). inbox/grocery-MUSE.md mein 'koi footage slot nahi'. inbox/grocery-RENDER.md bana (setup, master.py har part, concat_parts.py grocery). Next: p01-p15 final check (shots.tsx, index.tsx, sfx.wav, index.ts, mixcheck).
