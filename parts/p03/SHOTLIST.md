# SHOTLIST p03 (65.05 s): "Normal people rest for six weeks" through the signing
Timing = parts/p03/words.json (corrected). **Part A = shots 1-20, 0.0-29.53 s** (up to "...look forward to."). Part B (29.53-65.05 s, "Month two." onwards) is appended in step 3.
Ages: hero 18 = HERO_18W (anklet on, legs never stop: walk_steady / limp / sleep_walk only; limp until the fracture "heals" in the montage, then walk_steady). Lily 6 = LILY_6 (year one). Continuity: p02 ends on night_road, HERO_18W limping alone with red crack lines on the foot, so shot 1 continues that frame (no fade, same night road).

| # | time | voice | environment | camera | what happens | chip / sfx |
|---|------|-------|-------------|--------|--------------|-----------|
| 1 | 0.0-1.7 | Normal people rest for six weeks. | night_road | slow push (continues p02) | HERO_18W limps on, the crack lines fade from his foot; a small thought-bubble of a bed with a sleeping person floats over his head and pops | chip 6 WEEKS + ping at "six weeks", limp steps, crickets |
| 2 | 1.7-3.4 | You get six | street_am | close, slow tilt | morning light, hero's limping legs low and tight, he glances at a stopwatch that is not there, strain face | steps, tick, wind |
| 3 | 3.4-5.0 | seconds, the time it takes to | city_street_day | medium, locked | hero limps past shop fronts, a big stopwatch rim draws itself in the sky, its needle ticks 1..6 | chip 6 SECONDS + ping, 6 ticks (one per second of screen time, speeding) |
| 4 | 5.0-6.14 | scream, and then | desert_day | wide low | tiny hero stops mid-stride (legs still marching), mouth wide open, a ring-shaped sound wave rolls out across the sand, birds scatter | gasp (held), swell, wind, riser |
| 5 | 6.14-8.05 | the next step lands on it. | highway | extreme low close, shake on impact | his boot (anklet clamped on) comes down on top of the scream wave and crushes it flat; dust ring, wave shatters | heavy_step + impact on "lands" (6.87), glitch, clank |
| 6 | 8.05-10.18 | The anklet will not let you quit. | night_hill | low, slow push on the ankle | anklet(), red glow pulses; hero tries to lean back / sit but his legs yank him on, glow brightens each time | chain clanks, heartbeat, low drone |
| 7 | 10.18-11.29 | But it does not stop | city_street_night | side track | hero limps under lamps, face pinched, one hand on his thigh | steps, hum |
| 8 | 11.29-12.78 | anything from hurting. | night_bridge | close, shake | pain flares: white flash on the foot, red crack lines run up the shin again, sweat drops fly, hero grits | impact, sting, glitch |
| 9 | 12.78-14.41 | That evening, something small | yard (dusk) | wide, slow pan | warm dusk light, hero walks left to right; a tiny pink figure (Lily) steps out from behind the hedge in the background and starts trotting | birds, steps, soft pluck |
| 10 | 14.41-16.54 | and sticky slides into your hand. | porch (dusk, bokeh) | extreme close on hands | his big swinging hand; a tiny hand with a jam smear slides into it and holds on; the fingers curl shut; he looks down | tick, soft thud, held note |
| 11 | 16.54-17.54 | It's Lily. | porch_side (dusk) | close, slow push on her face | LILY_6 looks up at him, grinning, pigtails bouncing, golden glow | chip LILY + ping, swell |
| 12 | 17.54-19.01 | She walks one full lap | lawn_ring_dusk | wide, low, track | pair_walk(lily=LILY_6, ratio=2.0): hero marches, Lily's two steps per his one, hand in hand along the dead ring, the oak behind | small steps vs heavy steps, anklet clank |
| 13 | 19.01-20.23 | of the ring beside you, | walk_land (dusk) | high top-down, slow rotate | the dead ring seen from above, the two tiny figures circle it, their footprints close the loop | soft whoosh along the ring, crickets |
| 14 | 20.23-21.72 | telling you about a frog. | garden (dusk) | medium, side | Lily skips and gestures with her free hand, a frog hops behind them on the path, hero glances down | hop thumps (thud), giggle (spoon) |
| 15 | 21.72-22.67 | Then she lets go and | lawn_ring_dusk | extreme low close on hands | her little hand slides out of his, fingers separate, hers drops to her side, his stays curled | tick, fading note |
| 16 | 22.67-23.91 | goes to bed. | bed_window | pull back from the window | Lily climbs into bed behind the lit window, pulls the blanket up, light goes out; his silhouette marches past outside | tick, room, soft lullaby pluck |
| 17 | 23.91-25.31 | She does it again the next night. | lawn_ring_night | wide, slow push | moon over the ring, pair_walk again, a second set of footprints on the same ring | crickets, steps, ping |
| 18 | 25.31-26.72 | And the next. | walk_land (tod flickers dusk-night-dusk-night, season drifts) | wide, locked | tiny pair walk the same loop again and again, the ring on the ground gets darker with every pass, moon/sun flicker | tick per lap, soft swell |
| 19 | 26.72-28.12 | That one lap is the only | sunset_hill_road | medium, slow pull back | hero walks alone toward the low sun, his empty hand swings open, a tiny warm glow in his palm | held pad, steps |
| 20 | 28.12-29.53 | thing you look forward to. | night_town | wide, slow tilt up to a window | his silhouette on the street, Lily's lit window above (curtain_window), her shadow waves, a small light in his chest | ping, heartbeat, then drone into "Month two." |

