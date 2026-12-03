from iceage import build
shots = [(0.0, 'whenever it happened'), (1.5, 'someone first'), (3.2, 'walk into a continent'), (6.1, 'never seen'), (7.55, 'test 1'),
         (10.25, 'the road in'), (11.8, 'band in the dark'), (13.95, 'most dangerous', 'S22'), (16.1, 'the story'), (18.7, 'map: Asia'), (20.0, 'east to Beringia'),
         (22.1, 'zoom: Beringia', 'S23'), (24.25, 'Siberia and Alaska'), (27.85, 'low sea, dry land'), (30.9, 'DNA'), (33.85, 'ancestors'), (37.0, 'thousands of years'),
         (38.85, 'cut off'), (40.4, 'moving south'), (41.9, 'Beringian standstill'), (43.85, 'standstill on map', 'S24'), (46.0, 'still debated'), (47.15, 'small tough group'),
         (50.15, 'top of the world')]
events = [(0.0, 'roof_wind', 0.03), (3.4, 'step', 0.025), (7.2, 'drone_hit', 0.017), (10.25, 'select_draw', 0.025), (11.8, 'dread_drone', 0.025),
          (18.7, 'scan_beep', 0.025), (20.2, 'select_draw', 0.025), (23.9, 'pop', 0.025), (27.85, 'roof_wind', 0.025), (30.9, 'scan_beep', 0.025),
          (37.0, 'roof_wind', 0.02), (39.0, 'select_draw', 0.02), (43.2, 'point_chime', 0.02), (46.0, 'drone_hit', 0.015), (50.15, 'roof_wind', 0.03)]
build(4, shots, events)
