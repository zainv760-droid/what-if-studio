"""envs_1 (envA): lawn_ring_day / lawn_ring_dusk / lawn_ring_night, kitchen, living_room, dad_garage, mailbox_street.
Flat-vector demo2 look, colours BGR. Each env = mk_env(wall 470x2560, mid 480x2560 (black = transparent), floor 250x2560, lights 720x1280).
Registered in ENVS on import.  `python3 -m engine.extra.envs_1` writes references/envs-A.jpg (named grid)."""
from engine.core import *

_R = np.random.default_rng(41)
_INK = (30, 24, 34)


class _D:
    """tiny drawing context: every colour goes through a tint (day/dusk/night grade) and is never pure black (mid-layer safe)."""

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
        if ol is not None: cv2.circle(s.a, (int(x), int(y)), int(r), s.c(ol), th, cv2.LINE_AA)

    def ell(s, cx, cy, ax, ay, col, ang=0, a0=0, a1=360, th=-1):
        cv2.ellipse(s.a, (int(cx), int(cy)), (int(ax), int(ay)), ang, a0, a1, s.c(col), th, cv2.LINE_AA)

    def ln(s, p, q, col, th=2):
        cv2.line(s.a, (int(p[0]), int(p[1])), (int(q[0]), int(q[1])), s.c(col), int(th), cv2.LINE_AA)


def _sky(stops):
    """vertical gradient 470 x 2560 from [(pos0..1, bgr), ...]"""
    t = np.linspace(0, 1, HZ)
    out = np.zeros((HZ, 3), np.float32)
    for k in range(3):
        out[:, k] = np.interp(t, [p for p, _ in stops], [c[k] for _, c in stops])
    return np.repeat(out[:, None, :], TW, axis=1).astype(np.uint8)


def _hillband(d, y, amp, k, col, ph=0.0, bottom=HZ):
    xs = range(0, TW + 8, 8)
    d.poly([(x, y + amp * math.sin(2 * math.pi * k * x / TW + ph)) for x in xs] + [(TW, bottom), (0, bottom)], col)


def _bloom(img, pts, col, sigma):
    """add a soft blurred glow (list of (x, y, r)) to an image of any size"""
    g = np.zeros_like(img)
    for x, y, r in pts: cv2.circle(g, (int(x), int(y)), int(r), col, -1)
    return cv2.add(img, cv2.GaussianBlur(g, (0, 0), sigma))


def _specks(a, n, cols, r=(1, 3), y0=0, d=None):
    for _ in range(n):
        c = cols[int(_R.integers(len(cols)))]
        cv2.circle(a, (int(_R.integers(0, a.shape[1])), int(_R.integers(y0, a.shape[0]))), int(_R.integers(*r)),
                   d.c(c) if d else c, -1)


def _blades(a, n, cols, d, hmax=12):
    for _ in range(n):
        x = int(_R.integers(0, a.shape[1])); y = int(_R.integers(6, a.shape[0]))
        cv2.line(a, (x, y), (x + int(_R.integers(-3, 4)), y - int(_R.integers(4, hmax))), d.c(cols[int(_R.integers(len(cols)))]), 2, cv2.LINE_AA)


