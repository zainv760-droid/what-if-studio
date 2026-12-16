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
REAL = {}

OPTS = {}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'washing','machine','bone','alive','sponsors','crowd','cameras','tonight','pocket','alone','shadow','curtain','longest','sorry','spin','dumb'})
