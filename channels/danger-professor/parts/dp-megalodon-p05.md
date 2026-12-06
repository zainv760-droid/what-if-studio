# dp-megalodon-p05 — SHOT LIST (claude-C)
Voice: inbox/megalodon.mp3 4:30-5:38 (part file ~68 s). Numbers on screen: ABOUT 6 MILLION GALLONS (Georgia Aquarium) · MILLIONS OF GALLONS · 15 METERS. Hedges kept: ABOUT 6 MILLION GALLONS, ABOUT A SEMI TRAILER, and the closing card THIS PART IS REASONING, NOT A STUDY (nobody has tested a megalodon in a tank). Bathtub vs lake is a size picture, no new number.
No two TEXT cards back to back (S05 and S19 are far apart). No title card. Bus ghost uses the same DpGhostCompare as p02.
Times = start of first spoken word (words_raw.json); the cut lands 2 frames earlier (plan.py LEAD). 30 fps, 1920x1080. Script words copied exactly from words_raw.json (checked: all 188 words, in order).
Chips: only to point at names, species, measurements, numbers; max 2 per shot. Look = STYLE.md.
Mix (by seconds, ~68): ANIM ~57% · FOOT ~28% · DATA ~8% · TEXT/ICON ~7%. 19 shots. Mix note: the quiz cards push TEXT/ICON above 15% in p04; p05 is lighter on TEXT because its pictures (scale, hallway, bus ghost) do the talking.

| id | start-end (s) | script words (exact) | TYPE | on screen | camera | text / labels (*orange*) | sound cue |
|---|---|---|---|---|---|---|---|
| S01 | 0.43-3.03 | Here is the part I find wild. | ANIM | long aquarium hallway, the director seen small in the foreground looking toward the big tank | PUSH_IN (hallway push) | none | quiet room tone, bed starts |
| S02 | 3.03-5.45 | We are great at building tanks. | FOOT | a huge glass panel for a tank lifted by a crane, construction (we are great at building tanks) | PUSH_IN | none | crane clank, wind, soft bed |
| S03 | 5.45-9.57 | We are not so great at knowing what a wild hunter needs from one. | FOOT | a big shark circling inside an aquarium tank, turning at the glass (stand-in) | PUSH_IN | none | muffled water, low drone |
| S04 | 9.57-12.91 | That gap is where your job gets hard. | ANIM+LABEL | two columns with a gap between: left a solid column (built), right a dashed empty column (unknown); the director stands at the gap with a clipboard | PUSH_IN | chip TANKS (9.87), chip WHAT A HUNTER NEEDS (10.56) | soft tick per chip, bed drops lower at "hard" |
| S05 | 12.91-15.89 | Great, you say. At least we learned something. | TEXT | black card, two lines | PUSH_IN | GREAT, YOU SAY. / AT LEAST WE LEARNED *SOMETHING.* | light lift, word-in ticks |
| S06 | 15.89-22.46 | But here is the catch. Your shark is not a great white. It is far, far bigger. | ANIM+LABEL | a small great white in clear water; then the frame pulls out and a far bigger dark shape slides in behind it | PULL_OUT | chip GREAT WHITE (19.08), chip *YOUR SHARK* (21.44) | tension riser from "catch" (16.79), big low hit on "bigger" (21.44) |
| S07 | 22.46-28.51 | Whatever went wrong with the small ones, expect it to get bigger too. Much bigger. | ANIM | a tank with a small great white and little orange wall flashes (the problems); the shark grows into the megalodon and the same problems grow with it, filling the glass | PUSH_FAST on "Much bigger" (26.81) | none | rumble builds, hit on 26.81 |
| S08 | 28.51-30.82 | So let us talk about the tank. | FOOT | divers working inside a very large aquarium tank (stand-in for the big tank talk) | PUSH_IN | none | underwater ambience, bed calms |
| S09 | 30.82-35.56 | The biggest aquarium exhibit on Earth holds millions of gallons of water. | ANIM+LABEL | a giant tank window filling with water, tiny people silhouettes at its foot for scale | PUSH_IN | chip *MILLIONS OF GALLONS* (33.41) | water fill sound, soft tick on chip |
| S10 | 35.56-38.47 | The Georgia Aquarium holds about six million. | FOOT+LABEL | Georgia Aquarium style giant tank wall, whale shark and fish (stand-in), dark teal grade | PUSH_IN | chip GEORGIA AQUARIUM (36.19), chip *ABOUT 6 MILLION GALLONS* (37.38) | soft tick per chip, bed holds |
| S11 | 38.47-40.87 | That sounds like a lot, and it is. | FOOT | visitors tiny in front of a giant aquarium window, dark grade | PUSH_IN | none | crowd murmur, low bed |
| S12 | 40.87-45.99 | But compared to the ocean, it is tiny, like a bathtub next to a lake. | DATA | one scale picture: a tank window small in a big ocean, then it becomes a bathtub next to a vast dark lake; camera pulls out to show the size | PULL_OUT | chip BATHTUB (44.07), chip LAKE (45.11) | soft tick, water ripple, low swell |
| S13 | 45.99-48.15 | Now put your shark in it. | ANIM | the megalodon pushed into a tank window, nose and tail cut by the glass edges | PUSH_IN | none | heavy low hit, glass creak |
| S14 | 48.15-50.13 | A fifteen meter animal. | ANIM+LABEL | the megalodon side-on with a dimension line drawing along its whole length | PUSH_IN | chip *15 METERS* (48.40) | tick, soft measure ping |
| S15 | 50.13-54.60 | Longer than a city bus. About as long as a semi truck trailer. | ANIM+LABEL | the megalodon with a ghost city bus beside it, then the bus changes to a ghost semi truck trailer | PUSH_IN | tag CITY BUS (51.02), tag ABOUT A SEMI TRAILER (53.20) | tick per ghost, soft engine rumble |
| S16 | 54.60-59.37 | A tank can hold millions of gallons and still be shaped like a hallway. | FOOT | a long dark aquarium tunnel or corridor, glass tank along the walls (stand-in for hallway) | PUSH_IN (down the hall) | none | footsteps echo, water hum |
| S17 | 59.37-62.82 | And a shark that long needs room to turn around. | ANIM | top down: a long narrow tank, a long shark tries to turn and hits the walls; the walls flash orange | PUSH_IN | none | dull thuds on each wall hit |
| S18 | 62.82-65.79 | Nobody has tested this with a megalodon, of course, so | ANIM+LABEL | a dashed ghost megalodon in a tank and an empty checklist with a big question mark (nobody has tested this) | PUSH_IN | chip MEGALODON (64.41) | bed thins, one questioning note |
| S19 | 65.79-67.83 | this part is reasoning, not a study. | TEXT | black card, two lines, hedge kept | PUSH_IN | THIS PART IS / *REASONING,* NOT A STUDY. | near silence, low tone, bed fades to the part break |

