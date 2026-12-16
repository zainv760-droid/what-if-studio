"""p05: washing machine -> year five bone/sponsors/crowd -> Not tonight -> longest lap -> spin under window 3 hours. 42 shots. HERO_18W / LILY_10."""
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


def s01(c):   # 0.00-1.80 lawn_ring_night, hero spins under lit window, Lily laugh hint
    cam = c.cam(z=(1.0, 1.06), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    peek = 0.35 + 0.15 * math.sin(c.t * 6)
    curtain_window(img, cam, 640, 255, w=165, h=195, shadow_a=1, peek=peek, t=c.t)
    wd = X(cam, 640, 255, 0.8)
    wd.circ(img, (46, 30), 22, SKIN, 2.0)
    wd.circ(img, (38, 24), 3, INK, 1.0)
    wd.circ(img, (54, 24), 3, INK, 1.0)
    wd.rect(img, 38, 36, 54, 42, (60, 60, 200), 1.5)
    warm = np.full_like(img, (90, 170, 255))
    img = cv2.addWeighted(img, 0.92, warm, 0.08, 0)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.7, **HERO_18W)
    chip(c, 'THE WASHING MACHINE', pos=(640, 72), size=56, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s02(c):   # 1.80-3.62 lawn_ring_day, hero + Lily walk ring, year board 3 -> 5
    cam = c.cam(z=(1.05, 1.18), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_day', cam, off=c.lt * 70)
    x = lerp(400, 700, c.u)
    shadow(img, cam, x, GY + 2, 70, 8)
    pair_walk(img, cam, x, GY, c.t, lily=LILY_10, ratio=1.5)
    bx, by = 1060, 230
    flip = sm(0.15, 0.55, c.u)
    sq = max(0.15, abs(1 - 2 * flip))
    yr = '3' if flip < 0.5 else '5'
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -110, -100 * sq, 110, 100 * sq, (40, 40, 60), 2.6)
    cb.rect(img, -98, -88 * sq, 98, 88 * sq, (245, 245, 240), 2.0)
    if sq > 0.5:
        add_text(yr, (bx - 34, by - 80), 150, (40, 40, 60), 0)
    chip(c, 'YEAR FIVE', pos=(640, 96), size=90, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s03(c):   # 3.62-5.00 yard, close marching legs, anklet
    cam = c.cam(z=(1.4, 1.55), cx=(640, 640), cy=(GY - 110, GY - 105))
    img = bg(c, 'yard', cam, off=c.lt * 100)
    sw = math.sin(c.t * math.pi * 1.7)
    for i, sgn in enumerate((1, -1)):
        lx = 560 + i * 150 + sgn * 46 * sw
        lift = 18 * max(0, sgn * sw)
        lg = X(cam, lx, GY + 8 - lift, 1.0)
        lg.poly(img, [(-30, -260), (30, -260), (46, -120), (30, -22), (-30, -22), (-46, -120)], (62, 54, 48), 2.6)
        lg.poly(img, [(-30, -22), (-24, -90), (24, -90), (30, -22)], (110, 140, 190), 2.0)
        lg.poly(img, [(-32, -24), (66, -24), (74, 8), (-32, 8)], (40, 40, 48), 2.6)
        if i == 0:
            lg.rect(img, -32, -46, 32, -34, (60, 210, 240), 2.6)
            lg.circ(img, (0, -40), 6, (120, 240, 255), 1.5)
    return img


def s04(c):   # 5.00-6.09 garden, ghost thin legs vs thick legs
    cam = c.cam(z=(1.25, 1.4), cx=(640, 640), cy=(GY - 110, GY - 105))
    img = bg(c, 'garden', cam, off=c.lt * 80)
    sw = math.sin(c.t * math.pi * 1.7)
    fade = sm(0.1, 0.8, c.u)
    layer = img.copy()
    for i, sgn in enumerate((1, -1)):
        lx = 380 + i * 100 + sgn * 34 * sw
        lg = X(cam, lx, GY + 8, 1.0)
        lg.rect(layer, -14, -260, 14, -22, (170, 170, 175), 2.0)
        lg.poly(layer, [(-16, -24), (40, -24), (44, 6), (-16, 6)], (150, 150, 158), 2.0)
    img = cv2.addWeighted(img, 1 - (0.75 - 0.35 * fade), layer, 0.75 - 0.35 * fade, 0)
    for i, sgn in enumerate((1, -1)):
        lx = 860 + i * 150 + sgn * 46 * sw
        lift = 16 * max(0, sgn * sw)
        lg = X(cam, lx, GY + 8 - lift, 1.0)
        lg.poly(img, [(-30, -260), (30, -260), (46, -120), (30, -22), (-30, -22), (-46, -120)], (62, 54, 48), 2.6)
        lg.poly(img, [(-32, -24), (66, -24), (74, 8), (-32, 8)], (40, 40, 48), 2.6)
        if i == 0:
            lg.rect(img, -32, -46, 32, -34, (60, 210, 240), 2.6)
    add_text('YEAR 1', (300, GY - 300), 44, (230, 230, 235), 2)
    add_text('NOW', (840, GY - 300), 44, (255, 218, 50), 2)
    return img


def s05(c):   # 6.09-7.40 tv_studio, bone glow inset
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'tv_studio', cam, off=c.lt * 60)
    hx = 400
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 900, 330
    pulse = 0.5 + 0.5 * math.sin(c.t * 9)
    sc = X(cam, bx, by, 1.0)
    sc.rect(img, -170, -200, 170, 200, (30, 26, 34), 2.6)
    sc.rect(img, -156, -186, 156, 186, (36, 30, 20), 2.0)
    gold = (int(60 + 50 * pulse), int(190 + 40 * pulse), int(240 + 15 * pulse))
    sc.rect(img, -34, -130, 34, 130, gold, 2.6)
    sc.circ(img, (-26, -140), 34, gold, 2.6)
    sc.circ(img, (26, -140), 34, gold, 2.6)
    sc.circ(img, (-26, 140), 34, gold, 2.6)
    sc.circ(img, (26, 140), 34, gold, 2.6)
    return img


def s06(c):   # 7.40-8.80 night_road, bone thickens, load arrows
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'night_road', cam, off=c.lt * 100)
    hx = lerp(330, 480, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 920, 330
    th = 26 + 34 * sm(0.1, 0.95, c.u)
    sc = X(cam, bx, by, 1.0)
    sc.rect(img, -170, -200, 170, 200, (30, 26, 34), 2.6)
    sc.rect(img, -156, -186, 156, 186, (36, 30, 20), 2.0)
    sc.rect(img, -th, -130, th, 130, (70, 200, 245), 2.6)
    sc.circ(img, (-th * 0.8, -140), 34, (70, 200, 245), 2.6)
    sc.circ(img, (th * 0.8, -140), 34, (70, 200, 245), 2.6)
    sc.circ(img, (-th * 0.8, 140), 34, (70, 200, 245), 2.6)
    sc.circ(img, (th * 0.8, 140), 34, (70, 200, 245), 2.6)
    ph = abs(math.sin(c.t * math.pi * 1.7))
    for ax in (-70, 70):
        ay = -190 + 40 * ph
        sc.poly(img, [(ax - 16, ay), (ax + 16, ay), (ax + 16, ay + 26), (ax + 30, ay + 26), (ax, ay + 56), (ax - 30, ay + 26), (ax - 16, ay + 26)], (60, 60, 230), 2.0)
    return img

def s07(c):   # 8.80-10.20 snow_road, calendar pages stream past
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'snow_road', cam, off=c.lt * 90)
    for i in range(5):
        px = (i * 330 - c.lt * 700) % 1750 - 220
        py = 190 + 14 * math.sin(c.t * 3 + i)
        cp = X(cam, px, py, 1.0, deg=4 * math.sin(c.t * 2 + i))
        cp.rect(img, -80, -70, 80, 70, (60, 60, 200), 2.6)
        cp.rect(img, -70, -48, 70, 62, (245, 245, 240), 2.0)
        for r in range(3):
            for q in range(4):
                gx = -52 + q * 34
                gy = -32 + r * 30
                cp.rect(img, gx - 9, gy - 9, gx + 9, gy + 9, (225, 225, 220), 1.0)
                cp.line(img, (gx - 9, gy - 9), (gx + 9, gy + 9), 3, (40, 40, 220))
                cp.line(img, (gx + 9, gy - 9), (gx - 9, gy + 9), 3, (40, 40, 220))
    hx = lerp(380, 620, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s08(c):   # 10.20-11.60 desert_day, counter races, tally wall
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'desert_day', cam, off=c.lt * 120)
    hx = lerp(300, 520, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    n = int(1800 * eo(c.u))
    groups = min(48, n // 40)
    wl = X(cam, 960, GY, 1.0)
    wl.rect(img, -190, -230, 190, 0, (40, 50, 70), 2.6)
    for g in range(groups):
        gx = -170 + (g % 8) * 44
        gy = -200 + (g // 8) * 34
        for k in range(4):
            wl.line(img, (gx + k * 8, gy), (gx + k * 8, gy + 24), 3, (235, 235, 240))
        wl.line(img, (gx - 3, gy + 20), (gx + 28, gy + 4), 3, (60, 210, 240))
    bx, by = 1000, 265
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -150, -50, 150, 50, (30, 26, 34), 2.6)
    cb.rect(img, -140, -40, 140, 40, (20, 40, 30), 2.0)
    add_text(f'{n:,}', (bx - 115, by - 105), 72, (90, 255, 140), 0)
    chip(c, '1,800 DAYS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s09(c):   # 11.60-12.87 mountain_pass, counter locked 1,800
    cam = c.cam(z=(0.95, 1.02), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'mountain_pass', cam, off=c.lt * 70)
    hx = lerp(380, 600, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 960, 200
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -170, -56, 170, 56, (30, 26, 34), 2.6)
    cb.rect(img, -158, -44, 158, 44, (20, 40, 30), 2.0)
    add_text('1,800', (bx - 120, by - 72), 80, (90, 255, 140), 0)
    for i in range(8):
        wx = (i * 190 - c.lt * 900) % 1500 - 100
        wy = 120 + (i * 61) % 260
        cv2.line(img, (int(wx), wy), (int(wx + 70), wy + 3), (225, 225, 230), 1)
    return img


def s10(c):   # 12.87-14.41 vance_office, Vance leans to monitor feed
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'vance_office', cam, off=c.lt * 15)
    lean = 30 * sm(0.0, 0.6, c.u)
    vx = 760 - lean
    shadow(img, cam, vx, GY + 2, 60, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY, pose_stand(c.t), 'happy', flip=True, t=c.t, teeth=.9)
    mx, my = 330, 330
    mn = X(cam, mx, my, 1.0)
    mn.rect(img, -170, -120, 170, 120, (40, 36, 44), 2.6)
    mn.rect(img, -156, -106, 156, 106, (60, 50, 40), 2.0)
    mn.rect(img, -20, 120, 20, 170, (70, 70, 80), 2.0)
    mn.rect(img, -70, 170, 70, 182, (70, 70, 80), 2.0)
    sw = math.sin(c.t * math.pi * 3.4)
    fx = -60 + 120 * ((c.t * 0.8) % 1.0)
    mn.circ(img, (fx, -40), 14, SKIN, 1.5)
    mn.line(img, (fx, -26), (fx, 30), 9, (0, 220, 255))
    mn.line(img, (fx, 30), (fx + 22 * sw, 76), 6, (200, 200, 210))
    mn.line(img, (fx, 30), (fx - 22 * sw, 76), 6, (200, 200, 210))
    return img


def s11(c):   # 14.41-15.68 tv_studio, sponsor boards light one by one
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'tv_studio', cam, off=c.lt * 20)
    cols = [(60, 60, 220), (220, 140, 40), (60, 190, 90), (60, 210, 240), (200, 70, 190)]
    for i in range(5):
        bx = 210 + i * 215
        by = 260
        on = c.u > 0.1 + i * 0.16
        bd = X(cam, bx, by, 1.0)
        bd.rect(img, -88, -70, 88, 70, (40, 40, 50), 2.6)
        bd.rect(img, -78, -60, 78, 60, cols[i] if on else (70, 70, 80), 2.0)
        if on:
            fl = 0.5 + 0.5 * math.sin(c.t * 12 + i)
            add_text('$', (bx - 22, by - 92), 90, (255, 255, 255), 2)
            bd.circ(img, (60, -48), 5 + 5 * fl, (255, 255, 255), 1.0)
    dk = X(cam, 640, GY, 1.0)
    dk.rect(img, -300, -120, 300, -80, (50, 70, 110), 2.6)
    dk.rect(img, -280, -80, 280, 0, (36, 52, 84), 2.6)
    return img


def s12(c):   # 15.68-17.83 city_street_night, neon, glances at legs
    cam = c.cam(z=(1.15, 1.28), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'city_street_night', cam, off=c.lt * 90)
    hx = lerp(500, 700, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    for i in range(3):
        ng = X(cam, 220 + i * 420, 120 + 10 * math.sin(c.t * 7 + i), 1.0)
        ng.rect(img, -70, -9, 70, 9, ((255, 60, 220), (255, 220, 60), (60, 255, 240))[i], 2.0)
    dk = 0.28 * sm(0.2, 0.9, c.u)
    ov = np.full_like(img, (30, 14, 20))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    g = 0.5 + 0.5 * math.sin(c.t * 11)
    gl = X(cam, hx, GY - 14, 1.0)
    gl.circ(img, (0, 0), 5 + 7 * g, (120, 240, 255), 1.5)
    return img

def s13(c):   # 17.83-19.90 lawn_ring_dusk, pair_walk, eyes to horizon
    cam = c.cam(z=(1.1, 1.22), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 70)
    x = lerp(430, 760, c.u)
    shadow(img, cam, x, GY + 2, 70, 8)
    pair_walk(img, cam, x, GY, c.t, lily=LILY_10, ratio=1.5)
    hz = X(cam, 1120, GY - 210, 1.0)
    pu = 0.5 + 0.5 * math.sin(c.t * 5)
    hz.circ(img, (0, 0), 30 + 6 * pu, (120, 220, 255), 2.0)
    hz.circ(img, (0, 0), 14, (200, 245, 255), 1.0)
    gp = X(cam, x + 36, GY - 118, 1.0)
    for i in range(3):
        gp.circ(img, (i * 14, 0), 3, (210, 210, 220), 1.0)
    return img


def s14(c):   # 19.90-21.95 highway, crowd phones flashes
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'highway', cam, off=c.lt * 120)
    for i in range(9):
        px = 80 + i * 135
        hb = 6 * abs(math.sin(c.t * 5 + i))
        cr = X(cam, px, GY - 30 - hb, 1.0)
        col = ((70, 90, 180), (60, 150, 90), (170, 100, 60), (110, 70, 160))[i % 4]
        cr.rect(img, -22, -110, 22, 0, col, 2.6)
        cr.circ(img, (0, -134), 22, SKIN, 2.6)
        cr.circ(img, (-7, -138), 3, INK, 1.0)
        cr.circ(img, (7, -138), 3, INK, 1.0)
        cr.line(img, (16, -96), (25, -156), 7, col)
        cr.rect(img, 14, -190, 36, -150, (30, 30, 36), 2.0)
        fl = (int(c.t * 9) + i * 3) % 11 == 0
        if fl:
            cr.circ(img, (25, -170), 22, (255, 255, 255), 1.0)
    hx = lerp(330, 760, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    if int(c.t * 9) % 5 == 0:
        wh = np.full_like(img, (255, 255, 255))
        img = cv2.addWeighted(img, 0.88, wh, 0.12, 0)
    return img


def s15(c):   # 21.95-23.92 porch, calendar TUESDAY
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'porch', cam, dark=.55, off=c.lt * 30)
    warm = np.full_like(img, (90, 170, 255))
    img = cv2.addWeighted(img, 0.88, warm, 0.12, 0)
    hx = lerp(300, 520, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 980, 250
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -150, -110, 150, 110, (60, 60, 200), 2.6)
    cb.rect(img, -136, -80, 136, 96, (245, 245, 240), 2.0)
    sx = int(640 + (bx - 640) * 1.05)
    sy = int(360 + (by - 470) * 1.05)
    add_text('TUESDAY', (sx - 120, sy + 22), 56, (40, 40, 60), 0)
    return img


def s16(c):   # 23.92-25.76 city_street_night, cameras end of street
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'city_street_night', cam, off=c.lt * 80)
    glow = 0.5 + 0.5 * math.sin(c.t * 6)
    for i, tx in enumerate((930, 1100)):
        tp = X(cam, tx, GY - 6, 0.8)
        tp.line(img, (0, -150), (-40, 0), 5, (50, 50, 58))
        tp.line(img, (0, -150), (40, 0), 5, (50, 50, 58))
        tp.line(img, (0, -150), (0, 0), 5, (50, 50, 58))
        tp.rect(img, -44, -230, 44, -150, (36, 36, 44), 2.6)
        tp.circ(img, (-52, -190), 18, (60, 60, 230), 2.0)
        tp.rect(img, -30, -300, 30, -260, (255, 245, 210), 2.0)
    wh = np.full_like(img, (230, 245, 255))
    a = 0.10 + 0.06 * glow
    img = cv2.addWeighted(img, 1 - a, wh, a, 0)
    hx = lerp(260, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s17(c):   # 25.76-27.66 lawn_ring_night, Lily hand up close
    cam = c.cam(z=(1.2, 1.32), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 40)
    lx = 540
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_10', lx, GY, hand_up(c.t), 'happy', flip=False, t=c.t)
    hx = lerp(880, 1100, c.u)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s18(c):   # 27.66-28.55 lawn_ring_night, palm out, not tonight
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 50)
    gl = 0.5 + 0.5 * math.sin(c.t * 9)
    cl = X(cam, 1150, GY - 190, 1.0)
    cl.circ(img, (0, 0), 22 + 6 * gl, (255, 245, 210), 2.0)
    hx = lerp(560, 700, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    lx = 270
    shadow(img, cam, lx, GY + 2, 46, 8)
    put(img, cam, 'LILY_10', lx, GY, hand_up(c.t), 'worry', flip=False, t=c.t)
    pw = 8 * math.sin(c.t * 14)
    ph = X(cam, hx - 110 + pw, GY - 150, 1.0)
    ph.circ(img, (0, 0), 20, SKIN, 2.6)
    for k in range(4):
        ph.line(img, (-14 + k * 9, -12), (-14 + k * 9, -34), 6, SKIN)
    chip(c, 'NOT TONIGHT', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s19(c):   # 28.55-30.38 lawn_ring_night, Lily hand trembling, hero away edge
    cam = c.cam(z=(1.2, 1.3), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 30)
    tr = 3 * math.sin(c.t * 38) * sm(0.1, 0.5, c.u)
    lx = 440 + tr
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_10', lx, GY, hand_up(c.t), 'worry', flip=False, t=c.t)
    hx = lerp(880, 960, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    for i in range(2):
        tm = X(cam, lx + 70 + i * 16, GY - 330 + i * 10, 1.0)
        tm.line(img, (0, 0), (0, 14), 2, (210, 210, 220))
    return img


def s20(c):   # 30.38-32.26 lawn_ring_night, hand to pocket, head down
    cam = c.cam(z=(1.15, 1.25), cx=(640, 650), cy=(GY - 180, GY - 170))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 30)
    lx = 440
    shadow(img, cam, lx, GY + 2, 50, 8)
    put(img, cam, 'LILY_10', lx, GY, hand_to_pocket(c.t), 'worry', flip=False, t=c.t)
    hx = lerp(860, 1040, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    dk = 0.18 * sm(0.3, 1.0, c.u)
    ov = np.full_like(img, (30, 14, 20))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    return img


def s21(c):   # 32.26-34.29 lawn_ring_dusk, empty ring, gap beside him
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'lawn_ring_dusk', cam, off=c.lt * 60)
    hx = lerp(420, 760, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    gx = hx + 130
    for i in range(7):
        a = i / 7 * 2 * math.pi
        gp = X(cam, gx + 36 * math.cos(a), GY - 120 + 70 * math.sin(a), 1.0)
        gp.circ(img, (0, 0), 3, (215, 215, 225), 1.0)
    return img


def s22(c):   # 34.29-35.41 lawn_ring_night, darker, lamp pool
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 60)
    pool = img.copy()
    lp = X(cam, 980, GY, 1.0)
    lp.rect(pool, -7, -260, 7, 0, (60, 60, 70), 2.0)
    lp.circ(pool, (0, -268), 22, (200, 240, 255), 2.0)
    lp.poly(pool, [(-26, 0), (26, 0), (180, 12), (-180, 12)], (140, 200, 230), 1.0)
    img = cv2.addWeighted(img, 0.6, pool, 0.4, 0)
    hx = lerp(380, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    gx = hx + 130
    for i in range(7):
        a = i / 7 * 2 * math.pi
        gp = X(cam, gx + 36 * math.cos(a), GY - 120 + 70 * math.sin(a), 1.0)
        gp.circ(img, (0, 0), 3, (190, 190, 205), 1.0)
    return img


def s23(c):   # 35.41-36.30 lawn_ring_night, wide small hero long shadow
    cam = c.cam(z=(0.88, 0.92), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 60)
    hx = lerp(360, 560, c.u)
    ly = img.copy()
    sh = X(cam, hx, GY + 4, 1.0)
    sh.poly(ly, [(-26, 0), (26, 0), (420, 14), (360, 22), (-10, 10)], (14, 10, 18), 1.0)
    img = cv2.addWeighted(img, 0.45, ly, 0.55, 0)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s24(c):   # 36.30-37.20 yard, step on Lily footprint
    cam = c.cam(z=(1.2, 1.3), cx=(640, 650), cy=(GY - 140, GY - 135))
    img = bg(c, 'yard', cam, off=0)
    for i, fx in enumerate((520, 600, 690)):
        fp = X(cam, fx, GY + 14, 1.0)
        fp.poly(img, [(-16, -5), (12, -7), (18, 0), (12, 7), (-16, 5)], (70, 90, 120), 1.5)
    hx = lerp(330, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    if c.u > 0.55:
        pr = 0.5 + 0.5 * math.sin(c.t * 14)
        rg = X(cam, 690, GY + 14, 1.0)
        rg.circ(img, (0, 0), 24 + 8 * pr, (120, 240, 255), 1.5)
    return img

def s25(c):   # 37.20-38.53 porch, warm light, empty steps, hero past
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'porch', cam, dark=.45, off=c.lt * 30)
    pool = img.copy()
    pl = X(cam, 560, GY + 6, 1.0)
    pl.poly(pool, [(-120, 0), (120, 0), (260, 14), (-260, 14)], (140, 210, 255), 1.0)
    a = 0.22 + 0.05 * math.sin(c.t * 5)
    img = cv2.addWeighted(img, 1 - a, pool, a, 0)
    warm = np.full_like(img, (90, 170, 255))
    img = cv2.addWeighted(img, 0.92, warm, 0.08, 0)
    hx = lerp(260, 900, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    return img


def s26(c):   # 38.53-40.30 porch, Lily shadow behind curtain
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    curtain_window(img, cam, 640, 250, w=160, h=190, shadow_a=1, peek=0, t=c.t)
    hx = lerp(430, 560, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    warm = np.full_like(img, (90, 170, 255))
    img = cv2.addWeighted(img, 0.93, warm, 0.07, 0)
    return img


def s27(c):   # 40.30-41.60 desert_day, blazing sun flashback
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'desert_day', cam, off=c.lt * 130)
    hx = lerp(330, 640, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    sn = X(cam, 1080, 110, 1.0)
    pu = 0.5 + 0.5 * math.sin(c.t * 6)
    sn.circ(img, (0, 0), 60 + 6 * pu, (160, 240, 255), 1.0)
    sn.circ(img, (0, 0), 38, (230, 250, 255), 1.0)
    for i in range(3):
        yy = GY - 14 - i * 28 + 4 * math.sin(c.t * 9 + i)
        hz = X(cam, 640, yy, 1.0)
        hz.line(img, (-620, 0), (620, 0), 2, (200, 225, 240))
    wh = np.full_like(img, (200, 235, 255))
    img = cv2.addWeighted(img, 0.88, wh, 0.12, 0)
    return img


def s28(c):   # 41.60-43.33 desert_day, heavy steps hot sand
    cam = c.cam(z=(1.3, 1.42), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'desert_day', cam, off=c.lt * 60)
    hx = lerp(430, 640, c.u)
    shadow(img, cam, hx, GY + 2, 58, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t, rate=1.3), face='worry')
    ph = abs(math.sin(c.t * math.pi * 1.3))
    if ph < 0.25:
        dust_ring(img, cam, hx + 30, GY + 4, ph * 3)
    for i in range(2):
        yy = GY - 10 - i * 26 + 4 * math.sin(c.t * 8 + i)
        hz = X(cam, 640, yy, 1.0)
        hz.line(img, (-620, 0), (620, 0), 2, (200, 225, 240))
    return img


def s29(c):   # 43.33-45.00 lawn_ring_night, wide empty ring tiny hero
    cam = c.cam(z=(0.82, 0.88), cx=(640, 650), cy=(476, 462))
    img = bg(c, 'lawn_ring_night', cam, off=c.lt * 50)
    hx = lerp(380, 800, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    dk = 0.18
    ov = np.full_like(img, (30, 14, 20))
    img = cv2.addWeighted(img, 1 - dk, ov, dk, 0)
    chip(c, 'THE LONGEST LAP', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s30(c):   # 45.00-45.66 lawn_ring_night, eyes to lit window
    cam = c.cam(z=(1.1, 1.2), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    hx = lerp(500, 580, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    wg = img.copy()
    gw = X(cam, 1000, GY - 330, 1.0)
    gw.circ(wg, (0, 0), 150, (120, 210, 255), 1.0)
    a = 0.07 + 0.05 * sm(0.0, 1.0, c.u)
    img = cv2.addWeighted(img, 1 - a, wg, a, 0)
    return img

def s31(c):   # 45.66-47.20 garden evening, rehearses sorry
    cam = c.cam(z=(1.15, 1.28), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'garden', cam, dark=.45, off=c.lt * 50)
    hx = lerp(430, 620, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    ch = X(cam, hx + 6, GY - 215 + 3 * math.sin(c.t * 6), 1.0)
    ch.circ(img, (0, 0), 14, SKIN, 2.6)
    for i in range(3):
        k = (c.t * 2.2 + i * 0.33) % 1.0
        sp = X(cam, hx + 70 + 40 * k, GY - 330 - 30 * k, 1.0)
        sp.circ(img, (0, 0), 4 + 6 * k, (225, 225, 235), 1.0)
    return img


def s32(c):   # 47.20-48.73 porch night, loop marker near window
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    pts = []
    for i in range(41):
        a = i / 40 * 2 * math.pi
        pts.append((640 + 330 * math.cos(a), GY + 16 + 22 * math.sin(a)))
    lp = X(cam, 0, 0, 1.0)
    lp.pl(img, pts, (190, 190, 205), 2)
    near = [p for p in pts if p[1] < GY + 16 and abs(p[0] - 640) < 150]
    if len(near) > 1:
        lp.pl(img, sorted(near), (60, 210, 240), 5)
    hx = lerp(330, 950, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    pu = 0.5 + 0.5 * math.sin(c.t * 9)
    wm = X(cam, 640, GY - 330, 1.0)
    wm.circ(img, (0, 0), 12 + 4 * pu, (120, 240, 255), 1.5)
    return img


def s33(c):   # 48.73-50.00 lawn_ring_night, 4s timer
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    hx = lerp(300, 980, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 640, 305
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -110, -60, 110, 60, (30, 26, 34), 2.6)
    cb.rect(img, -98, -48, 98, 48, (20, 40, 30), 2.0)
    n = max(1, 4 - int(c.u * 4))
    sx = int(640 + (bx - 640) * 1.0)
    sy = int(360 + (by - 466) * 1.0)
    add_text(str(n), (sx - 24, sy - 2), 90, (90, 255, 140), 0)
    chip(c, 'FOUR SECONDS', pos=(640, 70), size=56, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s34(c):   # 50.00-51.29 night_road, timer zero carried past
    cam = c.cam(z=(1.1, 1.2), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'night_road', cam, off=c.lt * 110)
    hx = lerp(420, 860, c.u)
    shadow(img, cam, hx, GY + 2, 54, 8)
    hero(c, img, cam, hx, p=walk_steady(c.t), face='worry')
    bx, by = 230, 170
    cb = X(cam, bx, by, 1.0)
    cb.rect(img, -90, -56, 90, 56, (30, 26, 34), 2.6)
    cb.rect(img, -78, -44, 78, 44, (20, 20, 50), 2.0)
    sx = int(640 + (bx - 650) * 1.1)
    sy = int(360 + (by - (GY - 185)) * 1.1)
    add_text('0', (sx - 22, sy + 26), 80, (60, 60, 255), 0)
    gl = img.copy()
    g = X(cam, 140, GY - 300, 1.0)
    g.circ(gl, (0, 0), 140, (120, 210, 255), 1.0)
    a = 0.1 * (1 - c.u)
    img = cv2.addWeighted(img, 1 - a, gl, a, 0)
    return img


def s35(c):   # 51.29-52.80 lawn_ring_night, spin starts
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 462))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.1)
    rate = 0.7 * (0.3 + 0.7 * sm(0.0, 0.7, c.u))
    spin_fig(img, cam, x, GY, c.t, rate=rate, **HERO_18W)
    return img


def s36(c):   # 52.80-54.30 lawn_ring_night, spinning under window
    cam = c.cam(z=(1.15, 1.25), cx=(640, 650), cy=(GY - 180, GY - 170))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    wg = img.copy()
    gw = X(cam, 640, GY - 400, 1.0)
    gw.circ(wg, (0, 0), 220, (120, 210, 255), 1.0)
    a = 0.1 + 0.03 * math.sin(c.t * 4)
    img = cv2.addWeighted(img, 1 - a, wg, a, 0)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.7, **HERO_18W)
    return img

def s37(c):   # 54.30-55.80 lawn_ring_night, spin faster close
    cam = c.cam(z=(1.2, 1.32), cx=(640, 650), cy=(GY - 190, GY - 180))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.4)
    rate = 0.7 + 0.5 * sm(0.0, 0.8, c.u)
    spin_fig(img, cam, x, GY, c.t, rate=rate, **HERO_18W)
    for i in range(4):
        a = c.t * 12 + i * math.pi / 2
        sp = X(cam, x + 150 * math.cos(a), GY - 60 + 14 * math.sin(a), 1.0)
        sp.line(img, (-18, 0), (18, 0), 3, (210, 210, 225))
    return img


def s38(c):   # 55.80-57.41 lawn_ring_night, moon arc clock 3 hours
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(476, 466))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    ang = lerp(math.pi * 0.88, math.pi * 0.12, c.u)
    mx = 640 + 520 * math.cos(ang)
    my = 330 - 230 * math.sin(ang)
    mn = X(cam, mx, my, 1.0)
    mn.circ(img, (0, 0), 38, (225, 240, 250), 2.0)
    mn.circ(img, (14, -8), 32, (60, 40, 30), 0)
    cx0, cy0 = 190, 210
    ck = X(cam, cx0, cy0, 1.0)
    ck.circ(img, (0, 0), 82, (245, 245, 240), 2.6)
    for h in range(12):
        a = h / 12 * 2 * math.pi
        ck.line(img, (66 * math.sin(a), -66 * math.cos(a)), (76 * math.sin(a), -76 * math.cos(a)), 3, (40, 40, 60))
    hh = (c.u * 3 / 12) * 2 * math.pi
    mm = (c.u * 3) * 2 * math.pi
    ck.line(img, (0, 0), (40 * math.sin(hh), -40 * math.cos(hh)), 7, (40, 40, 60))
    ck.line(img, (0, 0), (64 * math.sin(mm), -64 * math.cos(mm)), 4, (60, 60, 220))
    ck.circ(img, (0, 0), 6, (40, 40, 60), 1.0)
    x = 780
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.9, **HERO_18W)
    chip(c, 'THREE HOURS', pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s39(c):   # 57.41-58.40 porch night, curtain twitch
    cam = c.cam(z=(1.1, 1.2), cx=(640, 650), cy=(GY - 220, GY - 210))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    pk = 0.15 + 0.3 * sm(0.2, 0.7, c.u) + 0.05 * math.sin(c.t * 18)
    curtain_window(img, cam, 640, 250, w=160, h=190, shadow_a=1, peek=pk, t=c.t)
    sp = img.copy()
    ls = X(cam, 640, GY, 1.0)
    ls.poly(sp, [(-70, -40), (70, -40), (200, 14), (-200, 14)], (140, 220, 255), 1.0)
    a = 0.12 + 0.18 * sm(0.2, 0.8, c.u)
    img = cv2.addWeighted(img, 1 - a, sp, a, 0)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    spin_fig(img, cam, x, GY, c.t, rate=0.9, **HERO_18W)
    return img


def s40(c):   # 58.40-60.72 porch night, Lily hand over mouth
    cam = c.cam(z=(1.05, 1.15), cx=(640, 650), cy=(476, 462))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    curtain_window(img, cam, 640, 250, w=160, h=190, shadow_a=0, peek=1.0, t=c.t)
    sh = 3 * math.sin(c.t * 22)
    lw = X(cam, 640 + sh, 262, 1.0)
    lw.rect(img, -40, 10, 40, 80, (150, 80, 110), 2.6)
    lw.circ(img, (0, -30), 34, SKIN, 2.6)
    lw.circ(img, (-12, -36), 3, INK, 1.0)
    lw.circ(img, (12, -36), 3, INK, 1.0)
    lw.circ(img, (0, -8), 16, SKIN, 2.6)
    for k in range(3):
        lw.line(img, (-10 + k * 10, -14), (-10 + k * 10, -2), 4, SKIN)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.9, **HERO_18W)
    return img


def s41(c):   # 60.72-62.00 porch night, Lily laughing close
    cam = c.cam(z=(1.5, 1.6), cx=(640, 640), cy=(262, 262))
    img = bg(c, 'porch', cam, dark=.45, off=0)
    curtain_window(img, cam, 640, 250, w=160, h=190, shadow_a=0, peek=1.0, t=c.t)
    sh = 3 * math.sin(c.t * 20)
    lw = X(cam, 640 + sh, 262, 1.0)
    lw.rect(img, -40, 12, 40, 80, (150, 80, 110), 2.6)
    lw.circ(img, (0, -30), 36, SKIN, 2.6)
    lw.line(img, (-20, -44), (-8, -48), 3, INK)
    lw.line(img, (8, -48), (20, -44), 3, INK)
    lw.line(img, (-16, -36), (-8, -36), 3, INK)
    lw.line(img, (8, -36), (16, -36), 3, INK)
    lw.poly(img, [(-18, -16), (18, -16), (12, 0), (-12, 0)], (60, 60, 200), 2.0)
    chip(c, "YOU'RE SO DUMB", pos=(640, 96), size=64, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img


def s42(c):   # 62.00-63.00 lawn_ring_night, wide end
    cam = c.cam(z=(0.95, 1.0), cx=(640, 650), cy=(476, 462))
    img = bg(c, 'lawn_ring_night', cam, off=0)
    curtain_window(img, cam, 640, 240, w=160, h=190, shadow_a=0, peek=1.0, t=c.t)
    sh = 3 * math.sin(c.t * 20)
    lw = X(cam, 640 + sh, 252, 1.0)
    lw.rect(img, -40, 10, 40, 80, (150, 80, 110), 2.6)
    lw.circ(img, (0, -30), 34, SKIN, 2.6)
    lw.poly(img, [(-16, -14), (16, -14), (10, -2), (-10, -2)], (60, 60, 200), 2.0)
    x = 640
    shadow(img, cam, x, GY + 2, 60, 8)
    dust_ring(img, cam, x, GY + 4, c.lt * 1.2)
    spin_fig(img, cam, x, GY, c.t, rate=0.7, **HERO_18W)
    wg = img.copy()
    gw = X(cam, 640, 250, 1.0)
    gw.circ(wg, (0, 0), 240, (120, 210, 255), 1.0)
    img = cv2.addWeighted(img, 0.92, wg, 0.08, 0)
    return img

def placeholder(i, env):
    def fn(c):
        cam = Cam(1.0, W / 2, H / 2)
        e = env if env in ENVS else 'lawn_ring_day'
        img = bg(c, e, cam)
        add_text('p05 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return fn

CUTS = [(0, 1.8, 'lawn_ring_night'), (1.8, 3.62, 'lawn_ring_day'), (3.62, 5.0, 'yard'), (5.0, 6.09, 'garden'), (6.09, 7.4, 'tv_studio'), (7.4, 8.8, 'night_road'), (8.8, 10.2, 'snow_road'), (10.2, 11.6, 'desert_day'), (11.6, 12.87, 'mountain_pass'), (12.87, 14.41, 'vance_office'), (14.41, 15.68, 'tv_studio'), (15.68, 17.83, 'city_street_night'), (17.83, 19.9, 'lawn_ring_dusk'), (19.9, 21.95, 'highway'), (21.95, 23.92, 'porch'), (23.92, 25.76, 'city_street_night'), (25.76, 27.66, 'lawn_ring_night'), (27.66, 28.55, 'lawn_ring_night'), (28.55, 30.38, 'lawn_ring_night'), (30.38, 32.26, 'lawn_ring_night'), (32.26, 34.29, 'lawn_ring_dusk'), (34.29, 35.41, 'lawn_ring_night'), (35.41, 36.3, 'lawn_ring_night'), (36.3, 37.2, 'yard'), (37.2, 38.53, 'porch'), (38.53, 40.3, 'porch'), (40.3, 41.6, 'desert_day'), (41.6, 43.33, 'desert_day'), (43.33, 45.0, 'lawn_ring_night'), (45.0, 45.66, 'lawn_ring_night'), (45.66, 47.2, 'garden'), (47.2, 48.73, 'porch'), (48.73, 50.0, 'lawn_ring_night'), (50.0, 51.29, 'night_road'), (51.29, 52.8, 'lawn_ring_night'), (52.8, 54.3, 'lawn_ring_night'), (54.3, 55.8, 'lawn_ring_night'), (55.8, 57.41, 'lawn_ring_night'), (57.41, 58.4, 'porch'), (58.4, 60.72, 'porch'), (60.72, 62.0, 'porch'), (62.0, TOTAL, 'lawn_ring_night')]
assert len(CUTS) == 42
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34, 35: s35, 36: s36, 37: s37, 38: s38, 39: s39, 40: s40, 41: s41, 42: s42}

OPTS = {
1: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.6,'step',-18),(0.9,'crickets',-20),(1.4,'step',-18)]),
    2: dict(trans='cut', amb='birds', sfx=[(0.05,'swell',-16),(0.7,'step',-16),(1.2,'step',-16)]),
    3: dict(trans='cut', amb='wind', sfx=[(0.1,'step',-16),(0.5,'step',-16),(0.8,'tick',-17)]),
    4: dict(trans='cut', amb='birds', sfx=[(0.1,'whoosh_hi',-15),(0.6,'step',-16),(0.95,'step',-16)]),
    5: dict(trans='cut', amb='hum', sfx=[(0.1,'heartbeat',-14),(0.6,'ping',-16),(1.0,'heartbeat',-15)]),
    6: dict(trans='cut', amb='wind', sfx=[(0.1,'step',-16),(0.6,'step',-16),(0.9,'riser',-18)]),
7: dict(trans='cut', amb='wind', sfx=[(0.1,'tick',-17),(0.5,'wind',-19),(1.0,'tick',-17)]),
    8: dict(trans='cut', amb='wind', sfx=[(0.1,'tick',-17),(0.6,'riser',-18),(1.2,'tick',-16)]),
    9: dict(trans='cut', amb='wind', sfx=[(0.1,'wind',-18),(0.5,'hum',-19),(1.0,'wind',-19)]),
    10: dict(trans='cut', amb='room', sfx=[(0.1,'tick',-17),(0.7,'tick',-17),(1.2,'sting',-14)]),
    11: dict(trans='cut', amb='hum', sfx=[(0.1,'ping',-16),(0.5,'ping',-16),(0.9,'tick',-17)]),
    12: dict(trans='dissolve', amb='traffic', sfx=[(0.1,'drone',-18),(0.7,'step',-16),(1.5,'step',-16)]),
13: dict(trans='cut', amb='birds', sfx=[(0.1,'hum',-19),(0.8,'step',-16),(1.6,'step',-16)]),
    14: dict(trans='cut', amb='traffic', sfx=[(0.1,'traffic',-16),(0.8,'whoosh',-15),(1.5,'whoosh',-15)]),
    15: dict(trans='dissolve', amb='birds', sfx=[(0.1,'birds',-20),(0.9,'ping',-16),(1.6,'birds',-20)]),
    16: dict(trans='cut', amb='traffic', sfx=[(0.1,'drone',-18),(0.8,'tick',-17),(1.5,'tick',-16)]),
    17: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.9,'ping',-16),(1.6,'step',-17)]),
    18: dict(trans='cut', amb='crickets', sfx=[(0.1,'step',-16),(0.3,'thud',-13),(0.7,'drone',-19)]),
