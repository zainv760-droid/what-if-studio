"""envs_2 (envB): desert_day, desert_night, city_street_day, city_street_night, bridge_day, highway, mountain_pass, snow_road, rain_road.
Years-of-walking roads. Flat-vector demo2 look, colours BGR. Each env = mk_env(wall 470x2560, mid 480x2560 (black = transparent), floor 250x2560, lights 720x1280).
Registered in ENVS on import.  `python3 -m engine.extra.envs_2` writes references/envs-B.jpg (named grid)."""
from engine.core import *

_R = np.random.default_rng(77)
_INK = (30, 24, 34)


class _D:
    """drawing context: colours go through a tint (time/weather grade) and never pure black (mid layer = transparent on black)."""

    def __init__(s, a, mul=(1.0, 1.0, 1.0), add=(0, 0, 0)):
        s.a, s.mul, s.add = a, mul, add

    def c(s, col):
        if col is None: return None
        return tuple(int(max(6, min(255, col[i] * s.mul[i] + s.add[i]))) for i in range(3))

    def rect(s, x0, y0, x1, y1, col, ol=None, th=3):
        cv2.rectangle(s.a, (int(x0), int(y0)), (int(x1), int(y1)), s.c(col), -1)
        if ol is not None: cv2.rectangle(s.a, (int(x0), int(y0)), (int(x1), int(y1)), s.c(ol), th)

    def poly(s, pts, col, ol=None, th=3):
        p = np.array(pts, np.int32)
        cv2.fillPoly(s.a, [p], s.c(col), cv2.LINE_AA)
        if ol is not None: cv2.polylines(s.a, [p], True, s.c(ol), th, cv2.LINE_AA)

    def circ(s, x, y, r, col, ol=None, th=3):
        cv2.circle(s.a, (int(x), int(y)), int(r), s.c(col), -1, cv2.LINE_AA)
        if ol is not None: cv2.circle(s.a, (int(x), int(y)), int(r), s.c(ol), int(th), cv2.LINE_AA)

    def ell(s, cx, cy, ax, ay, col, ang=0, a0=0, a1=360, th=-1):
        cv2.ellipse(s.a, (int(cx), int(cy)), (int(ax), int(ay)), ang, a0, a1, s.c(col), th, cv2.LINE_AA)

    def ln(s, p, q, col, th=2):
        cv2.line(s.a, (int(p[0]), int(p[1])), (int(q[0]), int(q[1])), s.c(col), int(th), cv2.LINE_AA)


def _sky(stops):
    t = np.linspace(0, 1, HZ)
    out = np.zeros((HZ, 3), np.float32)
    for k in range(3):
        out[:, k] = np.interp(t, [p for p, _ in stops], [c[k] for _, c in stops])
    return np.repeat(out[:, None, :], TW, axis=1).astype(np.uint8)


def _band(d, y, amp, k, col, ph=0.0, bottom=HZ, ol=None):
    """seamless wavy hill band (integer k => tiles across TW)"""
    pts = [(x, y + amp * math.sin(2 * math.pi * k * x / TW + ph) + .4 * amp * math.sin(2 * math.pi * (2 * k + 1) * x / TW + ph * 2)) for x in range(0, TW + 8, 8)]
    d.poly(pts + [(TW, bottom), (0, bottom)], col)
    if ol is not None: cv2.polylines(d.a, [np.array(pts, np.int32)], False, d.c(ol), 3, cv2.LINE_AA)


def _bloom(img, pts, col, sigma):
    g = np.zeros_like(img)
    for x, y, r in pts: cv2.circle(g, (int(x), int(y)), int(r), col, -1)
    return cv2.add(img, cv2.GaussianBlur(g, (0, 0), sigma))


def _specks(a, n, cols, r=(1, 3), y0=0, d=None):
    for _ in range(n):
        c = cols[int(_R.integers(len(cols)))]
        cv2.circle(a, (int(_R.integers(0, a.shape[1])), int(_R.integers(y0, a.shape[0]))), int(_R.integers(*r)), d.c(c) if d else c, -1)


def _stars(a, n=240, ymax=300):
    for _ in range(n):
        cv2.circle(a, (int(_R.integers(0, TW)), int(_R.integers(4, ymax))), int(_R.integers(1, 3)), (236, 224, 204), -1, cv2.LINE_AA)


def _finish(wall, mid, floor, lights):
    return mk_env(wall, mid, floor, lights)


