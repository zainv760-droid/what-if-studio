# MUSE: Danger Professor — "dp-megalodon" ka final MP4 banao (poora kaam, ek hi file mein)

STATUS: **READY (manager ne 2026-12-07 ko saare 17 parts verify kiye)**. Script ke lafz har part mein exact match, `tsc` 0 errors, 83 footage slots tayyar.

Tum (Muse) PC par ho: internet, files, terminal, editor sab tumhare paas hai. Neeche ke steps ORDER se karo, koi step skip mat karna.
Video: "What if you had to keep a megalodon in an aquarium?" (17:36, 1920x1080, 30 fps). Voice-over repo mein pehle se tayyar hai. Animation ka code tayyar hai. Tumhara kaam: footage lagana, render karna, parts jodna, sound (music + SFX) lagana, aur final MP4 dena.
Look/rules: channels/danger-professor/STYLE.md, EDIT.md, SOUND.md. Script ke lafz aur shot timings KABHI mat badalna (timings voice se bane hain).

## Step 0: tools check
Node.js 18+, Python 3, Git, ffmpeg (`node -v`, `python --version`, `git --version`, `ffmpeg -version`). Jo missing ho install karo. Git Bash use karo.

## Step 1: repo lo
```
git clone https://github.com/zainv760-droid/what-if-studio.git
cd what-if-studio
bash setup.sh
```
Repo pehle se hai to: `cd what-if-studio && git pull`.

## Step 2: footage download karo (83 clips, kul about 254 sec)
Har clip yahan save hogi: `studio/public/footage/dp-megalodon-pNN/<shot id>.mp4`, e.g. `studio/public/footage/dp-megalodon-p01/S02.mp4`. File ka naam bilkul shot id (S02, S03 ...), kyunki system isi naam se dhoondta hai.
- Neeche "Footage slots" table mein har slot ke liye: need, 3 search keywords, fallback aur in-out (part clock, second) likha hai. Pehle keywords, na mile to fallback.
- Sirf free sources: Pexels, Pixabay, Videvo, Wikimedia Commons, NASA. 1920x1080 ya bari, landscape, bina watermark, audio ki zaroorat nahi.
- Clip slot ke `seconds` se kam se kam 1 second lambi ho (aur 4 sec se chhoti ho to bhi chalegi agar slot chhota ho). Trim: `ffmpeg -ss 0 -t 6 -i in.mp4 -c:v libx264 -pix_fmt yuv420p -an out.mp4`
- Dark, moody clips chuno (look dark teal/blue hai). Bahut chamakdar clip ho to editor mein halka dark kar do.
- Modern stand-ins hi (aquarium, great white, whale shark, museum, trucks, storms...). **Megalodon ka nakli footage ya movie clips KABHI nahi.**
- Ek hi clip kai slots mein chal sakti hai (copy karke har shot id ke naam se rakho). Pehle har part ke slot dekh lo, taake ek hi search se kai slots bharein.

## Step 3: footage register karo aur check karo
```
python scripts/footage.py scan
for p in 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17; do echo "== p$p"; python scripts/footage.py status dp-megalodon-p$p; done
```
Har slot ke aage `OK` aana chahiye. `MISSING` aaye to Step 2 dobara. MISSING ke saath render mat karna.

## Step 4: credits likho
Har clip ka asli author/source ek file `channels/danger-professor/muse/megalodon-credits.txt` mein likho (part, shot id, author, site, link). Ye YouTube description ke liye hai. Agar `studio/src/episodes/dp-megalodon-pNN/footage.json` mein `credit` field hai to bhi bharo.

## Step 5: har part ko render + master karo (17 parts)
```
cd studio
for p in 01 02 03 04 05 06 07 08 09 10 11 12 13 14 15 16 17; do python ../scripts/master.py dp-megalodon-p$p --concurrency 4; done
```
Har part ki final file: `studio/out/dp-megalodon-pNN/dp-megalodon-pNN-final.mp4` (voice -14 LUFS par). "browser" ka error aaye to `REMOTION_BROWSER` ko chrome.exe ke path par set karo. Ek part fail ho to sirf wahi dobara chalao, aur part number + shot id owner ko batao.

## Step 6: har part dekho (zaroori)
- Koi placeholder (blue "FOOTAGE" dabba) nahi dikhna chahiye.
- Text cards: lafz voice ke saath ek ek karke aayen, padhne mein aasaan, orange word sahi ho. Khaaskar p01 (title card, WHAT IF... around 18.6 s), p04 (quiz card, jawab "ABOUT 6 MONTHS" orange), p13 S01 (lamba card), p15 (KNOW/THINK/ARGUE cards), p16 S03 ("WHAT IS?"), p17 (SOME ANIMALS... BIGGER *OCEAN.* aur aakhri CTA card). Yeh sab pehli baar render ho rahe hain, timing ko aankh se dekhna zaroori hai.
- Bus-garage (p01, p11, p17) ek jaisa lage. Nicole ka route (p06, p14, p17) ek jaisa lage.
- Koi shot bug ho (kata hua, galat position, text overlap) to part + shot id + screenshot owner ko do. Code khud tabhi badlo agar bilkul chhota fix ho, aur commit message mein likho.

## Step 7: 17 parts jodo
```
python ../scripts/concat_parts.py dp-megalodon
```
Output: `studio/out/dp-megalodon/dp-megalodon-full.mp4` (abhi sirf voice hai, music/SFX nahi). Total lambai about 17:36-17:37 honi chahiye. Joins par awaaz ya tasveer mein koi jhatka nahi.

## Step 8: sound (music + SFX), ElevenLabs se
Tumhare paas ElevenLabs ka plan hai (Music + Sound Effects). Prompts `channels/danger-professor/SOUND.md` mein hain, aur har part ke sound cues neeche "Sound cue summary" mein (poora cue column `channels/danger-professor/parts/dp-megalodon-pNN.md` mein). Karna ye hai:
1. SOUND.md ke prompts se: dark cinematic music bed (loop), reveal riser, silence-drop boom, intro sting (0:00) aur outro sting (aakhir), aur SFX (whoosh, text tick, footstep thud, distant roar, bone crack, heartbeat, wind, rumble waghera).
2. Apne editor mein `dp-megalodon-full.mp4` par lagao: voice SAB SE UPAR (voice ka level mat badlo), music voice se 18-22 dB neeche, silence waale lamhon mein halka upar, ambience -30 dB se neeche, SFX cues ki jagah par.
3. Kisi SFX ya music ko voice ke upar mat chadhne do.
4. Final export: 1920x1080, 30 fps, true peak -1 dBTP se neeche, loudness -14 LUFS ke qareeb (`ffmpeg -i final.mp4 -af ebur128=peak=true -f null -` se check).
Final file: `dp-megalodon-final.mp4`.

## Step 9: aakhri check
- Lambai about 17:36-17:37, 1920x1080. Awaaz saaf, music kabhi voice ko nahi dabaye, intro/outro sting maujood.
- Video ke shuru mein pehle 8 second tez (4-5 visuals), phir title card; aakhir mein sign-off aur comment CTA card.
- Koi black gap ya freeze joins par nahi.
Final mp4 owner ko do aur bata do file kahan rakhi hai. Credits file bhi.

## Step 10: GitHub par save (optional)
Sirf code/credits ka badlav push karo (mp4 aur footage push NAHI karni): `git add -A && git commit -m "[muse] dp-megalodon: credits/fixes" && git push`.

