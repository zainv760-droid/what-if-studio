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

# ---------------------------------------------------------------- 7-12 (step 5)
import importlib.util as _ilu
_sp = _ilu.spec_from_file_location('p02_props', os.path.join(HERE, 'props.py'))
p02_props = _ilu.module_from_spec(_sp); _sp.loader.exec_module(p02_props)
fingers = p02_props.fingers

def blur_fg(img, draw, k=41):
    """draw(img2) paints a foreground on a copy; it is blurred and composited (out-of-focus passer-by)."""
    fg = img.copy(); draw(fg)
    m = (cv2.absdiff(fg, img).sum(axis=2) > 0).astype(np.float32)
    m = cv2.GaussianBlur(m, (k, k), 0)[..., None]
    fgb = cv2.GaussianBlur(fg, (k, k), 0).astype(np.float32)
    return (img.astype(np.float32) * (1 - m) + fgb * m).astype(np.uint8)

def s07(c):   # 9.4-11.6 "When are you going to stop and hug me?" Lily's face, his legs blur through
    cam = c.cam(z=(2.7, 2.95), cx=(640, 650), cy=(GY - 100, GY - 108))
    img = bg(c, 'lawn_ring_day', cam)
    p = open_arms(c.t, run=False)
    p['tilt'] = -.05 + .03 * math.sin(c.lt * 9)   # head bobs with each word
    lily(c, img, cam, 640, p=p, face='worry', flip=True)
    k = sm(.9, 2.0, c.lt)
    cam3 = Cam(3.2, 640, GY - 70)
    def fg(im):
        hero(c, im, cam3, 380 + 520 * k, sh=False, face='strain')
    return blur_fg(img, fg) if 0 < k < 1 else img

def s08(c):   # 11.6-13.1 "Ten years, Lil." he walks on, head turned down to her
    cam = c.cam(z=(1.25, 1.4), cx=(660, 700), cy=(450, 445))
    img = bg(c, 'porch', cam, off=c.lt * 40)
    lily(c, img, cam, 900, flip=True, face='worry', p=pose_stand(c.t))
    p = walk_steady(c.t, lean=.06)
    p['tilt'] = .20
    hero(c, img, cam, 560 + 40 * c.u, p=p, face='worry')
    chip(c, '10 YEARS', pos=(640, 110), size=92, anim='pop', t0=0.2)
    return img

def s09(c):   # 13.1-14.6 she counts on her fingers: 1..10, faster each time
    cam = c.cam(z=(1.0, 1.06), cx=(640, 640), cy=(400, 400))
    img = bg(c, 'garden', cam)
    cv2.GaussianBlur(img, (0, 0), 14, dst=img)
    img[:] = (img * .72).astype(np.uint8)
    ticks = [.10 + .115 * k for k in range(10)]
    n = sum(1 for tk in ticks if c.lt >= tk)
    fingers(img, cam, 640, 440, n, s=1.55, t=c.t)
    for k, tk in enumerate(ticks, 1):
        nxt = ticks[k] if k < 10 else c.dur
        chip(c, str(k), pos=(640, 150), size=120, anim='pop', t0=tk, t1=nxt)
    return img

def s10(c):   # 14.6-16.0 she runs out of fingers: hands up, stares, shoulders sag
    cam = c.cam(z=(2.3, 2.2), cx=(640, 640), cy=(GY - 85, GY - 85))
    img = bg(c, 'street_am', cam)
    k = sm(.75, 1.3, c.lt)
    p = pose_stand(c.t, lerp(.03, .16, k))
    a = lerp(1.85, .25, k)
    p['aa'] = [a, a + .1]; p['ab'] = [a + .35, a + .4]
    p['tilt'] = lerp(0, .24, k)
    lily(c, img, cam, 640, p=p, face='worry', flip=False)
    return img

def s11(c):   # 16.0-17.3 Hour ten: small hero, new road
    cam = c.cam(z=(1.0, 1.12), cx=(640, 660), cy=(470, 465))
    img = bg(c, 'city_street_day', cam, off=c.lt * 110)
    hero(c, img, cam, 520 + 60 * c.u, face='strain')
    chip(c, 'HOUR 10', pos=(640, 100), size=96, anim='pop', t0=0.12)
    return img

def s12(c):   # 17.3-18.9 socks wet: a dark stain creeps up from both ankles
    cam = c.cam(z=(2.6, 2.9), cx=(640, 650), cy=(GY - 70, GY - 70))
    img = bg(c, 'bridge_day', cam, off=c.lt * 70)
    info = hero(c, img, cam, 640, p=walk_steady(c.t), face='strain')
    k = sm(.1, 1.3, c.lt)
    for a in info['ankles']:
        q = cam.p(a[0], a[1] - 12 - 8 * k)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(10 * cam.z), int((5 + 10 * k) * cam.z)),
                    0, 0, 360, (88, 76, 62), -1, cv2.LINE_AA)
        img[:] = cv2.addWeighted(ov, .7, img, .3, 0)
    return img

# ---------------------------------------------------------------- 13-37: placeholders (coded in steps 5-9)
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
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12}

# per-shot opts (trans / ambience / hand-timed sfx). Shots 1-6 here; later shots filled in with their code.
OPTS = {
    1: dict(trans='cut', amb='wind', sfx=[(0.25, 'heavy_step', -15), (0.7, 'heavy_step', -15), (1.15, 'clank', -17)]),
    2: dict(trans='cut', amb='wind', sfx=[(0.3, 'heavy_step', -15), (0.85, 'heavy_step', -15), (1.4, 'heavy_step', -15)]),
    3: dict(trans='whip', amb='wind', sfx=[(0.2, 'step', -18), (0.6, 'step', -18), (1.0, 'step', -18), (1.4, 'step', -18)]),
    4: dict(trans='zoom', amb='wind', sfx=[(0.1, 'swell', -22), (0.5, 'step', -18)]),
    5: dict(trans='whip', amb='birds', sfx=[(0.2, 'heavy_step', -15), (0.7, 'heavy_step', -15), (1.2, 'tick', -17)]),
    6: dict(trans='cut', amb='birds', sfx=[(0.3, 'swell', -22), (1.1, 'ping', -19)]),
    7: dict(trans='cut', amb='wind', sfx=[(0.2, 'swell', -24), (1.0, 'heavy_step', -13), (1.5, 'heavy_step', -13)]),
    8: dict(trans='push', amb='birds', sfx=[(0.2, 'ping', -16), (0.3, 'heavy_step', -15), (0.8, 'heavy_step', -15), (1.2, 'heavy_step', -15)]),
    9: dict(trans='cut', amb='birds', sfx=[(.10 + .115 * k, 'tick', -15 + k // 3) for k in range(10)]),
    10: dict(trans='cut', amb='birds', sfx=[(0.05, 'gasp', -17), (0.8, 'swell', -22)]),
    11: dict(trans='whip', amb='traffic', sfx=[(0.12, 'ping', -16), (0.3, 'heavy_step', -15), (0.8, 'heavy_step', -15), (1.2, 'tick', -17)]),
    12: dict(trans='cut', amb='wind', sfx=[(0.2, 'heavy_step', -14), (0.7, 'heavy_step', -14), (1.2, 'heavy_step', -14)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'fingers', 'water', 'mailbox', 'ring', 'fracture'})
