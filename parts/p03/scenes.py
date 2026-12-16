"""p03: "Normal people rest for six weeks" -> Lily's nightly lap -> month two, the viral video -> Mr. Vance -> the signing. 41 shots cut on words.json.
Hero 18 (HERO_18W, anklet on, legs never stop) / Lily 6 (LILY_6). Shots 1-6 coded; 7-41 are labelled placeholders (steps 5-10)."""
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

# ---------------------------------------------------------------- 1-6: six weeks, six seconds, the scream, the anklet
def s01(c):   # 0.0-1.7 continues p02: night road, HERO_18W limps on, crack lines fade, a thought bubble of a bed pops
    cam = c.cam(z=(1.0, 1.12), cx=(640, 650), cy=(470, 462))
    img = bg(c, 'night_road', cam, dark=.8, off=c.lt * 110)
    info = hero(c, img, cam, 640, p=limp(c.t), face='strain')
    crack_lines(img, cam, info, grow=1.0, a=1 - sm(.1, 1.2, c.lt))
    POP = 1.35
    hc = info['hc']
    if c.lt < POP:
        k = sm(.25, .85, c.lt); bob = 5 * math.sin(c.lt * 4)
        bx, by = hc[0] + 105, hc[1] - 118 + bob
        for j, (dx, dy, r) in enumerate(((52, -22, 6), (78, -52, 10))):
            if k > j * .25:
                q = cam.p(hc[0] + dx - 10, hc[1] + dy - 20 + bob)
                cv2.circle(img, (int(q[0]), int(q[1])), int(r * cam.z), INK, -1, cv2.LINE_AA)
                cv2.circle(img, (int(q[0]), int(q[1])), max(1, int((r - 2.5) * cam.z)), (250, 250, 255), -1, cv2.LINE_AA)
        o = X(cam, bx, by, .25 + .75 * eo(k))
        o.poly(img, ell(0, 0, 92, 66), (250, 250, 255), 3)
        o.rect(img, -54, 8, 54, 24, (150, 110, 70), 2.4)
        o.rect(img, -54, -4, 40, 8, (230, 235, 245), 2.4)
        o.rect(img, -54, -16, -30, -2, (250, 250, 250), 2.4)
        o.circ(img, (-42, -26), 10, SKIN, 2.4)
    else:
        d = c.lt - POP
        if d < .3:
            bx, by = hc[0] + 105, hc[1] - 118
            q = cam.p(bx, by); r = int((70 + 120 * d) * cam.z)
            cv2.circle(img, (int(q[0]), int(q[1])), r, (255, 255, 255), max(1, int(4 * (1 - d / .3) * cam.z)), cv2.LINE_AA)
            for a in range(0, 360, 40):
                dx, dy = math.cos(math.radians(a)), math.sin(math.radians(a))
                cv2.circle(img, (int(q[0] + dx * r * 1.25), int(q[1] + dy * r * 1.25)), max(2, int(5 * (1 - d / .3) * cam.z)), (255, 255, 255), -1, cv2.LINE_AA)
    chip(c, '6 WEEKS', pos=(640, 100), size=96, anim='pop', t0=.9)
    return img

def s02(c):   # 1.7-3.4 morning, close low tilt: limping legs tight in frame, he glances for a stopwatch that is not there
    cam = c.cam(z=(1.9, 2.1), cx=(640, 650), cy=(GY - 60, GY - 120))
    img = bg(c, 'street_am', cam, off=c.lt * 40)
    p = limp(c.t)
    p['tilt'] = .02 + .16 * sm(.3, .8, c.lt) - .16 * sm(1.1, 1.5, c.lt)
    hero(c, img, cam, 640, p=p, face='strain')
    return img

def stopwatch(img, cx, cy, r, ticks, rim=1.0, hot=False):
    """screen-space stopwatch: rim draws itself (0..1), 6 tick marks, needle on tick `ticks` (0..6)."""
    ink = (24, 20, 30)
    cv2.rectangle(img, (cx - 12, cy - r - 30), (cx + 12, cy - r - 8), ink, -1, cv2.LINE_AA)
    cv2.rectangle(img, (cx - 8, cy - r - 26), (cx + 8, cy - r - 10), (200, 200, 210), -1, cv2.LINE_AA)
    cv2.ellipse(img, (cx, cy), (r, r), -90, 0, int(360 * rim), ink, 16, cv2.LINE_AA)
    cv2.ellipse(img, (cx, cy), (r, r), -90, 0, int(360 * rim), (225, 225, 235), 9, cv2.LINE_AA)
    if rim >= .98:
        face = img.copy(); cv2.circle(face, (cx, cy), r - 8, (250, 250, 255), -1, cv2.LINE_AA)
        blend(img, face, .9)
        for k in range(6):
            a = math.radians(-90 + 60 * k)
            cv2.line(img, (int(cx + math.cos(a) * (r - 30)), int(cy + math.sin(a) * (r - 30))),
                     (int(cx + math.cos(a) * (r - 14)), int(cy + math.sin(a) * (r - 14))), ink, 5, cv2.LINE_AA)
        a = math.radians(-90 + 60 * ticks)
        col = (40, 40, 215)
        cv2.line(img, (cx, cy), (int(cx + math.cos(a) * (r - 22)), int(cy + math.sin(a) * (r - 22))), ink, 9, cv2.LINE_AA)
        cv2.line(img, (cx, cy), (int(cx + math.cos(a) * (r - 22)), int(cy + math.sin(a) * (r - 22))), col, 5, cv2.LINE_AA)
        cv2.circle(img, (cx, cy), 10, ink, -1, cv2.LINE_AA)

TK3 = [.16 + .245 * k for k in range(6)]

def s03(c):   # 3.4-5.0 medium, locked: he limps past the shop fronts, a stopwatch draws itself in the sky and ticks 1..6
    cam = Cam(1.0, W / 2, H / 2)
    img = bg(c, 'city_street_day', cam, off=c.lt * 90)
    hero(c, img, cam, 560 + 40 * c.u, p=limp(c.t), face='strain')
    n = sum(1 for tk in TK3 if c.lt >= tk)
    stopwatch(img, 900, 215, 112, n, rim=sm(0, .45, c.lt))
    chip(c, '6 SECONDS', pos=(420, 100), size=92, anim='pop', t0=.2)
    return img

def s04(c):   # 5.0-6.14 desert, wide + low: tiny hero stops mid-stride (legs still march), mouth wide, a ring of sound rolls out, birds scatter
    cam = c.cam(z=(1.0, 1.08), cx=(640, 640), cy=(480, 472))
    img = bg(c, 'desert_day', cam, off=0)
    info = hero(c, img, cam, 500, p=walk_steady(c.t, amp=.36), face='scared', s=.7)
    hc = info['hc']; t0 = .25
    if c.lt > t0:
        for j in range(3):
            d = c.lt - t0 - j * .17
            if d <= 0: continue
            k = clamp(d / .8)
            rx = (30 + 640 * eo(k)) * cam.z; ry = rx * .55
            q = cam.p(hc[0] + 22, hc[1] + 6)
            ov = img.copy()
            cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(rx), int(ry)), 0, -62, 62, (255, 255, 255), max(2, int(11 * (1 - k) * cam.z)), cv2.LINE_AA)
            blend(img, ov, .9 * (1 - k))
    for j in range(7):
        d = c.lt - .3 - j * .035
        if d <= 0: continue
        bx = 900 + 40 * j + 330 * d * (1 + .15 * j) * .6; by = GY - 80 - 15 * j - 360 * d * (.5 + .08 * j)
        birds_v(img, cam, bx, by, .9, flap=c.lt * 22 + j)
    return img

HIT5 = .73

def s05(c):   # 6.14-8.05 extreme low close: his boot comes down on the scream wave and crushes it flat; dust ring, wave shatters
    d = c.lt - HIT5
    sh = 16 * max(0, 1 - max(0, d) / .35) if d >= 0 else 0
    cam = c.cam(z=(3.0, 3.2), cx=(650, 650), cy=(GY - 55, GY - 55), shake=sh)
    img = bg(c, 'highway', cam, off=c.lt * 120)
    wx = 700.0
    if d < 0:
        k = 1 - .12 * sm(0, HIT5, c.lt) + .03 * math.sin(c.lt * 30)
        q = cam.p(wx, GY - 20)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(110 * cam.z), int(90 * k * cam.z)), 0, 195, 345, (255, 255, 255), max(3, int(14 * cam.z)), cv2.LINE_AA)
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(80 * cam.z), int(60 * k * cam.z)), 0, 200, 340, (255, 235, 200), max(2, int(8 * cam.z)), cv2.LINE_AA)
        blend(img, ov, .92)
    else:
        k = clamp(d / .5)
        q = cam.p(wx, GY + 4)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int((110 + 90 * k) * cam.z), max(2, int((8 * (1 - k)) * cam.z))), 0, 0, 360, (255, 255, 255), max(2, int(10 * (1 - k) * cam.z)), cv2.LINE_AA)
        for a in range(0, 360, 30):
            ang = math.radians(a); dist = (40 + 260 * eo(k)) * (1 if a % 60 else .7)
            x1 = wx + math.cos(ang) * dist; y1 = GY - 4 - abs(math.sin(ang)) * dist * .7
            p0 = cam.p(x1, y1); p1 = cam.p(x1 + math.cos(ang) * 22, y1 - abs(math.sin(ang)) * 16)
            cv2.line(ov, (int(p0[0]), int(p0[1])), (int(p1[0]), int(p1[1])), (255, 255, 255), max(2, int(5 * cam.z)), cv2.LINE_AA)
        blend(img, ov, .95 * (1 - k))
        dust_ring(img, cam, wx, GY + 6, d)
        c.fx['flash'] = .4 * max(0, 1 - d / .1)
        c.fx['red'] = .1 * max(0, 1 - d / .3)
    ph = (c.lt / (HIT5 + .0)) if d < 0 else 1.0
    fx = 700 - 60 * (1 - eo(clamp(ph))) if d < 0 else 700
    fy = lerp(GY - 230, GY - 6, eo(clamp(ph))) if d < 0 else GY - 6 + 6 * max(0, 1 - d / .12)
    o = X(cam, fx, fy, 1.0)
    o.rect(img, -34, -170, 34, -64, SKIN, 2.4)
    o.rect(img, -34, -184, 34, -140, (34, 30, 40), 2.4)
    o.rect(img, -33, -66, 33, -22, (245, 245, 248), 2.4)
    o.poly(img, ell(26, -12, 88, 30), (168, 150, 196), 3)
    o.poly(img, ell(30, 8, 94, 11), (250, 250, 252), 2.4)
    anklet(img, cam, (fx, fy - 70), 38, c.t)
    return img