Notes for scenes.py:
- Cuts on words: 1.7, 3.4, 5.0, 6.14, 8.05, 10.18, 11.29, 12.78, 14.41, 16.54, 17.54, 19.01, 20.23, 21.72, 22.67, 23.91, 25.31, 26.72, 28.12, 29.53. No cut is longer than ~2.1 s.
- Mood arc: pain block (1-8, night/day mix, cold colours) then the warm Lily block (9-20, dusk gold). The warm block should feel like exhaling.
- Repeats are only lawn_ring_dusk (12 wide vs 15 hands close-up). Every other env appears once in part A.
- Use only these sfx names: birds chain clank crickets drone fall gasp glitch heartbeat heavy_step hum impact monitor ping riser room slam spoon step sting swell thud tick traffic whoosh whoosh_down whoosh_hi wind. Transition 'dip' is NOT allowed (black-frame flag); use cut/whip/zoom/dissolve/push.
- Chips (script words only): 6 WEEKS (1), 6 SECONDS (3), LILY (11). Pair each with ping/tick.

## Part B = shots 21-41, 29.53-65.05 s ("Month two." to the signing)
Total **41 shots** (A 20 + B 21). Scenes steps: 4=1-6, 5=7-12, 6=13-18, 7=19-24, 8=25-30, 9=31-36, 10=37-41.
Mood: weeks fly (21), internet finds him (22-26 cold phone-blue), Vance (27-34 red/black/gold), money+tape (35-38 grey), cold signing (39-41).

| # | time | voice | env | what happens | chip/sfx |
|---|---|---|---|---|---|
|21|29.53-31.27|Month two.|snow_road|calendar pages flip, walk_steady now (limp gone), snow|MONTH 2 ping tick wind|
|22|31.27-32.77|Somebody posts a video.|bus_stop|EXTRA_3 films hero on phone, taps POST|tick ping whoosh_hi|
|23|32.77-34.83|THE MAN WHO CAN'T STOP.|bedroom dark|phone tv_frame title, LIVE dot|chip sting glitch|
|24|34.83-36.57|By Friday, forty million|hall|crowd with phones, counter to 40,000,000|40 MILLION ping swell|
|25|36.57-38.27|people have watched you eat soup while|kitchen|soup_bowl eat walk, tripod phone|spoon tick|
|26|38.27-40.15|walking. By Monday, there is a|lawn_ring_day|truck shadow slides over grass|MONDAY ping drone|
|27|40.15-42.09|black truck in your driveway.|driveway_truck|black_truck parks, headlights|drone thud riser|
|28|42.09-43.61|Mr. Vance owns a television|tv_studio|ON AIR, VANCE arms open|MR. VANCE ping sting|
|29|43.61-45.27|show. He has very white|vance_office|VANCE_GRIN teeth sparkle|ping swell|
|30|45.27-47.64|teeth and a very thick contract.|vance_office|contract stack slams desk|slam impact whoosh|
|31|47.64-49.20|"Walk for me," he says.|yard|VANCE open hand, hero marches|heavy_step sting|
|32|49.20-51.38|"A new road every week.|4 panels bridge/desert/snow/city|hero walks across all panels|EVERY WEEK ping whoosh|
|33|51.38-53.48|I pay for her doctors, her school,|split exam_room/hall|Lily exam + school, Vance hand coins|tick ping swell|
|34|53.48-54.68|everything.|mountain_pass|VANCE arms wide, tiny hero|swell whoosh_hi|
|35|54.68-56.16|Your parents are broke.|living_room|DAD+MOM sofa, bills, empty wallet|room thud drone|
|36|56.16-57.99|Your shoes are held together with tape.|forest|taped_shoes sole flaps|tick step thud|
|37|57.99-59.57|A pair only lasts a few|night_road|tape peels, sole hole|impact glitch|
|38|59.57-60.74|hundred miles.|rain_road|mountain of worn shoes|HUNDRED MILES ping thud|
|39|60.74-62.08|You sign. You have to|meeting_room|contract+pen, hand snatches pen|ping tick riser|
|40|62.08-63.72|sign while walking, so it looks like a|driveway_truck|arms='sign', VANCE jogs with clipboard|tick heavy_step|
|41|63.72-65.05|lie detector test.|office|signature = polygraph spikes|LIE DETECTOR TEST sting drone|

Cuts: 31.27 32.77 34.83 36.57 38.27 40.15 42.09 43.61 45.27 47.64 49.20 51.38 53.48 54.68 56.16 57.99 59.57 60.74 62.08 63.72 65.05. No 'dip'. Approved sfx only.
