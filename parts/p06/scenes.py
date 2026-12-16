"""p06: she takes your hand -> year nine 200k/Moon -> Vance countdown -> girl gets sick -> wall/gate -> page nine day 3652 -> Lily 16 party -> stage 30ft. 38 shots. HERO_28 / LILY_10+LILY_16."""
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



def s01(c):   # 0.00-1.97 lawn_ring_night, Lily takes his hand, spin into walk
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    sp = img.copy()
    ls = X(cam, 250, GY, 1.0)
    ls.poly(sp, [(-60, -10), (60, -10), (260, 16), (-260, 16)], (140, 220, 255), 1.0)
    img = cv2.addWeighted(img, 0.82, sp, 0.18, 0)
    k = sm(0.0, 0.55, c.u)
    lx = lerp(260, 640, eo(clamp(c.u / 0.6)))
    if c.u < 0.55:
        hx = 780
        shadow(img, cam, hx, GY + 2, 60, 8)
        spin_fig(img, cam, hx, GY, c.t, rate=0.7 * (1 - k) + 0.1, **HERO_28)
        shadow(img, cam, lx, GY + 2, 46, 8)
        put(img, cam, 'LILY_10', lx, GY, walk_steady(c.t, rate=3.2), 'happy', flip=False, t=c.t)
    else:
        x = lerp(640, 820, (c.u - 0.55) / 0.45)
        shadow(img, cam, x, GY + 2, 70, 8)
        pair_walk(img, cam, x, GY, c.t, hero=HERO_28, lily=LILY_10, ratio=1.5)
    return img


def s02(c):   # 1.97-3.28 lawn_ring_day, year board 5->9
    cam = c.cam(z=(1.05, 1.18), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_day', cam, off=c.lt * 70)
    x = lerp(420, 700, c.u)
    shadow(img, cam, x, GY + 2, 70, 8)
    pair_walk(img, cam, x, GY, c.t, hero=HERO_28, lily=LILY_10, ratio=1.5)
    bx, by = 1000, 230
    flip = sm(0.15, 0.55, c.u)
    sq = max(0.15, abs(1 - 2 * flip))
    yr = '5' if flip < 0.5 else '9'
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -110, -100 * sq, 110, 100 * sq, (40, 40, 60), 2.6)
    cb.rect(img, -98, -88 * sq, 98, 88 * sq, (245, 245, 240), 2.0)
    if sq > 0.5:
        add_text(yr, (bx, by - 80), 110, (40, 40, 60), 0)
    chip(c, 'YEAR NINE', pos=(640, 96), size=90, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s03(c):   # 3.28-4.80 highway, counter past 200,000
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'highway', cam, off=c.lt * 150)
    hx = lerp(330, 600, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 960, 200
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -200, -62, 200, 62, (30, 26, 34), 2.6)
    cb.rect(img, -188, -50, 188, 50, (20, 40, 30), 2.0)
    miles = int(lerp(196000, 200000, eo(c.u)))
    sx = int(640 + (bx - 650) * 1.0)
    sy = int(360 + (by - 470) * 1.0)
    add_text(f'{miles:,}', (sx - 150, sy + 28), 84, (90, 255, 140), 0)
    return img


def s04(c):   # 4.80-6.36 desert_night, dotted mile trail
    cam = c.cam(z=(0.9, 0.95), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'desert_night', cam, off=c.lt * 60)
    for i in range(18):
        sx = (i * 71 + 30) % 1280
        sy = 30 + (i * 47) % 200
        r = 1 + int(1.5 * (0.5 + 0.5 * math.sin(c.t * 4 + i)))
        cv2.circle(img, (sx, sy), r, (240, 240, 255), -1)
    hx = lerp(520, 800, c.u)
    for i in range(10):
        tx = hx - 90 - i * 70
        tm = X(cam, tx, GY + 12, 1.0)
        tm.circ(img, (0, 0), 4, (120, 240, 255), 1.0)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s05(c):   # 6.36-8.00 night_road, earth_moon diagram
    cam = c.cam(z=(1.0, 1.03), cx=(640, 640), cy=(360, 360))
    img = bg(c, 'night_road', cam, off=0)
    dim = np.full_like(img, (20, 10, 6))
    img = cv2.addWeighted(img, 0.2, dim, 0.8, 0)
    earth_moon(img, cam, 640, 360, 1000, 200000, t=c.t)
    chip(c, '239,000', pos=(640, 555), size=64, col=(255, 218, 50), anim='pop', t0=.3, box=True)
    return img