## Slots ka khulasa
17 parts, 83 slots: p01 7, p02 5, p03 6, p04 6, p05 6, p06 5, p07 3, p08 5, p09 3, p10 6, p11 4, p12 4, p13 5, p14 5, p15 3, p16 5, p17 5.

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
| p02 | S01 | FOOT | Dark ocean at dusk, a shark fin cutting the surface, movie mood (modern stand-in) | shark fin dark water surface; shark fin ocean dusk; dark stormy sea shark silhouette | dark ocean waves at dusk | 0.36-3.28 | dark teal grade, vignette, slow PUSH_IN |
| p02 | S05 | FOOT | Giant aquarium hall, huge tank wall, visitors tiny in front of the glass, dark grade | giant aquarium tank wall visitors; largest aquarium hall tunnel; aquarium glass wall people silhouette | aquarium visitors silhouette fish window | 9.25-11.91 | dark teal grade, vignette, slow PUSH_IN |
| p02 | S08 | FOOT | Large fossil shark tooth macro close-up, slowly turning, dark background (modern stand-in) | fossil shark tooth macro; giant shark tooth fossil hand; shark tooth fossil museum close up | fossil teeth museum display case | 18.71-20.50 | dark teal grade, vignette, slow PUSH_IN |
| p02 | S12 | FOOT | Natural history museum hall with old fossil skeletons and shark jaw displays, dark moody grade | natural history museum fossil hall; museum fossil skeleton dark; prehistoric fossil museum display | dark museum corridor with display cases | 29.96-33.11 | dark teal grade, vignette, slow PUSH_IN |
| p02 | S16 | FOOT | Big semi truck with a long trailer driving on a highway, side-on, dark teal grade | semi truck trailer highway; long haul truck side view; big rig truck driving | freight trailer parked at a depot | 43.93-47.25 | dark teal grade, vignette, slow PUSH_IN |
| p03 | S02 | FOOT | Old cabinet of curiosities, dusty drawers of rocks and fossils, dark warm moody light | old fossil collection dusty drawer; cabinet of curiosities fossils; antique rock collection shelf | museum storage shelves fossils | 1.84-4.14 | dark teal grade, vignette, slow PUSH_IN |
| p03 | S04 | FOOT | Hands brushing soil off small fossils in the ground at a dig site or cliff, earthy dark grade | fossil dig hands brushing soil; paleontologist excavation brush; fossil found in rock cliff | archaeology dig site soil close up | 6.23-9.56 | dark teal grade, vignette, slow PUSH_IN |
| p03 | S06 | FOOT | Old handwritten book pages and manuscript by candlelight, slow dark push (stand-in for a 1600s study) | old book manuscript candlelight; antique handwritten pages dark; vintage book pages close up | old library shelves candlelit | 10.70-12.88 | dark teal grade, vignette, slow PUSH_IN |
| p03 | S14 | FOOT | Dry dusty ground, a brush sweeping an empty excavation bed, nothing left, dark grade | empty dusty excavation brush; dry cracked ground dust close up; desert sand dust wind dark | dust particles drifting dark background | 37.27-40.51 | dark teal grade, vignette, slow PUSH_IN |
| p03 | S17 | FOOT | Coin held between fingers over a palm, macro, dark moody grade | coin fingers macro dark; hand holding coin close up; coins falling slow motion dark | stack of coins close up | 49.12-52.20 | dark teal grade, vignette, slow PUSH_IN |
| p03 | S19 | FOOT | Real great white shark swimming in open water, dark teal grade | great white shark underwater; great white shark swimming; shark open ocean dark | any large shark underwater, dark | 55.96-59.64 | dark teal grade, vignette, slow PUSH_IN |
| p04 | S02 | FOOT | Empty aquarium tank, no fish, cold light through the glass, dark grade ("many of those attempts failed") | empty aquarium tank; aquarium tank drained empty; empty fish tank glass dark | dark aquarium glass corridor | 3.47-5.57 | dark teal grade, vignette, slow PUSH_IN |
| p04 | S03 | FOOT | California coast bay at dusk, waves on rocks (Monterey Bay stand-in, no fake footage). Chip MONTEREY BAY / CALIFORNIA is drawn over it by the animation code | monterey bay california coast; california coast ocean dusk aerial; monterey bay waves rocks | california coastline waves | 5.57-9.47 | dark teal grade, vignette, slow PUSH_IN |
| p04 | S09 | FOOT | A great white shark swimming away into open blue water, camera follows (real great white is fine here) | great white shark swimming away; shark swimming open ocean blue; shark underwater dark teal | any large shark underwater, dark | 31.73-34.27 | dark teal grade, vignette, slow PUSH_IN |
| p04 | S10 | FOOT | A visitor silhouette standing at aquarium glass, quiet moment, dark grade | person watching aquarium glass; aquarium visitor silhouette tank; child looking at fish tank | aquarium visitors silhouette fish window | 34.27-36.30 | dark teal grade, vignette, slow PUSH_IN |
| p04 | S12 | FOOT | Crowd of visitors in front of a big aquarium window, backs to camera, dark grade | aquarium visitors crowd tank; tourists aquarium big window; people watching shark tank aquarium | aquarium visitors silhouette fish window | 44.13-48.67 | dark teal grade, vignette, slow PUSH_IN |
| p04 | S15 | FOOT | Real great white shark swimming steadily in open water, dark teal grade ("they need to keep swimming") | great white shark underwater; great white shark swimming; shark open ocean dark | any large shark underwater, dark | 54.63-57.17 | dark teal grade, vignette, slow PUSH_IN |
| p05 | S02 | FOOT | Huge glass or acrylic tank panel lifted by a crane, construction site, dark grade ("we are great at building tanks") | aquarium tank construction; acrylic panel aquarium installation; crane lifting glass panel | construction crane lifting glass panel | 2.97-5.37 | dark teal grade, vignette, slow PUSH_IN |
| p05 | S03 | FOOT | A large shark circling inside an aquarium tank, turning at the glass (modern stand-in) | shark in aquarium tank; shark swimming aquarium glass; large shark tank dark | large fish circling aquarium tank | 5.37-9.50 | dark teal grade, vignette, slow PUSH_IN |
| p05 | S08 | FOOT | Divers working inside a very large aquarium tank, dark teal grade | aquarium divers cleaning large tank; diver inside big aquarium; aquarium staff diver tank | diver underwater feeding fish aquarium | 28.43-30.73 | dark teal grade, vignette, slow PUSH_IN |
| p05 | S10 | FOOT | Georgia Aquarium style giant tank wall with whale shark and fish (real place, real footage is fine), dark teal grade. Chips GEORGIA AQUARIUM / ABOUT 6 MILLION GALLONS are drawn over it by the animation code | Georgia Aquarium Atlanta; Georgia Aquarium Ocean Voyager tunnel; Georgia Aquarium whale shark tank | huge aquarium tank visitors silhouette | 35.50-38.40 | dark teal grade, vignette, slow PUSH_IN |
| p05 | S11 | FOOT | Visitors tiny in front of a giant aquarium window, dark grade | giant aquarium window visitors; largest aquarium tank wall people; aquarium glass wall people silhouette | aquarium visitors silhouette fish window | 38.40-40.80 | dark teal grade, vignette, slow PUSH_IN |
| p05 | S16 | FOOT | Long dark aquarium tunnel or corridor with glass tanks along the walls (stand-in for "a hallway"), slow push down the hall | aquarium tunnel corridor; long aquarium hallway tank; underwater tunnel aquarium walkway | dark museum corridor with display cases | 54.53-59.30 | dark teal grade, vignette, slow PUSH_IN |
| p06 | S02 | FOOT | Giant aquarium tank with a big fish (the "some aquariums already keep a giant" beat), visitors tiny in front of the glass, dark grade | giant aquarium tank visitors; large aquarium window crowd; aquarium glass wall people | aquarium visitors silhouette fish window | 2.23-4.60 | dark teal grade, vignette, slow PUSH_IN |
| p06 | S04 | FOOT | Whale shark in an aquarium tank, visitors in front of the glass (real whale shark footage is right here) | whale shark aquarium tank; whale shark Georgia Aquarium; whale shark swimming tank visitors | any very large fish in a big aquarium tank | 9.90-12.13 | dark teal grade, vignette, slow PUSH_IN |
| p06 | S06 | FOOT | Calm diver swimming beside a whale shark, or a whale shark feeding with its mouth open in plankton-rich water (gentle filter feeder) | diver swimming with whale shark; whale shark feeding plankton; whale shark underwater slow | manta ray or basking shark feeding underwater | 16.23-21.17 | dark teal grade, vignette, slow PUSH_IN |
| p06 | S13 | FOOT | Wide open ocean from above, vast empty water, one small dark shape ("one shark, on one trip") | open ocean aerial shark; aerial view shark ocean; drone ocean wide dark water | dark ocean waves aerial | 48.30-51.60 | dark teal grade, vignette, slow PUSH_IN (PULL_OUT feel: start zoomed 114%, ease out to 100%) |
| p06 | S14 | FOOT | Real great white shark swimming steadily in open water (modern stand-in is correct: the line is about the great white) | great white shark swimming open ocean; great white shark underwater dark; great white shark cruising | any large shark swimming underwater, dark | 51.60-55.53 | dark teal grade, vignette, slow PUSH_IN |
| p07 | S01 | FOOT | A huge aquarium tank being built: giant glass panels lifted by cranes, workers, scaffolding ("say the tank is built") | aquarium construction glass panel crane; giant acrylic panel installation; large aquarium tank construction | construction site crane lifting glass panel | 0.00-4.20 | dark teal grade, vignette, slow PUSH_IN |
| p07 | S03 | FOOT | Breakfast table in a kitchen: eggs, toast, cereal, coffee ("let us talk about breakfast") | breakfast table eggs toast kitchen; family breakfast table morning; breakfast cooking eggs pan | cereal bowl and coffee on a table | 10.03-12.13 | dark teal grade, vignette, slow PUSH_IN |
| p07 | S10 | FOOT | A large whale swimming underwater, side view (prey of the megalodon, "what did it eat?"; modern stand-in) | humpback whale underwater swimming; whale swimming deep blue; whale tail ocean dark | whale watching ocean surface blow | 35.13-38.33 | dark teal grade, vignette, slow PUSH_IN |
| p08 | S02 | FOOT | Aquarium keeper tossing small fish and squid from a bucket into a big tank at feeding time ("Aquariums feed their animals fish") | aquarium feeding time fish bucket; aquarium keeper feeding fish squid; fish being fed in tank | fish swimming in aquarium tank dark | 2.33-5.73 | dark teal grade, vignette, slow PUSH_IN |
| p08 | S07 | FOOT | Fish market worker with trays of fish, then walking away from a loading dock ("your fish supplier would quit") | fish market worker trays loading dock; seafood delivery crates unloading; worker walking away warehouse | empty cold storage warehouse | 19.57-22.73 | dark teal grade, vignette, slow PUSH_IN |
| p08 | S14 | FOOT | Delivery driver hands over a clipboard and a person signs for a delivery at a loading dock ("sign for that delivery") | delivery driver clipboard signature; signing for package delivery; loading dock delivery truck | package delivered at a door | 44.67-48.03 | dark teal grade, vignette, slow PUSH_IN |
| p08 | S15 | FOOT | Hands counting banknotes, or donors at a fundraising dinner ("money you can raise") | counting money hands dark; fundraising gala donors; stack of banknotes close up | coins pouring into a jar | 48.03-51.53 | dark teal grade, vignette, slow PUSH_IN |
| p08 | S18 | FOOT | Slow first-person walk through a dark aquarium tunnel with tanks glowing on both sides ("walk through your aquarium") | aquarium tunnel walking first person; dark aquarium corridor tanks; aquarium hallway walk | aquarium visitors silhouette fish window | 57.60-60.97 | dark teal grade, vignette, slow PUSH_IN |
| p09 | S07 | FOOT | A shark gliding low over a sandy seabed near fish, hunting (modern stand-in; "helps sharks find food") | shark hunting fish underwater; shark swimming seabed sand; reef shark hunting | fish school underwater dark | 21.17-24.93 | dark teal grade, vignette, slow PUSH_IN |
| p09 | S10 | FOOT | A great white circling slowly in a big aquarium tank, side view, glass edge in frame ("hard to keep") | great white shark aquarium tank; shark swimming aquarium glass; large shark aquarium tunnel | large shark in aquarium tunnel dark | 35.07-40.33 | dark teal grade, vignette, slow PUSH_IN |
| p09 | S13 | FOOT | A tray or drawer of large fossil shark teeth in a museum collection ("we know it mostly from teeth"; no fake megalodon footage) | fossil shark teeth museum drawer; shark teeth collection tray; hand sorting fossil teeth | museum shark teeth display case | 46.77-50.80 | dark teal grade, vignette, slow PUSH_IN |
| p10 | S02 | FOOT | Loud industrial pump room: big pumps, pipes, humming machinery, dark moody grade. | industrial pump room machinery; water treatment plant pumps pipes; factory machine room noisy | control room panels with blinking lights | 4.97-9.07 | dark teal grade, vignette, slow PUSH_IN |
| p10 | S05 | FOOT | Engineer inspecting a machine or holding plans, hands on equipment, dark moody grade. | engineer inspecting machinery; technician checking industrial pump; engineer blueprints factory floor | hands tightening a bolt close up | 13.60-15.17 | dark teal grade, vignette, slow PUSH_IN |
| p10 | S07 | FOOT | Clean modern machinery running smoothly, sleek equipment, dark moody grade. | modern industrial machine clean; electric motor machine running; new pump equipment installation | clean data center server room | 18.27-21.00 | dark teal grade, vignette, slow PUSH_IN |
| p10 | S08 | FOOT | Team of engineers at a laptop or whiteboard, problem solving, dark moody grade. | engineers team meeting laptop; engineers whiteboard planning; technicians discussing blueprint | scientists working at lab computers | 21.00-24.23 | dark teal grade, vignette, slow PUSH_IN |
| p10 | S12 | FOOT | Dark deep ocean, light fading to blue-black, mysterious mood. | deep ocean dark blue underwater; underwater light rays dark; dark ocean water mysterious | dark water surface at night | 36.97-40.40 | dark teal grade, vignette, slow PUSH_IN |
| p10 | S15 | FOOT | Fast tuna or big fish swimming underwater (warm-bodied stand-in, no fake megalodon), dark teal grade. | bluefin tuna swimming underwater; tuna school underwater; mako shark swimming | large fish swimming underwater dark | 47.27-50.40 | dark teal grade, vignette, slow PUSH_IN |
| p11 | S05 | FOOT | Real great white shark swimming steadily in open water (real footage is right here), dark teal grade. Chip GREAT WHITE is drawn over it by the animation code. | great white shark underwater; great white shark swimming; shark open ocean dark | any large shark underwater, dark | 11.77-15.73 | dark teal grade, vignette, slow PUSH_IN |
| p11 | S07 | FOOT | Scientists examining fossils or bones in a lab and talking, dark moody grade. | paleontologist examining fossil lab; scientists discussing fossil bones; museum scientists shark fossil | museum worker with fossil display | 17.10-21.27 | dark teal grade, vignette, slow PUSH_IN |
| p11 | S08 | FOOT | Fossil shark teeth and vertebrae in a museum case, slow slide, dark background. | fossil shark teeth museum case; megalodon tooth fossil close up; fossil vertebrae museum display | museum display case close up | 21.27-25.17 | dark teal grade, vignette, slow PUSH_IN |
| p11 | S11 | FOOT | Shark swimming steadily in open blue water, camera follows (never fake megalodon footage), dark teal grade. | tiger shark swimming open ocean; reef shark cruising underwater; shark swimming steadily blue | ocean current underwater blue | 29.50-32.40 | dark teal grade, vignette, slow PUSH_IN |
| p12 | S04 | FOOT | Giant aquarium glass wall, visitors tiny in front, dark grade. | giant aquarium tank wall visitors; aquarium glass wall people silhouette; largest aquarium window crowd | aquarium visitors silhouette fish window | 10.17-13.13 | dark teal grade, vignette, slow PUSH_IN |
| p12 | S08 | FOOT | Fishing boat hauling nets or a harbour crane over water, dark teal grade. | fishing trawler hauling net; harbour crane lifting over water; boat crane at sea | dark ocean waves with a ship | 24.00-25.80 | dark teal grade, vignette, slow PUSH_IN |
| p12 | S12 | FOOT | Real great white shark swimming steadily in open water. | great white shark underwater; great white shark swimming; shark open ocean dark | any large shark underwater, dark | 35.03-39.07 | dark teal grade, vignette, slow PUSH_IN |
| p12 | S13 | FOOT | California coast bay at dusk, waves on rocks (Monterey Bay stand-in). | monterey bay california coast; california coast ocean dusk aerial; monterey bay waves rocks | california coastline waves | 39.07-41.90 | dark teal grade, vignette, slow PUSH_IN |
| p13 | S02 | FOOT | Big tanker truck on a highway, side-on, dark teal. | tanker truck highway; semi truck trailer highway; big rig truck driving | freight trailer parked at a depot | 4.97-7.70 | dark teal grade, vignette, slow PUSH_IN |
| p13 | S06 | FOOT | Truck driver climbing down from a cab and walking away in the evening. | truck driver leaving cab; truck driver walking away night; semi truck parked evening | heavy truck parked at night | 19.67-22.83 | dark teal grade, vignette, slow PUSH_IN |
| p13 | S08 | FOOT | Wild animal being caught and loaded into a transport crate (stand-in, not a shark). | wildlife capture transport crate; animal relocation rescue; tranquilized animal loaded truck | wildlife rescue team with net | 24.73-29.17 | dark teal grade, vignette, slow PUSH_IN |
| p13 | S13 | FOOT | Heavy harbour crane lifting a huge load. | harbour crane lifting heavy load; port crane container; heavy lift crane construction | crane lifting glass panel | 43.67-46.07 | dark teal grade, vignette, slow PUSH_IN |
| p13 | S15 | FOOT | Crowd clapping and cheering in front of a big aquarium window or a dark stage. | crowd cheering clapping; audience applauding dark; aquarium visitors crowd tank | aquarium visitors silhouette fish window | 47.73-49.27 | dark teal grade, vignette, slow PUSH_IN |
| p14 | S03 | FOOT | Open ocean from above, waves and swell rolling (real waves, real tides). | ocean waves aerial drone; open sea swell waves; ocean tide rolling waves | dark ocean waves | 7.53-11.43 | dark teal grade, vignette, slow PUSH_IN |
| p14 | S09 | FOOT | Crates and trays of fish on ice, fish market or loading dock (the food bill). | fish market crates; frozen fish trays warehouse; fish on ice trays | fish on ice | 30.00-32.80 | dark teal grade, vignette, slow PUSH_IN |
| p14 | S11 | FOOT | Supply or fishing boat pushing through rough grey sea (bringing the meals in any weather). | supply boat at sea waves; fishing boat rough sea; fish farm feeding boat | ship in rough sea | 35.20-39.40 | dark teal grade, vignette, slow PUSH_IN |
| p14 | S12 | FOOT | Storm at sea, big waves under dark clouds. | ocean storm waves; storm at sea ship; stormy sea waves crashing | dark storm clouds over sea | 39.40-41.90 | dark teal grade, vignette, PUSH_FAST |
| p14 | S16 | FOOT | Modern marine animals underwater (orca, whale, dolphins) = the animals have changed. | orca underwater; humpback whale swimming; dolphins underwater | whale tail | 53.80-55.80 | dark teal grade, vignette, slow PUSH_IN |
| p15 | S07 | FOOT | Whale skeleton or whale bones in a museum hall (bite marks on whale bones). | whale skeleton museum; whale bones museum hall; blue whale skeleton hanging | museum skeleton | 21.33-24.90 | dark teal grade, vignette, slow PUSH_IN |
| p15 | S08 | FOOT | A great white shark in a big aquarium tank, glass edge in frame (great whites are hard to keep). | great white shark aquarium; shark tank aquarium large; shark swimming aquarium glass | shark in aquarium tunnel | 24.90-28.03 | dark teal grade, vignette, slow PUSH_IN |
| p15 | S09 | FOOT | A DNA lab: pipette, sequencer, test tubes. Generic stand-in only (no megalodon DNA exists, show no fossil). | DNA sequencing lab; scientist pipette dna; laboratory test tubes | lab microscope | 28.03-31.17 | dark teal grade, vignette, slow PUSH_IN |
| p16 | S02 | FOOT | stacked crates of frozen fish on ice, cold storage | frozen fish crates ice; fish market ice trays; cold storage fish boxes | cold storage warehouse boxes | 2.77-5.27 | dark teal grade, vignette, slow PUSH_IN |
| p16 | S06 | FOOT | giant aquarium tank wall, visitors tiny in front of the glass | giant aquarium tank visitors silhouette; largest aquarium window crowd; aquarium glass wall people | aquarium visitors silhouette fish window | 13.83-16.80 | dark teal grade, vignette, slow PUSH_IN |
| p16 | S09 | FOOT | calm open ocean at dusk, empty horizon | open ocean dusk horizon; calm sea sunset aerial; empty ocean horizon dark | dark ocean waves | 24.33-27.10 | dark teal grade, vignette, slow PUSH_IN |
| p16 | S13 | FOOT | museum hall with big fossil skeletons, dark | natural history museum fossil hall; museum fossil skeleton dark; prehistoric fossil museum display | dark museum corridor with display cases | 34.87-36.83 | dark teal grade, vignette, slow PUSH_IN |
| p16 | S14 | FOOT | a big shark passing behind aquarium glass, visitors in front | aquarium shark glass visitors; shark swimming past aquarium window; aquarium tunnel shark dark | aquarium visitors silhouette fish window | 36.83-39.23 | dark teal grade, vignette, slow PUSH_IN |
| p17 | S01 | FOOT | dark open water at night, a fin-like shape far off (shark-movie mood from modern stand-ins, no film clip) | dark ocean surface night; shark fin silhouette water dark; murky underwater dark blue | dark ocean waves | 0.00-2.70 | dark teal grade, vignette, slow PUSH_IN |
| p17 | S04 | FOOT | a grown-up face lit blue by a screen in a dark room (TV glow), no brand, no film frame | watching tv dark room glow; face lit by screen dark; person watching screen silhouette | dark room blue screen light | 8.77-11.60 | dark teal grade, vignette, slow PUSH_IN |
| p17 | S10 | FOOT | a real great white swimming steadily in open blue water, camera follows (Nicole line: "She had the whole ocean"); modern stand-in, never fake megalodon footage | great white shark swimming open ocean; shark cruising blue water; great white underwater blue | shark swimming blue water | 31.60-34.57 | dark teal grade, vignette, slow PUSH_IN |
| p17 | S14 | FOOT | deep blue water with sun rays, slowly rising light, no animal (the garage dissolves into water) | underwater sun rays deep blue; ocean light rays depth; blue water god rays | dark blue water particles | 42.87-44.73 | dark teal grade, vignette, slow PUSH_IN |
| p17 | S18 | FOOT | a hand on aquarium glass with a big shark gliding behind, the hand lifts away on "hands out of the tank" | hand on aquarium glass shark; child hand touching aquarium glass; aquarium visitor shark glass silhouette | aquarium glass reflections dark | 56.67-60.00 | dark teal grade, vignette, slow PUSH_IN |


