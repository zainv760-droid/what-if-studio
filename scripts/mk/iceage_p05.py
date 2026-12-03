from iceage import build
shots = [(0.0, 'the real problem'), (2.15, 'map: get past the ice'), (4.95, 'two ideas'), (6.1, 'how?', 'S25'), (7.8, 'map: coast road'), (9.0, 'the coast road', 'S27'), (10.15, 'boats'),
         (12.0, 'hugging the shore'), (13.15, 'patch to patch'), (15.95, 'kelp highway'), (18.65, 'footage: kelp forest'), (21.65, 'fish'),
         (22.5, 'seals and birds'), (24.1, 'sounds pleasant'), (25.7, 'the water'), (27.5, 'freezing water'), (30.0, 'strength gone'),
         (32.2, 'skin boat'), (35.35, 'children and elders'), (37.4, 'no map'), (38.45, 'no lifeboats'), (39.95, 'boat flips'),
         (42.2, 'map: through the middle'), (45.5, 'ice sheets pull apart'), (47.9, 'pulled apart', 'S26'), (49.7, 'a gap'), (50.75, 'ice-free corridor')]
events = [(0.0, 'roof_wind', 0.03), (1.85, 'drone_hit', 0.015), (5.2, 'pop', 0.025), (5.7, 'pop', 0.025), (7.8, 'select_draw', 0.025),
          (10.15, 'roof_wind', 0.025), (15.7, 'point_chime', 0.02), (22.55, 'pop', 0.02), (25.45, 'dread_drone', 0.025), (27.5, 'roof_wind', 0.025),
          (31.0, 'heartbeat', 0.035), (31.8, 'heartbeat', 0.03), (37.65, 'pop', 0.02), (38.7, 'pop', 0.02), (41.0, 'drone_hit', 0.025),
          (42.2, 'select_draw', 0.025), (46.2, 'scan_beep', 0.02), (49.45, 'title_boom', 0.015)]
build(5, shots, events)