19: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.7,'heartbeat',-15),(1.4,'heartbeat',-15)]),
    20: dict(trans='cut', amb='crickets', sfx=[(0.1,'step',-16),(0.8,'sting',-14),(1.5,'step',-17)]),
    21: dict(trans='cut', amb='crickets', sfx=[(0.1,'crickets',-20),(0.8,'hum',-19),(1.5,'step',-17)]),
    22: dict(trans='cut', amb='crickets', sfx=[(0.1,'step',-16),(0.5,'tick',-17),(0.9,'step',-17)]),
    23: dict(trans='cut', amb='wind', sfx=[(0.05,'step',-16),(0.4,'drone',-18),(0.7,'step',-17)]),
    24: dict(trans='cut', amb='wind', sfx=[(0.05,'step',-16),(0.5,'thud',-14),(0.8,'step',-17)]),
25: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.6,'crickets',-20),(1.0,'step',-17)]),
    26: dict(trans='cut', amb='crickets', sfx=[(0.1,'ping',-16),(0.8,'hum',-19),(1.4,'step',-17)]),
    27: dict(trans='dissolve', amb='wind', sfx=[(0.1,'wind',-18),(0.5,'step',-16),(1.0,'step',-16)]),
    28: dict(trans='cut', amb='wind', sfx=[(0.1,'heavy_step',-14),(0.8,'thud',-14),(1.4,'heavy_step',-14)]),
    29: dict(trans='cut', amb='crickets', sfx=[(0.1,'drone',-18),(0.7,'swell',-16),(1.4,'step',-17)]),
    30: dict(trans='cut', amb='crickets', sfx=[(0.05,'tick',-17),(0.25,'hum',-19),(0.5,'step',-17)]),
