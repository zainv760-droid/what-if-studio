# dp-megalodon-p16 — SHOT LIST (claude-I)
Voice: inbox/megalodon.mp3 about 15:42-16:32 (part file 49.5 s). Script words are copied exactly. Numbers on screen: NONE (the script of this part gives none; PLAN-megalodon.md numbers are not repeated here). Hedges: nothing in this part is a claim about megalodon beyond the script (it lived in the whole ocean; we cannot fit that in a building), so no new hedged words are needed on screen.

Callback: S03 is the "WHAT IS?" card of p01 S16 (same text, size 300, same word timing 2 / 11 frames). p15 ended on a TEXT card, so p16 opens on ANIM and the first TEXT card is S03 (two shots later), and S16 (last shot, a pure ANIM) is followed by p17 S01 (FOOT), so no two text cards touch.

Mix (by seconds, ~49.5 s): ANIM(+LABEL) ~52% · FOOT ~25% (S02 S06 S09 S13 S14) · TEXT ~2% (S03) · ICON ~11% (S05). Max 1 chip per shot (S08 only). Times = start of the first spoken word of the shot (words_raw.json); plan.py cuts 2 frames earlier.

| id | start-end (s) | script words (exact) | TYPE | on screen | camera | text / labels (*orange*) | sound cue |
|---|---|---|---|---|---|---|---|
| S01 | 0.25-2.82 | Remember the question I asked you at the start. | ANIM | aquarium hallway (same set as p01), tiny director seen from behind, the megalodon drifts behind the far glass | PUSH_IN slow (hall push 0 -> 0.6) | none | low drone from the last part, soft tank ambience |
| S02 | 2.82-5.32 | If feeding it is not the biggest problem, | FOOT | stacked crates of frozen fish on ice (same idea as p01 S15) | PUSH_IN | none | cold-storage hum, ice clink |
| S03 | 5.32-6.50 | what is? | TEXT | black card, p01 S16 look | PUSH_IN 100->120% | WHAT *IS? (what 5.32, is? 5.63) | bed drops to near silence, soft word-in ticks, low hit on "is?" |
| S04 | 6.50-8.19 | Here is my answer. | ANIM | very dark deep water, a megalodon far away, a faint ray of light | PUSH_IN slow | none | single deep drone, near silence |
| S05 | 8.19-13.89 | The biggest problem is not the food, or the walls, or even the hum of the pumps. | ICON | three icons side by side: fish crate (food), tank wall (walls), pump with sound rings (pumps); on each spoken word an orange X draws over it | PUSH_IN slow | none (icons are the picture) | soft tick + pencil-scratch per X (10.01 food, 11.12 walls, 13.17 pumps), pump hum fades on the X |
| S06 | 13.89-16.88 | It is the size of what we are trying to hold. | FOOT | giant aquarium glass wall, visitors tiny in front | PUSH_IN | none | crowd murmur far, glass thud, low bed swell |
| S07 | 16.88-19.37 | Megalodon did not live in a tank. | ANIM | DpTankWindow, megalodon nose touching one glass, tail touching the other | PUSH_IN slow | none | muffled tank ambience, one soft knock on the glass |
| S08 | 19.37-24.40 | It lived in the whole ocean. We cannot fit that inside any building. | ANIM+LABEL | starts tight on the megalodon in open water, then ONE continuous PULL_OUT to a huge dark ocean where it is a speck; on "building" a small aquarium building outline appears next to the ocean, tiny | PULL_OUT (1.0 -> 0.1) | chip MEGALODON on the speck (20.73 "ocean") | rising whoosh over the whole move, wave ambience swells, low boom as the building outline lands (23.50) |
| S09 | 24.40-27.16 | And that is the last reason I promised you. | FOOT | calm open ocean at dusk, empty horizon | PUSH_IN | none | gentle bed, wind over water |
| S10 | 27.16-29.15 | It is not about the shark. | ANIM | the megalodon swims across dark water, on "shark" it turns into a dashed ghost outline and fades | PAN | none | soft whoosh, tone drops on "shark" (28.32) |
| S11 | 29.15-31.76 | It is about the ocean, and about us. | ANIM | wide dark ocean from above with swell lines, one tiny director figure standing on a small pier at the bottom edge (appears on "us" 31.10) | PUSH_IN slow | none | wide wave ambience, one soft low note on "us" |
| S12 | 31.76-34.95 | We are people who love to keep what amazes us. | ANIM | the director holds the megalodon tooth up in a warm spotlight cone | PUSH_IN | none | warm low strings enter, soft shimmer on "amazes" (33.72) |
| S13 | 34.95-36.89 | We put fossils in halls. | FOOT | natural history museum hall, big fossil skeleton, dark | PUSH_IN | none | museum room tone, footsteps far |
| S14 | 36.89-39.29 | We put sharks behind glass. | FOOT | a big shark passing behind aquarium glass, visitors in front | PUSH_IN | none | tank ambience, glass thump on "glass" (38.42) |
| S15 | 39.29-44.96 | Wanting to see something wonderful up close is not a bad thing. It is very human. | ANIM | DpTankWindow with a great white passing; the small director steps up to the glass and puts a hand on it; warm light on his face | PUSH_IN slow (one continuous move) | none | warm bed, soft tank ambience, tiny breath on "human" (44.15) |
| S16 | 44.96-49.5 | But some things are wonderful because they are big, wild, and far away. | ANIM | the same open ocean as S08, the megalodon a speck far away, slow swell; ONE slow PULL_OUT until the speck is gone in the dark water; no text (the picture carries the line) | PULL_OUT (0.5 -> 0.3) | none | long low swell, bed drops toward near silence on "away" (48.83), then DIP_BLACK into p17 |

## FOOT slots (3 search keywords + fallback; modern stand-ins only, never fake megalodon footage)
- S02 (2.82-5.32): stacked crates of frozen fish on ice, cold storage. Keywords: frozen fish crates ice; fish market ice trays; cold storage fish boxes. Fallback: cold storage warehouse boxes.
- S06 (13.89-16.88): giant aquarium tank wall, visitors tiny in front of the glass. Keywords: giant aquarium tank visitors silhouette; largest aquarium window crowd; aquarium glass wall people. Fallback: aquarium visitors silhouette fish window.
- S09 (24.40-27.16): calm open ocean at dusk, empty horizon. Keywords: open ocean dusk horizon; calm sea sunset aerial; empty ocean horizon dark. Fallback: dark ocean waves.
- S13 (34.95-36.89): museum hall with big fossil skeletons, dark. Keywords: natural history museum fossil hall; museum fossil skeleton dark; prehistoric fossil museum display. Fallback: dark museum corridor with display cases.
- S14 (36.89-39.29): a big shark passing behind aquarium glass, visitors in front. Keywords: aquarium shark glass visitors; shark swimming past aquarium window; aquarium tunnel shark dark. Fallback: aquarium visitors silhouette fish window.