# ============================================================== DESERT (day / night)
def _cactus(d, x, base, s=1.0, col=(86, 156, 70), dk=(60, 120, 52)):
    d.rect(x - 16 * s, base - 150 * s, x + 16 * s, base, col, _INK, 3)
    d.circ(x, base - 150 * s, 16 * s, col, _INK, 3)
    d.rect(x - 16 * s, base - 150 * s, x - 6 * s, base, dk)
    # arms
    d.rect(x - 62 * s, base - 100 * s, x - 16 * s, base - 82 * s, col, _INK, 3); d.rect(x - 62 * s, base - 128 * s, x - 46 * s, base - 82 * s, col, _INK, 3)
    d.circ(x - 54 * s, base - 128 * s, 8 * s, col, _INK, 2)
    d.rect(x + 16 * s, base - 76 * s, x + 56 * s, base - 60 * s, col, _INK, 3); d.rect(x + 42 * s, base - 112 * s, x + 58 * s, base - 60 * s, col, _INK, 3)
    d.circ(x + 50 * s, base - 112 * s, 8 * s, col, _INK, 2)


def _mesa(d, x, w, h, col, top, base=HZ):
    pts = [(x - w, base), (x - w + 30, base - h * .55), (x - w * .8, base - h), (x + w * .8, base - h), (x + w - 30, base - h * .55), (x + w, base)]
    d.poly(pts, col, _INK, 3)
    d.poly([(x - w * .8, base - h), (x + w * .8, base - h), (x + w * .75, base - h + 18), (x - w * .75, base - h + 18)], top)
    for k in range(1, 4):
        yy = base - h + k * h * .22
        d.ln((x - w + 24 + k * 10, yy), (x + w - 24 - k * 10, yy), top, 3)


