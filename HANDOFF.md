# HANDOFF — the current state of work

> Every Claude: update this file and push after each finished step. The next session starts from "Next action".

## Current video
- **Slug:** _(none yet — waiting for the owner's long voiceover + script)_
- **Topic:** —
- **Voice file:** —
- **Parts:** —

## Parts status
| part | length | shots written | storyboard ok | sound | mastered | who |
|---|---|---|---|---|---|---|
| — | | | | | | |

Status words: `todo` · `doing` · `done`

## Next action
Owner sends: topic, full script (.txt) and the voiceover (.mp3). Then:
1. Put the MP3 at `inbox/<slug>.mp3` and the script at `inbox/<slug>.txt`, commit, push.
2. `cd studio && python ../scripts/split_long.py <slug> ../inbox/<slug>.mp3 ../inbox/<slug>.txt 60`
3. For each part: `python ../scripts/voice.py <slug>-pNN` (offline, reuses the split take).
4. Fill the table above from split_long's output, commit, push.
5. Start part 01: shot list -> plan.py -> shots.tsx -> stills/board -> check -> sound -> (master).

## Finished videos
| slug | length | notes |
|---|---|---|
| girl-for-a-day | 26 s | first test short; pipLong character added to the rig |

## Session log
- 2026-11-27 — repo created from the working studio (offline fonts, pipLong look, merged sound library, offline aligner, split/concat tools).
