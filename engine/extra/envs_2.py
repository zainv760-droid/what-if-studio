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


# ============================================================== CITY STREET (day / night)
def _building(d, x, w, h, col, win_lit, win_dark, lit_every=2, base=HZ, roof=None, seed=0, wcol=None):
    d.rect(x, base - h, x + w, base, col, _INK, 3)
    d.rect(x - 6, base - h - 10, x + w + 6, base - h, roof or tuple(int(c * .8) for c in col), _INK, 3)
    cols_n = max(2, int(w // 46)); rows_n = max(2, int((h - 70) // 52))
    for r in range(rows_n):
        for c in range(cols_n):
            wx = x + 16 + c * ((w - 32) / cols_n); wy = base - h + 22 + r * 52
            lit = ((r * 7 + c * 3 + seed) % lit_every == 0)
            d.rect(wx, wy, wx + 22, wy + 32, win_lit if lit else win_dark, _INK, 2)
            if wcol is not None: d.ln((wx + 11, wy), (wx + 11, wy + 32), wcol, 2)


def _street_lamp(d, x, top, lamp=(190, 240, 255)):
    d.rect(x - 5, top, x + 5, HZ + 10, (52, 46, 56), _INK, 2)
    d.rect(x - 5, top, x + 48, top + 8, (52, 46, 56), _INK, 2)
    d.poly([(x + 30, top + 8), (x + 62, top + 8), (x + 70, top + 24), (x + 24, top + 24)], (58, 52, 62), _INK, 2)
    d.ell(x + 47, top + 25, 20, 6, lamp)


def _car(d, x, base, col, s=1.0, flip=False):
    sg = -1 if flip else 1
    pts = [(0, 0), (0, -34), (30, -40), (52, -66), (130, -66), (160, -40), (205, -34), (205, 0)]
    d.poly([(x + (p[0] * s if not flip else 205 * s - p[0] * s), base + p[1] * s) for p in pts], col, _INK, 3)
    d.poly([(x + (p[0] * s if not flip else 205 * s - p[0] * s), base + p[1] * s) for p in [(60, -40), (70, -60), (122, -60), (140, -40)]], (210, 224, 236), _INK, 2)
    for wx in (42, 160):
        d.circ(x + wx * s, base, 18 * s, (44, 40, 48), _INK, 3); d.circ(x + wx * s, base, 8 * s, (150, 150, 160))


def _city(night):
    if night:
        V = dict(mul=(0.40, 0.36, 0.52), add=(30, 14, 26), sky=[(0, (60, 22, 18)), (.6, (96, 44, 52)), (1, (130, 80, 104))])
    else:
        V = dict(mul=(1, 1, 1), add=(0, 0, 0), sky=[(0, (236, 176, 96)), (.6, (248, 220, 170)), (1, (252, 244, 224))])
    wall = _sky(V['sky']); d = _D(wall, V['mul'], V['add']); raw = _D(wall)
    if night:
        _stars(wall, 90, 200)
        raw.circ(1120, 100, 46, (140, 110, 130)); raw.circ(1120, 100, 30, (220, 232, 240))
    else:
        for cx, cy, a, b in ((300, 120, 140, 18), (960, 80, 120, 16), (1700, 150, 160, 18), (2280, 100, 120, 14)):
            raw.ell(cx, cy, a, b, (254, 252, 250)); raw.ell(cx + 40, cy - 10, a * .5, b, (254, 252, 250))
    # far skyline
    far = (176, 150, 150) if not night else (80, 56, 70)
    x = 0
    k = 0
    while x < TW:
        w = int(_R.integers(90, 170)); h = int(_R.integers(150, 300))
        d.rect(x, HZ - h, x + w, HZ, far)
        if night:
            for r in range(h // 40):
                for c in range(w // 30):
                    if _R.random() < .35: raw.rect(x + 10 + c * 30, HZ - h + 12 + r * 40, x + 22 + c * 30, HZ - h + 26 + r * 40, (110, 210, 250))
        x += w + int(_R.integers(0, 24)); k += 1
    d.rect(1300, HZ - 372, 1316, HZ - 300, far); d.ln((1308, HZ - 372), (1308, HZ - 410), far, 4)   # antenna tower
    # near buildings
    pal = [(90, 80, 220), (96, 176, 238), (170, 190, 96), (178, 120, 120), (92, 120, 210), (210, 184, 100), (120, 140, 230), (100, 170, 120)]
    wl = (110, 226, 255) if night else (240, 236, 210)
    wd = (90, 60, 50) if night else (186, 150, 100)
    x = -20; i = 0
    while x < TW:
        w = int(_R.integers(150, 230)); h = int(_R.integers(200, 330)); col = pal[i % len(pal)]
        _building(d, x, w, h, col, wl if not night else wl, wd, 2 + (i % 2), HZ, seed=i)
        # raw lit glass at night
        i += 1; x += w + 6
    # raw glowing windows (night): redraw lit windows untinted
    if night:
        x = -20; i = 0
        _R2 = np.random.default_rng(3)
    # ---- mid layer: shop fronts, awning, lamps, traffic light, cars, hydrant, bin
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid, V['mul'], V['add']); mr = _D(mid)
    for sx, awn, sign in ((60, (60, 60, 220), 'CAFE'), (700, (80, 190, 240), 'SHOP'), (1500, (190, 150, 70), 'DINER'), (2060, (110, 190, 110), 'BAKERY')):
        m.rect(sx, HZ - 150, sx + 300, HZ + 8, (150, 140, 160), _INK, 3)
        m.rect(sx + 16, HZ - 100, sx + 190, HZ - 6, (230, 232, 200) if not night else (110, 200, 250), _INK, 3)
        m.rect(sx + 214, HZ - 100, sx + 276, HZ + 8, (96, 70, 60), _INK, 3); m.circ(sx + 266, HZ - 40, 4, (150, 210, 240))
        for k in range(6):
            col = awn if k % 2 == 0 else (250, 250, 250)
            m.poly([(sx - 10 + k * 53, HZ - 150), (sx + 43 + k * 53, HZ - 150), (sx + 49 + k * 53, HZ - 118), (sx - 16 + k * 53, HZ - 118)], col, _INK, 2)
        m.rect(sx + 60, HZ - 186, sx + 240, HZ - 154, (40, 36, 52), _INK, 3)
        cv2.putText(mid, sign, (sx + 78, HZ - 162), cv2.FONT_HERSHEY_SIMPLEX, 0.85, (60, 200, 255) if night else (200, 230, 255), 3, cv2.LINE_AA)
    for lx in (420, 1340, 1960): _street_lamp(m, lx, HZ - 210, (120, 230, 255) if night else (200, 240, 255))
    # traffic light
    tx = 1100
    m.rect(tx - 5, HZ - 150, tx + 5, HZ + 8, (52, 46, 56), _INK, 2); m.rect(tx - 20, HZ - 214, tx + 20, HZ - 146, (46, 42, 54), _INK, 3)
    for j, c in enumerate(((60, 60, 220), (70, 200, 240), (80, 210, 90))):
        dim = j != (0 if night else 2)
        mr.circ(tx, HZ - 196 + j * 20, 7, tuple(int(v * (.35 if dim else 1)) + 6 for v in c))
    _car(m, 860, HZ - 6, (60, 110, 230), 0.9)
    _car(m, 2300, HZ - 6, (200, 180, 70), 0.85, True)
    m.rect(1700, HZ - 60, 1730, HZ + 8, (60, 60, 214), _INK, 3); m.rect(1694, HZ - 68, 1736, HZ - 56, (74, 74, 228), _INK, 3)   # hydrant
    m.rect(1780, HZ - 54, 1850, HZ + 8, (110, 150, 80), _INK, 3); m.rect(1774, HZ - 62, 1856, HZ - 50, (96, 134, 68), _INK, 3)   # bin
    # ---- floor: pavement, curb, asphalt, crosswalk
    ctx = _D(np.zeros((1, 1, 3), np.uint8), V['mul'], V['add'])
    floor = grad_img(FH, TW, ctx.c((112, 108, 120)), ctx.c((66, 62, 74)), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 66), ctx.c((190, 190, 204)), -1)
    for x in range(0, TW, 150): cv2.line(floor, (x, 0), (x - 40, 66), ctx.c((140, 140, 156)), 3)
    cv2.rectangle(floor, (0, 66), (TW, 80), ctx.c((216, 216, 226)), -1); cv2.line(floor, (0, 80), (TW, 80), ctx.c((56, 54, 66)), 3)
    for x in range(0, TW, 240): cv2.rectangle(floor, (x, 196), (x + 120, 206), (70, 210, 246), -1)
    for x in range(1180, 1420, 36): cv2.rectangle(floor, (x, 80), (x + 22, 236), ctx.c((236, 236, 242)), -1)  # crosswalk
    _specks(floor, 800, [(90, 86, 100), (130, 126, 140), (60, 58, 70)], (1, 3), 90, ctx)
    if night:
        cv2.ellipse(floor, (520, 150), (120, 14), 0, 0, 360, (96, 64, 84), -1, cv2.LINE_AA); cv2.ellipse(floor, (500, 146), (50, 4), 0, 0, 360, (130, 190, 230), -1, cv2.LINE_AA)
    lights = np.zeros((H, W, 3), np.uint8)
    if night:
        lights = _bloom(lights, [(420 + 47, 260 + 25, 60), (1340 + 47, 260 + 25, 60), (640, 360, 120), (300, 300, 160)], (24, 62, 96), 46)
    else:
        lights = _bloom(lights, [(1120, 100, 140)], (16, 50, 80), 80)
    return _finish(wall, mid, floor, lights)


# ============================================================== BRIDGE (day): big red suspension bridge over the sea
def _gull(d, x, y, s=1.0, col=(250, 250, 252)):
    for sg in (-1, 1):
        pts = [(x, y)] + [(x + sg * i * 7 * s, y - 9 * s * math.sin(i * math.pi / 5) + i * 1.5 * s) for i in range(1, 6)]
        cv2.polylines(d.a, [np.array(pts, np.int32)], False, d.c(col), 3, cv2.LINE_AA)


def _bridge_day():
    wall = _sky([(0, (236, 150, 54)), (.5, (246, 200, 120)), (1, (252, 238, 206))]); d = _D(wall); raw = _D(wall)
    raw.circ(800, 110, 52, (170, 232, 255)); raw.circ(800, 110, 34, (120, 236, 255))
    for cx, cy, a, b in ((1030, 100, 150, 20), (1500, 160, 120, 16), (2100, 90, 170, 20), (80, 190, 110, 14)):
        raw.ell(cx, cy, a, b, (254, 252, 250)); raw.ell(cx + 46, cy - 12, a * .55, b, (254, 252, 250))
    for gx, gy, sc in ((600, 220, 1.2), (690, 250, 1.0), (1700, 200, 1.1), (1180, 150, 0.9)): _gull(raw, gx, gy, sc)
    # far shore (hazy city + hills) and the sea
    _band(d, 330, 14, 4, (200, 190, 170), 0.5)
    x = 40
    while x < TW:
        w = int(_R.integers(30, 60)); h = int(_R.integers(30, 90))
        d.rect(x, 340 - h, x + w, 345, (206, 182, 170)); x += w + int(_R.integers(2, 20))
    sea = grad_img(HZ - 345, TW, (200, 170, 70), (150, 110, 28), 1.0); wall[345:HZ] = sea
    for y in range(352, HZ - 36, 10):
        for x in range(int(_R.integers(0, 60)), TW, 90):
            xx = x + (y * 7) % 50; cv2.line(wall, (xx, y), (xx + 24, y), (240, 214, 150), 2, cv2.LINE_AA)
    for x, y in ((560, 378), (1480, 372), (2200, 380)):   # little sailboat
        d.poly([(x - 30, y), (x + 30, y), (x + 20, y + 12), (x - 20, y + 12)], (70, 70, 190), _INK, 2); d.poly([(x, y - 4), (x, y - 46), (x + 26, y - 4)], (250, 250, 252), _INK, 2)
    # ---- mid layer: three red towers, cables, hangers, railing
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid)
    RED, RED_D = (50, 74, 232), (36, 48, 176)
    DECK = HZ - 36
    for tx in (320, 1260, 2200):
        for lx in (tx - 56, tx + 30):
            m.rect(lx, 46, lx + 28, HZ + 8, RED, _INK, 3); m.rect(lx, 46, lx + 10, HZ + 8, RED_D)
        for by in (96, 190, 290):
            m.rect(tx - 56, by, tx + 58, by + 18, RED, _INK, 3)
        m.rect(tx - 64, 30, tx - 20, 52, RED, _INK, 3); m.rect(tx + 22, 30, tx + 66, 52, RED, _INK, 3)
    xs_t = [320, 1260, 2200, 320 + TW]
    for i in range(3):
        x0, x1 = xs_t[i], xs_t[i + 1]
        # catenary: tower top (y=52) sagging to DECK-70 in the middle
        pts = [(x0 + (x1 - x0) * u / 40, 52 + (DECK - 70 - 52) * (1 - (2 * u / 40 - 1) ** 2)) for u in range(41)]
        cv2.polylines(mid, [np.array(pts, np.int32)], False, _INK, 9, cv2.LINE_AA); cv2.polylines(mid, [np.array(pts, np.int32)], False, RED, 5, cv2.LINE_AA)
        for k, (hx, hy) in enumerate(pts):
            if k % 2 == 1 and 8 < k < 33: cv2.line(mid, (int(hx), int(hy)), (int(hx), DECK), RED_D, 2, cv2.LINE_AA)
    # deck + railing
    m.rect(0, DECK, TW, HZ + 8, (150, 150, 170), _INK, 3)
    m.rect(0, DECK, TW, DECK + 10, (190, 190, 206))
    for x in range(0, TW, 40): m.rect(x, DECK - 34, x + 6, DECK, (200, 200, 214), _INK, 1)
    m.rect(0, DECK - 36, TW, DECK - 28, (206, 206, 222), _INK, 2)
    # ---- floor: asphalt lane
    ctx = _D(np.zeros((1, 1, 3), np.uint8))
    floor = grad_img(FH, TW, (116, 112, 122), (70, 66, 78), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 22), (196, 196, 210), -1); cv2.line(floor, (0, 22), (TW, 22), (60, 58, 70), 3)
    for x in range(0, TW, 220): cv2.rectangle(floor, (x, 150), (x + 110, 160), (80, 214, 248), -1)
    for x in range(0, TW, 64): cv2.line(floor, (x, 22), (x - 8, 22 + 14), (150, 150, 164), 2)
    _specks(floor, 800, [(96, 92, 104), (136, 132, 144), (64, 60, 72)], (1, 3), 30, ctx)
    cv2.rectangle(floor, (0, 66), (TW, 74), (240, 240, 246), -1)
    lights = np.zeros((H, W, 3), np.uint8); lights = _bloom(lights, [(800, 110, 150)], (14, 48, 80), 80)
    return _finish(wall, mid, floor, lights)