def _desert(night):
    if night:
        V = dict(mul=(0.40, 0.36, 0.46), add=(26, 14, 16), sky=[(0, (60, 24, 16)), (.55, (108, 58, 40)), (1, (150, 96, 70))])
    else:
        V = dict(mul=(1, 1, 1), add=(0, 0, 0), sky=[(0, (230, 170, 70)), (.5, (214, 210, 150)), (1, (190, 232, 250))])
    wall = _sky(V['sky']); d = _D(wall, V['mul'], V['add']); raw = _D(wall)
    if night:
        _stars(wall, 300, 320)
        raw.circ(1010, 120, 74, (150, 104, 86)); raw.circ(1010, 120, 50, (224, 238, 244)); raw.circ(994, 108, 9, (196, 212, 220)); raw.circ(1026, 134, 12, (196, 212, 220))
        # milky haze
        hz = np.zeros_like(wall); cv2.ellipse(hz, (700, 150), (520, 46), -12, 0, 360, (46, 30, 20), -1)
        wall[:] = cv2.add(wall, cv2.GaussianBlur(hz, (0, 0), 30))
    else:
        raw.circ(1030, 110, 96, (150, 220, 250)); raw.circ(1030, 110, 62, (96, 230, 255)); raw.circ(1030, 110, 44, (170, 248, 255))
        for k in range(12):
            a = k * math.pi / 6
            raw.ln((1030 + 110 * math.cos(a), 110 + 110 * math.sin(a)), (1030 + 150 * math.cos(a), 110 + 150 * math.sin(a)), (110, 226, 255), 4)
        for cx, cy, a, b in ((380, 150, 120, 14), (1700, 190, 150, 14), (2250, 110, 100, 12)):
            raw.ell(cx, cy, a, b, (250, 250, 252)); raw.ell(cx + 40, cy - 8, a * .5, b, (250, 250, 252))
    # far mesas + dunes
    for x, w, h in ((200, 190, 190), (760, 150, 130), (1560, 230, 210), (2200, 170, 150)):
        _mesa(d, x, w, h, (82, 112, 206), (118, 150, 236))
    _band(d, 414, 20, 3, (130, 186, 240), 0.6)
    _band(d, 440, 16, 5, (104, 160, 226), 2.0, ol=(70, 110, 180))
    # ---- mid layer: cacti, rocks, skull, signpost, dead tree
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid, V['mul'], V['add'])
    for x, s in ((300, 1.0), (1180, 0.8), (1660, 1.25), (2320, 0.9)):
        _cactus(m, x, HZ + 6, s)
    for x, w, h in ((620, 74, 46), (1000, 100, 60), (1960, 84, 44)):
        m.poly([(x - w, HZ + 8), (x - w * .7, HZ + 8 - h), (x - 10, HZ + 8 - h - 14), (x + w * .6, HZ + 8 - h + 8), (x + w, HZ + 8)], (92, 118, 170), _INK, 3)
        m.poly([(x - w * .7, HZ + 8 - h), (x - 10, HZ + 8 - h - 14), (x + 10, HZ + 8 - h + 6), (x - w * .4, HZ + 8 - h + 18)], (122, 152, 206))
    # dead tree
    m.poly([(842, HZ + 8), (850, HZ - 150), (868, HZ - 150), (876, HZ + 8)], (60, 84, 120), _INK, 3)
    for p, q in (((858, HZ - 140), (800, HZ - 200)), ((860, HZ - 120), (930, HZ - 190)), ((800, HZ - 200), (770, HZ - 214)), ((930, HZ - 190), (966, HZ - 196)), ((860, HZ - 90), (810, HZ - 124))):
        m.ln(p, q, (60, 84, 120), 9); m.ln(p, q, _INK, 2)
    # signpost
    m.rect(1400, HZ - 104, 1410, HZ + 8, (60, 84, 120), _INK, 2)
    m.poly([(1340, HZ - 120), (1452, HZ - 120), (1480, HZ - 100), (1452, HZ - 80), (1340, HZ - 80)], (96, 140, 196), _INK, 3)
    m.ln((1356, HZ - 100), (1440, HZ - 100), (50, 70, 110), 4)
    # skull
    m.ell(1840, HZ + 2, 22, 14, (226, 232, 236), 0); m.circ(1832, HZ - 2, 4, (60, 50, 60)); m.circ(1848, HZ - 2, 4, (60, 50, 60))
    # ---- floor: sand road w/ tire tracks + heat shimmer cracks
    ctx = _D(np.zeros((1, 1, 3), np.uint8), V['mul'], V['add'])
    floor = grad_img(FH, TW, ctx.c((140, 200, 244)), ctx.c((90, 148, 206)), 0.9)
    cv2.rectangle(floor, (0, 70), (TW, 230), ctx.c((110, 166, 220)), -1)
    cv2.rectangle(floor, (0, 70), (TW, 78), ctx.c((90, 140, 196)), -1)
    for y in (112, 168):
        for x in range(0, TW, 14): cv2.line(floor, (x, y), (x + 8, y + (x // 14) % 3 - 1), ctx.c((84, 130, 186)), 3)
    for x in range(0, TW, 340):
        pts = [(x, 140), (x + 26, 150), (x + 18, 168), (x + 52, 180)]
        cv2.polylines(floor, [np.array(pts, np.int32)], False, ctx.c((70, 110, 160)), 2, cv2.LINE_AA)
    _specks(floor, 900, [(160, 214, 250), (110, 160, 214), (80, 124, 180)], (1, 3), 8, ctx)
    for x, y in ((300, 24), (1100, 30), (1900, 20), (2380, 34)):
        cv2.ellipse(floor, (x, y), (30, 8), 0, 0, 360, ctx.c((96, 130, 160)), -1, cv2.LINE_AA)
    lights = np.zeros((H, W, 3), np.uint8)
    if night:
        lights = _bloom(lights, [(1010, 120, 200)], (36, 20, 14), 90)
    else:
        lights = _bloom(lights, [(1030, 110, 200), (900, 400, 220)], (20, 70, 110), 90)
    return _finish(wall, mid, floor, lights)


# >>> ENVS (each one is pushed on its own)
ENVS['desert_day'] = _desert(False)
ENVS['desert_night'] = _desert(True)

# ============================================================== contact sheet: references/envs-B.jpg
NAMES = ['desert_day', 'desert_night', 'city_street_day', 'city_street_night', 'bridge_day', 'highway', 'mountain_pass', 'snow_road', 'rain_road']


def _tile(n):
    from engine.extra.cast import put
    cam = Cam(1.0, W / 2, H / 2)
    begin_frame()
    img = background(cam, n, 0, 0, 0, 1.0, 1.0)
    for x, who in ((250, 'HERO_18'), (520, 'LILY_9')):
        shadow(img, cam, x, GY, 26, 5); put(img, cam, who, x, GY)
    return cv2.resize(finish(img, new_fx(), 0.0), (640, 360), interpolation=cv2.INTER_AREA)


def still(n, path=None):
    """full-size still of one env (for checking art): out/envB_<n>.png"""
    from engine.extra.cast import put
    cam = Cam(1.0, W / 2, H / 2); begin_frame()
    img = background(cam, n, 0, 0, 0, 1.0, 1.0)
    for x, who in ((250, 'HERO_18'), (520, 'LILY_9')):
        shadow(img, cam, x, GY, 26, 5); put(img, cam, who, x, GY)
    out = finish(img, new_fx(), 0.0)
    path = path or '/tmp/envB_%s.png' % n
    os.makedirs(os.path.dirname(path), exist_ok=True); cv2.imwrite(path, out)
    return path


def sheet(path=None):
    tiles = []
    for n in NAMES:
        if n not in ENVS: continue
        t = _tile(n)
        cv2.rectangle(t, (0, 0), (640, 32), (22, 20, 26), -1)
        cv2.putText(t, n, (12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.72, (255, 255, 255), 2, cv2.LINE_AA)
        cv2.rectangle(t, (0, 0), (639, 359), (22, 20, 26), 2)
        tiles.append(t)
    while len(tiles) % 3: tiles.append(np.full((360, 640, 3), 22, np.uint8))
    rows = [np.concatenate(tiles[i:i + 3], axis=1) for i in range(0, len(tiles), 3)]
    path = path or os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'references', 'envs-B.jpg'))
    cv2.imwrite(path, np.concatenate(rows, axis=0), [cv2.IMWRITE_JPEG_QUALITY, 88])
    return path


if __name__ == '__main__':
    print(sheet())
