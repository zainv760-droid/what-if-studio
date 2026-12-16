"""p08: stage hits road cake -> sun hill click anklet off -> legs forget still -> feet together hug -> ten years fade out. 28 shots. HERO_28 / LILY_16."""
import sys, os, json, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(os.path.dirname(HERE)))
from engine.shots import *
from engine.extra.cast import *
from engine.extra.poses import *
from engine.extra.props import *
from engine.extra.envs import *
from engine.extra.story_props import *

HERE = os.path.dirname(os.path.abspath(__file__))   # engine star-imports overwrite HERE, set it again
TOTAL = json.load(open(os.path.join(HERE, 'meta.json')))['duration']
WORDS = json.load(open(os.path.join(HERE, 'words.json')))

# ---------------------------------------------------------------- helpers
def bg(c, env, cam, dark=1.0, off=0.0):
    return background(cam, env, off * .2, off * .5, off, dark=dark, flick=c.flick)

def hero(c, img, cam, x, p=None, face='strain', flip=False, s=None, sh=True):
    """HERO_28 (anklet on); legs never stop. s = scale override for far shots."""
    who = spec(HERO_28, s=s) if s else HERO_28
    if sh:
        shadow(img, cam, x, GY + 2, 52 * (s or 1), 8 * (s or 1))
    return put(img, cam, who, x, GY, p or walk_steady(c.t), face, flip=flip, t=c.t)

def lily(c, img, cam, x, p=None, face='happy', flip=True, s=None, sh=True):
    who = spec(LILY_16, s=s) if s else LILY_16
    if sh:
        shadow(img, cam, x, GY + 2, 40 * (s or .62) / .62, 7)
    return put(img, cam, who, x, GY, p or lily_run(c.t), face, flip=flip, t=c.t)

def zig(p0, p1, n=6, amp=10, seed=1, grow=1.0):
    """jagged crack polyline from p0 towards p1 (grow 0..1 = how far it has run)."""
    r = np.random.default_rng(seed); pts = [p0]
    for k in range(1, n + 1):
        f = k / n * grow
        pts.append((lerp(p0[0], p1[0], f) + r.uniform(-amp, amp), lerp(p0[1], p1[1], f) + r.uniform(-amp, amp)))
    return pts

def polyline_w(img, cam, pts, col, w, ink=None):
    q = [tuple(int(v) for v in cam.p(*p)) for p in pts]
    if ink is not None:
        cv2.polylines(img, [np.array(q, np.int32)], False, ink, int(w * cam.z) + 4, cv2.LINE_AA)
    cv2.polylines(img, [np.array(q, np.int32)], False, col, max(1, int(w * cam.z)), cv2.LINE_AA)

def blend(img, ov, a):
    """alpha-composite an overlay painted on a copy of img."""
    a = clamp(a)
    if a > 0: img[:] = cv2.addWeighted(ov, a, img, 1 - a, 0)

RED_C = (40, 36, 215)        # BGR crack red
GLOW_R = (60, 70, 255)

def crack_lines(img, cam, info, grow=1.0, a=1.0, w=3.2):
    """red crack lines running up the bad shin (same look as p02's march fracture)."""
    if a <= 0: return
    an = info['ankles'][1]; kn = info['knees'][1]
    ov = img.copy()
    for j, off in enumerate((-6, 4, 12)):
        pts = zig((an[0] + off, an[1] - 20), (kn[0] + off * 2, kn[1] - 40), 7, 6, 3 + j, grow * (1 - .12 * j))
        polyline_w(ov, cam, pts, RED_C, w, ink=INK)
    blend(img, ov, a)

def birds_v(img, cam, x, y, s=1.0, flap=0.0):
    """tiny 'V' bird, wings flap with `flap` (radians)."""
    d = 16 * s * math.sin(flap)
    a = cam.p(x - 18 * s, y - 8 * s - d); b = cam.p(x, y); e = cam.p(x + 18 * s, y - 8 * s - d)
    cv2.polylines(img, [np.array([a, b, e], np.int32)], False, INK, max(2, int(3.2 * cam.z * s)), cv2.LINE_AA)


