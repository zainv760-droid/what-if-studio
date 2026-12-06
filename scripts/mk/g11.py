from gro import build
S = [
 (0.0,'close','But why? close, tired'), (2.2,'medium','You think about it, thought bubble'), (4.35,'insert','Another bag of rice pours into bowl'),
 (6.15,'close','Rice grains on his face, suspicious'), (7.4,'insert','Rice bag with red X: hates rice'), (9.33,'medium','Fun fact: idea bulb + chip'),
 (11.2,'schematic','IN 2021'), (13.0,'insert','76 hot dogs pile up, counter'), (15.4,'insert','Stopwatch 10:00'),
 (16.35,'schematic','Green tick: that is real'), (17.2,'schematic','Big 76 + hot dog'), (18.6,'insert','Clock runs down in ten minutes'),
 (19.9,'wide','He went home: eater walks out of Fairmart'), (21.1,'medium','Back view: you do not get to go home'), (22.4,'wide','AISLE 9 sign + camp'),
 (24.0,'schematic','26 days crossed off'), (26.4,'schematic','Aisle map: 3 aisles to go'), (28.75,'medium','Hero on scale 194 LB'),
 (30.55,'insert','Scale display 194 -> 220'), (31.95,'insert','Display 220 -> 240'), (33.35,'medium','Scale stalls 24-'),
 (35.0,'insert','Display ERROR shakes'), (36.6,'medium','White flag on scale, he steps off'), (38.55,'close','Even the scale: side glance'),
 (40.0,'schematic','Chapter 9 THE LAST AISLES'), (42.05,'schematic','DAYS 27-29'), (44.05,'wide','Nearly bare racks, he walks'),
 (45.65,'close','Worst ones: scared'), (47.2,'insert','Spice jars'), (48.25,'insert','Cooking oil'), (49.15,'insert','Pickles'),
 (49.95,'insert','Hot sauce'), (50.9,'insert','Baby food jars'), (51.85,'medium','Yes, baby food: jar + spoon'),
 (53.25,'insert','40 jars of mashed carrots'), (55.2,'medium','Empty jars around him'), (56.0,'close','Hug from a ghost'),
]
E = [
 ('S2+20','gulp',0.04), ('S3+14','cookie_crunch',0.05), ('S5+6','buzzer',0.03), ('S6+14','pop',0.05), ('S7+3','pop',0.05),
 ('S8+4','counter_tick',0.04), ('S9+3','blip',0.04), ('S10+19','point_chime',0.03,'onset','S11+2'), ('S11+4','pop',0.05), ('S12+4','counter_tick',0.04),
 ('S13+6','step',0.04), ('S13+18','step',0.04), ('S14+10','heartbeat',0.05), ('S16+8','blip',0.03),
 ('S17+8','point_chime',0.02), ('S17+14','point_chime',0.02), ('S17+20','point_chime',0.02), ('S18+6','scan_beep',0.04),
 ('S19+6','counter_tick',0.04), ('S20+4','counter_tick',0.04), ('S21+10','glitch',0.04), ('S22+10','buzzer',0.03),
 ('S23+10','big_step',0.05), ('S24+3','heartbeat',0.05), ('S25+0','title_boom',0.025), ('S26+2','pop',0.05),
 ('S27+44','heartbeat',0.05), ('S29+3','pop',0.06), ('S30+3','pop',0.06), ('S31+3','pop',0.06), ('S32+3','pop',0.06),
 ('S33+3','pop',0.06), ('S34+6','gulp',0.05), ('S35+4','counter_tick',0.04), ('S37+52','drone_hit',0.05),
]
build('11', S, E, music_from='S25')
