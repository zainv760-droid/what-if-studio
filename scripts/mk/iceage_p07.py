from iceage import build
shots = [(0.0, 'land of giants'), (2.75, 'first thing'), (5.4, 'freeze them'), (8.45, 'the cold'), (10.1, 'sneakier than a bear'),
         (12.85, 'simple fact'), (14.25, 'freezing wind'), (15.45, 'wet vs animal'), (18.9, 'wet clothes pull heat'), (21.7, 'wet vs dry'),
         (23.6, 'thin ice'), (25.75, 'sleet'), (27.15, 'hands fail'), (29.85, 'hands stop'), (31.7, 'no fire'), (33.0, 'no repairs'),
         (34.6, 'nothing'), (36.15, 'clothing was life'), (37.85, 'photo: bone needle'), (40.95, 'needle'), (42.7, 'sewing'),
         (44.6, 'not just skins'), (47.05, 'sewing matters'), (48.35, 'gaps let wind in'), (50.75, 'fitted coat'), (52.55, 'fur inward'),
         (54.2, 'survival machine')]
events = [(0.0, 'roof_wind', 0.03), (5.15, 'drone_hit', 0.016), (8.45, 'select_draw', 0.02), (12.5, 'point_chime', 0.02), (14.25, 'roof_wind', 0.035),
          (18.65, 'pop', 0.02), (23.9, 'crack', 0.03), (25.75, 'roof_wind', 0.025), (27.4, 'heartbeat', 0.035), (31.7, 'pop', 0.02),
          (33.0, 'pop', 0.02), (34.35, 'drone_hit', 0.016), (36.15, 'select_draw', 0.02), (40.95, 'point_chime', 0.015),
          (47.05, 'select_draw', 0.015), (48.35, 'roof_wind', 0.03), (54.0, 'title_boom', 0.012)]
build(7, shots, events)
