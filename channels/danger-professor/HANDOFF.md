# Danger Professor — HANDOFF (sirf is channel ki state; root HANDOFF.md bunker ki hai, usay mat chhona)

## Style
LOCKED (2026-12-06): STYLE.md, EDIT.md, SOUND.md. Is video ka topic OCEAN hai => samples wali ocean palette (deep blue, light rays, bubbles, orange+yellow accents). Land palette agli land videos ke liye.

## Current video
- **Slug:** `dp-megalodon` (episodes `dp-megalodon-p01` … `p17`), voice 17:36 (1056.8 s), 2894 words
- **Title (proposal, owner confirm):** WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN AQUARIUM?  (title card sirf p01 mein; abhi episode.json mein placeholder)
- **Voice/script:** `channels/danger-professor/inbox/megalodon.mp3` + `megalodon.txt` (owner-supplied; alfaaz nahi badalne). Parts text = script se EXACT match (verified).
- **Hero idea:** "You" = aquarium director (small human figure, DP vector style), boss drops tooth. Recurring metaphor: CITY BUS in a PARKING GARAGE (walls, no exit) — p01, p11, p17 mein wapas. Nicole (great white, 20,000 km) recurring route line.
- **Split:** `scripts/split_long.py` se paragraph-beats par 17 parts (49–76 s). Files: `studio/src/episodes/dp-megalodon-pNN/episode.json`, `studio/public/dp-megalodon-pNN/voice_raw.mp3`, `studio/out/dp-megalodon-pNN/words_raw.json`.
- Beat table + numbers: `PLAN-megalodon.md`.
- Rendering: Muse/owner PC par. Sandbox mein FINAL render nahi. voice.py --force nahi.

## IMPORTANT (kit)
Repo ka engine (`studio/src/engine`, Hero/Study) stick-figure "What If" ke liye hai. Danger Professor ka look alag hai (STYLE.md: flat vector + moti dark outline, shark, labels, text cards, footage slots). Isliye PEHLE `dp` kit banta hai (claude-A, prompts/A-kit-and-p01-p04.md) — baqi Claudes parts ke **shot lists** abhi likh sakte hain, par animation code kit push hone ke baad.
Kit location: `studio/src/engine/dp/` (shark, director, tank/aquarium set, ocean scene+rays+particles, LabelChip, TextCard, GhostCompare, PovFrame, EcgLine, Wireframe, FootageSlot). Koi aur Claude kit ki files edit nahi karega — zaroorat ho to HANDOFF mein "kit request" likho.

## Claude assignments (ek part par ek hi Claude)
| Claude | parts | prompt file |
|---|---|---|
| claude-A (kit + p01-p04) | p01 p02 p03 p04 | prompts/A-kit-and-p01-p04.md |
| claude-B | p05 p06 p07 p08 p09 | prompts/B-p05-p09.md |
| claude-C | p10 p11 p12 p13 | prompts/C-p10-p13.md |
| claude-D | p14 p15 p16 p17 | prompts/D-p14-p17.md |
(Claude ke naam owner ne diye to yahan badal dena; part ranges mat chhedo.)

## Parts status
status words: `todo` · `doing` · `done` · `pc`
| part | voice | covers | shotlist | anim code | storyboard ok | footage slots in MUSE | sound cues | who |
|---|---|---|---|---|---|---|---|---|
| dp-megalodon-p01 | 76.1 s | hook: 100k cal, bus in garage, 3 questions, promise | todo | todo | todo | todo | todo | claude-A |
| dp-megalodon-p02 | 56.4 s | director job, tooth, size 15 m | todo | todo | todo | todo | todo | claude-A |
| dp-megalodon-p03 | 67.1 s | tongue stones/Steno, DNA half-life, great white intro | todo | todo | todo | todo | todo | claude-A |
| dp-megalodon-p04 | 70.2 s | Monterey quiz (6 months), swim + electro-sense | todo | todo | todo | todo | todo | claude-A |
| dp-megalodon-p05 | 68.3 s | knowledge gap, Georgia Aquarium, shark in tank | todo | todo | todo | todo | todo | claude-B |
| dp-megalodon-p06 | 72.5 s | whale shark vs meg, Nicole 20,000 km, bigger tank | todo | todo | todo | todo | todo | claude-B |
| dp-megalodon-p07 | 53.5 s | breakfast 100k cal, whale bite marks | todo | todo | todo | todo | todo | claude-B |
| dp-megalodon-p08 | 70.9 s | delivery truck, no hunt; aquarium electricity | todo | todo | todo | todo | todo | claude-B |
| dp-megalodon-p09 | 58.6 s | electroreception, whisper at a concert | todo | todo | todo | todo | todo | claude-B |
| dp-megalodon-p10 | 59.4 s | mute a phone not a pump; fixes; was it warm? | todo | todo | todo | todo | todo | claude-C |
| dp-megalodon-p11 | 56.2 s | warm body idea, swimming debate, bus again | todo | todo | todo | todo | todo | claude-C |
| dp-megalodon-p12 | 48.9 s | twist: size either way; boss idea; catching it | todo | todo | todo | todo | todo | claude-C |
| dp-megalodon-p13 | 57.8 s | transport truck weight, stress, ocean-pen idea | todo | todo | todo | todo | todo | claude-C |
| dp-megalodon-p14 | 68.3 s | ocean pen: 3 problems; every fix moves the wall | todo | todo | todo | todo | todo | claude-D |
| dp-megalodon-p15 | 58.1 s | "should we" tease; verdict in 3 parts | todo | todo | todo | todo | todo | claude-D |
| dp-megalodon-p16 | 49.5 s | answer: size of the ocean; we love to keep wonders | todo | todo | todo | todo | todo | claude-D |
| dp-megalodon-p17 | 65.3 s | movies, tooth, Nicole, bus vs open water, sign-off, CTA | todo | todo | todo | todo | todo | claude-D |

## Next action
1. Owner: prompts/ ki 4 files 4 Claudes ko do (A pehle, kit ke liye). Title confirm karo.
2. Manager: har "check karo" par storyboard/mixcheck/numbers (PLAN-megalodon.md) jaanchna, `muse/megalodon-MUSE.md` ke slots update rakhna.
3. Sab 17 parts ready => owner ko batana: Muse ko dene ka waqt.
