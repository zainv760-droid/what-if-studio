"""envs_4 (envD): party_road, stage_front, sunset_hill_road, sunset_hill_close, stage_ruins_road, cake_stage  (story's last day, P7/P8).
Flat-vector demo2 look, colours BGR. Each env = mk_env(wall 470x2560, mid 480x2560 (black = transparent), floor 250x2560, lights 720x1280).
Registered in ENVS on import.  `python3 -m engine.extra.envs_4` writes references/envs-D.jpg (named grid).
Reuse with engine/extra/props.py: stage(), cake(), table(), balloons() are drawn on top by the part (scale check: still(name, props=('stage',) / ('cake',)))."""
from engine.core import *

_R = np.random.default_rng(404)
_INK = (30, 24, 34)
_HW = TW // 2   # drawn 1280 wide, tiled twice (seamless scrolling)
_PC = [(60, 60, 220), (200, 130, 60), (60, 200, 245), (90, 190, 90), (200, 90, 200), (240, 170, 60)]   # party colours BGR


class _D:
    """drawing context: colours never pure black (mid layer = transparent on black)."""

    def __init__(s, a): s.a = a

    def c(s, col):
        return None if col is None else tuple(int(max(6, min(255, v))) for v in col)

    def rect(s, x0, y0, x1, y1, col, ol=None, th=3):
        if col is not None: cv2.rectangle(s.a, (int(x0), int(y0)), (int(x1), int(y1)), s.c(col), -1)
        if ol is not None: cv2.rectangle(s.a, (int(x0), int(y0)), (int(x1), int(y1)), s.c(ol), th)

    def poly(s, pts, col, ol=None, th=3):
        p = np.array(pts, np.int32)
        if col is not None: cv2.fillPoly(s.a, [p], s.c(col), cv2.LINE_AA)
        if ol is not None: cv2.polylines(s.a, [p], True, s.c(ol), th, cv2.LINE_AA)

    def circ(s, x, y, r, col, ol=None, th=3):
        if col is not None: cv2.circle(s.a, (int(x), int(y)), int(r), s.c(col), -1, cv2.LINE_AA)
        if ol is not None: cv2.circle(s.a, (int(x), int(y)), int(r), s.c(ol), int(th), cv2.LINE_AA)

    def ell(s, cx, cy, ax, ay, col, ang=0, a0=0, a1=360, th=-1):
        cv2.ellipse(s.a, (int(cx), int(cy)), (int(ax), int(ay)), ang, a0, a1, s.c(col), th, cv2.LINE_AA)

    def ln(s, p, q, col, th=2):
        cv2.line(s.a, (int(p[0]), int(p[1])), (int(q[0]), int(q[1])), s.c(col), int(th), cv2.LINE_AA)


def _grad(h, w, top, bot, power=1.0):
    return grad_img(h, w, top, bot, power)


def _bloom(img, pts, col, sigma):
    g = np.zeros_like(img)
    for x, y, r in pts: cv2.circle(g, (int(x), int(y)), int(r), col, -1)
    return cv2.add(img, cv2.GaussianBlur(g, (0, 0), sigma))


def _cone(lights, x0, y0, x1a, x1b, y1, col):
    cv2.fillPoly(lights, [np.array([(x0 - 6, y0), (x0 + 6, y0), (x1b, y1), (x1a, y1)], np.int32)], col)


def _finish(wall, mid, floor, lights):
    tl = lambda a: np.concatenate([a, a], axis=1)
    return mk_env(tl(wall), tl(mid), tl(floor), lights)


def _hills(d, base, amp, k1, k2, col, ph=0.0, ol=None):
    pts = [(x, base + amp * math.sin(2 * math.pi * k1 * x / _HW + ph) + amp * .45 * math.sin(2 * math.pi * k2 * x / _HW + ph * 2 + 1)) for x in range(0, _HW + 8, 8)]
    d.poly(pts + [(_HW, HZ), (0, HZ)], col)
    return pts


def _tree(d, x, base, s=1.0, col=(80, 150, 70), dk=(60, 120, 56), trunk=(60, 84, 120)):
    d.rect(x - 9 * s, base - 80 * s, x + 9 * s, base, trunk, _INK, 3)
    for dx, dy, r in ((0, 140, 54), (-34, 110, 40), (34, 110, 40), (0, 96, 42)):
        d.circ(x + dx * s, base - dy * s, r * s, col, _INK, 3)
    d.circ(x + 14 * s, base - 150 * s, 24 * s, dk)