## Sound cue summary (parts ke Claudes jodte hain)
### p01 (0:00-1:16), full cue column is in channels/danger-professor/parts/dp-megalodon-p01.md
Footage slot id = `<slug>/<shot>` -> file `public/footage/dp-megalodon-p01/<shot>.mp4`, then `python scripts/footage.py scan`. Slots listed in studio/src/episodes/dp-megalodon-p01/footage.json.
- Bed: dark documentary drone from 0:00; near-silence on the number (0:00), on "two thousand" (0:09) and on "what is?" (0:45)
- Hits: sub-boom 0:00 "100,000"; reveal swell into boom 0:05 "megalodon"; lock clunk 0:17 "Forever."; single deep boom + long tail 0:45 "what is?"
- Title card 0:18.6: intro sting (Muse picks) + soft word-in ticks (11 words, 0:19-0:20.5)
- Garage block 0:21-0:36: engine hum, tyre squeal on corners, dull thud on every wall hit, tube-light buzz; creature growl swell 0:33 "alive", stretch creak 0:34-0:35
- Questions 0:49-1:05: soft word-in tick per chip (FIRST / SECOND / THIRD), glass tap 0:53, sonar ping 0:55, underwater muffle + heartbeat 1:01-1:05 (goes quiet on "hear")
- End 1:14: music resolves, short sting on "it." (outro-style, shorter)

