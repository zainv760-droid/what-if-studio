# HANDOFF — rail (manager: update rows; workers: only your own row + the log)

## Plan
Owner gives voice-over mp3 + script -> manager puts them in `inbox/` and runs `python3 tools/split_voice.py inbox/<voice>.mp3 inbox/<script>.txt` (parts of ~60 s, `parts/pNN/`).
One worker Claude per part (see CLAUDE.md pipeline) -> `out/pNN.mp4` pushed. Manager checks every part (`check_part.py` + contact sheet), concatenates, delivers `out/final.mp4` to the owner.

## Status
Look: LOCKED. Cast added (hero, Lily, doctors, old woman). Owner sent a NEW story (Lily / iron anklet): first a ~30 s demo text (`demo2`), then the full 10+ min script (will become p01...).

| part | seconds | shotlist | coded | sheet checked | render | check_part | who |
|---|---|---|---|---|---|---|---|
| demo | 24.0 | done | done | done | done | no flags | manager (old rail demo, reference only) |
| demo2 | 30.6 | done | done | done | v2 done: sound+transitions+captions+chips | check_part none, mixcheck none | worker1 built v1; manager upgraded to v2 (owner feedback: no sfx/transitions/text) |

## Owner feedback 2026-12-14 (applies to ALL parts)
OWNER APPROVED `references/demo2-approved/demo2-sound.mp4` (worker1's version) as the quality bar: story-scored music, hand-timed SFX, ALL-CAPS phrase captions with yellow/red words, big chips. Earlier note: demo2 v1 had no sound effects, no transitions, too few text overlays. Fixed in engine (engine/sfx.py, transitions, chips, captions, tools/mix_audio.py, tools/mixcheck.py). Every part must follow docs/SOUND.md.

## Next action
1) A worker builds `demo2` (new envs: porch, bedroom, hospital corridor, bus stop night + anklet prop, run landscape at night). 2) Owner approves demo2 -> sends full voice+script -> manager runs split_voice (parts p01..), one worker per part.

## Log (append only)
- 2026-12-14 [claude-manager] rail-studio branch created: engine, tools, LOOK, demo part, docs.
- 2026-12-14 [claude-worker1] demo2 claimed.
- 2026-12-14 [claude-worker1] demo2 DONE: out/demo2.mp4, check FLAGS none. New envs + anklet + fig() (mirror/rotate without touching core) in parts/demo2/props.py. Next action: manager reviews demo2, then owner approval.
- 2026-12-14 [claude-worker1] demo2: owner asked for SFX + music + text overlays. Added parts/demo2/captions.py (word captions) and parts/demo2/audio.py (synth music+SFX, voice on top). Re-render order: tools/render_part.py demo2, THEN python3 parts/demo2/audio.py (render alone = voice only). Next action: owner review; manager decide if full video gets the same.
- 2026-12-14 [claude-manager] demo2 v2: added SFX/ambience/drone mix, 6 transition types, animated chips, auto captions; tools/mixcheck.py; docs/SOUND.md. mixcheck: -16.6 LUFS, 67 cues, 19 beds.
- 2026-12-14 [claude-manager] merged with worker1's demo2 sfx/captions commit: the generic engine solution (engine/sfx.py + tools/mix_audio.py + engine captions/chips/transitions) is now the STANDARD for every part; worker1's parts/demo2/audio.py + captions.py were removed as superseded (render_part now mixes the sound itself, no post step).
- 2026-12-14 [claude-manager] owner approved worker1's demo2-sound.mp4: restored as parts/demo2 + references/demo2-approved/ (video, code, README). Engine now matches it: captions in approved style (caps, yellow/red), engine/music.py + `score` in sound.json (same levels), mixcheck requires a score. My transitions/chips variant kept in references/demo2-manager-v2/ (optional).
