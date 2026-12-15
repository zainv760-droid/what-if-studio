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