# ============================================================== HIGHWAY: flat farmland, pink sunrise, sign gantry, pylons, truck
def _pylon(d, x, base, h, col=(70, 60, 80)):
    d.poly([(x - 26, base), (x - 5, base - h), (x + 5, base - h), (x + 26, base)], None if False else col, _INK, 2)
    d.poly([(x - 16, base - h * .38), (x + 16, base - h * .38), (x + 10, base - h * .5), (x - 10, base - h * .5)], (110, 96, 120))
    for yy, ww in ((h * .98, 54), (h * .8, 40)):
        d.ln((x - ww, base - yy), (x + ww, base - yy), col, 5)
        d.ln((x, base - h), (x - ww, base - yy), col, 3); d.ln((x, base - h), (x + ww, base - yy), col, 3)


def _truck(d, x, base, col, s=1.0):
    d.rect(x, base - 84 * s, x + 190 * s, base - 14 * s, (236, 236, 242), _INK, 3)                  # trailer
    d.rect(x + 8 * s, base - 62 * s, x + 182 * s, base - 54 * s, col)
    d.poly([(x + 196 * s, base - 14 * s), (x + 196 * s, base - 70 * s), (x + 236 * s, base - 70 * s), (x + 262 * s, base - 40 * s), (x + 262 * s, base - 14 * s)], col, _INK, 3)
    d.poly([(x + 204 * s, base - 64 * s), (x + 232 * s, base - 64 * s), (x + 250 * s, base - 42 * s), (x + 204 * s, base - 42 * s)], (220, 232, 242), _INK, 2)
    for wx in (30, 64, 96, 150, 226):
        d.circ(x + wx * s, base - 8 * s, 15 * s, (44, 40, 48), _INK, 3); d.circ(x + wx * s, base - 8 * s, 6 * s, (150, 150, 160))


