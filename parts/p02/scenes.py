"""p02: "Hour ten" -> the mailbox -> rope + oak + ring -> calories, sandwiches -> march fracture. 37 shots cut on words.json.
Hero 18 (HERO_18W, anklet on, legs never stop) / Lily 6 (LILY_6). Shots 1-6 coded; 7-37 are labelled placeholders (steps 5-9)."""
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

def lily(c, img, cam, x, p=None, face='worry', flip=True, s=None, sh=True):
    who = spec(LILY_6, s=s) if s else LILY_6
    if sh:
        shadow(img, cam, x, GY + 2, 40 * (s or .62) / .62, 7)
    return put(img, cam, who, x, GY, p or open_arms(c.t, run=False), face, flip=flip, t=c.t)

def footprints(img, cam, pts, col=(40, 48, 66), r=15):
    """pts = [(x, y)] world points; small oval prints (alternating left/right)."""
    for i, (x, y) in enumerate(pts):
        dy = 5 if i % 2 else -5
        q = cam.p(x, y + dy)
        cv2.ellipse(img, (int(q[0]), int(q[1])), (max(3, int(r * cam.z)), max(2, int(r * .5 * cam.z))),
                    0, 0, 360, col, -1, cv2.LINE_AA)

def arc_pts(a0, a1, n, x0=140, x1=1140, y0=GY + 34, bulge=90):
    """footprints on a lazy half-circle: runs left->right and curves back (bulge = how far it swings down/up)."""
    out = []
    for k in range(n):
        a = lerp(a0, a1, k / max(1, n - 1))
        out.append((x0 + (x1 - x0) * a, y0 - bulge * math.sin(math.pi * a) * .55))
    return out

# ---------------------------------------------------------------- 1-6: the slow turn, her arms still open
def s01(c):   # 0.0-1.5 You walk past her.
    cam = c.cam(z=(1.0, 1.08), cx=(640, 700), cy=(470, 465))
    img = bg(c, 'lawn_ring_day', cam)
    x = 300 + 600 * c.u
    lily(c, img, cam, 760, flip=(x < 760))
    hero(c, img, cam, x, face='strain')
    return img

def s02(c):   # 1.5-3.5 only a few degrees of turn, legs still marching
    cam = c.cam(z=(1.6, 1.8), cx=(640, 650), cy=(478, 478))
    img = bg(c, 'street_am', cam, off=c.lt * 8)
    lean = .12 - .20 * sm(.2, 1.9, c.lt)
    p = walk_steady(c.t, lean=lean)
    p['tilt'] = -.10 * sm(.2, 1.9, c.lt)
    hero(c, img, cam, 640 + 12 * math.sin(c.lt * 1.6), p=p, face='strain', flip=(c.lt > 1.2))
    return img

def s03(c):   # 3.5-5.0 wide, lazy: tiny hero, the arc starts to print itself
    cam = Cam(1.0, W / 2, H / 2)
    img = walk_land(c.lt, season=1.0, tod=.25)
    n = 6 + int(16 * c.u)
    pts = arc_pts(0, .5 * (.25 + .75 * c.u) / 1.0, n, x0=140, x1=1140, bulge=110)
    footprints(img, cam, pts[:-1], r=16)
    hx, hy = pts[-1]
    hero(c, img, cam, hx, face='strain', s=.5)
    return img

def s04(c):   # 5.0-6.0 pull back: the arc swings right round the garden
    cam = c.cam(z=(1.45, .95), cx=(640, 640), cy=(480, 450))
    img = bg(c, 'garden', cam)
    pts = arc_pts(0, 1.0, 34, x0=180, x1=1100, bulge=170)
    k = 18 + int(16 * sm(0, .9, c.lt))
    footprints(img, cam, pts[:k - 1], col=(70, 112, 150), r=15)
    hx, hy = pts[k - 1]
    hero(c, img, cam, hx, face='strain', flip=True, s=.8)
    return img

def s05(c):   # 6.0-7.5 he comes back around; Lily is tiny and has not moved
    cam = c.cam(z=(1.05, 1.15), cx=(760, 560), cy=(470, 465))
    img = bg(c, 'porch_side', cam, off=c.lt * 6)
    lily(c, img, cam, 380, s=.42, flip=False)
    hero(c, img, cam, 1320 - 520 * c.u, face='strain', flip=True)
    return img

