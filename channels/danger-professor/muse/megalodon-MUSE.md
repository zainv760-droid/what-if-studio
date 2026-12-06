# MUSE: Danger Professor — "dp-megalodon" ka final MP4 (SKELETON — manager parts ke ready hone par bharta hai)

STATUS: NOT READY. Muse ko tab do jab channels/danger-professor/HANDOFF.md mein saare 17 parts `done`/`pc` hon aur yeh file bhari ho.

## Global
- Voice: channels/danger-professor/inbox/megalodon.mp3 (17:36). Parts: studio/public/dp-megalodon-pNN/voice_raw.mp3
- Look/rules: channels/danger-professor/STYLE.md, EDIT.md, SOUND.md. Grade = dark teal/blue + vignette. 1920x1080 30 fps.
- Sound: tum ElevenLabs (Music + Sound Effects) se banao — prompts SOUND.md mein. Har shot ki "sound cue" column follow karo. Voice sab se upar.
- Render sirf Muse karega (PC), phir parts join, loudness SOUND.md ke mutabiq.

## Footage slots (parts ke Claudes jodte hain: part | shot | need | 3 keywords | fallback | in–out)
| part | shot | type | need | 3 keywords | fallback | in-out (s, part clock) | grade / camera |
|---|---|---|---|---|---|---|---|
| p01 | S02 | FOOT | Huge spread of food (shows the scale of 100,000 calories). Dark teal grade. | massive food buffet table; huge pile of food; restaurant kitchen food prep | supermarket aisle full shelves | 2.20-3.87 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |
| p01 | S03 | FOOT | Scientist / museum worker handling a big shark-jaw fossil. Modern stand-in only, no fake megalodon footage. | museum shark jaw fossil; paleontologist fossil teeth; scientist examining fossil | museum shark teeth display case | 3.87-5.07 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |
| p01 | S07 | FOOT | Aquarium keeper feeding fish from a bucket beside a big tank (the "you promised to feed it" moment). | aquarium keeper feeding fish; zookeeper bucket fish feeding; feeding fish aquarium tank | fish market worker with trays of fish | 14.83-17.07 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |
| p01 | S15 | FOOT | Stacked crates of frozen fish on ice (food as the "easy" problem). | frozen fish crates ice; fish market ice trays; cold storage fish boxes | cold storage warehouse boxes | 42.50-45.07 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |
| p01 | S17 | FOOT | Dark aquarium tunnel, shark silhouette passing overhead (mood: what we are about to find out). | aquarium tunnel shark overhead dark; shark swimming overhead tunnel; dark ocean shark silhouette | dark ocean water with light rays | 46.70-49.10 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |
| p01 | S18 | FOOT | Real great white shark swimming (the question is about the great white, so real footage is right here). | great white shark underwater; great white shark swimming; shark open ocean dark | any large shark underwater, dark | 49.10-53.27 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |
| p01 | S21 | FOOT | Giant aquarium tank wall, visitors tiny in front of the glass (does a tank this big exist?). | huge aquarium tank visitors silhouette; giant aquarium window crowd; aquarium glass wall people | aquarium visitors silhouette fish window | 58.33-60.67 | dark teal grade, vignette, slow PUSH_IN (S21: PULL_OUT feel) |

## Sound cue summary (parts ke Claudes jodte hain)
### p01 (0:00-1:16), full cue column is in channels/danger-professor/parts/dp-megalodon-p01.md
Footage slot id = `<slug>/<shot>` -> file `public/footage/dp-megalodon-p01/<shot>.mp4`, then `python scripts/footage.py scan`. Slots listed in studio/src/episodes/dp-megalodon-p01/footage.json.
- Bed: dark documentary drone from 0:00; near-silence on the number (0:00), on "two thousand" (0:09) and on "what is?" (0:45)
- Hits: sub-boom 0:00 "100,000"; reveal swell into boom 0:05 "megalodon"; lock clunk 0:17 "Forever."; single deep boom + long tail 0:45 "what is?"
- Title card 0:18.6: intro sting (Muse picks) + soft word-in ticks (11 words, 0:19-0:20.5)
- Garage block 0:21-0:36: engine hum, tyre squeal on corners, dull thud on every wall hit, tube-light buzz; creature growl swell 0:33 "alive", stretch creak 0:34-0:35
- Questions 0:49-1:05: soft word-in tick per chip (FIRST / SECOND / THIRD), glass tap 0:53, sonar ping 0:55, underwater muffle + heartbeat 1:01-1:05 (goes quiet on "hear")
- End 1:14: music resolves, short sting on "it." (outro-style, shorter)
