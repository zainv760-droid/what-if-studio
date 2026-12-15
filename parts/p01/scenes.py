"""p01: Day 3652 opening + the anklet night + the morning. 34 shots cut on words_fix.json timing."""
import sys, os, json, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(os.path.dirname(HERE)))
from engine.shots import *
from engine.extra.cast import *
from engine.extra.poses import *
from engine.extra.props import *
from engine.extra.envs import *
from engine.extra.story_props import *

HERE = os.path.dirname(os.path.abspath(__file__))
TOTAL = json.load(open(os.path.join(HERE, 'meta.json')))['duration']
WORDS = json.load(open(os.path.join(HERE, 'words_fix.json')))   # corrected timing (words.json is wrong, see HANDOFF)


def bg(c, env, cam, dark=1.0, off=0.0):
    return background(cam, env, off * .2, off * .5, off, dark=dark, flick=c.flick)


def rings(img, cam, c, x, y, rate=1.6, col=(230, 235, 245), r0=34):
    """scream rings coming out of a mouth at world (x, y)"""
    for k in range(3):
        ph = (c.lt * rate + k / 3) % 1
        ov = img.copy()
        cv2.ellipse(ov, P(cam.p(x, y)), (int((r0 + 90 * ph) * cam.z),) * 2, 0, -38, 38, col, max(2, int(4 * cam.z)), cv2.LINE_AA)
        img[:] = cv2.addWeighted(ov, 1 - ph, img, ph, 0)


def hero(c, img, cam, x, who=None, p=None, face='worry', flip=False, sh=True):
    if sh: shadow(img, cam, x, GY + 2, 52, 8)
    return put(img, cam, who or HERO_28, x, GY, p or walk_steady(c.t), face, flip=flip, t=c.t)


# ---------------- 1-10: Day 3652, the fall, the scream
def s01(c):                                   # 0.0-1.7 hero walks right into the sunset
    cam = c.cam(z=(1.3, 1.45), cx=(600, 610), cy=(500, 500))
    img = bg(c, 'sunset_hill_road', cam, off=c.lt * 40)
    hero(c, img, cam, 600, face='worry')
    chip(c, 'DAY 3,652', anim='pop', t0=0.25)
    c.fx['fade'] = sm(0, .5, c.lt)
    return img


def s02(c):                                   # 1.7-4.0 past tables and balloons
    cam = c.cam(z=(1.2, 1.35), cx=(600, 640), cy=(480, 480))
    img = bg(c, 'party_road', cam, off=c.lt * 60)
    hero(c, img, cam, 560, face='worry')
    chip(c, 'DAY 3,652', anim='fade', t0=0.0, t1=0.6)
    return img


def s03(c):                                   # 4.0-5.6 the stage tips, Lily slips at the edge
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(440, 430), shake=4 * c.u)
    img = bg(c, 'stage_front', cam)
    st = stage(img, Cam(.45, 640, 400), 640, tilt=c.u * .5)
    lily_fall(img, Cam(1.0, 640, 400), 880, 330 + 40 * c.u, c.u * .5, c.t)
    return img


def s04(c):                                   # 5.6-6.9 Lily tucks and reaches
    cam = c.cam(z=(2.0, 2.4), cx=(640, 640), cy=(420, 440))
    img = bg(c, 'sunset_hill_close', cam)
    lily_fall(img, cam, 640, GY - 300 + 220 * c.u, c.u, c.t, flip=True)
    return img


def s05(c):                                   # 6.9-8.1 ten steps behind
    cam = c.cam(z=(1.0, 1.1), cx=(640, 600), cy=(470, 470))
    img = bg(c, 'sunset_hill_road', cam, off=c.lt * 50)
    for k in range(10):
        x = 900 - 60 * k - c.lt * 40
        cv2.ellipse(img, P(cam.p(x, GY + 10)), (int(10 * cam.z), int(4 * cam.z)), 0, 0, 360, (40, 40, 50), -1, cv2.LINE_AA)
    hero(c, img, cam, 940)
    put(img, cam, LILY_16, 360, GY, pose_stand(c.t), 'scared', t=c.t)
    chip(c, '10 STEPS', anim='pop', t0=0.35)
    return img