def big_hand(img, cam, cx, cy, s=1.0, curl=0.0, col=None):
    """close-up hand, palm toward camera, fingers hang down; curl 0..1 closes the fingers."""
    col = col or SKIN
    o = X(cam, cx, cy, s)
    for k in range(4):
        fx = -36 + k * 24
        o.ink(img, (fx, 20), (fx + 6 * curl, 120 - 70 * curl), 22, col)
    o.ink(img, (-58, 6), (-96 + 30 * curl, 62 - 20 * curl), 24, col)
    o.poly(img, ell(0, 0, 66, 56), col, 2.6)
    return o

def s01(c):   # 0.00-1.63 night_road stage hits road behind
    cam = c.cam(z=(1.0, 1.04), cx=(620, 700), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 80)
    k = X(cam, 1050, 340, 1.0, 0)
    for r, col in ((90, (40, 90, 150)), (58, (60, 140, 230)), (30, (110, 200, 255))):
        k.circ(img, (0, 0), r, col, 0)
    stage(img, cam, 150, tilt=lerp(0.8, 1.0, sm(0.0, 0.6, c.lt)), gy=GY)
    ov = img.copy()
    for i in range(5):
        d = X(cam, 150 + i * 40, GY - 60 - 30 * i - 20 * c.lt, 1.0, 0)
        d.circ(ov, (0, 0), 50 + 12 * i, (150, 160, 175), 0)
    img = cv2.addWeighted(img, 0.65, ov, 0.35, 0)
    hx = lerp(380, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = hx + 50
    shadow(img, cam, lx, GY + 2, 40, 6)
    put(img, cam, 'LILY_16', lx, GY - 90, pose_stand(c.t), 'happy', flip=False, t=c.t)
    return img


def s02(c):   # 1.63-3.30 stage_front Vance standing on nothing
    cam = c.cam(z=(0.52, 0.56), cx=(780, 800), cy=(330, 330))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=1.0, gy=GY)
    ov = img.copy()
    for i in range(4):
        d = X(cam, 760 + i * 90, GY - 80 - 25 * i - 15 * c.lt, 1.0, 0)
        d.circ(ov, (0, 0), 70 + 10 * i, (160, 165, 175), 0)
    img = cv2.addWeighted(img, 0.7, ov, 0.3, 0)
    shadow(img, cam, 880, GY - 118, 54, 8)
    put(img, cam, 'VANCE_GRIN', 880, GY - 120, hand_up(c.t), 'worry', flip=True, t=c.t)
    return img


def _cake(img, cam, x, smash=1.0):
    k = X(cam, x, GY, 1.0, 0)
    k.rect(img, -150, -40, 150, 0, (200, 150, 240), 2.6)
    k.rect(img, -110, -85, 110, -40, (250, 245, 250), 2.6)
    k.rect(img, -70, -125, 70, -85, (200, 150, 240), 2.6)
    k.circ(img, (-100, -10), 24, (250, 245, 250), 0)
    k.circ(img, (110, -6), 20, (250, 245, 250), 0)


def s03(c):   # 3.30-5.20 tv_studio sitting birthday cake live
    cam = c.cam(z=(1.0, 1.06), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'tv_studio', cam, off=0)
    _cake(img, cam, 640)
    shadow(img, cam, 640, GY + 2, 90, 8)
    put(img, cam, 'VANCE_GRIN', 640, GY - 75, pose_stand(c.t), 'worry', flip=True, t=c.t)
    camera_tripod(img, cam, 240, GY)
    k = X(cam, 1010, 150, 1.0, 0)
    k.circ(img, (0, 0), 12, (40, 40, 230), 0)
    add_text('LIVE', (1040, 118), 36, (255, 255, 255), 3)
    return img


def s04(c):   # 5.20-7.20 stage_front bolt man points
    cam = c.cam(z=(0.62, 0.68), cx=(700, 720), cy=(380, 380))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 560, tilt=1.0, gy=GY)
    _cake(img, cam, 900)
    shadow(img, cam, 900, GY - 118, 54, 8)
    put(img, cam, 'VANCE_GRIN', 900, GY - 140, pose_stand(c.t), 'worry', flip=True, t=c.t)
    shadow(img, cam, 520, GY + 2, 54, 8)
    put(img, cam, 'CREW', 520, GY, hand_up(c.t), 'happy', flip=False, t=c.t)
    bolt_cutters(img, cam, 450, GY - 20, 0.35, 20, 0)
    for i, ex in enumerate((240, 340, 420)):
        shadow(img, cam, ex, GY + 2, 50, 8)
        put(img, cam, 'EXTRA_%d' % (i + 3), ex, GY, pose_stand(c.t + i * 0.2), 'worry', flip=False, t=c.t)
    return img


