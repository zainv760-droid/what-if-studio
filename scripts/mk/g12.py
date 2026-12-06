from gro import build
S = [
 (0.0,'wide','Hero walks into the PET AISLE'), (2.05,'close','You stare: eyes on the biscuits'), (2.95,'insert','Dog biscuit box on the shelf'),
 (3.85,'medium','You read the rule in your head: thought bubble'), (5.75,'insert','Rule card: EVERY ITEM'), (6.95,'medium','You look at Mr. Dunkley'),
 (9.2,'close','Dunkley shakes his head'), (10.95,'medium','FOOD ONLY bubble'), (12.05,'close','You nod'),
 (12.8,'medium','Relief floods your body'), (14.5,'medium','Then he adds: Dunkley raises a finger'), (15.3,'insert','EXCEPT the dog biscuits'),
 (16.7,'close','Dunkley: technically edible'), (18.25,'close','Dunkley: for humans, I mean'), (19.5,'insert','LEGALLY stamp'),
 (20.25,'close','Your soul leaves your body'), (21.95,'insert','One dog biscuit in hand'), (23.6,'close','Tastes like sadness: rain cloud'),
 (25.2,'insert','Crunchy cardboard: biscuit splits to cardboard'), (26.25,'wide','You eat all of them: empty boxes'), (27.4,'close','Never speak of this again: zipped lips'),
 (29.55,'schematic','DAY 29'), (30.7,'medium','One shelf left'), (32.5,'wide','The candy aisle sign'),
 (33.65,'close','Love and hate at the same time'), (36.4,'insert','All that is left: an empty shelf'), (37.5,'insert','One tiny lemon candy'),
 (39.4,'schematic','ONE'), (40.15,'insert','All alone, shining like a little yellow trophy'), (43.7,'close','You pick it up'),
 (44.5,'insert','You hold it in your fingers'), (46.05,'close','You promise yourself'), (47.35,'insert','Crossed-out food: never again'),
 (48.9,'close','Last look at the candy'), (50.3,'wide','The store is quiet'), (51.65,'wide','The crowd is gone'), (52.85,'wide','Dunkley turns off half the lights'),
]
E = [
 ('S1+6','step',0.04), ('S1+18','step',0.04), ('S4+8','pop',0.05), ('S5+3','paper_land',0.05), ('S6+6','step',0.03),
 ('S8+6','pop',0.05), ('S9+4','blip',0.03), ('S10+6','sparkle',0.04), ('S12+10','buzzer',0.03), ('S13+4','pop',0.05),
 ('S15+4','land',0.05), ('S16+2','power_down',0.04), ('S17+6','cookie_crunch',0.05), ('S18+10','gulp',0.04),
 ('S19+3','cookie_crunch',0.05), ('S20+8','tumble',0.04), ('S21+8','pop',0.04), ('S22+0','point_chime',0.03),
 ('S25+10','heartbeat',0.05), ('S27+6','sparkle',0.04), ('S28+2','ding',0.04), ('S29+8','sparkle',0.04),
 ('S30+4','pop',0.04), ('S31+6','heartbeat',0.05), ('S33+8','buzzer',0.03), ('S35+0','roof_wind',0.06,'onset','S37'),
 ('S37+8','switch_off',0.08), ('S37+14','power_down',0.04),
]
build('12', S, E, music_from='S22')