def s06(c):   # 8.05-10.18 night hill, low slow push on the ankle: red glow pulses, he tries to lean back but his legs yank him on
    cam = c.cam(z=(2.4, 3.0), cx=(640, 645), cy=(GY - 120, GY - 85))
    img = bg(c, 'night_hill', cam, dark=.7, off=c.lt * 40)
    PUL = [.25, .85, 1.45, 1.95]
    last = max([b for b in PUL if c.lt >= b] or [0])
    n = sum(1 for b in PUL if c.lt >= b)
    pulse = math.exp(-(c.lt - last) * 4) if n else 0
    lean = .10 - .42 * pulse
    p = walk_steady(c.t, lean=lean)
    info = hero(c, img, cam, 640, p=p, face='strain')
    an = info['ankles'][1]
    q = cam.p(an[0], an[1] - 14)
    anklet(img, cam, (an[0], an[1] - 12), 15, c.t)
    spot(img, int(q[0]), int(q[1]), 150 * cam.z / 2.2, 110 * cam.z / 2.2, (.18 + .16 * n) * (.45 + .55 * pulse), col=(70, 70, 255))
    c.fx['red'] = .03 * n * pulse
    return img

# ---------------------------------------------------------------- 7-12: the pain, then Lily's hand
def warm(img, a=.16, col=(40, 120, 235)):
    """dusk gold wash over the whole frame."""
    ov = np.zeros_like(img); ov[:] = col
    img[:] = cv2.addWeighted(ov, a, img, 1 - a, 0)

def s07(c):
    cam = c.cam(z=(1.55, 1.65), cx=(620, 640), cy=(455, 450))
    img = bg(c, 'city_street_night', cam, dark=.85, off=c.lt * 150)
    x = 600
    p = limp(c.t)
    arm_to(p, 1, x, GY, 1.0, (x + 14, GY - 112))
    hero(c, img, cam, x, p=p, face='strain')
    return img

def s08(c):
    HIT = .3
    cam = c.cam(z=(2.3, 2.5), cx=(640, 650), cy=(GY - 110, GY - 110), shake=7 * (c.lt > HIT) * max(0, 1 - (c.lt - HIT) / 1.0))
    img = bg(c, 'night_bridge', cam, dark=.8, off=c.lt * 60)
    info = hero(c, img, cam, 640, p=limp(c.t), face='strain' if c.lt < HIT else 'scared')
    if c.lt >= HIT:
        d = c.lt - HIT; a = info['ankles'][1]
        r = int((46 + 120 * sm(0, .25, d)) * cam.z); q = cam.p(a[0], a[1] - 14)
        ov = img.copy(); cv2.circle(ov, (int(q[0]), int(q[1])), r, (255, 255, 255), -1, cv2.LINE_AA)
        blend(img, ov, (1 - sm(0, .5, d)) * .85)
        crack_lines(img, cam, info, grow=sm(.05, .8, d))
        hc = info['hc']
        for j in range(6):
            ph = (d * 1.6 + j / 6) % 1; dr = 1 if j % 2 else -1
            sx = hc[0] + dr * (20 + 70 * ph); sy = hc[1] - 14 - 40 * ph + 130 * ph * ph
            q = cam.p(sx, sy)
            cv2.circle(img, (int(q[0]), int(q[1])), max(2, int(5 * cam.z * (1 - .4 * ph))), (250, 220, 150), -1, cv2.LINE_AA)
        c.fx['flash'] = .45 * max(0, 1 - d / .12)
        c.fx['red'] = .08 * max(0, 1 - d / .6)
    return img

def hedge(img, cam, x, gy, w=260, h=120):
    o = X(cam, x, gy, 1.0)
    for k in range(5):
        o.circ(img, (-w / 2 + k * w / 4, -h * .45 - 10 * (k % 2)), h * .5, (60, 130, 70), 2.6)

def s09(c):
    cam = c.cam(z=(1.0, 1.08), cx=(560, 760), cy=(470, 466))
    img = bg(c, 'yard', cam, off=c.lt * 14)
    warm(img, .2)
    hedge(img, cam, 1010, GY - 6)
    k = sm(.45, 1.0, c.lt)
    if k > 0:
        lx = lerp(960, 840, k) - 80 * max(0, c.lt - 1.0)
        lily(c, img, cam, lx, p=lily_run(c.t), face='happy', flip=True, s=.4)
    hero(c, img, cam, 200 + 520 * c.u, face='worry')
    return img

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

def s10(c):
    cam = Cam(1.0, W / 2, H / 2)
    img = bg(c, 'porch', cam, dark=.9, off=c.lt * 10)
    cv2.GaussianBlur(img, (0, 0), 16, dst=img)
    warm(img, .2)
    sw = 18 * math.sin(c.lt * 3.2) * (1 - sm(.9, 1.5, c.lt))
    hx, hy = 520 + sw, 330 + 6 * math.sin(c.lt * 6.4)
    big_hand(img, cam, hx, hy, 2.2, curl=sm(1.4, 1.9, c.lt))
    k = sm(.5, 1.4, c.lt)
    tx = lerp(1020, hx + 30, eo(k)); ty = lerp(560, hy + 60, eo(k))
    big_hand(img, cam, tx, ty, 1.0, curl=sm(1.3, 1.8, c.lt), col=SKIN)
    o = X(cam, tx, ty, 1.0)
    o.circ(img, (-14, 12), 15, (70, 40, 160), 0); o.circ(img, (18, -6), 10, (70, 40, 160), 0)
    return img

def s11(c):
    cam = c.cam(z=(3.0, 3.4), cx=(640, 640), cy=(GY - 68, GY - 72))
    img = bg(c, 'porch_side', cam)
    warm(img, .22)
    p = pose_stand(c.t); p['tilt'] = .05 * math.sin(c.lt * 8)
    lily(c, img, cam, 640, p=p, face='happy', flip=False)
    spot(img, 640, 340, 360, 260, .22, col=(90, 200, 255))
    chip(c, 'LILY', pos=(640, 96), size=110, col=(255, 218, 50), anim='pop', t0=.1)
    return img

def s12(c):
    cam = c.cam(z=(1.15, 1.25), cx=(520, 700), cy=(480, 476))
    img = bg(c, 'lawn_ring_dusk', cam)
    x = 360 + 330 * c.u
    pair_walk(img, cam, x, GY, c.t, hero=HERO_18W, lily=LILY_6, ratio=2.0, hface='strain', lface='happy')
    return img

# ---------------------------------------------------------------- 13-18: the nightly lap
def footprints(img, cam, pts, col=(40, 52, 80), r=13):
    for i, (x, y) in enumerate(pts):
        q = cam.p(x, y + (5 if i % 2 else -5))
        cv2.ellipse(img, (int(q[0]), int(q[1])), (max(3, int(r * cam.z)), max(2, int(r * .5 * cam.z))), 0, 0, 360, col, -1, cv2.LINE_AA)

_GR = np.random.default_rng(7)
_GRASS = [(_GR.uniform(0, 1280), _GR.uniform(0, 720), _GR.uniform(2, 5)) for _ in range(500)]

def s13(c):
    lay = np.zeros((720, 1280, 3), np.uint8); lay[:] = (62, 118, 74)
    for gx, gy_, gr in _GRASS:
        cv2.circle(lay, (int(gx), int(gy_)), int(gr), (74, 134, 86), -1, cv2.LINE_AA)
    cx, cy, R = 640, 360, 250
    cv2.circle(lay, (cx, cy), R + 38, INK, 6, cv2.LINE_AA)
    cv2.circle(lay, (cx, cy), R, (92, 140, 176), 76, cv2.LINE_AA)
    cv2.circle(lay, (cx, cy), 92, INK, -1, cv2.LINE_AA); cv2.circle(lay, (cx, cy), 86, (54, 104, 58), -1, cv2.LINE_AA)
    for a in range(0, 360, 60):
        cv2.circle(lay, (int(cx + 40 * math.cos(math.radians(a))), int(cy + 40 * math.sin(math.radians(a)))), 30, (64, 120, 68), -1, cv2.LINE_AA)
    ang = -1.2 + 6.1 * eo(c.u)
    for k in range(1, int(60 * c.u) + 1):
        a = ang - k * .1
        if a < -1.2: break
        for rr, col in ((R + 8, (44, 62, 100)), (R - 14, (50, 70, 112))):
            cv2.circle(lay, (int(cx + rr * math.cos(a)), int(cy + rr * math.sin(a))), 4, col, -1, cv2.LINE_AA)
    for a, rr, body, hd, r1, r2 in ((ang, R + 8, (40, 214, 250), (60, 40, 30), 17, 10), (ang + .13, R - 14, (170, 150, 240), (60, 80, 120), 11, 7)):
        px, py = int(cx + rr * math.cos(a)), int(cy + rr * math.sin(a))
        cv2.ellipse(lay, (px + 4, py + 6), (r1 + 4, r1 - 4), 0, 0, 360, (30, 40, 36), -1, cv2.LINE_AA)
        cv2.circle(lay, (px, py), r1 + 2, INK, -1, cv2.LINE_AA); cv2.circle(lay, (px, py), r1, body, -1, cv2.LINE_AA)
        cv2.circle(lay, (px, py), r2 + 2, INK, -1, cv2.LINE_AA); cv2.circle(lay, (px, py), r2, hd, -1, cv2.LINE_AA)
    M = cv2.getRotationMatrix2D((640, 360), -14 * c.u, 1.0 + .06 * c.u)
    img = cv2.warpAffine(lay, M, (1280, 720), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REFLECT)
    warm(img, .16)
    vg = np.zeros_like(img); cv2.circle(vg, (640, 360), 620, (255, 255, 255), -1); vg = cv2.GaussianBlur(vg, (0, 0), 120)
    img[:] = (img.astype(np.float32) * (.55 + .45 * vg / 255.0)).astype(np.uint8)
    return img

