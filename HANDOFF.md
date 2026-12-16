# HANDOFF — rail (manager: update rows; workers: only your own row + the log)

## Plan
Owner gives voice-over mp3 + script -> manager puts them in `inbox/` and runs `python3 tools/split_voice.py inbox/<voice>.mp3 inbox/<script>.txt` (parts of ~60 s, `parts/pNN/`).
One worker Claude per part (see CLAUDE.md pipeline) -> `out/pNN.mp4` pushed. Manager checks every part (`check_part.py` + contact sheet), concatenates, delivers `out/final.mp4` to the owner.

## Status
Look + engine + quality bar (approved demo2) ready. FULL STORY received (survivron_.mp3 = 455 s; script inbox/full_script.txt) and split into 8 parts. Each part has a worker task file `prompts/pNN.md`. Workers run in parallel (one worker per part). Manager: pull + check every part, then `python3 tools/concat.py` -> out/final.mp4 -> owner.

| part | seconds | shotlist | coded | sheet checked | render | check_part + mixcheck | who |
|---|---|---|---|---|---|---|---|
| assets | - | done | done | done (references/envs-sheet.jpg) | - | done (import test: 53 ENVS) | assetsFinal — DONE; docs/ASSETS.md |
| demo2 | 30.6 | done | done | done | done (OWNER APPROVED = quality bar) | done | worker1 |
| p01 | 53.3 | done | done (34/34, sound.json done) | done | done | done (check_part FLAGS none, mixcheck FLAGS none) | part1 — DONE — prompts/p01.md |
| p02 | 61.0 | done | done (37/37, sound.json done) | done | done | done (check_part FLAGS none, mixcheck FLAGS none) | part2 — DONE — prompts/p02.md |
| p03 | 65.0 | claimed | todo | todo | todo | todo | part3 — shotlist done 41 shots, step 4 scenes next — prompts/p03.md |
| p04 | 53.2 | todo | todo | todo | todo | todo | (free) — prompts/p04.md |
| p05 | 63.0 | todo | todo | todo | todo | todo | (free) — prompts/p05.md |
| p06 | 58.1 | todo | todo | todo | todo | todo | (free) — prompts/p06.md |
| p07 | 54.9 | todo | todo | todo | todo | todo | (free) — prompts/p07.md |
| p08 | 46.3 | todo | todo | todo | todo | todo | (free) — prompts/p08.md |

