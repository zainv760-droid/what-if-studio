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


# ---------------- 11-22: ten years earlier, the fever, the doctors, the old woman
def pose(**kw):
    p = pose_stand(0); p.update(kw); return p


SHRUG = lambda t: pose(lean=-.02, aa=[2.3 + .1 * math.sin(t * 5), 2.3], ab=[1.2, 1.2])


def s11(c):                                   # 15.7-17.0 spoon to mouth, close
    cam = c.cam(z=(2.0, 2.3), cx=(640, 650), cy=(GY - 120, GY - 130))
    img = bg(c, 'yard', cam)
    p = pose_stand(c.t); k = .5 + .5 * math.sin(c.lt * 7)
    p['ab'] = [1.2 + 1.2 * k, 1.8 + 1.0 * k]
    put(img, cam, LILY_6, 660, GY, p, 'happy', flip=True, t=c.t)
    return img


def s12(c):                                   # 17.0-18.0 hero (18) watches from the side
    cam = c.cam(z=(1.1, 1.2), cx=(600, 620), cy=(470, 470))
    img = bg(c, 'porch_side', cam)
    put(img, cam, LILY_6, 820, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    shadow(img, cam, 460, GY + 2, 52, 8)
    put(img, cam, HERO_18, 460, GY, pose_stand(c.t, .04), 'calm', t=c.t)
    return img


def s13(c):                                   # 18.0-19.6 You are eighteen
    cam = c.cam(z=(1.5, 1.75), cx=(640, 640), cy=(430, 430))
    img = bg(c, 'street_am', cam)
    shadow(img, cam, 640, GY + 2, 52, 8)
    put(img, cam, HERO_18, 640, GY, pose_stand(c.t), 'calm', t=c.t)
    chip(c, '18', anim='pop', t0=0.3, size=96)
    return img


def s14(c):                                   # 19.6-20.9 Lily in bed, red pulse
    cam = c.cam(z=(1.7, 1.9), cx=(640, 650), cy=(500, 500))
    img = bg(c, 'bedroom', cam)
    put(img, cam, LILY_6, 640, GY - 40, DOWN_L(c.t), 'worry', deg=-84, t=c.t)
    c.fx['red'] = .10 + .12 * (.5 + .5 * math.sin(c.lt * 7))
    return img


def DOWN_L(t):
    return pose(lean=.02, la=[.05, -.05], lb=[-.02, -.1], aa=[.3, .4], ab=[.4, .5])


def s15(c):                                   # 20.9-22.2 hero at the bedside
    cam = c.cam(z=(1.2, 1.35), cx=(600, 620), cy=(470, 470))
    img = bg(c, 'bed_window', cam)
    shadow(img, cam, 520, GY + 2, 52, 8)
    p = pose_stand(c.t, .06)
    put(img, cam, HERO_18, 520, GY, p, 'worry', t=c.t)
    c.fx['red'] = .08
    return img


def s16(c):                                   # 22.2-23.9 three doctors shrug
    cam = c.cam(z=(1.0, 1.1), cx=(640, 640), cy=(470, 460))
    img = bg(c, 'corridor', cam)
    for i, x in enumerate((420, 640, 860)):
        k = sm(.25 + .35 * i, .55 + .35 * i, c.lt)
        p = SHRUG(c.t) if k > .5 else pose_stand(c.t)
        shadow(img, cam, x, GY + 2, 52, 8)
        put(img, cam, DOCTORS[i], x, GY, p, 'calm', t=c.t)
    chip(c, 'THREE DOCTORS', anim='pop', t0=0.15)
    return img


def s17(c):                                   # 23.9-25.2 the fourth doctor, chin down
    cam = c.cam(z=(1.5, 1.7), cx=(660, 680), cy=(470, 470))
    img = bg(c, 'exam_room', cam)
    shadow(img, cam, 760, GY + 2, 52, 8)
    put(img, cam, DOCTORS[3], 760, GY, stand('DOCTOR_4', c.t), 'worry', t=c.t)
    put(img, cam, HERO_18, 480, GY, pose_stand(c.t), 'worry', t=c.t)
    return img


def s18(c):                                   # 25.2-26.3 he turns away
    cam = c.cam(z=(1.7, 1.9), cx=(640, 650), cy=(455, 455))
    img = bg(c, 'office', cam)
    shadow(img, cam, 760, GY + 2, 52, 8)
    put(img, cam, DOCTORS[3], 760, GY, stand('DOCTOR_4', c.t), 'worry', flip=False, t=c.t)
    put(img, cam, HERO_18, 480, GY, pose_stand(c.t), 'scared', t=c.t)
    return img


def s19(c):                                   # 26.3-28.3 that night, bus stop, old woman waits
    cam = c.cam(z=(1.1, 1.25), cx=(640, 700), cy=(470, 470))
    img = bg(c, 'bus_stop', cam)
    shadow(img, cam, 800, GY + 2, 52, 8)
    put(img, cam, 'OLD_WOMAN', 800, GY, stand('OLD_WOMAN', c.t), 'calm', flip=True, t=c.t)
    hx = 160 + 330 * sm(0, 1.8, c.lt)
    shadow(img, cam, hx, GY + 2, 52, 8)
    put(img, cam, HERO_18, hx, GY, walk_steady(c.t, rate=1.4), 'worry', t=c.t)
    chip(c, 'THAT NIGHT', anim='pop', t0=0.15)
    return img


def s20(c):                                   # 28.3-29.6 she holds out her hand
    cam = c.cam(z=(1.5, 1.7), cx=(640, 650), cy=(475, 475))
    img = bg(c, 'night_street', cam)
    p = stand('OLD_WOMAN', c.t)
    arm_to(p, 1, 760, GY, .92, (760 - 70 * sm(0, .8, c.lt), GY - 150))
    shadow(img, cam, 760, GY + 2, 52, 8)
    put(img, cam, 'OLD_WOMAN', 760, GY, p, 'calm', flip=True, t=c.t)
    put(img, cam, HERO_18, 480, GY, pose_stand(c.t), 'worry', t=c.t)
    return img


def s21(c):                                   # 29.6-30.7 the iron anklet in her palm
    cam = c.cam(z=(1.0, 1.1), cx=(640, 640), cy=(400, 400))
    img = bg(c, 'lamp_alley', cam)
    anklet(img, cam, (640, 400), 90 + 6 * math.sin(c.t * 3), c.t)
    return img


def s22(c):                                   # 30.7-32.8 "Ten years on your feet"
    cam = c.cam(z=(1.5, 1.7), cx=(660, 680), cy=(475, 475))
    img = bg(c, 'bus_stop', cam, off=100)
    shadow(img, cam, 780, GY + 2, 52, 8)
    put(img, cam, 'OLD_WOMAN', 780, GY, stand('OLD_WOMAN', c.t), 'calm', flip=True, t=c.t)
    put(img, cam, HERO_18, 480, GY, pose_stand(c.t), 'worry', t=c.t)
    chip(c, '10 YEARS', anim='pop', t0=0.35)
    return img


# ---------------- 23-34: the warning, the Click, the morning
def s23(c):                                   # 32.8-34.9 Lily's lit window, hero small
    cam = c.cam(z=(1.0, 1.15), cx=(640, 600), cy=(470, 470))
    img = bg(c, 'lawn_ring_night', cam, dark=1.0)
    shadow(img, cam, 420, GY + 2, 52, 8)
    put(img, cam, HERO_18, 420, GY, pose_stand(c.t, .05), 'worry', t=c.t)
    return img


def s24(c):                                   # 34.9-38.0 Lily sick, red flicker
    cam = c.cam(z=(1.6, 1.9), cx=(640, 650), cy=(500, 500))
    img = bg(c, 'bedroom', cam)
    put(img, cam, LILY_6, 640, GY - 40, DOWN_L(c.t), 'scared', deg=-84, t=c.t)
    fl = .5 + .5 * math.sin(c.lt * 9 + 2 * math.sin(c.lt * 3))
    c.fx['red'] = .12 + .18 * fl
    chip(c, 'STOP ONCE', anim='shake', t0=0.1)
    return img


def s25(c):                                   # 38.0-39.7 you think she is crazy
    cam = c.cam(z=(1.5, 1.7), cx=(640, 650), cy=(475, 475))
    img = bg(c, 'night_street', cam)
    shadow(img, cam, 640, GY + 2, 52, 8)
    p = pose_stand(c.t); p['tilt'] = .12 * math.sin(c.lt * 2.5)
    put(img, cam, HERO_18, 640, GY, p, 'worry', t=c.t)
    return img


def s26(c):                                   # 39.7-42.2 coughing through the window, light flickers
    cam = c.cam(z=(1.0, 1.4), cx=(640, 600), cy=(470, 450))
    fl = 1.0 - .35 * (math.sin(c.lt * 23) > .4)
    img = bg(c, 'lawn_ring_night', cam, dark=fl)
    shadow(img, cam, 520, GY + 2, 52, 8)
    put(img, cam, HERO_18, 520, GY, pose_stand(c.t, .06), 'scared', t=c.t)
    return img


def s27(c):                                   # 42.2-43.0 CLICK: the anklet locks
    cam = c.cam(z=(1.0, 1.15), cx=(640, 640), cy=(400, 400), shake=10 * max(0, 1 - c.lt / .3))
    img = bg(c, 'lamp_alley', cam)
    anklet(img, cam, (640, 400), 100 - 12 * sm(0, .12, c.lt), c.t)
    c.fx['flash'] = .6 * max(0, 1 - max(0, c.lt - .1) / .1) if c.lt > .1 else 0
    return img


def s28(c):                                   # 43.0-44.5 right foot moves by itself
    cam = c.cam(z=(2.3, 2.5), cx=(640, 650), cy=(GY - 90, GY - 90))
    img = bg(c, 'night_street', cam)
    k = sm(.3, .9, c.lt)
    p = walk_steady(c.t) if k > .5 else pose_stand(c.t)
    shadow(img, cam, 640, GY + 2, 52, 8)
    put(img, cam, HERO_18W, 640, GY, p, 'scared', t=c.t)
    return img


def s29(c):                                   # 44.5-45.7 then the left
    cam = c.cam(z=(2.3, 2.5), cx=(640, 650), cy=(GY - 90, GY - 90))
    img = bg(c, 'night_street', cam, off=c.lt * 50)
    shadow(img, cam, 640, GY + 2, 52, 8)
    put(img, cam, HERO_18W, 640, GY, walk_steady(c.t), 'scared', t=c.t)
    return img


def s30(c):                                   # 45.7-47.5 you did not tell them to
    cam = c.cam(z=(1.6, 1.8), cx=(640, 640), cy=(470, 470))
    img = bg(c, 'night_road', cam, off=c.lt * 60)
    shadow(img, cam, 640, GY + 2, 52, 8)
    put(img, cam, HERO_18W, 640, GY, walk_steady(c.t), 'scared', t=c.t)
    c.fx['red'] = .08
    return img


def s31(c):                                   # 47.5-48.9 by morning, sunrise walk
    cam = Cam(1.0, W / 2, H / 2)
    img = walk_land(c.lt, season=1.0, tod=.02 + .1 * c.u)
    shadow(img, cam, 560, GY + 2, 52, 8)
    put(img, cam, HERO_18W, 560, GY, walk_steady(c.t), 'worry', t=c.t)
    chip(c, 'MORNING', anim='pop', t0=0.15)
    return img


def s32(c):                                   # 48.9-50.0 kitchen, Lily healthy
    cam = c.cam(z=(1.2, 1.35), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'kitchen', cam)
    shadow(img, cam, 700, GY + 2, 40, 7)
    put(img, cam, LILY_6, 700, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    return img


def s33(c):                                   # 50.0-51.6 she runs outside in her socks
    cam = c.cam(z=(1.0, 1.1), cx=(640, 600), cy=(470, 470))
    img = bg(c, 'lawn_ring_day', cam)
    x = 980 - 380 * sm(0, 1.6, c.lt)
    shadow(img, cam, x, GY + 2, 40, 7)
    put(img, cam, LILY_6, x, GY, lily_run(c.t), 'happy', flip=True, t=c.t)
    return img


def s34(c):                                   # 51.6-53.33 arms open, hero still walking toward her
    cam = c.cam(z=(1.0, 1.25), cx=(640, 660), cy=(470, 460))
    img = bg(c, 'lawn_ring_day', cam)
    shadow(img, cam, 760, GY + 2, 40, 7)
    put(img, cam, LILY_6, 760, GY, open_arms(c.t, run=False), 'happy', flip=True, t=c.t)
    hx = 120 + 170 * c.u
    shadow(img, cam, hx, GY + 2, 52, 8)
    put(img, cam, HERO_18W, hx, GY, walk_steady(c.t), 'worry', t=c.t)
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
    (14.0, 15.7, s10, dict(trans='dissolve', amb='birds', sfx=[(0.15, 'ping', -17), (0.4, 'ping', -18), (0.8, 'ping', -17)])),
    (15.7, 17.0, s11, dict(trans='cut', amb='birds', sfx=[(0.2, 'spoon', -16), (0.6, 'spoon', -16), (1.0, 'spoon', -16)])),
    (17.0, 18.0, s12, dict(trans='whip', amb='birds', sfx=[(0.3, 'swell', -22)])),
    (18.0, 19.6, s13, dict(trans='zoom', amb='traffic', sfx=[(0.3, 'ping', -17)])),
    (19.6, 20.9, s14, dict(trans='dip', amb='room', sfx=[(0.1, 'heartbeat', -12), (0.7, 'heartbeat', -12)])),
    (20.9, 22.2, s15, dict(trans='cut', amb='monitor', sfx=[(0.2, 'tick', -16), (0.7, 'tick', -16), (1.1, 'tick', -16)])),
    (22.2, 23.9, s16, dict(trans='whip', amb='hum', sfx=[(0.15, 'ping', -17), (0.5, 'ping', -17), (0.85, 'ping', -17), (1.2, 'ping', -17)])),
    (23.9, 25.2, s17, dict(trans='zoom', amb='hum', sfx=[(0.1, 'sting', -20)])),
    (25.2, 26.3, s18, dict(trans='cut', amb='hum', sfx=[(0.4, 'sting', -14)])),
    (26.3, 28.3, s19, dict(trans='dip', amb='crickets', sfx=[(0.15, 'ping', -17), (0.5, 'step', -16), (0.9, 'step', -16), (1.3, 'step', -16)])),
    (28.3, 29.6, s20, dict(trans='zoom', amb='crickets', sfx=[(0.3, 'ping', -18)])),
    (29.6, 30.7, s21, dict(trans='cut', amb='crickets', sfx=[(0.2, 'ping', -18), (0.5, 'clank', -18), (0.8, 'ping', -18)])),
    (30.7, 32.8, s22, dict(trans='whip', amb='crickets', sfx=[(0.35, 'ping', -17), (0.8, 'swell', -22)])),
    (32.8, 34.9, s23, dict(trans='dip', amb='crickets', sfx=[(0.3, 'swell', -22), (0.9, 'heartbeat', -14), (1.5, 'heartbeat', -14)])),
    (34.9, 38.0, s24, dict(trans='whip', amb='room', sfx=[(0.1, 'ping', -17), (0.2, 'heartbeat', -12), (0.9, 'heartbeat', -12), (1.6, 'heartbeat', -12), (2.3, 'heartbeat', -12)])),
    (38.0, 39.7, s25, dict(trans='cut', amb='crickets', sfx=[(0.5, 'swell', -26)])),
    (39.7, 42.2, s26, dict(trans='push', amb='crickets', sfx=[(0.6, 'gasp', -16), (1.4, 'gasp', -16), (2.0, 'riser', -20)])),
    (42.2, 43.0, s27, dict(trans='flashwhite', amb='hum', sfx=[(0.1, 'impact', -8), (0.15, 'clank', -9), (0.2, 'sting', -12)])),
    (43.0, 44.5, s28, dict(trans='glitch', amb='crickets', sfx=[(0.4, 'heavy_step', -13), (1.1, 'heavy_step', -13)])),
    (44.5, 45.7, s29, dict(trans='cut', amb='crickets', sfx=[(0.2, 'heavy_step', -13), (0.8, 'heavy_step', -13)])),
    (45.7, 47.5, s30, dict(trans='glitch', amb='crickets', sfx=[(0.1, 'glitch', -16), (0.4, 'heavy_step', -13), (1.0, 'heavy_step', -13), (1.6, 'heavy_step', -13)])),
    (47.5, 48.9, s31, dict(trans='dissolve', amb='birds', sfx=[(0.15, 'ping', -17), (0.5, 'heavy_step', -15), (1.1, 'heavy_step', -15)])),
    (48.9, 50.0, s32, dict(trans='cut', amb='room', sfx=[(0.2, 'ping', -18), (0.6, 'spoon', -18)])),
    (50.0, 51.6, s33, dict(trans='whip', amb='birds', sfx=[(0.2, 'step', -16), (0.5, 'step', -16), (0.8, 'step', -16), (1.1, 'step', -16)])),
    (51.6, TOTAL, s34, dict(trans='cut', amb='birds', sfx=[(0.1, 'swell', -18), (0.4, 'heavy_step', -15), (1.0, 'heavy_step', -15), (1.5, 'heavy_step', -15)])),
]
render = make_render(SHOTS, TOTAL, words=WORDS, hot={'fever', 'scream', 'anklet', 'falling', 'walking'})