def s14(c):
    cam = c.cam(z=(1.2, 1.28), cx=(560, 680), cy=(470, 466))
    img = bg(c, 'garden', cam, off=c.lt * 20)
    warm(img, .2)
    x = 330 + 300 * c.u
    frog(img, cam, x - 150 + 40 * c.u, GY + 18, 1.0, hop=(c.lt * 1.3) % 1, t=c.t)
    pair_walk(img, cam, x, GY, c.t, hero=HERO_18W, lily=LILY_6, ratio=2.0, hface='worry', lface='happy')
    return img

def s15(c):
    cam = Cam(1.0, W / 2, H / 2)
    img = bg(c, 'lawn_ring_dusk', cam, dark=.9)
    cv2.GaussianBlur(img, (0, 0), 16, dst=img); warm(img, .2)
    hx, hy = 520 + 6 * math.sin(c.lt * 5), 330
    big_hand(img, cam, hx, hy, 2.2, curl=.8)
    k = sm(.15, .8, c.lt)
    tx = lerp(hx + 30, 1020, eo(k)); ty = lerp(hy + 60, 600, eo(k) ** 1.6)
    big_hand(img, cam, tx, ty, 1.0, curl=lerp(.8, 0, sm(.1, .5, c.lt)), col=SKIN)
    o = X(cam, tx, ty, 1.0)
    o.circ(img, (-14, 12), 15, (70, 40, 160), 0); o.circ(img, (18, -6), 10, (70, 40, 160), 0)
    return img

def lamp_out(img, a):
    ov = np.zeros_like(img); ov[:] = (60, 30, 20)
    img[:] = cv2.addWeighted(ov, a * .78, img, 1 - a * .78, 0)

def s16(c):
    cam = c.cam(z=(1.5, 1.0), cx=(640, 640), cy=(380, 360))
    img = bg(c, 'bed_window', cam)
    gl = (390, 45, 895, 375)
    fg = img.copy()
    hx = lerp(1060, 300, sm(.35, 1.2, c.lt))
    put(fg, cam, spec(HERO_18W, s=.95), hx, 372, walk_steady(c.t), 'strain', t=c.t, flip=True)
    m = (cv2.absdiff(fg, img).sum(axis=2) > 0)
    q0 = cam.p(gl[0], gl[1]); q1 = cam.p(gl[2], gl[3])
    box = np.zeros(m.shape, bool); box[max(0, int(q0[1])):int(q1[1]), max(0, int(q0[0])):int(q1[0])] = True
    m &= box; img[m] = (22, 20, 32)
    o = X(cam, 760, 650, 1.0)
    o.rect(img, -190, -70, 190, -34, (80, 100, 160), 2.6)
    o.rect(img, -200, -120, -176, -4, (70, 90, 150), 2.6); o.rect(img, 176, -96, 200, -4, (70, 90, 150), 2.6)
    o.rect(img, -170, -90, 170, -70, (240, 240, 245), 2.6)
    k = sm(.05, .65, c.lt)
    if k < 1:
        lx = lerp(480, 740, eo(k))
        lily(c, img, cam, lx, p=lily_run(c.t), face='happy', flip=False, sh=False)
    else:
        o.circ(img, (-120, -106), 22, SKIN, 2.4); o.circ(img, (-136, -112), 12, (120, 80, 60), 2.0)
        up = sm(.65, .95, c.lt)
        o.poly(img, [(-110, -74 - 24 * up), (170, -74 - 24 * up), (170, -64), (-110, -64)], (110, 140, 230), 2.6)
    lamp_out(img, sm(.9, 1.15, c.lt))
    return img

def s17(c):
    cam = c.cam(z=(1.1, 1.22), cx=(560, 700), cy=(478, 474))
    img = bg(c, 'lawn_ring_night', cam)
    x = 330 + 360 * c.u
    pts = [(x - 40 - 34 * k, GY + 30) for k in range(1, 9)]
    footprints(img, cam, [(px, py) for px, py in pts if px > 150], col=(36, 56, 84), r=14)
    footprints(img, cam, [(px + 8, py + 16) for px, py in pts if px > 150], col=(48, 70, 100), r=10)
    pair_walk(img, cam, x, GY, c.t, hero=HERO_18W, lily=LILY_6, ratio=2.0, hface='strain', lface='happy')
    return img

def s18(c):
    cam = Cam(1.0, W / 2, H / 2)
    LAPS = 3.0
    lap = int(c.u * LAPS); fr = (c.u * LAPS) % 1
    tod = .5 if lap % 2 == 0 else .75
    img = walk_land(c.lt, season=1.0 + 2.0 * c.u, tod=tod)
    ov = img.copy()
    cv2.ellipse(ov, (640, GY + 40), (560, 46), 0, 0, 360, (62, 92, 122), -1, cv2.LINE_AA)
    blend(img, ov, .25 + .22 * (lap + fr))
    x = 170 + 900 * fr
    pair_walk(img, cam, x, GY + 6, c.t, hero=spec(HERO_18W, s=.5), lily=spec(LILY_6, s=.5), ratio=2.0, hface='strain', lface='happy')
    return img

# ---------------------------------------------------------------- 19-24: the one lap, month two, the video goes out
def palm_glow(img, cam, pt, a=1.0, r=26):
    """small warm light resting in an open palm (world pt)."""
    q = cam.p(*pt)
    spot(img, int(q[0]), int(q[1]), r * 3.2 * cam.z, r * 3.2 * cam.z, .55 * a, col=(110, 205, 255))
    cv2.circle(img, (int(q[0]), int(q[1])), max(2, int(r * .42 * cam.z * (.6 + .4 * a))), (215, 247, 255), -1, cv2.LINE_AA)

def s19(c):   # 26.72-28.12 sunset road, slow pull back: he walks alone toward the low sun, empty hand swings open, a tiny glow in his palm
    cam = c.cam(z=(1.55, 1.0), cx=(700, 640), cy=(500, 480))
    img = bg(c, 'sunset_hill_road', cam, off=c.lt * 55)
    warm(img, .1)
    p = walk_steady(c.t, lean=.06)
    info = hero(c, img, cam, 520, p=p, face='calm')
    palm_glow(img, cam, info['hands'][1], a=sm(.25, .8, c.lt))
    return img

def s20(c):   # 28.12-29.53 night town, wide, slow tilt up: his silhouette on the street, Lily's lit window above, her shadow waves, a light in his chest
    cam = c.cam(z=(1.2, 1.2), cx=(660, 700), cy=(430, 345))
    img = bg(c, 'night_town', cam, dark=.8, off=c.lt * 40)
    o = X(cam, 900, 330, 1.0)
    o.rect(img, -150, -230, 150, 300, (44, 36, 58), 3)
    o.poly(img, [(-170, -230), (0, -300), (170, -230)], (36, 30, 50), 3)
    curtain_window(img, cam, 900, 270, w=190, h=250, peek=.5 + .5 * math.sin(c.lt * 7), t=c.t)
    x = 300 + 190 * c.u
    fg = img.copy()
    info = put(fg, cam, HERO_18W, x, GY, walk_steady(c.t), 'calm', t=c.t)
    shadow(img, cam, x, GY + 2, 52, 8)
    m = cv2.absdiff(fg, img).sum(axis=2) > 0
    img[m] = (fg[m].astype(np.float32) * .3 + np.array((34, 20, 24), np.float32) * .7).astype(np.uint8)
    sh = info['sh']; q = cam.p(sh[0] + 2, sh[1] + 20)
    k = sm(.2, .6, c.lt) * (.75 + .25 * math.sin(c.lt * 9))
    spot(img, int(q[0]), int(q[1]), 46 * cam.z, 46 * cam.z, .6 * k, col=(110, 205, 255))
    cv2.circle(img, (int(q[0]), int(q[1])), max(2, int(9 * cam.z * k)), (220, 248, 255), -1, cv2.LINE_AA)
    return img

CAL_RATE = 4.4

