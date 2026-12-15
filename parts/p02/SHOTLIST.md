# SHOTLIST p02 (61.0 s): "Hour ten" through the mailbox, then the rope and oak
Timing = parts/p02/words.json (corrected). **Part A = shots 1-19, 0.0-31.2 s** (up to "mailbox."). Part B (31.2-61.0 s, "So your dad ties...") is appended in step 3.
Ages: hero 18 = HERO_18W (anklet on, legs never stop: walk_steady / sleep_walk / limp only). Lily 6 = LILY_6 (year one). Continuity: p01 ends on lawn_ring_day with Lily's arms open and the hero walking toward her, so shot 1 continues that frame (no fade).

| # | time | voice | environment | camera | what happens | chip / sfx |
|---|------|-------|-------------|--------|--------------|-----------|
| 1 | 0.0-1.5 | You walk past her. | lawn_ring_day | slow push (continues p01) | HERO_18W walks left to right past LILY_6 (open_arms, standing, arms wide); her head follows him | steady steps + anklet clank, wind |
| 2 | 1.5-3.5 | You can turn, but only slowly, | street_am | close, slow orbit | HERO_18W from the front, body turns only a few degrees, legs still marching, strain face | slow creak, steps |
| 3 | 3.5-5.0 | in a wide, lazy | walk_land (summer, day) | wide, pan | tiny hero on open land, a footprint arc starts to draw itself on the ground | wind, tiny steps |
| 4 | 5.0-6.0 | curve. | garden | pull back | the footprint arc sweeps around the hedge and flower beds, hero small at the end of it | swoosh along the arc |
| 5 | 6.0-7.5 | By the time you come back around, | porch_side | pan | hero walks back into frame from the right (flip), Lily tiny and still in the background | steps, clock tick, birds |
| 6 | 7.5-9.4 | her arms are still open. | yard | low close, slow tilt-up | LILY_6 close, arms wide and trembling, a leaf lands on her sleeve | held soft note, leaf rustle |
| 7 | 9.4-11.6 | "When are you going to stop and hug me? | lawn_ring_day | close (tight on face) | Lily's face, mouth moving, sad; hero's legs blur through the foreground | small voice reverb, heavy step passes |
| 8 | 11.6-13.1 | "Ten years, Lil. | porch | side push | HERO_18W keeps walking, looks down at her, tired and gentle | chip 10 YEARS + pop, steps |
| 9 | 13.1-14.6 | She counts on her fingers. | garden (bokeh) | extreme close | Lily's small hands, fingers pop up one by one 1..10 | 10 ticks, speeding up (number pops) |
| 10 | 14.6-16.0 | She runs out of fingers. | street_am | medium, push | Lily stares at both spread hands, shoulders sag (hand_to_pocket), confused face | gasp, sliding "wah" |
| 11 | 16.0-17.3 | Hour ten. | city_street_day | wide push | HERO_18W small, walking between shop fronts, Lily is gone | chip HOUR 10 + bell, clock tick |
| 12 | 17.3-18.9 | Your socks are wet, | bridge_day | low close, side | legs walk on the bridge deck, a dark wet stain spreads up the socks | squelch steps |
| 13 | 18.9-20.4 | and it is not water. | highway | extreme low close | a red drop lands on the asphalt with each step, leaving red footprints | drips + sting |
| 14 | 20.4-22.35 | Blisters have opened on both heels. | desert_day | close, shake | heels(state='wet'): both blisters burst while the heels pass, dust | double pop, dust, wince |
| 15 | 22.35-23.9 | Hour thirty. | sunset_hill_road | wide, pull back | hero shrinks toward the low sun, long shadow | chip HOUR 30 + bell, low drone |
| 16 | 23.9-25.3 | You try to sleep. | night_field | high wide, tilt down | hero lies down on the grass, eyes shut, but his legs keep walking in the air | crickets, steps go on |
| 17 | 25.3-27.4 | Your eyes close, your chin drops, | night_town | close on face | HERO_18W sleep_walk: lids slide shut, chin sinks to his chest, head swaying | slow breathing, heartbeat |
| 18 | 27.4-29.4 | and your legs carry on without you, | night_street | low close | legs march alone, arms limp, mailbox silhouettes ahead in the blur | louder clank steps, tension riser |
| 19 | 29.4-31.2 | straight into a mailbox. | mailbox_street (dark ~.55 = night) | wide, then jolt on impact | sleep_walk hero walks into mailbox(hit at lt~1.05, on the word "mailbox"), post tips, letters fly | impact + tin clang, letters flutter |

Notes for scenes.py:
- Cuts on words: 1.5, 3.5, 5.0, 6.0, 7.5, 9.4, 11.6, 13.1, 14.6, 16.0, 17.3, 18.9, 20.4, 22.35, 23.9, 25.3, 27.4, 29.4, 31.2. No cut is longer than ~2.1 s.
- Home block (1-10) is bright morning, then the road block (11-19) moves day to dusk to night, so shot 19 gets dark ~.55 on mailbox_street.
- Repeats are only lawn_ring_day (1 and 7, wide vs tight face), garden (4 and 9, wide vs hand close-up) and street_am (2 and 10).
- Part-only one-off prop for parts/p02/props.py: `fingers(n)` (close-up hands, 1..10 pop). The footprint arc (shots 3-4) is a ground decal. Nothing is requested from ASSETS.
- Hero never stands still after the Click (shot 16 lies down, legs still walking).
- Shot 19 hands over to part B shot 20 ("So your dad ties a long rope...", lawn_ring_day, daylight).