def s06(c):   # 8.00-9.78 mountain_pass, Moon rises
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'mountain_pass', cam, off=c.lt * 70)
    my = lerp(300, 170, eo(c.u))
    gl = img.copy()
    mn = X(cam, 930, my, 1.0)
    mn.circ(gl, (0, 0), 130, (190, 225, 245), 1.0)
    img = cv2.addWeighted(img, 0.82, gl, 0.18, 0)
    mn.circ(img, (0, 0), 64, (225, 240, 250), 2.0)
    mn.circ(img, (-18, -10), 10, (190, 205, 215), 1.0)
    mn.circ(img, (16, 14), 14, (190, 205, 215), 1.0)
    hx = lerp(330, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    ly = img.copy()
    sh = X(cam, hx, GY + 4, 1.0)
    sh.poly(ly, [(-26, 0), (26, 0), (380, 14), (330, 22), (-10, 10)], (14, 10, 18), 1.0)
    img = cv2.addWeighted(img, 0.6, ly, 0.4, 0)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img

def s07(c):   # 9.78-11.50 vance_office, countdown clock
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'vance_office', cam, off=c.lt * 15)
    bx, by = 330, 270
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -230, -110, 230, 110, (30, 26, 34), 2.6)
    cb.rect(img, -216, -96, 216, 96, (12, 12, 20), 2.0)
    days = 365 - int(c.u * 3)
    sx = int(640 + (bx - 650) * 1.0)
    sy = int(360 + (by - 470) * 1.0)
    pu = 0.5 + 0.5 * math.sin(c.t * 8)
    add_text(f'{days}', (sx - 60, sy + 10), 130, (255, int(60 + 40 * pu), int(60 + 40 * pu)), 0)
    vx = 880
    shadow(img, cam, vx, GY + 2, 60, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    return img


def s08(c):   # 11.50-13.47 tv_studio, ratings graph up
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'tv_studio', cam, off=c.lt * 20)
    bx, by = 640, 250
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -260, -100, 260, 100, (30, 26, 34), 2.6)
    cb.rect(img, -248, -88, 248, 88, (20, 36, 24), 2.0)
    k = eo(clamp(c.u / 0.8))
    pts = []
    for i in range(13):
        u = i / 12
        if u > k:
            break
        pts.append((-230 + 460 * u, 70 - 140 * (u ** 2.2) + 6 * math.sin(i * 2.0)))
    if len(pts) > 1:
        cb.pl(img, pts, (90, 255, 140), 6)
        cb.circ(img, pts[-1], 9, (255, 255, 255), 1.5)
    cols = [(60, 60, 220), (220, 140, 40), (60, 190, 90), (60, 210, 240)]
    for i in range(4):
        px = 150 + i * 330
        on = int(c.t * 7 + i) % 2 == 0
        bd = X(cam, px, GY - 60, 1.0)
        bd.rect(img, -60, -40, 60, 40, (40, 40, 50), 2.6)
        bd.rect(img, -52, -32, 52, 32, cols[i] if on else (70, 70, 80), 2.0)
        if on:
            sx = int(640 + (px - 650) * 1.0)
            sy = int(360 + (GY - 60 - 470) * 1.0)
            add_text('$', (sx - 16, sy + 22), 64, (255, 255, 255), 2)
    return img


def s09(c):   # 13.47-14.63 city_street_night, billboard face countdown
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'city_street_night', cam, off=c.lt * 80)
    bx, by = 950, 210
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -190, -110, 190, 110, (40, 36, 44), 2.6)
    cb.rect(img, -178, -98, 178, 98, (60, 40, 30), 2.0)
    cb.circ(img, (-80, -6), 52, SKIN, 2.6)
    cb.circ(img, (-98, -16), 5, INK, 1.0)
    cb.circ(img, (-62, -16), 5, INK, 1.0)
    cb.line(img, (-98, 14), (-62, 14), 4, INK)
    sx = int(640 + (bx - 650) * 1.0)
    sy = int(360 + (by - 470) * 1.0)
    add_text('365', (sx + 20, sy + 30), 90, (255, 60, 60), 0)
    hx = lerp(330, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    dk = 0.22 * sm(0.2, 0.9, c.u)
    ov = np.full_like(img, (30, 14, 20))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    return img


def s10(c):   # 14.63-16.40 rain_road, one-year marker
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'rain_road', cam, off=c.lt * 110)
    sgx = lerp(1500, -200, c.u)
    sg = X(cam, sgx, GY - 10, 1.0)
    sg.rect(img, -5, -200, 5, 0, (70, 70, 80), 2.6)
    sg.rect(img, -70, -260, 70, -190, (60, 190, 240), 2.6)
    sx = int(640 + (sgx - 650) * 1.0)
    sy = int(360 + (GY - 225 - 470) * 1.0)
    if 80 < sx < 1200:
        add_text('1 YEAR', (sx - 62, sy + 14), 44, (30, 30, 40), 0)
    hx = lerp(330, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    for i in range(26):
        rx = (i * 53 + c.lt * 300) % 1280
        ry = (i * 97 + c.lt * 1500) % 720
        cv2.line(img, (int(rx), int(ry)), (int(rx - 8), int(ry + 26)), (210, 200, 190), 1)
    return img


def s11(c):   # 16.40-18.56 tv_studio, lights off flatline
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'tv_studio', cam, off=0)
    bx, by = 640, 250
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -260, -100, 260, 100, (30, 26, 34), 2.6)
    cb.rect(img, -248, -88, 248, 88, (20, 36, 24), 2.0)
    fl = sm(0.1, 0.5, c.u)
    pts = [(-230 + 460 * i / 12, lerp(70 - 140 * ((i / 12) ** 2.2), 40, fl)) for i in range(13)]
    cb.pl(img, pts, (90, 255, 140) if fl < 0.9 else (60, 60, 255), 6)
    steps = int(c.u * 5)
    dark = min(0.8, 0.14 * steps + 0.1 * c.u)
    ov = np.full_like(img, (14, 8, 6))
    img = cv2.addWeighted(img, 1 - dark, ov, dark, 0)
    for i in range(5):
        on = c.u < 0.15 + i * 0.16
        lt = X(cam, 200 + i * 220, 90, 1.0)
        lt.circ(img, (0, 0), 20, (200, 240, 255) if on else (50, 50, 58), 2.0)
    return img


