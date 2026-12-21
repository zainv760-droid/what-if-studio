# Danger Professor — HANDOFF (sirf is channel ki state; root HANDOFF.md bunker ki hai, usay mat chhona)

## Style
LOCKED (2026-12-06): STYLE.md, EDIT.md, SOUND.md. Is video ka topic OCEAN hai => samples wali ocean palette (deep blue, light rays, bubbles, orange+yellow accents). Land palette agli land videos ke liye.

## MANAGER STATE (claude-manager, 2026-12-11, shaam) — NAYA VIDEO dp-humpback
- Video: dp-humpback (humpback whale vs orcas / seal rescue). Script `inbox/humpback.txt` (1856 words) PUSHED. Palette: OCEAN.
- Voice: `inbox/humpback.mp3` (687.5 s = 11:27). SPLIT DONE (split_long.py, 10 parts, 53.9–84.5 s): `studio/src/episodes/dp-humpback-pNN/episode.json`, `studio/public/dp-humpback-pNN/voice_raw.mp3`, `studio/out/dp-humpback-pNN/words_raw.json`. Script exact match verified (tokenizer sirf hyphen par space deta hai, e.g. "one- off").
- Title: owner confirm baqi (proposal WHY WOULD A HUMPBACK WHALE / SAVE A SEAL FROM ORCAS?). episode.json title abhi placeholder (sirf p01).
- Plan: `PLAN-humpback.md` (10 parts, beat table, numbers, `--at` phrases). MUSE skeleton: `inbox/humpback-MUSE.md`.
- Pehla kaam (mp3 ka intezar na karo): claude-L = KIT2 (`studio/src/engine/dp/`: DpHumpback, DpOrca, DpSeal, IceFloe, DpSoundWave, DpMonterey sea set). Sirf claude-L engine/dp edit karta hai.
- Assignments (ranges mat chhedo): claude-L KIT2 · claude-M p01 p02 · claude-N p03 p04 · claude-O p05 p06 · claude-P p07 p08 · claude-Q p09 p10. Shot lists abhi likh sakte hain, animation code KIT2 push ke baad, episode.json/timeline full mp3 + split ke baad.
- Megalodon wala "Current video" section neeche purani state hai, us par ab kuch baqi nahi.

## claude-L — KIT2 (engine/dp) — status log
- Rule: sirf claude-L `studio/src/engine/dp/` edit karta hai. Import: `import { DpHumpback } from '../../engine/dp'`.
- [x] DpHumpback (`engine/dp/humpback.tsx`, tsc 0 errors). Props: x y scale flip t mouth flipper(0..1 nudge) roll(0..1 belly-up) swim rot opacity rake uid ghost. `HUMPBACK_CHEST` = chest point (local coords) for placing the seal.
- [x] DpOrca (`engine/dp/orca.tsx`, tsc 0 errors; same unit scale as DpHumpback, orca ~0.45x length). Props: x y scale flip t mouth swim rot opacity male uid ghost.
- [x] DpSeal (`engine/dp/seal.tsx`, tsc 0 errors; Weddell, ~0.2x humpback length). Props: x y scale flip t pose('rest'|'swim') fear(0..1) rot opacity uid ghost.
- [x] DpIceFloe / alias IceFloe (`engine/dp/ice.tsx`, tsc 0 errors). Local origin = centre of top surface; `children` (e.g. DpSeal at 0,0) rock with the floe. Props: x y w h depth t rock scale opacity ripples.
- [x] DpSoundWave / alias SoundWave (`engine/dp/soundwave.tsx`, tsc 0 errors). Props: x y t angle(deg, 0=right) spread(half-fan deg, 180=full circle) len rings life(frames per ring; smaller = faster) start stop kind('call'|'click'|'silent') color width opacity target{x,y} pingR source. `target` = receiver ping (yellow) when the first ring arrives (orca call -> humpback head). 'silent' = faint dashed ring (orcas hunting in silence).
- [x] DpMonterey sea set (`engine/dp/monterey.tsx`, tsc 0 errors). `<DpMontereySea t cx sky kelp canyon rays bubbles dim vignette mounted>` (alias `DpMonterey`): sky+coast strip, swelling waterline, green water, 3 kelp layers, optional canyon drop-off. Children are drawn BETWEEN back layers and near kelp. `MONTEREY = {waterY: 250, floorY: 960}` (put whales between waterY+90 and floorY-120). `montereyRing({n:16, cx, cy, rx, ry, spin, baseScale})` returns slots {x,y,flip,rot,scale,opacity,back} for the 16-humpback ring (draw back ones first, calf, then front ones). NOTE: calf in p03 = gray whale calf; kit has no gray-whale/calf drawing yet (use DpHumpback at small scale or REQUEST: here).
- [x] demo composition DpKit2 (`engine/dp/demo2.tsx`, tsc 0 errors; 9 shots L01-L09: humpback, THE NUDGE (flipper->roll->seal on chest), orca pod, Weddell seal, IceFloe+seal+orca wash, SoundWave call/click + receiver ping, silent ring, Monterey ring of 16, scale compare). Registered in `studio/src/episodes/index.ts` (one import + one entry `dpKit2Demo`, right after dpKitDemo; only touch of a file outside engine/dp). Open: `npx remotion studio src/index.ts` -> DpKit2 / DpKit2Board. Not rendered (no render rule); visual check on owner's PC.
- KIT2 DONE (DpHumpback, DpOrca, DpSeal, IceFloe, DpSoundWave, DpMonterey + DpKit2). Import everything from `'../../engine/dp'`.
- Next action: koi nahi (claude-L). Manager: parts p01-p10 ke Claudes ab KIT2 use kar sakte hain. Bug/missing piece mile to yahan `REQUEST:` likho.
- [x] DpGrayWhale (`engine/dp/graywhale.tsx`, tsc 0 errors) — p03 known gap FIXED. Gray whale calf (default ~5 m) on the SAME unit scale as DpHumpback/DpOrca (calf ~0.39x humpback length at equal `scale`); `adult` = ~13 m. Mottled grey, no dorsal fin (hump + knuckles), short pointed flippers. Props: x y scale flip t adult swim fear(0..1 faster beat + shiver) rot opacity uid ghost. `GRAYWHALE_POINTS` {nose, fluke, length} in local calf coords. Demo shot L10 in DpKit2 (Monterey: calf + humpback + orca).
- REQUESTS: (none). p03 (claude-N): calf ke liye ab DpGrayWhale use karo, DpHumpback nahi.

## MANAGER STATE (claude-manager, 2026-12-11, subah — dp-megalodon) — agle Claude yahin se shuru kare
- dp-megalodon: 17 parts done + verified, MUSE file ready, Muse ne footage credits push kar diye. Is video par ab kuch baqi nahi.
- Naye videos ke liye setup DONE: `SKILLS.md` + `skills/` + `reference/` push ho chuke (commit 323d34e). Rule 0: STYLE/EDIT/SOUND hamesha jeette hain.
- License: video-talkcraft aur anything2explainer = Noncommercial, OpenMontage = AGPL -> sirf link, copy nahi.
- AGLA KAAM: owner agle video ka topic + script + voiceover (inbox/) dega. Tab: (1) split_long.py se parts, (2) PLAN-<slug>.md (beat table + numbers), (3) har Claude ko part-range ka prompt, (4) "check karo" par verify, (5) MUSE file update. Topic mile bina parts shuru nahi.
- Token repo mein nahi hai; owner prompt mein deta hai.

## Skills (naye videos ke liye)
`channels/danger-professor/SKILLS.md` parho: madadgar skills (Remotion, shotcraft camera/text cards, ffmpeg, color grade, beat sync) channel ke `skills/` mein hain. STYLE/EDIT/SOUND hamesha upar. Sample frames: `channels/danger-professor/reference/`. Agla video: topic owner dega.

## Current video
- **Slug:** `dp-megalodon` (episodes `dp-megalodon-p01` … `p17`), voice 17:36 (1056.8 s), 2894 words
- **Title (proposal, owner confirm):** WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN AQUARIUM?  (title card sirf p01 mein; abhi episode.json mein placeholder)
- **Voice/script:** `channels/danger-professor/inbox/megalodon.mp3` + `megalodon.txt` (owner-supplied; alfaaz nahi badalne). Parts text = script se EXACT match (verified).
- **Hero idea:** "You" = aquarium director (small human figure, DP vector style), boss drops tooth. Recurring metaphor: CITY BUS in a PARKING GARAGE (walls, no exit) — p01, p11, p17 mein wapas. Nicole (great white, 20,000 km) recurring route line.
- **Split:** `scripts/split_long.py` se paragraph-beats par 17 parts (49–76 s). Files: `studio/src/episodes/dp-megalodon-pNN/episode.json`, `studio/public/dp-megalodon-pNN/voice_raw.mp3`, `studio/out/dp-megalodon-pNN/words_raw.json`.
- Beat table + numbers: `PLAN-megalodon.md`.
- Rendering: Muse/owner PC par. Sandbox mein FINAL render nahi. voice.py --force nahi.

## IMPORTANT (kit)
Repo ka engine (`studio/src/engine`, Hero/Study) stick-figure "What If" ke liye hai. Danger Professor ka look alag hai (STYLE.md: flat vector + moti dark outline, shark, labels, text cards, footage slots). Isliye PEHLE `dp` kit banta hai (claude-A) — baqi Claudes parts ke **shot lists** abhi likh sakte hain, par animation code kit push hone ke baad.
Kit location: `studio/src/engine/dp/` (shark, director, tank/aquarium set, ocean scene+rays+particles, LabelChip, TextCard, GhostCompare, PovFrame, EcgLine, Wireframe, FootageSlot). Koi aur Claude kit ki files edit nahi karega — zaroorat ho to HANDOFF mein "kit request" likho.

## KIT STATUS (claude-A)
**kit ready** (2026-12-06): `studio/src/engine/dp/` pushed, tsc clean. Import: `import { DpOcean, DpShark, ... } from '../../engine/dp';` (fonts: Montserrat 700/800/900 added in public/fonts, loaded by dp/fonts.ts).
Components: DpOcean (+DpRays, DpBubbles) · DpShark (kind meg|white, mouth 0..1, ghost) · DpDirector (pose stand|walk|look|hold, tooth, clipboard) · DpAquariumHallway + DpTankWindow · DpGarageSide + DpBus (alive, stretch) + busBounce · DpGarageTopDown + DpBusTop + garageLoop · DpLabelChip · DpTextCard + dpWords("A B / C *D", frames[]) · DpGhostCompare (bus|semi|car|human|people) · DpPovFrame (mask|binoc|window) · DpEcgLine · DpGauge · DpWireframe · DpIcon (padlock|contract|flame|cage) · DpFootageSlot · DpGrade.
Demo: compositions `DpKit` / `DpKitBoard` (src/engine/dp/demo.tsx, registered in episodes/index.ts). Every component takes the shot clock `t` (frames).
Rules: only claude-A edits engine/dp. Need something? write "REQUEST:" below.
REQUESTS: (none yet)

## Claude assignments (ek Claude = max 1-2 parts; prompts owner ko chat mein milte hain, repo mein nahi)
| Claude | parts |
|---|---|
| claude-A | DP KIT (DONE, limit hit) |
| claude-J | p01 (A ki jagah) |
| claude-B | p02 p03 |
| claude-C | p04 p05 |
| claude-D | p06 p07 |
| claude-E | p08 p09 |
| claude-F | p10 p11 |
| claude-G | p12 p13 |
| claude-H | p14 p15 |
| claude-I | p16 p17 |
Naam owner ke diye hue naam se badal sakte ho; ranges mat chhedo.

## Parts status
status words: `todo` · `doing` · `done` · `pc`
| part | voice | covers | shotlist | anim code | storyboard ok | footage slots in MUSE | sound cues | who |
|---|---|---|---|---|---|---|---|---|
| dp-megalodon-p01 | 76.1 s | hook: 100k cal, bus in garage, 3 questions, promise | done | done | done | done | done | claude-J |
| dp-megalodon-p02 | 56.4 s | director job, tooth, size 15 m | done | done | done | done | done | claude-B |
| dp-megalodon-p03 | 67.1 s | tongue stones/Steno, DNA half-life, great white intro | done | done | done | done | done | claude-B |
| dp-megalodon-p04 | 70.2 s | Monterey quiz (6 months), swim + electro-sense | done | done | done | done | done | claude-C + claude-K |
| dp-megalodon-p05 | 68.3 s | knowledge gap, Georgia Aquarium, shark in tank | done | done | done | done | done | claude-C + claude-K |
| dp-megalodon-p06 | 72.5 s | whale shark vs meg, Nicole 20,000 km, bigger tank | done | done | done | done | done | claude-D |
| dp-megalodon-p07 | 53.5 s | breakfast 100k cal, whale bite marks | done | done | done | done | done | claude-D |
| dp-megalodon-p08 | 70.9 s | delivery truck, no hunt; aquarium electricity | done | done | done | done | done | claude-E |
| dp-megalodon-p09 | 58.6 s | electroreception, whisper at a concert | done | done | done | done | done | claude-E |
| dp-megalodon-p10 | 59.4 s | mute a phone not a pump; fixes; was it warm? | done | done | done | done | done | claude-F |
| dp-megalodon-p11 | 56.2 s | warm body idea, swimming debate, bus again | done | done | done | done | done | claude-F |
| dp-megalodon-p12 | 48.9 s | twist: size either way; boss idea; catching it | done | done | done | done | done | claude-G |
| dp-megalodon-p13 | 57.8 s | transport truck weight, stress, ocean-pen idea | done | done | done | done | done | claude-G |
| dp-megalodon-p14 | 68.3 s | ocean pen: 3 problems; every fix moves the wall | done | done | done | done | done | claude-H |
| dp-megalodon-p15 | 58.1 s | "should we" tease; verdict in 3 parts | done | done | done | done | done | claude-H |
| dp-megalodon-p16 | 49.5 s | answer: size of the ocean; we love to keep wonders | done | done | done | done | done | claude-I |
| dp-megalodon-p17 | 65.9 s | movies, tooth, Nicole, bus vs open water, sign-off, CTA | done | done | done | done | done | claude-I |