def _win(d, x, y, w, h, glass, frame=(245, 245, 245), bar=True, th=9, glass_d=None):
    """window: frame + glass. `glass_d` = a different drawing context (identity tint) for lit glass."""
    d.rect(x, y, x + w, y + h, frame, _INK, 3)
    (glass_d or d).rect(x + th, y + th, x + w - th, y + h - th, glass)
    if bar:
        d.ln((x + w // 2, y + th), (x + w // 2, y + h - th), frame, 6)
        d.ln((x + th, y + h // 2), (x + w - th, y + h // 2), frame, 5)


def _bush(d, x, y, r, cols=((40, 104, 52), (58, 138, 68), (82, 168, 90))):
    d.circ(x, y, r, cols[0]); d.circ(x - r * .25, y - r * .22, r * .8, cols[1]); d.circ(x - r * .4, y - r * .4, r * .45, cols[2])


def _oak(d, x, base=478, s=1.0):
    """the big OAK: thick flared trunk, forked branches, huge three-tone canopy."""
    BARK, BARK_D = (44, 78, 120), (30, 54, 90)
    tr = [(x - 78 * s, base), (x - 46 * s, base - 44 * s), (x - 36 * s, base - 150 * s), (x - 32 * s, base - 235 * s),
          (x + 32 * s, base - 235 * s), (x + 38 * s, base - 150 * s), (x + 48 * s, base - 44 * s), (x + 82 * s, base)]
    for dx, dy, w in ((-110, -300, 20), (110, -296, 20), (-40, -330, 16), (46, -330, 16)):
        d.ln((x + (dx * .2) * s, base - 220 * s), (x + dx * s, base + dy * s * .9), BARK, w * s)
    d.poly(tr, BARK, _INK, 4)
    for k, dx in enumerate((-18, 2, 20)):
        d.ln((x + dx * s, base - 8 * s), (x + (dx + 4) * s, base - 190 * s), BARK_D, 3)
    d.ell(x + 6 * s, base - 120 * s, 11 * s, 17 * s, BARK_D)
    blobs = [(0, -330, 132), (-158, -292, 112), (158, -292, 112), (-84, -386, 102), (92, -392, 98), (-224, -226, 84),
             (226, -226, 84), (0, -250, 116), (-60, -300, 120), (70, -300, 120)]
    for dx, dy, r in blobs: d.circ(x + dx * s, base + dy * s, r * s, (42, 102, 52))
    for dx, dy, r in blobs: d.circ(x + (dx - 8) * s, base + (dy - 12) * s, r * .86 * s, (60, 142, 70))
    for dx, dy, r in blobs[:8]: d.circ(x + (dx - 26) * s, base + (dy - 34) * s, r * .5 * s, (88, 174, 96))


VAR = {
    'day': dict(mul=(1.0, 1.0, 1.0), add=(0, 0, 0), sky=[(0, (232, 158, 66)), (.55, (246, 206, 150)), (1, (250, 236, 206))],
                glass=(196, 238, 252), lamp=(170, 220, 240), hill1=(152, 206, 152), hill2=(104, 170, 108)),
    'dusk': dict(mul=(0.60, 0.60, 0.92), add=(16, 8, 4), sky=[(0, (122, 52, 88)), (.42, (112, 98, 214)), (.78, (72, 152, 250)), (1, (132, 206, 255))],
                 glass=(110, 200, 255), lamp=(90, 220, 255), hill1=(152, 206, 152), hill2=(104, 170, 108)),
    'night': dict(mul=(0.42, 0.34, 0.30), add=(30, 18, 10), sky=[(0, (46, 20, 12)), (.6, (88, 46, 30)), (1, (122, 74, 54))],
                  glass=(96, 214, 255), lamp=(90, 230, 255), hill1=(152, 206, 152), hill2=(104, 170, 108)),
}
XO = 960  # the oak


def _lawn_ring(var):
    V = VAR[var]
    wall = _sky(V['sky'])
    d = _D(wall, V['mul'], V['add']); raw = _D(wall)
    # ---- sky objects
    if var == 'day':
        raw.circ(1180, 96, 66, (206, 242, 252)); raw.circ(1180, 96, 42, (136, 232, 255))
        for cx, cy, a, b in ((260, 120, 130, 26), (760, 74, 170, 28), (1500, 150, 150, 26), (2060, 96, 180, 30), (2420, 170, 110, 22)):
            raw.ell(cx, cy, a, b, (254, 252, 250)); raw.ell(cx + 46, cy - 12, a * .55, b * 1.1, (254, 252, 250)); raw.ell(cx - 54, cy + 8, a * .5, b * .9, (248, 244, 240))
    elif var == 'dusk':
        raw.circ(1010, 410, 132, (96, 150, 236)); raw.circ(1010, 410, 84, (70, 176, 255)); raw.circ(1010, 410, 62, (110, 214, 255))
        for cx, cy, a, b in ((300, 130, 220, 14), (800, 210, 260, 16), (1400, 110, 200, 13), (1900, 190, 280, 16), (2350, 120, 170, 12)):
            raw.ell(cx, cy, a, b, (150, 112, 232)); raw.ell(cx + 40, cy + 14, a * .6, b * .8, (112, 92, 214))
        _specks(wall, 18, [(240, 220, 230)], (1, 3), 10, None)
    else:
        for _ in range(260):
            cv2.circle(wall, (int(_R.integers(0, TW)), int(_R.integers(4, 330))), int(_R.integers(1, 3)), (236, 224, 204), -1, cv2.LINE_AA)
        raw.circ(1136, 108, 64, (130, 92, 74)); raw.circ(1136, 108, 40, (224, 236, 242)); raw.circ(1122, 98, 8, (198, 212, 218)); raw.circ(1150, 122, 11, (198, 212, 218))
    # ---- far hills + tree line + neighbour house
    _hillband(d, 392, 22, 3, V['hill1'], 1.0); _hillband(d, 432, 16, 5, V['hill2'], 2.0)
    for x in range(30, TW, 110):
        if 700 < x < 1500: continue
        r = int(_R.integers(28, 48)); y = 436 + int(8 * math.sin(x / 90.0))
        d.rect(x - 4, y - 8, x + 4, y + 22, (40, 70, 100)); d.circ(x, y - 22, r, (70, 150, 84)); d.circ(x - r * .3, y - 22 - r * .3, r * .6, (96, 180, 108))
    nx = 1690
    d.rect(nx, 330, nx + 280, HZ, (170, 198, 214), (70, 76, 100), 3)
    d.poly([(nx - 20, 334), (nx + 140, 258), (nx + 300, 334)], (80, 92, 160), (40, 46, 84), 3)
    d.rect(nx + 40, 360, nx + 100, 420, (230, 210, 170), (245, 245, 245), 4); d.rect(nx + 180, 360, nx + 240, 420, (230, 210, 170), (245, 245, 245), 4)
    if var != 'day':
        for wx in (nx + 40, nx + 180): raw.rect(wx + 4, 364, wx + 96 if wx == nx + 40 else wx + 56, 416, V['glass'])
    # ---------------- mid: house + porch + oak + wall
    mid = np.zeros((HZ + 10, TW, 3), np.uint8)
    d = _D(mid, V['mul'], V['add']); raw = _D(mid)
    # right half first (behind the oak): hedge, stone wall, lamp post, young tree
    for x, r in ((1540, 46), (1700, 52), (1860, 44), (2020, 54), (2190, 48), (2330, 42)): _bush(d, x, 430, r)
    _oak(d, 2130, 478, 0.55)
    d.rect(1470, 440, 2390, 478, (152, 154, 160), _INK, 3); d.rect(1458, 428, 2402, 444, (186, 188, 194), _INK, 3)
    for x in range(1490, 2390, 64):
        d.ln((x, 444), (x, 478), (110, 112, 120), 2)
    for y in (460,):
        d.ln((1470, y), (2390, y), (110, 112, 120), 2)
    d.rect(1792, 250, 1804, 440, (50, 48, 58), None); d.rect(1772, 238, 1824, 254, (50, 48, 58), _INK, 2)
    raw.rect(1780, 254, 1816, 288, V['lamp']); d.rect(1778, 252, 1818, 292, (60, 56, 70), _INK, 2)
    if var != 'day': raw.rect(1786, 260, 1810, 286, V['lamp'])
    else: d.rect(1786, 260, 1810, 286, (190, 214, 222))
    # the house
    d.rect(60, 160, 700, 478, (196, 224, 238), (62, 70, 96), 4)
    for y in range(176, 470, 28): d.ln((60, y), (700, y), (172, 200, 216), 2)
    d.rect(60, 160, 78, 478, (240, 240, 244)); d.rect(682, 160, 700, 478, (240, 240, 244))
    d.poly([(22, 172), (380, 30), (738, 172)], (64, 76, 152), (30, 34, 78), 5)
    for y in range(58, 172, 22):
        e = (172 - y) * 2.62
        d.ln((22 + e, y), (738 - e, y), (48, 58, 124), 2)
    d.rect(572, 52, 628, 132, (70, 82, 168), _INK, 3); d.rect(564, 44, 636, 58, (90, 100, 186), _INK, 3)
    # Lily's window (upper floor, centre): lit, pink curtains, a little lamp inside
    lit = _D(mid)
    d.rect(292, 184, 468, 338, (245, 245, 245), _INK, 3)
    lit.rect(304, 196, 456, 326, V['glass'])
    lit.rect(304, 196, 456, 326, V['glass'])
    cv2.rectangle(mid, (304, 196), (456, 326), lit.c(tuple(int(v * .9) for v in V['glass'])), 3)
    lit.rect(322, 300, 352, 326, (60, 120, 190)); lit.poly([(316, 300), (358, 300), (350, 270), (324, 270)], (84, 190, 255))
    d.ln((380, 196), (380, 326), (245, 245, 245), 6); d.ln((304, 262), (456, 262), (245, 245, 245), 5)
    for x0, sg in ((304, 1), (456, -1)):
        d.poly([(x0, 196), (x0 + sg * 54, 196), (x0 + sg * 26, 326), (x0, 326)], (168, 148, 242), (110, 90, 190), 2)
    d.rect(282, 338, 478, 354, (60, 100, 152), _INK, 3)
    for k in range(7): d.circ(298 + k * 28, 334, 9, [(90, 90, 230), (70, 200, 250), (210, 140, 230)][k % 3])
    # side windows
    for wx in (108, 560):
        _win(d, wx, 196, 112, 130, (232, 214, 168))
        dim = var != 'day' and wx == 560  # family is home: that one window is dimly lit
        _win(d, wx, 352, 112, 100, V['glass'] if dim else (232, 214, 168), glass_d=_D(mid, (.66, .66, .66)) if dim else None)
        d.rect(wx - 8, 448, wx + 120, 464, (60, 100, 152), _INK, 3)
        for k in range(5): d.circ(wx + 6 + k * 25, 442, 9, [(90, 90, 230), (70, 200, 250), (210, 140, 230), (80, 200, 120)][k % 4])
    # porch roof, posts, door, steps, rail
    d.poly([(236, 316), (524, 316), (556, 350), (204, 350)], (74, 88, 172), (36, 42, 90), 4)
    d.rect(246, 350, 262, 456, (244, 244, 248), _INK, 2); d.rect(498, 350, 514, 456, (244, 244, 248), _INK, 2)
    d.rect(330, 354, 430, 456, (62, 104, 152), _INK, 4); d.rect(344, 370, 416, 424, (74, 120, 170), _INK, 2)
    d.circ(418, 410, 5, (60, 200, 240))
    d.rect(228, 452, 532, 470, (70, 112, 164), _INK, 3); d.rect(296, 470, 464, 478, (88, 132, 184), _INK, 2)
    d.ln((262, 420), (330, 420), (244, 244, 248), 6); d.ln((430, 420), (498, 420), (244, 244, 248), 6)
    for x in list(range(272, 330, 16)) + list(range(436, 498, 16)): d.rect(x, 424, x + 6, 452, (240, 242, 246))
    # porch lantern
    d.rect(298, 362, 310, 372, (50, 48, 58)); lit.rect(299, 372, 309, 392, V['lamp']); d.rect(298, 392, 310, 396, (50, 48, 58))
    _bush(d, 38, 440, 42); _bush(d, 744, 440, 46); _bush(d, 790, 452, 34)
    _oak(d, XO, 478, 0.92)
    # ---------------- floor: lawn + dead-grass RING around the oak + stone path
    ctx = _D(np.zeros((1, 1, 3), np.uint8), V['mul'], V['add'])
    floor = grad_img(FH, TW, ctx.c((104, 202, 120)), ctx.c((52, 134, 70)), 0.85)
    _blades(floor, 1400, [(70, 170, 92), (92, 190, 108), (52, 140, 74)], ctx)
    for x in range(0, TW, 90):
        for _ in range(2):
            fx_ = x + int(_R.integers(0, 90)); fy_ = int(_R.integers(150, 245))
            cv2.circle(floor, (fx_, fy_), 3, ctx.c([(250, 250, 252), (90, 220, 250), (200, 150, 240)][int(_R.integers(3))]), -1, cv2.LINE_AA)
    # path from the porch steps
    pth = [(300, 0), (460, 0), (430, 60), (330, 130), (210, 250), (40, 250), (150, 140), (260, 50)]
    cv2.fillPoly(floor, [np.array(pth, np.int32)], ctx.c((176, 184, 192)), cv2.LINE_AA)
    for k in range(8):
        t_ = k / 8.0
        cv2.ellipse(floor, (int(380 - 215 * t_ ** 1.2), int(6 + 240 * t_)), (int(54 + 26 * t_), int(7 + 7 * t_)), 0, 0, 360, ctx.c((150, 158, 168)), 2, cv2.LINE_AA)
    # the ring: a worn band of dead grass centred on the oak base (front arc passes where the hero walks, floor y ~ 136)
    rm = np.zeros((FH, TW), np.uint8)
    cv2.ellipse(rm, (XO, 6), (344, 142), 0, 0, 360, 255, -1)
    cv2.ellipse(rm, (XO, 6), (280, 100), 0, 0, 360, 0, -1)
    m = cv2.GaussianBlur(rm, (0, 0), 3.0).astype(np.float32) / 255.0
    m = np.clip((m - 0.5) * 3.2 + 0.5 + (_R.random((FH, TW)).astype(np.float32) - 0.5) * 0.55, 0, 1)
    dirt = np.zeros_like(floor); dirt[:] = ctx.c((96, 138, 168))
    _specks(dirt, 2600, [(80, 150, 186), (70, 110, 142), (110, 160, 186), (60, 96, 128), (104, 176, 200)], (1, 3), 0, ctx)
    _specks(dirt, 160, [(150, 162, 172)], (2, 4), 0, ctx)
    floor = (floor.astype(np.float32) * (1 - m[..., None]) + dirt.astype(np.float32) * m[..., None]).astype(np.uint8)
    # ---------------- lights (additive, screen space)
    lights = np.zeros((H, W, 3), np.uint8)
    if var == 'day':
        lights = _bloom(lights, [(1180, 96, 90)], (20, 60, 70), 50)
    elif var == 'dusk':
        lights = _bloom(lights, [(1010, 410, 230)], (12, 40, 88), 70)
        lights = _bloom(lights, [(380, 262, 70), (304, 384, 18)], (10, 52, 92), 40)
    else:
        lights = _bloom(lights, [(380, 262, 100), (304, 384, 20)], (20, 96, 150), 44)
        lights = _bloom(lights, [(1136, 108, 100)], (50, 34, 26), 60)
        pool = np.zeros_like(lights); cv2.ellipse(pool, (330, 620), (200, 44), 0, 0, 360, (10, 44, 74), -1)
        lights = cv2.add(lights, cv2.GaussianBlur(pool, (0, 0), 34))
        moon = np.zeros_like(lights); cv2.ellipse(moon, (XO, 590), (330, 78), 0, 0, 360, (30, 22, 14), -1)  # moonlight on the ring
        lights = cv2.add(lights, cv2.GaussianBlur(moon, (0, 0), 30))
    return mk_env(wall, mid, floor, lights)


# >>> ENVS (each one is pushed on its own)
ENVS['lawn_ring_day'] = _lawn_ring('day')
ENVS['lawn_ring_dusk'] = _lawn_ring('dusk')
ENVS['lawn_ring_night'] = _lawn_ring('night')
