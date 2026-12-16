"""p07: sunset anklet four minutes -> bolt pulled stage tips -> spin turn washing machine -> Lily falls reaches -> catch no break stride. 34 shots. HERO_28 / LILY_16."""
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


def s01(c):   # 0.00-1.40 night_road sunset glow march
    cam = c.cam(z=(1.0, 1.04), cx=(600, 680), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 80)
    k = X(cam, 1000, 360, 1.0, 0)
    for r, col in ((70, (40, 90, 150)), (46, (60, 140, 230)), (26, (110, 200, 255))):
        k.circ(img, (0, 0), r, col, 0)
    hx = lerp(260, 520, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s02(c):   # 1.40-2.45 night_road ankle close AT SUNSET
    cam = c.cam(z=(1.55, 1.65), cx=(560, 580), cy=(520, 520))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 120)
    hx = 560
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    pulse = 0.5 + 0.5 * math.sin(c.t * 8)
    k = X(cam, hx, GY - 40, 1.0, 0)
    k.circ(img, (0, 0), 20 + 8 * pulse, (60, 140, 255), 2.0)
    k.circ(img, (0, 0), 9, (140, 220, 255), 0)
    chip(c, 'AT SUNSET', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s03(c):   # 2.45-3.77 night_road anklet countdown FOUR MINUTES
    cam = c.cam(z=(1.6, 1.7), cx=(560, 560), cy=(520, 520))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 120)
    hx = 560
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    beat = (c.lt * 2.2) % 1
    k = X(cam, hx, GY - 40, 1.0, 0)
    k.circ(img, (0, 0), 14 + 30 * beat, (60, 140, 255), 2.0)
    k.circ(img, (0, 0), 10, (140, 220, 255), 0)
    chip(c, 'FOUR MINUTES', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s04(c):   # 3.77-5.10 stage_front Vance walks Lily edge cameras
    cam = c.cam(z=(0.46, 0.50), cx=(640, 700), cy=(300, 310))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0, gy=GY)
    vy = GY - 500
    shadow(img, cam, 940, vy + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', 940, vy, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    shadow(img, cam, 820, vy + 2, 50, 8)
    put(img, cam, 'LILY_16', 820, vy, pose_stand(c.t), 'happy', flip=False, t=c.t)
    camera_tripod(img, cam, 420, GY)
    camera_tripod(img, cam, 540, GY)
    hx = lerp(180, 300, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s05(c):   # 5.10-6.40 stage_front Lily edge wave flashes
    cam = c.cam(z=(0.95, 1.05), cx=(850, 870), cy=(GY - 560, GY - 560))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0, gy=GY)
    vy = GY - 500
    shadow(img, cam, 960, vy + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', 960, vy, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    shadow(img, cam, 830, vy + 2, 50, 8)
    put(img, cam, 'LILY_16', 830, vy, hand_up(c.t), 'happy', flip=False, t=c.t)
    if (c.t * 6) % 1 > 0.7:
        for fx, fy in ((600, GY - 250), (700, GY - 300)):
            k = X(cam, fx, fy, 1.0, 0)
            k.circ(img, (0, 0), 14, (255, 255, 255), 0)
    return img


def s06(c):   # 6.40-7.90 stage_front under stage crew bolt
    cam = c.cam(z=(0.85, 0.92), cx=(700, 720), cy=(GY - 120, GY - 120))
    img = bg(c, 'stage_front', cam, dark=1, off=0)
    stage(img, cam, 880, tilt=0, gy=GY)
    ov = img.copy()
    k = X(cam, 880, GY - 250, 1.0, 0)
    k.rect(ov, -300, -250, 300, 250, (12, 10, 14), 0)
    img = cv2.addWeighted(img, 0.45, ov, 0.55, 0)
    cx_ = 700
    shadow(img, cam, cx_, GY + 2, 54, 8)
    put(img, cam, 'CREW', cx_, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    bolt_cutters(img, cam, cx_ + 60, GY - 150, 0.35, lerp(-10, 12, sm(0.3, 0.8, c.lt)), 0)
    k2 = X(cam, 800, GY - 150, 1.0, 0)
    k2.circ(img, (0, 0), 12, (200, 200, 210), 2.6)
    return img


def s07(c):   # 7.90-9.78 stage_front bolt close turning loose
    cam = c.cam(z=(2.2, 2.4), cx=(640, 640), cy=(470, 470))
    img = bg(c, 'stage_front', cam, dark=1, off=0)
    k = X(cam, 640, 470, 1.0, 0)
    k.rect(img, -700, -400, 700, 400, (12, 10, 14), 0)
    turn = lerp(0, 50, sm(0.2, 0.9, c.lt))
    k.circ(img, (0, 0), 70, (150, 150, 160), 2.6)
    k.circ(img, (0, 0), 48, (110, 110, 120), 2.0)
    k.poly(img, [(0, -34), (30, -17), (30, 17), (0, 34), (-30, 17), (-30, -17)], (190, 190, 200), 2.6)
    a = math.radians(turn)
    k.line(img, (0, 0), (110 * math.cos(a), 110 * math.sin(a)), 8, (60, 60, 70))
    w = X(cam, 640 + 110 * math.cos(a), 470 + 110 * math.sin(a), 0.35, turn)
    w.rect(img, -30, -10, 30, 10, (80, 80, 90), 2.6)
    k.rect(img, -140, 90, -60, 130, (170, 195, 235), 2.6)
    k.rect(img, 60, 90, 140, 130, (170, 195, 235), 2.6)
    return img


def s08(c):   # 9.78-11.15 stage_front tilt shake meant to shake
    jx = 6 * math.sin(c.t * 40) * (1 - c.u)
    jy = 4 * math.sin(c.t * 33)
    cam = c.cam(z=(0.50, 0.54), cx=(760 + jx, 780 + jx), cy=(330 + jy, 330 + jy))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=lerp(0, 0.2, c.u), gy=GY)
    vy = GY - 500
    shadow(img, cam, 960, vy + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', 960, vy, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    shadow(img, cam, 830, vy + 2, 50, 8)
    put(img, cam, 'LILY_16', 830, vy, hand_up(c.t), 'worry', flip=False, t=c.t)
    return img


def s09(c):   # 11.15-12.90 stage_front crowd stare stop and look
    cam = c.cam(z=(0.62, 0.66), cx=(700, 740), cy=(380, 380))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.25, gy=GY)
    face = 'happy' if c.lt < 0.6 else 'worry'
    for i, ex in enumerate((380, 480, 580, 680)):
        shadow(img, cam, ex, GY + 2, 50, 8)
        put(img, cam, 'EXTRA_%d' % (i + 3), ex, GY, hand_up(c.t + i * 0.2), face, flip=False, t=c.t)
    camera_tripod(img, cam, 300, GY)
    return img


def s10(c):   # 12.90-14.99 stage_front platform tips Lily slides
    cam = c.cam(z=(0.50, 0.54), cx=(780, 800), cy=(330, 330))
    img = bg(c, 'stage_front', cam, off=0)
    tl = lerp(0.25, 0.5, eo(c.u))
    stage(img, cam, 880, tilt=tl, gy=GY)
    slide = 120 * eo(c.u)
    shadow(img, cam, 830 - slide, GY - 500 + slide * 0.5 + 2, 50, 8)
    put(img, cam, 'LILY_16', 830 - slide, GY - 500 + slide * 0.5, hand_up(c.t), 'worry', flip=False, t=c.t)
    shadow(img, cam, 980, GY - 500 + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', 980, GY - 500, hand_up(c.t), 'worry', flip=True, t=c.t)
    return img


def s11(c):   # 14.99-16.79 night_road ten steps past TEN STEPS
    cam = c.cam(z=(0.85, 0.9), cx=(640, 700), cy=(450, 450))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 80)
    k = X(cam, 140, 360, 1.0, 0)
    for r, col in ((60, (40, 90, 150)), (36, (60, 140, 230)), (18, (110, 200, 255))):
        k.circ(img, (0, 0), r, col, 0)
    hx = lerp(500, 760, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'TEN STEPS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s12(c):   # 16.79-18.42 stage_front Lily screams reaching
    cam = c.cam(z=(1.0, 1.1), cx=(800, 780), cy=(GY - 520, GY - 520))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.55, gy=GY)
    ly = GY - 500 + 70
    shadow(img, cam, 760, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', 760, ly, hand_up(c.t), 'worry', flip=True, t=c.t)
    return img


def s13(c):   # 18.42-20.06 night_road legs keep walking away
    cam = c.cam(z=(1.5, 1.6), cx=(600, 620), cy=(540, 540))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 140)
    hx = 600
    shadow(img, cam, hx, GY + 2, 54, 8)
    dust_ring(img, cam, hx - 50, GY + 4, (c.lt * 3) % 1)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    k = X(cam, hx, GY - 40, 1.0, 0)
    k.circ(img, (0, 0), 14 + 6 * (0.5 + 0.5 * math.sin(c.t * 8)), (60, 140, 255), 2.0)
    return img


def s14(c):   # 20.06-22.74 lawn_ring_dusk wide curve EIGHT SECONDS
    cam = c.cam(z=(0.62, 0.66), cx=(640, 650), cy=(420, 420))
    img = bg(c, 'lawn_ring_dusk', cam, dark=1, off=0)
    stage(img, cam, 1100, tilt=0.6, gy=GY)
    pts = []
    for i in range(21):
        u = i / 20.0
        pts.append((lerp(200, 1000, u), GY + 6 - 150 * math.sin(math.pi * u)))
    k = X(cam, 0, 0, 1.0, 0)
    n = int(2 + 19 * sm(0.0, 0.8, c.lt))
    k.pl(img, pts[:n], (80, 220, 255), 6)
    hx = 200
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'EIGHT SECONDS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s15(c):   # 22.74-24.07 stage_front tilt .8 ONE AND A HALF
    cam = c.cam(z=(0.50, 0.56), cx=(780, 800), cy=(330, 330))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=lerp(0.6, 0.8, c.u), gy=GY)
    slide = lerp(60, 200, eo(c.u))
    ly = GY - 500 + slide * 0.8
    shadow(img, cam, 830 - slide, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', 830 - slide, ly, hand_up(c.t), 'worry', flip=False, t=c.t)
    chip(c, 'ONE AND A HALF', pos=(640, 96), size=56, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s16(c):   # 24.07-25.64 night_road don't curve cross arc
    cam = c.cam(z=(1.0, 1.06), cx=(620, 660), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 80)
    hx = lerp(400, 640, c.u)
    k = X(cam, 0, 0, 1.0, 0)
    pts = [(lerp(300, 900, i / 12.0), GY + 6 - 110 * math.sin(math.pi * i / 12.0)) for i in range(13)]
    if c.lt < 1.0:
        k.pl(img, pts, (80, 220, 255), 5)
    if c.lt > 0.3:
        s = sm(0.3, 0.6, c.lt)
        k.line(img, (560 - 70 * s, GY - 190), (560 + 70 * s, GY - 40), 10, (40, 40, 220))
        k.line(img, (560 - 70 * s, GY - 40), (560 + 70 * s, GY - 190), 10, (40, 40, 220))
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s17(c):   # 25.64-27.27 night_road plant left toe
    cam = c.cam(z=(1.45, 1.6), cx=(600, 610), cy=(540, 540))
    img = bg(c, 'night_road', cam, dark=1, off=0)
    hx = 600
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    dust_ring(img, cam, hx - 20, GY + 4, sm(0.0, 0.8, c.lt))
    k = X(cam, hx - 20, GY - 4, 1.0, 0)
    k.circ(img, (0, 0), 16 + 10 * sm(0.2, 1.0, c.lt), (60, 140, 255), 2.0)
    k.circ(img, (0, 0), 8, (140, 220, 255), 0)
    return img


def s18(c):   # 27.27-28.80 lawn_ring_dusk tight arc spin
    cam = c.cam(z=(1.1, 1.16), cx=(640, 640), cy=(470, 470))
    img = bg(c, 'lawn_ring_dusk', cam, dark=1, off=0)
    hx = 640
    shadow(img, cam, hx, GY + 2, 54, 8)
    dust_ring(img, cam, hx - 20, GY + 4, (c.lt * 2.5) % 1)
    spin_fig(img, cam, hx, GY, c.t, rate=1.6, **HERO_28)
    k = X(cam, hx, GY - 90, 1.0, 0)
    a0 = c.lt * 8
    k.pl(img, [(150 * math.cos(a0 - j * 0.15), 30 * math.sin(a0 - j * 0.15)) for j in range(8)], (255, 255, 255), 4)
    return img


def s19(c):   # 28.80-30.10 stage_front hero sweeping to stage
    cam = c.cam(z=(0.55, 0.60), cx=(640, 800), cy=(340, 340))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 1000, tilt=0.8, gy=GY)
    ly = GY - 500 + 270
    shadow(img, cam, 900, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', 900, ly, hand_up(c.t), 'worry', flip=False, t=c.t)
    for i, ex in enumerate((420, 520, 620)):
        shadow(img, cam, ex, GY + 2, 50, 8)
        put(img, cam, 'EXTRA_%d' % (i + 3), ex, GY, hand_up(c.t + i * 0.2), 'worry', flip=False, t=c.t)
    hx = lerp(200, 800, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s20(c):   # 30.10-31.25 lawn_ring_dusk legs fast under window
    cam = c.cam(z=(1.5, 1.6), cx=(620, 640), cy=(540, 540))
    img = bg(c, 'lawn_ring_dusk', cam, dark=1, off=c.lt * 200)
    hx = 620
    shadow(img, cam, hx, GY + 2, 54, 8)
    dust_ring(img, cam, hx - 50, GY + 4, (c.lt * 4) % 1)
    dust_ring(img, cam, hx - 90, GY + 4, (c.lt * 4 + 0.5) % 1)
    hero(c, img, cam, hx, p=walk_steady(c.t * 1.5), face='worry')
    k = X(cam, hx, GY - 40, 1.0, 0)
    k.circ(img, (0, 0), 14 + 6 * (0.5 + 0.5 * math.sin(c.t * 12)), (60, 140, 255), 2.0)
    return img


def s21(c):   # 31.25-32.53 porch washing machine window
    cam = c.cam(z=(1.0, 1.05), cx=(640, 660), cy=(470, 470))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    k = X(cam, 560, GY - 260, 1.0, 0)
    k.rect(img, -65, -60, 65, 60, (120, 200, 255), 2.6)
    k.line(img, (0, -80), (0, 80), 4, (60, 90, 120))
    k.line(img, (-90, 0), (90, 0), 4, (60, 90, 120))
    peek = sm(0.2, 0.6, c.lt)
    k.poly(img, [(-30, 80), (-30, 10 - 30 * peek), (0, -20 - 30 * peek), (30, 10 - 30 * peek), (30, 80)], (60, 50, 50), 0)
    hx = lerp(300, 900, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'WASHING MACHINE', pos=(640, 96), size=56, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s22(c):   # 32.53-34.05 stage_front facing her spin
    cam = c.cam(z=(0.52, 0.56), cx=(780, 800), cy=(330, 330))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.7, gy=GY)
    ly = GY - 500 + 130
    shadow(img, cam, 760, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', 760, ly, hand_up(c.t), 'worry', flip=True, t=c.t)
    hx = 520
    shadow(img, cam, hx, GY + 2, 54, 8)
    spin_fig(img, cam, hx, GY, c.t, rate=1.2, **HERO_28)
    return img


def s23(c):   # 34.05-35.17 stage_front ten steps marks
    cam = c.cam(z=(0.55, 0.6), cx=(680, 740), cy=(340, 340))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 1000, tilt=0.72, gy=GY)
    put(img, cam, 'LILY_16', 880, GY - 500 + 150, hand_up(c.t), 'worry', flip=True, t=c.t)
    hx = 380
    for i in range(10):
        mx = hx + 60 + i * 52
        k = X(cam, mx, GY + 8, 1.0, 0)
        k.rect(img, -3, -6, 3, 6, (255, 220, 80) if i < int(1 + 9 * c.u) else (120, 120, 130), 0)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'TEN STEPS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s24(c):   # 35.17-36.60 night_road ten years legs never rested
    cam = c.cam(z=(1.5, 1.6), cx=(600, 620), cy=(540, 540))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 100)
    k = X(cam, 1000, 130, 1.0, 0)
    k.circ(img, (0, 0), 40, (210, 225, 235), 0)
    k.circ(img, (14, -8), 36, (30, 25, 35), 0)
    hx = 600
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    k2 = X(cam, hx, GY - 40, 1.0, 0)
    k2.circ(img, (0, 0), 14 + 5 * (0.5 + 0.5 * math.sin(c.t * 8)), (60, 140, 255), 2.0)
    return img


def s25(c):   # 36.60-38.09 night_road ten years TEN YEARS
    cam = c.cam(z=(1.0, 1.05), cx=(620, 660), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 160)
    for i in range(6):
        mx = ((i * 260 - c.lt * 400) % 1560) - 140
        k = X(cam, mx, GY + 10, 1.0, 0)
        k.rect(img, -4, -8, 4, 8, (120, 200, 255), 0)
        k.rect(img, -4, -30, 4, -10, (120, 200, 255), 0)
    hx = 620
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'TEN YEARS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s26(c):   # 38.09-40.01 stage_front not falling like child
    cam = c.cam(z=(0.52, 0.56), cx=(740, 760), cy=(330, 330))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.72, gy=GY)
    slide = lerp(60, 200, eo(c.u))
    ly = GY - 500 + slide * 1.15
    shadow(img, cam, 830 - slide, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', 830 - slide, ly, hand_up(c.t), 'worry', flip=False, t=c.t)
    hx = lerp(260, 480, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s27(c):   # 40.01-41.60 stage_front sixteen SIXTEEN
    cam = c.cam(z=(0.62, 0.68), cx=(600, 620), cy=(GY - 250, GY - 250))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.72, gy=GY)
    lx = 640
    ly = GY - 500 + 270
    shadow(img, cam, lx, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, ly, pose_stand(c.t), 'happy', flip=False, t=c.t)
    hx = 480
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'SIXTEEN', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s28(c):   # 41.60-43.16 stage_front nearly tall glance down
    cam = c.cam(z=(0.60, 0.66), cx=(620, 640), cy=(GY - 250, GY - 250))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.72, gy=GY)
    lx = 640
    ly = GY - 500 + 270
    shadow(img, cam, lx, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, ly, pose_stand(c.t), 'worry', flip=False, t=c.t)
    hx = lerp(200, 500, eo(c.u))
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s29(c):   # 43.16-45.20 stage_front she sees you coming
    cam = c.cam(z=(0.95, 1.05), cx=(640, 650), cy=(GY - 330, GY - 330))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.72, gy=GY)
    lx = 700
    ly = GY - 500 + 270
    ov = img.copy()
    k = X(cam, lx, ly - 120, 1.0, 0)
    k.circ(ov, (0, 0), 150 + 10 * math.sin(c.t * 3), (170, 220, 255), 0)
    img = cv2.addWeighted(img, 0.82, ov, 0.18, 0)
    shadow(img, cam, lx, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, ly, pose_stand(c.t), 'happy', flip=False, t=c.t)
    hx = 520
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s30(c):   # 45.20-47.23 porch flashback thousand times
    cam = c.cam(z=(1.1, 1.16), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    u = c.u
    lx = lerp(760, 600, u)
    ly = GY - 140 * math.sin(math.pi * min(1.0, u * 1.2)) - 60 * (1 - u)
    ly = min(ly, GY)
    shadow(img, cam, lx, GY + 2, 36, 6)
    put(img, cam, 'LILY_10', lx, ly, pose_stand(c.t), 'worry', flip=(int(c.lt * 6) % 2 == 0), t=c.t)
    hx = 520
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s31(c):   # 47.23-49.30 stage_front turns back tucks reaches
    cam = c.cam(z=(0.62, 0.68), cx=(620, 640), cy=(GY - 250, GY - 250))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=lerp(0.72, 0.8, c.u), gy=GY)
    lx = 640
    ly = GY - 230
    shadow(img, cam, lx, ly + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, ly, hand_up(c.t), 'worry', flip=(int(c.lt * 1.5) % 2 == 0), t=c.t)
    hx = lerp(380, 520, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    k = X(cam, hx + 30, GY - 170, 1.0, -30)
    k.rect(img, -8, -50, 8, 0, (170, 195, 235), 2.6)
    return img


def s32(c):   # 49.30-51.31 stage_front Lily drops hero under
    cam = c.cam(z=(0.58, 0.62), cx=(560, 580), cy=(GY - 250, GY - 250))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.8, gy=GY)
    e = eo(c.u)
    lx = lerp(640, 600, e)
    ly = lerp(GY - 230, GY - 160, e)
    shadow(img, cam, lx, GY + 2, 40, 6)
    put(img, cam, 'LILY_16', lx, ly, hand_up(c.t), 'worry', flip=(int(c.lt * 3) % 2 == 0), t=c.t)
    hx = lerp(380, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t * 1.5), face='worry')
    k = X(cam, hx + 30, GY - 170, 1.0, -30)
    k.rect(img, -8, -50, 8, 0, (170, 195, 235), 2.6)
    return img