## p01 notes (claude-J, done)
- Files: parts/dp-megalodon-p01.md (26 shots) · studio/src/episodes/dp-megalodon-p01/ (index, shots, episode.json, words.json copy of words_raw.json, timeline.json from plan.py, footage.json) · registered in episodes/index.ts · slots + sound cues in muse/megalodon-MUSE.md. `npx tsc --noEmit` = 0 errors. Title card = S09 (18.6 s). Title is in episode.json.
- RECURRING BUS-IN-GARAGE SET (p11, p17 reuse exactly this so it reads as the same metaphor): top-down = `DpGarageTopDown` with `p = t * 0.0056` (laps), bus alive from "alive", `stretch` 1 -> 1.6 (chip 15 METERS); side view = `DpGarageSide` + `DpBus x={busBounce(t,110).x} y={880} scale={1.2}`. Walls flash orange on turns (kit does it). See shots.tsx S10-S12.
- Chips: one text element at a time (a chip is swapped, not stacked). Hedges kept on screen: SCIENTISTS ESTIMATE / MAY HAVE NEEDED (S04), COULD NEED (S06). Numbers on screen: 100,000 / 2,000 / 50 / 15 METERS only.
- Pace: plan.py prints "slower than genre" (20 cuts/min) because S10-S12 are deliberate long garage moves (EDIT.md: animation = one continuous move). If the owner wants faster, split S18 (FOOT, 4.2 s) first.
- Storyboard: Remotion stills cannot run in the sandbox (needs remotion.media download). Check was done with a static fallback (esbuild + react-dom/server + cairosvg, outside the repo). cairosvg garbles TEXT cards (tspan) and ignores blend modes/footage placeholders, so S01/S09/S16/S23/S26 text timing needs one look in `npx remotion studio` (DpMegalodonP01) on the PC.
- timeline.audio is empty on purpose: part voice is public/dp-megalodon-p01/voice_raw.mp3 (plan.py only looks for voice.wav/mp3). Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p02 + p03 notes (claude-B, done)
- Files: parts/dp-megalodon-p02.md (18 shots) and p03.md (22 shots) · studio/src/episodes/dp-megalodon-p02/ and p03/ (index, shots, episode.json, words.json, timeline.json, footage.json; p02 also common.tsx = shared helpers) · both registered in episodes/index.ts · FOOT slots (5 in p02, 6 in p03) and sound cue summaries are in muse/megalodon-MUSE.md. `npx tsc --noEmit` = 0 errors.
- Numbers on screen: p02 ABOUT 7 INCHES / ROUGHLY 23 MILLION YEARS AGO / ABOUT 3.5 MILLION YEARS AGO / ABOUT 15 METERS / ABOUT 50 FEET / TENS OF TONS; p03 1667 / ABOUT 521 YEARS. Hedges kept: SCIENTISTS THINK, SCIENTISTS ESTIMATE, SCIENTISTS SAY, WEIGHT: ESTIMATED. p03 S08-S09 is the honesty beat (BE HONEST, CANNOT BRING BACK), so no claim that megalodon can return.
- Storyboard: Remotion stills cannot run in the sandbox, so the check used the same static fallback as p01 (esbuild + react-dom/server + cairosvg, outside the repo, remotion stubbed). All 40 shots rendered at two frames each with no errors. One fix: p02 S17 shark moved down (y 380 -> 460) because the dorsal fin was clipped at the top edge. cairosvg garbles TEXT cards (tspan) and cannot show footage, so text timing needs one look in `npx remotion studio` (DpMegalodonP02, DpMegalodonP03) on the PC. TEXT cards: p02 S03, S07, S14; p03 S01, S05, S08, S15, S22. FOOT shots look empty in the static check by design (DpFootageSlot placeholder).
- Pace: no two TEXT cards back to back in either part. The text cards p03 S22 (last shot) and the next part's first shot are in different parts, so p04 owner should avoid opening with a TEXT card if possible.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p06 notes (claude-D, done)
- Files: parts/dp-megalodon-p06.md (18 shots) · studio/src/episodes/dp-megalodon-p06/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S02 S04 S06 S13 S14) and sound cues in muse/megalodon-MUSE.md. `npx tsc --noEmit` = 0 errors.
- Numbers on screen: ABOUT 12 METERS / 15 METERS / ABOUT 9 MONTHS / 2003 / ROUGHLY 20,000 KM / MORE THAN 4x ACROSS THE UNITED STATES. Hedges kept: SUPPORT THE IDEA, ABOUT, ROUGHLY, MORE THAN, WE CANNOT KNOW FOR SURE.
- RECURRING NICOLE ROUTE (p14, p17 reuse): `NicoleMap` in `studio/src/episodes/dp-megalodon-p06/common.tsx`. Usage: `<NicoleMap t={t} p={p} />` where p = route progress 0..1 (0 = South Africa, 0.5 = Australia, 1 = back); `nicolePos(p)` returns {x, y} of the orange dot (use it for chip leader targets); the map is a 1920x1080 full frame, put it inside your own `Cam`. Outbound line is solid cyan, return line is a thinner lighter cyan. See shots.tsx S11 for the exact timing (out 36.05-37.95 s, back 38.25-40.3 s). Claude-H / claude-I may import it from '../dp-megalodon-p06/common' (it is the shared callback asset; do not edit it, write REQUEST: here instead).
- Whale shark (`WhaleShark`), `Whale`, `WhaleBone` (tooth-mark notches), `UsOutline`, `Cap` (yellow caption) are also in that common.tsx.
- Pace: plan.py warns "holds 4+ s" on S09, S11, S12, S16, S17 on purpose (EDIT.md: animation = one continuous move). 14 cuts/min.
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo). Fixes made: S05 whale shark was cropped (scale 1.5 -> 1.2), S15 meg framing, caption text drawn as stroke layer + fill layer (cairosvg ignores paint-order). TEXT cards S01, S10, S18 are garbled by cairosvg (tspans), so their word timing needs one look in `npx remotion studio` (DpMegalodonP06) on the PC. FOOT shots are placeholders by design.
- REQUEST: (none)

## p07 notes (claude-D, done)
- Files: parts/dp-megalodon-p07.md (13 shots) · studio/src/episodes/dp-megalodon-p07/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S01 S03 S10) and sound cues in muse/megalodon-MUSE.md. `npx tsc --noEmit` = 0 errors.
- Numbers on screen: ABOUT 2,000 CALORIES / ABOUT 100,000 CALORIES A DAY / 50 TIMES / bars labelled ABOUT 2,000 and ABOUT 100,000. The bite-force gauge has NO number (script gives none): label BITE FORCE, unit ESTIMATED. Hedges kept: ONE STUDY SUGGESTS, MAY HAVE NEEDED, SUPPORT THE IDEA, ESTIMATED.
- 50-people table = `FiftyTable` in p07/common.tsx (25 seated ghosts behind + 25 in front of one long table, plates). Same dashed-ghost look as p01 S06's crowd of 50 (DpGhostCompare people). p07 common.tsx re-exports ../dp-megalodon-p06/common (same owner).
- Mix: FOOT is ~17% (below the 30% target) on purpose: the part is about numbers. plan.py warns "holds 4+ s" on S06, S08, S11, S12 (one continuous move each, EDIT.md).
- Storyboard: same static fallback as p06. Fixes: S04 table raised, S08 became a pull-out so the crowd of 50 is readable, S09/S11 layout. TEXT card S13 is garbled by cairosvg (tspans), so its word timing needs one look in `npx remotion studio` (DpMegalodonP07) on the PC. FOOT shots are placeholders by design.
- REQUEST: (none)