def s06(c):                                   # 8.1-9.4 hero from the front, hears the scream
    cam = c.cam(z=(1.8, 2.0), cx=(640, 640), cy=(430, 430))
    img = bg(c, 'highway', cam)
    hero(c, img, cam, 640, p=walk_steady(c.t), face='scared', flip=True)
    rings(img, cam, c, 520, 330)
    c.fx['red'] = .12
    return img


def s07(c):                                   # 9.4-10.6 Lily on the ground screaming
    cam = c.cam(z=(1.6, 1.8), cx=(640, 640), cy=(480, 470))
    img = bg(c, 'stage_ruins_road', cam)
    lily_fall(img, cam, 640, GY - 40, 1.0, c.t)
    rings(img, cam, c, 700, GY - 120)
    return img


def s08(c):                                   # 10.6-12.2 legs keep walking, 500 LB
    cam = c.cam(z=(2.6, 2.9), cx=(640, 650), cy=(GY - 70, GY - 70))
    img = bg(c, 'sunset_hill_close', cam, off=c.lt * 30)
    hero(c, img, cam, 640, p=walk_steady(c.t), face='strain')
    dust(img, c.t, 1.0, (150, 170, 190))
    return img


def s09(c):                                   # 12.2-14.0 hero shrinks into the sun, Lily tiny
    cam = c.cam(z=(1.0, 0.8), cx=(640, 640), cy=(470, 450))
    img = bg(c, 'sunset_hill_road', cam, off=c.lt * 20)
    hero(c, img, cam, 700 + 140 * c.u, face='worry')
    put(img, cam, LILY_16, 220, GY, lily_tuck_reach(1.0), 'scared', t=c.t)
    c.fx['fade'] = 1 - .6 * sm(1.0, 1.8, c.lt)
    return img


def s10(c):                                   # 14.0-15.7 ten years earlier: Lily 6, cereal
    cam = c.cam(z=(1.1, 1.25), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'porch', cam)
    put(img, cam, LILY_6, 700, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    chip(c, '10 YEARS EARLIER', anim='pop', t0=0.1)
    chip(c, '6', pos=(640, 170), anim='pop', t0=0.7)
    return img


SHOTS = [            # (start, end, fn, opts)
    (0.0, 1.7, s01, dict(amb='wind', sfx=[(0.25, 'ping', -17), (0.5, 'heavy_step', -15), (1.1, 'heavy_step', -15)])),
    (1.7, 4.0, s02, dict(trans='whip', amb='wind', sfx=[(0.3, 'heavy_step', -15), (1.0, 'heavy_step', -15), (1.7, 'heavy_step', -15)])),
    (4.0, 5.6, s03, dict(trans='zoom', amb='wind', sfx=[(0.1, 'sting', -14), (0.5, 'thud', -12)])),
    (5.6, 6.9, s04, dict(trans='cut', amb='wind', sfx=[(0.1, 'whoosh_down', -13)])),
    (6.9, 8.1, s05, dict(trans='whip', amb='wind', sfx=[(0.35, 'ping', -17), (0.5, 'tick', -16), (0.8, 'heavy_step', -15)])),
    (8.1, 9.4, s06, dict(trans='zoom', amb='wind', sfx=[(0.2, 'heartbeat', -13), (0.9, 'heartbeat', -13)])),
    (9.4, 10.6, s07, dict(trans='cut', amb='wind', sfx=[(0.1, 'sting', -15)])),
    (10.6, 12.2, s08, dict(trans='cut', amb='wind', sfx=[(0.3, 'heavy_step', -13), (0.9, 'clank', -14), (1.3, 'heavy_step', -13)])),
    (12.2, 14.0, s09, dict(trans='dissolve', amb='wind', sfx=[(0.2, 'heavy_step', -16), (1.0, 'heavy_step', -16)])),
    (14.0, 15.7, s10, dict(trans='dissolve', amb='birds', sfx=[(0.15, 'ping', -17), (0.4, 'bell', -18), (0.8, 'ping', -17)])),
    (15.7, TOTAL, s10, dict(trans='cut', amb='birds')),    # PLACEHOLDER until chunk 2
]
render = make_render(SHOTS, TOTAL, words=WORDS, hot={'fever', 'scream', 'anklet', 'falling', 'walking'})