### p02 (1:16-2:13), full cue column is in channels/danger-professor/parts/dp-megalodon-p02.md
Slots in studio/src/episodes/dp-megalodon-p02/footage.json (S01, S05, S08, S12, S16 -> `public/footage/dp-megalodon-p02/<shot>.mp4`, then `python scripts/footage.py scan`).
- Bed: low drone from 0:00, soft whoosh on the first cut; hall ambience (footsteps on tile, far water rumble) 0:03-0:12, crowd murmur far away 0:09
- Hits: office hum then heavy thud + dull table rattle when the tooth lands ~0:14.8; sub hit on MEGALODON (0:18, text card) and on "big tooth" (0:22); soft tick when the 7 INCHES line draws (0:26.8); whoosh on ghost hand (0:29)
- 0:30-0:37: quiet museum ambience, low strings start; sonar ping on each timeline mark (23 MILLION / 3.5 MILLION)
- 0:37-0:38.9: sub hit on SIZE, 0.3 s near-silence; reveal swell + bubbles ambience under the full-length shark (0:39-0:44)
- 0:44-0:47: truck rumble, whoosh on cut; 0:47-0:51 whoosh on ghost bus, low drone; heavy low hit on "tens of tons" (0:53), drone resolves into p03
- Word-in ticks on text cards S03 (LET ME EXPLAIN YOUR JOB), S07 (WE WANT A MEGALODON), S14 (NOW THE SIZE)

