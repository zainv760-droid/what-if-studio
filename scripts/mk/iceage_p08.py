from iceage import build
shots = [(0.0, 'fire'), (1.65, 'lighter'), (3.55, 'back then'), (4.35, 'carried'), (6.2, 'protected'), (7.05, 'rebuilt'), (8.8, 'the catch'),
         (10.15, 'trees scarce'), (13.3, 'globe: elsewhere'), (15.7, 'bone'), (16.55, 'dung'), (17.15, 'shrubs'), (19.5, 'likely here too'),
         (22.2, 'tried this?'), (24.5, 'wind and damp sticks'), (26.1, 'hard'), (28.4, 'add hunger'), (29.95, 'burning calories'),
         (32.1, 'stay warm', 'S29'), (34.15, 'not any calories'), (35.85, 'fat'), (36.65, 'fat was gold'), (38.1, 'lean rabbit'), (40.5, 'in fact'),
         (41.35, 'lean meat, sick'), (45.2, 'starve while eating'), (47.7, 'it has a name'), (49.05, 'rabbit starvation'), (50.5, 'one more twist')]
events = [(0.0, 'roof_wind', 0.025), (2.5, 'copy_click', 0.025), (3.4, 'drone_hit', 0.012), (8.8, 'drone_hit', 0.014), (10.15, 'roof_wind', 0.03),
          (15.7, 'pop', 0.02), (16.55, 'pop', 0.02), (17.15, 'pop', 0.02), (24.5, 'roof_wind', 0.03), (28.15, 'heartbeat', 0.035),
          (35.85, 'pop', 0.02), (36.45, 'point_chime', 0.018), (40.45, 'select_draw', 0.015), (45.0, 'heartbeat', 0.035),
          (48.85, 'drone_hit', 0.015), (52.6, 'dread_drone', 0.015)]
build(8, shots, events)