def calendar(img, cx, cy, w, h, lt):
    """wall calendar in screen px, pages flip away (no digits: a yellow ring on a new day each page)."""
    x0, x1, y0, y1 = int(cx - w / 2), int(cx + w / 2), int(cy - h / 2), int(cy + h / 2)
    def page(top, bot, idx, hdr):
        cv2.rectangle(img, (x0, top), (x1, bot), INK, 5, cv2.LINE_AA)
        cv2.rectangle(img, (x0, top), (x1, bot), (248, 248, 250), -1)
        ph = max(1, int((bot - top) * .2))
        cv2.rectangle(img, (x0, top), (x1, top + ph), hdr, -1)
        gh = bot - top - ph
        for r in range(1, 5): cv2.line(img, (x0, top + ph + gh * r // 5), (x1, top + ph + gh * r // 5), (190, 190, 200), 2)
        for cc in range(1, 5): cv2.line(img, (x0 + (x1 - x0) * cc // 5, top + ph), (x0 + (x1 - x0) * cc // 5, bot), (190, 190, 200), 2)
        cell = (idx * 7) % 20
        gx = x0 + (x1 - x0) * (cell % 5 + .5) / 5; gy_ = top + ph + gh * (cell // 5 + .5) / 4
        cv2.circle(img, (int(gx), int(gy_)), max(3, int(min(x1 - x0, gh) / 11)), (40, 190, 250), 4, cv2.LINE_AA)
        cv2.rectangle(img, (x0, top), (x1, bot), INK, 3, cv2.LINE_AA)
    k = lt * CAL_RATE; idx = int(k); f = k - idx
    page(y0, y1, idx + 1, (60, 60, 210))
    top_h = int((y1 - y0) * (1 - eo(clamp(f * 1.15))))
    if top_h > 6: page(y0 - int(12 * f), y0 - int(12 * f) + top_h, idx, (60, 60, 210) if idx % 2 else (200, 120, 50))
    for rx in (x0 + 40, x1 - 40): cv2.circle(img, (rx, y0 - 4), 7, INK, -1, cv2.LINE_AA)

_SR = np.random.default_rng(11)
_SNOWF = [(_SR.uniform(0, 1280), _SR.uniform(0, 720), _SR.uniform(2, 5), _SR.uniform(70, 150), _SR.uniform(0, 6.28)) for _ in range(120)]

def snowfall(img, t):
    for sx, sy, r, sp, ph in _SNOWF:
        x = (sx + 30 * math.sin(t * 1.3 + ph)) % 1280; y = (sy + sp * t) % 720
        cv2.circle(img, (int(x), int(y)), int(r), (252, 252, 255), -1, cv2.LINE_AA)

def s21(c):   # 29.53-31.27 snow road: calendar pages flip, the limp is gone (walk_steady), snow
    cam = c.cam(z=(1.0, 1.06), cx=(640, 640), cy=(480, 476))
    img = bg(c, 'snow_road', cam, off=c.lt * 130)
    hero(c, img, cam, 400, p=walk_steady(c.t), face='worry')
    calendar(img, 960, 280, 230, 250, c.lt)
    snowfall(img, c.t)
    chip(c, 'MONTH 2', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.1)
    return img

def s22(c):   # 31.27-32.77 bus stop: EXTRA_3 films him, then taps POST (phone close-up inset)
    cam = Cam(1.0, W / 2, H / 2)
    img = bg(c, 'bus_stop', cam, off=0)
    ex = 760
    pe = pose_stand(c.t); arm_to(pe, 1, ex, GY, spec('EXTRA_3')['s'], (ex + 70, GY - 150), down=False)
    inf = put(img, cam, 'EXTRA_3', ex, GY, pe, 'happy', flip=True, t=c.t)
    shadow(img, cam, ex, GY + 2, 40, 7)
    hx, hy = inf['hands'][1]
    ph = X(cam, hx, hy, 1.0); ph.rect(img, -7, -20, 7, 6, (34, 30, 40), 2); ph.rect(img, -4, -17, 4, 2, (255, 210, 120), 0)
    if int(c.lt * 3) % 2 == 0: cv2.circle(img, P(cam.p(hx + 2, hy - 24)), 4, (50, 50, 230), -1, cv2.LINE_AA)
    hero(c, img, cam, 200 + 320 * c.u, p=walk_steady(c.t), face='worry')
    TAP = .85
    def screen(im, cm, r):
        x0, y0, x1, y1 = r
        im[:] = im
        o = X(cm, 0, 0); o.rect(im, x0, y0, x1, y1, (110, 70, 48), 0)
        o.rect(im, x0, y1 - 74, x1, y1 - 36, (96, 130, 90), 0)
        put(im, cm, spec(HERO_18W, s=.28), (x0 + x1) / 2, y1 - 40, walk_steady(c.t), 'worry', t=c.t)
        bx0, bx1, by0, by1 = x0 + 16, x1 - 16, y1 - 30, y1 - 4
        press = sm(TAP, TAP + .12, c.lt)
        o.rect(im, bx0, by0, bx1, by1, lerp(np.array((235, 130, 40)), np.array((170, 80, 20)), press).tolist(), 2.4)
        add_text('POST', cm.p((bx0 + bx1) / 2, (by0 + by1) / 2), 17, (255, 255, 255), 2)
    tv_frame(img, cam, 1165, 280, 300, kind='phone', t=c.t, content=screen)
    d = c.lt - TAP
    if d > -.35:
        k = eo(clamp((c.lt - (TAP - .35)) / .35))
        fx_, fy_ = lerp(1262, 1165, k), lerp(540, 438, k)
        cv2.circle(img, (int(fx_), int(fy_)), 18, INK, -1, cv2.LINE_AA); cv2.circle(img, (int(fx_), int(fy_)), 15, SKIN, -1, cv2.LINE_AA)
    if d > 0:
        cv2.circle(img, (1165, 438), int(10 + 70 * d), (255, 255, 255), max(1, int(5 * (1 - clamp(d / .5)))), cv2.LINE_AA)
        ax, ay = 1165 - 120 * d, 438 - 330 * d * d * 2 - 120 * d
        if d < .6: cv2.fillConvexPoly(img, np.array([(ax, ay), (ax - 26, ay + 8), (ax - 16, ay + 22)], np.int32), (255, 255, 255), cv2.LINE_AA)
    return img

def hearts(img, cx, cy, w, lt):
    for j in range(5):
        ph = (lt * .8 + j / 5) % 1
        x = cx + (j - 2) * w / 6 + 8 * math.sin(lt * 5 + j); y = cy - 150 * ph
        r = 9 + 3 * (j % 2)
        col = (70, 60, 235)
        cv2.circle(img, (int(x - r * .5), int(y)), int(r * .6), col, -1, cv2.LINE_AA); cv2.circle(img, (int(x + r * .5), int(y)), int(r * .6), col, -1, cv2.LINE_AA)
        cv2.fillConvexPoly(img, np.array([(x - r * 1.05, y + 2), (x + r * 1.05, y + 2), (x, y + r * 1.5)], np.int32), col, cv2.LINE_AA)

def s23(c):   # 32.77-34.83 dark bedroom, phone glow: the video's title, red LIVE dot, hearts
    cam = Cam(1.0, W / 2, H / 2)
    img = bg(c, 'bedroom', cam, dark=.3)
    spot(img, 640, 340, 430, 330, .5, col=(235, 150, 70))
    def screen(im, cm, r):
        x0, y0, x1, y1 = r
        o = X(cm, 0, 0); o.rect(im, x0, y0, x1, y1, (120, 80, 52), 0)
        o.rect(im, x0, y1 - 150, x1, y1, (96, 130, 90), 0)
        put(im, cm, spec(HERO_18W, s=.8), (x0 + x1) / 2, y1 - 56, walk_steady(c.t), 'strain', t=c.t)
        if int(c.lt * 2.5) % 2 == 0: cv2.circle(im, P(cm.p(x0 + 28, y0 + 30)), 9, (50, 50, 235), -1, cv2.LINE_AA)
        else: cv2.circle(im, P(cm.p(x0 + 28, y0 + 30)), 9, (50, 50, 235), 2, cv2.LINE_AA)
        hearts(im, int((x0 + x1) / 2 + 40), int(y1 - 120), x1 - x0, c.lt)
    r = tv_frame(img, cam, 640, 335, 520, kind='phone', t=c.t, content=screen)
    for sx in (r[0] - 6, r[2] + 6):
        cv2.circle(img, (int(sx), int(r[3] - 100)), 21, INK, -1, cv2.LINE_AA); cv2.circle(img, (int(sx), int(r[3] - 100)), 18, SKIN, -1, cv2.LINE_AA)
    chip(c, "THE MAN WHO CAN'T STOP", pos=(640, 96), size=66, col=(255, 80, 70), anim='shake', t0=.05)
    return img

_CROWD = make_crowd(16, 500, 1230, seed=5, depth=70, smin=2.3, smax=2.9)
for _k, _p in enumerate(_CROWD): _p['arms'] = 1 + _k % 2

def s24(c):   # 34.83-36.57 hall: crowd of phones aimed at him, view counter runs up to 40,000,000
    cam = Cam(1.0, W / 2, H / 2)
    img = bg(c, 'hall', cam, off=c.lt * 40)
    CH = .7
    draw_crowd(img, cam, _CROWD, c.t, walk=0, cheer=CH, flip=True)
    for p in _CROWD:
        s, x, y = p['s'], p['x'], GY + p['dy']
        up = CH * (.5 + .5 * math.sin(c.t * 6 * p['sp'] + p['ph']))
        hop = abs(math.sin(c.t * 6 * p['sp'] + p['ph'])) * 7 * s * CH
        shy = y - hop - 51 * s
        for k in ((1,) if p['arms'] == 1 else (-1, 1)):
            hx, hy = x + k * (9 * s + 6 * s * up) - 6 * s, shy + 22 * s - up * 42 * s
            o = X(cam, hx, hy, s); o.rect(img, -4, -13, 4, 3, (34, 30, 40), 1.4); o.rect(img, -2.4, -11, 2.4, 1, (255, 215, 130), 0)
    hero(c, img, cam, 250, p=walk_steady(c.t), face='worry')
    n = int(40000000 * eo(clamp(c.lt / 1.35)))
    add_text(f'{n:,}', (640, 196), 92, (255, 255, 255), 7)
    chip(c, '40 MILLION', pos=(640, 92), size=84, col=(255, 218, 50), anim='pop', t0=.7)
    return img

# ---------------------------------------------------------------- 25-30: soup video, the black truck, Mr. Vance
def tripod_phone(img, cam, x, gy, s=1.0, flip=False, t=0.0):
    """small phone on a tripod, blinking REC (lens faces right; flip = left)."""
    o = X(cam, x, gy, s, flip=flip); shadow(img, cam, x, gy + 3, 34 * s, 5 * s)
    for dx in (-26, 0, 26): o.ink(img, (0, -118), (dx, 0), 5, (70, 66, 76), 1.4)
    o.rect(img, -9, -168, 9, -112, (34, 30, 40), 2.4); o.rect(img, -6, -163, 6, -118, (255, 215, 130), 0)
    if int(t * 2.4) % 2 == 0: o.circ(img, (0, -174), 3.6, (50, 50, 235), 0)

def s25(c):   # 36.57-38.27 kitchen: he walks and eats soup while a phone on a tripod films him
    cam = c.cam(z=(1.0, 1.12), cx=(640, 700), cy=(470, 468))
    img = bg(c, 'kitchen', cam)
    tripod_phone(img, cam, 1010, GY, 1.0, flip=True, t=c.t)
    x = 240 + 560 * c.u
    info = hero(c, img, cam, x, p=walk_steady(c.t, arms='eat'), face='calm')
    hx, hy = info['hands'][1]
    soup_bowl(img, cam, hx + 6, hy + 14, .42, c.t)
    return img

def tremble(img, box, amp, t, hz=19):
    """shake a screen region (oak canopy leaves) by a few px."""
    x0, y0, x1, y1 = box
    dx = int(round(amp * math.sin(t * hz * 2 * math.pi))); dy = int(round(amp * .6 * math.sin(t * hz * 1.7 * 2 * math.pi + 1)))
    reg = img[y0:y1, x0:x1].copy()
    img[y0:y1, x0:x1] = np.roll(np.roll(reg, dx, axis=1), dy, axis=0)

def s26(c):   # 38.27-40.15 bright morning ring march: oak leaves tremble, a black truck shadow slides over the grass; chip MONDAY
    cam = c.cam(z=(1.0, 1.05), cx=(640, 650), cy=(480, 476))
    img = bg(c, 'lawn_ring_day', cam, off=0)
    k = sm(.05, 1.75, c.lt); x = lerp(-520, 1500, k)
    near = 1 - clamp(abs(x - 900) / 700)
    tremble(img, (int(cam.p(880, 20)[0]), int(cam.p(880, 20)[1]), W, int(cam.p(880, 330)[1])), .8 + 3.2 * near, c.t)
    hero(c, img, cam, 300 + 560 * c.u, p=walk_steady(c.t), face='worry')
    sh = [(-215, 0), (-215, -48), (-150, -52), (-148, -88), (-24, -88), (-6, -52), (30, -54), (60, -96), (140, -100), (170, -70), (214, -62), (216, 0)]
    pts = np.array([cam.p(x + px * 1.5, GY + 30 + py * .42) for px, py in sh], np.int32)
    ov = img.copy(); cv2.fillPoly(ov, [pts], (22, 18, 30), cv2.LINE_AA)
    blend(img, ov, .62)
    chip(c, 'MONDAY', pos=(640, 96), size=96, col=(255, 218, 50), anim='pop', t0=.85)
    return img

_DRIVE_CLEAN = []
def drive_clean():
    """driveway_truck plate with the baked-in truck painted out (so the real truck can drive in)."""
    if not _DRIVE_CLEAN:
        im = background(Cam(1.0, W / 2, H / 2), 'driveway_truck', 0, 0, 0, 1.0, 0)
        m = np.zeros(im.shape[:2], np.uint8); cv2.rectangle(m, (590, 215), (1250, 500), 255, -1)
        sm_ = cv2.resize(im, (640, 360)); mm = cv2.resize(m, (640, 360), interpolation=cv2.INTER_NEAREST)
        out = cv2.inpaint(sm_, mm, 9, cv2.INPAINT_TELEA)
        out = cv2.GaussianBlur(cv2.resize(out, (1280, 720)), (0, 0), 3)
        im[m > 0] = out[m > 0]
        _DRIVE_CLEAN.append(im)
    return _DRIVE_CLEAN[0]

def s27(c):   # 40.15-42.09 driveway: the black truck rolls in and parks, headlights hit him, he squints, legs never stop
    BR = 1.05
    sh = 7 * max(0, 1 - abs(c.lt - BR) / .3) if c.lt >= BR else 0
    cam = c.cam(z=(1.0, 1.08), cx=(640, 650), cy=(480, 476), shake=sh)
    img = drive_clean().copy()
    cm = Cam(1.0, W / 2, H / 2)
    k = eo(clamp(c.lt / BR)); tx = lerp(1700, 900, k)
    dip = .025 * max(0, 1 - abs(c.lt - BR) / .25) if c.lt >= BR else 0
    black_truck(img, cm, tx, GY - 4 + dip * 80, 1.35, flip=True, t=c.t * (1 - k) * 4, lights=c.lt > BR - .25)
    lit = sm(BR - .1, BR + .3, c.lt)
    hx = 330 + 40 * c.u
    p = walk_steady(c.t)
    if lit > 0: arm_to(p, 1, hx, GY, 1.0, (hx + 22, GY - 168), down=False)
    hero(c, img, cm, hx, p=p, face='strain' if lit > .3 else 'worry')
    if lit > 0:
        spot(img, int(hx + 20), GY - 150, 150, 190, .5 * lit, col=(215, 245, 255))
        c.fx['flash'] = .12 * lit * max(0, 1 - (c.lt - BR) / .25) if c.lt >= BR else 0
    if c.lt >= BR:
        d = c.lt - BR; dust_ring(img, cm, 1060, GY + 6, d)
    return img

def s28(c):   # 42.09-43.61 TV studio: ON AIR blinks red, Vance opens his arms; chip MR. VANCE
    cam = c.cam(z=(1.45, 1.7), cx=(640, 640), cy=(GY - 130, GY - 140))
    img = bg(c, 'tv_studio', cam)
    if int(c.lt * 5) % 2 == 0: spot(img, 60, 330, 200, 90, .3, col=(60, 60, 255))
    for sx in (260, 1010): spot(img, sx, 330, 140, 280, .13, col=(210, 235, 255))
    p = open_arms(c.t, run=False)
    shadow(img, cam, 640, GY + 2, 56, 8)
    put(img, cam, 'VANCE_GRIN', 640, GY, p, 'happy', flip=False, t=c.t, teeth=.5)
    chip(c, 'MR. VANCE', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.05)
    return img

def sparkle(img, cx, cy, r, a=1.0):
    """4-point star glint (screen px)."""
    if a <= 0: return
    ov = img.copy()
    for rr, col in ((r, (255, 255, 255)), (r * .55, (255, 245, 200))):
        pts = np.array([(cx, cy - rr), (cx + rr * .18, cy - rr * .18), (cx + rr, cy), (cx + rr * .18, cy + rr * .18),
                        (cx, cy + rr), (cx - rr * .18, cy + rr * .18), (cx - rr, cy), (cx - rr * .18, cy - rr * .18)], np.int32)
        cv2.fillPoly(ov, [pts], col, cv2.LINE_AA)
    blend(img, ov, a)

def s29(c):   # 43.61-45.27 Vance's office, EXTREME close push on the grin: teeth go half -> HUGE, a glint sparkles
    probe = put(np.zeros((720, 1280, 3), np.uint8), Cam(1.0, W / 2, H / 2), 'VANCE_GRIN', 640, GY, pose_stand(c.t), 'happy', t=c.t)
    fx, fy = probe['hc']
    cam = c.cam(z=(5.0, 6.0), cx=(fx + 8, fx + 10), cy=(fy + 6, fy + 8))
    img = bg(c, 'vance_office', cam)
    info = put(img, cam, 'VANCE_GRIN', 640, GY, pose_stand(c.t), 'happy', flip=False, t=c.t, teeth=lerp(.5, 1.0, sm(.2, 1.0, c.lt)))
    hc = info['hc']; q = cam.p(hc[0] + 11, hc[1] + 9)
    g = sm(1.0, 1.15, c.lt) * (1 - sm(1.4, 1.65, c.lt))
    sparkle(img, int(q[0]), int(q[1]), 56 * cam.z / 5.0 * (.6 + .6 * g), a=g)
    return img

def s30(c):   # 45.27-47.64 office, wide: a stack of contract pages slams onto the desk (hit 'contract' at 1.53 s)
    HIT = 1.53
    d = c.lt - HIT
    cam = c.cam(z=(1.0, 1.22), cx=(680, 700), cy=(470, 440), shake=9 * max(0, 1 - max(0, d) / .5) if d >= 0 else 0)
    img = bg(c, 'vance_office', cam)
    if d >= 0:
        a = cam.p(560, 262); b = cam.p(1130, 402); y0, y1, x0, x1 = int(a[1]), int(b[1]), int(a[0]), int(b[0])
        jp = int(15 * math.exp(-d * 9) * abs(math.cos(d * 22)))
        if jp > 0: img[y0 - jp:y1 - jp, x0:x1] = img[y0:y1, x0:x1].copy()
    shadow(img, cam, 330, GY + 2, 56, 8)
    put(img, cam, 'VANCE_GRIN', 330, GY, pose_stand(c.t), 'happy', flip=False, t=c.t, teeth=1.0)
    DY = 372
    fall = eo(clamp(c.lt / HIT)) ** 1.8 if d < 0 else 1.0
    for j in range(6):
        px = 790 + 4 * (j % 2) - 3 * j; py = lerp(-140 - 14 * j, DY - 20 - 15 * j, fall)
        if d >= 0: py += 7 * max(0, 1 - d / .12) * (1 + .1 * j)
        contract(img, cam, px, py, 210, page=(j % 8) + 1, hot=False, t=c.t, deg=(j - 3) * 2.2)
    if d >= 0:
        dust_ring(img, cam, 790, DY + 4, d)
        c.fx['flash'] = .45 * max(0, 1 - d / .1)
    return img

# ---------------------------------------------------------------- 31-36: "Walk for me", every week, her doctors + school, everything, broke parents, taped shoes
def s31(c):   # 47.64-49.20 yard: Vance, open hand, "Walk for me"; the hero marches
    cam = c.cam(z=(1.0, 1.12), cx=(640, 700), cy=(476, 472))
    img = bg(c, 'yard', cam, off=c.lt * 40)
    hero(c, img, cam, 300 + 160 * c.u, p=walk_steady(c.t), face='worry')
    pv = pose_stand(c.t); pv['sweat'] = 0
    arm_to(pv, 1, 930, GY, 1.0, (930 + 82 + 8 * math.sin(c.lt * 5), GY - 118), down=False)
    shadow(img, cam, 930, GY + 2, 56, 8)
    put(img, cam, 'VANCE_GRIN', 930, GY, pv, 'happy', flip=True, t=c.t, teeth=.5)
    return img

def s32(c):   # 49.20-51.38 four panels (bridge / desert / snow / city): he walks across every one; chip EVERY WEEK
    cam = Cam(1.0, W / 2, H / 2)
    out = np.zeros((H, W, 3), np.uint8)
    envs = ('bridge_day', 'desert_day', 'snow_road', 'city_street_day')
    for i, env in enumerate(envs):
        t_in = i * .28
        k = sm(t_in, t_in + .18, c.lt)
        if k <= 0: continue
        pimg = background(cam, env, 0, 0, c.lt * 160, 1.0, c.flick)
        shadow(pimg, cam, 200 + 760 * c.u, GY + 2, 62, 9)
        put(pimg, cam, spec(HERO_18W, s=1.25), 200 + 760 * c.u, GY, walk_steady(c.t + i * .13), 'worry', t=c.t)
        sm_ = cv2.resize(pimg, (W // 2, H // 2), interpolation=cv2.INTER_AREA)
        x0, y0 = (i % 2) * (W // 2), (i // 2) * (H // 2)
        if k < 1: sm_ = (sm_.astype(np.float32) * k).astype(np.uint8)
        out[y0:y0 + H // 2, x0:x0 + W // 2] = sm_
    cv2.line(out, (W // 2, 0), (W // 2, H), (250, 250, 250), 6); cv2.line(out, (0, H // 2), (W, H // 2), (250, 250, 250), 6)
    chip(c, 'EVERY WEEK', pos=(640, 360), size=104, col=(255, 218, 50), anim='pop', t0=1.1, box=True)
    return out

def coin(img, x, y, r, rot):
    w = max(2, int(abs(math.cos(rot)) * r))
    cv2.ellipse(img, (int(x), int(y)), (w + 3, r + 3), 0, 0, 360, INK, -1, cv2.LINE_AA)
    cv2.ellipse(img, (int(x), int(y)), (w, r), 0, 0, 360, (60, 200, 250), -1, cv2.LINE_AA)
    cv2.ellipse(img, (int(x), int(y)), (max(1, int(w * .62)), int(r * .62)), 0, 0, 360, (40, 160, 225), 2, cv2.LINE_AA)

def s33(c):   # 51.38-53.48 split screen: Lily at the doctor (left) | Lily at school (right); Vance's hand drops coins across both
    cam = Cam(1.0, W / 2, H / 2)
    L = background(cam, 'exam_room', 0, 0, 0, 1.0, c.flick)
    put(L, cam, 'DOCTOR_1', 190, GY, stand('DOCTOR_1', c.t), 'calm', t=c.t)
    shadow(L, cam, 420, GY + 2, 40, 7); put(L, cam, LILY_6, 420, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)
    R = background(cam, 'hall', 0, 0, 0, 1.0, c.flick)
    o = X(cam, 960, 190, 1.0); o.rect(R, -170, -38, 170, 38, (230, 236, 244), 3.4)
    add_text('SCHOOL', (960, 190), 52, (40, 40, 60), 0)
    sh_ = X(cam, 920, GY, 1.0); sh_.rect(R, -46, -150, -14, -70, (60, 60, 210), 2.4)
    shadow(R, cam, 960, GY + 2, 40, 7); put(R, cam, LILY_6, 960, GY, pose_stand(c.t), 'happy', t=c.t)
    img = np.zeros((H, W, 3), np.uint8)
    img[:, :W // 2] = L[:, :W // 2]; img[:, W // 2:] = R[:, W // 2:]
    cv2.line(img, (W // 2, 0), (W // 2, H), (250, 250, 250), 6)
    hy = 40 + 20 * math.sin(c.lt * 3)
    ox = X(cam, 640, 0, 1.0); ox.rect(img, -60, -200, 60, 52 + hy * 0, (40, 36, 54), 3)
    big_hand(img, cam, 640, 70 + 10 * math.sin(c.lt * 4), 1.15, curl=0, col=SKIN)
    for j in range(14):
        ph = (c.lt * .95 - j * .13)
        if ph < 0 or ph > 1.2: continue
        side = -1 if j % 2 else 1
        x = 640 + side * (40 + 230 * ph * (.5 + .5 * ((j * 7) % 5) / 4)); y = 130 + 560 * ph * ph
        coin(img, x, min(y, GY + 40), 17, c.lt * 9 + j)
    return img

def s34(c):   # 53.48-54.68 mountain pass: Vance, arms wide, towers over the tiny hero
    cam = c.cam(z=(1.0, 1.1), cx=(640, 660), cy=(480, 470))
    img = bg(c, 'mountain_pass', cam, off=c.lt * 30)
    hero(c, img, cam, 250 + 140 * c.u, p=walk_steady(c.t), face='worry', s=.34)
    shadow(img, cam, 860, GY + 4, 130, 14)
    put(img, cam, spec('VANCE_GRIN', s=1.9), 860, GY + 4, open_arms(c.t, run=False), 'happy', flip=False, t=c.t, teeth=.7)
    return img

def paper_bill(img, cam, x, y, deg=0.0, s=1.0):
    o = X(cam, x, y, s, deg); o.rect(img, -26, -34, 26, 34, (245, 245, 250), 2.4)
    o.rect(img, -18, -24, 14, -20, (60, 60, 210), 0); o.rect(img, -18, -14, 18, -11, (150, 150, 160), 0); o.rect(img, -18, -6, 18, -3, (150, 150, 160), 0)

def wallet(img, cam, x, y, s=1.0, deg=0.0, open_=1.0):
    o = X(cam, x, y, s, deg); o.rect(img, -34, -22, 34, 22, (60, 90, 150), 2.8)
    o.poly(img, [(-34, -22), (34, -22), (34 - 10 * open_, -22 - 30 * open_), (-34 + 10 * open_, -22 - 30 * open_)], (80, 112, 170), 2.8)
    o.rect(img, -24, -14, 24, 12, (40, 56, 98), 0)

def s35(c):   # 54.68-56.16 living room: Dad with a pile of bills, Mom shows the empty wallet
    cam = c.cam(z=(1.0, 1.12), cx=(640, 660), cy=(476, 470))
    img = bg(c, 'living_room', cam)
    xd, xm = 470, 760
    pd = stand('DAD', c.t); pd['tilt'] = .12; arm_to(pd, 1, xd, GY, 1.0, (xd + 46, GY - 112))
    inf = put(img, cam, 'DAD', xd, GY, pd, 'worry', t=c.t); shadow(img, cam, xd, GY + 2, 44, 7)
    hx, hy = inf['hands'][1]
    for j in range(4): paper_bill(img, cam, hx + 8 + 5 * j, hy - 6 - 3 * j, deg=-8 + 7 * j + 2 * math.sin(c.t * 3 + j), s=.9)
    pm = stand('MOM', c.t); pm['tilt'] = .1; arm_to(pm, 1, xm, GY, 1.0, (xm - 42, GY - 118), down=False)
    inf2 = put(img, cam, 'MOM', xm, GY, pm, 'worry', flip=True, t=c.t); shadow(img, cam, xm, GY + 2, 44, 7)
    wx, wy = inf2['hands'][1]
    wallet(img, cam, wx - 20, wy - 14, .9, deg=-10 + 6 * math.sin(c.t * 4), open_=1.0)
    return img

def s36(c):   # 56.16-57.99 autumn forest, low and close: duct-taped shoes, the sole flaps with every step
    cam = c.cam(z=(1.25, 1.45), cx=(640, 640), cy=(GY - 70, GY - 62))
    img = bg(c, 'forest', cam, off=c.lt * 120)
    rock = 5 * math.sin(c.t * math.pi * 1.7)
    taped_shoes(img, cam, 640, GY + 6 - 3 * abs(math.sin(c.t * math.pi * 1.7)), 1.0, deg=rock, t=c.t)
    return img

# ---------------------------------------------------------------- 37-41: sole hole, shoe mountain, sign, sign while walking, lie detector
def s37(c):   # 57.99-59.57 night road, extreme close on the taped shoe: tape strip peels away, hole opens in the sole
    cam = c.cam(z=(1.25, 1.45), cx=(640, 640), cy=(GY - 70, GY - 62))
    img = bg(c, 'night_road', cam, off=c.lt * 120)
    rock = 5 * math.sin(c.t * math.pi * 1.7)
    hop = 3 * abs(math.sin(c.t * math.pi * 1.7))
    taped_shoes(img, cam, 640, GY + 6 - hop, 1.0, deg=rock, t=c.t)
    k = sm(0.10, 0.85, c.u)
    d = X(cam, 640, GY + 6 - hop, 1.0, deg=rock)
    r = 4 + 20 * k
    d.circ(img, (8, 34), r, (14, 12, 18), 2.6)
    d.circ(img, (8, 34), max(2, r * 0.55), (40, 36, 48), 2.0)
    ln = 60 + 120 * k
    lift = 70 * k
    flap = 10 * math.sin(c.t * 14)
    pts = [(-70, 14), (-70 + ln, 14 - lift * 0.35 + flap),
           (-70 + ln + 14, 6 - lift * 0.5 + flap), (-56, 28)]
    d.poly(img, pts, (150, 150, 155), 2.6)
    d.line(img, (-70, 14), (-70 + ln * 0.5, 14 - lift * 0.18), 4, (110, 110, 118))
    for i in range(3):
        fx = -20 + 60 * i + 80 * k
        fy = -10 - 50 * k * (1 + 0.3 * i) + 25 * k * k
        d.rect(img, fx, fy, fx + 22, fy + 6, (150, 150, 155), 2.2)
    return img

def s38(c):   # 59.57-60.74 rain road, mountain of worn-out shoes, hero walks past small
    cam = c.cam(z=(1.0, 1.1), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'rain_road', cam, off=c.lt * 100)
    m = X(cam, 430, GY, 1.0)
    m.poly(img, [(-330, 0), (-250, -120), (-140, -220), (-30, -290), (80, -230), (190, -140), (300, -50), (340, 0)], (48, 62, 84), 2.6)
    cols = [(60, 90, 140), (80, 110, 70), (50, 50, 160), (120, 120, 130), (70, 130, 170), (40, 70, 110)]
    n = 0
    for row in range(7):
        yy = -12 - row * 40
        span = 320 - row * 42
        if span < 20:
            break
        xs = -span + 20
        while xs < span - 10:
            col = cols[(n * 3 + row) % len(cols)]
            ang = ((n * 37) % 50) - 25
            w, h = 44, 22
            sx = xs + (n % 3) * 4
            m.poly(img, [(sx, yy), (sx + w, yy - 3 + ang * 0.15), (sx + w + 6, yy - h), (sx + 10, yy - h - 4)], col, 2.2)
            m.rect(img, sx - 2, yy - 2, sx + w - 6, yy + 5, (30, 30, 36), 2.0)
            xs += 50
            n += 1
    hero_x = lerp(300, 1040, eo(c.u))
    hero(c, img, cam, hero_x, p=walk_steady(c.t), face='worry')
    chip(c, 'HUNDRED MILES', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

def s39(c):   # 60.74-62.08 meeting room, contract + big pen on the env table, hand snatches pen, hero marches on the left
    cam = c.cam(z=(1.05, 1.18), cx=(640, 650), cy=(476, 470))
    img = bg(c, 'meeting_room', cam, off=c.lt * 60)
    hero(c, img, cam, 300, p=walk_steady(c.t), face='worry')
    cy0 = GY - 170
    contract(img, cam, 680, cy0, w=280, page=9, hot=False, t=c.t, deg=-3)
    k = sm(0.30, 0.95, c.u)
    px = lerp(690, 1010, k)
    py = lerp(cy0 - 6, cy0 - 190, k)
    pdeg = lerp(-25, -55, k)
    pd = X(cam, px, py, 1.0, deg=pdeg)
    pd.rect(img, -85, -9, 70, 9, (40, 40, 40), 2.6)
    pd.rect(img, -80, -6, 62, 6, (60, 130, 230), 2.0)
    pd.rect(img, -80, -6, -40, 6, (235, 235, 240), 2.0)
    pd.poly(img, [(70, -9), (98, 0), (70, 9)], (60, 210, 240), 2.6)
    pd.line(img, (-30, -3), (50, -3), 2, (140, 190, 250))
    grab = sm(0.20, 0.42, c.u)
    hx0 = lerp(1240, 690, eo(clamp(c.u / 0.32)))
    hy0 = lerp(cy0 - 150, cy0 - 30, eo(clamp(c.u / 0.32)))
    hx = lerp(hx0, px + 10, grab) if c.u < 0.42 else px + 10
    hy = lerp(hy0, py - 28, grab) if c.u < 0.42 else py - 28
    big_hand(img, cam, hx, hy, 1.0, curl=sm(0.28, 0.45, c.u))
    pt = X(cam, px, py, 1.0, deg=pdeg)
    pt.poly(img, [(62, -9), (98, 0), (62, 9)], (60, 210, 240), 2.6)
    pt.rect(img, 40, -9, 64, 9, (60, 130, 230), 2.6)
    return img

def s40(c):   # 62.08-63.72 driveway, hero signs while walking, VANCE jogs beside holding clipboard at chest height
    cam = c.cam(z=(1.0, 1.12), cx=(640, 660), cy=(476, 470))
    img = bg(c, 'driveway_truck', cam, off=c.lt * 100)
    hx = lerp(430, 640, c.u)
    vx = hx + 250
    bob = 8 * abs(math.sin(c.t * math.pi * 3.4))
    hero(c, img, cam, hx, p=walk_steady(c.t, arms='sign'), face='worry')
    shadow(img, cam, vx, GY + 2, 56, 8)
    put(img, cam, 'VANCE_GRIN', vx, GY - bob, walk_steady(c.t, rate=3.4), 'happy', flip=True, t=c.t, teeth=.7)
    cbx = vx - 105
    cby = GY - 165 - bob
    cb = X(cam, cbx, cby, 1.0, deg=-6)
    cb.rect(img, -58, -44, 58, 44, (60, 110, 160), 2.6)
    cb.rect(img, -48, -36, 48, 36, (240, 240, 235), 2.0)
    cb.rect(img, -16, -50, 16, -38, (150, 150, 160), 2.0)
    for i in range(4):
        cb.line(img, (-38, -18 + i * 13), (38 - (i % 2) * 16, -18 + i * 13), 2, (150, 130, 120))
    cb.circ(img, (46, 40), 10, SKIN, 2.0)
    cb.circ(img, (46, -8), 10, SKIN, 2.0)
    t2 = c.lt * 6
    sg = [(-34 + 14 * i, 22 + 9 * math.sin(i * 1.7 + t2)) for i in range(6)]
    cb.pl(img, sg, (20, 40, 150), 3)
    return img

def s41(c):   # 63.72-65.05 office, extreme close: signature turns into polygraph spikes
    cam = c.cam(z=(1.15, 1.3), cx=(640, 640), cy=(430, 430))
    img = bg(c, 'office', cam, off=c.lt * 40)
    contract(img, cam, 640, 400, w=900, page=9, hot=False, t=c.t, deg=-2)
    k = clamp(c.u / 0.85)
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
    cnt = max(2, int(len(pts) * k))
    shown = pts[:cnt]
    pg.pl(img, shown, (30, 30, 230), 7)
    tip = shown[-1]
    pg.circ(img, (tip[0], tip[1]), 9, (60, 60, 255), 2.2)
    chip(c, 'LIE DETECTOR TEST', pos=(640, 96), size=100, col=(255, 218, 50), anim='pop', t0=.05, box=True)
    return img

# ---------------------------------------------------------------- placeholders (none left, 1-41 coded)
def placeholder(i, env):
    def fn(c):
        cam = Cam(1.0, W / 2, H / 2)
        e = env if env in ENVS else 'lawn_ring_day'
        img = bg(c, e, cam)
        add_text('p03 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return fn

CUTS = [
    (0.0, 1.7, 'night_road'), (1.7, 3.4, 'street_am'), (3.4, 5.0, 'city_street_day'), (5.0, 6.14, 'desert_day'),
    (6.14, 8.05, 'highway'), (8.05, 10.18, 'night_hill'), (10.18, 11.29, 'city_street_night'), (11.29, 12.78, 'night_bridge'),
    (12.78, 14.41, 'yard'), (14.41, 16.54, 'porch'), (16.54, 17.54, 'porch_side'), (17.54, 19.01, 'lawn_ring_dusk'),
    (19.01, 20.23, 'walk_land'), (20.23, 21.72, 'garden'), (21.72, 22.67, 'lawn_ring_dusk'), (22.67, 23.91, 'bed_window'),
    (23.91, 25.31, 'lawn_ring_night'), (25.31, 26.72, 'walk_land'), (26.72, 28.12, 'sunset_hill_road'), (28.12, 29.53, 'night_town'),
    (29.53, 31.27, 'snow_road'), (31.27, 32.77, 'bus_stop'), (32.77, 34.83, 'bedroom'), (34.83, 36.57, 'hall'),
    (36.57, 38.27, 'kitchen'), (38.27, 40.15, 'lawn_ring_day'), (40.15, 42.09, 'driveway_truck'), (42.09, 43.61, 'tv_studio'),
    (43.61, 45.27, 'vance_office'), (45.27, 47.64, 'vance_office'), (47.64, 49.20, 'yard'), (49.20, 51.38, 'bridge_day'),
    (51.38, 53.48, 'exam_room'), (53.48, 54.68, 'mountain_pass'), (54.68, 56.16, 'living_room'), (56.16, 57.99, 'forest'),
    (57.99, 59.57, 'night_road'), (59.57, 60.74, 'rain_road'), (60.74, 62.08, 'meeting_room'), (62.08, 63.72, 'driveway_truck'),
    (63.72, TOTAL, 'office'),
]
assert len(CUTS) == 41 and abs(CUTS[-1][1] - TOTAL) < 1e-6
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34, 35: s35, 36: s36, 37: s37, 38: s38, 39: s39, 40: s40, 41: s41}

OPTS = {
    1: dict(trans='cut', amb='crickets', sfx=[(0.3, 'step', -17), (0.8, 'step', -17), (0.9, 'ping', -16), (1.3, 'tick', -16)]),
    2: dict(trans='cut', amb='wind', sfx=[(0.3, 'step', -17), (0.85, 'step', -17), (1.4, 'step', -17)]),
    3: dict(trans='whip', amb='traffic', sfx=[(0.2, 'ping', -16)] + [(tk, 'tick', -14 + k // 3) for k, tk in enumerate(TK3)]),
    4: dict(trans='cut', amb='wind', sfx=[(0.05, 'gasp', -17), (0.25, 'swell', -20), (0.6, 'riser', -20)]),
    5: dict(trans='whip', amb='wind', sfx=[(0.2, 'step', -17), (HIT5, 'heavy_step', -10), (HIT5 + .02, 'impact', -8), (HIT5 + .1, 'glitch', -17), (HIT5 + .3, 'clank', -16)]),
    6: dict(trans='cut', amb='crickets', sfx=[(0.05, 'drone', -24), (0.25, 'clank', -15), (0.85, 'clank', -14), (1.45, 'clank', -13), (1.95, 'clank', -12), (0.4, 'heartbeat', -17), (1.2, 'heartbeat', -16)]),
    7: dict(trans='cut', amb='traffic', sfx=[(0.15, 'step', -17), (0.6, 'step', -17), (0.05, 'hum', -24)]),
    8: dict(trans='cut', amb='wind', sfx=[(0.3, 'impact', -9), (0.32, 'sting', -14), (0.4, 'glitch', -18), (0.9, 'step', -17)]),
    9: dict(trans='dissolve', amb='birds', sfx=[(0.2, 'step', -17), (0.65, 'step', -17), (1.0, 'ping', -19), (1.15, 'step', -19)]),
    10: dict(trans='dissolve', amb='birds', sfx=[(0.1, 'tick', -17), (0.9, 'thud', -16), (1.4, 'tick', -16), (1.6, 'swell', -24)]),
    11: dict(trans='cut', amb='birds', sfx=[(0.08, 'ping', -16), (0.1, 'swell', -22)]),
    12: dict(trans='cut', amb='crickets', sfx=[(0.2, 'step', -17), (0.5, 'step', -19), (0.7, 'heavy_step', -15), (1.2, 'heavy_step', -15), (0.95, 'clank', -18)]),
    13: dict(trans='dissolve', amb='crickets', sfx=[(0.05, 'whoosh', -19), (0.6, 'whoosh', -22)]),
    14: dict(trans='cut', amb='birds', sfx=[(0.2, 'step', -17), (0.5, 'thud', -16), (0.9, 'thud', -16), (1.1, 'spoon', -19), (1.25, 'thud', -16)]),
    15: dict(trans='cut', amb='crickets', sfx=[(0.1, 'tick', -16), (0.35, 'swell', -24), (0.6, 'step', -22)]),
    16: dict(trans='dissolve', amb='room', sfx=[(0.5, 'tick', -17), (0.9, 'tick', -15), (0.4, 'swell', -24)]),
    17: dict(trans='dissolve', amb='crickets', sfx=[(0.2, 'step', -17), (0.5, 'step', -19), (0.7, 'heavy_step', -15), (1.2, 'heavy_step', -15), (0.05, 'ping', -18)]),
    18: dict(trans='cut', amb='crickets', sfx=[(0.02, 'tick', -15), (0.47, 'tick', -15), (0.94, 'tick', -15), (0.1, 'swell', -23)]),
    19: dict(trans='cut', amb='crickets', sfx=[(0.2, 'step', -17), (0.7, 'step', -17), (1.2, 'step', -17), (0.05, 'swell', -24), (0.45, 'ping', -19)]),
    20: dict(trans='dissolve', amb='crickets', sfx=[(0.2, 'step', -18), (0.7, 'step', -18), (0.35, 'heartbeat', -16), (0.95, 'heartbeat', -15), (0.5, 'ping', -17), (1.15, 'drone', -22)]),
    21: dict(trans='dissolve', amb='wind', sfx=[(0.1, 'ping', -15), (0.25, 'step', -17), (0.8, 'step', -17), (1.35, 'step', -17)] + [(0.02 + k / CAL_RATE, 'tick', -17) for k in range(8)]),
    22: dict(trans='whip', amb='traffic', sfx=[(0.2, 'step', -17), (0.7, 'step', -17), (0.5, 'tick', -18), (0.85, 'tick', -14), (0.9, 'ping', -16), (0.95, 'whoosh_hi', -17)]),
    23: dict(trans='glitch', amb='hum', sfx=[(0.05, 'sting', -13), (0.1, 'glitch', -17), (0.12, 'ping', -16), (0.8, 'tick', -19), (1.5, 'tick', -19)]),
    24: dict(trans='zoom', amb='room', sfx=[(0.05, 'swell', -20), (0.2, 'tick', -17), (0.5, 'tick', -17), (0.8, 'tick', -16), (0.7, 'ping', -15), (1.1, 'tick', -15), (1.35, 'thud', -13), (0.3, 'step', -18), (0.9, 'step', -18)]),
    25: dict(trans='dissolve', amb='room', sfx=[(0.1, 'tick', -17), (0.25, 'step', -17), (0.45, 'spoon', -17), (0.75, 'step', -17), (1.0, 'spoon', -17), (1.25, 'step', -17)]),
    26: dict(trans='whip', amb='birds', sfx=[(0.3, 'whoosh', -19), (0.4, 'step', -18), (0.9, 'step', -18), (0.9, 'ping', -16), (1.2, 'drone', -22)]),
    27: dict(trans='cut', amb='traffic', sfx=[(0.0, 'drone', -22), (0.1, 'whoosh', -20), (0.8, 'riser', -20), (1.05, 'thud', -10), (1.1, 'impact', -14), (1.15, 'ping', -19)]),
    28: dict(trans='zoom', amb='hum', sfx=[(0.05, 'sting', -14), (0.08, 'ping', -16), (0.5, 'swell', -22), (1.0, 'tick', -20)]),
    29: dict(trans='cut', amb='room', sfx=[(0.1, 'swell', -22), (0.6, 'tick', -19), (1.0, 'ping', -15), (1.05, 'sting', -17)]),
    30: dict(trans='push', amb='room', sfx=[(0.1, 'tick', -19), (0.9, 'whoosh_down', -18), (1.53, 'slam', -9), (1.53, 'impact', -8), (1.6, 'whoosh', -22)]),
    31: dict(trans='cut', amb='birds', sfx=[(0.05, 'sting', -15), (0.25, 'heavy_step', -12), (0.8, 'heavy_step', -12), (1.35, 'heavy_step', -12), (0.2, 'tick', -19)]),
    32: dict(trans='whip', amb='traffic', sfx=[(0.0, 'whoosh', -19), (0.28, 'whoosh', -19), (0.56, 'whoosh', -19), (0.84, 'whoosh', -19), (1.1, 'ping', -15), (0.3, 'step', -18), (0.8, 'step', -18), (1.5, 'step', -18)]),
    33: dict(trans='push', amb='room', sfx=[(0.1, 'swell', -23), (0.45, 'tick', -17), (0.5, 'ping', -17), (0.9, 'tick', -17), (1.3, 'ping', -16), (1.5, 'tick', -16), (1.8, 'tick', -16)]),
    34: dict(trans='zoom', amb='wind', sfx=[(0.02, 'whoosh_hi', -19), (0.1, 'swell', -19), (0.6, 'step', -22), (1.0, 'step', -22)]),
    35: dict(trans='cut', amb='room', sfx=[(0.0, 'drone', -23), (0.2, 'thud', -14), (0.8, 'tick', -18), (1.2, 'thud', -16)]),
    36: dict(trans='whip', amb='wind', sfx=[(0.1, 'tick', -17), (0.3, 'step', -16), (0.6, 'thud', -14), (0.85, 'step', -16), (1.15, 'thud', -14), (1.4, 'step', -16), (1.7, 'thud', -14)]),
    37: dict(trans='cut', amb='wind', sfx=[(0.1, 'impact', -14), (0.55, 'glitch', -16), (0.3, 'step', -17), (0.9, 'step', -17), (1.3, 'thud', -15)]),
    38: dict(trans='whip', amb='wind', sfx=[(0.1, 'ping', -16), (0.45, 'thud', -14), (0.2, 'step', -17), (0.75, 'step', -17)]),
    39: dict(trans='cut', amb='room', sfx=[(0.1, 'ping', -16), (0.5, 'tick', -17), (0.8, 'riser', -18), (0.45, 'step', -18), (1.0, 'step', -18)]),
    40: dict(trans='push', amb='traffic', sfx=[(0.1, 'tick', -17), (0.5, 'heavy_step', -14), (0.9, 'tick', -16), (1.2, 'heavy_step', -14), (1.45, 'tick', -15)]),
    41: dict(trans='zoom', amb='room', sfx=[(0.1, 'sting', -14), (0.6, 'drone', -18), (0.35, 'tick', -17), (0.8, 'tick', -16), (1.1, 'heartbeat', -16)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'weeks', 'seconds', 'scream', 'anklet', 'hurting', 'lily', 'vance', 'million', 'tape', 'sign'})
