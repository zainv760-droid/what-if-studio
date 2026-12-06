from gro import build
S = [
 (0.0,'insert','Candy raised to your mouth'), (1.35,'close','Sour: face scrunches'), (2.45,'close','Perfect: eyes closed, happy, sparkles'),
 (3.65,'wide','You lie down on the empty store floor'), (5.1,'close','You cry: tears'), (5.85,'wide','The store is empty: tiny hero on the floor'),
 (7.0,'close','You did it: tearful smile'), (7.85,'schematic','TEN: THE ANSWER'), (9.35,'schematic','DAY 30'),
 (10.25,'wide','You wake up in a store with no food: sit up, look around'), (12.55,'insert','Not one grain of rice: bare rice shelf, one grain'),
 (13.95,'insert','Not one bag of chips: bare clip strip'), (15.55,'wide','The shelves are bare: aisle'), (17.05,'medium','The fridge hums with nothing inside'),
 (18.75,'medium','Mr. Dunkley hands you a certificate'), (20.3,'insert','Rolled certificate with a ribbon'), (21.15,'insert','Certificate: FAIRMART MOST DEDICATED CUSTOMER'),
 (23.5,'medium','You hug him'), (24.35,'insert','You almost break him: squeezed'), (25.6,'close','He survives. Barely.'),
 (27.2,'medium','You cannot fit in your car'), (28.4,'wide','So you walk: out of the store'), (29.45,'schematic','It takes two hours: clock'),
 (31.1,'wide','Past the school'), (32.4,'wide','Past the park'), (33.35,'wide','Past the courtyard where it all began'),
 (35.35,'insert','Each step: heavy boot, dust'), (36.25,'medium','Like carrying a refrigerator'), (37.95,'wide','Emma house: you stop'),
 (39.3,'insert','You hold flowers in one hand'), (40.95,'wide','A crowd follows from a distance'), (42.9,'insert','Phones filming: REC'),
 (43.6,'insert','You knock'), (44.35,'insert','Once'), (45.05,'insert','Twice'), (45.85,'insert','Three times'),
 (46.85,'wide','The door opens'), (48.0,'medium','Emma looks at you'), (49.05,'close','Her jaw drops'), (50.4,'close','Oh my gosh, she says'),
 (52.35,'medium','What happened to you?'), (53.85,'close','You smile'), (54.75,'close','A proud, exhausted smile'),
]
E = [
 ('S1+8','blip',0.03), ('S2+4','gulp',0.04), ('S3+6','sparkle',0.04), ('S4+14','land',0.05), ('S5+8','pop',0.03),
 ('S6+0','roof_wind',0.02,'onset','S8'), ('S8+4','ding',0.04), ('S9+3','point_chime',0.03), ('S10+10','sleep_breath',0.03),
 ('S11+10','blip',0.03), ('S13+12','pop',0.03), ('S14+2','heartbeat',0.04), ('S15+8','paper_land',0.05),
 ('S16+4','paper_land',0.04), ('S17+6','sparkle',0.04), ('S18+6','land',0.04), ('S19+6','crack',0.05), ('S20+8','gulp',0.04),
 ('S21+6','buzzer',0.03), ('S22+6','step',0.04), ('S22+20','step',0.04), ('S23+6','counter_tick',0.03), ('S24+6','step',0.04),
 ('S25+6','step',0.04), ('S26+6','step',0.04), ('S27+4','big_step',0.05), ('S28+10','land',0.04), ('S29+4','step',0.03),
 ('S31+4','step',0.03), ('S32+6','scan_beep',0.03), ('S33+8','clink',0.05), ('S34+4','clink',0.05), ('S35+4','clink',0.05),
 ('S36+4','clink',0.05), ('S37+8','land',0.04), ('S38+10','gasp',0.05), ('S39+6','pop',0.04), ('S43+12','heartbeat',0.04),
]
build('13', S, E, music_from='S15')