def s33(c):   # 51.31-52.83 stage_front catch without looking
    cam = c.cam(z=(1.0, 1.08), cx=(590, 600), cy=(GY - 170, GY - 170))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0.8, gy=GY)
    hx = 560
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = 620
    shadow(img, cam, lx, GY + 2, 40, 6)
    put(img, cam, 'LILY_16', lx, GY - 120, pose_stand(c.t), 'happy', flip=False, t=c.t)
    if c.lt < 0.6:
        dust_ring(img, cam, hx + 20, GY + 4, sm(0.0, 0.6, c.lt))
    return img


def s34(c):   # 52.83-54.92 night_road do not break stride
    cam = c.cam(z=(1.0, 1.04), cx=(620, 700), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 80)
    k = X(cam, 1050, 340, 1.0, 0)
    for r, col in ((90, (40, 90, 150)), (58, (60, 140, 230)), (30, (110, 200, 255))):
        k.circ(img, (0, 0), r, col, 0)
    hx = lerp(300, 620, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = hx + 50
    shadow(img, cam, lx, GY + 2, 40, 6)
    put(img, cam, 'LILY_16', lx, GY - 90, pose_stand(c.t), 'happy', flip=False, t=c.t)
    a = X(cam, hx, GY - 40, 1.0, 0)
    a.circ(img, (0, 0), 14 + 5 * (0.5 + 0.5 * math.sin(c.t * 8)), (60, 140, 255), 2.0)
    return img


def placeholder(i, env):
    def f(c):
        cam = c.cam(z=(1.0, 1.05), cx=(640, 640), cy=(470, 470))
        img = bg(c, env, cam, off=c.lt * 60)
        add_text('p07 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return f

CUTS = [(0, 1.4, 'night_road'), (1.4, 2.45, 'night_road'), (2.45, 3.77, 'night_road'), (3.77, 5.1, 'stage_front'), (5.1, 6.4, 'stage_front'), (6.4, 7.9, 'stage_front'), (7.9, 9.78, 'stage_front'), (9.78, 11.15, 'stage_front'), (11.15, 12.9, 'stage_front'), (12.9, 14.99, 'stage_front'), (14.99, 16.79, 'night_road'), (16.79, 18.42, 'stage_front'), (18.42, 20.06, 'night_road'), (20.06, 22.74, 'lawn_ring_dusk'), (22.74, 24.07, 'stage_front'), (24.07, 25.64, 'night_road'), (25.64, 27.27, 'night_road'), (27.27, 28.8, 'lawn_ring_dusk'), (28.8, 30.1, 'stage_front'), (30.1, 31.25, 'lawn_ring_dusk'), (31.25, 32.53, 'porch'), (32.53, 34.05, 'stage_front'), (34.05, 35.17, 'stage_front'), (35.17, 36.6, 'night_road'), (36.6, 38.09, 'night_road'), (38.09, 40.01, 'stage_front'), (40.01, 41.6, 'stage_front'), (41.6, 43.16, 'stage_front'), (43.16, 45.2, 'stage_front'), (45.2, 47.23, 'porch'), (47.23, 49.3, 'stage_front'), (49.3, 51.31, 'stage_front'), (51.31, 52.83, 'stage_front'), (52.83, TOTAL, 'night_road')]

REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34}

OPTS = {
    1: dict(trans='cut', amb='crickets', sfx=[(0.10,'hum',-20),(0.50,'step',-19),(1.00,'step',-19)]),
    2: dict(trans='cut', amb='crickets', sfx=[(0.10,'tick',-19),(0.45,'ping',-17),(0.85,'tick',-19)]),
    3: dict(trans='cut', amb='crickets', sfx=[(0.10,'tick',-19),(0.55,'heartbeat',-17),(1.00,'tick',-19)]),
    4: dict(trans='cut', amb='traffic', sfx=[(0.05,'swell',-18),(0.60,'whoosh_hi',-19),(1.10,'swell',-20)]),
    5: dict(trans='cut', amb='hum', sfx=[(0.10,'hum',-20),(0.50,'tick',-19),(0.95,'tick',-19)]),
    6: dict(trans='cut', amb='hum', sfx=[(0.05,'sting',-17),(0.70,'clank',-16),(1.20,'clank',-18)]),
    7: dict(trans='cut', amb='hum', sfx=[(0.10,'clank',-17),(0.80,'tick',-19),(1.40,'heartbeat',-17)]),
    8: dict(trans='cut', amb='traffic', sfx=[(0.05,'thud',-17),(0.45,'whoosh',-19),(0.95,'thud',-19)]),
    9: dict(trans='cut', amb='traffic', sfx=[(0.10,'gasp',-18),(0.70,'swell',-18),(1.40,'swell',-20)]),
    10: dict(trans='cut', amb='hum', sfx=[(0.10,'impact',-16),(0.60,'whoosh_down',-18),(1.40,'riser',-17)]),
    11: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.80,'wind',-20),(1.40,'step',-19)]),
    12: dict(trans='cut', amb='hum', sfx=[(0.05,'gasp',-17),(0.60,'sting',-17),(1.20,'sting',-19)]),
    13: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.60,'tick',-19),(1.10,'heartbeat',-17)]),
    14: dict(trans='cut', amb='wind', sfx=[(0.10,'tick',-19),(0.90,'tick',-19),(1.70,'drone',-20)]),
    15: dict(trans='cut', amb='hum', sfx=[(0.10,'heartbeat',-17),(0.60,'heartbeat',-18),(1.00,'riser',-17)]),
    16: dict(trans='cut', amb='crickets', sfx=[(0.10,'thud',-17),(0.60,'tick',-19),(1.10,'tick',-19)]),
    17: dict(trans='cut', amb='crickets', sfx=[(0.10,'thud',-16),(0.60,'whoosh',-18),(1.10,'riser',-18)]),
    18: dict(trans='cut', amb='wind', sfx=[(0.05,'whoosh',-18),(0.50,'step',-19),(1.00,'whoosh',-19)]),
    19: dict(trans='cut', amb='traffic', sfx=[(0.05,'whoosh_hi',-18),(0.50,'step',-19),(1.00,'step',-19)]),
    20: dict(trans='cut', amb='wind', sfx=[(0.05,'step',-18),(0.50,'heartbeat',-17),(0.95,'step',-19)]),
    21: dict(trans='cut', amb='crickets', sfx=[(0.10,'tick',-19),(0.60,'hum',-20),(1.10,'tick',-19)]),
    22: dict(trans='cut', amb='hum', sfx=[(0.05,'whoosh',-18),(0.70,'thud',-17),(1.30,'whoosh',-20)]),
    23: dict(trans='cut', amb='hum', sfx=[(0.10,'tick',-19),(0.50,'heartbeat',-17),(0.95,'tick',-19)]),
    24: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.60,'drone',-20),(1.10,'step',-19)]),
    25: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.70,'wind',-20),(1.30,'step',-19)]),
    26: dict(trans='cut', amb='hum', sfx=[(0.10,'whoosh_down',-18),(0.90,'hum',-20),(1.60,'whoosh_down',-20)]),
    27: dict(trans='cut', amb='hum', sfx=[(0.10,'ping',-17),(0.60,'swell',-18),(1.20,'ping',-20)]),
    28: dict(trans='cut', amb='hum', sfx=[(0.10,'heartbeat',-17),(0.60,'tick',-19),(1.10,'heartbeat',-18)]),
    29: dict(trans='cut', amb='hum', sfx=[(0.10,'hum',-20),(0.80,'ping',-18),(1.60,'hum',-20)]),
    30: dict(trans='cut', amb='crickets', sfx=[(0.10,'birds',-20),(0.90,'thud',-17),(1.60,'thud',-19)]),
    31: dict(trans='cut', amb='hum', sfx=[(0.10,'riser',-18),(0.80,'whoosh',-18),(1.60,'riser',-19)]),
    32: dict(trans='cut', amb='hum', sfx=[(0.10,'heartbeat',-17),(0.90,'riser',-17),(1.70,'heartbeat',-18)]),
    33: dict(trans='cut', amb='hum', sfx=[(0.10,'impact',-16),(0.50,'sting',-18),(1.10,'hum',-20)]),
    34: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.80,'whoosh',-19),(1.60,'hum',-20)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'sunset','anklet','four','bolt','shake','tips','screams','curve','toe','washing','facing','ten','sixteen','thousand','reaches','catch','stride'})