def _highway():
    wall = _sky([(0, (120, 54, 84)), (.4, (160, 110, 226)), (.75, (150, 170, 254)), (1, (170, 220, 255))]); d = _D(wall); raw = _D(wall)
    raw.circ(1000, 392, 140, (150, 150, 250)); raw.circ(1000, 392, 88, (110, 190, 255)); raw.circ(1000, 392, 60, (170, 240, 255))
    for cx, cy, a, b in ((300, 130, 230, 12), (820, 210, 250, 14), (1500, 120, 190, 12), (1950, 220, 260, 14), (2400, 150, 180, 12)):
        raw.ell(cx, cy, a, b, (170, 130, 244)); raw.ell(cx + 40, cy + 12, a * .6, b * .8, (140, 110, 226))
    # farmland strips (green / gold) in perspective-ish bands
    wall[392:HZ] = grad_img(HZ - 392, TW, (120, 170, 120), (70, 130, 80), 1.0)
    for i, (y0, y1) in enumerate(((396, 410), (410, 428), (428, 450), (450, HZ))):
        col = (96, 190, 214) if i % 2 == 0 else (86, 160, 100)
        for x in range(0, TW, 260):
            d.poly([(x + i * 40, y0), (x + 180 + i * 40, y0), (x + 200 + i * 60, y1), (x + i * 60 - 10, y1)], col)
    _band(d, 390, 6, 6, (130, 110, 150), 1.0, bottom=402)
    for x in range(60, TW, 170):  # tree line
        r = int(_R.integers(10, 18)); d.circ(x, 396, r, (70, 120, 80))
    for x in (160, 620, 1560, 2060): _pylon(d, x, 404, 150)
    for x0, x1 in zip((160, 620, 1560, 2060, 160 + TW), (620, 1560, 2060, 160 + TW, 160 + TW)):
        pass
    for xa, xb in ((160, 620), (1560, 2060)):
        for yy, off in ((256, 0), (230, 0)):
            pts = [(xa + (xb - xa) * u / 20, yy + 30 * math.sin(math.pi * u / 20)) for u in range(21)]
            cv2.polylines(wall, [np.array(pts, np.int32)], False, d.c((70, 60, 80)), 2, cv2.LINE_AA)
    # ---- mid layer: overhead sign gantry, guardrail, billboard, truck, cones
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid)
    GREEN = (96, 140, 30)
    gx0, gx1 = 720, 1260
    for gx in (gx0, gx1): m.rect(gx - 10, 60, gx + 10, HZ + 8, (150, 150, 164), _INK, 3)
    m.rect(gx0, 70, gx1, 88, (150, 150, 164), _INK, 3)
    for bx, bw, t1, t2 in ((gx0 + 50, 300, 'EXIT 41', 'NORTH'), (gx0 + 380, 140, '', 'WEST')):
        m.rect(bx, 96, bx + bw, 216, GREEN, (250, 250, 252), 4)
        cv2.putText(mid, t1, (bx + 22, 150), cv2.FONT_HERSHEY_SIMPLEX, 1.0, (252, 252, 252), 3, cv2.LINE_AA)
        cv2.putText(mid, t2, (bx + 22, 196 if t1 else 170), cv2.FONT_HERSHEY_SIMPLEX, 0.9 if t1 else 0.8, (252, 252, 252), 3, cv2.LINE_AA)
        m.ln((bx + 40, 92), (bx + 40, 70), (150, 150, 164), 4); m.ln((bx + bw - 40, 92), (bx + bw - 40, 70), (150, 150, 164), 4)
    _truck(m, 300, HZ + 8, (60, 90, 220), 1.1)
    _truck(m, 2250, HZ + 8, (200, 150, 70), 0.9)
    # billboard
    m.rect(1500, 140, 1810, 262, (240, 214, 120), _INK, 4); m.rect(1646, 262, 1662, HZ + 8, (110, 100, 120), _INK, 3)
    m.rect(1518, 158, 1792, 244, (96, 170, 250), _INK, 3)
    m.circ(1590, 202, 22, (80, 220, 250)); m.poly([(1650, 244), (1692, 176), (1730, 244)], (110, 190, 110)); m.poly([(1700, 244), (1740, 198), (1780, 244)], (84, 160, 90))
    # guardrail (back of the road)
    m.rect(0, HZ - 22, TW, HZ - 12, (200, 200, 214), _INK, 2)
    for x in range(0, TW, 90): m.rect(x, HZ - 22, x + 8, HZ + 8, (160, 160, 176), _INK, 2)
    # ---- floor: 3 lanes
    ctx = _D(np.zeros((1, 1, 3), np.uint8))
    floor = grad_img(FH, TW, (104, 100, 112), (62, 58, 70), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 28), (150, 150, 164), -1); cv2.line(floor, (0, 28), (TW, 28), (50, 48, 60), 3)
    cv2.rectangle(floor, (0, 36), (TW, 44), (80, 214, 248), -1)
    for y in (104, 168):
        for x in range(0, TW, 230): cv2.rectangle(floor, (x, y), (x + 120, y + 9), (240, 240, 246), -1)
    cv2.rectangle(floor, (0, 230), (TW, 240), (240, 240, 246), -1)
    _specks(floor, 900, [(84, 80, 94), (130, 126, 140), (58, 54, 68)], (1, 3), 48, ctx)
    for x in (400, 1400, 2300): cv2.ellipse(floor, (x, 130), (90, 5), 0, 0, 360, (50, 48, 60), -1, cv2.LINE_AA)  # tire marks
    lights = np.zeros((H, W, 3), np.uint8); lights = _bloom(lights, [(1000, 392, 220), (1000, 420, 120)], (26, 70, 120), 90)
    return _finish(wall, mid, floor, lights)


