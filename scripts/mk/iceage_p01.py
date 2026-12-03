from iceage import build
shots = [(0.0, 'time machine in your hands'), (2.6, 'pick any moment: dial spins'), (6.0, 'not this one'), (7.55, '20,000 years ago'),
         (9.6, 'ice wall, a mile thick'), (12.9, 'map: ice on Canada + north US'), (16.65, 'dry grassland'), (20.5, 'wind never stops'),
         (22.55, 'shapes in the grass'), (24.2, 'bigger lions'), (26.8, 'bear vs basketball hoop'), (30.0, 'elephants (mammoth)'),
         (31.15, 'one tusk = two men'), (34.05, 'animals the worst part?'), (36.1, 'human alone, eyes'), (38.25, "they weren't"),
         (39.1, 'so what was?'), (40.45, 'walking into the snow'), (41.9, 'the real killer ?'), (44.9, '? > bear, lion'),
         (46.5, 'people at the fire'), (48.8, 'not helpless')]
events = [(0.0, 'roof_wind', 0.03), (2.6, 'select_draw', 0.03), (6.4, 'drone_hit', 0.018), (7.6, 'title_boom', 0.025),
          (12.9, 'scan_beep', 0.03), (20.5, 'roof_wind', 0.05), (22.6, 'dread_drone', 0.03), (24.2, 'pop', 0.03),
          (34.1, 'pop', 0.03), (36.2, 'heartbeat', 0.045), (38.3, 'drone_hit', 0.025), (39.9, 'heartbeat', 0.05),
          (41.9, 'dread_drone', 0.035), (46.5, 'roof_wind', 0.03)]
build(1, shots, events)
