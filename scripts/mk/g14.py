from gro import build
S = [
 (0.0,'wide','Day 30: porch, door shut, crowd behind: I finished'), (1.1,'schematic','EVERY ITEM checked'), (2.0,'schematic','EVERY AISLE checked'),
 (3.0,'close','Just like you said: happy hero'), (4.15,'insert','You hold out the flowers'), (5.45,'medium','Will you marry me: Emma in the doorway'),
 (7.4,'close','She stares at you'), (8.65,'close','Long: hero sweats'), (9.35,'wide','Silent: crowd frozen, a leaf blows'),
 (10.15,'medium','She takes a step back'), (11.55,'close','No: big NO'), (12.35,'medium','She says: flowers droop'),
 (13.15,'close','The word hits: shock rings'), (14.55,'medium','Harder than any stomachache: hero doubles over'), (15.55,'close','What? you whisper'),
 (17.0,'close','Emma, you said...'), (18.25,'close','I said it was a challenge: Emma smug'), (19.75,'medium','I never said I would actually do it'),
 (22.4,'schematic','Rewards: star'), (23.7,'schematic','The hour: clock'), (24.6,'schematic','The kiss: lips'),
 (25.45,'close','Those were for fun'), (27.3,'medium','You did not actually think I would marry someone'), (29.7,'close','Someone who looks like...'),
 (30.5,'medium','She waves a hand at you'), (31.9,'close','She does not finish the sentence'), (33.4,'close','She does not have to'),
 (34.5,'wide','The crowd goes quiet'), (36.8,'insert','Somebody phone drops and cracks'), (38.2,'medium','Emma shrugs'),
 (39.3,'close','Sorry'), (40.15,'close','Not my type anymore'), (41.4,'close','Hero takes it'), (42.15,'medium','She closes the door'),
 (43.4,'insert','Click: lock'), (44.05,'wide','You stand on her porch'), (45.65,'medium','A hundred pounds heavier: 100 LB'),
 (47.2,'insert','Holding flowers'), (48.4,'insert','Flowers feel very very small'), (51.0,'close','Here is the thing'), (51.8,'schematic','It was never really about the groceries'),
]
E = [
 ('S1+8','step',0.03), ('S2+4','point_chime',0.03), ('S3+4','point_chime',0.03), ('S10+6','step',0.03), ('S11+0','heartbeat',0.05),
 ('S13+4','land',0.04), ('S19+4','sparkle',0.03), ('S20+4','blip',0.03), ('S21+4','pop',0.04), ('S29+18','crack',0.05),
 ('S35+14','clink',0.05), ('S37+14','heartbeat',0.04), ('S39+10','blip',0.02),
]
build('14', S, E, music_from='S36')
