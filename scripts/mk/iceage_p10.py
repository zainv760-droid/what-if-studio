from iceage import build
shots = [(0.0, 'still debated'), (2.75, 'hunter?'), (4.5, 'bully?'), (7.0, 'stole kills'), (8.85, 'looking enormous'), (11.45, 'not near dinner'),
         (14.5, 'American lion'), (16.7, 'bigger than today'), (19.05, 'skull and jaws'), (22.45, 'huge prey'), (23.4, 'groups?'),
         (26.35, 'like modern lions'), (27.9, 'not sure'), (29.3, 'saber-tooth'), (31.0, 'photo: Smilodon'), (32.2, 'heavy as tiger'),
         (34.15, 'stronger'), (35.6, 'wrestler arms'), (37.2, 'teeth = hand'), (39.35, 'stab deep'), (41.6, 'and finally'),
         (42.5, 'dire wolves'), (44.35, 'heavier'), (46.0, 'bite'), (47.55, 'you would expect'), (49.35, 'humans in middle')]
events = [(0.0, 'select_draw', 0.016), (2.75, 'step', 0.022), (4.5, 'drone_hit', 0.012), (8.9, 'step', 0.025), (9.6, 'step', 0.025),
          (11.5, 'roof_wind', 0.022), (14.5, 'title_boom', 0.012), (16.8, 'pop', 0.018), (19.1, 'select_draw', 0.016), (20.1, 'crack', 0.016),
          (23.4, 'roof_wind', 0.02), (28.2, 'blip', 0.016), (29.3, 'dread_drone', 0.016), (31.0, 'title_boom', 0.012), (32.2, 'pop', 0.016),
          (34.2, 'drone_hit', 0.012), (37.8, 'point_chime', 0.016), (39.85, 'crack', 0.018), (41.6, 'heartbeat', 0.025),
          (42.5, 'drone_hit', 0.012), (44.4, 'pop', 0.016), (46.05, 'crack', 0.016), (47.6, 'select_draw', 0.014), (49.4, 'dread_drone', 0.014)]
build(10, shots, events)