def s05(c):   # 7.20-9.42 tv_studio Vance close cake cheek
    cam = c.cam(z=(1.7, 1.8), cx=(640, 650), cy=(GY - 200, GY - 200))
    img = bg(c, 'tv_studio', cam, off=0)
    shadow(img, cam, 640, GY + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', 640, GY - 75, pose_stand(c.t), 'worry', flip=True, t=c.t)
    k = X(cam, 690, GY - 330, 1.0, 0)
    k.circ(img, (0, 0), 22, (200, 150, 240), 0)
    if (c.t * 6) % 1 > 0.7:
        g = X(cam, 420, GY - 380, 1.0, 0)
        g.circ(img, (0, 0), 20, (255, 255, 255), 0)
    r = X(cam, 900, GY - 560, 1.0, 0)
    r.circ(img, (0, 0), 12, (40, 40, 230), 0)
    add_text('LIVE', (1060, 70), 36, (255, 255, 255), 3)
    return img


def s06(c):   # 9.42-11.27 desert_night sun touches hill
    cam = c.cam(z=(1.0, 1.04), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'desert_night', cam, dark=1, off=c.lt * 40)
    sy = lerp(GY - 180, GY - 100, c.u)
    k = X(cam, 800, sy, 1.0, 0)
    for r, col in ((85, (40, 80, 150)), (62, (50, 120, 225)), (42, (80, 170, 250))):
        k.circ(img, (0, 0), r, col, 0)
    hx = lerp(380, 520, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = hx + 50
    put(img, cam, 'LILY_16', lx, GY - 90, pose_stand(c.t), 'happy', flip=False, t=c.t)
    return img


def s07(c):   # 11.27-12.09 night_road click anklet latch
    cam = c.cam(z=(2.2, 2.4), cx=(600, 600), cy=(GY - 40, GY - 40))
    img = bg(c, 'night_road', cam, dark=1, off=0)
    hx = 600
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    k = X(cam, hx, GY - 40, 1.0, 0)
    op = sm(0.4, 0.9, c.lt)
    k.circ(img, (0, 0), 16 + 7 * op, (60, 140, 255), 2.6)
    k.circ(img, (0, 0), 12, (140, 220, 255), 0)
    k.rect(img, -4 - 14 * op, -34, 4 - 14 * op, -26, (190, 190, 200), 2.0)
    chip(c, 'CLICK', pos=(300, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s08(c):   # 12.09-13.75 night_road anklet falls off bounce
    cam = c.cam(z=(1.6, 1.7), cx=(600, 640), cy=(540, 540))
    img = bg(c, 'night_road', cam, dark=1, off=0)
    hx = lerp(540, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    t = c.lt
    ax = lerp(560, 480, c.u)
    ay = GY - 30 - 80 * abs(math.sin(t * 4.0)) * (1 - 0.5 * t)
    k = X(cam, ax, ay, 1.0, 0)
    k.circ(img, (0, 0), 20, (150, 150, 160), 2.6)
    k.circ(img, (0, 0), 11, (40, 30, 30), 0)
    return img


def s09(c):   # 13.75-15.41 night_road one more step
    cam = c.cam(z=(1.0, 1.04), cx=(620, 680), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 40)
    k = X(cam, 1050, 340, 1.0, 0)
    for r, col in ((90, (40, 90, 150)), (58, (60, 140, 230)), (30, (110, 200, 255))):
        k.circ(img, (0, 0), r, col, 0)
    hx = lerp(480, 580, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = 400
    shadow(img, cam, lx, GY + 2, 40, 6)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    return img


def s10(c):   # 15.41-17.27 lawn_ring_dusk try not another
    cam = c.cam(z=(1.1, 1.16), cx=(620, 630), cy=(470, 470))
    img = bg(c, 'lawn_ring_dusk', cam, dark=1, off=0)
    jx = 5 * math.sin(c.t * 35)
    hx = 620 + jx
    shadow(img, cam, hx, GY + 2, 54, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    lx = 440
    shadow(img, cam, lx, GY + 2, 40, 6)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    return img


def s11(c):   # 17.27-19.15 lawn_ring_dusk legs do not understand
    cam = c.cam(z=(1.5, 1.6), cx=(620, 620), cy=(540, 540))
    img = bg(c, 'lawn_ring_dusk', cam, dark=1, off=0)
    hx = 620
    shadow(img, cam, hx, GY + 2, 54, 8)
    dust_ring(img, cam, hx - 40, GY + 4, (c.lt * 3) % 1)
    dust_ring(img, cam, hx + 40, GY + 4, (c.lt * 3 + 0.5) % 1)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s12(c):   # 19.15-20.51 lawn_ring_dusk knees shake
    jx = 7 * math.sin(c.t * 38)
    jy = 5 * math.sin(c.t * 31)
    cam = c.cam(z=(1.6, 1.7), cx=(620 + jx, 620 + jx), cy=(540 + jy, 540 + jy))
    img = bg(c, 'lawn_ring_dusk', cam, dark=1, off=0)
    hx = 620
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx + 4 * math.sin(c.t * 30), p=walk_steady(c.t), face='worry')
    return img


def s13(c):   # 20.51-22.62 highway ground keeps moving
    sway = 14 * math.sin(c.t * 2.6)
    cam = c.cam(z=(0.95, 1.02), cx=(640 + sway, 650 + sway), cy=(GY - 120, GY - 115))
    img = bg(c, 'highway', cam, off=c.lt * lerp(160, 40, c.u))
    spd = lerp(900, 200, c.u)
    for i in range(7):
        lx = (i * 230 - c.lt * spd) % 1700 - 200
        ln = X(cam, lx, GY + 26, 1.0)
        ln.rect(img, -60, -4, 60, 4, (235, 235, 240), 1.5)
    rate = lerp(1.7, 1.0, c.u)
    hx = lerp(420, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t, rate=rate), face='worry')
    lx = hx + 190
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, walk_steady(c.t, rate=rate), 'worry', flip=True, t=c.t)
    dk = 0.22 * sm(0.2, 1.0, c.u)
    ov = np.full_like(img, (30, 14, 20))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    return img


def s14(c):   # 22.62-24.76 lawn_ring_dusk forgotten stand still
    cam = c.cam(z=(1.05, 1.15), cx=(640, 620), cy=(GY - 140, GY - 135))
    img = bg(c, 'lawn_ring_dusk', cam)
    wob = 26 * math.sin(c.t * 3.4) * (1 - 0.35 * c.u)
    hx = 600 + wob
    shadow(img, cam, hx, GY + 2, 56, 8)
    hero(c, img, cam, hx, p=hand_up(c.t), face='worry')
    dust_ring(img, cam, hx, GY + 4, (c.lt * 2) % 1)
    lx = 880
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'worry', flip=True, t=c.t)
    return img


def s15(c):   # 24.76-25.84 lawn_ring_dusk start to fall
    cam = c.cam(z=(1.1, 1.2), cx=(620, 660), cy=(GY - 135, GY - 110))
    img = bg(c, 'lawn_ring_dusk', cam)
    f = eo(c.u)
    hx = 600 + 150 * f
    shadow(img, cam, hx, GY + 2, 56 + 30 * f, 8)
    hero(c, img, cam, hx, p=hand_up(c.t, rate=2.6), face='worry')
    if c.u > 0.75:
        dust_ring(img, cam, hx + 60, GY + 4, sm(0.75, 1.0, c.u))
    lx = lerp(980, 820, eo(c.u))
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, hand_up(c.t, rate=1.8), 'worry', flip=True, t=c.t)
    return img


def s16(c):   # 25.84-27.20 lawn_ring_dusk hand slides into yours
    cam = c.cam(z=(1.9, 2.1), cx=(640, 640), cy=(GY - 150, GY - 150))
    img = bg(c, 'lawn_ring_dusk', cam)
    shadow(img, cam, 430, GY + 2, 56, 8)
    put(img, cam, 'HERO_28', 430, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    shadow(img, cam, 850, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', 850, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    slide = eo(sm(0.05, 0.55, c.u))
    big_hand(img, cam, 585, GY - 165, 0.55, curl=0.25 + 0.55 * slide)
    big_hand(img, cam, lerp(830, 668, slide), GY - 158, 0.45, curl=0.15 + 0.7 * slide)
    gl = img.copy()
    g = X(cam, 640, GY - 162, 1.0)
    g.circ(gl, (0, 0), 90 + 50 * slide, (90, 190, 255), 0)
    a = 0.12 + 0.22 * sm(0.4, 1.0, c.u)
    img = cv2.addWeighted(img, 1 - a, gl, a, 0)
    return img


def s17(c):   # 27.20-28.21 lawn_ring_dusk hand held steady
    cam = c.cam(z=(1.15, 1.22), cx=(640, 640), cy=(GY - 140, GY - 138))
    img = bg(c, 'lawn_ring_dusk', cam)
    wob = 8 * math.sin(c.t * 5.0) * (1 - 0.6 * c.u)
    x = lerp(560, 640, c.u)
    shadow(img, cam, x + wob, GY + 2, 54, 8)
    hero(c, img, cam, x + wob, p=walk_steady(c.t, rate=1.0), face='worry')
    lx = x + 165
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, walk_steady(c.t, rate=1.0), 'happy', flip=True, t=c.t)
    big_hand(img, cam, x + 84 + wob * 0.4, GY - 150, 0.45, curl=0.75)
    return img


def s18(c):   # 28.21-30.02 lawn_ring_dusk feet together
    cam = c.cam(z=(1.1, 1.18), cx=(640, 630), cy=(GY - 140, GY - 135))
    img = bg(c, 'lawn_ring_dusk', cam)
    hx = 520
    shadow(img, cam, hx, GY + 2, 56, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    gap = lerp(46, 10, eo(sm(0.25, 0.8, c.u)))
    for sd in (-1, 1):
        f = X(cam, hx + sd * gap, GY + 2, 1.0)
        f.rect(img, -26, -9, 26, 3, (38, 34, 48), 1.5)
    lx = 820
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, hand_up(c.t), 'happy', flip=True, t=c.t)
    chip(c, 'FEET TOGETHER', pos=(640, 96), size=56, col=(255, 218, 50), anim='pop', t0=0.05, box=True)
    return img


def s19(c):   # 30.02-30.61 lawn_ring_dusk like this nod
    cam = c.cam(z=(1.5, 1.6), cx=(640, 640), cy=(GY - 215, GY - 210))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    nod = 8 * math.sin(c.u * math.pi * 2.0)
    lx = 640
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY + nod * 0.5, pose_stand(c.t), 'happy', flip=False, t=c.t)
    chip(c, 'LIKE THIS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s20(c):   # 30.61-31.86 lawn_ring_dusk I'll hold you
    cam = c.cam(z=(1.1, 1.22), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    k = sm(0.0, 0.8, c.u)
    wob = 8 * math.sin(c.t * 5.0) * (1 - k)
    hx = 560 + wob
    lx = lerp(900, 720, eo(clamp(c.u / 0.6)))
    shadow(img, cam, hx, GY + 2, 56, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    hh = X(cam, hx + 70, GY - 150, 1.0)
    hh.circ(img, (0, 0), 13, SKIN, 2.6)
    gl = img.copy()
    g = X(cam, (hx + lx) / 2, GY - 160, 1.0)
    g.circ(gl, (0, 0), 240, (140, 220, 255), 1.0)
    a = 0.08 + 0.16 * k
    img = cv2.addWeighted(img, 1 - a, gl, a, 0)
    return img


def s21(c):   # 31.86-33.22 lawn_ring_dusk feet together close
    cam = c.cam(z=(1.3, 1.45), cx=(640, 640), cy=(540, 540))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    shadow(img, cam, 640, GY + 2, 56, 8)
    put(img, cam, 'HERO_28', 640, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    dust_ring(img, cam, 640, GY + 6, eo(clamp(c.u / 0.7)))
    return img


def s22(c):   # 33.22-34.19 lawn_ring_dusk you wobble
    cam = c.cam(z=(1.1, 1.22), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    wob = 14 * math.sin(c.t * 7.0)
    sag = 14 * math.sin(c.u * math.pi)
    hx = 600 + wob
    shadow(img, cam, hx, GY + 2, 56, 8)
    put(img, cam, 'HERO_28', hx, GY + sag, hand_up(c.t), 'worry', flip=False, t=c.t)
    lx = 750
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'worry', flip=True, t=c.t)
    hh = X(cam, hx + 78, GY - 140, 1.0)
    hh.circ(img, (0, 0), 13, SKIN, 2.6)
    dk = 0.18
    ov = np.full_like(img, (30, 14, 20))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    return img


def s23(c):   # 34.19-35.80 lawn_ring_dusk wraps both arms
    cam = c.cam(z=(1.2, 1.32), cx=(640, 650), cy=(GY - 170, GY - 160))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    sway = 12 * math.sin(c.t * 4.0) * (1 - sm(0.3, 0.9, c.u))
    hx = 600 + sway
    lx = hx + 80
    shadow(img, cam, hx + 40, GY + 2, 80, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    ar = X(cam, hx + 40, GY - 110, 1.0)
    ar.line(img, (-30, 0), (50, 0), 12, SKIN)
    ar.circ(img, (50, 0), 10, SKIN, 2.0)
    gl = img.copy()
    g = X(cam, hx + 40, GY - 170, 1.0)
    g.circ(gl, (0, 0), 260, (140, 220, 255), 1.0)
    a = 0.10 + 0.12 * sm(0.4, 1.0, c.u)
    img = cv2.addWeighted(img, 1 - a, gl, a, 0)
    return img


def s24(c):   # 35.80-37.36 lawn_ring_dusk standing still wide
    cam = c.cam(z=(0.9, 0.95), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    hx, lx = 600, 700
    ly = img.copy()
    for sx in (hx, lx):
        sh = X(cam, sx, GY + 4, 1.0)
        sh.poly(ly, [(-20, 0), (20, 0), (-420, 16), (-440, 6)], (14, 10, 18), 1.0)
    img = cv2.addWeighted(img, 0.6, ly, 0.4, 0)
    shadow(img, cam, hx + 50, GY + 2, 80, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    warm = np.full_like(img, (90, 170, 255))
    a = 0.08 + 0.06 * c.u
    img = cv2.addWeighted(img, 1 - a, warm, a, 0)
    return img


def s25(c):   # 37.36-39.14 porch flashback she was six
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(GY - 160, GY - 150))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    warm = np.full_like(img, (90, 170, 255))
    img = cv2.addWeighted(img, 0.9, warm, 0.1, 0)
    hx = 820
    shadow(img, cam, hx, GY + 2, 60, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=True, t=c.t)
    lx = hx - 70 + 2 * math.sin(c.t * 4)
    shadow(img, cam, lx, GY + 2, 36, 7)
    put(img, cam, 'LILY_10', lx, GY, pose_stand(c.t), 'happy', flip=False, t=c.t)
    ar = X(cam, lx + 30, GY - 70, 1.0)
    ar.line(img, (0, 0), (34, 6), 9, SKIN)
    ar.circ(img, (34, 6), 8, SKIN, 2.0)
    wh = np.full_like(img, (200, 225, 245))
    img = cv2.addWeighted(img, 0.9, wh, 0.1, 0)
    chip(c, 'SIX', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s26(c):   # 39.14-41.14 lawn_ring_dusk into your shoulder
    cam = c.cam(z=(1.35, 1.48), cx=(640, 650), cy=(GY - 200, GY - 195))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    sway = 3 * math.sin(c.t * 2.0)
    hx = 600 + sway
    shadow(img, cam, hx + 50, GY + 2, 80, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    put(img, cam, 'LILY_16', hx + 90, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    gl = img.copy()
    g = X(cam, hx + 45, GY - 220, 1.0)
    g.circ(gl, (0, 0), 260, (140, 220, 255), 1.0)
    a = 0.10 + 0.08 * math.sin(c.t * 3)
    img = cv2.addWeighted(img, 1 - a, gl, a, 0)
    return img


def s27(c):   # 41.14-42.65 desert_night wasn't so hard
    cam = c.cam(z=(1.0, 1.06), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'desert_night', cam, off=0)
    for i in range(22):
        sx = (i * 61 + 25) % 1280
        sy = 30 + (i * 43) % 220
        r = 1 + int(1.5 * (0.5 + 0.5 * math.sin(c.t * 3 + i)))
        cv2.circle(img, (sx, sy), r, (240, 240, 255), -1)
    hx, lx = 600, 700
    shadow(img, cam, hx + 50, GY + 2, 80, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    return img


def s28(c):   # 42.65-46.33 night_road ten years fade out
    cam = c.cam(z=(0.9, 1.05), cx=(640, 650), cy=(476, 464))
    img = bg(c, 'night_road', cam, off=0)
    gl = img.copy()
    g = X(cam, 640, GY - 120, 1.0)
    g.circ(gl, (0, 0), 300, (60, 150, 255), 1.0)
    a = 0.10 + 0.04 * c.u
    img = cv2.addWeighted(img, 1 - a, gl, a, 0)
    hx, lx = 600, 700
    ly = img.copy()
    for sx in (hx, lx):
        sh = X(cam, sx, GY + 4, 1.0)
        sh.poly(ly, [(-20, 0), (20, 0), (-400, 16), (-420, 6)], (14, 10, 18), 1.0)
    img = cv2.addWeighted(img, 0.65, ly, 0.35, 0)
    shadow(img, cam, hx + 50, GY + 2, 80, 8)
    put(img, cam, 'HERO_28', hx, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    chip(c, 'TEN YEARS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    L = 3.68
    f = sm(L - 1.0, L, c.lt)
    if f > 0:
        blk = np.zeros_like(img)
        img = cv2.addWeighted(img, 1 - f, blk, f, 0)
    return img


def placeholder(i, env):
    def f(c):
        cam = c.cam(z=(1.0, 1.05), cx=(640, 640), cy=(470, 470))
        img = bg(c, env, cam, off=c.lt * 60)
        add_text('p08 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return f

CUTS = [(0, 1.63, 'night_road'), (1.63, 3.3, 'stage_front'), (3.3, 5.2, 'tv_studio'), (5.2, 7.2, 'stage_front'), (7.2, 9.42, 'tv_studio'), (9.42, 11.27, 'desert_night'), (11.27, 12.09, 'night_road'), (12.09, 13.75, 'night_road'), (13.75, 15.41, 'night_road'), (15.41, 17.27, 'lawn_ring_dusk'), (17.27, 19.15, 'lawn_ring_dusk'), (19.15, 20.51, 'lawn_ring_dusk'), (20.51, 22.62, 'highway'), (22.62, 24.76, 'lawn_ring_dusk'), (24.76, 25.84, 'lawn_ring_dusk'), (25.84, 27.2, 'lawn_ring_dusk'), (27.2, 28.21, 'lawn_ring_dusk'), (28.21, 30.02, 'lawn_ring_dusk'), (30.02, 30.61, 'lawn_ring_dusk'), (30.61, 31.86, 'lawn_ring_dusk'), (31.86, 33.22, 'lawn_ring_dusk'), (33.22, 34.19, 'lawn_ring_dusk'), (34.19, 35.8, 'lawn_ring_dusk'), (35.8, 37.36, 'lawn_ring_dusk'), (37.36, 39.14, 'porch'), (39.14, 41.14, 'lawn_ring_dusk'), (41.14, 42.65, 'desert_night'), (42.65, TOTAL, 'night_road')]

REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28}

OPTS = {
    1: dict(trans='cut', amb='crickets', sfx=[(0.05,'slam',-17),(0.50,'whoosh_down',-18),(1.10,'thud',-18)]),
    2: dict(trans='cut', amb='traffic', sfx=[(0.05,'impact',-16),(0.50,'fall',-18),(1.10,'fall',-20)]),
    3: dict(trans='cut', amb='hum', sfx=[(0.10,'gasp',-18),(0.90,'tick',-19),(1.60,'tick',-19)]),
    4: dict(trans='cut', amb='traffic', sfx=[(0.10,'sting',-17),(0.80,'whoosh',-19),(1.50,'sting',-20)]),
    5: dict(trans='cut', amb='hum', sfx=[(0.10,'swell',-18),(0.90,'tick',-19),(1.70,'tick',-19)]),
    6: dict(trans='cut', amb='wind', sfx=[(0.10,'hum',-20),(0.80,'riser',-18),(1.50,'hum',-20)]),
    7: dict(trans='cut', amb='crickets', sfx=[(0.05,'tick',-19),(0.30,'clank',-17),(0.60,'tick',-19)]),
    8: dict(trans='cut', amb='crickets', sfx=[(0.05,'clank',-16),(0.50,'thud',-18),(1.10,'clank',-19)]),
    9: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.80,'heartbeat',-17),(1.40,'step',-20)]),
    10: dict(trans='cut', amb='wind', sfx=[(0.10,'heartbeat',-17),(0.90,'drone',-20),(1.50,'heartbeat',-18)]),
    11: dict(trans='cut', amb='wind', sfx=[(0.10,'step',-19),(0.60,'tick',-19),(1.20,'heartbeat',-17)]),
    12: dict(trans='cut', amb='wind', sfx=[(0.10,'drone',-20),(0.60,'tick',-19),(1.10,'tick',-19)]),
    13: dict(trans='cut', amb='traffic', sfx=[(0.1,'wind',-19),(0.8,'whoosh_down',-18),(1.6,'heartbeat',-19)]),
    14: dict(trans='cut', amb='wind', sfx=[(0.1,'heartbeat',-18),(1.0,'riser',-19),(1.8,'heartbeat',-17)]),
    15: dict(trans='cut', amb='wind', sfx=[(0.1,'whoosh_down',-17),(0.5,'heartbeat',-18),(0.9,'thud',-16)]),
    16: dict(trans='cut', amb='birds', sfx=[(0.2,'hum',-20),(0.7,'ping',-18),(1.1,'swell',-19)]),
    17: dict(trans='cut', amb='birds', sfx=[(0.1,'heartbeat',-19),(0.5,'tick',-19),(0.9,'heartbeat',-20)]),
    18: dict(trans='cut', amb='birds', sfx=[(0.1,'ping',-18),(0.8,'hum',-20),(1.5,'ping',-19)]),
    19: dict(trans='cut', amb='birds', sfx=[(0.05,'tick',-19),(0.25,'hum',-20),(0.45,'tick',-19)]),
    20: dict(trans='cut', amb='birds', sfx=[(0.1,'swell',-18),(0.6,'hum',-20),(1.1,'hum',-20)]),
    21: dict(trans='cut', amb='birds', sfx=[(0.1,'step',-18),(0.7,'step',-18),(1.1,'thud',-17)]),
    22: dict(trans='cut', amb='wind', sfx=[(0.1,'heartbeat',-18),(0.5,'drone',-19),(0.8,'heartbeat',-18)]),
    23: dict(trans='cut', amb='birds', sfx=[(0.1,'swell',-18),(0.7,'hum',-20),(1.3,'hum',-20)]),
    24: dict(trans='dissolve', amb='birds', sfx=[(0.1,'hum',-20),(0.6,'birds',-20),(1.2,'birds',-20)]),
    25: dict(trans='cut', amb='room', sfx=[(0.1,'hum',-20),(0.8,'ping',-18),(1.4,'hum',-20)]),
    26: dict(trans='cut', amb='birds', sfx=[(0.1,'ping',-18),(0.9,'hum',-20),(1.6,'hum',-20)]),
    27: dict(trans='dissolve', amb='crickets', sfx=[(0.1,'swell',-18),(0.6,'crickets',-20),(1.1,'crickets',-20)]),
    28: dict(trans='dissolve', amb='crickets', sfx=[(0.1,'hum',-20),(1.2,'wind',-20),(2.2,'swell',-19)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'stage','cake','television','bolt','sun','click','anklet','step','legs','knees','stand','fall','hand','feet','hold','wobble','arms','six','hard','walk','comments'})