# ============================================================== MOUNTAIN PASS: layered peaks, pines, cliff, waterfall, stone wall
def _peak(d, x, w, h, col, snow=None, base=HZ):
    top = (x, base - h)
    d.poly([(x - w, base), (x - w * .45, base - h * .62), (x - w * .15, base - h * .74), top, (x + w * .22, base - h * .7), (x + w * .5, base - h * .5), (x + w, base)], col)
    if snow is not None:
        d.poly([top, (x - w * .15, base - h * .74), (x - w * .32, base - h * .62), (x - w * .1, base - h * .66), (x, base - h * .56), (x + w * .12, base - h * .64), (x + w * .26, base - h * .6), (x + w * .22, base - h * .7)], snow)


def _pine(d, x, base, h, col=(60, 110, 54), dk=(40, 80, 40)):
    d.rect(x - 4, base - h * .18, x + 4, base, (40, 60, 90), _INK, 2)
    for i in range(4):
        yb = base - h * (.12 + i * .22); w = h * (.34 - i * .06)
        d.poly([(x - w, yb), (x + w, yb), (x, yb - h * .34)], col if i % 2 == 0 else dk, _INK, 2)


def _mountain_pass():
    wall = _sky([(0, (200, 120, 60)), (.5, (240, 190, 130)), (1, (250, 230, 200))]); d = _D(wall); raw = _D(wall)
    for cx, cy, a, b in ((420, 90, 190, 16), (1250, 150, 150, 14), (1900, 70, 200, 16), (2400, 160, 100, 12)):
        raw.ell(cx, cy, a, b, (254, 250, 246)); raw.ell(cx + 40, cy - 10, a * .5, b, (254, 250, 246))
    raw.circ(1600, 110, 44, (200, 240, 255)); raw.circ(1600, 110, 30, (150, 240, 255))
    for x, w, h, c in ((140, 330, 300, (170, 120, 120)), (820, 380, 340, (160, 110, 110)), (1500, 360, 280, (170, 124, 120)), (2200, 390, 330, (160, 110, 112))):
        _peak(d, x, w, h, c, (252, 248, 248))
    for x, w, h, c in ((480, 280, 200, (130, 90, 90)), (1180, 300, 220, (124, 84, 90)), (1850, 280, 190, (130, 90, 94)), (2480, 260, 210, (126, 88, 92))):
        _peak(d, x, w, h, c, None)
    _band(d, 420, 18, 4, (84, 112, 70), 0.3)
    for x in range(10, TW, 46): _pine(d, x, 440 + int(8 * math.sin(x / 70.0)), 60, (70, 120, 64), (50, 90, 50))
    # ---- mid layer: left cliff w/ waterfall, big pines, boulders, stone wall, wooden sign
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid)
    ROCK, ROCK_L, ROCK_D = (110, 120, 150), (150, 160, 190), (80, 88, 112)
    m.poly([(0, HZ + 8), (0, 40), (150, 20), (230, 110), (280, 200), (330, 300), (390, HZ + 8)], ROCK, _INK, 4)
    for a, b in (((40, 100), (120, 90)), ((60, 200), (190, 188)), ((90, 300), (250, 290)), ((30, 380), (300, 372))): m.ln(a, b, ROCK_D, 4)
    m.poly([(0, 40), (150, 20), (200, 80), (60, 100), (0, 90)], ROCK_L)
    # waterfall
    m.rect(176, 90, 206, 440, (255, 236, 200), None); m.rect(180, 90, 192, 440, (250, 250, 250))
    m.ell(192, 440, 44, 10, (255, 240, 220))
    # right-side rock + pine cluster
    m.poly([(1000, HZ + 8), (1030, 300), (1100, 230), (1160, 250), (1200, 340), (1260, HZ + 8)], ROCK, _INK, 4)
    m.poly([(1030, 300), (1100, 230), (1160, 250), (1130, 290), (1070, 280)], ROCK_L)
    for x, h in ((1330, 280), (1420, 220), (1860, 300), (1960, 240), (2380, 270)): _pine(m, x, HZ + 6, h)
    for x, w, h in ((620, 70, 44), (1640, 90, 54), (2140, 70, 40)):
        m.poly([(x - w, HZ + 8), (x - w * .6, HZ + 8 - h), (x + w * .2, HZ + 8 - h - 10), (x + w, HZ + 8)], ROCK, _INK, 3)
    # stone wall + sign
    for x in range(0, TW, 60): m.rect(x + 2, HZ - 36, x + 58, HZ + 8, (150, 156, 176) if (x // 60) % 2 else (130, 136, 158), _INK, 2)
    m.rect(780, HZ - 140, 792, HZ - 34, (52, 74, 110), _INK, 3); m.rect(730, HZ - 176, 842, HZ - 118, (84, 120, 176), _INK, 3)
    cv2.putText(mid, 'PASS', (752, HZ - 138), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (240, 240, 250), 3, cv2.LINE_AA)
    # ---- floor: gravel road, rocky verge
    ctx = _D(np.zeros((1, 1, 3), np.uint8))
    floor = grad_img(FH, TW, (128, 130, 144), (84, 86, 100), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 34), (90, 120, 100), -1)
    _specks(floor, 300, [(70, 110, 80), (100, 140, 110)], (1, 4), 0, ctx) if False else None
    for x in range(0, TW, 26): cv2.line(floor, (x, 34), (x + int(_R.integers(-5, 6)), 22), (70, 120, 80), 2, cv2.LINE_AA)
    cv2.rectangle(floor, (0, 34), (TW, 42), (150, 156, 170), -1)
    for x in range(0, TW, 280): cv2.rectangle(floor, (x, 150), (x + 130, 158), (170, 200, 220), -1)
    _specks(floor, 1500, [(100, 104, 120), (160, 164, 180), (70, 72, 88)], (1, 4), 46, ctx)
    for x in (300, 1100, 1900): cv2.ellipse(floor, (x, 190), (50, 9), 0, 0, 360, (96, 98, 112), -1, cv2.LINE_AA)
    lights = np.zeros((H, W, 3), np.uint8); lights = _bloom(lights, [(1600, 110, 170)], (20, 60, 90), 80)
    return _finish(wall, mid, floor, lights)


# ============================================================== SNOW ROAD: overcast, falling flakes, snowy pines, fence, warm lamp
def _snow_pine(d, x, base, h):
    d.rect(x - 5, base - h * .16, x + 5, base, (50, 56, 84), _INK, 2)
    for i in range(4):
        yb = base - h * (.10 + i * .21); w = h * (.36 - i * .07)
        d.poly([(x - w, yb), (x + w, yb), (x, yb - h * .36)], (86, 120, 70) if i % 2 == 0 else (66, 100, 56), _INK, 2)
        d.poly([(x - w * .78, yb - h * .05), (x + w * .78, yb - h * .05), (x + w * .5, yb - h * .12), (x, yb - h * .34), (x - w * .5, yb - h * .12)], (252, 248, 244))


def _snow_road():
    wall = _sky([(0, (190, 160, 140)), (.5, (226, 208, 196)), (1, (248, 240, 234))]); d = _D(wall); raw = _D(wall)
    for cx, cy, a, b in ((300, 90, 300, 40), (900, 140, 340, 44), (1560, 80, 320, 40), (2100, 150, 300, 40), (2500, 90, 260, 36)):
        raw.ell(cx, cy, a, b, (218, 204, 196)); raw.ell(cx + 80, cy - 20, a * .6, b, (232, 220, 212))
    raw.circ(1180, 170, 40, (244, 240, 236))                       # pale sun behind the cloud
    _band(d, 330, 30, 3, (236, 226, 216), 0.6, ol=(200, 186, 176))
    _band(d, 392, 22, 5, (248, 242, 236), 2.1, ol=(210, 196, 186))
    for x in range(40, TW, 90):
        _snow_pine(d, x, 436 + int(6 * math.sin(x / 50.0)), 74)
    _band(d, 448, 10, 7, (252, 248, 244), 1.2)
    # ---- mid layer
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid)
    for x, h in ((140, 300), (240, 230), (860, 280), (1500, 320), (1610, 240), (2260, 290)): _snow_pine(m, x, HZ + 4, h)
    # fence with snow caps
    for x in range(0, TW, 120):
        m.rect(x, HZ - 70, x + 12, HZ + 6, (60, 80, 120), _INK, 2); m.rect(x - 2, HZ - 78, x + 14, HZ - 68, (252, 248, 244))
    m.rect(0, HZ - 56, TW, HZ - 48, (70, 92, 132), _INK, 2); m.rect(0, HZ - 34, TW, HZ - 26, (70, 92, 132), _INK, 2)
    m.rect(0, HZ - 60, TW, HZ - 56, (252, 248, 244))
    # lamp post with warm glow + cap of snow
    m.rect(1030, HZ - 230, 1040, HZ + 6, (56, 50, 62), _INK, 2); m.rect(1010, HZ - 262, 1060, HZ - 230, (56, 50, 62), _INK, 3)
    m.rect(1016, HZ - 256, 1054, HZ - 236, (120, 220, 255), None); m.rect(1006, HZ - 272, 1064, HZ - 262, (252, 248, 244))
    # snowman
    m.circ(1760, HZ - 22, 34, (252, 248, 244), _INK, 3); m.circ(1760, HZ - 70, 26, (252, 248, 244), _INK, 3); m.circ(1760, HZ - 104, 19, (252, 248, 244), _INK, 3)
    m.poly([(1760, HZ - 104), (1790, HZ - 100), (1760, HZ - 96)], (60, 140, 250), _INK, 2); m.circ(1753, HZ - 110, 3, (50, 44, 56)); m.circ(1767, HZ - 110, 3, (50, 44, 56))
    m.rect(1744, HZ - 134, 1776, HZ - 120, (60, 60, 200), _INK, 2); m.rect(1736, HZ - 122, 1784, HZ - 118, (60, 60, 200), _INK, 2)
    # ---- floor: slush road, snow banks, tire tracks
    floor = grad_img(FH, TW, (246, 240, 236), (214, 204, 200), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 26), (252, 248, 244), -1); cv2.line(floor, (0, 26), (TW, 26), (186, 176, 172), 3)
    cv2.rectangle(floor, (0, 54), (TW, 232), (176, 166, 164), -1); cv2.rectangle(floor, (0, 54), (TW, 62), (212, 204, 200), -1)
    for y in (96, 120, 168, 192):
        for x in range(0, TW, 20): cv2.line(floor, (x, y), (x + 14, y + (x // 20) % 3 - 1), (140, 130, 130), 3)
    for x in range(0, TW, 260): cv2.rectangle(floor, (x, 144), (x + 90, 150), (190, 200, 210), -1)
    _specks(floor, 700, [(252, 248, 246), (204, 194, 192)], (1, 3), 60, None)
    for x in range(40, TW, 150): cv2.ellipse(floor, (x, 238), (50, 9), 0, 0, 360, (252, 248, 244), -1, cv2.LINE_AA)
    lights = np.zeros((H, W, 3), np.uint8)
    lights = _bloom(lights, [(1050, 340, 120), (1050, 340, 50)], (22, 70, 100), 50)
    # falling flakes (baked into the wall + mid so the still reads as snowfall)
    for _ in range(420):
        x = int(_R.integers(0, TW)); y = int(_R.integers(0, HZ)); r = int(_R.integers(2, 5))
        cv2.circle(wall, (x, y), r, (255, 254, 252), -1, cv2.LINE_AA)
    return _finish(wall, mid, floor, lights)


# ============================================================== RAIN ROAD: storm sky, lightning, wet road, gas station, poles
def _rain_tree(d, x, base, s=1.0):
    d.poly([(x - 8 * s, base), (x - 4 * s, base - 120 * s), (x + 6 * s, base - 120 * s), (x + 10 * s, base)], (44, 52, 70), _INK, 2)
    for dx, dy, r in ((0, -150, 50), (-40, -120, 38), (42, -122, 38), (-10, -186, 34)):
        d.circ(x + dx * s, base + dy * s, r * s, (70, 100, 70), _INK, 2)
    d.circ(x - 14 * s, base - 160 * s, 24 * s, (92, 126, 88))


def _rain_road():
    wall = _sky([(0, (74, 66, 56)), (.5, (112, 104, 88)), (1, (150, 142, 120))]); d = _D(wall); raw = _D(wall)
    for cx, cy, a, b in ((260, 70, 330, 50), (860, 110, 360, 56), (1500, 60, 340, 52), (2080, 120, 330, 52), (2500, 70, 280, 48)):
        raw.ell(cx, cy, a, b, (92, 84, 72)); raw.ell(cx + 80, cy + 26, a * .7, b * .8, (112, 104, 92))
    # lightning bolt + flash glow
    bolt = [(1000, 0), (968, 96), (1004, 104), (950, 214), (1012, 196), (930, 330)]
    cv2.polylines(wall, [np.array(bolt, np.int32)], False, (230, 250, 255), 6, cv2.LINE_AA)
    g = np.zeros_like(wall); cv2.polylines(g, [np.array(bolt, np.int32)], False, (120, 90, 60), 18, cv2.LINE_AA)
    wall[:] = cv2.add(wall, cv2.GaussianBlur(g, (0, 0), 22))
    _band(d, 380, 24, 3, (92, 112, 100), 0.8); _band(d, 424, 16, 5, (70, 96, 78), 2.0, ol=(48, 66, 56))
    for x in range(20, TW, 60): d.circ(x, 432 + int(8 * math.sin(x / 40.0)), int(_R.integers(14, 24)), (60, 86, 66))
    # ---- mid layer: gas station (lit canopy), utility poles + wires, trees, bus sign
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); m = _D(mid); mr = _D(mid)
    for x, sc in ((120, 1.0), (2300, 1.1), (1750, .9)): _rain_tree(m, x, HZ + 6, sc)
    # gas station
    sx = 560
    m.rect(sx, HZ - 134, sx + 360, HZ - 100, (60, 60, 200), _INK, 3); m.rect(sx, HZ - 108, sx + 360, HZ - 100, (250, 250, 252))
    cv2.putText(mid, 'GAS', (sx + 138, HZ - 112), cv2.FONT_HERSHEY_SIMPLEX, 0.8, (252, 252, 252), 3, cv2.LINE_AA)
    for px in (sx + 20, sx + 330): m.rect(px, HZ - 100, px + 14, HZ + 8, (190, 190, 204), _INK, 3)
    mr.rect(sx + 30, HZ - 99, sx + 330, HZ - 92, (170, 240, 255))
    for px in (sx + 90, sx + 220):
        m.rect(px, HZ - 74, px + 34, HZ + 6, (210, 210, 222), _INK, 3); m.rect(px + 5, HZ - 66, px + 29, HZ - 46, (110, 220, 250), _INK, 2)
        m.rect(px + 34, HZ - 58, px + 50, HZ - 54, (40, 40, 52))
    m.rect(sx + 292, HZ - 220, sx + 306, HZ - 134, (150, 150, 164), _INK, 2); m.rect(sx + 270, HZ - 252, sx + 330, HZ - 218, (60, 60, 200), _INK, 3)
    cv2.putText(mid, 'OPEN', (sx + 274, HZ - 228), cv2.FONT_HERSHEY_SIMPLEX, 0.5, (252, 252, 252), 2, cv2.LINE_AA)
    # utility poles
    for x in (260, 1180, 1520, 2060):
        m.rect(x - 7, HZ - 300, x + 7, HZ + 8, (64, 80, 110), _INK, 3); m.rect(x - 46, HZ - 280, x + 46, HZ - 270, (64, 80, 110), _INK, 2); m.rect(x - 34, HZ - 244, x + 34, HZ - 236, (64, 80, 110), _INK, 2)
    for xa, xb in ((260, 1180), (1180, 1520), (1520, 2060)):
        for yy in (-275, -240):
            pts = [(xa + (xb - xa) * u / 20, HZ + yy + 28 * math.sin(math.pi * u / 20)) for u in range(21)]
            cv2.polylines(mid, [np.array(pts, np.int32)], False, _INK, 2, cv2.LINE_AA)
    # bus stop sign
    m.rect(1000, HZ - 150, 1010, HZ + 8, (150, 150, 164), _INK, 2); m.rect(978, HZ - 190, 1034, HZ - 140, (60, 190, 240), _INK, 3); cv2.putText(mid, 'BUS', (984, HZ - 156), cv2.FONT_HERSHEY_SIMPLEX, 0.6, (50, 40, 50), 2, cv2.LINE_AA)
    # ---- floor: wet asphalt with puddle reflections
    floor = grad_img(FH, TW, (84, 80, 82), (46, 44, 52), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 30), (110, 116, 120), -1); cv2.line(floor, (0, 30), (TW, 30), (40, 40, 50), 3)
    for x in range(0, TW, 250): cv2.rectangle(floor, (x, 160), (x + 110, 168), (110, 200, 226), -1)
    cv2.rectangle(floor, (0, 238), (TW, 244), (200, 200, 210), -1)
    _specks(floor, 400, [(70, 68, 76), (100, 98, 106)], (1, 3), 36, None)
    for x, y, a in ((300, 110, 120), (900, 190, 150), (1500, 120, 130), (2150, 200, 140)):
        cv2.ellipse(floor, (x, y), (a, 16), 0, 0, 360, (96, 86, 78), -1, cv2.LINE_AA); cv2.ellipse(floor, (x - a // 3, y - 3), (a // 2, 5), 0, 0, 360, (150, 190, 214), -1, cv2.LINE_AA)
        for k in range(3): cv2.ellipse(floor, (x + k * 34 - 30, y), (14 + k * 4, 4), 0, 0, 360, (140, 130, 120), 1, cv2.LINE_AA)
    # warm reflection of the canopy on the wet road
    gl = np.zeros_like(floor); cv2.rectangle(gl, (620, 44), (880, 86), (40, 70, 80), -1)
    floor[:] = cv2.add(floor, cv2.GaussianBlur(gl, (0, 0), 14))
    lights = np.zeros((H, W, 3), np.uint8)
    lights = _bloom(lights, [(720, 370, 150), (1000, 110, 160)], (30, 84, 112), 56)
    # rain streaks (baked: wall + mid so the still reads as heavy rain)
    for img, hh in ((wall, HZ), (floor, FH)):
        for _ in range(900 if img is wall else 360):
            x = int(_R.integers(0, TW)); y = int(_R.integers(0, hh)); L = int(_R.integers(14, 30))
            cv2.line(img, (x, y), (x - L // 3, y + L), (206, 196, 180), 1, cv2.LINE_AA)
    return _finish(wall, mid, floor, lights)


# >>> ENVS (each one is pushed on its own)
ENVS['desert_day'] = _desert(False)
ENVS['desert_night'] = _desert(True)
ENVS['city_street_day'] = _city(False)
ENVS['city_street_night'] = _city(True)
ENVS['bridge_day'] = _bridge_day()
ENVS['highway'] = _highway()
ENVS['mountain_pass'] = _mountain_pass()
ENVS['snow_road'] = _snow_road()
ENVS['rain_road'] = _rain_road()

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