## PART B: shots 20-37, 31.2-61.0 s ("So your dad ties..." to the march fracture)
Appended to parts/p02/SHOTLIST.md under part A. Same ages: hero 18 = HERO_18W, Lily 6 = LILY_6. Dad = DAD.

| # | time | voice | environment | camera | what happens | chip / sfx |
|---|------|-------|-------------|--------|--------------|-----------|
| 20 | 31.2-32.5 | So your dad ties | dad_garage | push | DAD (red flannel) kneels with the rolled rope, HERO_18W keeps marching beside him, the dazed hero's head still dipping | rope slap, garage clatter, steps |
| 21 | 32.5-34.1 | a long rope from your waist | yard | close on waist | rope loops round the hero's waist, Dad's hands pull the knot tight, legs still walking | knot cinch, creak, steps |
| 22 | 34.1-35.6 | to the old oak tree. | lawn_ring_day | wide, tilt up | rope runs from the hero (walking) to the oak, grass still green, only a faint ring | rope twang, bird, steps |
| 23 | 35.6-37.8 | You sleep while you walk in circles. | lawn_ring_night | orbit, then high pull-up | sleep_walk hero circles the oak, rope taut, Lily's lit window with her shadow, pull up to show the circle he walks | crickets, snore, looping steps, rope creak |
| 24 | 37.8-39.3 | The grass dies in a | garden | low close dolly | each footfall browns the grass behind him, oak(dead 0 to .5) | dry crunch, fizz |
| 25 | 39.3-40.65 | perfect ring. | lawn_ring_dusk | high wide, pull up | ring fully dead (dead=1), tiny hero still circling inside it | sting + ping |
| 26 | 40.65-41.5 | Day three. | living_room | push | wall calendar, a red circle slaps day 3, hero's shadow walks past the window | chip DAY 3 + thud |
| 27 | 41.5-43.4 | You are burning around six thousand | street_am | close, slight shake | HERO_18W walks with an orange heat glow and shimmer off his body | chip 6,000 + rising whoosh |
| 28 | 43.4-44.5 | calories a day, | porch | side track | hero walks past eating (walk_steady arms='eat'), crumbs fly | chip CALORIES / DAY stays, munch |
| 29 | 44.5-46.8 | about three times what most people eat. | kitchen | static wide | EXTRA_7 sits with one small plate, hero marches at the counter with three huge plates | chip 3X + 3 pings, plate clatter |
| 30 | 46.8-49.0 | Lily's job is to hold up sandwiches. | porch_side | push | LILY_6 on tiptoe, sandwich_tray held high over her head, hero circling behind | tray rattle, tiny grunt |
| 31 | 49.0-51.0 | She takes her job very seriously. | lawn_ring_day | low close | Lily frowns hard, tray rock-steady, hero passes and grabs a sandwich without looking | whoosh, munch, sting |
| 32 | 51.0-52.6 | Week two. | walk_land (tod cycling fast) | wide | day-night flicker, hero keeps walking, the dead ring grows | chip WEEK 2 + day-night ticks |
| 33 | 52.6-54.4 | A sharp pain in your foot. | rain_road | close | hero steps, foot flashes white, red crack lines shoot up the leg, limp begins | crack + sting, sudden silence dip |
| 34 | 54.4-55.7 | Soldiers know it well. | mountain_pass | pan | a column of soldier silhouettes marches in unison, hero limps beside them | boots in unison |
| 35 | 55.7-57.1 | It's called a march fracture, | exam_room | push | lit X-ray panel of a foot bone, a doctor's finger points to a spot | chip MARCH FRACTURE + click, light-box buzz |
| 36 | 57.1-58.9 | a tiny crack from step | corridor (dimmed) | extreme close | hairline crack on the bone grows a little each beat | tick per step, hairline creak |
| 37 | 58.9-61.0 | after step with no time to heal. | night_road | low close, then pull back | foot slams down again and again, crack widens, pull back to HERO_18W limping alone, hold | rapid steps, last heavy step, low drone |

Notes for scenes.py:
- Cuts on words: 32.5, 34.1, 35.6, 37.8, 39.3, 40.65, 41.5, 43.4, 44.5, 46.8, 49.0, 51.0, 52.6, 54.4, 55.7, 57.1, 58.9, 61.0. Longest cut is 2.3 s (shots 23 and 29).
- Time of day: shot 23 is night (lawn_ring_night, Lily's window lit), shot 25 is dusk, the rest stay daytime. Shots 33-37 are gloomy (rain_road, mountain_pass, dimmed corridor, night_road).
- Part-only props for parts/p02/props.py (with fingers from part A): `xray_foot(crack=0..1)`, `soldiers_column(t)`, `wall_calendar(day)`, and a heat-glow overlay for shot 27.
- Rope uses `rope(info['hip'], oak)`, oak uses `dead=` and the ring decal; shot 24 should animate `dead` so it's already about half dead by the end of the shot.
- Hero never stands still: shot 36 is only the bone close-up, but his steps are still heard on every tick. Limp starts at shot 33 (`limp(c.t)` from there on).
- Hand-over to p03 ("Normal people rest for six weeks"): shot 37's last frame is HERO_18W limping alone on night_road, no fade.