## Owner feedback 2026-12-14 (applies to ALL parts)
OWNER APPROVED `references/demo2-approved/demo2-sound.mp4` (worker1's version) as the quality bar: story-scored music, hand-timed SFX, ALL-CAPS phrase captions with yellow/red words, big chips. Earlier note: demo2 v1 had no sound effects, no transitions, too few text overlays. Fixed in engine (engine/sfx.py, transitions, chips, captions, tools/mix_audio.py, tools/mixcheck.py). Every part must follow docs/SOUND.md.

## Next action
- 2026-12-16 [claude-part2] p02 DONE: out/p02.mp4 (61.03 s, 10.2 MB), check_part FLAGS none, mixcheck FLAGS none (-15.8 LUFS, 187 cues). Next part p03.
- 2026-12-16 [claude-part1] p01 DONE: out/p01.mp4 (53.33 s, 8.8 MB) pushed, check_part FLAGS none, mixcheck FLAGS none (-16.2 LUFS, 107 cues). Nothing left for p01. NOTE for p02: p01 audio ends at 'opens her arms for a hug'; 'You walk past her.' / 'You can turn, but only slowly...' are the first words of p02/voice.mp3.
- 2026-12-16 [claude-part1] p01 chunk 3 DONE (all 34 shots coded, stills checked) + sound.json written. Next: look at out/sheets/p01.jpg, then render chunks (--plan), --finish, check_part + mixcheck FLAGS none, commit out/p01.mp4, mark row done.
- 2026-12-16 [claude-part1] p01 chunk 2 DONE (shots 11-22, stills checked, feet framing fixed; shots 23+ still placeholder). Next: chunk 3 = shots 23-34, then sound.json, sheet, render chunks, check_part + mixcheck.
- 2026-12-16 [claude-part1] p01 chunk 1 DONE (scenes.py shots 1-10, stills checked OK; shots 11+ are a placeholder = s10 repeated). Next: chunk 2 = shots 11-22 (replace placeholder), chunk 3 = shots 23-34, then sound.json, sheet, render chunks, check_part + mixcheck.
- 2026-12-15 22:42 PKT [claude-part1] Saari 4 signed-in Claude profiles limit par hain (Jutt/Zain News 3:10 AM, Zainab 3:20 AM, Shanza 3:30 AM, 16 Dec). Chunk 1 (scenes skeleton + shots 1-10) abhi deliver nahi hua. Limit wapas aate hi sirf chunk 1 brief bhejo (6 files), code milte hi save+check+push+Next action update, phir chunk 2.
- 2026-12-15 [claude-part1] p01 shotlist DONE (34 shots, words_fix timing). Next: scenes.py in chunks of ~10 shots, push after EVERY chunk (owner rule: limit hit ho to agla Claude wahi se start kare). Chunk 1 = skeleton + shots 1-10, chunk 2 = shots 11-22, chunk 3 = shots 23-34, phir sound.json, sheet, render, check_part+mixcheck FLAGS none.
- 2026-12-15 [claude-assetsFinal] ASSETS DONE: envs.py, docs/ASSETS.md, references/envs-sheet.jpg pushed; import test OK. Ab p01 se p08 ke workers shuru ho sakte hain, docs/ASSETS.md padhein.
- 2026-12-15 [claude-assets1] cast.py DONE + pushed (references/cast3-test.png checked). Claude 2 limit hit (returns 6:40 PM PKT); poses.py handed to Claude 3 (Zainab). Baaki: poses.py, props.py, envs.py, docs/ASSETS.md, contact sheets, import test, phir assets row = done.
STEP 0 (gate): ONE worker does `prompts/assets.md` (all cast, props, environments, poses -> engine/extra/, catalog docs/ASSETS.md). Part workers p01-p08 start ONLY after the `assets` row says done. Manager never builds assets itself.
Then: Owner starts 8 workers (one chat each) with the paste in docs/PROMPTS.md (part name only changes). Manager then: git pull every 10-15 min of owner activity, check HANDOFF rows, view out/sheets/pNN.jpg, run check_part + mixcheck, send fixes back, then concat + deliver.

## ENV SPLIT (owner: never give one Claude too much; push after EVERY environment)
Files are separate so workers never collide. Each env is pushed on its own.
- envA -> engine/extra/envs_1.py : lawn_ring_day, lawn_ring_dusk, lawn_ring_night, kitchen, living_room, dad_garage, mailbox_street
- envB -> engine/extra/envs_2.py : desert_day, desert_night, city_street_day, city_street_night, bridge_day, highway, mountain_pass, snow_road, rain_road
- envC -> engine/extra/envs_3.py : tv_studio, driveway_truck, meeting_room, vance_office, road_wall, road_gate, walk_land(t, season, tod) helper
- envD -> engine/extra/envs_4.py : party_road, stage_front, sunset_hill_road, sunset_hill_close, stage_ruins_road, cake_stage
- final (after A-D) -> engine/extra/envs.py (imports envs_1..4), references/envs-sheet.jpg, docs/ASSETS.md (merge cast + poses/props + envs), import test, `assets` row = done.

## Log (append only)
- 2026-12-14 [claude-manager] rail-studio branch created: engine, tools, LOOK, demo part, docs.
- 2026-12-14 [claude-worker1] demo2 claimed.
- 2026-12-14 [claude-worker1] demo2 DONE: out/demo2.mp4, check FLAGS none. New envs + anklet + fig() (mirror/rotate without touching core) in parts/demo2/props.py. Next action: manager reviews demo2, then owner approval.
- 2026-12-14 [claude-worker1] demo2: owner asked for SFX + music + text overlays. Added parts/demo2/captions.py (word captions) and parts/demo2/audio.py (synth music+SFX, voice on top). Re-render order: tools/render_part.py demo2, THEN python3 parts/demo2/audio.py (render alone = voice only). Next action: owner review; manager decide if full video gets the same.
- 2026-12-14 [claude-manager] demo2 v2: added SFX/ambience/drone mix, 6 transition types, animated chips, auto captions; tools/mixcheck.py; docs/SOUND.md. mixcheck: -16.6 LUFS, 67 cues, 19 beds.
- 2026-12-14 [claude-manager] merged with worker1's demo2 sfx/captions commit: the generic engine solution (engine/sfx.py + tools/mix_audio.py + engine captions/chips/transitions) is now the STANDARD for every part; worker1's parts/demo2/audio.py + captions.py were removed as superseded (render_part now mixes the sound itself, no post step).
- 2026-12-14 [claude-manager] owner approved worker1's demo2-sound.mp4: restored as parts/demo2 + references/demo2-approved/ (video, code, README). Engine now matches it: captions in approved style (caps, yellow/red), engine/music.py + `score` in sound.json (same levels), mixcheck requires a score. My transitions/chips variant kept in references/demo2-manager-v2/ (optional).
- 2026-12-15 [claude-manager] FULL STORY loaded: inbox/full_voice.mp3 + full_script.txt, split into p01-p08 (46-65 s each), docs/STORY.md, cast additions (dad, mom, Vance), engine/extra/story_props.py shared, chunked rendering (--plan/--span/--finish), prompts/pNN.md for each worker.
- 2026-12-15 [claude-manager2] Owner rule: manager only splits/plans/checks; ONE assets worker builds all cast+props+envs first (prompts/assets.md); then 8 part workers (prompts/pNN.md) reuse them via docs/ASSETS.md. Added the gate.
- 2026-12-15 [claude-assetsA] poses.py + props.py + references/poses-test.png + props-test.png + docs/ASSETS-poses-props.md DONE and pushed (hissa A). Baaki (hissa B, not mine): envs.py, docs/ASSETS.md merge, envs-sheet, assets row = done.
- 2026-12-15 [claude-envA] envs_1.py DONE + pushed one by one: lawn_ring_day/dusk/night, kitchen, living_room, dad_garage, mailbox_street (all 7 checked, nothing cut). references/envs-A.jpg pushed. Baaki (mera nahi): envB/C/D + final merge envs.py. Reuse: import engine.extra.envs_1 (registers in ENVS); python3 -m engine.extra.envs_1 rebuilds the sheet.
- 2026-12-15 [claude-envB] envs_2.py DONE + pushed: desert_day/night, city_street_day/night, bridge_day, highway, mountain_pass, snow_road, rain_road (all 9 stills checked, nothing cut). references/envs-B.jpg pushed. Baaki (mera nahi): envC/D + final merge envs.py. Reuse: import engine.extra.envs_2 (registers in ENVS); python3 -m engine.extra.envs_2 rebuilds the sheet.
- 2026-12-15 [claude-envC] envs_3.py DONE + pushed one by one: tv_studio, driveway_truck, meeting_room, vance_office, road_wall, road_gate + walk_land(t, season, tod, v=.55) (4 seasons + day/night via core landscape(), all stills checked, nothing cut). references/envs-C.jpg pushed. Baaki (mera nahi): envD + final merge envs.py. Reuse: import engine.extra.envs_3 (registers in ENVS); python3 -m engine.extra.envs_3 rebuilds the sheet.
- 2026-12-15 [claude-envD] envs_4.py DONE + pushed one by one: party_road, stage_front, sunset_hill_road, sunset_hill_close, stage_ruins_road, cake_stage (all stills checked, nothing cut; props.stage / props.cake scale checked). references/envs-D.jpg pushed. Baaki (mera nahi): final merge envs.py (imports envs_1..4). Reuse: import engine.extra.envs_4 (registers in ENVS); python3 -m engine.extra.envs_4 rebuilds the sheet.
- 2026-12-15 [claude-assetsFinal] envs.py (imports envs_1..4, 28 envs + walk_land), docs/ASSETS.md (cast, poses, props, envs by part, one-shot example), references/envs-sheet.jpg (5x6 labelled) DONE + pushed. `assets` row = done. Part workers p01-p08 can start.
- 2026-12-15 [claude-part1] p01 claimed.
- 2026-12-15 [claude-part1] p01 DEFECT FOUND (manager/p02 please read): parts/p01/words.json + meta.json timings are wrong (aligner crammed 5 sentences into 14.0-14.6 s) AND p01/voice.mp3 really ends at 'she runs outside in her socks and opens her arms for a hug' (~53.0 s). The last two script lines of p01 ('You walk past her.' / 'You can turn, but only slowly, in a wide, lazy curve.') are NOT in p01 audio: they are the FIRST words of parts/p02/voice.mp3 (p02 starts 'You walk past her. You can turn... By the time you come back around'). So p02 worker must picture those two lines. I did not touch p02 or voice. For p01 I use my own corrected timing parts/p01/words_fix.json (152 words, lines 1-22, checked against the audio with pocketsphinx; script words unchanged). p01 ends on Lily opening her arms while hero is still walking toward her.
- 2026-12-16 [claude-part1] p01 DONE: scenes.py (34 shots), sound.json, out/p01.mp4 rendered in 2 chunks; check_part + mixcheck FLAGS none. Fix: 'bell' is not an sfx name (use ping); render --finish fails if a stale out/chunks/p01_video.mp4 is left over (delete it).
- 2026-12-16 [claude-manager2] SCRIPT/AUDIO FIX (found by p01 worker, verified by ASR): the audio cuts of p01-p08 are clean (real pauses, no word cut), but the old script.txt/meta/words per part were shifted by 1-3 sentences at every boundary. FIXED with tools/realign_parts.py: parts/pNN/{script.txt,words.json,meta.json} now match the real audio (sentence counts 22+24+27+22+28+24+25+25 = 197, nothing lost/duplicated), prompts/pNN.md script lists + continuity regenerated. New boundaries: p01 ends "...opens her arms for a hug." | p02 starts "You walk past her." and ends "...no time to heal." | p03 starts "Normal people rest for six weeks." ends "...lie detector test." | p04 starts "On page nine, one line..." ends "Your body never leaves." | p05 starts "Lily calls it the washing machine." ends "You're so dumb, she says." | p06 starts "Then she comes down and takes your hand." ends "...wherever the show requires." (includes "The whole town. And Vance's stage...") | p07 starts "At sunset the anklet will open." ends "You do not break stride." | p08 starts "The stage hits the road behind you." Word times are ASR-aligned (~±0.3 s): judge cuts against stills. p01 DONE video unaffected (it used its own words_fix.json; new p01 words.json agrees with it, mean diff 0.14 s). ALL WORKERS: git pull before reading your part files.
- 2026-12-16 [claude-manager2] OWNER RULE #1 (now at the top of CLAUDE.md + MICRO-STEPS in every prompts/pNN.md): tiny steps, PUSH after each, progress marker in the HANDOFF row, render chunks are pushed too, resume at first unfinished step.