### p03 (2:13-3:20), full cue column is in channels/danger-professor/parts/dp-megalodon-p03.md
Slots in studio/src/episodes/dp-megalodon-p03/footage.json (S02, S04, S06, S14, S17, S19 -> `public/footage/dp-megalodon-p03/<shot>.mp4`, then `python scripts/footage.py scan`).
- Light musical lift on HERE IS A FUN FACT (0:00-0:02); old-room tone + dry paper rustle 0:02-0:04; wind and soft digging 0:06-0:09; two soft hits on TONGUE STONES (0:09.6 / 0:09.9)
- 0:11-0:13: paper rustle, candle crackle, low strings start; 0:13-0:17: quiet bed, soft whoosh when the shark outline draws
- 0:17 BE HONEST card: music thins out to near silence; 0:19-0:21: shark sound fades, long low tone as megalodon dissolves
- 0:21-0:29: soft rising tone during the shark-to-cell zoom, heartbeat-like pulse, page flutter and soft crumble on "falls apart" (0:27)
- 0:29-0:34: soft tick as the decay curve draws, sonar ping on the ABOUT 521 YEARS marker (0:31), small glassy snaps on the helix (0:34-0:37)
- 0:37-0:40.5: wind, long low tone, silence-drop on "left"; 0:40.5 THOUGHT EXPERIMENT card: word ticks, sub hit on WHAT IF
- 0:44-0:49 office hum, one dull paper thud (boss shrug); 0:49 coin ring + whoosh; 0:56-0:65 tension riser builds (low strings, bubbles ambience), glass tap + muffled water at 1:02, riser peaks
- 1:05.5 "So here is what happened": riser cuts to silence, one deep boom, then p04

### p04 (3:20-4:30), full cue column is in channels/danger-professor/parts/dp-megalodon-p04.md
Slots in studio/src/episodes/dp-megalodon-p04/footage.json (S02, S03, S09, S10, S12, S15 -> `public/footage/dp-megalodon-p04/<shot>.mp4`, then `python scripts/footage.py scan`).
- Bed: low water bed from 0:00, soft glass tap and bubbles under the first tank (0:00-0:03.5); room tone and cold echo on the empty tank, bed dips (0:03.5-0:05.6); surf and distant gulls with a soft whoosh on the MONTEREY BAY chip (0:07.5)
- 0:09.5-0:14.5 calm bed, slow day/night pulse, gate slide + soft whoosh on "let them go" (0:13.1); 0:14.6-0:20.6 near silence, one questioning note under the question mark
- Quiz 0:20.6-0:26: bed thins, one soft word-in tick per row (rows at 0:21.2 / 0:22.5 / 0:24.3); 0:26.6 lock clunk on "in" ("Lock it in.")
- 0:29.7 soft reveal hit on the orange ABOUT 6 MONTHS row, bed returns; 0:31.8-0:36 open-water ambience, bed lifts, then near silence and low room tone on "Think about what that means"
- 0:36.4-0:44 slow low strings, ring tick as the half-year ring fills, gate glow soft chime at 0:43; 0:44-0:48.7 crowd murmur, low bed
- 0:48.7 SO WHY WAS IT HARD? card: near silence, word-in ticks, one low tone; 0:51-0:54.7 soft tick per marker (1 at 0:51, 2 at 0:52.2); 0:54.6-0:57.2 steady water rush
- 0:58.4 dull glass thud on "walls"; 0:59-1:02.6 sonar-like pulse, thin electric hum; 1:03-1:08.5 soft tick, tiny electric crackle, gentle tap on 1:07; 1:08.5-1:10 bed swells then fades for the part break

### p05 (4:30-5:38), full cue column is in channels/danger-professor/parts/dp-megalodon-p05.md
Slots in studio/src/episodes/dp-megalodon-p05/footage.json (S02, S03, S08, S10, S11, S16 -> `public/footage/dp-megalodon-p05/<shot>.mp4`, then `python scripts/footage.py scan`).
- Bed: quiet room tone, bed starts under the hallway (0:00-0:03); crane clank and wind (0:03-0:05.4); muffled water and low drone under the circling shark (0:05.4-0:09.6)
- 0:09.6-0:12.9 soft tick per chip (TANKS / WHAT A HUNTER NEEDS), bed drops lower on "hard"; 0:12.9-0:15.9 card: light lift and word-in ticks
- 0:15.9-0:22.5 tension riser from "catch" (0:16.8), big low hit on "bigger" (0:21.4); 0:22.5-0:28.5 rumble builds, hit on "Much bigger" (0:26.8)
- 0:28.5-0:30.8 underwater ambience, bed calms; 0:30.8-0:35.6 water fill sound, soft tick on the MILLIONS OF GALLONS chip (0:33.4); 0:35.6-0:38.5 soft tick per chip, bed holds; 0:38.5-0:40.9 crowd murmur
- 0:40.9-0:46 soft tick, water ripple, low swell as the camera pulls out (bathtub 0:44, lake 0:45.1); 0:46 heavy low hit and glass creak as the shark is pushed in
- 0:48-0:50 tick and soft measure ping on 15 METERS (0:48.4); 0:50-0:54.6 tick per ghost (bus 0:51, semi 0:53.2), soft engine rumble
- 0:54.6-0:59.4 footsteps echo, water hum; 0:59.4-1:02.8 dull thud on each wall hit; 1:02.8-1:05.8 bed thins, one questioning note
- 1:05.8 last card THIS PART IS REASONING, NOT A STUDY: near silence, low tone, bed fades to the part break, then p06

### p06 (5:38-6:51), full cue column is in channels/danger-professor/parts/dp-megalodon-p06.md
Slots in studio/src/episodes/dp-megalodon-p06/footage.json (S02, S04, S06, S13, S14 -> `public/footage/dp-megalodon-p06/<shot>.mp4`, then `python scripts/footage.py scan`).
- Bed: low dark drone continues from p05; word-in ticks on the first card (0:00-0:02), soft water ambience under the aquarium footage 0:02-0:12
- 0:04.6-0:12: gentle low tone for the whale shark (no hits), soft whoosh when the ghost bus appears (0:09); calm bubbles under 0:12-0:21 (no tension: the whale shark is gentle)
- 0:21 "Megalodon ate whales": reveal swell into a low boom; bone crack on "bite" (0:23.5), then quiet
- 0:26-0:30: low string note, wide ocean tone; 0:30.7 text card: word-in ticks, drone starts under "travel"
- 0:34-0:42 Nicole map: sonar ping at the start, soft tick while the route line draws (0:36-0:40), quiet beat on 2003 (0:41)
- 0:42-0:48: rising tone with a soft tick per US outline (0:45-0:47); 0:48-0:55: wide ocean tone, low drone, bubbles
- 0:55-0:58 riser, silence-drop at the end of "do?" (0:58); 0:58-1:05 dull thud at each tank wall (every ~5 s), low tone
- 1:05.8-1:10: office hum, small hopeful note on "bigger" (1:08), flat on "Sure." (1:09)
- 1:10 last card: word-in ticks (9 words), music resolves, small sting on "ocean." (outro-style, shorter), then p07