## FOOT slots (3 search keywords + fallback; modern stand-ins only, never fake megalodon footage)
| shot | need | keywords | fallback |
|---|---|---|---|
| S02 | Huge glass or acrylic tank panel lifted by a crane, construction site, dark grade | aquarium tank construction; acrylic panel aquarium installation; crane lifting glass panel | construction crane lifting glass panel |
| S03 | A large shark circling inside an aquarium tank, turning at the glass (modern stand-in) | shark in aquarium tank; shark swimming aquarium glass; large shark tank dark | large fish circling aquarium tank |
| S08 | Divers working inside a very large aquarium tank, dark teal grade | aquarium divers cleaning large tank; diver inside big aquarium; aquarium staff diver tank | diver underwater feeding fish aquarium |
| S10 | Georgia Aquarium style giant tank wall with whale shark and fish (real place, real footage is fine), dark teal grade | Georgia Aquarium Atlanta; Georgia Aquarium Ocean Voyager tunnel; Georgia Aquarium whale shark tank | huge aquarium tank visitors silhouette |
| S11 | Visitors tiny in front of a giant aquarium window, dark grade | giant aquarium window visitors; largest aquarium tank wall people; aquarium glass wall people silhouette | aquarium visitors silhouette fish window |
| S16 | Long dark aquarium tunnel or corridor with glass tanks along the walls (stand-in for "a hallway") | aquarium tunnel corridor; long aquarium hallway tank; underwater tunnel aquarium walkway | dark museum corridor with display cases |
