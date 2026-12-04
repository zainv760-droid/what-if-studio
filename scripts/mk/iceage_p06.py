from iceage import build
shots = [(0.0, 'between ice walls'), (3.7, 'the catch'), (5.05, 'opened late'), (8.5, 'cold'), (11.2, 'mud and wind'), (13.3, 'nothing to eat'),
         (15.05, 'road to nowhere'), (16.6, 'maybe both'), (18.3, 'maybe neither'), (19.3, 'route not found'), (21.95, 'nobody knows'),
         (23.25, 'think about it'), (25.2, 'no one to call'), (27.5, 'what is ahead'), (29.45, 'food runs out'), (30.8, 'weather turns'),
         (32.05, 'broken leg'), (33.6, 'no rescue, no second try'), (36.4, 'every mile a bet'), (39.0, 'they made it'),
         (40.45, 'something important'), (42.5, 'not lost wanderers'), (45.8, 'experts'), (47.2, 'fire'), (48.45, 'tools'), (49.15, 'language'),
         (49.95, 'knowledge'), (52.0, 'coldest edge')]
events = [(0.0, 'roof_wind', 0.03), (3.55, 'drone_hit', 0.016), (5.1, 'select_draw', 0.02), (11.0, 'roof_wind', 0.025), (14.9, 'pop', 0.025),
          (16.6, 'pop', 0.025), (18.3, 'pop', 0.02), (21.7, 'heartbeat', 0.035), (25.2, 'blip', 0.025), (29.45, 'pop', 0.02),
          (30.8, 'roof_wind', 0.035), (33.35, 'drone_hit', 0.018), (36.15, 'step', 0.025), (38.7, 'title_boom', 0.014), (43.9, 'pop', 0.015),
          (45.65, 'point_chime', 0.02), (47.2, 'select_draw', 0.018), (51.8, 'roof_wind', 0.03)]
build(6, shots, events)