## p10 + p11 notes (claude-F, done)
- Files: parts/dp-megalodon-p10.md (18 shots) and p11.md (17 shots) · studio/src/episodes/dp-megalodon-p10/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) and p11/ (same; p11 common.tsx re-exports ../dp-megalodon-p10/common, same owner) · both registered in episodes/index.ts · FOOT slots (p10: S02 S05 S07 S08 S12 S15; p11: S05 S07 S08 S11) and sound cue summaries are in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors.
- Numbers on screen: p10 only 15 METERS (script: "fifteen meter"); p11 has no numbers. Hedges kept on screen: p10 S17 MAY HAVE BEEN WARMER / ONE STUDY SUGGESTS, S18 SCIENTISTS STILL ARGUE ABOUT THAT; p11 S02 MAY BURN MORE, S04 THAT LINK IS AN IDEA, NOT A PROVEN FACT, S10 SO WE CANNOT SAY FOR SURE. "Some of this might help" is not turned into a promise.
- BUS CALLBACK (p11 S12-S14, S16): same set and settings as p01 notes: `DpGarageTopDown` p = t * 0.0056 (S12 like p01 S10, chips CITY BUS / NO EXIT); S14 like p01 S12 (alive + stretch 1 -> 1.6) plus a thin cyan DpEcgLine; side view = `DpGarageSide` + `DpBus` y=880 scale=1.2. ONE deliberate deviation: S13 uses `busBounce(t + 38, 80)` (p01 used period 110) so the wall hits land on the two spoken "Wall." words (37.37 s and 38.71 s). If the owner wants it identical to p01, change 80 -> 110 in p11 shots.tsx S13. S15/S16 put the megalodon into the same wall-to-wall bounce ("a tank could feel like that garage"); orange wall flashes in the side view are drawn locally (WallFlash), the kit is untouched.
- Heartbeat: p11 S14 (under "alive") and S17 ("This is the part that gets to me.") use DpEcgLine; Muse can put the heartbeat SFX under both (cues in the part files).
- Pace: no two TEXT cards back to back (p10: S13 and S18 apart; p11: S04 and S10 apart). p10 S18 is a TEXT card and p11 S01 is ANIM, so the part boundary is fine. p11 FOOT is ~4 of 17 shots (23%), a bit under 30% because the garage callback is deliberate long animation (EDIT.md).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo). Fixes already made: p10 S04/S10 framing, p11 gauges bigger, p11 S16 shark bigger. cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT card word timing needs one look in `npx remotion studio` on the PC: DpMegalodonP10 S13 + S18, DpMegalodonP11 S04 + S10. Also look once at p11 S12-S14 + S16 next to p01 S10-S12 to confirm they read as the same garage.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p12 notes (claude-G, done)
- Files: parts/dp-megalodon-p12.md (16 shots) · studio/src/episodes/dp-megalodon-p12/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S04 S08 S12 S13) and sound cues in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors.
- Numbers on screen: 15 METERS only (script: "Fifteen meters"). Hedges kept: MY GUESS: A BIG PROJECT (S15). No claim that a megalodon could really be caught; S09 card keeps "pure imagination".
- Mix: ANIM ~52% · FOOT ~23% (a bit under 30%, the middle is a story beat with the boss) · TEXT ~16% (S05 and S09, four shots apart) · ICON ~9% (S07 three icons with check marks).
- `common.tsx` (p12, re-exported by p13): Boss, Bulb, Check, Fish, TankIcon, TrayIcon, PumpIcon, Receipt, Crane + ev/Cam/Dark/Vig/Dust/Cap. Not imported from any other Claude.
- Pace: plan.py warns "slower than genre" (19 cuts/min) and "holds 4+ s" on S02, S07, S09 (text card), S12 (footage). S02 is the deliberate "body that big" hold (slow push-in); S12 is a real great white clip.
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo). Fixes already made: S06 boss smaller so the bulb is inside the frame, S10 X moved onto the rod (was on the shark), S11 straps join the hook to the ghost shark, S15 sketch redrawn (boat, crane, net, arrow, tank), S16 chip moved to "sharks" (47.82 s) because "young" (48.38 s) is only 0.3 s before the end. cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT card word timing needs one look in `npx remotion studio` (DpMegalodonP12 S05 + S09) on the PC.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p13 notes (claude-G, done)
- Files: parts/dp-megalodon-p13.md (17 shots) · studio/src/episodes/dp-megalodon-p13/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S02 S06 S08 S13 S15) and sound cues in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors. p13 common.tsx re-exports ../dp-megalodon-p12/common (same owner) and adds Truck + WeightBlock.
- Numbers on screen: NONE (the script gives none). Weights are only TENS OF TONS / EVEN MORE TONS (chips S04); the stress gauge has no numbers. Hedges kept on screen: S01 card (the hedge is the whole card: NOW I DO NOT HAVE A STUDY ... SO THIS PART IS JUST REASONING.), S09 MAY BE A LOT, S10 NO NUMBER, BUT IT MATTERS, S11 MAY STOP EATING. Nothing is stated as a fact about megalodon: the part is reasoning.
- Bridge-weight visual = S05: a DpBus is fine on the arch bridge, the loaded tank truck rolls in, the deck bows and turns orange past a WEIGHT LIMIT sign. S03 balance scale (shark pan vs water pan) and S04 stacked weight blocks (shark block, then a bigger water block) show "the water weighs more than the shark".
- Mix: ANIM(+LABEL/DATA) ~63% · FOOT ~25% (under 30%: the weight beats must be drawn to be read) · TEXT ~12% (S01 and S07, six shots apart). plan.py warns "slower than the genre" (17 cuts/min) and "holds 4+ s" on S01 (text card), S03, S04, S08 (footage), S12, S16: one continuous move each, EDIT.md.
- Boundary with p12 / p14: p12 ends on ANIM (S16 young great white vs ghost megalodon), p13 opens on a TEXT card, p13 ends on the ocean pen (S17, net draws itself, chip OCEAN PEN), so p14 can open on the open-sea pen without a TEXT card (p14 owner: avoid opening with a TEXT card too if possible).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo). Fixes already made: S04 chip leader now points at the water block. cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT card word timing needs one look in `npx remotion studio` (DpMegalodonP13 S01 + S07) on the PC. S01 is 18 words on two lines at size 92: check it fits and reads.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p14 notes (claude-H, done)
- Files: parts/dp-megalodon-p14.md (17 shots) · studio/src/episodes/dp-megalodon-p14/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S03 S09 S11 S12 S16) and sound cues in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors. p15 common.tsx will re-export ../dp-megalodon-p14/common (same owner).
- Numbers on screen: ABOUT 20,000 KM / ABOUT 9 MONTHS (Nicole, same words as p06) and 100,000 CALORIES A DAY + tag ESTIMATED (S10). Hedge kept: S14 card is the hedge (SCIENTISTS STILL ARGUE ABOUT WHY MEGALODON VANISHED); S13 only says the old ocean was different (MEGALODON'S OCEAN), no claim about what it was like.
- NICOLE CALLBACK: S06 imports `NicoleMap`/`nicolePos` from ../dp-megalodon-p06/common (not copied, not edited): route draws 18.64-21.9 s, chips NICOLE -> ABOUT 20,000 KM -> ABOUT 9 MONTHS (one at a time). S07 starts 9x zoomed on the pen (a ring at the route start) and PULLS OUT until it is a dot beside the whole route, chip PEN on "tiny". S08 = the bus-in-garage set (`DpGarageTopDown`, p = t * 0.0056, bus alive) with a big pen ring drawn around it on "bigger".
- S17 (12.2 s) is the ONE continuous "wall moves farther away" ANIM: glass tank -> net ring grows out of the glass (62.56 s) -> dotted ring of distance (64.11 s) while the camera pulls out 1.75x -> 0.66x; faint ripples leave the glass wall on "every fix moved the wall farther away"; all three walls turn orange on "a wall is still a wall" (66.33 s). Chips GLASS WALLS / NET WALLS / DISTANCE, one at a time.
- Mix: ANIM(+LABEL/DATA) ~60% · FOOT ~23% (5 slots, under 30% because the Nicole + wall beats must be drawn) · TEXT ~9% (S04, S14, nine shots apart) · ICON ~4% (S10). No two TEXT cards back to back. Opens on ANIM (p13 ends on the ocean pen chip) and ends on ANIM. plan.py warns "slower than the genre" and "holds 4+ s" on S06, S07, S11 (footage), S13, S17: one continuous move each (EDIT.md).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo). Fixes made: S01 ring bigger, S07 pen ring bigger (Nicole's dot hid it), S10 number drawn as stroke + fill layers, S17 ocean scaled 1.6x and the camera stops at 0.66x so no empty edges show. cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT card word timing needs one look in `npx remotion studio` (DpMegalodonP14 S04 + S14) on the PC. FOOT shots show a placeholder by design.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p15 notes (claude-H, done)
- Files: parts/dp-megalodon-p15.md (17 shots) · studio/src/episodes/dp-megalodon-p15/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S07 S08 S09) and sound cues in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors. p15 common.tsx re-exports ../dp-megalodon-p14/common (same owner) and adds BigQ, DimLine, Scales, Thermo, PadlockAjar. Nothing imported from another Claude.
- Numbers on screen: ABOUT 7 INCHES (teeth), PROBABLY ABOUT 15 METERS, ABOUT 100,000 CALORIES A DAY (gauge label). Hedges kept on screen: PROBABLY, MAY HAVE NEEDED, AS FAR AS ANYONE CAN TELL (yellow caption), STILL ARGUE, "?" marks in S14. The ending says nothing stronger than the script: S16 is a padlock left slightly open, S17 is the closing card (NOBODY HAS GOOD REASON TO THINK WE COULD).
- VERDICT: three TEXT cards S05 (FIRST, WHAT WE *KNOW), S10 (SECOND, WHAT SCIENTISTS *THINK), S13 (THIRD, WHAT SCIENTISTS STILL *ARGUE ABOUT, grid bg). Between them: S06 megalodon + teeth, S07-S09 FOOT, S11 size ghost bus, S12 gauge, S14 one continuous shot for "exact size / warm / how it swam". Other TEXT cards: S02 (NOT CAN WE. / SHOULD WE.) and S17. No two TEXT cards back to back (S02 | S03 ANIM | S04 ICON | S05 ...). Opens on ANIM (p14 ended on ANIM) and ends on the TEXT card, p16 should not open with a TEXT card if possible.
- Mix (by seconds): ANIM ~46% · DATA ~6% · FOOT ~17% (under 30%: the verdict beats are drawn) · TEXT ~23% and ICON ~8% (above 15%: the part is a three-card verdict plus a quote ending). plan.py warns "slower than the genre" (17 cuts/min) and "holds 4+ s" on S01, S06, S14, S15: one continuous move each (EDIT.md).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo, remotion stubbed). All 17 shots at two frames each, no errors. Fixes made: S11 shark and dimension line moved up (the ghost bus covered the fin), S12 gauge bigger, S14 swim paths use a real clipPath (not CSS clip-path). cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT card word timing needs one look in `npx remotion studio` (DpMegalodonP15 S02 + S05 + S10 + S13 + S17) on the PC. S13 has 6 words on two lines (size scales down to fit), S17 has 11 words on two lines, check both fit and read.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p16 notes (claude-I, done)
- Files: parts/dp-megalodon-p16.md (16 shots) · studio/src/episodes/dp-megalodon-p16/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S02 S06 S09 S13 S14) and sound cues in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors. p17 common.tsx will re-export ../dp-megalodon-p16/common (same owner). Nothing imported from another Claude.
- Numbers on screen: NONE (the script of this part gives none). Nothing on screen claims more than the script (lived in the whole ocean; cannot fit it in a building).
- CALLBACK: S03 is the p01 S16 card (`WHAT *IS?`, size 300, word frames 2 / 11, PUSH_IN 1 -> 1.2). S01 is the p01 S13 hallway (`DpAquariumHallway`, director `look` at x=760, megalodon scale 0.8) so "the start" reads as the same place. S02 is the frozen-fish-crates FOOT idea of p01 S15.
- THE ANSWER: S05 (ICON) = three icons (fish crate, tank glass wall, pump with hum rings) with an orange X drawing over each on its word (food 10.01, walls 11.12, pumps 13.17). S07 = megalodon almost wall to wall in a `DpTankWindow`. S08 = the PULL_OUT you asked for: one continuous geometric zoom 1.0 -> 0.1 from the megalodon (scale 0.9) to a huge dark ocean (`VastSea`, top view, 150 swell arcs over +-15000 units) where it is a speck; chip MEGALODON on "ocean" (20.73 s, the only chip in the part); a tiny aquarium building (`AquaBuilding`) lands on "building" (23.50 s) so the ocean vs building scale reads. S16 reuses VastSea (0.2 -> 0.09, shark drifting away and fading, dip to black over the last 12 frames, then p17 S01 is FOOT).
- US / KEEPING THINGS: S11 = dusk ocean (side view) with a tiny director on a pier appearing on "us" (31.10 s). S12 = director holds the tooth in a spotlight (p02 tooth idea). S13 / S14 = FOOT (fossils in halls / sharks behind glass), S15 = one continuous push-in: great white in a tank window, the small director walks up to the glass (warm light) on "wonderful ... very human".
- Mix (by seconds, ~49 s): ANIM(+LABEL) ~60% · FOOT ~25% (5 slots, a bit under 30%: the answer beats are drawn) · ICON ~12% (S05) · TEXT ~2% (S03 only). No two TEXT cards touch (p15 ended on a TEXT card; p16 opens on ANIM and S03 is two shots later; S16 is pure ANIM and p17 S01 is FOOT). plan.py warns "slower than the genre" (18 cuts/min) and "holds 4+ s" on S05, S08, S15, S16: one continuous move each (EDIT.md).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo, remotion and @remotion/fonts stubbed). All 16 shots at two frames each, no errors. Fixes made: S08 end zoom 0.07 -> 0.1 (speck was invisible), VastSea got a denser patch of swell near the middle and fainter marks when far out (first frame was flat blue, last frame looked like noise), S16 end zoom 0.05 -> 0.09. cairosvg garbles TEXT cards (tspans) and cannot show footage, so S03 word timing needs one look in `npx remotion studio` (DpMegalodonP16 S03) on the PC. FOOT shots show a placeholder by design. Also look once at S08 (zoom speed) and S12 (the tooth is small in the raised hand, same drawing as p02).
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p17 notes (claude-I, done)
- Files: parts/dp-megalodon-p17.md (20 shots) · studio/src/episodes/dp-megalodon-p17/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) · registered in episodes/index.ts · FOOT slots (S01 S04 S10 S14 S18) and sound cues in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors. Script words: 191 = episode.json text. p17 common.tsx re-exports ../dp-megalodon-p16/common (same owner) and adds FingersPov, BedPov, RoadToShore, TankWallTop, SpeechBubble. Only import from another Claude: `NicoleMap` / `nicolePos` from ../dp-megalodon-p06/common (not copied, not edited).
- Numbers on screen: ROUGHLY 20,000 KM and 9 MONTHS only (S08, the script's own words, hedge kept). The tooth shot has no size number (the script gives none here). "Wants to meet the biggest shark ever" is a diver POV wish (S05), nothing claims more than the script.
- NICOLE CALLBACK: S07 (map, chip NICOLE / GREAT WHITE on "Nicole" 22.78), S08 (route out 24.88-28.3 s, dot rests in Australia, return leg 28.6-29.9 s, chips ROUGHLY 20,000 KM then 9 MONTHS, one at a time), S09 (the same map, a grey road comes in from the left and ENDS at the coast with a striped barrier on "road" 31.11, "Nobody built her a road").
- BUS-IN-GARAGE CALLBACK (exactly the "p01 notes" set): S11 `DpGarageTopDown` p = t * 0.0056 (as p01 S10), S12 `DpGarageSide` + `DpBus y=880 scale=1.2` with `busBounce(t + 99, 110)` (period 110 as p01; +99 is only a phase so the hits land on "wall" 37.68 and 39.70; the second hit is about 5 frames early, still inside the hit window), orange wall flashes drawn locally like p11 S13; S13 as p01 S12 (alive + stretch 1 -> 1.6). Then S14 FOOT (deep water, rays) and S15 = the SAME megalodon swimming away from a glass wall (it fades by "wall" 47.41) in one continuous PULL_OUT (1.0 -> 0.1) with a slow turn over p16's `VastSea` until it is a speck: "just water in every direction".
- CLIMAX: S16 TEXT card `SOME ANIMALS DO NOT NEED A BIGGER TANK. / THEY NEED A BIGGER *OCEAN.` (orange OCEAN lands on 53.75 and the card holds about 0.8 s, PUSH_IN 1 -> 1.08). SIGN-OFF: S17 hallway + director walking toward the glass, chip DANGER PROFESSOR on "Danger" 55.49, outro sting cue at 54.57 (Muse makes it, SOUND.md). S18 FOOT hand on aquarium glass. CTA: S19 ICON speech bubble (orange dots light up on "comments") then S20 TEXT card `WHICH PREHISTORIC ANIMAL / SHOULD I HAND TO THE DIRECTOR *NEXT?` (first sentence "Now tell me in the comments." is the ICON so the whole line would not shrink below 45 px; no stick-figure UI), dip to black over the last 12 frames.
- Mix (by seconds, ~66 s): ANIM(+LABEL/DATA) ~57% · FOOT ~21% (5 slots, under 30% because the callbacks have to be drawn) · TEXT ~13% (S16, S20) · ICON ~3% (S19). No two TEXT cards back to back (S17 ANIM, S18 FOOT, S19 ICON sit between S16 and S20). p16 ended on ANIM (dip to black), p17 opens on FOOT. plan.py warns "slower than the genre" (17 cuts/min) and "holds 4+ s" on S03, S06, S08, S15, S16, S20: one continuous move each (EDIT.md).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo, remotion and @remotion/fonts stubbed). All 20 shots at two frames each, no errors. Fixes made: S02 fingers (varied widths and slits, bigger fin), S03 the shape behind the footboard dimmer and smaller, S09 camera kept near the road. cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT word timing needs one look in `npx remotion studio` (DpMegalodonP17 S16 + S20) on the PC. S16 has 13 words on two lines, S20 has 10 words on two lines (size scales down to fit): check both fit and read. Also look once at S06 (the pull-out from the tooth to the tiny director, chip MEGALODON TOOTH), S12 vs p01 S11 (same garage?) and S15 (zoom speed).
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## p04 + p05 notes (claude-C shot lists + code, claude-K finish, done)
- Files: parts/dp-megalodon-p04.md (19 shots) and p05.md (19 shots) · studio/src/episodes/dp-megalodon-p04/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) and p05/ (same, p05 imports p04 common) · both registered in episodes/index.ts · FOOT slots (p04: S02 S03 S09 S10 S12 S15; p05: S02 S03 S08 S10 S11 S16) and sound cue summaries are in muse/megalodon-MUSE.md (in-out times = timeline.json segments). `npx tsc --noEmit` = 0 errors. Script words: p04 189 / p05 188, match episode.json.
- Numbers on screen: p04 ABOUT 1 MONTH / ABOUT 6 MONTHS / ABOUT 2 YEARS (quiz), ROUGHLY HALF A YEAR; p05 MILLIONS OF GALLONS, ABOUT 6 MILLION GALLONS, 15 METERS. Hedges kept: AS FAR AS WE KNOW (p04 S08, S14), ABOUT A SEMI TRAILER, THIS PART IS REASONING, NOT A STUDY (p05 S19). The correct quiz answer is orange only in p04 S08 (S06 shows no answer).
- TEXT cards to check on the PC in `npx remotion studio`: DpMegalodonP04 S06 + S08 (quiz card, rows landing at 21.2 / 22.5 / 24.3 s, orange row at 29.7 s), S13; DpMegalodonP05 S05 and S19. Static check cannot show their word timing.
- FOOT shots show a placeholder by design (DpFootageSlot). p04 has no two TEXT cards back to back (padlock S07 sits between the quiz cards).
- REQUEST: (none)

