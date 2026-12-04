from iceage import build
shots = [(0.0, 'in some ways'), (1.25, 'more generous'), (3.75, 'not less'), (4.75, 'grass fed herds'), (7.3, 'herds fed predators'),
         (9.2, 'animals fed people'), (11.15, 'not only a killer'), (13.35, 'food walking'), (16.85, 'the pattern'), (19.15, 'could kill you'),
         (21.0, "couldn't live without"), (23.35, 'the cold'), (24.25, 'the animals'), (25.25, 'open land'), (26.45, 'speaking of animals'),
         (27.9, 'time to meet them'), (30.6, 'top of the food chain'), (32.95, 'a monster'), (35.7, 'short-faced bear'),
         (38.25, 'photo: skeleton'), (41.8, '900 kg'), (43.15, '2,000 lb'), (45.25, 'twice a grizzly'), (47.5, 'long legs'),
         (48.85, 'taller than any bear'), (51.7, 'on back legs'), (53.1, 'estimates'), (54.35, '10+ ft')]
events = [(0.0, 'roof_wind', 0.025), (4.75, 'select_draw', 0.018), (7.45, 'pop', 0.022), (9.45, 'pop', 0.022), (11.15, 'roof_wind', 0.025),
          (16.85, 'select_draw', 0.018), (19.2, 'drone_hit', 0.014), (23.35, 'roof_wind', 0.024), (24.2, 'pop', 0.016), (25.2, 'pop', 0.018),
          (28.3, 'heartbeat', 0.03), (30.6, 'select_draw', 0.016), (33.9, 'dread_drone', 0.018), (34.9, 'drone_hit', 0.012),
          (35.7, 'title_boom', 0.012), (41.8, 'drone_hit', 0.016), (43.15, 'pop', 0.018), (47.5, 'step', 0.025), (48.0, 'step', 0.025),
          (51.9, 'dread_drone', 0.012), (55.4, 'drone_hit', 0.012)]
build(9, shots, events)
