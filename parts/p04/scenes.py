"""p04: page nine -> year one roads -> 26,000 miles -> home week lap -> year three Lily 9 -> jump-catch game -> spin on the spot. 36 shots.
Hero HERO_18W anklet, legs never stop / LILY_6 part A, LILY_9 part B."""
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
    """HERO_18W (anklet on); legs never stop. s = scale override for far shots."""
    who = spec(HERO_18W, s=s) if s else HERO_18W
    if sh:
        shadow(img, cam, x, GY + 2, 52 * (s or 1), 8 * (s or 1))
    return put(img, cam, who, x, GY, p or walk_steady(c.t), face, flip=flip, t=c.t)

def lily(c, img, cam, x, p=None, face='happy', flip=True, s=None, sh=True):
    who = spec(LILY_6, s=s) if s else LILY_6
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

def s01(c):   # 0.00-1.50 office, continues p03 polygraph close: page nine pulls back, red line still drawing
    cam = c.cam(z=(1.3, 1.05), cx=(640, 640), cy=(420, 400))
    img = bg(c, 'office', cam, off=c.lt * 30)
    contract(img, cam, 640, 400, w=900, page=9, hot=False, t=c.t, deg=-2)
    pg = X(cam, 640, 400, 1.0, deg=-2)
    pg.line(img, (-330, 90), (330, 90), 3, (70, 70, 80))
    pts = []
    N = 60
    for i in range(N + 1):
        u = i / N
        x = -320 + 640 * u
        if u < 0.35:
            y = 70 + 22 * math.sin(u * 40) * (1 - u)
        else:
            amp = 12 + 90 * sm(0.35, 0.7, u)
            sgn = 1 if i % 2 == 0 else -1
            y = 70 + sgn * amp * (0.55 + 0.45 * math.sin(i * 1.9))
        pts.append((x, y))
    pg.pl(img, pts, (30, 30, 230), 7)
    tip = pts[-1]
    pg.circ(img, (tip[0], tip[1]), 9, (60, 60, 255), 2.6)
    chip(c, 'PAGE NINE', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s02(c):   # 1.50-3.00 meeting room, one line: highlighted line pulses, pen tip taps under it
    cam = c.cam(z=(1.1, 1.25), cx=(640, 640), cy=(430, 420))
    img = bg(c, 'meeting_room', cam, off=c.lt * 40)
    contract(img, cam, 640, 420, w=420, page=9, hot=True, t=c.t, deg=-2)
    pu = 0.5 + 0.5 * math.sin(c.t * 10)
    gl = X(cam, 640, 420, 1.0, deg=-2)
    gl.rect(img, -160, -14, 160, 8, (int(90 + 90 * pu), int(200 + 40 * pu), 255), 2.0)
    gl.line(img, (-160, 8), (160, 8), 3, (40, 180, 240))
    tap = abs(math.sin(c.t * math.pi * 4))
    px = 760 + 30 * math.sin(c.t * math.pi * 2)
    py = 420 - 26 * tap
    pd = X(cam, px, py, 1.0, deg=-35)
    pd.rect(img, -85, -9, 70, 9, (40, 40, 40), 2.6)
    pd.rect(img, -80, -6, 62, 6, (60, 130, 230), 2.0)
    pd.poly(img, [(70, -9), (98, 0), (70, 9)], (60, 210, 240), 2.6)
    return img

def s03(c):   # 3.00-4.78 vance office, Vance grins arms open, contract in the foreground
    cam = c.cam(z=(1.0, 1.12), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'vance_office', cam, off=c.lt * 40)
    shadow(img, cam, 460, GY + 2, 60, 8)
    put(img, cam, 'VANCE_GRIN', 460, GY, open_arms(c.t), 'happy', flip=False, t=c.t, teeth=.9)
    contract(img, cam, 940, GY - 180, w=300, page=9, hot=True, t=c.t, deg=3)
    fp = X(cam, 940, GY - 180, 1.0)
    fp.circ(img, (0, 6 * math.sin(c.t * 8)), 14, SKIN, 2.6)
    return img

def s04(c):   # 4.78-6.35 office, hero marches past eyes forward, contract drifts/falls behind him unread
    cam = c.cam(z=(1.0, 1.1), cx=(640, 660), cy=(476, 470))
    img = bg(c, 'office', cam, off=c.lt * 100)
    hx = lerp(300, 980, c.u)
    cx0 = lerp(300, 200, c.u)
    cy0 = GY - 320 + 220 * c.u * c.u + 30 * math.sin(c.t * 3)
    contract(img, cam, cx0, cy0, w=240, page=9, hot=False, t=c.t, deg=-18 + 40 * c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img

def s05(c):   # 6.35-7.98 driveway, year one: hero walks, Vance waves beside the env truck
    cam = c.cam(z=(1.0, 1.1), cx=(640, 660), cy=(476, 470))
    img = bg(c, 'driveway_truck', cam, off=c.lt * 100)
    hx = lerp(240, 720, c.u)
    vx = 980
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    shadow(img, cam, vx, GY + 2, 56, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, open_arms(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    chip(c, 'YEAR ONE', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s06(c):   # 7.98-8.82 desert day, hero marching a sunbaked road under a big sun
    cam = c.cam(z=(1.0, 1.08), cx=(640, 660), cy=(476, 470))
    img = bg(c, 'desert_day', cam, off=c.lt * 140)
    sn = X(cam, 1010, 150, 1.0)
    for i in range(12):
        a = i * math.pi / 6 + c.t * 0.3
        sn.line(img, (90 * math.cos(a), 90 * math.sin(a)), (130 * math.cos(a), 130 * math.sin(a)), 6, (40, 200, 255))
    sn.circ(img, (0, 0), 80, (60, 220, 255), 3.0)
    hx = lerp(420, 780, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    for i in range(4):
        yy = GY - 20 - i * 30 + 4 * math.sin(c.t * 9 + i)
        hz = X(cam, hx, yy, 1.0)
        hz.line(img, (-140, 0), (140, 0), 3, (200, 230, 240))
    return img

def s07(c):   # 8.82-9.60 bridge_day, hero crosses the bridge L->R, railings streak past
    cam = c.cam(z=(1.1, 1.2), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'bridge_day', cam, off=c.lt * 220)
    for i in range(6):
        px = (i * 260 - (c.lt * 1400)) % 1600 - 160
        rp = X(cam, px, GY + 14, 1.0)
        rp.rect(img, -9, -70, 9, 0, (70, 76, 90), 2.6)
    hx = lerp(330, 900, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img

def s08(c):   # 9.60-10.56 city_street_night, hero through neon and passing cars, legs never stop
    cam = c.cam(z=(1.1, 1.2), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'city_street_night', cam, off=c.lt * 130)
    hx = lerp(380, 860, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    cxp = lerp(1500, -300, c.u)
    cr = X(cam, cxp, GY - 40, 1.0)
    cr.rect(img, -130, -50, 130, 0, (50, 40, 160), 2.6)
    cr.rect(img, -80, -90, 60, -50, (60, 50, 180), 2.6)
    cr.rect(img, -70, -82, 50, -56, (200, 220, 240), 2.0)
    cr.circ(img, (-80, 4), 22, (30, 30, 34), 2.6)
    cr.circ(img, (80, 4), 22, (30, 30, 34), 2.6)
    cr.circ(img, (128, -26), 8, (120, 240, 255), 2.0)
    for i in range(3):
        ng = X(cam, 200 + i * 400, 180 + 12 * math.sin(c.t * 8 + i), 1.0)
        ng.rect(img, -60, -10, 60, 10, ((255, 60, 220), (255, 220, 60), (60, 255, 240))[i], 2.0)
    return img

def s09(c):   # 10.56-12.40 highway, hero on the road edge, trucks blast past, sky darkens
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'highway', cam, off=c.lt * 160)
    hx = lerp(330, 760, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    for j in range(2):
        k = (c.u * 1.6 + j * 0.5) % 1.0
        tx = lerp(1700, -500, k)
        tk = X(cam, tx, GY - 70, 1.0)
        tk.rect(img, -190, -130, 90, 0, (170, 170, 178), 2.6)
        tk.rect(img, 90, -90, 190, 0, (60, 60, 190), 2.6)
        tk.rect(img, 118, -80, 172, -44, (200, 225, 240), 2.0)
        tk.circ(img, (-120, 6), 26, (30, 30, 34), 2.6)
        tk.circ(img, (-40, 6), 26, (30, 30, 34), 2.6)
        tk.circ(img, (140, 6), 26, (30, 30, 34), 2.6)
    dark = 0.62 * sm(0.1, 0.95, c.u)
    ov = np.full_like(img, (46, 22, 14))
    img = cv2.addWeighted(img, 1 - dark, ov, dark, 0)
    chip(c, '3 MILES AN HOUR', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s10(c):   # 12.40-14.00 snow_road, hero trudges, mile counter ticks up beside him
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'snow_road', cam, off=c.lt * 90)
    hx = lerp(380, 640, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 1000, 250
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -190, -62, 190, 62, (30, 26, 34), 2.6)
    cb.rect(img, -178, -50, 178, 50, (20, 40, 30), 2.0)
    miles = int(lerp(18000, 25000, eo(c.u)))
    add_text(f'{miles:,}', (bx - 150, by + 28), 80, (90, 255, 140), 0)
    return img

def s11(c):   # 14.00-15.54 mountain_pass, counter hits 26,000, big chip, hero small on the pass
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'mountain_pass', cam, off=c.lt * 90)
    hx = lerp(300, 620, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 920, 250
    pulse = 1.0 + 0.05 * math.sin(c.t * 16) * sm(0.3, 0.5, c.u)
    cb = X(cam, bx, by, pulse)
    cb.rect(img, -230, -80, 230, 80, (30, 26, 34), 2.6)
    cb.rect(img, -216, -66, 216, 66, (20, 40, 30), 2.0)
    miles = int(lerp(25000, 26000, eo(clamp(c.u / 0.4))))
    add_text(f'{miles:,}', (bx - 180, by + 34), 100, (90, 255, 140), 0)
    chip(c, '26,000 MILES', pos=(640, 96), size=110, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s12(c):   # 15.54-17.70 night_road, earth, path wraps the globe and closes the loop
    cam = c.cam(z=(1.0, 1.04), cx=(640, 640), cy=(360, 360))
    img = bg(c, 'night_road', cam, off=c.lt * 20)
    dim = np.full_like(img, (20, 10, 6))
    img = cv2.addWeighted(img, 0.25, dim, 0.75, 0)
    miles = 26000 * eo(clamp(c.u / 0.85))
    earth_moon(img, cam, 640, 360, 1000, miles, around=True, t=c.t)
    chip(c, 'ONCE AROUND THE EARTH', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s13(c):   # 17.70-19.50 rain_road, hero in the rain, black truck pulls up beside him, headlights flare
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'rain_road', cam, off=c.lt * 110)
    tx = lerp(1650, 1010, eo(c.u))
    black_truck(img, cam, tx, GY - 6, 0.85, flip=True, t=c.t, lights=True)
    hx = lerp(260, 520, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    fl = 0.18 * sm(0.3, 0.9, c.u)
    glow = np.full_like(img, (200, 240, 255))
    img = cv2.addWeighted(img, 1 - fl, glow, fl, 0)
    for i in range(26):
        rx = (i * 53 + c.lt * 300) % 1280
        ry = (i * 97 + c.lt * 1500) % 720
        cv2.line(img, (int(rx), int(ry)), (int(rx - 8), int(ry + 26)), (210, 200, 190), 1)
    chip(c, 'EVERY MONTH', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s14(c):   # 19.50-20.48 porch, warm door light, calendar week flips past
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'porch', cam, off=c.lt * 40)
    warm = np.full_like(img, (90, 170, 255))
    img = cv2.addWeighted(img, 0.88, warm, 0.12, 0)
    hx = lerp(300, 560, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 960, 250
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -130, -110, 130, 110, (60, 60, 200), 2.6)
    cb.rect(img, -116, -80, 116, 96, (245, 245, 240), 2.0)
    pg = min(6, int(c.u * 7))
    fr = (c.u * 7) % 1.0
    cb.rect(img, -116, -80, 116, -80 + 176 * (1 - fr) * 0.35, (225, 225, 220), 2.0)
    add_text(str(pg + 1), (bx - 28, by + 18), 110, (40, 40, 60), 0)
    chip(c, 'ONE WEEK', pos=(640, 96), size=90, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s15(c):   # 20.48-22.50 lawn_ring_dusk, Lily runs out and takes his hand
    cam = c.cam(z=(1.1, 1.22), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 70)
    split = 0.5
    if c.u < split:
        hx = lerp(330, 520, c.u / split)
        lx = lerp(1200, 700, eo(c.u / split))
        hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
        shadow(img, cam, lx, GY + 2, 40, 7)
        put(img, cam, 'LILY_6', lx, GY, lily_run(c.t), 'happy', flip=True, t=c.t)
    else:
        x = lerp(560, 760, (c.u - split) / (1 - split))
        pair_walk(img, cam, x, GY, c.t, lily=LILY_6, ratio=2.0)
    return img

def s16(c):   # 22.50-24.27 lawn_ring_night, one lap hand in hand
    cam = c.cam(z=(1.15, 1.35), cx=(640, 660), cy=(GY - 120, GY - 105))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 70)
    x = lerp(480, 800, c.u)
    pair_walk(img, cam, x, GY, c.t, lily=LILY_6, ratio=2.0)
    return img

def s17(c):   # 24.27-25.60 lawn_ring_day, hero marches the ring, year counter flips 1 -> 3
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'lawn_ring_day', cam, off=c.lt * 90)
    hx = lerp(300, 700, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 1000, 250
    yr = 1 if c.u < 0.3 else (2 if c.u < 0.55 else 3)
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -110, -100, 110, 100, (40, 40, 60), 2.6)
    cb.rect(img, -98, -88, 98, 88, (245, 245, 240), 2.0)
    add_text(str(yr), (bx - 28, by + 20), 150, (40, 40, 60), 0)
    chip(c, 'YEAR THREE', pos=(640, 96), size=90, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s18(c):   # 25.60-26.73 porch, LILY_9 tall and proud beside marching hero
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'porch', cam, off=c.lt * 30)
    hx = lerp(430, 520, c.u)
    lx = hx + 230
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_9', lx, GY, walk_steady(c.t), 'happy', flip=True, t=c.t)
    hm = X(cam, lx + 130, GY, 1.0)
    hm.line(img, (-40, -190), (40, -190), 4, (60, 210, 240))
    hm.line(img, (0, -190), (0, 0), 2, (150, 150, 160))
    chip(c, 'SHE IS NINE', pos=(640, 96), size=80, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s19(c):   # 26.73-28.08 lawn_ring_day, extreme close hand-hold
    cam = c.cam(z=(1.1, 1.2), cx=(640, 640), cy=(430, 430))
    img = bg(c, 'lawn_ring_day', cam, off=c.lt * 80)
    sw = math.sin(c.t * math.pi * 1.7)
    bob = 6 * abs(sw)
    big_hand(img, cam, 560 + 18 * sw, 380 + bob, 1.0, curl=0.5)
    big_hand(img, cam, 650 + 18 * sw, 345 + bob, 0.62, curl=0.7)
    pair_walk(img, cam, 640, GY, c.t, lily=LILY_9, ratio=2.0)
    big_hand(img, cam, 560 + 18 * sw, 380 + bob, 1.0, curl=0.5)
    big_hand(img, cam, 650 + 18 * sw, 345 + bob, 0.62, curl=0.7)
    return img

def s20(c):   # 28.08-29.60 lawn_ring_dusk, pair_walk ratio 2.0, tick marks 1-2
    cam = c.cam(z=(1.1, 1.25), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 70)
    x = lerp(470, 760, c.u)
    pair_walk(img, cam, x, GY, c.t, lily=LILY_9, ratio=2.0)
    k = int((c.t * 1.5) * 2) % 2
    for i in range(2):
        tm = X(cam, x + 120 + i * 60, GY + 40, 1.0)
        on = (i == k)
        tm.rect(img, -8, -22 if on else -14, 8, 0, (60, 210, 240) if on else (200, 200, 205), 2.0)
    chip(c, 'TWO STEPS', pos=(640, 96), size=90, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s21(c):   # 29.60-31.78 yard, pair_walk ratio 2.0 -> 1.5, counter flicks
    cam = c.cam(z=(1.05, 1.2), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'yard', cam, off=c.lt * 70)
    x = lerp(430, 800, c.u)
    ratio = lerp(2.0, 1.5, sm(0.35, 0.6, c.u))
    pair_walk(img, cam, x, GY, c.t, lily=LILY_9, ratio=ratio)
    bx, by = 1000, 230
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -130, -62, 130, 62, (30, 26, 34), 2.6)
    cb.rect(img, -118, -50, 118, 50, (20, 40, 30), 2.0)
    txt = '2' if c.u < 0.4 else ('1.5' if c.u > 0.6 else '1.8')
    add_text(txt, (bx - 55, by + 15), 90, (90, 255, 140), 0)
    chip(c, 'ONE AND A HALF', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s22(c):   # 31.78-33.07 garden, Lily grins and bounces, hero marches
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'garden', cam, off=c.lt * 50)
    hx = lerp(330, 480, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = 800
    bounce = 26 * abs(math.sin(c.t * math.pi * 3.2))
    shadow(img, cam, lx, GY + 2, 46 - bounce * 0.3, 8)
    put(img, cam, 'LILY_9', lx, GY - bounce, pose_stand(c.t), 'happy', flip=True, t=c.t)
    return img

def s23(c):   # 33.07-34.60 lawn_ring_dusk, Lily runs and leaps (jump_catch u 0 -> 0.45)
    cam = c.cam(z=(1.0, 1.12), cx=(640, 650), cy=(476, 450))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 80)
    x = lerp(430, 640, c.u)
    jump_catch(img, cam, x, GY, 0.45 * c.u, c.t, hero=HERO_18W, lily=LILY_9)
    return img

def s24(c):   # 34.60-36.20 lawn_ring_dusk, catch (jump_catch u 0.45 -> 0.7)
    cam = c.cam(z=(1.2, 1.35), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 80)
    x = lerp(600, 720, c.u)
    jump_catch(img, cam, x, GY, lerp(0.45, 0.7, c.u), c.t, hero=HERO_18W, lily=LILY_9)
    return img

def s25(c):   # 36.20-37.50 lawn_ring_night, held aloft, hero marching (jump_catch 0.7->0.85)
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 455))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 80)
    x = lerp(520, 700, c.u)
    jump_catch(img, cam, x, GY, lerp(0.7, 0.85, c.u), c.t, hero=HERO_18W, lily=LILY_9)
    return img

def s26(c):   # 37.50-38.84 lawn_ring_night, swing onto back (jump_catch 0.85->1.0)
    cam = c.cam(z=(1.05, 1.18), cx=(640, 650), cy=(476, 455))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 80)
    x = lerp(560, 740, c.u)
    jump_catch(img, cam, x, GY, lerp(0.85, 1.0, c.u), c.t, hero=HERO_18W, lily=LILY_9)
    return img

def s27(c):   # 38.84-40.46 lawn_ring_day, the drop: Lily flat on grass with stars
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'lawn_ring_day', cam, off=c.lt * 80)
    hx = lerp(330, 700, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = 430
    fall = sm(0.05, 0.35, c.u)
    sq = 3 * math.sin((c.u - 0.3) * 18) * (1 - sm(0.3, 0.6, c.u)) if c.u > 0.3 else 0.0
    shadow(img, cam, lx, GY + 2, 70, 8)
    put(img, cam, 'LILY_9', lx, GY - 40 * (1 - fall) + 6 - sq, pose_stand(c.t), 'worry', flip=False, t=c.t, deg=80 * fall)
    if c.u > 0.3:
        for i in range(4):
            a = c.t * 7 + i * math.pi / 2
            st = X(cam, lx + 90 + 55 * math.cos(a), GY - 60 + 14 * math.sin(a), 1.0, deg=a * 40)
            st.poly(img, [(0, -12), (4, -4), (12, -4), (6, 2), (8, 11), (0, 5), (-8, 11), (-6, 2), (-12, -4), (-4, -4)], (60, 220, 250), 2.0)
    return img

def s28(c):   # 40.46-41.60 yard, ghost montage hundred catches, counter
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 455))
    img = bg(c, 'yard', cam, off=c.lt * 80)
    base = lerp(520, 700, c.u)
    for gx, gu in [(base - 300, 0.55), (base + 300, 0.3), (base - 140, 0.8)]:
        layer = img.copy()
        jump_catch(layer, cam, gx, GY - 4, (gu + c.u * 0.4) % 1.0, c.t + gx * 0.01, hero=HERO_18W, lily=LILY_9)
        img = cv2.addWeighted(img, 0.45, layer, 0.55, 0)
    jump_catch(img, cam, base, GY, (c.u * 2.2) % 1.0, c.t, hero=HERO_18W, lily=LILY_9)
    n = max(1, int(100 * eo(c.u)))
    add_text(f'x{n}', (1020, 250), 90, (90, 255, 140), 3)
    chip(c, 'THE HUNDREDTH TIME', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s29(c):   # 41.60-42.76 garden, eyes forward, Lily lands piggyback (jump_catch 0.5->1.0)
    cam = c.cam(z=(1.05, 1.18), cx=(640, 650), cy=(476, 455))
    img = bg(c, 'garden', cam, off=c.lt * 80)
    x = lerp(480, 700, c.u)
    jump_catch(img, cam, x, GY, lerp(0.5, 1.0, c.u), c.t, hero=HERO_18W, lily=LILY_9)
    return img

def s30(c):   # 42.76-44.10 lawn_ring_dusk, Lily on back points at his feet
    cam = c.cam(z=(1.15, 1.3), cx=(640, 650), cy=(GY - 170, GY - 160))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 70)
    x = lerp(540, 680, c.u)
    jump_catch(img, cam, x, GY, 1.0, c.t, hero=HERO_18W, lily=LILY_9)
    sh = X(cam, x - 10, GY - 235, 1.0)
    sh.line(img, (0, 0), (70, 150), 8, SKIN)
    sh.circ(img, (70, 150), 10, SKIN, 2.0)
    pk = 0.5 + 0.5 * math.sin(c.t * 10)
    ft = X(cam, x + 70, GY - 20, 1.0)
    ft.circ(img, (0, 0), 26 + 8 * pk, (60, 210, 240), 2.0)
    return img

def s31(c):   # 44.10-45.32 porch, Lily skips and half-spins, hero marches watching
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'porch', cam, off=c.lt * 30)
    hx = lerp(330, 430, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = 800 + 40 * math.sin(c.u * math.pi)
    skip = 22 * abs(math.sin(c.t * math.pi * 3.0))
    spin = 25 * math.sin(c.u * math.pi * 2.0)
    shadow(img, cam, lx, GY + 2, 46 - skip * 0.3, 8)
    put(img, cam, 'LILY_9', lx, GY - skip, pose_stand(c.t), 'happy', flip=True, t=c.t, deg=spin)
    for i in range(3):
        a = c.t * 6 + i * 2.1
        mk = X(cam, lx + 50 * math.cos(a), GY - 6 + 6 * math.sin(a), 1.0)
        mk.circ(img, (0, 0), 4, (210, 210, 220), 1.5)
    return img

def s32(c):   # 45.32-46.90 lawn_ring_night, extreme close: left toe plants, grinds circle
    cam = c.cam(z=(1.5, 1.65), cx=(640, 640), cy=(GY - 60, GY - 55))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 10)
    px = 640
    grind = sm(0.25, 0.9, c.u)
    twist = 14 * math.sin(c.t * 9) * grind
    lg = X(cam, px, GY + 6, 1.0, deg=twist * 0.3)
    lg.rect(img, -20, -230, 20, -20, (60, 52, 46), 2.6)
    lg.poly(img, [(-26, -22), (74, -22), (82, 8), (-26, 8)], (40, 40, 48), 2.6)
    lg.rect(img, -26, 0, 80, 8, (210, 210, 215), 2.0)
    rg = X(cam, px + 170, GY + 6, 1.0, deg=-10)
    rg.rect(img, -20, -230, 20, -50, (60, 52, 46), 2.6)
    rg.poly(img, [(-26, -52), (70, -52), (78, -26), (-26, -26)], (40, 40, 48), 2.6)
    tr = X(cam, px + 70, GY + 10, 1.0)
    rr = 20 + 50 * grind
    pts = [(rr * math.cos(i / 24 * 2 * math.pi), 0.28 * rr * math.sin(i / 24 * 2 * math.pi)) for i in range(int(24 * grind) + 2)]
    if len(pts) > 1:
        tr.pl(img, pts, (90, 60, 40), 3)
    dust_ring(img, cam, px + 70, GY + 10, grind * 0.6)
    return img

def s33(c):   # 46.90-48.40 lawn_ring_night, right foot circles planted toe
    cam = c.cam(z=(1.4, 1.55), cx=(640, 640), cy=(GY - 70, GY - 65))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 10)
    px = 600
    ang = c.u * 2 * math.pi
    lg = X(cam, px, GY + 6, 1.0)
    lg.rect(img, -20, -230, 20, -20, (60, 52, 46), 2.6)
    lg.poly(img, [(-26, -22), (74, -22), (82, 8), (-26, 8)], (40, 40, 48), 2.6)
    cx0, cy0 = px + 40, GY + 12
    R = 190
    tr = X(cam, cx0, cy0, 1.0)
    pts = [(R * math.cos(a), 0.22 * R * math.sin(a)) for a in [i * 0.2 for i in range(int(ang / 0.2) + 1)]]
    if len(pts) > 1:
        tr.pl(img, pts, (90, 60, 40), 3)
    fx = cx0 + R * math.cos(ang)
    fy = cy0 + 0.22 * R * math.sin(ang)
    lift = 16 * abs(math.sin(c.t * math.pi * 3.4))
    rg = X(cam, fx, fy - lift, 1.0)
    rg.rect(img, -20, -200, 20, -22, (60, 52, 46), 2.6)
    rg.poly(img, [(-24, -24), (60, -24), (68, 6), (-24, 6)], (40, 40, 48), 2.6)
    return img

def s34(c):   # 48.40-50.04 lawn_ring_night, hero spins on the spot
    cam = c.cam(z=(1.05, 1.18), cx=(640, 650), cy=(476, 462))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    x = 640
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.7, **HERO_18W)
    chip(c, 'SPIN ON THE SPOT', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s35(c):   # 50.04-51.59 night_road, wide hero marching empty road stars
    cam = c.cam(z=(0.95, 1.02), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'night_road', cam, off=c.lt * 100)
    hx = lerp(380, 760, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    g = 0.5 + 0.5 * math.sin(c.t * 11)
    gl = X(cam, hx, GY - 14, 1.0)
    gl.circ(img, (0, 0), 5 + 7 * g, (120, 240, 255), 1.5)
    for i in range(14):
        sx = (i * 97 + 40) % 1280
        sy = 40 + (i * 53) % 190
        r = 1 + int(1.5 * (0.5 + 0.5 * math.sin(c.t * 4 + i)))
        cv2.circle(img, (sx, sy), r, (240, 240, 255), -1)
    return img

def s36(c):   # 51.59-53.20 lawn night, hero spins under lit home window
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    x = 640
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.7, **HERO_18W)
    return img


def placeholder(i, env):
    def fn(c):
        cam = Cam(1.0, W / 2, H / 2)
        e = env if env in ENVS else 'lawn_ring_day'
        img = bg(c, e, cam)
        add_text('p04 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return fn

CUTS = [(0.0, 1.5, 'office'), (1.5, 3.0, 'meeting_room'), (3.0, 4.78, 'vance_office'), (4.78, 6.35, 'office'), (6.35, 7.98, 'driveway_truck'), (7.98, 8.82, 'desert_day'), (8.82, 9.6, 'bridge_day'), (9.6, 10.56, 'city_street_night'), (10.56, 12.4, 'highway'), (12.4, 14.0, 'snow_road'), (14.0, 15.54, 'mountain_pass'), (15.54, 17.7, 'night_road'), (17.7, 19.5, 'rain_road'), (19.5, 20.48, 'porch'), (20.48, 22.5, 'lawn_ring_dusk'), (22.5, 24.27, 'lawn_ring_night'), (24.27, 25.6, 'lawn_ring_day'), (25.6, 26.73, 'porch'), (26.73, 28.08, 'lawn_ring_day'), (28.08, 29.6, 'lawn_ring_dusk'), (29.6, 31.78, 'yard'), (31.78, 33.07, 'garden'), (33.07, 34.6, 'lawn_ring_dusk'), (34.6, 36.2, 'lawn_ring_dusk'), (36.2, 37.5, 'lawn_ring_night'), (37.5, 38.84, 'lawn_ring_night'), (38.84, 40.46, 'lawn_ring_day'), (40.46, 41.6, 'yard'), (41.6, 42.76, 'garden'), (42.76, 44.1, 'lawn_ring_dusk'), (44.1, 45.32, 'porch'), (45.32, 46.9, 'lawn_ring_night'), (46.9, 48.4, 'lawn_ring_night'), (48.4, 50.04, 'lawn_ring_night'), (50.04, 51.59, 'night_road'), (51.59, 53.195, 'porch')]
assert len(CUTS) == 36
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34, 35: s35, 36: s36}

OPTS = {
1: dict(trans='cut', amb='room', sfx=[(0.1, 'sting', -14), (0.5, 'tick', -17), (1.0, 'heartbeat', -17)]),
    2: dict(trans='zoom', amb='room', sfx=[(0.1, 'ping', -16), (0.6, 'tick', -17), (1.1, 'tick', -16)]),
    3: dict(trans='push', amb='room', sfx=[(0.1, 'tick', -17), (0.8, 'riser', -18), (1.3, 'ping', -17)]),
    4: dict(trans='whip', amb='room', sfx=[(0.1, 'whoosh', -16), (0.5, 'step', -16), (1.0, 'step', -16)]),
    5: dict(trans='cut', amb='traffic', sfx=[(0.1, 'heavy_step', -14), (0.7, 'impact', -14), (1.1, 'ping', -16)]),
    6: dict(trans='whip', amb='wind', sfx=[(0.05, 'wind', -16), (0.3, 'step', -16), (0.6, 'step', -16)]),
7: dict(trans='whip', amb='wind', sfx=[(0.05, 'whoosh', -15), (0.3, 'step', -16), (0.6, 'step', -16)]),
    8: dict(trans='cut', amb='traffic', sfx=[(0.1, 'traffic', -16), (0.5, 'tick', -17), (0.8, 'step', -17)]),
    9: dict(trans='cut', amb='traffic', sfx=[(0.1, 'whoosh', -14), (0.8, 'traffic', -15), (1.4, 'whoosh', -15)]),
    10: dict(trans='dissolve', amb='wind', sfx=[(0.1, 'tick', -17), (0.6, 'hum', -19), (1.1, 'tick', -16)]),
    11: dict(trans='cut', amb='wind', sfx=[(0.1, 'riser', -17), (0.65, 'impact', -13), (0.7, 'ping', -15)]),
    12: dict(trans='zoom', amb='hum', sfx=[(0.1, 'swell', -16), (1.0, 'tick', -17), (1.85, 'impact', -13)]),
13: dict(trans='whip', amb='traffic', sfx=[(0.1, 'whoosh_down', -15), (0.9, 'step', -16), (1.4, 'thud', -14)]),
    14: dict(trans='cut', amb='birds', sfx=[(0.1, 'ping', -16), (0.5, 'tick', -17), (0.8, 'tick', -16)]),
    15: dict(trans='dissolve', amb='crickets', sfx=[(0.1, 'step', -18), (0.9, 'ping', -17), (1.5, 'step', -17)]),
    16: dict(trans='dissolve', amb='crickets', sfx=[(0.1, 'hum', -19), (0.8, 'step', -17), (1.3, 'heartbeat', -17)]),
    17: dict(trans='cut', amb='birds', sfx=[(0.05, 'swell', -16), (0.6, 'step', -16), (0.75, 'ping', -15)]),
    18: dict(trans='cut', amb='birds', sfx=[(0.1, 'ping', -16), (0.5, 'step', -17), (0.9, 'tick', -17)]),
19: dict(trans='zoom', amb='birds', sfx=[(0.1, 'hum', -19), (0.5, 'step', -16), (1.0, 'heartbeat', -17)]),
    20: dict(trans='cut', amb='crickets', sfx=[(0.1, 'step', -16), (0.45, 'tick', -16), (0.8, 'tick', -16), (1.2, 'step', -16)]),
    21: dict(trans='cut', amb='birds', sfx=[(0.1, 'step', -16), (0.9, 'ping', -16), (1.6, 'step', -16)]),
    22: dict(trans='cut', amb='birds', sfx=[(0.1, 'tick', -17), (0.6, 'thud', -17), (1.0, 'ping', -17)]),
    23: dict(trans='cut', amb='crickets', sfx=[(0.1, 'whoosh_hi', -15), (0.7, 'step', -16), (1.25, 'whoosh', -16)]),
    24: dict(trans='zoom', amb='crickets', sfx=[(0.35, 'impact', -13), (0.7, 'step', -16), (1.2, 'heartbeat', -16)]),
25: dict(trans='cut', amb='crickets', sfx=[(0.1, 'step', -16), (0.6, 'hum', -19), (1.0, 'step', -16)]),
    26: dict(trans='cut', amb='crickets', sfx=[(0.1, 'whoosh', -15), (0.8, 'thud', -14), (1.1, 'step', -16)]),
    27: dict(trans='cut', amb='birds', sfx=[(0.35, 'thud', -13), (0.7, 'gasp', -16), (1.2, 'step', -17)]),
    28: dict(trans='whip', amb='birds', sfx=[(0.1, 'tick', -17), (0.5, 'whoosh', -16), (0.9, 'ping', -15)]),
    29: dict(trans='cut', amb='birds', sfx=[(0.1, 'whoosh', -15), (0.8, 'step', -16), (1.0, 'thud', -15)]),
    30: dict(trans='dissolve', amb='crickets', sfx=[(0.1, 'hum', -19), (0.7, 'ping', -16), (1.1, 'step', -17)]),
31: dict(trans='cut', amb='birds', sfx=[(0.1, 'ping', -16), (0.6, 'tick', -17), (1.0, 'step', -17)]),
    32: dict(trans='zoom', amb='crickets', sfx=[(0.1, 'tick', -17), (0.8, 'step', -16), (1.3, 'thud', -15)]),
    33: dict(trans='cut', amb='crickets', sfx=[(0.1, 'step', -16), (0.7, 'whoosh', -16), (1.2, 'tick', -16)]),
    34: dict(trans='zoom', amb='crickets', sfx=[(0.1, 'whoosh_hi', -15), (0.9, 'swell', -16), (1.4, 'ping', -15)]),
    35: dict(trans='dissolve', amb='crickets', sfx=[(0.1, 'step', -16), (0.6, 'hum', -19), (1.1, 'heartbeat', -16)]),
    36: dict(trans='dissolve', amb='crickets', sfx=[(0.1, 'hum', -19), (0.7, 'tick', -17), (1.3, 'heartbeat', -15)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'nine','walker','deserts','bridges','miles','earth','lily','nine','game','jumps','catch','drop','hundredth','spin','never'})