### p07 (6:51-7:44), full cue column is in channels/danger-professor/parts/dp-megalodon-p07.md
Slots in studio/src/episodes/dp-megalodon-p07/footage.json (S01, S03, S10 -> `public/footage/dp-megalodon-p07/<shot>.mp4`, then `python scripts/footage.py scan`).
- Bed: low drone continues from p06; soft whoosh on the first cut; 0:04-0:10 tension riser into a low boom on "hungry" (0:08.6), then near-silence for 0.5 s
- 0:10-0:12 quiet beat, cutlery clink; 0:12-0:15 one soft footstep; 0:15-0:18 soft ember crackle under the flame
- 0:19-0:25 swell into a low boom on "megalodon" (0:20), bubbles ambience; 0:24.9 sub hit on "fifty" with a soft tick while the bar grows
- 0:27.7-0:32 one burst of 50 soft word ticks as the crowd appears (0:28-0:29.5), chair scrape at 0:29, plates settle 0:30; 0:32.7 whoosh + low boom as the shark looms
- 0:35-0:38 tension riser starts; 0:40.5 bone crack on "bite marks", soft hit on "ate whales" (0:43.7)
- 0:46-0:51 jaw snap on "bite" (0:46.2), heartbeat under the gauge, gauge tick as the needle rises (0:47-0:49)
- 0:51 last card: word-in ticks (8 words), music resolves, quiet beat, then p08

### p08 (7:44-8:55), full cue column is in channels/danger-professor/parts/dp-megalodon-p08.md
Slots in studio/src/episodes/dp-megalodon-p08/footage.json (S02, S07, S14, S15, S18 -> `public/footage/dp-megalodon-p08/<shot>.mp4`, then `python scripts/footage.py scan`). Times = part clock (plan.py cut points).
- 0:00.0-0:02.3 S01 (ANIM): low drone from the p07 quiet beat, soft footsteps
- 0:02.3-0:05.7 S02 (FOOT): water splashes, tank ambience
- 0:05.7-0:08.4 S03 (ANIM+LABEL): truck engine arrives, air brake hiss, hard X stroke on "not"
- 0:08.4-0:14.5 S04 (ANIM): low drone grows, crate thuds as the pile grows, soft tick per day tile
- 0:14.5-0:17.1 S05 (ICON): quiet beat, chalk-tap on each question mark
- 0:17.1-0:19.6 S06 (ANIM): paper unroll rattle, flutter on "wild" (18.95)
- 0:19.6-0:22.7 S07 (FOOT): market clatter, a door slam on "quit" (20.88)
- 0:22.7-0:25.5 S08 (DATA): soft tick as the bar grows, low sub swell
- 0:25.5-0:28.0 S09 (ANIM): open-water ambience, low drone
- 0:28.0-0:33.3 S10 (ANIM): tail whoosh, three soft jaw snaps, tension builds
- 0:33.3-0:35.4 S11 (TEXT): bed drops to near silence, word-in ticks, deep hit on "hunt" (34.88)
- 0:35.4-0:37.5 S12 (ANIM): rope creak, splash on "delivery" (36.31), muffled tank ambience
- 0:37.5-0:44.7 S13 (ANIM): glass hum, low strings, a heavy breath of water on "whales" (43.81)
- 0:44.7-0:48.0 S14 (FOOT): pen scratch on "sign" (46.32), truck idle
- 0:48.0-0:51.5 S15 (FOOT): banknote flick, warm low pad
- 0:51.5-0:53.4 S16 (TEXT): word-in ticks, one low note under "different" (52.55)
- 0:53.4-0:57.6 S17 (ICON): coin pings off metal (54.16, 54.54, 54.92), the lock sound fades to a faint hum
- 0:57.6-1:01.0 S18 (FOOT): footsteps, tank ambience, soft hum under "What do you see?" (59.53)
- 1:01.0-1:05.3 S19 (ANIM+LABEL): pump whirr (61.03), lamp buzz-on (62.84), heater tick and low hum (64.14)
- 1:05.3-1:08.7 S20 (ANIM+LABEL): electric crackle under the floor, hum rises on the climb behind the glass
- 1:08.7-1:10.4 S21 (ANIM): all hums stack into one low electric drone, boom on "electricity" (69.74), the drone rings into p09

### p09 (8:55-9:54), full cue column is in channels/danger-professor/parts/dp-megalodon-p09.md
Slots in studio/src/episodes/dp-megalodon-p09/footage.json (S07, S10, S13 -> `public/footage/dp-megalodon-p09/<shot>.mp4`, then `python scripts/footage.py scan`). Times = part clock (plan.py cut points).
- 0:00.0-0:02.4 S01 (ANIM): low drone, water ambience
- 0:02.4-0:06.3 S02 (ANIM+LABEL): soft whoosh on the push, a faint electric shimmer on "special sense" (3.33)
- 0:06.3-0:09.8 S03 (TEXT): word-in ticks, a short electric zap on "electricity" (8.29)
- 0:09.8-0:16.4 S04 (ANIM+LABEL): almost silent, a barely audible shimmer, a tiny tick on the chip
- 0:16.4-0:18.8 S05 (DATA): faint tick on the needle, near silence
- 0:18.8-0:21.2 S06 (ANIM): one soft whisper-like breath, quiet bed
- 0:21.2-0:24.9 S07 (FOOT): water ambience, bed rises slightly
- 0:24.9-0:30.4 S08 (ANIM): machine buzz fades in at "buzzing" (28.86), electric crackle grows
- 0:30.4-0:35.1 S09 (ANIM): loud muffled concert rumble, the whisper line is the only quiet thing; sounds never stop
- 0:35.1-0:40.3 S10 (FOOT): tank ambience, glass thump on "keep" (39.5)
- 0:40.3-0:44.5 S11 (ICON): quiet beat, a small click as the piece lights (43.09)
- 0:44.5-0:46.8 S12 (ANIM): low drone, riser starts at "megalodon" (45.52)
- 0:46.8-0:50.8 S13 (FOOT): museum room tone, a soft clack of teeth on the tray
- 0:50.8-0:52.7 S14 (ANIM): sub swell, a deep hit when it turns solid (52.00 "shark")
- 0:52.7-0:56.4 S15 (ANIM+LABEL): faint shimmer, bed thins out
- 0:56.4-0:58.2 S16 (TEXT): bed drops to near silence before "That" (56.46), word-in ticks, a single low hit on "fact" (57.95), let it ring