def _house(d, x, base, w, h, col, roof, win=(230, 240, 190), lit=False):
    d.rect(x - w // 2, base - h, x + w // 2, base, col, _INK, 3)
    d.poly([(x - w // 2 - 14, base - h + 2), (x, base - h - 54), (x + w // 2 + 14, base - h + 2)], roof, _INK, 3)
    for wx in (x - w // 4, x + w // 4):
        d.rect(wx - 13, base - h + 26, wx + 13, base - h + 56, (110, 220, 250) if lit else win, _INK, 2)
    d.rect(x - 11, base - 40, x + 11, base, (70, 90, 130), _INK, 2)


def _bunting(d, x0, x1, y, sag=30, n=14, cols=_PC, th=2):
    pts = [(x0 + (x1 - x0) * i / 40, y + sag * math.sin(math.pi * i / 40)) for i in range(41)]
    cv2.polylines(d.a, [np.array(pts, np.int32)], False, d.c((70, 70, 80)), th, cv2.LINE_AA)
    for i in range(n):
        u = (i + .5) / n; px = x0 + (x1 - x0) * u; py = y + sag * math.sin(math.pi * u)
        d.poly([(px - 11, py), (px + 11, py), (px, py + 26)], cols[i % len(cols)], _INK, 2)


def _bal(d, x, y, n=5, seed=0, s=1.0):
    r = np.random.default_rng(seed)
    for i in range(n):
        a = -math.pi / 2 + (i - (n - 1) / 2) * .36; L = r.uniform(70, 130) * s
        bx, by = x + L * math.cos(a), y + L * math.sin(a) - 12; col = _PC[(i + seed) % 6]
        d.ln((x, y), (bx, by + 28 * s), (80, 80, 90), 2)
        d.ell(bx, by, 22 * s, 27 * s, col); d.ell(bx, by, 22 * s, 27 * s, _INK, th=2)
        d.ell(bx - 7 * s, by - 9 * s, 4 * s, 8 * s, tuple(min(255, v + 90) for v in col))


def _ptable(d, x0, x1, ytop, h, st=0, legs=True):
    c0, c1 = [((60, 60, 220), (240, 240, 244)), ((200, 130, 60), (244, 240, 236)), ((60, 200, 245), (250, 250, 252))][st % 3]
    d.rect(x0, ytop, x1, ytop + h, c1, _INK, 3)
    for j in range(int((x1 - x0) / 26)):
        if (j + st) % 2 == 0: d.rect(x0 + j * 26, ytop + 2, min(x1 - 2, x0 + j * 26 + 24), ytop + h - 2, c0)
    d.rect(x0 - 4, ytop - 8, x1 + 4, ytop + 1, c1, _INK, 2)
    if legs:
        for lx in (x0 + 16, x1 - 16): d.rect(lx - 4, ytop + h, lx + 4, ytop + h + 40, (60, 84, 120), _INK, 2)
    for j, xx in enumerate(range(int(x0 + 40), int(x1 - 30), 70)):
        col = _PC[(j + st * 2) % 6]
        d.rect(xx, ytop - 30, xx + 14, ytop - 8, col, _INK, 2)
        d.ell(xx + 7, ytop - 8, 22, 5, (236, 236, 240)); d.ell(xx + 7, ytop - 8, 22, 5, _INK, th=2)


def _crowd(d, x0, x1, base, rows=1, sc=1.0, col=None, seed=3, dense=34):
    """small background stick extras (round head + coat body), different colours."""
    r = np.random.default_rng(seed)
    cols = [(150, 100, 70), (80, 140, 190), (100, 170, 110), (160, 90, 150), (90, 90, 170), (60, 150, 210), (170, 170, 175)]
    for row in range(rows):
        for x in range(int(x0) + int(r.integers(0, dense)), int(x1), dense):
            hh = (58 + int(r.integers(-6, 8))) * sc; xx = x + int(r.integers(-6, 7)); yb = base - row * 14 * sc
            c = col or cols[int(r.integers(0, len(cols)))]
            d.rect(xx - 9 * sc, yb - hh, xx + 9 * sc, yb, c, _INK, 2)
            d.circ(xx, yb - hh - 11 * sc, 11 * sc, (150, 190, 240) if col is None else col, _INK, 2)
            if r.random() < .35: d.ln((xx + 9 * sc, yb - hh + 8), (xx + 20 * sc, yb - hh - 14 * sc), _INK, 3)


def _asphalt(floor, edge=(190, 190, 196), dashes=True, top=(86, 92, 104), bot=(44, 48, 58), seed=5):
    floor[:] = _grad(FH, _HW, top, bot, 0.9)
    d = _D(floor)
    d.rect(0, 0, _HW, 16, (170, 172, 182), _INK, 2)            # far curb
    d.rect(0, 16, _HW, 26, (120, 124, 134))
    if dashes:
        for x in range(10, _HW, 160): d.rect(x, 168, x + 84, 178, (60, 215, 250), None)
    d.rect(0, FH - 14, _HW, FH, edge, None)
    r = np.random.default_rng(seed)
    for _ in range(300):
        x = int(r.integers(0, _HW)); y = int(r.integers(30, FH)); v = int(r.integers(60, 130))
        cv2.circle(floor, (x, y), 1, (v, v + 4, v + 12), -1)
    return d


def _confetti(d, n=160, seed=9, y0=24, y1=FH - 10):
    r = np.random.default_rng(seed)
    for _ in range(n):
        x = int(r.integers(0, _HW)); y = int(r.integers(y0, y1)); c = _PC[int(r.integers(0, 6))]
        d.rect(x, y, x + int(r.integers(3, 8)), y + int(r.integers(2, 4)), c)


def _sun(d, x, y, r, cols):
    for i, c in enumerate(cols): d.circ(x, y, r * (1 - i * .22), c)


# ============================================================== PARTY ROAD (afternoon, whole town at the birthday)
def _party_road():
    wall = _grad(HZ, _HW, (222, 170, 110), (170, 226, 252), 1.1)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = np.zeros((FH, _HW, 3), np.uint8)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    _sun(d, 1010, 250, 58, [(200, 240, 255), (225, 248, 255)])
    for cx, cy, a in ((200, 110, 120), (620, 70, 150), (1040, 120, 110)):
        d.ell(cx, cy, a, 20, (244, 246, 252)); d.ell(cx + 34, cy - 12, a // 2, 18, (252, 252, 255))
    _hills(d, 380, 22, 2, 5, (130, 170, 104), 0.5)
    # whole town: three rows of houses, church tower, clock
    for x, w, h, col, rf in ((70, 120, 130, (170, 200, 240), (66, 70, 150)), (230, 110, 170, (200, 220, 170), (80, 90, 120)),
                             (380, 130, 120, (170, 180, 230), (70, 80, 150)), (800, 120, 150, (150, 200, 240), (60, 60, 150)),
                             (950, 110, 125, (230, 210, 170), (80, 80, 130)), (1110, 130, 160, (190, 215, 175), (70, 80, 140)),
                             (1240, 100, 110, (200, 190, 235), (70, 70, 140))):
        _house(d, x, HZ - 6, w, h, col, rf)
    d.rect(560, 214, 650, HZ - 6, (190, 205, 225), _INK, 3)                 # clock tower
    d.poly([(550, 216), (605, 150), (660, 216)], (66, 70, 150), _INK, 3)
    d.circ(605, 262, 24, (250, 250, 252), _INK, 3); d.ln((605, 262), (605, 246), _INK, 3); d.ln((605, 262), (618, 268), _INK, 3)
    for x, s_ in ((20, 1.1), (500, .9), (720, 1.0), (1180, 1.0)): _tree(d, x, HZ - 6, s_)
    _bunting(d, 0, 640, 200, 40); _bunting(d, 640, 1280, 200, 40, cols=_PC[::-1])
    m = _D(mid)
    # banner
    m.rect(330, 64, 950, 140, (50, 50, 215), _INK, 4)
    for i, ch in enumerate("HAPPY 16th LILY"): pass
    cv2.putText(mid, "HAPPY 16th LILY", (356, 118), cv2.FONT_HERSHEY_DUPLEX, 1.5, (250, 250, 252), 3, cv2.LINE_AA)
    for x in (330, 950): m.rect(x - 4, 140, x + 4, HZ + 8, (110, 116, 130), _INK, 2)
    # crowd behind long tables, tables run along both sides of the road
    _crowd(m, 0, _HW, HZ - 60, rows=1, sc=.95, seed=3)
    _ptable(m, 0, 610, HZ - 66, 56, 0); _ptable(m, 680, _HW, HZ - 66, 56, 1)
    for x, sd in ((20, 1), (320, 2), (700, 3), (1000, 4), (1260, 5)):
        m.rect(x - 3, HZ - 150, x + 3, HZ - 66, (90, 90, 100)); _bal(m, x, HZ - 150, 6, sd)
    # floor: road with near-side tables strip (the other side of the road) + confetti
    f = _asphalt(floor, dashes=True)
    f.rect(0, 0, _HW, 4, (60, 215, 250))
    for st, x0 in ((2, 0), (0, 440), (1, 880)):
        _ptable(f, x0 + 8, x0 + 420, 30, 34, st, legs=False)
    _confetti(f)
    lights = _bloom(lights, [(1010 * 1, 250, 160)], (30, 80, 120), 80)
    return _finish(wall, mid, floor, lights)


ENVS['party_road'] = _party_road()


# ============================================================== STAGE FRONT (evening, in front of the 30-foot stage; the stage prop is drawn on top)
def _stage_front():
    wall = _grad(HZ, _HW, (96, 40, 70), (80, 120, 245), 1.3)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = np.zeros((FH, _HW, 3), np.uint8)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    for x, y in ((120, 60), (340, 120), (560, 40), (880, 90), (1120, 50), (1230, 140)): d.circ(x, y, 2, (230, 230, 245))
    d.circ(1090, 400, 52, (150, 215, 255)); d.circ(1090, 400, 36, (190, 235, 255))
    for cx, cy, a in ((260, 150, 140), (760, 210, 190), (1130, 130, 120)):
        d.ell(cx, cy, a, 16, (130, 90, 170)); d.ell(cx + 30, cy - 10, a // 2, 14, (150, 110, 200))
    _hills(d, 392, 20, 2, 6, (70, 44, 70), 0.3)
    for x, w, h, col, rf in ((90, 120, 120, (110, 100, 150), (50, 40, 90)), (260, 130, 150, (120, 130, 150), (60, 50, 100)),
                             (480, 110, 110, (110, 120, 160), (50, 50, 90)), (800, 130, 140, (120, 110, 150), (60, 50, 90)),
                             (980, 120, 120, (110, 130, 150), (50, 50, 100)), (1160, 120, 150, (120, 110, 160), (60, 50, 90))):
        _house(d, x, HZ - 6, w, h, col, rf, lit=True)
    for x, s_ in ((30, 1.0), (390, .9), (690, 1.0), (1240, 1.0)): _tree(d, x, HZ - 6, s_, (50, 96, 70), (40, 80, 60))
    # big floodlight towers on both sides + string lights across the square
    for tx in (60, 1220):
        d.rect(tx - 7, 150, tx + 7, HZ, (84, 80, 92), _INK, 3)
        d.rect(tx - 36, 100, tx + 36, 150, (60, 58, 66), _INK, 4)
        for i in range(-1, 2):
            d.circ(tx + i * 20, 124, 8, (200, 245, 255), _INK, 2); _cone(lights, tx + i * 20, 128, tx + i * 20 - 200, tx + i * 20 + 140, 600, (28, 24, 18))
    cv2.polylines(wall, [np.array([(70 + i * 29, 166 + 56 * math.sin(math.pi * i / 40)) for i in range(41)], np.int32)], False, (90, 90, 100), 2, cv2.LINE_AA)
    for i in range(0, 41, 2):
        x = 70 + i * 29; y = 166 + 56 * math.sin(math.pi * i / 40); d.circ(x, y + 6, 5, (110, 220, 255))
    lights = _bloom(lights, [(70 + i * 29, 172 + 56 * math.sin(math.pi * i / 40), 7) for i in range(0, 41, 2)], (30, 70, 90), 12)
    m = _D(mid)
    # long barrier + speaker stacks, then the crowd silhouettes (they all face the stage)
    for sx in (150, 1130):
        for k in range(3): m.rect(sx - 44, HZ - 90 - k * 62, sx + 44, HZ - 30 - k * 62, (50, 46, 58), _INK, 3); m.circ(sx, HZ - 60 - k * 62, 20, (78, 74, 88), _INK, 2)
    _crowd(m, 0, _HW, HZ - 18, rows=2, sc=1.05, col=(80, 62, 88), seed=11, dense=30)
    for i in range(0, _HW, 36):                         # raised hands / phones
        if _R.random() < .3: m.rect(i, HZ - 128, i + 9, HZ - 112, (210, 235, 245), None)
    m.rect(0, HZ - 14, _HW, HZ + 8, (140, 140, 150), _INK, 3)
    for x in range(0, _HW, 64): m.ln((x, HZ - 14), (x, HZ + 8), (90, 90, 100), 3)
    _bunting(m, 0, _HW, 96, 46, 18)
    # floor: road in front of the barrier, dust, chalk heart for Lily
    f = _asphalt(floor, dashes=True, top=(70, 66, 92), bot=(36, 34, 52))
    f.rect(0, 0, _HW, 4, (60, 215, 250))
    for x in range(30, _HW, 210): f.ell(x, 92, 58, 10, (96, 90, 118))
    _confetti(f, 110, 4)
    lights = _bloom(lights, [(1090, 400, 130)], (30, 60, 120), 70)
    lights = _bloom(lights, [(640, 640, 280)], (26, 20, 14), 80)
    return _finish(wall, mid, floor, lights)


ENVS['stage_front'] = _stage_front()


# ============================================================== SUNSET HILL ROAD (wide: low sun, road climbing a hill, layered mountains)
def _sunset_hill_road():
    wall = _grad(HZ, _HW, (110, 40, 96), (40, 120, 255), 1.7)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = np.zeros((FH, _HW, 3), np.uint8)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    for x, y in ((160, 50), (420, 110), (760, 40), (1010, 90)): d.circ(x, y, 2, (220, 200, 240))
    _sun(d, 900, 360, 78, [(80, 180, 255), (120, 210, 255), (170, 235, 255)])      # low sun, still above the hill
    for cx, cy, a, b in ((250, 200, 220, 16), (640, 270, 260, 14), (1090, 180, 200, 15)):
        d.ell(cx, cy, a, b, (110, 70, 180)); d.ell(cx + 40, cy - 12, a // 2, b - 2, (100, 130, 250))
    _hills(d, 410, 26, 2, 5, (130, 70, 130), 0.2)                                  # far mountains
    _hills(d, 432, 22, 3, 7, (96, 52, 104), 1.4)
    pts = _hills(d, 450, 14, 1, 4, (64, 38, 74), 2.2)
    m = _D(mid)
    # the big hill on the left with the road climbing over it, fence posts, tiny lone tree
    hill = [(x, 470 - 150 * math.exp(-((x - 260) / 300.0) ** 2) - 40 * math.exp(-((x - 1020) / 200.0) ** 2)) for x in range(0, _HW + 8, 8)]
    m.poly(hill + [(_HW, HZ + 8), (0, HZ + 8)], (60, 108, 90), None)
    m.poly(hill + [(_HW, HZ + 8), (0, HZ + 8)], None, _INK, 3)
    cv2.polylines(mid, [np.array([(x, y + 2) for x, y in hill if 40 < x < 520], np.int32)], False, (70, 150, 200), 3, cv2.LINE_AA)   # rim light on the crest
    road = [(x, 472 - 150 * math.exp(-((x - 260) / 300.0) ** 2) + 4) for x in range(0, 560, 8)]
    wd = lambda x: 5 + 30 * (1 - x / 560.0) ** 1.5
    m.poly([(x, y - wd(x) * .25) for x, y in road] + [(x, y + wd(x)) for x, y in reversed(road)], (104, 112, 138), _INK, 2)
    m.poly([(x, y + wd(x) * .35) for x, y in road if x < 480] + [(x, y + wd(x) * .45) for x, y in reversed(road) if x < 480], (230, 224, 150) if False else (70, 200, 245), None)
    _tree(m, 150, 398, .8, (40, 90, 60), (32, 70, 50), (40, 52, 80))
    for x in range(700, 1260, 80):
        m.rect(x - 3, 420, x + 3, HZ + 6, (50, 58, 84), None); 
    for x in range(700, 1180, 80): m.ln((x, 428), (x + 80, 428), (60, 70, 96), 3); m.ln((x, 442), (x + 80, 442), (60, 70, 96), 3)
    for x, base, s_ in ((860, 420, .7), (1120, 424, .85), (1220, 418, .6)): _tree(m, x, base, s_, (40, 86, 62), (30, 66, 50), (40, 50, 76))
    for i, x in enumerate(range(20, 1280, 7)):                                        # tall grass silhouettes along the bottom edge
        hh = 14 + int(_R.integers(0, 14)); m.ln((x, HZ + 8), (x + int(_R.integers(-5, 6)), HZ + 8 - hh), (40, 80, 60), 2)
    # floor: warm asphalt, long shadows, sun-streak, dashed line, grass verge
    f = _asphalt(floor, dashes=True, top=(94, 88, 126), bot=(46, 42, 66))
    f.rect(0, 0, _HW, 16, (60, 110, 88), _INK, 2)
    for x in range(0, _HW, 120): cv2.line(floor, (x, 17), (x - 12, 40), (44, 90, 70), 2)
    for x in range(40, _HW, 300): f.ell(x + 90, 118, 110, 8, (62, 56, 86))
    f.ell(900, 90, 160, 16, (96, 130, 210)); f.ell(900, 90, 90, 8, (130, 170, 245))
    lights = _bloom(lights, [(900, 360, 200)], (30, 90, 160), 90)
    lights = _bloom(lights, [(900, 560, 260)], (14, 40, 70), 80)
    return _finish(wall, mid, floor, lights)


ENVS['sunset_hill_road'] = _sunset_hill_road()


# ============================================================== SUNSET HILL CLOSE (big sun just touching the crest, close-up scenery)
def _sunset_hill_close():
    wall = _grad(HZ, _HW, (120, 36, 90), (30, 90, 255), 1.5)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = np.zeros((FH, _HW, 3), np.uint8)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    CX, CY, R = 900, 262, 128                                                        # sun: its bottom edge (CY+R) touches the hill crest
    for i in range(14):                                                              # rays
        a = math.radians(-170 + i * 12.6); d.poly([(CX, CY), (CX + 900 * math.cos(a - .025), CY + 900 * math.sin(a - .025)), (CX + 900 * math.cos(a + .025), CY + 900 * math.sin(a + .025))], (60, 110, 250))
    _sun(d, CX, CY, R + 40, [(60, 120, 255)]); _sun(d, CX, CY, R, [(90, 175, 255), (130, 210, 255), (180, 240, 255)])
    for cx, cy, a, b in ((200, 170, 230, 18), (560, 120, 200, 14), (1130, 90, 150, 12), (300, 300, 160, 12)):
        d.ell(cx, cy, a, b, (110, 70, 190)); d.ell(cx + 40, cy - 12, a // 2, b - 2, (90, 130, 252))
    _hills(d, 424, 14, 2, 5, (120, 64, 128), 0.9)
    m = _D(mid)
    crest = CY + R
    hill = [(x, crest + 92 * (1 - math.exp(-((x - CX) / 330.0) ** 2)) + 8 * math.sin(x / 40.0) * (abs(x - CX) / 640.0)) for x in range(0, _HW + 8, 8)]
    m.poly(hill + [(_HW, HZ + 8), (0, HZ + 8)], (54, 100, 94), None)
    cv2.polylines(mid, [np.array(hill, np.int32)], False, (70, 170, 245), 4, cv2.LINE_AA)       # sunlit rim
    m.poly(hill + [(_HW, HZ + 8), (0, HZ + 8)], None, _INK, 2)
    for x, s_ in ((640, .5), (700, .42), (1130, .55), (1190, .45)):
        yb = crest + 92 * (1 - math.exp(-((x - CX) / 330.0) ** 2)) + 10
        _tree(m, x, yb, s_, (36, 76, 64), (30, 62, 54), (36, 46, 70))
    m.rect(158, 280, 202, HZ + 8, (44, 60, 100), _INK, 4)                            # big foreground oak
    for dx, dy, r in ((180, 230, 96), (110, 262, 70), (250, 266, 76), (180, 170, 70), (120, 190, 52), (240, 196, 56)):
        m.circ(dx, dy, r, (44, 100, 84), _INK, 4)
    m.circ(210, 150, 34, (60, 130, 110))
    for i, x in enumerate(range(10, 1280, 6)):
        hh = 16 + int(_R.integers(0, 20)); m.ln((x, HZ + 8), (x + int(_R.integers(-6, 7)), HZ + 8 - hh), (50, 96, 70), 2)
    for x in range(30, 1280, 74):
        y = HZ - int(_R.integers(6, 22)); m.ln((x, HZ + 6), (x, y), (50, 110, 70), 2); m.circ(x, y, 4, _PC[(x // 74) % 6], _INK, 1)
    f = _asphalt(floor, dashes=False, top=(86, 80, 120), bot=(40, 36, 60))
    f.rect(0, 0, _HW, 18, (60, 120, 92), _INK, 2)
    f.ell(900, 70, 300, 18, (100, 150, 235)); f.ell(900, 70, 170, 9, (140, 190, 250))
    for x in range(40, _HW, 260): f.ell(x + 60, 124, 120, 8, (58, 50, 80))
    for x in range(0, _HW, 200): f.rect(x + 10, 176, x + 100, 184, (60, 200, 245))
    lights = _bloom(lights, [(CX, CY, 190)], (40, 110, 200), 110)
    lights = _bloom(lights, [(CX, 470, 300)], (20, 50, 90), 90)
    return _finish(wall, mid, floor, lights)


ENVS['sunset_hill_close'] = _sunset_hill_close()


# ============================================================== STAGE RUINS ROAD (stage already collapsed: debris on the road, dust, dusk; stage prop tilt=1 goes on top)
def _stage_ruins_road():
    wall = _grad(HZ, _HW, (104, 54, 90), (96, 150, 245), 1.4)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = np.zeros((FH, _HW, 3), np.uint8)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    d.circ(1120, 410, 46, (130, 210, 255)); d.circ(1120, 410, 30, (180, 235, 255))
    for cx, cy, a in ((240, 150, 170), (700, 100, 210), (1060, 190, 140)):
        d.ell(cx, cy, a, 15, (140, 100, 170)); d.ell(cx + 30, cy - 10, a // 2, 13, (160, 120, 200))
    for i in range(6):                                                              # dust haze drifting up
        d.ell(300 + i * 150, 380 - (i % 3) * 30, 140, 40, (150, 130, 170))
    _hills(d, 400, 18, 2, 6, (84, 56, 88), 0.7)
    for x, w, h, col, rf in ((100, 120, 120, (120, 110, 150), (56, 48, 96)), (270, 120, 150, (130, 130, 156), (60, 54, 100)),
                             (860, 130, 130, (120, 120, 156), (56, 52, 92)), (1040, 110, 120, (126, 116, 150), (60, 50, 96)),
                             (1200, 120, 140, (120, 130, 152), (56, 52, 100))):
        _house(d, x, HZ - 6, w, h, col, rf, lit=True)
    for x, s_ in ((30, 1.0), (470, .9), (1260, 1.0)): _tree(d, x, HZ - 6, s_, (56, 104, 74), (44, 86, 64))
    # broken bunting + tipped floodlight tower
    for x0, x1, y in ((0, 300, 200), (900, 1280, 190)):
        pts = [(x0 + (x1 - x0) * i / 30, y + 60 * math.sin(math.pi * i / 30) ** 2) for i in range(31)]
        cv2.polylines(wall, [np.array(pts, np.int32)], False, (70, 70, 80), 2, cv2.LINE_AA)
        for i in range(0, 30, 3): d.poly([(pts[i][0] - 9, pts[i][1]), (pts[i][0] + 9, pts[i][1]), (pts[i][0], pts[i][1] + 22)], _PC[i % 6], _INK, 2)
    m = _D(mid)
    _crowd(m, 0, _HW, HZ - 50, rows=1, sc=.9, col=(86, 70, 98), seed=21, dense=46)         # shocked onlookers far back, dark
    # tipped floodlight tower lying across the left, wrecked backdrop panels, planks, pipes
    m.poly([(40, HZ - 8), (60, HZ - 60), (480, HZ - 120), (470, HZ - 92)], (84, 80, 92), _INK, 3)
    for i in range(7):
        x = 90 + i * 55; m.ln((x, HZ - 54 - i * 8), (x + 40, HZ - 100 - i * 8), (60, 58, 66), 3)
    for i in range(3): m.circ(470 + 10 * i, HZ - 100 - 3 * i, 13, (200, 240, 255), _INK, 3)
    for x, y, w, h, a in ((560, HZ - 40, 150, 36, -12), (760, HZ - 56, 120, 30, 18), (980, HZ - 34, 170, 28, -6)):
        c = (np.cos(np.radians(a)), np.sin(np.radians(a)))
        m.poly([(x, y), (x + w * c[0], y + w * c[1]), (x + w * c[0] - h * c[1], y + w * c[1] + h * c[0]), (x - h * c[1], y + h * c[0])], (36, 30, 120), _INK, 3)
        for k in range(1, 5): m.ln((x + w * k / 5 * c[0], y + w * k / 5 * c[1]), (x + w * k / 5 * c[0] - h * c[1], y + w * k / 5 * c[1] + h * c[0]), (54, 46, 160), 2)
    for i in range(9):                                                                # planks + scaffold poles
        x = 520 + i * 80 + int(_R.integers(-14, 14)); a = math.radians(int(_R.integers(-70, 70)))
        m.ln((x, HZ + 2), (x + 70 * math.cos(a), HZ + 2 - 40 * abs(math.sin(a)) - 16), (70, 96, 140), 7)
        m.ln((x, HZ + 2), (x + 70 * math.cos(a), HZ + 2 - 40 * abs(math.sin(a)) - 16), _INK, 2)
    m.rect(1110, HZ - 160, 1130, HZ + 6, (100, 104, 120), _INK, 3); m.rect(1050, HZ - 170, 1200, HZ - 146, (110, 112, 126), _INK, 3)
    for dx in (1070, 1110, 1150, 1190): m.ln((dx, HZ - 146), (dx - 14, HZ - 104), (64, 64, 76), 3)
    for x, sd in ((1230, 2),): _bal(m, x, HZ, 4, sd, .8)                                # one stray balloon cluster
    # floor: road with debris, skid + dust, fallen balloons, confetti, spilt cake smear
    f = _asphalt(floor, dashes=True, top=(80, 76, 108), bot=(40, 38, 58))
    f.rect(0, 0, _HW, 4, (60, 215, 250))
    for x in range(40, _HW, 250): f.ell(x + 40, 100, 120, 12, (60, 56, 84))
    f.ell(640, 70, 300, 22, (110, 100, 130)); f.ell(640, 70, 190, 12, (140, 128, 150))          # dust cloud on the road
    for i in range(22):                                                                         # shards: wood + red cloth + metal
        x = int(_R.integers(0, _HW)); y = int(_R.integers(40, FH - 20)); w = int(_R.integers(16, 54)); h = int(_R.integers(5, 11))
        col = [(70, 96, 140), (36, 30, 120), (130, 130, 140), (200, 150, 70)][i % 4]
        f.poly([(x, y), (x + w, y - int(_R.integers(-8, 8))), (x + w, y + h), (x, y + h)], col, _INK, 2)
    for i in range(6): f.ell(int(_R.integers(60, _HW - 60)), int(_R.integers(60, FH - 30)), 18, 22, _PC[i]); f.ell(int(_R.integers(60, _HW - 60)), 0, 0, 0, _PC[i])
    _confetti(f, 80, 14)
    lights = _bloom(lights, [(1120, 410, 120)], (30, 60, 110), 70)
    lights = _bloom(lights, [(640, 560, 300)], (22, 20, 30), 80)
    return _finish(wall, mid, floor, lights)


ENVS['stage_ruins_road'] = _stage_ruins_road()


# ============================================================== CAKE STAGE (live-TV look: studio-lit stage floor, LIVE bug, cameras, monitors; cake prop goes on top)
def _cake_stage():
    wall = _grad(HZ, _HW, (60, 20, 64), (130, 50, 130), 1.1)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (120, 84, 150), (66, 40, 86), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    for x in range(0, _HW, 128): d.rect(x, 0, x + 124, HZ, (84 + (x // 128 % 2) * 14, 34, 90 + (x // 128 % 2) * 14))
    # giant red curtain backdrop with gold trim and a big "16" sign
    d.rect(150, 60, 1130, HZ, (36, 30, 140), _INK, 5)
    for x in range(150, 1130, 40): d.ln((x, 60), (x + 6, HZ), (54, 46, 176), 6)
    d.rect(150, 60, 1130, 92, (60, 200, 245), _INK, 4)
    for x in range(180, 1130, 90): d.circ(x, 76, 8, (200, 245, 255), _INK, 2)
    d.circ(640, 250, 118, (60, 200, 245), _INK, 6); d.circ(640, 250, 96, (40, 40, 190), _INK, 4)
    cv2.putText(wall, "16", (556, 292), cv2.FONT_HERSHEY_DUPLEX, 3.4, (250, 250, 252), 8, cv2.LINE_AA)
    # truss + spotlights with cones
    d.rect(0, 14, _HW, 36, (100, 96, 108), _INK, 3)
    for x in range(0, _HW, 34): d.ln((x, 14), (x + 17, 36), (64, 60, 70), 2)
    for i, x in enumerate(range(70, _HW, 130)):
        d.rect(x - 16, 36, x + 16, 66, (60, 58, 68), _INK, 3); d.circ(x, 70, 11, (200, 245, 255), _INK, 2)
        _cone(lights, x, 74, x - 80 + (i % 3) * 24, x + 80 + (i % 3) * 24, 580, (34, 26, 18) if i % 2 else (28, 20, 30))
    # LIVE bug + REC dots
    d.rect(1060, 22, 1236, 56, (40, 40, 210), _INK, 3)
    cv2.putText(wall, "LIVE", (1090, 50), cv2.FONT_HERSHEY_DUPLEX, .95, (250, 250, 252), 2, cv2.LINE_AA)
    lights = _bloom(lights, [(1148, 40, 60)], (14, 14, 80), 24)
    m = _D(mid)
    # two TV cameras on pedestals (left and right), monitor wall, cable run, stage edge
    for cx, fl in ((150, 1), (1130, -1)):
        for dx in (-34, 0, 34): m.ln((cx, HZ - 80), (cx + dx, HZ - 4), (70, 70, 84), 5)
        m.rect(cx - 8, HZ - 110, cx + 8, HZ - 76, (80, 80, 94), _INK, 2)
        m.rect(cx - 56, HZ - 180, cx + 40, HZ - 110, (60, 60, 74), _INK, 4)
        m.rect(cx - 78 if fl > 0 else cx + 40, HZ - 168, cx - 56 if fl > 0 else cx + 62, HZ - 124, (40, 40, 54), _INK, 3)
        m.circ(cx + 28 * (-fl), HZ - 160, 6, (40, 40, 240))
    for k, x in enumerate((290, 400, 880, 990)):
        m.rect(x - 44, HZ - 190, x + 44, HZ - 130, (50, 46, 60), _INK, 3)
        col = [(200, 120, 40), (60, 200, 245), (150, 60, 200), (90, 190, 90)][k % 4]
        m.rect(x - 38, HZ - 184, x + 38, HZ - 136, col, None)
        m.circ(x, HZ - 160, 12, (250, 250, 252), _INK, 2)
    m.rect(0, HZ - 22, _HW, HZ + 8, (96, 60, 110), _INK, 3)
    m.rect(0, HZ - 30, _HW, HZ - 20, (60, 200, 245), None)
    for x in range(0, _HW, 48): m.circ(x + 12, HZ - 25, 3, (200, 245, 255))
    # floor: glossy stage planks, big light pools, reflections, tape cross for the cake mark
    f = _D(floor)
    for x in range(0, _HW, 90): cv2.line(floor, (x, 0), (x - 60, FH), (84, 56, 104), 2)
    f.ell(640, 120, 360, 52, (150, 112, 176)); f.ell(640, 120, 250, 34, (176, 140, 200)); f.ell(640, 120, 140, 18, (200, 168, 218))
    for x in range(120, _HW, 300): f.ell(x, 192, 70, 10, (100, 70, 120))
    cv2.line(floor, (610, 108), (670, 108), (60, 215, 250), 4); cv2.line(floor, (640, 96), (640, 122), (60, 215, 250), 4)
    cv2.rectangle(floor, (0, 2), (_HW, 8), (60, 200, 245), -1)
    for i in range(70):
        x = int(_R.integers(0, _HW)); y = int(_R.integers(10, FH - 10)); f.rect(x, y, x + int(_R.integers(3, 7)), y + 3, _PC[i % 6])
    lights = _bloom(lights, [(640, 250, 260)], (30, 24, 34), 90)
    lights = _bloom(lights, [(640, 600, 300)], (36, 26, 40), 80)
    return _finish(wall, mid, floor, lights)


ENVS['cake_stage'] = _cake_stage()


# >>> TRAILER (stills + sheet; new envs are inserted above this line)
NAMES = ['party_road', 'stage_front', 'sunset_hill_road', 'sunset_hill_close', 'stage_ruins_road', 'cake_stage']
_WHO = ((250, 'HERO_18W'), (470, 'LILY_16'))


def still(n, path=None, who=_WHO, props=()):
    """full-size still of one env: /tmp/envD_<n>.png.  props=('stage',) / ('cake',) / ('table',) draws that prop on top (scale check)."""
    from engine.extra.cast import put
    import engine.extra.props as P
    cam = Cam(1.0, W / 2, H / 2); begin_frame()
    img = background(cam, n, 0, 0, 0, 1.0, 1.0)
    for x, nm in who:
        shadow(img, cam, x, GY, 26, 5); put(img, cam, nm, x, GY)
    out = finish(img, new_fx(), 0.0)
    if props: out = _prop_still(n, props, who)
    path = path or '/tmp/envD_%s.png' % n
    os.makedirs(os.path.dirname(path), exist_ok=True); cv2.imwrite(path, out)
    return path


def _prop_still(n, props, who):
    from engine.extra.cast import put
    import engine.extra.props as P
    z = 0.34 if 'stage' in props else 1.0
    cx, cy = (900.0, 330.0) if 'stage' in props else (W / 2, H / 2)
    cam = Cam(z, cx, cy); begin_frame()
    img = background(cam, n, 0, 0, 0, 1.0, 1.0)
    if 'stage' in props: P.stage(img, cam, 900, 1.0 if n == 'stage_ruins_road' else 0.0)
    if 'cake' in props: P.cake(img, cam, 620, GY, 1.0)
    if 'table' in props: P.table(img, cam, 640, GY - 0, 520, 1.0)
    for x, nm in who: shadow(img, cam, x, GY, 26, 5); put(img, cam, nm, x, GY)
    return finish(img, new_fx(), 0.0)


def _tile(n, **kw):
    return cv2.resize(cv2.imread(still(n, **kw)), (640, 360), interpolation=cv2.INTER_AREA)


def sheet(path=None):
    tiles = []
    for n in NAMES:
        if n not in ENVS: continue
        extra = ('stage',) if n in ('stage_front', 'stage_ruins_road') else (('cake',) if n == 'cake_stage' else None)
        for pr in ((), extra) if extra else ((),):
            t = _tile(n, props=pr, path='/tmp/envD_%s%s.png' % (n, '_' + pr[0] if pr else ''))
            lab = n + (' + props.' + pr[0] if pr else '')
            cv2.rectangle(t, (0, 0), (640, 32), (22, 20, 26), -1)
            cv2.putText(t, lab, (12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.72, (255, 255, 255), 2, cv2.LINE_AA)
            cv2.rectangle(t, (0, 0), (639, 359), (22, 20, 26), 2)
            tiles.append(t)
    while len(tiles) % 3: tiles.append(np.full((360, 640, 3), 22, np.uint8))
    rows = [np.concatenate(tiles[i:i + 3], axis=1) for i in range(0, len(tiles), 3)]
    path = path or os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'references', 'envs-D.jpg'))
    cv2.imwrite(path, np.concatenate(rows, axis=0), [cv2.IMWRITE_JPEG_QUALITY, 88])
    return path


if __name__ == '__main__':
    print(sheet())
