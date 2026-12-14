"""PART TEMPLATE. Copy this folder to parts/pNN/ (keep voice.mp3/words.json/meta.json that split_voice.py made) and edit SHOTS.
Cut every 1-2 s ON THE WORDS (use words.json + meta.json speech_segments). Different environment per beat. Read docs/ENGINE.md."""
import sys, os, json, math
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from engine.shots import *

HERE = os.path.dirname(os.path.abspath(__file__))
TOTAL = json.load(open(os.path.join(HERE, 'meta.json')))['duration']


def s_wide_gym(c):          # example: hero small on the left, lifter on the right, slow push-in
    cam = c.cam(z=(1.0, 1.1), cx=(640, 720), cy=(430, 405))
    return scene(c, 'gym', cam, hero=dict(face='worry'), lifter_=dict(phi=REST, crouch=math.sin(c.t * 2.2) * 2))


def s_hero_closeup(c):      # example: hero close-up (camera zoom on the vector art stays crisp)
    cam = c.cam(z=(2.4, 2.8), cx=(255, 262), cy=(GY - 90, GY - 90))
    c.fx['red'] = 0.15
    return scene(c, 'track', cam, hero=dict(face='scared', pose=pose_stand(c.t, 0.08)))


def s_run(c):               # example: running through a live landscape (tod 0..1 = day cycle, sf 0..4 = seasons)
    cam = Cam(1.0, 640, 400)
    img = landscape(c.lt, (c.lt / 0.85) % 1.0, 0.0, 1.0)
    p = c.lt * 2 * math.pi * 3.0
    stick(img, cam, 560, GY, 1.35, pose_run(p, 0.85, 0.25, 0.1), 'strain', t=c.t)
    return img


SHOTS = [            # (start, end, fn) in seconds inside THIS part, contiguous, last end == TOTAL
    (0.0, 2.0, s_wide_gym),
    (2.0, 3.5, s_hero_closeup),
    (3.5, TOTAL, s_run),
]
render = make_render(SHOTS, TOTAL)
