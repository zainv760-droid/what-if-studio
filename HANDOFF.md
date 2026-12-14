# HANDOFF — rail (manager: update rows; workers: only your own row + the log)

## Plan
Owner gives voice-over mp3 + script -> manager puts them in `inbox/` and runs `python3 tools/split_voice.py inbox/<voice>.mp3 inbox/<script>.txt` (parts of ~60 s, `parts/pNN/`).
One worker Claude per part (see CLAUDE.md pipeline) -> `out/pNN.mp4` pushed. Manager checks every part (`check_part.py` + contact sheet), concatenates, delivers `out/final.mp4` to the owner.

## Status
Look: LOCKED (demo approved). Engine + tools ready and tested on `demo`. Waiting for the owner's long voice + script.

| part | seconds | shotlist | coded | sheet checked | render | check_part | who |
|---|---|---|---|---|---|---|---|
| demo | 24.0 | done | done | done | done | no flags | manager (reference, owner-approved) |

## Next action
Owner sends long voice + script -> manager runs split_voice, fills the table, writes one worker prompt per part (docs/PROMPTS.md has the template).

## Log (append only)
- 2026-12-14 [claude-manager] rail-studio branch created: engine, tools, LOOK, demo part, docs.