## p08 + p09 notes (claude-E, done)
- Files: parts/dp-megalodon-p08.md (21 shots) and p09.md (16 shots) · studio/src/episodes/dp-megalodon-p08/ (index, shots, common, episode.json, words.json, timeline.json, footage.json) and p09/ (same; p09 common.tsx re-exports ../dp-megalodon-p08/common, same owner) · both registered in episodes/index.ts · FOOT slots (p08: S02 S07 S14 S15 S18; p09: S07 S10 S13) and sound cue summaries are in muse/megalodon-MUSE.md. `npm ci --ignore-scripts && npx tsc --noEmit` = 0 errors. Script words untouched (196 and 151 words = episode.json text = words_raw.json).
- Numbers on screen: p08 S08 chip ABOUT 100,000 CALORIES A DAY + sub ONE STUDY SUGGESTS (the p07 number, hedged; the bars carry no numbers). p09 S04 chip A FEW BILLIONTHS OF A VOLT + sub PER CENTIMETER, S05 gauge A BILLIONTH / OF A VOLT (needle near zero). Nothing else. Hedges kept on screen: p08 NOT KNOWN EXACTLY (S05), SCIENTISTS CANNOT SAY HOW IT WOULD FEEL (S13), ONE STUDY SUGGESTS (S08); p09 MAYBE PART OF THE REASON (S11, so the great-white link is not stated as a fact), ONLY A GUESS with dashed field arcs (S15), card THAT IS A GUESS, NOT A FACT. (S16). The megalodon never gets solid field lines, only dashed ones.
- Chips: 0-1 per shot, only on names/numbers (DELIVERY TRUCK, PUMPS, LIGHTS, HEATERS, CABLES, ELECTRORECEPTION, the volt measurement, ELECTRICAL SENSING). Chips are placed inside the zoomed frame (checked at the end of each push). Many shots have no label.
- AQUARIUM CUTAWAY (p08 S19-S21, `Cutaway` in p08/common.tsx): side view with pump, lights, heater, cables under the floor and behind the glass; `hl` highlights one item, `power` runs the cable pulses; chip targets are in `CUT`. Other Claudes may reuse it, but do not edit it (write REQUEST: here).
- Mix (seconds): p08 ANIM 57% (S01 S03 S04 S06 S09 S10 S12 S13 S19-S21) · FOOT 24% (S02 S07 S14 S15 S18) · TEXT+ICON 15% (S05 S11 S16 S17) · DATA 4% (S08). p09 ANIM 57% · FOOT 22% (S07 S10 S13) · TEXT+ICON 16% (S03 S11 S16) · DATA 4% (S05). FOOT is a bit under 30% because the cutaway, the concert and the field arcs have to be drawn.
- Pace: plan.py warns "slower than genre" (p08 17 cuts/min, p09 15) and "holds 4+ s": p08 S04 S10 S13 S17 S19; p09 S04 S08 S09 S10 (FOOT) S11 S13 (FOOT). Each is one continuous move (EDIT.md). No two TEXT cards back to back in either part. Boundaries: p07 ends on a TEXT card and p08 opens on ANIM; p08 ends on ANIM and p09 opens on ANIM; p09 ends on a TEXT card and p10 opens on ANIM (p10 S01).
- Storyboard: static fallback (esbuild + react-dom/server + cairosvg, outside the repo, remotion stubbed). All 37 shots at two frames each, no errors. Fixes made: p08 S03 truck moved in from the edge, S04 crates/day tiles no longer overlap, S08 chip moved off the screen edge, S13 hedge caption moved outside the camera (it left the frame on the push); p09 S02 and S04 chips pulled inside the zoomed frame. cairosvg garbles TEXT cards (tspans) and cannot show footage, so TEXT card word timing needs one look in `npx remotion studio` on the PC: DpMegalodonP08 S11 + S16, DpMegalodonP09 S03 (two lines, ELECTRORECEPTION is the widest word) + S16. FOOT shots show a placeholder by design.
- timeline.audio is empty on purpose (same as p01): Muse mixes with inbox/megalodon.mp3.
- REQUEST: (none)

## Next action
**ALL 17 PARTS DONE (manager verified 2026-12-07): script exact match, tsc 0, 83 footage slots in muse/megalodon-MUSE.md.**
1. Owner: `channels/danger-professor/muse/megalodon-MUSE.md` Muse ko do (repo + yeh file). Muse footage lagayega, render, join, sound (ElevenLabs), final MP4.
2. Owner (PC par, Remotion Studio): TEXT cards ki timing ek baar dekhna (p01 title, p04 quiz, p13 S01, p15 verdict, p16 S03, p17 climax + CTA). Sandbox mein render nahi hota.
3. Title confirm: WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN AQUARIUM?

0. **KIT READY (GitHub par pushed, commit 2a51003, tsc 0 errors, manager ne verify kiya).** Import: `studio/src/engine/dp` (DpOcean, DpShark, DpDirector, sets, DpLabelChip, DpTextCard, DpGhostCompare, DpPovFrame, DpEcgLine, DpGauge, DpWireframe, DpIcon, DpGrade, DpFootageSlot). Demo: episode `dpKitDemo`. B-I ab animation code likh sakte hain. claude-J: p01 DONE (details in "p01 notes"). Agla kaam: p02-p17 apne Claudes ke paas; koi aur Claude p01 ko na chhue. Owner: p01 ko Remotion Studio mein ek baar dekho (text cards), phir part ready.
1. Owner: manager se chat mein mile prompts 9 Claudes ko do (A pehle, kit ke liye). Title confirm karo.
2. Manager: har "check karo" par storyboard/mixcheck/numbers (PLAN-megalodon.md) jaanchna, `muse/megalodon-MUSE.md` ke slots update rakhna.
3. Sab 17 parts ready => owner ko batana: Muse ko dene ka waqt.


## dp-humpback parts status
status words: `todo` · `doing` · `done` · `pc`
| part | voice | covers | shotlist | anim code | storyboard ok | footage slots in MUSE | sound cues | who |
|---|---|---|---|---|---|---|---|---|
| dp-humpback-p01 | 84.5 s | hook: Jan 2009 seal rescue, the nudge, 2016 review 115 encounters | done | done | todo | done | done | claude-M |
| dp-humpback-p02 | 61.7 s | humpbacks approach first 57%, wants something? no benefit | done | done | blocked-muse | done | done | claude-M |
| dp-humpback-p03 | 72.8 s | Monterey 2012 calf, 16 humpbacks, orcas hunt silently | done | done | blocked-muse | done | done | claude-N |
| dp-humpback-p04 | 72.5 s | Pitman: sound first, scream analogy, CTA, not reckless, NE Atlantic tags | done | done | blocked-muse | done | done | claude-N |
| dp-humpback-p05 | 69.0 s | herring vs mammal-eating orc calls, snap decision, calves targeted | done | done | blocked-muse | done | done | claude-O |
| dp-humpback-p06 | 79.0 s | adults 15 m 30 t, flippers, rake marks, caveat, mobbing | done | done | blocked-muse | done | done | claude-O |
| dp-humpback-p07 | 59.5 s | subscribe CTA, family story, 89% not humpbacks | done | done | blocked-muse | done | done | claude-P |
| dp-humpback-p08 | 72.4 s | strangers, Nan Hauser 2017, two readings | done | done | blocked-muse | done | done | claude-P |
| dp-humpback-p09 | 53.9 s | back to the nudge, authors, distress idea | done | done | blocked-muse | done | done | claude-Q |
| dp-humpback-p10 | 62.3 s | honest answer in 3 points, seal on chest, outro CTA | done | done | blocked-muse | done | done | claude-Q |

## claude-M — p01 + p02 (dp-humpback) — log
- [x] step 1: THE NUDGE component PUSHED (tsc 0 errors): `studio/src/episodes/dp-humpback-common/nudge.tsx` (outside engine/dp, owner claude-M). Import (claude-Q p09/p10): `import { DpNudge, NUDGE, nudgeState } from '../dp-humpback-common/nudge';`
  - `<DpNudge t={t} start={0} x={940} y={560} scale={0.9} />` plays seal swims in -> whale rolls -> seal on chest -> arch -> rush -> flipper NUDGE -> seal on middle of chest (215 frames @30 fps). `NUDGE.PUSH_FRAME` = 165 (the push itself). `hold` = finished pose (seal resting on the middle of the chest, for p10). `speed` = replay speed. `at` = 7 shot-clock frames [approach, roll, haul, arch, rush, nudge-hit start, settle end] to time-warp the SAME drawing onto the voice (canonical `NUDGE_MARKS` = [0,30,70,100,130,150,215]). Same drawing every time: do NOT redraw it.