31: dict(trans='cut', amb='crickets', sfx=[(0.1,'step',-16),(0.7,'hum',-19),(1.2,'step',-17)]),
    32: dict(trans='cut', amb='crickets', sfx=[(0.1,'tick',-17),(0.7,'ping',-16),(1.2,'tick',-17)]),
    33: dict(trans='cut', amb='crickets', sfx=[(0.1,'tick',-17),(0.6,'tick',-17),(1.0,'riser',-18)]),
    34: dict(trans='whip', amb='wind', sfx=[(0.1,'whoosh',-15),(0.6,'step',-16),(1.0,'step',-17)]),
    35: dict(trans='cut', amb='crickets', sfx=[(0.1,'whoosh_hi',-15),(0.6,'step',-16),(1.1,'step',-17)]),
    36: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.7,'crickets',-20),(1.3,'hum',-19)]),
37: dict(trans='cut', amb='crickets', sfx=[(0.1,'whoosh',-15),(0.6,'crickets',-20),(1.1,'whoosh',-16)]),
    38: dict(trans='cut', amb='crickets', sfx=[(0.1,'tick',-17),(0.8,'drone',-18),(1.4,'tick',-16)]),
    39: dict(trans='cut', amb='crickets', sfx=[(0.1,'ping',-16),(0.45,'hum',-19),(0.8,'hum',-19)]),
    40: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(1.0,'birds',-21),(1.9,'hum',-19)]),
    41: dict(trans='cut', amb='crickets', sfx=[(0.1,'ping',-16),(0.6,'hum',-19),(1.1,'ping',-17)]),
    42: dict(trans='cut', amb='crickets', sfx=[(0.1,'hum',-19),(0.5,'crickets',-20),(0.85,'hum',-20)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'washing','machine','bone','alive','sponsors','crowd','cameras','tonight','pocket','alone','shadow','curtain','longest','sorry','spin','dumb'})
