from iceage import build
shots = [(0.0, 'the worst moment'), (2.1, 'Ice Age America map', 'S25'), (3.85, 'not a moment of danger'), (6.85, 'the first step'), (8.3, 'the very first person', 'S26'), (10.4, 'map: Montana'), (12.45, 'a small grave'),
         (15.05, 'drop into this world'), (17.9, 'standing on open ground'), (20.35, 'south of the ice'), (22.2, '22,000'), (24.75, 'timeline'),
         (27.45, 'Last Glacial Maximum'), (29.15, 'coldest part'), (32.1, 'ice age curve'), (33.75, 'peak'), (35.65, 'whole planet'),
         (37.8, '10 F colder'), (41.15, 'only 10 degrees?'), (42.95, 'water locked in ice'), (46.4, 'oceans dropped'), (48.15, '400 feet'),
         (49.3, 'coastlines out'), (51.3, 'coast then and now'), (53.0, 'ice pushed south'), (56.1, 'northern US')]
events = [(0.0, 'roof_wind', 0.03), (4.9, 'pop', 0.025), (7.05, 'step', 0.03), (8.0, 'step', 0.03), (9.9, 'step', 0.035), (10.75, 'scan_beep', 0.025),
          (15.05, 'roof_wind', 0.03), (17.55, 'step', 0.03), (22.4, 'drone_hit', 0.02), (24.75, 'select_draw', 0.03), (27.45, 'title_boom', 0.02),
          (33.95, 'point_chime', 0.025), (35.65, 'select_draw', 0.025), (38.3, 'pop', 0.025), (42.95, 'roof_wind', 0.025),
          (46.4, 'dread_drone', 0.025), (48.9, 'pop', 0.025), (51.3, 'select_draw', 0.02), (53.0, 'roof_wind', 0.03)]
build(2, shots, events)
