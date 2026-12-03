from iceage import build
shots = [(0.0, 'city where New York is'), (3.0, 'buried by ice'), (4.4, 'the surprise'), (6.9, 'map: not covered'), (9.6, 'cold and dry'),
         (12.95, 'grass'), (14.2, 'spruce and pine'), (16.55, 'packed with giants'), (18.5, 'megafauna'), (21.6, 'giant animals'),
         (24.45, 'mammoths'), (25.45, 'giant sloths'), (26.9, 'huge bison'), (28.25, 'predators'), (30.25, 'where do humans come in'),
         (33.2, 'nobody agrees'), (36.4, 'map: New Mexico'), (39.4, 'photo: footprints'), (41.95, 'map: Idaho'), (44.35, '16,000'),
         (45.9, '13,000'), (48.4, 'Clovis spreads'), (51.8, 'photo: Clovis point'), (54.45, 'the date is a fight')]
events = [(0.0, 'roof_wind', 0.025), (2.55, 'drone_hit', 0.017), (3.75, 'title_boom', 0.02), (6.9, 'select_draw', 0.025), (9.65, 'roof_wind', 0.03),
          (16.15, 'title_boom', 0.014), (19.9, 'point_chime', 0.025), (24.45, 'pop', 0.03), (25.45, 'pop', 0.03), (26.9, 'pop', 0.03),
          (28.25, 'dread_drone', 0.025), (30.25, 'heartbeat', 0.03), (36.4, 'scan_beep', 0.025), (39.4, 'step', 0.025), (41.95, 'scan_beep', 0.025),
          (44.35, 'select_draw', 0.025), (45.9, 'drone_hit', 0.018), (48.4, 'pop', 0.025), (54.1, 'title_boom', 0.018)]
build(3, shots, events)
