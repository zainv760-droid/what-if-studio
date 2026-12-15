"""envs: ONE import registers all 28 story environments in ENVS (and gives walk_land).

    from engine.extra.envs import *          # lawn_ring_*, kitchen, ... cake_stage + walk_land(t, season, tod)
    img = background(cam, 'lawn_ring_day', ...)

Sources (each still importable alone): envs_1 (A), envs_2 (B), envs_3 (C, walk_land), envs_4 (D).
Catalog: docs/ASSETS.md.  Sheet: references/envs-sheet.jpg
"""
from engine.extra import envs_1, envs_2, envs_3, envs_4
from engine.extra.envs_3 import walk_land

ENV_GROUPS = {
    'A': ['lawn_ring_day', 'lawn_ring_dusk', 'lawn_ring_night', 'kitchen', 'living_room', 'dad_garage', 'mailbox_street'],
    'B': ['desert_day', 'desert_night', 'city_street_day', 'city_street_night', 'bridge_day', 'highway',
          'mountain_pass', 'snow_road', 'rain_road'],
    'C': ['tv_studio', 'driveway_truck', 'meeting_room', 'vance_office', 'road_wall', 'road_gate'],
    'D': ['party_road', 'stage_front', 'sunset_hill_road', 'sunset_hill_close', 'stage_ruins_road', 'cake_stage'],
}
ENV_NAMES = [n for g in 'ABCD' for n in ENV_GROUPS[g]]       # the 28 new ones, story order of files

__all__ = ['envs_1', 'envs_2', 'envs_3', 'envs_4', 'walk_land', 'ENV_GROUPS', 'ENV_NAMES']
