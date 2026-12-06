from gro import build
S = [
 (0.0,'wide','Porch after "No": hero, drooping flowers, shut door'), (1.0,'insert','Price tag with a heart, the number climbing'),
 (3.55,'schematic','30 DAYS'), (4.65,'schematic','30,000 ITEMS'), (6.5,'close','Price still not enough: tired face, dead flowers'),
 (8.4,'medium','You did not lose a bet: THE BET crossed out'), (9.7,'insert','Thirty days: calendar crossed off'),
 (11.05,'schematic','Your health: heart cracks, ECG line'), (12.2,'insert','Your guitar: dusty guitar'),
 (13.1,'close','You found out something important'), (14.9,'medium','Who your friends are: FRIENDS chip, smile'),
 (16.8,'wide','Dylan walks up the street with a wheelchair'), (18.8,'insert','Wheelchair rolls in'),
 (19.7,'medium','Mr. Dunkley with a gift basket'), (21.8,'schematic','Kind comments on a phone, hearts float'),
 (24.6,'close','You stare at the sky: low angle'), (26.1,'close','You start to laugh'), (27.5,'wide','Finally over: arms up, flowers dropped'),
 (29.2,'schematic','Comment box: tell me in the comments'), (30.6,'schematic','Would you have taken Emma\'s challenge?'),
 (32.3,'schematic','TAKE IT or WALK AWAY, day one'), (34.4,'schematic','Tell me why: reply box'), (35.2,'schematic','SUBSCRIBE button + bell'),
 (37.9,'wide','The store is empty, night'), (39.5,'schematic','Viral grid: the internet knows your face'),
 (41.1,'medium','New message buzzes on the phone'), (43.1,'insert','Notification: Big Bite Foods'),
 (45.8,'insert','Email header, subject line coming'), (47.2,'insert','Subject typed: eat our entire warehouse?'),
 (49.4,'wide','The warehouse, BIG BITE FOODS sign'), (50.9,'close','So what would you say? shocked face'),
]
E = [
 ('S2+14','counter_tick',0.04), ('S3+6','point_chime',0.03), ('S4+6','counter_tick',0.03), ('S7+12','blip',0.03),
 ('S8+8','crack',0.05), ('S9+4','land',0.03), ('S12+6','step',0.03), ('S12+18','step',0.03), ('S13+2','clink',0.03),
 ('S14+8','pop',0.04), ('S15+4','pop',0.03), ('S15+22','pop',0.03), ('S15+40','pop',0.03), ('S15+58','pop',0.03),
 ('S21+4','pop',0.04), ('S23+28','copy_click',0.04), ('S23+34','ding',0.04),
 ('S24+0','roof_wind',0.02,'onset','S25'), ('S25+0','glitch',0.03), ('S26+6','blip',0.03), ('S26+20','blip',0.03),
 ('S28+8','pop',0.04), ('S29+6','blip',0.03), ('S31+16','heartbeat',0.04),
]
build('15', S, E, music_from='S11')