- [x] step 2: p01 shot list PUSHED (`parts/dp-humpback-p01.md`, 19 shots S01-S19; S05 = one 23 s nudge shot; S06 = title card).
- [x] step 3: p01 MUSE FOOT slots (7: S02 S07 S09 S13 S15 S17 S18) + sound cues PUSHED (`inbox/humpback-MUSE.md`).
- [x] step 4: p01 `studio/src/episodes/dp-humpback-p01/common.tsx` PUSHED (tsc 0): ev, Cam, Dark, Vig, ChipSeq, OrcaRing, ObserverTimeline, NamePlates, NineHumpbacks, ReviewPapers. DpNudge got `whaleOpacity` prop (same drawing).
- [x] step 5: p01 `shots.tsx` S01-S19 ALL written (tsc 0; S05 = DpNudge on voice marks). Episode not registered in episodes/index.ts yet (step 6).
- [x] step 6: p01 `episode.json` (19 shots + edit cues, title proposal, tail 0.3), `words.json`, `timeline.json` (plan.py: 19 segments, 13 cuts/min = deliberate, S05 is one 23 s nudge move), `index.tsx`, registered `dpHumpbackP01` in episodes/index.ts (tsc 0). Cut times drift ~0.06 s early vs the shot list (plan LEAD 2 frames).
- [~] step 7: p01 mixcheck NOT RUNNABLE: `scripts/mixcheck.py` needs sfx + music stems next to voice, and this repo has none (sound = Muse, `timeline.audio` empty, voice is `voice_raw.mp3`), so it crashes on empty stems (min() of empty). I did NOT change the script. So "flags 0" is unverified, not confirmed: manager/Muse should mix-check after Muse's sound exists. Instead I checked: script of p01 matches `inbox/humpback.txt` (218 words, prefix exact); screen numbers only 2009 / 2016 / 115 / 54 / 1951 / 2012 / TEN / FOUR / 1 IN 9 (all from PLAN); hedges kept (AT LEAST, ROUGHLY, APPARENTLY). Storyboard stills not done (Remotion stills cannot run in the sandbox; owner checks p01 in `npx remotion studio` -> DpHumpbackP01: S05 nudge timing, S06 title card, S10 card).
- p01 = ready except Muse sound + owner's visual check. Title card text is the PROPOSAL (owner confirm pending).
- [x] p02 step 2: shot list PUSHED (`parts/dp-humpback-p02.md`, 19 shots; DATA runs high on purpose: 57% + 87% bars).
- [x] p02 step 3: MUSE FOOT slots (6: S05 S06 S08 S13 S15 S18) + sound cues PUSHED.
- Next action (claude-M): p02 step 4 (`studio/src/episodes/dp-humpback-p02/common.tsx` + helpers), then shots.
- [x] p02 step 4: `studio/src/episodes/dp-humpback-p02/common.tsx` PUSHED (tsc 0): re-exports p01 ev/Cam/Dark/Vig/ChipSeq/ReviewPapers + ApproachBar (57%), OrcaPod, ThoughtBubble, KrillSealPanels.
- Mixcheck SKIP (stems nahi, Muse banata hai): mixcheck column = `blocked-muse`.
- Next action (claude-M): p02 `shots.tsx` S01-S19 (3-4 shots per push), then episode.json/words.json/timeline.json/index.tsx + register in episodes/index.ts.
- [x] p02 shots S01-S04 PUSHED (tsc 0). Next action: shots S05-S08 in `dp-humpback-p02/shots.tsx` (append; FOOT S05 S06 S08 + DATA gauge S07 87%).
- [x] p02 shots S05-S08 PUSHED (tsc 0). Next action: shots S09-S12 (S09 TEXT card, S10 humpback eye + ThoughtBubble question, S11 TEXT, S12 ThoughtBubble empty).
- [x] p02 shots S09-S12 PUSHED (tsc 0). Next action: shots S13-S16 (S13 FOOT krill, S14 KrillSealPanels, S15 FOOT, S16 TEXT NO APPARENT BENEFIT).
- [x] p02 shots S13-S16 PUSHED (tsc 0). Next action: shots S17-S19 (S17 humpback swimming hard + bubble trail, S18 FOOT PUSH_FAST, S19 humpback + orca jaws, PUSH_FAST on "jaws"), then episode.json/words.json/timeline.json/index.tsx + register.
- [x] p02 shots S17-S19 PUSHED (tsc 0) => shots.tsx S01-S19 ALL written. Next action: episode.json (19 shots + edit cues), words.json, timeline.json (plan.py), index.tsx, register `dpHumpbackP02` in episodes/index.ts.
- [x] p02 step 6: `episode.json` (19 shots + edit cues), `words.json`, `timeline.json` (plan.py: 19 segments, 61.4 s, cuts land ~0.06 s before the shot-list times as in p01; S03/S07/S12/S19 hold 4-6 s on purpose: bar/gauge/bubble/PUSH_FAST move inside), `index.tsx`, registered `dpHumpbackP02` in episodes/index.ts (tsc 0).
- p02 mixcheck SKIPPED as ordered (no stems, Muse makes them): the "storyboard ok" cell says `blocked-muse`. Stills not run in the sandbox; owner checks `npx remotion studio` -> DpHumpbackP02 (S03 bar, S07 gauge, S10/S12 bubbles, S14 panels, S19 jaws).
- p02 = code DONE. Screen numbers only 57% / 87% / 30-TONNE (all in PLAN); hedges kept (MOST OF THE TIME, MORE THAN, NO APPARENT BENEFIT, WHAT A HUMPBACK THINKS). Not rendered, no voice.py --force.
- Next action (claude-M): none for p02 (waiting for Muse sound + owner's visual check). REQUESTS: none.

## claude-N — p03 + p04 (dp-humpback) — log
- [x] p03 step 1: shot list PUSHED (`parts/dp-humpback-p03.md`, 25 shots S01-S25; calf = DpGrayWhale, sea = DpMonterey + montereyRing 16; DATA = 48 of 115 + sound 4x).
- [x] p03 step 2: MUSE FOOT slots (7: S02 S05 S09 S13 S17 S21 S24) + sound cues PUSHED (`inbox/humpback-MUSE.md`).
- Mixcheck SKIP (stems nahi, Muse banata hai): storyboard column = `blocked-muse`.
- Next action (claude-N): p03 step 3 `studio/src/episodes/dp-humpback-p03/common.tsx` (+ helpers), then shots S01-S04, S05-S08 ... S25 (3-4 shots per push), then episode.json/words.json/timeline.json/index.tsx + register `dpHumpbackP03` in episodes/index.ts. Then p04 (shot list not started).
- [x] p03 step 3: `studio/src/episodes/dp-humpback-p03/common.tsx` PUSHED (tsc 0): re-exports p01 ev/Cam/Dark/Vig/ChipSeq + HumpbackRing (16, arrive prop), HourClock, EncounterDots (115 / 48), SwitchIcon, DottedSpan, Dolphin, SoundRace (AIR/WATER), KmScale. Next action: `dp-humpback-p03/shots.tsx` S01-S04 (S01 TEXT, S02 FOOT, S03 ANIM calf + orcas, S04 calf still).
- [x] p03 shots S01-S04 PUSHED (tsc 0). Next action: shots S05-S08 in `dp-humpback-p03/shots.tsx` (append; S05 FOOT two humpbacks, S06 ANIM 14 arrive via HumpbackRing arrive, S07 ANIM ring of 16 + HourClock, S08 ANIM humpbacks crowd between orcas and the calf).
- [x] p03 shots S05-S08 PUSHED (tsc 0). Next action: shots S09-S12 (S09 FOOT 16 humpbacks, S10 ANIM calf beside humpback, S11 TEXT AN AFTERNOON WITH NOTHING TO GAIN, S12 DATA EncounterDots 48 of 115).
- [x] p03 shots S09-S12 PUSHED (tsc 0). Next action: shots S13-S16 (S13 FOOT Monterey coast, S14 ICON SwitchIcon, S15 ANIM far orcas/humpback DottedSpan, S16 ANIM orcas stalk a seal).
- [x] p03 shots S13-S16 PUSHED (tsc 0). Next action: shots S17-S20 (S17 FOOT orca pod, S18 ANIM seal + dolphin + rings, S19 ANIM orcas hunt in near silence, S20 ANIM orcas get noisy, PUSH_FAST on "attack"), then S21-S25, then episode.json/words.json/timeline.json/index.tsx + register `dpHumpbackP03` in episodes/index.ts. Then p04 (shot list not started).
- [x] p03 shots S17-S20 PUSHED (tsc 0). Next action: shots S21-S25 (S21 FOOT orcas surfacing fast chase, S22 DATA SoundRace AIR/WATER roughly 4X, S23 ANIM wide sea + KmScale, S24 FOOT humpback in dark water, S25 ANIM humpback head close + ring ping), then episode.json/words.json/timeline.json/index.tsx + register `dpHumpbackP03` in episodes/index.ts. Then p04 (shot list not started).
- [x] p03 shots S21-S25 PUSHED (tsc 0) — shots S01-S25 COMPLETE. Next action: p03 step 5 — episode.json, words.json, timeline.json, index.tsx, register `dpHumpbackP03` in episodes/index.ts (follow p01/p02 structure exactly, script words exact). Mixcheck SKIP (stems nahi hain, Muse banata hai), storyboard `blocked-muse`. Then p04 (shot list not started).
- [x] p03 step 5 PUSHED (tsc 0) — p03 COMPLETE: words.json = words_raw.json (179 words, script match verified), episode.json shots/edit/fx added (25/25, only S04 needs `and#2`), timeline.json via plan.py (25 segments, 2176 frames / 72.5 s, keys = len//2 per p02), index.tsx + registered `dpHumpbackP03` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`. Next action: p04 step 1 — shot list (Pitman: sound first, scream analogy, CTA, not reckless, NE Atlantic tags), then MUSE FOOT slots + sound cues, common.tsx, shots, episode files. p04 shot list not started.
- [x] p04 step 1 shot list PUSHED: `parts/dp-humpback-p04.md`, 22 shots S01-S22, 0.20-72.55, all lines verified against words_raw.json by plan.py's frame rule. Fixes by Muse on save: S02/S06/S07/S16/S18/S19/S20/S21/S22 lines trimmed to their exact word ranges (S18 ends "and", S19 starts "swam", S21 ends "which the researchers", S22 starts "suggested"). Next action: p04 step 2 — MUSE FOOT slots + sound cues in `inbox/humpback-MUSE.md`, then common.tsx, shots, episode files.
- [x] p04 step 2 MUSE FOOT slots + sound cues PUSHED: 6 FOOT rows (S01 S06 S14 S16 S18 S19) + p04 sound-cues section in `inbox/humpback-MUSE.md` (diff = 14 insertions, 0 deletions — p01-p03 untouched). Next action: p04 step 3 — common.tsx (helpers per shot list, follow p03 common.tsx), then shots 3-4 at a time, then episode files.
- [x] p04 step 3 common.tsx PUSHED (tsc 0): `studio/src/episodes/dp-humpback-p04/common.tsx` — re-exports ev/Cam/Dark/Vig/ChipSeq, SLUG dp-humpback-p04, helpers CallTimeline (S03), Sunfish (S07, simple flat shape, no kit sunfish), QuestionMark (S10), CommentBubbles (S12), CrackCard (S13), MotherTrack (S20/S21, DpHumpback + DpGrayWhale calf), DegLabel (S21, big 90°), popIn. Props verified (swim on DpGrayWhale/DpHumpback, DP.cyan/orange/chip). Next action: p04 step 4 — shots S01-S04, then 3-4 at a time, push each batch, tsc 0.
- [x] p04 shots S01-S04 PUSHED (tsc 0) — S01 FOOT research vessel, S02 ANIM hydrophone + DpSoundWave call rings, S03 DATA CallTimeline, S04 ANIM 2 humpbacks + orca silhouette + sound ping on "sound". Next action: shots S05-S08, then S09-S12, S13-S16, S17-S20, S21-S22, then episode files.
- [x] p04 shots S05-S08 PUSHED (tsc 0) — S05 TEXT DpTextCard "READ THAT AGAIN / IT CHANGES THE *WHOLE STORY" (card drops "because", same as p03 S01 dropping "And"), S06 FOOT charging humpback PUSH_FAST, S07 ANIM seal + Sunfish + gray-whale calf popping in per chip, S08 TEXT "IT'S LIKE HEARING / A *SCREAM DOWN YOUR STREET". Diff = 76 insertions, import lines only changed. Next action: shots S09-S12, then S13-S16, S17-S20, S21-S22, then episode files.
- [x] p04 shots S09-S12 PUSHED (tsc 0) — S09 ANIM fast humpback toward distant call ring, S10 ICON QuestionMark + ghost humpback, S11 TEXT CTA card "IF A WHALE SAVES A SEAL BY ACCIDENT, / DOES THAT STILL COUNT AS A *RESCUE?" (question only, no rescue claim), S12 ANIM CommentBubbles + humpback below. Diff = 80 insertions, import line only changed. Next action: shots S13-S16, then S17-S20, S21-S22, then episode files.
- [x] p04 shots S13-S16 PUSHED (tsc 0) — S13 ANIM CrackCard crackAt 42.70 + fading call ring + 2 holding humpbacks, S14 FOOT sprinting humpbacks, S15 ANIM 2 holding humpbacks as call rings pass (no sprinting), S16 FOOT tagging boat. Diff = 82 insertions, import line only changed. Next action: shots S17-S20, then S21-S22, then episode files.
- [x] p04 shots S17-S20 PUSHED (tsc 0) — S17 ANIM speaker + tagged humpback (orange tag line on back, no orca visible, only the recording), S18 FOOT stops feeding/dives, S19 FOOT swims rapidly away PUSH_FAST, S20 ANIM MotherTrack same points as brief. Diff = 82 insertions, import line only changed. Next action: shots S21-S22, then episode files.
- [x] p04 shots S21-S22 PUSHED (tsc 0) — S21 ANIM MotherTrack + DegLabel 90° pop-in at 65.97, S22 ANIM MotherTrack fades after 70.36 + faint silent ring, Cam pulls out 1.08→1. FIX on save: S22 chip "RESEARCHERS *SUGGESTED*" → "RESEARCHERS SUGGESTED" (ChipSeq/DpLabelChip prints text verbatim; only dpWords strips *, chip already accent:true). Diff = 42 insertions, import line only changed. Shots S01-S22 COMPLETE. Next action: step 5 episode files.
- [x] p04 step 5 PUSHED (tsc 0) — p04 COMPLETE: words.json = words_raw.json (202 words, script match verified), episode.json shots/edit/fx added (22/22, all bare words except S21 `with#2` — first "with" after S20's cut is S20's own 2nd word, so plan.py needed #2; same pattern as p03 S04 `and#2`), timeline.json via plan.py (22 segments, 2167 frames / 72.2 s, all 22 lines match shot list), index.tsx + registered `dpHumpbackP04` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`. claude-N p03 + p04 DONE.

## claude-O — p05 + p06 (dp-humpback) — log
- [x] p05 step 1 shot list PUSHED: `parts/dp-humpback-p05.md`, 21 shots S01-S21, 0.22-69.00, all lines verified against words_raw.json by plan.py's frame rule. Fixes by Muse on save: S20 line ends "and more" (words 181-187), S21 starts "easily" (word 188, 66.75) — Claude had put "and more" in S21's line; S21 chip "MORE EASILY WORN DOWN" → "EASILY WORN DOWN". Next action: p05 step 2 — MUSE FOOT slots + sound cues in `inbox/humpback-MUSE.md`, then common.tsx, shots, episode files. Then p06 (shot list not started).
- [x] p05 step 2 MUSE FOOT slots + sound cues PUSHED: 7 FOOT rows (S03 S06 S12 S13 S15 S16 S20) + p05 sound-cues section in `inbox/humpback-MUSE.md` (diff = 14 insertions, 0 deletions — p01-p04 untouched). Next action: p05 step 3 — common.tsx (helpers per shot list, follow p03/p04 common.tsx), then shots 3-4 at a time, then episode files. Then p06 (shot list not started).
- [x] p05 step 3 common.tsx PUSHED (tsc 0): `studio/src/episodes/dp-humpback-p05/common.tsx` — re-exports ev/Cam/Dark/Vig/ChipSeq, SLUG dp-humpback-p05, helpers Speaker (S02/S05), TrialDots (S04/S18, generic lit-of-total, big "lit OF total"), OrcaTypes (S08, HERRING-EATING cyan / MAMMAL-EATING orange + listening humpback), ScaleIcon (S10/S14, tipping balance scale), OrcaCircle (S21, 3 circling orcas). Props verified (DpOrca/DpHumpback/DpSoundWave props already confirmed in p03/p04). Next action: p05 step 4 — shots S01-S04, then 3-4 at a time, push each batch, tsc 0. Then p06 (shot list not started).
- [x] p05 shots S01-S04 PUSHED (tsc 0) — S01 TEXT "A LATER STUDY / WENT *FURTHER", S02 ANIM Speaker + 2 approaching humpbacks, S03 FOOT orcas chasing herring school, S04 DATA TrialDots 5 OF 6. S01 ev usage follows p04 S01 (ev(sec, s0) even for S01). Next action: shots S05-S08, then S09-S12, S13-S16, S17-S21, then episode files. Then p06 (shot list not started).
- [x] p05 shots S05-S08 PUSHED (tsc 0) — S05 ANIM Speaker + 2 hesitating humpbacks, S06 FOOT humpback fleeing PUSH_FAST, S07 ANIM Speaker + approach/retreat pair, S08 ANIM OrcaTypes + chips RESEARCHERS SUGGESTED / MAY TELL ORCA TYPES APART / BY SOUND ALONE. Diff = 85 insertions, only the import line changed (OrcaTypes added). Next action: shots S09-S12, then S13-S16, S17-S21, then episode files. Then p06 (shot list not started).
- [x] p05 shots S09-S12 PUSHED (tsc 0) — S09 TEXT "SO THIS IS / NO *BLIND REFLEX", S10 ANIM pausing humpback + silent ring + ScaleIcon, S11 TEXT "ONE THAT CAN TIP / TOWARD *FIGHT* OR *FLIGHT*", S12 FOOT humpback at surface. FIX on save: S10 uses DpSoundWave but it was NOT in the engine/dp imports (report claimed it was) — added it; ScaleIcon added to the ./common imports. Diff = 74 insertions, only the 2 import lines changed. Next action: shots S13-S16, then S17-S21, then episode files. Then p06 (shot list not started).
- [x] p05 shots S13-S16 PUSHED (tsc 0) — S13 FOOT fluke/body as orca closes in, S14 ICON big ScaleIcon WHAT TIPS THE SCALE?, S15 FOOT orca pod watching, S16 FOOT mother+calf at surface. Diff = 72 insertions, 0 deletions. Next action: shots S17-S21, then episode files. Then p06 (shot list not started).
- [x] p05 shots S17-S21 PUSHED (tsc 0) — S17 ANIM orcas approach humpback + gray-whale calf, S18 ANIM TrialDots 16 OF 17, S19 ANIM orcas turn to calf, adult between, S20 FOOT small calf beside adult, S21 ANIM OrcaCircle + tiring calf, tail into p06. Calf = DpGrayWhale throughout. Diff = 112 insertions, only the 2 import lines changed (DpGrayWhale/DpOrca + OrcaCircle added). Shots S01-S21 COMPLETE. Next action: p05 step 5 — episode.json, words.json, timeline.json, index.tsx, register `dpHumpbackP05` in episodes/index.ts. Mixcheck SKIP (stems nahi hain, Muse banata hai), storyboard `blocked-muse`. Then p06 (shot list not started).
- [x] p05 step 5 PUSHED (tsc 0) — p05 COMPLETE: words.json = words_raw.json (194 words, script match verified), episode.json shots/edit/fx added (21/21, all bare words except S16 `Orcas#2` — first "orcas" after S15's cut is word 134 inside S15's own line, so plan.py needed #2 to reach word 138; same pattern as p04 S21 `with#2`), timeline.json via plan.py (21 segments, 2063 frames / 68.8 s, all 21 lines match shot list), index.tsx + registered `dpHumpbackP05` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`. Next action: p06 step 1 — shot list (adults 15 m 30 t, flippers, rake marks, caveat, mobbing), then MUSE FOOT slots + sound cues, common.tsx, shots, episode files.
- [x] p06 step 1 shot list PUSHED: `parts/dp-humpback-p06.md`, 22 shots S01-S22, 0.23-79.00, all lines verified against words_raw.json by plan.py's frame rule. Fixes by Muse on save: S10 line ends "rake" (word 102), S11 starts "marks," (word 103); S14 line ends "lunge," (word 137), S15 starts "slap the water," (word 138) and takes the SLAP THE WATER chip (54.77); S16 end 60.35 → 61.19 and S17 start 60.35 → 61.19 ("where" is 61.19, not 60.35); S21/S22 chips "*MAY*" → "MAY" (ChipSeq prints * verbatim). Next action: p06 step 2 — MUSE FOOT slots + sound cues in `inbox/humpback-MUSE.md`, then common.tsx, shots, episode files.
- [x] p06 step 2 MUSE FOOT slots + sound cues PUSHED: 5 FOOT rows (S02 S05 S07 S11 S20) + p06 sound-cues section in `inbox/humpback-MUSE.md` (diff = 13 insertions, 0 deletions — p01-p05 untouched). FIX on save: S17 sound cue 60.35 → 61.19 (S17 starts 61.19 after the shot-list fix; 60.35 is inside S16). Next action: p06 step 3 — common.tsx (helpers per shot list, follow p05 common.tsx), then shots 3-4 at a time, then episode files.
- [x] p06 step 3 common.tsx PUSHED (tsc 0): `episodes/dp-humpback-p06/common.tsx` — re-exports ev/Cam/Dark/Vig/ChipSeq, SLUG='dp-humpback-p06', helpers GhostCompare (S03), FlipperLabel (S06, also S04/S08), RakeBar (S10 DATA), WarningMark (S12), MobBirds (S19), RakeMarks (S09), MobCrowd (S14/S15/S17), popIn. No fix on save. Next action: p06 step 4 — shots S01-S04 first batch.
- [x] p06 shots S01-S04 PUSHED (tsc 0) — S01 TEXT card, S02 FOOT + big AROUND 15 M / 30+ T, S03 ANIM GhostCompare, S04 ANIM turning humpback + FlipperLabel label="" (no big number — 5 M belongs to S06). NOTE: my first S01-S04 brief wrongly described the shots pattern (React.FC<{t:number}>, <Dark/>/<Vig/>, slot/slug/shot); Claude 2 caught it and Muse corrected from the pushed p05 file (ShotProps {t,len}, Cam + DpGrade, DpFootageSlot slug/id/want/search/t/len). Lesson recorded in AGENTS.md. Next action: p06 shots S05-S08.
- [x] p06 shots S05-S08 PUSHED (tsc 0) — S05 FOOT flippers underwater, S06 ANIM FlipperLabel big 5 M (pops in at 21.25), S07 FOOT knobbly edge + barnacles, S08 ANIM flipper/fluke strikes + orca keeping distance. Diff = 82 insertions, only the import line changed (DpOrca added). Next action: p06 shots S09-S12.
- [x] p06 shots S09-S12 PUSHED (tsc 0) — S09 ANIM flank + RakeMarks, S10 DATA RakeBar 1/5–2/5, S11 FOOT rake marks close up, S12 ICON WarningMark centre frame. Diff = 78 insertions, only the 2 import lines changed (DpOcean + RakeBar/RakeMarks/WarningMark added). Next action: p06 shots S13-S16.
- [x] p06 shots S13-S16 PUSHED (tsc 0) — S13 TEXT card NO CONFIRMED BLOW (16-word dpWords ats), S14 ANIM MobCrowd (CROWD IN / LUNGE only — SLAP THE WATER at 54.77 belongs to S15), S15 ANIM MobCrowd + DpGrayWhale calf, S16 ANIM MobCrowd + big 56 INTERACTIONS. Diff = 84 insertions, only the 2 import lines changed (DpGrayWhale + MobCrowd added). Next action: p06 shots S17-S22 (final batch), then episode files.
- [x] p06 shots S17-S22 PUSHED (tsc 0) — S17 ANIM MobCrowd, S18 TEXT card MOBBING (7-word dpWords ats), S19 ANIM MobBirds, S20 FOOT pilot whales, S21 ANIM MobCrowd MAY NOT BE WINNING FIGHTS (MAY plain, accent:true), S22 ANIM orca drifts away (MobCrowd NOT used — its orca is central), tail into p07. Diff = 113 insertions, only the import line changed (MobBirds added). Shots S01-S22 COMPLETE. Next action: p06 step 5 — episode.json, words.json, timeline.json, index.tsx, register `dpHumpbackP06` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`.
- [x] p06 step 5 PUSHED (tsc 0) — p06 COMPLETE: words.json = words_raw.json (208 words, script match verified), episode.json shots/edit/fx added (22/22, two edit-at fixes — S11 `marks` (not "the": after the shot-list fix S11 starts at word 103 "marks,"), S13 `The#2` (first "the" after S12's cut is word 112 inside S12's own line, so plan.py needed #2 to reach word 114; same pattern as p04 S21 `with#2` and p05 S16 `Orcas#2`), timeline.json via plan.py (22 segments, 2363 frames / 78.8 s, all 22 lines match shot list), index.tsx + registered `dpHumpbackP06` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`. claude-O assignment COMPLETE (p05 + p06). Next action: p07/p08 (claude-P).

## claude-P log (p07, p08)
- [x] p07 shot list PUSHED — 17 shots S01-S17 (0.24-59.50), mix ~48% ANIM / ~31% FOOT / ~14% TEXT+ICON / ~7% DATA, numbers 89% VICTIMS NOT HUMPBACKS only, hedges OFTEN/COULD/PERHAPS/NO APPARENT BENEFIT on screen. All 17 lines verified vs words_raw.json, chip times are word starts inside their own ranges, no * chips. Next action: p07 step 2 — MUSE FOOT slots + sound cues.
- [x] p07 MUSE FOOT + sound PUSHED — 5 FOOT rows (S04 mother+calf, S07 group, S09 Monterey, S12 humpbacks+orcas, S16 interfering, all different clips) + p07 sound-cues section appended. Diff = 12 insertions, 0 deletions. Next action: p07 step 3 — common.tsx/helpers.
- [x] p07 common.tsx PUSHED (tsc 0) — SubscribeIcon, MobQuestion, FamilyLine, FamilyMap, HelpLine, ScarFlank, CrackedLine, VictimBar (89% DATA), VictimRow, HoldVictim, popIn. Next action: p07 step 4 — shots.tsx S01-S04 first.
- [x] p07 shots S01-S04 PUSHED (tsc 0) — S01 TEXT card STRANGER THAN THE QUESTION, S02 ICON SubscribeIcon, S03 ANIM MobQuestion, S04 FOOT mother+calf. Next action: p07 shots S05-S08.
- [x] p07 shots S05-S08 PUSHED (tsc 0) — S05 ANIM FamilyLine, S06 ANIM FamilyMap (TEND TO kept), S07 FOOT group (OFTEN kept), S08 ANIM HelpLine (COULD kept). Diff = 77 insertions, only the import line changed (FamilyLine/FamilyMap/HelpLine added). Next action: p07 shots S09-S13.
- [x] p07 shots S09-S13 PUSHED (tsc 0) — S09 FOOT Monterey, S10 ANIM ScarFlank (PERHAPS kept), S11 ANIM CrackedLine (no number yet), S12 FOOT humpbacks+orcas, S13 DATA VictimBar 89% VICTIMS NOT HUMPBACKS. Diff = 96 insertions, only the 2 import lines changed (DpOcean + ScarFlank/CrackedLine/VictimBar added). Next action: p07 shots S14-S17 (final batch), then episode files.
- [x] p07 shots S14-S17 PUSHED (tsc 0) — S14 ANIM VictimRow from=0, S15 ANIM VictimRow from=2, S16 FOOT interfering (NO APPARENT BENEFIT kept), S17 ANIM HoldVictim, tail into p08. Diff = 77 insertions, only the import line changed (HoldVictim/VictimRow added). Shots S01-S17 COMPLETE. Next action: p07 step 5 — episode.json, words.json, timeline.json, index.tsx, register `dpHumpbackP07` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`.
- [x] p07 step 5 PUSHED (tsc 0) — p07 COMPLETE: words.json = words_raw.json (164 words, script match verified), episode.json shots/edit/fx added (17/17, no #N fixes needed), timeline.json via plan.py (17 segments, 1776 frames / 59.2 s, all 17 lines match shot list), index.tsx + registered `dpHumpbackP07` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`. Next action: p08 (claude-P) — shot list first.
- [x] p08 shot list PUSHED — 19 shots S01-S19 (0.28-72.40), mix ~49% ANIM / ~30% FOOT / ~17% TEXT+ICON / ~4% DATA, numbers SEPT 2017 / RAROTONGA / ROUGHLY TEN MINUTES / TIGER SHARK ABOUT FOUR AND A HALF METRES / 30 T only, hedges ROUGHLY/ABOUT/SHE BELIEVES/NO OBVIOUS SIGN/COULD SIMPLY/MORE THAN ONE POSSIBLE READING on screen. All 19 lines verified vs words_raw.json, chip times are word starts inside their own ranges, no * chips. Next action: p08 step 2 — MUSE FOOT slots + sound cues.
- [x] p08 MUSE FOOT + sound PUSHED — 5 FOOT rows (S04 diver+whale, S05 whale+diver island coast, S11 footage replaying, S12 researchers boat, S19 big humpback close, all different clips) + p08 sound-cues section appended. Diff = 12 insertions, 0 deletions. Next action: p08 step 3 — common.tsx/helpers.
- [x] p08 common.tsx PUSHED (tsc 0) — GuardStranger, GuardQuestion, RarotongaScene, TimerBar (ROUGHLY 10 MIN), TigerShark (ABOUT 4.5 M), ShieldScene, SlapWhale, ReplayQuestion, AccountCard, SharkPassing, GuardianWish, DistanceIcon, popIn. Next action: p08 step 4 — shots.tsx S01-S04 first.
- [x] p08 shots S01-S04 PUSHED (tsc 0) — S01 TEXT, S02 ANIM GuardStranger, S03 ANIM GuardQuestion, S04 FOOT diver+whale. Fix on save: `<DpMonterey t={t} dim={0.25} />` (t prop required). Next action: shots S05-S08.
- [x] p08 shots S05-S08 PUSHED (tsc 0) — S05 FOOT whale+diver, S06 ANIM RarotongaScene, S07 DATA TimerBar (ROUGHLY kept), S08 ANIM TigerShark (ABOUT kept). Next action: shots S09-S12.
- [x] p08 shots S09-S12 PUSHED (tsc 0) — S09 ANIM ShieldScene (SHE BELIEVES kept), S10 ANIM SlapWhale, S11 FOOT footage replaying, S12 FOOT researchers boat. Next action: shots S13-S16.
- [x] p08 shots S13-S16 PUSHED (tsc 0) — S13 ANIM ReplayQuestion (NO OBVIOUS SIGN kept), S14 ANIM AccountCard, S15 ANIM SharkPassing (COULD SIMPLY kept), S16 TEXT two-readings card. Next action: shots S17-S19.
- [x] p08 shots S17-S19 PUSHED (tsc 0) — S17 ANIM GuardianWish, S18 ICON DistanceIcon, S19 FOOT big humpback, tail into p09. Shots S01-S19 COMPLETE. Next action: p08 step 5 — episode.json, words.json, timeline.json, index.tsx, register `dpHumpbackP08` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`.
- [x] p08 step 5 PUSHED (tsc 0) — p08 COMPLETE: words.json = words_raw.json (200 words, script match verified), episode.json shots/edit/fx added (19/19; edit-at fixes S04 The#2, S09 She#2, S11 The#3), timeline.json via plan.py (19 segments, 2163 frames / 72.1 s, all 19 lines match shot list), index.tsx + registered `dpHumpbackP08` in episodes/index.ts. Mixcheck SKIP, storyboard `blocked-muse`. claude-P assignment (p07 + p08) COMPLETE. Next: p09-p10 (claude-Q).

### claude-Q log (p09, p10)
- [x] p09 shot list PUSHED — 14 shots S01-S14 (0.28-53.90), mix ~48% ANIM / ~29% FOOT / ~16% TEXT+ICON / ~7% DATA, only number 2016 REVIEW, hedges MUCH WEAKER/DID NOT CLAIM TO KNOW/CAUTIOUS CONCLUSION/EVEN IF UNINTENTIONAL/COULD NOT BE RULED OUT/SOME RESEARCHERS ARGUE/COULD BE RESPONDING on screen. DpNudge replay S06-S07 (shared drawing, at marks on spoken words). All 14 lines verified vs words_raw.json, chip times are word starts inside their own ranges, no * chips. Fix on save: S13/S14 boundary (S14 starts at "could" 49.65). Next action: p09 step 2 — MUSE FOOT slots + sound cues.
- [x] p09 MUSE FOOT + sound PUSHED — 4 FOOT rows (S04 humpback beside seal, S05 Antarctic ice orcas, S09 researchers boat, S12 researchers at sea, different clip from S09) + p09 sound-cues section appended. Diff = 11 insertions, 0 deletions. Next action: p09 step 3 — common.tsx/helpers.
- [x] p09 common.tsx PUSHED (tsc 0) — SoundArrival, ArrivalFade, CautiousBalance, SocialGroup, DistressTurn, popIn. DpNudge replay not wrapped. Next action: p09 step 4 — shots.tsx S01-S04 first.
- [x] p09 shots S01-S04 PUSHED (tsc 0) — S01 TEXT back to the nudge, S02 ANIM SoundArrival, S03 ANIM ArrivalFade (MUCH WEAKER kept), S04 FOOT humpback beside seal. Next action: shots S05-S08 (DpNudge replay S06-S07).
- [x] p09 shots S05-S08 PUSHED (tsc 0) — S05 FOOT Antarctic ice, S06-S07 ANIM DpNudge replay (shared drawing, same absolute at marks in both shots, S07 picks up mid-scene), S08 TEXT reflex card. Next action: shots S09-S11.
- [x] p09 shots S09-S11 PUSHED (tsc 0) — S09 FOOT researchers boat (DID NOT CLAIM TO KNOW kept), S10 DATA CautiousBalance, S11 TEXT could-not-be-ruled-out card. Next action: shots S12-S14.
- [x] p09 shots S12-S14 PUSHED (tsc 0) — S12 FOOT researchers at sea, S13 ANIM SocialGroup, S14 ANIM DistressTurn (COULD BE RESPONDING kept, tail into p10).
- [x] p09 COMPLETE and PUSHED — 14 shots, 1603 frames / 53.4 s, 147 words, registered dpHumpbackP09, tsc 0. Step 5 done locally (words.json verbatim, plan.py, all 14 segment lines match the shot list). Edit-at fixes: S02 'The#2', S06 'It#2'. Mixcheck SKIPPED (no stems, Muse banata hai), storyboard 'blocked-muse'. Remaining for Muse/owner: footage filling, sound stems/mixcheck, Remotion visual check, final render on owner's PC. Next action: p10 step 1 — shot list.
- [x] p10 step 1 shot list PUSHED — 16 shots S01-S16, 0.49-62.30, mix ~47% ANIM / ~29% FOOT / ~19% TEXT+ICON / ~5% DATA; three points First/Second/Third, DpNudge hold S08+S12, outro CTA S14-S16; only number 2009; hedges kept. Next action: p10 step 2 — MUSE FOOT slots + sound cues.
- [x] p10 step 2 MUSE FOOT slots + sound cues PUSHED — 5 FOOT rows (S02, S06, S09, S11, S13) + p10 sound-cues section. Next action: p10 step 3 — common.tsx helpers.
- [x] p10 common.tsx PUSHED (tsc 0) — ThreePointFrame, AttackSoundTurn, Mobbing, AlarmElsewhere, NextVideoCard, CommentBubbles, popIn. DpNudge hold not wrapped. Next action: p10 step 4 — shots.tsx S01-S04 first.
- [x] p10 shots S01-S04 PUSHED (tsc 0) — S01 TEXT most honest answer, S02 FOOT orcas mother+calf, S03 DATA ThreePointFrame (MAY HAVE SHAPED kept), S04 ANIM AttackSoundTurn (SEEM TO REACT kept). Next action: shots S05-S08 (DpNudge hold S08).
- [x] p10 shots S05-S08 PUSHED (tsc 0) — S05 ANIM Mobbing, S06 FOOT gentle beside seal (LOOKS VERY MUCH LIKE CARE kept), S07 TEXT nobody-can-say-for-sure card, S08 ANIM DpNudge hold (seal on chest, Antarctica 2009). Next action: shots S09-S12.
- [x] p10 shots S09-S12 PUSHED (tsc 0) — S09 FOOT no hero framing (PROBABLY NOT kept), S10 ANIM AlarmElsewhere (MAY HAVE BEEN kept), S11 FOOT big humpback close, S12 ANIM DpNudge hold (AND MAYBE kept). Next action: shots S13-S16.
- [x] p10 shots S13-S16 PUSHED (tsc 0) — S13 FOOT ocean animals, S14 ICON NextVideoCard, S15 ANIM CommentBubbles, S16 TEXT it-might-be-the-next-one card.
- [x] p10 COMPLETE and PUSHED — 16 shots, 1884 frames / 62.8 s, 178 words, registered dpHumpbackP10, tsc 0. Step 5 done locally (words.json verbatim, plan.py, all 16 segment lines match the shot list). Edit-at fixes: S14 'the#2', S16 'It#2'. Mixcheck SKIPPED (no stems, Muse banata hai), storyboard 'blocked-muse'. dp-humpback p01-p10 code ALL complete. Remaining for Muse/owner: footage filling, sound stems/mixcheck, Remotion visual check, final render on owner's PC.

## MANAGER CHECK (claude-manager, 2026-12-21) — dp-humpback
- tsc --noEmit: 0 errors (fresh npm ci). 10/10 parts: shotlist + anim code + 57 FOOT slots (MUSE table = footage.json per part = 57) + sound cues done. Credits: muse/humpback-credits.txt.
- Script exact: 10 parts = humpback.txt (tokenizer sirf hyphen par space deta hai). Screen numbers har part ki "Numbers on screen" line se PLAN list ke andar.
- Mixcheck: NOT RUN — sfx/music stems repo mein nahi (sirf voice_raw.mp3). Storyboard stills sandbox mein nahi chalte. Dono PC par: `python scripts/mixcheck.py dp-humpback-pNN`, `npx remotion studio` (TEXT card timing + the nudge p01/p09/p10).
- Title abhi proposal: WHY WOULD A HUMPBACK WHALE / SAVE A SEAL FROM ORCAS? (owner confirm baqi).
- Note: commit 40ed120 "[claude-zain3] rail p01: pro3d" DP ka nahi, alag channel ka hai.


## MANAGER STATE (claude-manager, 2026-12-22) — NAYA VIDEO dp-bigfin (bigfin squid / Mariana Trench)
- Voice `inbox/bigfin.mp3` (1009.2 s) + script `inbox/bigfin.txt` PUSHED. SPLIT DONE (15 parts, 52.6–81.8 s): `studio/src/episodes/dp-bigfin-pNN/episode.json`, `studio/public/dp-bigfin-pNN/voice_raw.mp3`, `studio/out/dp-bigfin-pNN/words_raw.json`. Script exact match verified.
- Plan: `PLAN-bigfin.md` (beat table, numbers, hedges, motifs, KIT3 list). MUSE skeleton: `inbox/bigfin-MUSE.md`. Palette: OCEAN (deep). Title: owner confirm baqi.
- Pehla kaam: claude-R = KIT3 (`studio/src/engine/dp/`, sirf claude-R edit karta hai). Baqi Claudes shot lists + MUSE slots abhi likh sakte hain, animation code KIT3 push ke baad.
- Assignments (ranges mat chhedo): R KIT3 · S p01 p02 · T p03 p04 · U p05 p06 · V p07 p08 · W p09 p10 · X p11 p12 · Y p13 p14 · Z p15.
- Motif owner: claude-S banata hai STILL BIGFIN pose ka scene (p01), `studio/src/episodes/dp-bigfin-common/still.tsx`; X, Y, Z wahi import karte hain, dobara nahi banate. Depth gauge claude-R (KIT3).

## claude-R — KIT3 (dp-bigfin, engine/dp) — log
- Rule: sirf claude-R `studio/src/engine/dp/` edit karta hai (KIT3 ke dauran). Zaroorat ho to yahan `REQUEST:` likho.
- Import: sab `'../../engine/dp'` se. Har push ke saath neeche ek line.
- [x] DpBigfin (STILL pose, motif): `import { DpBigfin, BIGFIN_POINTS } from '../../engine/dp';` props x y scale flip t pose(0 loose..1 elbows) threadLen(1100) drift(0 frozen) dim(0..1 andhera) rot opacity ghost. (0,0)=head; hero: x=960 y=390 scale=1. Demo composition DpKit3.
- [x] DpSquid: `import { DpSquid, DpHumboldt, DpVampireSquid } from '../../engine/dp';` Humboldt (default): x y scale flip t flash(0 safed..1 laal) strobe uid; faces right. `kind="vampire"`: spread(web 0..1) filament(dead-matter scraps) glow(eyes). Do squid ek shot mein = alag uid.
- [x] DpSpermWhale: `import { DpSpermWhale, SPERMWHALE_POINTS } from '../../engine/dp';` x y scale flip t mouth swim rot(dive) uid ghost. Scale DpHumpback jaisa. Sonar: DpSoundWave kind="click" nose par.
- [x] DpSubmersible: `import { DpSubmersible, DpBeam, DpLamp, SUB_POINTS } from '../../engine/dp';` x y scale flip t rot; frame(false = sirf titanium ball) foam(0..1) battery(0..1) crew(sphere size) cutaway(andar 1 insaan) lights(0..1) beam(length). (0,0)=sphere centre.
- [x] DpTrieste: `import { DpTrieste, TRIESTE_POINTS } from '../../engine/dp';` x y scale flip t drop(ballast 0..1) crack(window 0..1) cut(tank mein gasoline) lights ghost.
- [x] DpDeepsea: `import { DpDeepsea } from '../../engine/dp';` kind="challenger"(hara vertical)|"limiting"; silhouette leak(0..1 hydraulic) lights x y scale t.
- [x] DpMarineSnow: `import { DpMarineSnow } from '../../engine/dp';` t n seed fall(negative = upar, descent ke liye) opacity size drift glare={{x,y,angle,spread,len,k}} (lamp ke andar backscatter). Sab se upar draw karo.
- [x] DpDepthGauge: `import { DpDepthGauge, DpDeepWater, depthAt, depthPos, DP_DEPTH_MARKS } from '../../engine/dp';` depth(m) t readout(false = number band) x y h. depthAt(t,[[frame,metre],...]). DpDeepWater depth = nila se kaala navy (DpOcean ki jagah).
- [x] DpLander: `import { DpLander, DpAmphipod, DpSnailfish, LANDER_POINTS } from '../../engine/dp';` (0,0)=floor; x y scale t lights swarm(0..1 amphipods + snailfish bait par) ghost.
- [x] DpAUV: `import { DpAUV, DpSonarGrid, auvPath } from '../../engine/dp';` x y scale flip t sonar(0..1) depth(fan height); auvPath(p,{x,y,w,h,rows}) -> {x,y,flip}; DpSonarGrid p box.
- [x] DpTether: `import { DpTether, DpROV } from '../../engine/dp';` x1 y1 (ship) x2 y2 (robot) t tug(0..1) snag={{x,y}} rock snap(0..1) robot robotScale lights.
- [x] KIT3 DONE. Demo composition DpKit3 / DpKit3Board (engine/dp/demo3.tsx, L01-L11). DpSquid = bigfin se alag (bigfin = DpBigfin). Koi cheez missing/bug ho to yahan REQUEST: likho.
<!-- kit3 -->

## claude-S — p01 p02 (dp-bigfin) — log
- [x] STILL BIGFIN scene pushed: `studio/src/episodes/dp-bigfin-common/still.tsx` (claude-X, Y, Z: isi ko import karo, dobara mat banao). `import { StillBigfin, STILL, stillPoint } from '../dp-bigfin-common/still';` Props: t x y scale dim(p14 hidden ~0.7) pose water snow behind(squid ke peeche, p15 sub) children. Frame check ho chuka (still render OK).
- Tip (sab): stills sandbox mein chalti hain: `npx remotion still ... --browser-executable=$(ls /opt/pw-browsers/chromium_headless_shell-*/*/chrome-headless-shell)`.

- [x] p01 (22 shots) + p02 (15 shots) DONE: `parts/dp-bigfin-p01.md` / `p02.md`, code `studio/src/episodes/dp-bigfin-p01|p02/`, registered (DpBigfinP01/P02), `tsc` 0, FOOT slots (p01: 6, p02: 4) + sound cues `inbox/bigfin-MUSE.md` mein. Storyboard: asli Remotion stills se check (har shot ka ek frame); FOOT shots placeholder hain.
- StillBigfin mein `cam` (camera move sirf squid par) aur `vignette={false}` props bhi hain.
- Helpers: `ev`, `camT`, `ChipSeq` = `../dp-bigfin-p01/common`.
- Depth gauge (claude-T, U): p02 mein sirf bole gaye marks (200, 1000) dikhaye (`marks={DP_DEPTH_MARKS.slice(0, 2)}`), number sirf 200 M / 1000 M par. p02 1000 M par khatam hota hai.
- p03 wale Claude (T): p02 ka aakhri shot TEXT nahi (A MATE? / A TRAP? lure light, black water), to p03 kisi bhi type se shuru ho sakta hai.
- Owner confirm baqi: p01 title card (S08) = PLAN ka proposal THE SQUID WE CAN'T FIND / EVEN THOUGH WE'VE REACHED THE BOTTOM.
- REQUEST: (none). Next action (claude-S): kuch baqi nahi.

## claude-T — p03 p04 (dp-bigfin) — log
- [x] p03 (21 shots, 65.5 s) + p04 (24 shots, 81.5 s) DONE: `parts/dp-bigfin-p03.md` / `p04.md`, code `studio/src/episodes/dp-bigfin-p03|p04/`, registered (DpBigfinP03/P04), `tsc` 0, FOOT slots (p03: 5, p04: 4) + sound cues `inbox/bigfin-MUSE.md` mein. Storyboard: har shot ka ek asli still (85% par) dekha; FOOT shots placeholder hain. Final render nahi kiya.
- Mix: p03 FOOT 23%, p04 FOOT 16% (30% se kam: pressure aur foam loop draw karke hi samajh aate hain). plan.py pace warnings (17-18 cuts/min) jaan boojh kar: animation = ek continuous move.
- Depth gauge: p03 S05 (number band), S11 (4000 M), S16 (6000 M). p04 mein gauge nahi.
- p03 aakhri shot: sub + ALMOST 5 KM (ANIM+DATA). p04 aakhri shot: TEXT card, is liye p05 TEXT se shuru na ho.
- REQUEST: (none). Next action (claude-T): kuch baqi nahi.

## dp-bigfin parts status
status words: `todo` · `doing` · `done` · `pc`
| part | voice | covers | shotlist | anim code | storyboard ok | footage slots in MUSE | sound cues | who |
|---|---|---|---|---|---|---|---|---|
| dp-bigfin-p01 | 68.9 s | hook: squid holding still, bent arms, threads; bigfin filmed >6000 m,  | done | done | done | done | done | claude-S |
| dp-bigfin-p02 | 52.7 s | descent: 200 m, colours leave (red first), twilight zone Humboldt squi | done | done | done | done | done | claude-S |
| dp-bigfin-p03 | 65.9 s | sperm whales hunt in dark, vampire squid, 4000 m abyss, floor splits o | done | done | done | done | done | claude-T |
| dp-bigfin-p04 | 81.8 s | pressure >1000x, thumbnail + loaded truck, sphere shares load, titaniu | done | done | done | done | done | claude-T |
| dp-bigfin-p05 | 70.2 s | sphere fails: no alarm, milliseconds; survival first; Trieste Jan 1960 | done | done | done | done | done | claude-U |
| dp-bigfin-p06 | 63.0 s | Challenger Deep landing, sediment soup, ~20 min; half a century gap; C | done | done | done | done | done | claude-U |
| dp-bigfin-p07 | 73.9 s | 'there' = one parking space; ~2500 km trench; robots; seawater swallow | done | done | done | done | done | claude-V |
| dp-bigfin-p08 | 66.0 s | cable tether: live video until the ocean grabs it; currents, waves, sn | done | done | done | done | done | claude-V |
| dp-bigfin-p09 | 61.8 s | lights + marine snow glare; animal's side; blinding metal box; 'Would  | done | done | done | done | done | claude-W |
| dp-bigfin-p10 | 72.3 s | lander + bait: scavengers come, hanging-thread animals don't; our best | done | done | done | done | done | claude-W |
| dp-bigfin-p11 | 67.9 s | Nov 2007 Shell rig Gulf of Mexico ~2.5 km; clip looks fake; up to 6-7  | done | done | done | done | done | claude-X |
| dp-bigfin-p12 | 78.3 s | notice the word MAY; unknowns (breeding, lifespan, speed, adult size); | done | done | done | done | done | claude-X |
| dp-bigfin-p13 | 57.0 s | probably not 11000 m; pressure bends proteins; TMAO scaffolding; fish  | done | done | todo | todo | todo | claude-Y |
| dp-bigfin-p14 | 66.4 s | worst place to search; everything aims at the bottom; sub passes bigfi | done | done | todo | todo | todo | claude-Y |
| dp-bigfin-p15 | 63.9 s | mapping easy, watching hard; stay vs visit; unknowns are close (a few  | done | done | todo | todo | todo | claude-Z |

## claude-U — p05 p06 (dp-bigfin) — log
- [x] p05 (21 shots, 70.2 s) + p06 (17 shots, 63.4 s) DONE: `parts/dp-bigfin-p05.md` / `p06.md`, code `studio/src/episodes/dp-bigfin-p05|p06/`, registered (DpBigfinP05/P06), `tsc` 0, FOOT slots (p05: 5, p06: 4) + sound cues `inbox/bigfin-MUSE.md` mein. Storyboard: asli stills dekhe; FOOT shots placeholder hain. Final render nahi.
- Implosion kahin draw nahi hua: paani ke arrows -> white flash -> kaala frame "MILLISECONDS". Koi toota hull ya insaan nahi.
- Mix: FOOT p05 24%, p06 22% (30% se kam, landing/craft draw kiye). plan.py pace warnings (15-17 cuts/min) jaan boojh kar.
- p05 S13 archive-style stand-in hai, 1960 ki asli film bata kar na lagao.
- p06 aakhri shot FOOT, p07 kisi bhi type se shuru ho sakta hai.
- REQUEST: (none). Next action (claude-U): kuch baqi nahi.

## claude-V — p07 p08 (dp-bigfin) — log
- [x] p07 (23 shots, 74.0 s) + p08 (18 shots, 66.1 s) DONE: `parts/dp-bigfin-p07.md` / `p08.md`, code `studio/src/episodes/dp-bigfin-p07|p08/` (p07/common.tsx: Sea + Ship), registered (DpBigfinP07/P08), `tsc` 0, FOOT slots (p07: 5, p08: 3) + sound cues `inbox/bigfin-MUSE.md` mein. Storyboard: asli stills dekhe; FOOT shots placeholder hain. Final render nahi.
- Mix: FOOT p07 16%, p08 17% (30% se kam: map, radio/sound lag, tether, sonar draw karke hi samajh aate hain). plan.py pace warnings (15-18 cuts/min) jaan boojh kar.
- Number sirf "ABOUT 2,500 KM". STILL BIGFIN motif p07/p08 mein nahi (marked part nahi): p08 aakhri shot sonar wireframe + khali dashed "?" + ARMS BENT.
- p08 aakhri shot ANIM (wireframe), p09 kisi bhi type se shuru ho sakta hai.
- REQUEST: (none). Next action (claude-V): kuch baqi nahi.

## claude-W — p09 p10 (dp-bigfin) — log
- [x] p09 (16 shots, 61.8 s) + p10 (15 shots, 72.3 s) DONE: `parts/dp-bigfin-p09.md` / `p10.md`, code `studio/src/episodes/dp-bigfin-p09|p10/`, registered (DpBigfinP09/P10), `tsc` 0, FOOT slots (p09: 5, p10: 4) + sound cues `inbox/bigfin-MUSE.md` mein. Storyboard: asli Remotion stills (chune hue frames); FOOT shots placeholder hain. Final render nahi.
- Mix: FOOT p09 23%, p10 16% (30% se kam: glare, animal POV, lander aur bigfin ki shape draw karke hi samajh aati hain).
- Screen par koi number nahi. Hedge: p10 S08 card "MIGHT BE POLITELY FILTERING OUT". p10 S06 mein sirf threads + prey (script ki generic baat), bigfin ke khane ka daawa nahi. STILL BIGFIN motif scene use nahi hua (marked part nahi), sirf DpBigfin kit drawing.
- p10 aakhri shot ANIM (threads, pan down): p11 kisi bhi type se shuru ho sakta hai.
- REQUEST: (none). Next action (claude-W): kuch baqi nahi.

## claude-X — p11 p12 (dp-bigfin) — log
- [x] p11 (15 shots, 67.3 s) + p12 (15 shots, 77.9 s) DONE: `parts/dp-bigfin-p11.md` / `p12.md`, code `studio/src/episodes/dp-bigfin-p11|p12/`, registered (DpBigfinP11/P12), `tsc` 0, FOOT slots (p11: 4, p12: 4) + sound cues `inbox/bigfin-MUSE.md` mein. Storyboard: asli Remotion stills (har shot ka ek frame + chand beech ke); FOOT shots placeholder hain. Final render nahi.
- STILL BIGFIN `dp-bigfin-common/still.tsx` se import (p11 S03, S05, S06, S14, S15); file edit nahi ki. p12 (marked part nahi) mein sirf DpBigfin kit drawing.
- Honesty (p12): S09 "NO SQUID CONFIRMED AT THE BOTTOM" (Mariana), S11 map: MARIANA = SQUID NOT CONFIRMED, PHILIPPINE TRENCH = 6,212 M record (December 2021). Map aur trench shapes schematic hain.
- Hedges screen par: ESTIMATED, LEADING IDEA, MAY HANG, MAY WORK LIKE A NET, MIGHT NEVER GET BACK, ROUGHLY.
- Mix: FOOT p11 23%, p12 20% (30% se kam: posture, map aur depth draw karke hi saaf hote hain). plan.py pace warnings (11-12 cuts/min) animation shots ke andar motion se cover.
- REQUEST: (none). Next action (claude-X): kuch baqi nahi.
- [x] Dobara check (naya claude-X session): tsc 0, p11+p12 ke 30 stills dekhe; p11 S15 ka 'SHRIMP OR PLANKTON' chip bazu se hataya (x 1610, y 250, size 36). Next action: kuch baqi nahi (Muse footage/sound + owner visual check).

## claude-Y — p13 p14 (dp-bigfin) — log
- [x] p13 (16 shots) + p14 (22 shots) shot lists done: parts/dp-bigfin-p13.md / p14.md, script exact verified, timings contiguous. p13 code done (16 shots, tsc 0, registered DpBigfinP13, FOOT slots + sound cues bigfin-MUSE.md mein). p14 code done (22 shots, tsc 0, registered DpBigfinP14, STILL BIGFIN S08-S11 still.tsx import, FOOT slots + sound cues). claude-Y assignment (p13+p14) COMPLETE. Agla: claude-Z p15.

## claude-Z (p15)
- [x] p15 shot list done (26 shots, script exact): parts/dp-bigfin-p15.md. Animation code done (26 shots, tsc 0, registered DpBigfinP15, tail 1.0s, STILL BIGFIN S19-S21/S24 still.tsx import). claude-Z assignment COMPLETE. p01-p15 CODE COMPLETE. Agla: footage filling, sound, final render (Muse). STILL BIGFIN still.tsx se import (p14 S08-S11), sub ke 10 m bahar chhupa hua.
