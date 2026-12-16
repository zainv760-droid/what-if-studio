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


def placeholder(i, env):
    def f(c):
        cam = c.cam(z=(1.0, 1.05), cx=(640, 640), cy=(470, 470))
        img = bg(c, env, cam, off=c.lt * 60)
        add_text('p07 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return f

CUTS = [(0, 1.4, 'night_road'), (1.4, 2.45, 'night_road'), (2.45, 3.77, 'night_road'), (3.77, 5.1, 'stage_front'), (5.1, 6.4, 'stage_front'), (6.4, 7.9, 'stage_front'), (7.9, 9.78, 'stage_front'), (9.78, 11.15, 'stage_front'), (11.15, 12.9, 'stage_front'), (12.9, 14.99, 'stage_front'), (14.99, 16.79, 'night_road'), (16.79, 18.42, 'stage_front'), (18.42, 20.06, 'night_road'), (20.06, 22.74, 'lawn_ring_dusk'), (22.74, 24.07, 'stage_front'), (24.07, 25.64, 'night_road'), (25.64, 27.27, 'night_road'), (27.27, 28.8, 'lawn_ring_dusk'), (28.8, 30.1, 'stage_front'), (30.1, 31.25, 'lawn_ring_dusk'), (31.25, 32.53, 'porch'), (32.53, 34.05, 'stage_front'), (34.05, 35.17, 'stage_front'), (35.17, 36.6, 'night_road'), (36.6, 38.09, 'night_road'), (38.09, 40.01, 'stage_front'), (40.01, 41.6, 'stage_front'), (41.6, 43.16, 'stage_front'), (43.16, 45.2, 'stage_front'), (45.2, 47.23, 'porch'), (47.23, 49.3, 'stage_front'), (49.3, 51.31, 'stage_front'), (51.31, 52.83, 'stage_front'), (52.83, TOTAL, 'night_road')]

REAL = {}

OPTS = {}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'sunset','anklet','four','bolt','shake','tips','screams','curve','toe','washing','facing','ten','sixteen','thousand','reaches','catch','stride'})