def s12(c):   # 18.56-19.75 meeting_room, exec hand up
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'meeting_room', cam, off=c.lt * 10)
    for i, px in enumerate((260, 430)):
        shadow(img, cam, px, GY + 2, 50, 8)
        put(img, cam, 'EXTRA_%d' % (3 + i), px, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    ex = 860
    shadow(img, cam, ex, GY + 2, 52, 8)
    put(img, cam, 'EXTRA_7', ex, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    rise = sm(0.1, 0.6, c.u)
    hd = X(cam, ex - 34, GY - 190 - 70 * rise, 1.0)
    hd.line(img, (0, 80 * rise), (0, 0), 10, SKIN)
    hd.circ(img, (0, 0), 16, SKIN, 2.6)
    for k in range(4):
        hd.line(img, (-9 + k * 6, -8), (-9 + k * 6, -26), 5, SKIN)
    return img

def s13(c):   # 19.75-21.36 meeting_room, suits turned to Vance
    cam = c.cam(z=(1.0, 1.06), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'meeting_room', cam, off=0)
    vx = 1000
    shadow(img, cam, vx, GY + 2, 60, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    for i, px in enumerate((200, 370, 540, 700)):
        shadow(img, cam, px, GY + 2, 48, 8)
        put(img, cam, 'EXTRA_%d' % (3 + i), px, GY, pose_stand(c.t), 'worry', flip=False, t=c.t)
    sw = 40 * math.sin(c.t * 2.2)
    lp = X(cam, 640 + sw, 120, 1.0)
    lp.line(img, (-sw * 0.3, -120), (0, 0), 3, (60, 60, 70))
    lp.poly(img, [(-40, 0), (40, 0), (24, -26), (-24, -26)], (70, 70, 80), 2.6)
    ov = np.full_like(img, (30, 14, 20))
    d = 0.18 * sm(0.0, 1.0, c.u)
    img = cv2.addWeighted(img, 1 - d, ov, d, 0)
    return img


def s14(c):   # 21.36-22.90 vance_office, cold smile Lily photo
    cam = c.cam(z=(1.25, 1.38), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'vance_office', cam, off=0)
    vx = 560
    shadow(img, cam, vx, GY + 2, 60, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=False, t=c.t, teeth=.6)
    fx, fy = 900, GY - 150
    fr = X(cam, fx, fy, 1.0)
    fr.rect(img, -70, -90, 70, 90, (60, 110, 160), 2.6)
    fr.rect(img, -58, -78, 58, 78, (200, 215, 235), 2.0)
    fr.circ(img, (0, -18), 26, SKIN, 2.0)
    fr.poly(img, [(-30, 78), (30, 78), (22, 20), (-22, 20)], (150, 80, 110), 2.0)
    gk = (c.u * 1.6) % 1.0
    gx = -58 + 116 * gk
    fr.poly(img, [(gx - 8, -78), (gx + 8, -78), (gx - 14, 78), (gx - 30, 78)], (245, 250, 255), 1.0)
    return img


def s15(c):   # 22.90-25.28 vance_office, countdown resets 365
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'vance_office', cam, off=0)
    bx, by = 330, 270
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -230, -110, 230, 110, (30, 26, 34), 2.6)
    cb.rect(img, -216, -96, 216, 96, (12, 12, 20), 2.0)
    k = sm(0.25, 0.8, c.u)
    if c.u < 0.25:
        n = 3
        spin = False
    elif c.u < 0.8:
        n = int(lerp(3, 365, k))
        spin = True
    else:
        n = 365
        spin = False
    sx = int(640 + (bx - 650) * 1.0)
    sy = int(360 + (by - 470) * 1.0)
    pu = 0.5 + 0.5 * math.sin(c.t * 10)
    col = (255, int(60 + 60 * pu), int(60 + 60 * pu)) if spin else (255, 60, 60)
    add_text(f'{n}', (sx - 60, sy + 10), 130, col, 0)
    lean = 26 * sm(0.0, 0.5, c.u)
    vx = 900 + lean
    shadow(img, cam, vx, GY + 2, 60, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.8)
    return img


def s16(c):   # 25.28-26.40 vance_office, extreme close grin
    cam = c.cam(z=(1.7, 1.85), cx=(640, 640), cy=(GY - 340, GY - 335))
    img = bg(c, 'vance_office', cam, off=0)
    vx = 640
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=False, t=c.t, teeth=1.0)
    dk = 0.28 * sm(0.0, 1.0, c.u)
    ov = np.full_like(img, (14, 8, 6))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    return img