def s06(c):   # 7.5-9.4 her arms are still open: close, trembling, a leaf lands
    cam = c.cam(z=(2.1, 2.3), cx=(640, 650), cy=(GY - 85, GY - 100))
    img = bg(c, 'yard', cam)
    p = open_arms(c.t, run=False)
    w = .05 * math.sin(c.lt * 17)
    p['aa'] = [p['aa'][0] + w, p['aa'][1] - w]
    info = lily(c, img, cam, 640, p=p, face='worry', flip=True)
    k = sm(.2, 1.5, c.lt); ly = lerp(GY - 470, GY - 98, k); lx = 590 + 26 * (1 - k) * math.sin(c.lt * 5)
    q = cam.p(lx, ly)
    cv2.ellipse(img, (int(q[0]), int(q[1])), (int(14 * cam.z), int(6 * cam.z)),
                25 + 40 * math.sin(c.lt * 4), 0, 360, (40, 120, 70), -1, cv2.LINE_AA)
    return img

# ---------------------------------------------------------------- 7-37: placeholders (coded in steps 5-9)
def placeholder(i, env):
    def fn(c):
        cam = Cam(1.0, W / 2, H / 2)
        e = env if env in ENVS else 'lawn_ring_day'
        img = bg(c, e, cam)
        add_text('p02 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return fn

# (start, end, env of the shot) -- ALL 37 shots, cuts on words.json (SHOTLIST.md)
CUTS = [
    (0.0, 1.5, 'lawn_ring_day'), (1.5, 3.5, 'street_am'), (3.5, 5.0, 'walk_land'), (5.0, 6.0, 'garden'),
    (6.0, 7.5, 'porch_side'), (7.5, 9.4, 'yard'), (9.4, 11.6, 'lawn_ring_day'), (11.6, 13.1, 'porch'),
    (13.1, 14.6, 'garden'), (14.6, 16.0, 'street_am'), (16.0, 17.3, 'city_street_day'), (17.3, 18.9, 'bridge_day'),
    (18.9, 20.4, 'highway'), (20.4, 22.35, 'desert_day'), (22.35, 23.9, 'sunset_hill_road'), (23.9, 25.3, 'night_field'),
    (25.3, 27.4, 'night_town'), (27.4, 29.4, 'night_street'), (29.4, 31.2, 'mailbox_street'),
    (31.2, 32.5, 'dad_garage'), (32.5, 34.1, 'yard'), (34.1, 35.6, 'lawn_ring_day'), (35.6, 37.8, 'lawn_ring_night'),
    (37.8, 39.3, 'garden'), (39.3, 40.65, 'lawn_ring_dusk'), (40.65, 41.5, 'living_room'), (41.5, 43.4, 'street_am'),
    (43.4, 44.5, 'porch'), (44.5, 46.8, 'kitchen'), (46.8, 49.0, 'porch_side'), (49.0, 51.0, 'lawn_ring_day'),
    (51.0, 52.6, 'walk_land'), (52.6, 54.4, 'rain_road'), (54.4, 55.7, 'mountain_pass'), (55.7, 57.1, 'exam_room'),
    (57.1, 58.9, 'corridor'), (58.9, TOTAL, 'night_road'),
]
assert len(CUTS) == 37 and abs(CUTS[-1][1] - TOTAL) < 1e-6
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06}

# per-shot opts (trans / ambience / hand-timed sfx). Shots 1-6 here; later shots filled in with their code.
OPTS = {
    1: dict(trans='cut', amb='wind', sfx=[(0.25, 'heavy_step', -15), (0.7, 'heavy_step', -15), (1.15, 'clank', -17)]),
    2: dict(trans='cut', amb='wind', sfx=[(0.3, 'heavy_step', -15), (0.85, 'heavy_step', -15), (1.4, 'heavy_step', -15)]),
    3: dict(trans='whip', amb='wind', sfx=[(0.2, 'step', -18), (0.6, 'step', -18), (1.0, 'step', -18), (1.4, 'step', -18)]),
    4: dict(trans='zoom', amb='wind', sfx=[(0.1, 'swell', -22), (0.5, 'step', -18)]),
    5: dict(trans='whip', amb='birds', sfx=[(0.2, 'heavy_step', -15), (0.7, 'heavy_step', -15), (1.2, 'tick', -17)]),
    6: dict(trans='cut', amb='birds', sfx=[(0.3, 'swell', -22), (1.1, 'ping', -19)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'fingers', 'water', 'mailbox', 'ring', 'fracture'})
