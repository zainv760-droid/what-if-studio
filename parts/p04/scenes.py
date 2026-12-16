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
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06}

OPTS = {
1: dict(trans='cut', amb='room', sfx=[(0.1, 'sting', -14), (0.5, 'tick', -17), (1.0, 'heartbeat', -17)]),
    2: dict(trans='zoom', amb='room', sfx=[(0.1, 'ping', -16), (0.6, 'tick', -17), (1.1, 'tick', -16)]),
    3: dict(trans='push', amb='room', sfx=[(0.1, 'tick', -17), (0.8, 'riser', -18), (1.3, 'ping', -17)]),
    4: dict(trans='whip', amb='room', sfx=[(0.1, 'whoosh', -16), (0.5, 'step', -16), (1.0, 'step', -16)]),
    5: dict(trans='cut', amb='traffic', sfx=[(0.1, 'heavy_step', -14), (0.7, 'impact', -14), (1.1, 'ping', -16)]),
    6: dict(trans='whip', amb='wind', sfx=[(0.05, 'wind', -16), (0.3, 'step', -16), (0.6, 'step', -16)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'nine','walker','deserts','bridges','miles','earth','lily','nine','game','jumps','catch','drop','hundredth','spin','never'})