### p10 (9:54-10:53), full cue column is in channels/danger-professor/parts/dp-megalodon-p10.md
Slots in studio/src/episodes/dp-megalodon-p10/footage.json (S02, S05, S07, S08, S12, S15 -> `public/footage/dp-megalodon-p10/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:05.0 S01 (ANIM): low drone, faint high shimmer on "sensitive"
- 0:05.0-0:09.1 S02 (FOOT): machinery hum swells, low electrical buzz
- 0:09.1-0:10.7 S03 (ICON): soft phone buzz, cut to silence on "mute" (9.61 s)
- 0:10.7-0:13.6 S04 (ANIM): hum comes back loud on "pump", low boom on "pump" (12.44 s)
- 0:13.6-0:15.2 S05 (FOOT): one hopeful soft note
- 0:15.2-0:18.3 S06 (ANIM): soft thunk as the sleeve closes (15.5 s), whoosh as pumps slide (16.4 s)
- 0:18.3-0:21.0 S07 (FOOT): hum drops a little, calm bed
- 0:21.0-0:24.2 S08 (FOOT): small hopeful note on "might help" (23.2 s)
- 0:24.2-0:28.8 S09 (ANIM+LABEL): tension riser from "But", low boom on "everything" (27.5 s)
- 0:28.8-0:31.9 S10 (ANIM): pump thuds 29.3 s, lights ping 30.1 s, power rise swell 30.9 s
- 0:31.9-0:37.0 S11 (ANIM): library hush, then bass thump rising through the floor from "rock concert" (34.8 s)
- 0:37.0-0:40.4 S12 (FOOT): drone drops lower, tension builds
- 0:40.4-0:42.5 S13 (TEXT): word-in ticks, silence-drop after "warm?" (42.0 s)
- 0:42.5-0:47.3 S14 (DATA): calm water ambience, soft tick per chip
- 0:47.3-0:50.4 S15 (FOOT): low swell, heartbeat-like pulse starts
- 0:50.4-0:52.5 S16 (ICON): soft ember crackle
- 0:52.5-0:57.2 S17 (ANIM+LABEL): swell, bubbles ambience
- 0:57.2-0:59.2 S18 (TEXT): word-in ticks, music holds a question note, then p11

### p11 (10:53-11:49), full cue column is in channels/danger-professor/parts/dp-megalodon-p11.md
Slots in studio/src/episodes/dp-megalodon-p11/footage.json (S05, S07, S08, S11 -> `public/footage/dp-megalodon-p11/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:04.3 S01 (ANIM): low drone, paper unroll rustle from "giant" (3.12 s)
- 0:04.3-0:06.8 S02 (DATA): soft tick, needle sweep
- 0:06.8-0:08.5 S03 (ANIM): quiet beat, low tone
- 0:08.5-0:11.8 S04 (TEXT): word-in ticks, bed drops, near silence on "fact." (11.2 s)
- 0:11.8-0:15.7 S05 (FOOT): water ambience, soft tick on the chip
- 0:15.7-0:17.1 S06 (ANIM): one questioning low note
- 0:17.1-0:21.3 S07 (FOOT): quiet bed, soft room tone
- 0:21.3-0:25.2 S08 (FOOT): soft tick per cut inside the clip
- 0:25.2-0:27.4 S09 (ANIM): empty water tone, one low note fades
- 0:27.4-0:29.5 S10 (TEXT): word-in ticks, quiet beat
- 0:29.5-0:32.4 S11 (FOOT): low swell, water ambience
- 0:32.4-0:37.3 S12 (ANIM+LABEL): garage echo, engine hum, dull thud at every turn
- 0:37.3-0:40.1 S13 (ANIM): dull thud on each "Wall." (37.37 s, 38.71 s)
- 0:40.1-0:45.0 S14 (ANIM+DATA): heartbeat starts on "alive" (40.85 s), low drone
- 0:45.0-0:47.8 S15 (ANIM): thud at the glass, bubbles
- 0:47.8-0:52.8 S16 (ANIM): dull thud at every wall, heartbeat low under it
- 0:52.8-0:56.0 S17 (DATA): heartbeat louder, bed thins to one note, silence after "me."

### p12 (11:49-12:38), full cue column is in channels/danger-professor/parts/dp-megalodon-p12.md
Slots in studio/src/episodes/dp-megalodon-p12/footage.json (S04, S08, S12, S13 -> `public/footage/dp-megalodon-p12/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:02.1 S01 (ANIM): low drone, soft whoosh on the cut
- 0:02.1-0:06.8 S02 (ANIM): water tone, soft thud as the nose meets glass (~6.2 s "big")
- 0:06.8-0:10.2 S03 (ANIM+LABEL): sub tick on the chip, dull scrape x2
- 0:10.2-0:13.1 S04 (FOOT): far crowd murmur, hall echo
- 0:13.1-0:15.7 S05 (TEXT): word-in ticks, bed drops, near silence on "out."
- 0:15.7-0:19.5 S06 (ANIM): office hum, bulb click + soft glow tone on "idea" (18.69 s)
- 0:19.5-0:24.0 S07 (ANIM+ICON): soft tick per check (21.55 / 22.28 / 23.36 s)
- 0:24.0-0:25.8 S08 (FOOT): rope creak, wind, low swell
- 0:25.8-0:30.4 S09 (TEXT): word-in ticks, music swells softly (text card)
- 0:30.4-0:32.2 S10 (ANIM): tiny reel click, dull "no" thud on the X (31.66 s)
- 0:32.2-0:35.0 S11 (ANIM+LABEL): chain rattle, heavy creak, choir-like pad swell on "miracle" (33.99 s)
- 0:35.0-0:39.1 S12 (FOOT): water ambience, soft tick on the chip
- 0:39.1-0:41.9 S13 (FOOT): waves on rocks, gulls far away
- 0:41.9-0:44.7 S14 (ANIM): tank hum, whoosh as it swims out (43.76 s)
- 0:44.7-0:47.2 S15 (ANIM): quiet bed, pencil scratch, one low note
- 0:47.2-0:48.6 S16 (ANIM+LABEL): drone resolves into p13, low swell

### p13 (12:38-13:36), full cue column is in channels/danger-professor/parts/dp-megalodon-p13.md
Slots in studio/src/episodes/dp-megalodon-p13/footage.json (S02, S06, S08, S13, S15 -> `public/footage/dp-megalodon-p13/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:05.0 S01 (TEXT): word-in ticks, bed thins to one note, music swells softly
- 0:05.0-0:07.7 S02 (FOOT): truck rumble, road hiss, whoosh on the cut
- 0:07.7-0:12.5 S03 (ANIM): water slosh, scale creak, low thud as the water pan lands (~11.8 s)
- 0:12.5-0:17.6 S04 (ANIM+LABEL): low drone builds, heavy thud on each block, suspension groan
- 0:17.6-0:19.7 S05 (ANIM+DATA): metal creak under the weight, low hit on "limit."
- 0:19.7-0:22.8 S06 (FOOT): quiet night tone, boots on gravel, door shut
- 0:22.8-0:24.7 S07 (TEXT): word-in ticks, bed drops, near silence on "stress." (24.08 s)
- 0:24.7-0:29.2 S08 (FOOT): heartbeat starts and speeds up from "badly" (26.26 s)
- 0:29.2-0:32.3 S09 (ANIM): wide water ambience, one low note
- 0:32.3-0:35.3 S10 (DATA): soft tick, needle sweep, heartbeat low
- 0:35.3-0:38.5 S11 (ANIM): water tone, one low question note
- 0:38.5-0:43.7 S12 (ANIM): paper unroll rustle from "bill" (41.23 s), alarm-like low pulse on "trouble." (42.85 s)
- 0:43.7-0:46.1 S13 (FOOT): chain rattle, swell building
- 0:46.1-0:47.7 S14 (ANIM): water tone, soft glass tap
- 0:47.7-0:49.3 S15 (FOOT): crowd cheer, applause
- 0:49.3-0:53.5 S16 (ANIM): cheer fades, footsteps, bulb click on "idea." (52.85 s)
- 0:53.5-0:57.5 S17 (ANIM+LABEL): wave ambience, whoosh as the net line draws, low swell to p14

### p14 (13:36-14:44), full cue column is in channels/danger-professor/parts/dp-megalodon-p14.md
Slots in studio/src/episodes/dp-megalodon-p14/footage.json (S03, S09, S11, S12, S16 -> `public/footage/dp-megalodon-p14/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:04.0 S01 (ANIM): low drone, soft whoosh as the pen ring draws (2.73 s)
- 0:04.0-0:07.5 S02 (ANIM+LABEL): sub tick per chip (4.42 / 5.17 s), water ambience
- 0:07.5-0:11.4 S03 (FOOT): open-sea wind, big swell
- 0:11.4-0:14.3 S04 (TEXT): word-in ticks, bed drops to near silence on "wrong?" (12.56 s), low hit on "lot." (13.69 s)
- 0:14.3-0:17.0 S05 (ANIM): dull net thump on each orange flash, low swell
- 0:17.0-0:22.0 S06 (ANIM+DATA+LABEL): soft pulse under the dot, sonar tick on each chip (17.10 / 19.71 / 21.10 s)
- 0:22.0-0:26.2 S07 (ANIM+LABEL): long whoosh on the pull-out, then a thin quiet tone, tick on chip PEN (24.77 s)
- 0:26.2-0:30.0 S08 (ANIM): soft tyre squeal, wall thud on "garage." (29.27 s)
- 0:30.0-0:32.8 S09 (FOOT): market clatter, ice
- 0:32.8-0:35.2 S10 (ICON+DATA): heartbeat-like pulse, counter tick, soft hit when 100,000 lands (34.56 s)
- 0:35.2-0:39.4 S11 (FOOT): engine, waves slap, wind rising
- 0:39.4-0:41.9 S12 (FOOT): low thunder, wind roar
- 0:41.9-0:47.0 S13 (ANIM+LABEL): tonal change and low whoosh at the wipe (45.78 s)
- 0:47.0-0:50.5 S14 (TEXT): word-in ticks, bed swells softly
- 0:50.5-0:53.8 S15 (ANIM+LABEL): slow tone shift, distant drone
- 0:53.8-0:55.8 S16 (FOOT): far whale song, water ambience
- 0:55.8-1:08.0 S17 (ANIM+LABEL): rising drone across the pull-out, soft hit per wall (61.31 / 62.95 / 65.33 s), music drops to near silence before "But a wall is still a wall." (66.33 s), low boom on "wall." (67.81 s)

### p15 (14:44-15:42), full cue column is in channels/danger-professor/parts/dp-megalodon-p15.md
Slots in studio/src/episodes/dp-megalodon-p15/footage.json (S07, S08, S09 -> `public/footage/dp-megalodon-p15/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:05.6 S01 (ANIM): low drone, sub tone, rings fade with a soft air-out on "walls at all." (4.49 s)
- 0:05.6-0:07.9 S02 (TEXT): word-in ticks, bed drops to near silence on "Should" (6.98 s), low hit on "we." (7.25 s)
- 0:07.9-0:11.6 S03 (ANIM): soft whoosh as the card rises, heartbeat-like pulse under it
- 0:11.6-0:14.7 S04 (ICON): wood-knock tick on "verdict" (12.62 s), three soft ticks on "in three parts" (13.34 / 13.67 / 14.01 s)
- 0:14.7-0:16.7 S05 (TEXT): word-in ticks, bed swells softly (verdict card 1 of 3)
- 0:16.7-0:21.3 S06 (ANIM+LABEL): water ambience, low swell, whoosh on the push onto the jaw (19.16 s), tick on each chip (16.74 / 19.85 s)
- 0:21.3-0:24.9 S07 (FOOT): quiet museum room tone, one bone tick
- 0:24.9-0:28.0 S08 (FOOT): aquarium hum, water
- 0:28.0-0:31.2 S09 (FOOT): lab hum, bed drops on "survives." (30.43 s)
- 0:31.2-0:33.7 S10 (TEXT): word-in ticks (verdict card 2 of 3)
- 0:33.7-0:36.6 S11 (ANIM+LABEL): water ambience, sonar tick on the chip (35.24 s)
- 0:36.6-0:39.9 S12 (DATA+LABEL): heartbeat pulse, needle tick, soft hit when the needle tops out
- 0:39.9-0:43.4 S13 (TEXT): word-in ticks, low drone (verdict card 3 of 3)
- 0:43.4-0:47.7 S14 (ANIM): soft pulse per beat (size / warm / swam), whoosh on "swam." (47.16 s)
- 0:47.7-0:53.3 S15 (ANIM+LABEL): rising drone, glass creak on the orange flash (52.0 s)
- 0:53.3-0:54.9 S16 (ICON): near silence, one thin tone
- 0:54.9-0:57.8 S17 (TEXT): word-in ticks, bed swells, low boom after "could." (57.62 s); hold the ending, p16 follows
### p16 (15:42-16:32), full cue column is in channels/danger-professor/parts/dp-megalodon-p16.md
Slots in studio/src/episodes/dp-megalodon-p16/footage.json (S02, S06, S09, S13, S14 -> `public/footage/dp-megalodon-p16/<shot>.mp4`, then `python scripts/footage.py scan`).
- 0:00.0-0:02.8 S01 (ANIM): low drone from the last part, soft tank ambience
- 0:02.8-0:05.3 S02 (FOOT): cold-storage hum, ice clink
- 0:05.3-0:06.4 S03 (TEXT): bed drops to near silence, soft word-in ticks, low hit on "is?"
- 0:06.4-0:08.1 S04 (ANIM): single deep drone, near silence
- 0:08.1-0:13.8 S05 (ICON): soft tick + pencil-scratch per X (10.01 food, 11.12 walls, 13.17 pumps), pump hum fades on the X
- 0:13.8-0:16.8 S06 (FOOT): crowd murmur far, glass thud, low bed swell
- 0:16.8-0:19.3 S07 (ANIM): muffled tank ambience, one soft knock on the glass
- 0:19.3-0:24.3 S08 (ANIM+LABEL): rising whoosh over the whole move, wave ambience swells, low boom as the building outline lands (23.50)
- 0:24.3-0:27.1 S09 (FOOT): gentle bed, wind over water
- 0:27.1-0:29.1 S10 (ANIM): soft whoosh, tone drops on "shark" (28.32)
- 0:29.1-0:31.7 S11 (ANIM): wide wave ambience, one soft low note on "us"
- 0:31.7-0:34.9 S12 (ANIM): warm low strings enter, soft shimmer on "amazes" (33.72)
- 0:34.9-0:36.8 S13 (FOOT): museum room tone, footsteps far
- 0:36.8-0:39.2 S14 (FOOT): tank ambience, glass thump on "glass" (38.42)
- 0:39.2-0:44.9 S15 (ANIM): warm bed, soft tank ambience, tiny breath on "human" (44.15)
- 0:44.9-0:49.2 S16 (ANIM): long low swell, bed drops toward near silence on "away" (48.83), then DIP_BLACK into p17
### p17 (16:32-17:36), full cue column is in channels/danger-professor/parts/dp-megalodon-p17.md (LAST part of the video)
Slots in studio/src/episodes/dp-megalodon-p17/footage.json (S01, S04, S10, S14, S18 -> `public/footage/dp-megalodon-p17/<shot>.mp4`, then `python scripts/footage.py scan`). Times = part clock (plan.py cut points).
- 0:00.0-0:02.7 S01 (FOOT): low drone enters from silence (p16 ends on a dip to black), distant water ambience, faint cello-like tension
- 0:02.7-0:04.7 S02 (ANIM): soft cloth rustle, held breath, heartbeat starts quietly
- 0:04.7-0:08.8 S03 (ANIM): heartbeat under, low sub swell toward "end of the bed" (7.30), a creak
- 0:08.8-0:11.6 S04 (FOOT): heartbeat fades, warm low pad, quiet room tone
- 0:11.6-0:15.1 S05 (ANIM): bubbles, breathing in the mask, rising low swell on "biggest" (13.67), soft boom as the shape grows
- 0:15.1-0:21.4 S06 (ANIM+LABEL): warm shimmer on the tooth, room tone, one low note on "that small" (20.57)
- 0:21.4-0:23.7 S07 (DATA): sonar-like ping, map hum (same as p06 / p14)
- 0:23.7-0:29.9 S08 (DATA): ping per leg, soft whoosh on the return (28.6), low strings build
- 0:29.9-0:31.6 S09 (ANIM): road tyre-hum cuts out at the barrier (31.11 "road"), silence for a beat
- 0:31.6-0:34.6 S10 (FOOT): big open-water ambience, warm swell, bed lifts
- 0:34.6-0:37.3 S11 (ANIM): tube-light buzz, tyre squeal on corners, low engine (same as p01 S10)
- 0:37.3-0:40.4 S12 (ANIM): wall thud (37.68), tyre squeal on the turn (38.65), wall thud (39.70); dry, tight bed
- 0:40.4-0:42.9 S13 (ANIM): heartbeat returns under, low drone, nothing else
- 0:42.9-0:44.7 S14 (FOOT): the garage buzz cuts to silence, water ambience fades in, a breath of relief in the bed
- 0:44.7-0:50.1 S15 (ANIM): wave ambience grows, wide low swell, far wall thud then gone (47.41), hush on "direction" (49.26)
- 0:50.1-0:54.5 S16 (TEXT, THE CLIMAX): bed drops to near silence before "They" (52.78), word-in ticks, deep sub boom + long swell on OCEAN (53.75), let it ring
- 0:54.5-0:56.7 S17 (ANIM+LABEL): OUTRO STING (SOUND.md: short dark cinematic sting, low brass swell + sub hit, slightly longer than the intro one) starts at 54.57, hit on "Professor" (55.87), tail under "Stay curious"
- 0:56.7-1:00.0 S18 (FOOT): tank ambience, glass thud then silence on "hands" (58.62), sting tail fades
- 1:00.0-1:01.8 S19 (ICON): soft word-in tick, three small typing ticks on the dots (61.09)
- 1:01.8-1:05.9 S20 (TEXT, CTA): soft word-in ticks, last low note rings out, music bed fades to silence on the dip to black (video ends)