def s17(c):   # 26.40-27.58 porch night, shadow curtain cold creep
    cam = c.cam(z=(1.05, 1.12), cx=(640, 650), cy=(476, 462))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    curtain_window(img, cam, 640, 250, w=160, h=190, shadow_a=1, peek=0, t=c.t)
    ly = img.copy()
    cr = lerp(1300, 520, eo(c.u))
    sh = X(cam, cr, GY + 8, 1.0)
    sh.poly(ly, [(0, -6), (700, -6), (700, 26), (-40, 26)], (30, 14, 8), 1.0)
    img = cv2.addWeighted(img, 0.45, ly, 0.55, 0)
    return img


def s18(c):   # 27.58-29.79 road_wall, wall blocks road
    cam = c.cam(z=(1.0, 0.95), cx=(640, 700), cy=(476, 450))
    img = bg(c, 'road_wall', cam, off=c.lt * 60)
    hx = lerp(260, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img

def s19(c):   # 29.79-31.16 road_wall, curve around wall
    cam = c.cam(z=(1.02, 1.08), cx=(520, 700), cy=(468, 468))
    img = bg(c, 'road_wall', cam, off=c.lt * 80)
    hx = lerp(330, 760, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    dust_ring(img, cam, hx - 40, GY + 4, (c.lt * 3) % 1)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s20(c):   # 31.16-32.70 road_gate, locked gate
    cam = c.cam(z=(1.06, 1.12), cx=(640, 650), cy=(466, 466))
    img = bg(c, 'road_gate', cam, off=c.lt * 40)
    gate(img, cam, 800, GY, cut=0)
    hx = lerp(380, 560, eo(c.u))
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    if 0.55 < c.lt < 0.9:
        dust_ring(img, cam, 800, GY + 4, sm(0.55, 0.9, c.lt))
    return img


def s21(c):   # 32.70-34.20 lawn_ring_dusk, walk in circles
    cam = c.cam(z=(0.98, 1.0), cx=(640, 640), cy=(470, 470))
    img = bg(c, 'lawn_ring_dusk', cam, off=0)
    ang = c.lt * 5.2
    for i in range(1, 6):
        a = ang - i * 0.35
        dust_ring(img, cam, 640 + 230 * math.cos(a), GY + 4, 0.35 + i * 0.12)
    hx = 640 + 230 * math.cos(ang)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry', flip=math.sin(ang) < 0)
    return img


def s22(c):   # 34.20-35.65 road_gate, dad cuts chain
    cam = c.cam(z=(1.04, 1.08), cx=(700, 720), cy=(466, 466))
    img = bg(c, 'road_gate', cam, off=0)
    k = sm(0.40, 0.75, c.lt)
    gx = 860
    gate(img, cam, gx, GY, cut=k)
    shadow(img, cam, 640, GY + 2, 54, 8)
    put(img, cam, 'DAD', 640, GY, pose_stand(c.t), 'calm', flip=False, t=c.t)
    snap = 1 if c.lt > 0.55 else 0
    bolt_cutters(img, cam, 700, GY - 125, 0.6, lerp(-12, 10, sm(0.2, 0.55, c.lt)), snap)
    if 0.5 < c.lt < 0.9:
        dust_ring(img, cam, gx - 70, GY + 4, sm(0.5, 0.9, c.lt))
    hx = 420 + 90 * math.sin(c.lt * 5.0)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s23(c):   # 35.65-37.00 vance_office, wall/gate crossed out
    cam = c.cam(z=(1.03, 1.08), cx=(650, 640), cy=(468, 468))
    img = bg(c, 'vance_office', cam, off=0)
    k = X(cam, 380, 260, 1.0)
    k.rect(img, -220, -130, 220, 130, (70, 90, 110), 2.6)
    k.rect(img, -190, -80, -30, 80, (225, 225, 230), 2.6)
    k.rect(img, 30, -80, 190, 80, (225, 225, 230), 2.6)
    # brick hint on left photo, bars on right photo
    for r in range(3):
        k.line(img, (-190, -40 + r * 40), (-30, -40 + r * 40), 3, (90, 70, 160))
    for bx in (60, 100, 140):
        k.line(img, (bx, -80), (bx, 80), 4, (80, 80, 90))
    if c.lt > 0.25:
        d = sm(0.25, 0.7, c.lt)
        for sx in (-110, 110):
            k.line(img, (sx - 70 * d, -70 * d), (sx + 70 * d, 70 * d), 7, (40, 40, 220))
            k.line(img, (sx - 70 * d, 70 * d), (sx + 70 * d, -70 * d), 7, (40, 40, 220))
    vx = 880 + 10 * sm(0, 1, c.u)
    shadow(img, cam, vx, GY + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    return img


def s24(c):   # 37.00-37.99 meeting_room, contract slides to Vance
    cam = c.cam(z=(1.04, 1.06), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'meeting_room', cam, off=0)
    vx = 1000
    shadow(img, cam, vx, GY + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    px = lerp(220, 700, eo(c.u))
    py = GY - 150
    for i in range(3):
        k = X(cam, px - i * 6, py - i * 4, 1.0, -4)
        k.rect(img, -65, -45, 65, 45, (235, 235, 240), 2.6)
        k.line(img, (-50, -22), (50, -22), 4, (90, 90, 100))
        k.line(img, (-50, 0), (50, 0), 4, (90, 90, 100))
    sx = 640 + (px - 640) * 1.05
    sy = 360 + (py - 470) * 1.05
    add_text('9', (sx + 40, sy + 34), 26, (40, 40, 50), 0)
    return img

def s25(c):   # 37.99-39.69 office, contract page nine close
    cam = c.cam(z=(1.30, 1.40), cx=(640, 650), cy=(470, 470))
    img = bg(c, 'office', cam, off=0)
    k = X(cam, 640, 440, 1.0, -1)
    k.rect(img, -280, -190, 280, 190, (238, 238, 242), 2.6)
    for i, ly in enumerate((-130, -95, -60, -25, 45, 80, 115)):
        w = 440 if i % 3 else 400
        k.line(img, (-w / 2, ly), (w / 2, ly), 6, (110, 110, 120))
    hl = sm(0.15, 0.55, c.lt)
    k.rect(img, -220, -2, -220 + 440 * max(hl, 0.02), 22, (80, 230, 255), 0)
    k.line(img, (-210, 10), (-210 + 420 * hl, 10), 6, (110, 110, 120))
    fx = -230 + 420 * hl
    k.poly(img, [(fx, 30), (fx + 28, 110), (fx + 105, 180), (fx + 60, 185), (fx - 10, 120), (fx - 22, 40)], (170, 195, 235), 2.6)
    add_text('9', (855, 150), 60, (40, 40, 50), 0)
    return img


def s26(c):   # 39.69-40.80 city_street_day, day counter 3,652
    cam = c.cam(z=(1.04, 1.08), cx=(620, 660), cy=(470, 470))
    img = bg(c, 'city_street_day', cam, off=c.lt * 80)
    hx = lerp(300, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    dust_ring(img, cam, hx - 40, GY + 4, (c.lt * 3) % 1)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    k = X(cam, 900, 250, 1.0)
    k.rect(img, -10, 85, 10, 300, (80, 80, 90), 2.6)
    k.rect(img, -180, -85, 180, 85, (50, 40, 35), 2.6)
    k.rect(img, -165, -70, 165, 70, (235, 235, 240), 0)
    lock = sm(0.45, 0.65, c.lt)
    txt = '3,652' if lock >= 1 else str(int(lerp(1000, 3652, sm(0.0, 0.45, c.lt))))
    bx = 640 + (900 - 640) * 1.04
    by = 360 + (250 - 470) * 1.04
    add_text(txt, (bx - 90, by + 20), 56, (200, 40, 40), 0)
    chip(c, 'DAY 3,652', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s27(c):   # 40.80-41.85 desert_day, small hero counter sky
    cam = c.cam(z=(0.96, 1.0), cx=(640, 640), cy=(470, 470))
    img = bg(c, 'desert_day', cam, off=c.lt * 40)
    hx = lerp(520, 640, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry', s=0.7)
    add_text('3,652', (530, 110), 64, (255, 245, 220), 3)
    return img


def s28(c):   # 41.85-43.30 porch, Lily 16 cake
    cam = c.cam(z=(1.06, 1.10), cx=(640, 650), cy=(468, 468))
    img = bg(c, 'porch', cam, off=0)
    lx = 560
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, GY, pose_stand(c.t), 'calm', flip=False, t=c.t)
    k = X(cam, 710, GY - 120, 1.0)
    k.rect(img, -65, 20, 65, 45, (190, 150, 230), 2.6)
    k.rect(img, -55, -18, 55, 20, (250, 235, 225), 2.6)
    for dx in (-35, 0, 35):
        k.rect(img, dx - 4, -46, dx + 4, -18, (230, 190, 90), 1.6)
        fl = 1.0 + 0.2 * ((c.t * 9) % 1)
        k.circ(img, (dx, -56), 8 * fl, (60, 200, 255), 1.6)
    add_text('16', (735, 300), 54, (255, 120, 160), 2)
    return img


def s29(c):   # 43.30-44.78 lawn_ring_day, Lily hand reaching passing
    cam = c.cam(z=(1.20, 1.26), cx=(640, 660), cy=(470, 470))
    img = bg(c, 'lawn_ring_day', cam, off=0)
    lx = 520
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, GY, hand_up(c.t), 'happy', flip=False, t=c.t)
    hx = lerp(300, 900, eo(c.u))
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s30(c):   # 44.78-46.40 highway, balloons distance
    cam = c.cam(z=(1.0, 1.04), cx=(640, 660), cy=(470, 470))
    img = bg(c, 'highway', cam, off=c.lt * 80)
    hx = lerp(380, 600, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx = lerp(900, 1050, c.u)
    by = lerp(300, 240, c.u)
    balloons(img, cam, bx, by, n=7, s=0.9, t=c.t)
    return img

def s31(c):   # 46.40-48.12 party_road reveal hero enters
    cam = c.cam(z=(0.92, 1.0), cx=(640, 640), cy=(470, 470))
    img = bg(c, 'party_road', cam, off=0)
    hx = lerp(200, 560, eo(c.u))
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s32(c):   # 48.12-49.20 party_road tables both sides
    cam = c.cam(z=(1.10, 1.16), cx=(520, 760), cy=(490, 490))
    img = bg(c, 'party_road', cam, off=c.lt * 60)
    hx = lerp(420, 700, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s33(c):   # 49.20-50.13 party_road Lily wave Dad clap
    cam = c.cam(z=(1.30, 1.38), cx=(660, 650), cy=(450, 450))
    img = bg(c, 'party_road', cam, off=0)
    lx = 600
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, GY, hand_up(c.t), 'happy', flip=False, t=c.t)
    dx = 800
    shadow(img, cam, dx, GY + 2, 54, 8)
    put(img, cam, 'DAD', dx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    return img


def s34(c):   # 50.13-50.99 party_road balloons fill frame
    cam = c.cam(z=(1.0, 1.04), cx=(640, 640), cy=(430, 430))
    img = bg(c, 'party_road', cam, off=0)
    bob = 12 * math.sin(c.t * 6)
    balloons(img, cam, 560, 250 + bob, n=9, s=1.1, t=c.t)
    balloons(img, cam, 780, 270 - bob, n=9, s=1.1, t=c.t)
    hx = lerp(500, 680, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s35(c):   # 50.99-52.18 party_road whole town
    cam = c.cam(z=(0.90, 0.96), cx=(600, 700), cy=(470, 470))
    img = bg(c, 'party_road', cam, off=c.lt * 60)
    for i, px in enumerate((180, 320, 960, 1100)):
        put(img, cam, 'EXTRA_%d' % (3 + i), px, GY, hand_up(c.t), 'happy', flip=px > 640, t=c.t)
    hx = lerp(300, 900, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s36(c):   # 52.18-54.00 stage_front thirty feet high
    cam = c.cam(z=(0.42, 0.34), cx=(640, 640), cy=(300, 240))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0, gy=GY)
    hx = lerp(200, 460, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    chip(c, 'THIRTY FEET HIGH', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s37(c):   # 54.00-56.20 stage_front Vance on deck family wave
    cam = c.cam(z=(0.50, 0.56), cx=(700, 760), cy=(330, 340))
    img = bg(c, 'stage_front', cam, off=0)
    stage(img, cam, 880, tilt=0, gy=GY)
    vy = GY - 500
    shadow(img, cam, 880, vy + 2, 54, 8)
    put(img, cam, 'VANCE_GRIN', 880, vy, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    lx = 560
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_16', lx, GY, hand_up(c.t), 'happy', flip=False, t=c.t)
    dx = 640
    shadow(img, cam, dx, GY + 2, 54, 8)
    put(img, cam, 'DAD', dx, GY, hand_up(c.t), 'happy', flip=False, t=c.t)
    hx = lerp(260, 440, eo(c.u))
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s38(c):   # 56.20-58.10 night_road sunset glow march end
    cam = c.cam(z=(1.0, 1.04), cx=(640, 700), cy=(470, 470))
    img = bg(c, 'night_road', cam, dark=1, off=c.lt * 80)
    k = X(cam, 1120, 350, 1.0, 0)
    for r, col in ((130, (40, 90, 150)), (98, (50, 130, 215)), (66, (70, 170, 245)), (38, (130, 215, 255))):
        k.circ(img, (0, 0), r, col, 0)
    for i, gxp in enumerate((820, 900, 980)):
        g = X(cam, gxp, GY - 120 - 18 * i, 1.0, 0)
        g.circ(img, (0, 0), 6 + 3 * ((c.t * 4 + i) % 1), (200, 240, 255), 0)
    hx = lerp(260, 640, c.u)
    sl = 200 + 60 * c.u
    k2 = X(cam, hx, GY + 4, 1.0, 0)
    k2.poly(img, [(-12, 0), (12, 0), (sl, 6), (sl - 10, 14)], (25, 20, 30), 0)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img

def placeholder(i, env):
    def fn(c):
        cam = Cam(1.0, W / 2, H / 2)
        e = env if env in ENVS else 'lawn_ring_day'
        img = bg(c, e, cam)
        add_text('p06 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return fn

CUTS = [(0, 1.97, 'lawn_ring_night'), (1.97, 3.28, 'lawn_ring_day'), (3.28, 4.8, 'highway'), (4.8, 6.36, 'desert_night'), (6.36, 8.0, 'night_road'), (8.0, 9.78, 'mountain_pass'), (9.78, 11.5, 'vance_office'), (11.5, 13.47, 'tv_studio'), (13.47, 14.63, 'city_street_night'), (14.63, 16.4, 'rain_road'), (16.4, 18.56, 'tv_studio'), (18.56, 19.75, 'meeting_room'), (19.75, 21.36, 'meeting_room'), (21.36, 22.9, 'vance_office'), (22.9, 25.28, 'vance_office'), (25.28, 26.4, 'vance_office'), (26.4, 27.58, 'porch'), (27.58, 29.79, 'road_wall'), (29.79, 31.16, 'road_wall'), (31.16, 32.7, 'road_gate'), (32.7, 34.2, 'lawn_ring_dusk'), (34.2, 35.65, 'road_gate'), (35.65, 37.0, 'vance_office'), (37.0, 37.99, 'meeting_room'), (37.99, 39.69, 'office'), (39.69, 40.8, 'city_street_day'), (40.8, 41.85, 'desert_day'), (41.85, 43.3, 'porch'), (43.3, 44.78, 'lawn_ring_day'), (44.78, 46.4, 'highway'), (46.4, 48.12, 'party_road'), (48.12, 49.2, 'party_road'), (49.2, 50.13, 'party_road'), (50.13, 50.99, 'party_road'), (50.99, 52.18, 'party_road'), (52.18, 54.0, 'stage_front'), (54.0, 56.2, 'stage_front'), (56.2, TOTAL, 'night_road')]
assert len(CUTS) == 38
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34, 35: s35, 36: s36, 37: s37, 38: s38}

OPTS = {
1: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.8,'step',-18),(1.5,'step',-18)]),
    2: dict(trans='cut', amb='birds', sfx=[(0.05,'swell',-18),(0.5,'step',-18),(1.0,'step',-18)]),
    3: dict(trans='whip', amb='traffic', sfx=[(0.1,'tick',-19),(0.6,'whoosh',-18),(1.2,'tick',-18)]),
    4: dict(trans='cut', amb='wind', sfx=[(0.1,'wind',-20),(0.6,'step',-18),(1.2,'step',-18)]),
    5: dict(trans='cut', amb='hum', sfx=[(0.1,'hum',-20),(0.7,'riser',-19),(1.4,'ping',-18)]),
    6: dict(trans='cut', amb='wind', sfx=[(0.1,'drone',-20),(0.7,'step',-18),(1.4,'step',-18)]),
7: dict(trans='cut', amb='room', sfx=[(0.1,'tick',-19),(0.8,'tick',-18),(1.4,'sting',-17)]),
    8: dict(trans='cut', amb='hum', sfx=[(0.1,'ping',-19),(0.8,'riser',-19),(1.5,'ping',-18)]),
    9: dict(trans='cut', amb='traffic', sfx=[(0.1,'drone',-20),(0.5,'thud',-17),(0.9,'step',-19)]),
    10: dict(trans='cut', amb='wind', sfx=[(0.1,'wind',-20),(0.7,'step',-18),(1.3,'step',-18)]),
    11: dict(trans='cut', amb='hum', sfx=[(0.1,'hum',-20),(0.8,'whoosh_down',-18),(1.6,'tick',-19)]),
    12: dict(trans='cut', amb='room', sfx=[(0.1,'tick',-19),(0.5,'room',-20),(0.9,'tick',-18)]),
13: dict(trans='cut', amb='room', sfx=[(0.1,'room',-20),(0.7,'drone',-19),(1.3,'tick',-18)]),
    14: dict(trans='cut', amb='room', sfx=[(0.1,'sting',-17),(0.6,'heartbeat',-18),(1.1,'heartbeat',-18)]),
    15: dict(trans='cut', amb='room', sfx=[(0.1,'tick',-19),(0.9,'riser',-19),(1.8,'tick',-18)]),
    16: dict(trans='cut', amb='hum', sfx=[(0.1,'drone',-20),(0.5,'hum',-20),(0.9,'heartbeat',-19)]),
    17: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-20),(0.5,'crickets',-20),(0.9,'drone',-20)]),
    18: dict(trans='cut', amb='wind', sfx=[(0.1,'heavy_step',-17),(1.0,'step',-18),(1.9,'impact',-16)]),
19: dict(trans='cut', amb='wind', sfx=[(0.08,'step',-18),(0.50,'whoosh',-17),(0.92,'step',-18)]),
    20: dict(trans='cut', amb='wind', sfx=[(0.10,'whoosh',-20),(0.55,'clank',-16),(0.64,'impact',-17)]),
    21: dict(trans='cut', amb='crickets', sfx=[(0.10,'step',-19),(0.52,'tick',-18),(0.92,'step',-19)]),
    22: dict(trans='cut', amb='wind', sfx=[(0.40,'clank',-16),(0.56,'chain',-17),(1.00,'whoosh_hi',-20)]),
    23: dict(trans='cut', amb='hum', sfx=[(0.20,'tick',-19),(0.45,'sting',-17),(0.90,'tick',-19)]),
    24: dict(trans='cut', amb='room', sfx=[(0.05,'room',-20),(0.20,'whoosh',-18),(0.55,'riser',-17)]),
25: dict(trans='cut', amb='room', sfx=[(0.10,'tick',-18),(0.60,'tick',-19),(1.20,'drone',-20)]),
    26: dict(trans='cut', amb='traffic', sfx=[(0.10,'tick',-19),(0.40,'tick',-18),(0.50,'impact',-16)]),
    27: dict(trans='cut', amb='wind', sfx=[(0.05,'wind',-20),(0.35,'step',-19),(0.80,'step',-19)]),
    28: dict(trans='cut', amb='birds', sfx=[(0.10,'birds',-20),(0.60,'ping',-17),(1.10,'birds',-20)]),
    29: dict(trans='cut', amb='birds', sfx=[(0.10,'hum',-20),(0.60,'step',-19),(1.10,'step',-19)]),
    30: dict(trans='cut', amb='traffic', sfx=[(0.10,'traffic',-20),(0.50,'step',-19),(1.00,'step',-19)]),
31: dict(trans='cut', amb='traffic', sfx=[(0.05,'swell',-18),(0.60,'whoosh_hi',-18),(1.20,'step',-20)]),
    32: dict(trans='cut', amb='traffic', sfx=[(0.10,'step',-19),(0.45,'tick',-19),(0.85,'step',-19)]),
    33: dict(trans='cut', amb='birds', sfx=[(0.10,'birds',-20),(0.40,'ping',-17),(0.75,'ping',-19)]),
    34: dict(trans='cut', amb='birds', sfx=[(0.05,'whoosh',-18),(0.30,'ping',-17),(0.60,'ping',-19)]),
    35: dict(trans='cut', amb='traffic', sfx=[(0.05,'swell',-17),(0.50,'traffic',-20),(0.95,'step',-20)]),
    36: dict(trans='cut', amb='hum', sfx=[(0.05,'riser',-17),(0.90,'heavy_step',-16),(1.50,'heavy_step',-18)]),
37: dict(trans='cut', amb='hum', sfx=[(0.10,'sting',-17),(0.90,'heavy_step',-18),(1.60,'hum',-20)]),
    38: dict(trans='cut', amb='crickets', sfx=[(0.10,'hum',-20),(0.50,'step',-19),(1.20,'whoosh_down',-18)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'moon','countdown','ratings','problem','sick','wall','gate','chain','nine','birthday','party','balloons','town','stage'})
