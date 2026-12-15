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



# ============================================================== KITCHEN  (morning, butter-yellow, gingham, checker floor)
def _checker(h, ca, cb, rows, ns):
    f = np.zeros((h, TW, 3), np.uint8)
    for i, ((y0, y1), n) in enumerate(zip(rows, ns)):
        w = TW / n
        for k in range(n):
            cv2.rectangle(f, (int(k * w), y0), (int((k + 1) * w) + 1, y1), ca if (k + i) % 2 == 0 else cb, -1)
    return f


def _gingham(img, pts, col=(110, 116, 232), base=(244, 244, 250), step=14):
    x0, y0 = int(min(p[0] for p in pts)), int(min(p[1] for p in pts)); x1, y1 = int(max(p[0] for p in pts)), int(max(p[1] for p in pts))
    patch = np.zeros((y1 - y0, x1 - x0, 3), np.float32); patch[:] = base
    for x in range(0, x1 - x0, step * 2): patch[:, x:x + step] = patch[:, x:x + step] * 0.5 + np.array(col, np.float32) * 0.5
    for y in range(0, y1 - y0, step * 2): patch[y:y + step, :] = patch[y:y + step, :] * 0.5 + np.array(col, np.float32) * 0.5
    m = np.zeros((y1 - y0, x1 - x0), np.uint8)
    cv2.fillPoly(m, [np.array([(int(a - x0), int(b - y0)) for a, b in pts], np.int32)], 255, cv2.LINE_AA)
    reg = img[y0:y1, x0:x1]; mm = (m > 127)[..., None]
    reg[:] = np.where(mm, patch.astype(np.uint8), reg)
    cv2.polylines(img, [np.array(pts, np.int32)], True, _INK, 3, cv2.LINE_AA)


def _cabinet_doors(d, x0, x1, y0, y1, col, ol=(30, 44, 70), w=118, knob_y=None):
    d.rect(x0, y0, x1, y1, col, ol, 4)
    for x in range(int(x0), int(x1) - 20, w):
        d.rect(x + 8, y0 + 8, min(x + w - 8, x1 - 8), y1 - 8, tuple(max(0, c - 14) for c in col), ol, 2)
        ky = knob_y if knob_y is not None else (y0 + (y1 - y0) // 2)
        d.circ(min(x + w - 22, x1 - 22), ky, 5, (180, 210, 230), ol, 2)


def _kitchen():
    wall = np.zeros((HZ, TW, 3), np.uint8); wall[:] = (172, 226, 246)
    d = _D(wall)
    for x in range(0, TW, 96): d.rect(x, 40, x + 8, 332, (164, 218, 240))          # faint wallpaper stripes
    d.rect(0, 0, TW, 36, (216, 238, 248)); d.rect(0, 30, TW, 40, (150, 188, 214))
    d.rect(0, 340, TW, HZ, (246, 244, 236))                                          # white tiled backsplash
    for x in range(0, TW, 56): d.ln((x, 340), (x, HZ), (214, 210, 196), 2)
    for y in range(340, HZ, 48): d.ln((0, y), (TW, y), (214, 210, 196), 2)
    d.rect(0, 330, TW, 342, (140, 172, 200), _INK, 2)
    # the window over the table: morning sky, sun, gingham curtains
    for y in range(110, 296):
        t_ = (y - 110) / 186.0
        cv2.line(wall, (808, y), (1052, y), (int(246 - 30 * t_), int(214 - 10 * t_), int(150 + 90 * t_)), 1)
    d.circ(960, 250, 34, (150, 240, 255)); d.circ(960, 250, 52, (190, 246, 255)); d.rect(808, 262, 1052, 296, (96, 170, 112))
    for tx, th in ((840, 52), (900, 74), (1010, 60)): d.circ(tx, 266, th * .45, (64, 140, 80)); d.rect(tx - 4, 266, tx + 4, 290, (40, 80, 110))
    d.rect(794, 96, 1066, 308, (248, 248, 250), _INK, 4); d.rect(802, 104, 1058, 300, (240, 224, 200), None)
    for y in range(110, 296):
        t_ = (y - 110) / 186.0
        cv2.line(wall, (808, y), (1052, y), (int(246 - 30 * t_), int(214 - 10 * t_), int(150 + 90 * t_)), 1)
    d.circ(960, 232, 30, (150, 240, 255)); d.circ(960, 232, 46, (200, 248, 255), None); d.circ(960, 232, 30, (140, 236, 255))
    d.rect(808, 262, 1052, 296, (96, 170, 112)); d.ln((930, 104), (930, 300), (248, 248, 250), 7); d.ln((802, 196), (1058, 196), (248, 248, 250), 6)
    d.rect(780, 304, 1080, 322, (150, 186, 212), _INK, 3)
    d.rect(770, 84, 1090, 96, (70, 110, 160), _INK, 3)
    _gingham(wall, [(776, 98), (850, 98), (836, 210), (852, 306), (776, 306)]); _gingham(wall, [(1010, 98), (1084, 98), (1084, 306), (1000, 306), (1016, 210)])
    # round wall clock + calendar + shelf with jars
    d.circ(1170, 150, 44, (250, 250, 252), _INK, 4)
    for k in range(12):
        a = k * math.tau / 12; d.ln((1170 + 33 * math.cos(a), 150 + 33 * math.sin(a)), (1170 + 39 * math.cos(a), 150 + 39 * math.sin(a)), _INK, 3)
    d.ln((1170, 150), (1170, 122), _INK, 4); d.ln((1170, 150), (1192, 160), _INK, 4); d.circ(1170, 150, 4, _INK)
    d.rect(1200, 214, 1520, 226, (70, 110, 160), _INK, 3)
    for i, x in enumerate(range(1214, 1500, 52)):
        d.rect(x, 168, x + 38, 214, [(90, 90, 230), (80, 190, 240), (120, 180, 100), (220, 160, 90)][i % 4], _INK, 3); d.rect(x + 6, 156, x + 32, 168, (200, 210, 220), _INK, 2)
    d.rect(1580, 96, 1680, 216, (252, 252, 250), _INK, 3); d.rect(1580, 96, 1680, 124, (70, 70, 220), _INK, 3)
    for r in range(4):
        for c in range(5): d.rect(1590 + c * 18, 134 + r * 20, 1602 + c * 18, 148 + r * 20, (220, 220, 224))
    # hanging pots on a rail (right half)
    d.ln((1760, 110), (2200, 110), (150, 156, 166), 6)
    for i, x in enumerate(range(1790, 2180, 78)):
        d.ln((x, 110), (x, 142), (150, 156, 166), 3)
        if i % 2: d.circ(x, 190, 38, (92, 96, 108), _INK, 3); d.circ(x, 190, 22, (60, 62, 72))
        else: d.rect(x - 26, 142, x + 26, 214, (150, 156, 168), _INK, 3); d.rect(x - 30, 138, x + 30, 148, (96, 100, 112), _INK, 2)
    # ---- mid
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); d = _D(mid)
    WOOD, WOOD_D = (92, 156, 210), (70, 126, 184)
    # fridge (left) with the kid's drawing and magnets
    d.rect(40, 130, 212, 478, (238, 238, 242), _INK, 4); d.ln((40, 262), (212, 262), (150, 150, 160), 4)
    d.rect(186, 150, 196, 236, (160, 160, 170), _INK, 2); d.rect(186, 284, 196, 380, (160, 160, 170), _INK, 2)
    d.rect(76, 306, 156, 392, (252, 252, 250), _INK, 2)
    d.rect(96, 346, 136, 380, (90, 120, 220), _INK, 2); d.poly([(90, 346), (116, 322), (142, 346)], (80, 90, 200), _INK, 2); d.circ(142, 326, 8, (60, 210, 250))
    for x, y, c in ((92, 290, (70, 70, 230)), (168, 300, (80, 200, 240)), (60, 160, (200, 130, 90))): d.circ(x, y, 7, c, _INK, 2)
    d.rect(100, 74, 164, 130, (60, 60, 214), _INK, 3); d.circ(132, 102, 14, (70, 210, 250), _INK, 2)   # cereal box on top
    # upper cabinets + steel hood over the stove
    _cabinet_doors(d, 240, 462, 90, 262, WOOD, knob_y=240); _cabinet_doors(d, 634, 724, 90, 262, WOOD, w=90, knob_y=240)
    d.poly([(468, 166), (628, 166), (606, 100), (490, 100)], (172, 176, 186), _INK, 3); d.rect(526, 0, 570, 102, (150, 154, 166), _INK, 3)
    # base cabinets, counter, sink, stove, toaster
    _cabinet_doors(d, 230, 724, 384, 478, WOOD_D, knob_y=420)
    d.rect(216, 366, 738, 386, (204, 210, 218), _INK, 3)
    d.rect(250, 354, 372, 368, (150, 158, 170), _INK, 2); d.ln((312, 366), (312, 296), (172, 178, 190), 7); d.ln((312, 296), (344, 296), (172, 178, 190), 7)
    d.rect(466, 372, 632, 478, (240, 240, 244), _INK, 4); d.rect(482, 400, 616, 462, (46, 48, 58), _INK, 3); d.ln((482, 392), (616, 392), (150, 150, 160), 5)
    for x in (490, 530, 570, 608): d.circ(x, 380, 4, (60, 60, 70))
    d.rect(488, 316, 600, 366, (96, 100, 112), _INK, 3); d.rect(480, 306, 608, 320, (130, 134, 146), _INK, 3); d.circ(544, 300, 7, (50, 50, 60))
    for k, x in enumerate((520, 552, 580)): cv2.ellipse(mid, (x, 274 - k * 6), (12, 26), 0, 200, 340, _D(mid).c((250, 250, 252)), 3, cv2.LINE_AA)
    d.rect(660, 330, 716, 366, (190, 196, 206), _INK, 3); d.rect(668, 320, 684, 332, (60, 60, 70)); d.rect(690, 320, 706, 332, (60, 60, 70))
    d.rect(300, 334, 330, 366, (230, 220, 255), _INK, 3)   # mug by the sink
    # the table (gingham cloth), chairs, bowl of cereal, juice, fruit
    d.rect(790, 404, 800, 478, WOOD, _INK, 2); d.rect(1100, 404, 1110, 478, WOOD, _INK, 2)
    _gingham(mid, [(760, 384), (1140, 384), (1140, 416), (760, 416)])
    for cx in (736, 1166):
        sg = -1 if cx < 900 else 1
        d.rect(cx - 6, 340, cx + 6, 478, WOOD_D, _INK, 2); d.rect(cx - 6 + sg * 4, 346, cx + 6 + sg * 4, 366, WOOD_D)
        d.rect(cx - 30, 430, cx + 30, 444, WOOD, _INK, 3); d.rect(cx - 24, 444, cx - 18, 478, WOOD_D); d.rect(cx + 18, 444, cx + 24, 478, WOOD_D)
    d.poly([(830, 372), (890, 372), (880, 384), (840, 384)], (214, 150, 70), _INK, 3); d.ell(860, 372, 30, 6, (240, 250, 252))
    for k in range(5): d.circ(844 + k * 9, 370, 5, (60, 200, 240))
    d.rect(960, 332, 992, 384, (60, 150, 240), _INK, 3); d.rect(966, 322, 986, 334, (230, 230, 236), _INK, 2)
    d.ell(1050, 380, 38, 10, (90, 90, 220)); d.circ(1034, 366, 12, (60, 70, 230), _INK, 2); d.circ(1056, 364, 12, (60, 200, 250), _INK, 2); d.circ(1074, 368, 11, (80, 200, 110), _INK, 2)
    # right half: cabinets, pantry door
    _cabinet_doors(d, 1560, 1980, 96, 262, WOOD, w=140, knob_y=240); _cabinet_doors(d, 1500, 2060, 384, 478, WOOD_D, w=140, knob_y=420)
    d.rect(1490, 366, 2072, 386, (204, 210, 218), _INK, 3)
    d.rect(1700, 322, 1780, 366, (230, 130, 70), _INK, 3); d.rect(1706, 306, 1774, 322, (70, 150, 90), _INK, 2)   # bread bin + plant
    d.rect(2250, 120, 2420, 478, (70, 120, 170), _INK, 4); d.rect(2270, 140, 2400, 300, (90, 142, 190), _INK, 3); d.rect(2270, 320, 2400, 460, (90, 142, 190), _INK, 3); d.circ(2268, 300, 8, (60, 200, 240))
    # ---- floor + lights
    floor = _checker(FH, (214, 232, 242), (150, 184, 220), ((0, 30), (30, 70), (70, 120), (120, 182), (182, 250)), (32, 32, 32, 32, 32))
    cv2.rectangle(floor, (0, 0), (TW, 10), (140, 172, 200), -1); cv2.line(floor, (0, 10), (TW, 10), (50, 60, 80), 3)
    lights = np.zeros((H, W, 3), np.uint8)
    beam = np.zeros_like(lights); cv2.fillPoly(beam, [np.array([(794, 308), (1066, 308), (1190, 720), (560, 720)], np.int32)], (16, 46, 80), cv2.LINE_AA)
    lights = cv2.add(lights, cv2.GaussianBlur(beam, (0, 0), 28))
    lights = _bloom(lights, [(640, 0, 150)], (18, 40, 60), 60)
    return mk_env(wall, mid, floor, lights)



# ============================================================== LIVING ROOM  (evening, sage wallpaper, lamp glow, family photos, stairs)
def _photo(d, x, y, w, h, kind):
    d.rect(x, y, x + w, y + h, (60, 100, 150), _INK, 3); d.rect(x + 7, y + 7, x + w - 7, y + h - 7, (236, 226, 206), _INK, 2)
    cx, by = x + w // 2, y + h - 12
    if kind == 0:    # two figures + sun
        d.circ(x + w - 20, y + 22, 8, (70, 200, 250)); d.circ(cx - 12, by - 40, 7, (240, 240, 244), _INK, 2); d.ln((cx - 12, by - 33), (cx - 12, by - 8), _INK, 3)
        d.circ(cx + 8, by - 28, 6, (240, 240, 244), _INK, 2); d.ln((cx + 8, by - 22), (cx + 8, by - 8), (160, 140, 240), 4)
    elif kind == 1:  # a house
        d.rect(cx - 18, by - 26, cx + 18, by, (100, 130, 220), _INK, 2); d.poly([(cx - 24, by - 26), (cx, by - 48), (cx + 24, by - 26)], (80, 90, 170), _INK, 2)
    else:            # a heart
        d.circ(cx - 8, by - 28, 10, (90, 90, 230)); d.circ(cx + 8, by - 28, 10, (90, 90, 230)); d.poly([(cx - 17, by - 24), (cx + 17, by - 24), (cx, by - 4)], (90, 90, 230))


def _living_room():
    wall = np.zeros((HZ, TW, 3), np.uint8); wall[:] = (140, 176, 150)
    d = _D(wall, (0.92, 0.9, 0.96))
    for x in range(0, TW, 70): d.rect(x, 40, x + 22, 360, (150, 188, 160))        # soft wallpaper stripes
    for x in range(35, TW, 70):
        for y in range(70, 340, 80): d.circ(x, y, 4, (170, 204, 178))
    d.rect(0, 0, TW, 34, (226, 232, 236)); d.rect(0, 30, TW, 42, (120, 150, 126), _INK, 2)
    d.rect(0, 352, TW, HZ, (230, 236, 238))                                          # white wainscot panels
    for x in range(0, TW, 128): d.rect(x + 14, 376, x + 114, 450, (240, 244, 246), (170, 184, 188), 3)
    d.rect(0, 344, TW, 358, (200, 212, 216), _INK, 2); d.rect(0, 452, TW, 472, (190, 202, 208), _INK, 2)
    # family-photo collage over the sofa
    for i, (x, y, w, h, k) in enumerate(((318, 92, 86, 106, 0), (418, 70, 112, 84, 1), (546, 96, 92, 112, 2), (432, 170, 86, 100, 2), (326, 214, 80, 96, 1), (552, 226, 90, 92, 0))):
        _photo(d, x, y, w, h, k)
    # the window: night, moon, the black silhouette of the oak (painted on its own patch, then framed)
    glass_win = np.zeros((208, 192, 3), np.uint8)
    for y in range(208): glass_win[y, :] = (int(52 - 22 * y / 208.0), int(26 - 10 * y / 208.0), 18)
    for _ in range(24): cv2.circle(glass_win, (int(_R.integers(4, 188)), int(_R.integers(4, 130))), 1, (236, 226, 206), -1)
    cv2.circle(glass_win, (146, 44), 34, (110, 76, 60), -1, cv2.LINE_AA); cv2.circle(glass_win, (146, 44), 20, (224, 236, 242), -1, cv2.LINE_AA)
    cv2.rectangle(glass_win, (0, 154), (192, 208), (34, 54, 40), -1); cv2.rectangle(glass_win, (76, 124), (92, 160), (30, 36, 56), -1)
    for cx_, cy_, r_ in ((84, 104, 38), (60, 118, 26), (110, 118, 26)): cv2.circle(glass_win, (cx_, cy_), r_, (36, 62, 44), -1, cv2.LINE_AA)
    d.rect(874, 86, 1086, 314, (246, 246, 248), _INK, 4)
    wall[96:304, 884:1076] = glass_win
    d.ln((980, 96), (980, 304), (246, 246, 248), 7); d.ln((884, 200), (1076, 200), (246, 246, 248), 6)
    d.rect(860, 312, 1100, 330, (230, 232, 236), _INK, 3); d.rect(850, 72, 1110, 86, (70, 96, 150), _INK, 3)
    for x0, sg in ((872, 1), (1088, -1)):
        d.poly([(x0, 80), (x0 + sg * 74, 80), (x0 + sg * 54, 200), (x0 + sg * 80, 330), (x0, 330)], (70, 84, 176), (40, 46, 108), 3)
        for k in range(1, 5): d.ln((x0 + sg * (k * 15), 84), (x0 + sg * (k * 13), 326), (56, 66, 148), 2)
    # right half: wall shelves with books/trophy and a stair opening
    for y in (130, 220):
        d.rect(1740, y, 1960, y + 12, (70, 112, 170), _INK, 3)
        x = 1750
        while x < 1940:
            w = int(_R.integers(14, 28)); h = int(_R.integers(40, 80)); d.rect(x, y - h, x + w, y, [(70, 80, 210), (200, 140, 80), (80, 190, 220), (120, 170, 100), (170, 110, 190)][int(_R.integers(5))], _INK, 2); x += w + 3
    # ---- mid
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); d = _D(mid, (0.92, 0.9, 0.96))
    SOFA, SOFA_D = (60, 140, 220), (44, 112, 188)
    # sofa
    d.rect(296, 320, 780, 440, SOFA, _INK, 4)
    for x in (306, 460, 614): d.rect(x, 326, x + 154, 400, SOFA_D, _INK, 3)
    d.rect(296, 396, 780, 456, SOFA, _INK, 4); d.rect(268, 352, 316, 460, SOFA_D, _INK, 4); d.rect(760, 352, 808, 460, SOFA_D, _INK, 4)
    d.rect(300, 456, 776, 466, (40, 56, 90)); d.rect(284, 462, 304, 478, (50, 70, 110), _INK, 2); d.rect(764, 462, 784, 478, (50, 70, 110), _INK, 2)
    d.poly([(330, 352), (404, 346), (410, 410), (336, 416)], (160, 150, 236), _INK, 3); d.poly([(660, 350), (736, 354), (730, 416), (654, 410)], (90, 200, 245), _INK, 3)
    d.poly([(548, 440), (780, 430), (780, 456), (548, 456)], (110, 140, 90), _INK, 2)   # folded blanket
    # armchair (left)
    d.rect(40, 330, 214, 450, (80, 110, 160), _INK, 4); d.rect(26, 372, 66, 462, (64, 92, 138), _INK, 3); d.rect(190, 372, 232, 462, (64, 92, 138), _INK, 3)
    d.rect(60, 396, 200, 456, (90, 124, 176), _INK, 3); d.rect(50, 462, 64, 478, (40, 56, 90)); d.rect(196, 462, 210, 478, (40, 56, 90))
    # standing lamp by the window (its glow is added in the lights layer)
    d.rect(826, 292, 836, 462, (60, 70, 90), _INK, 2); d.ell(831, 468, 34, 8, (60, 70, 90)); _D(mid).poly([(790, 288), (872, 288), (858, 224), (804, 224)], (110, 214, 255), _INK, 3)
    # side table, plant, phone-less lamp
    d.rect(1130, 402, 1250, 416, (70, 112, 170), _INK, 3); d.rect(1140, 416, 1150, 478, (70, 112, 170), _INK, 2); d.rect(1230, 416, 1240, 478, (70, 112, 170), _INK, 2)
    d.rect(1160, 358, 1220, 402, (60, 90, 190), _INK, 3); _bush(d, 1190, 330, 34, ((46, 120, 60), (62, 150, 76), (86, 180, 100)))
    d.rect(1128, 380, 1158, 402, (236, 226, 206), _INK, 2)
    # TV on a low cabinet
    d.rect(1330, 412, 1700, 478, (70, 112, 170), _INK, 4); d.ln((1514, 412), (1514, 478), (40, 66, 104), 3)
    d.rect(1390, 250, 1640, 410, (36, 34, 40), _INK, 5); d.rect(1402, 262, 1628, 398, (130, 110, 90), _INK, 2); d.rect(1500, 410, 1530, 418, (60, 60, 70))
    # bookshelf cabinet + stairs (right)
    d.rect(1726, 300, 1974, 478, (70, 112, 170), _INK, 4)
    for y in (360, 420): d.ln((1726, y), (1974, y), (40, 66, 104), 3)
    for i in range(8):
        x0 = 2070 + i * 46; y0 = 478 - 36 * (i + 1)
        d.rect(x0, y0, x0 + 46, 478, (84, 130, 188), _INK, 3); d.ln((x0, y0), (x0 + 46, y0), (190, 220, 238), 3)
    d.ln((2064, 430), (2440, 128), (50, 76, 116), 7)
    for k in range(9): d.ln((2070 + k * 44, 428 - k * 33), (2070 + k * 44, 400 - k * 33 + 60), (50, 76, 116), 4)
    d.rect(2430, 128, 2446, 478 - 36 * 8 + 20, (50, 76, 116), _INK, 2)
    # ---- floor: wood planks + a round braided rug
    ctx = _D(np.zeros((1, 1, 3), np.uint8), (0.92, 0.9, 0.96))
    floor = grad_img(FH, TW, ctx.c((70, 108, 160)), ctx.c((44, 70, 112)), 0.85)
    for y in (46, 108, 184): cv2.line(floor, (0, y), (TW, y), ctx.c((34, 56, 92)), 3)
    for i, y in enumerate((0, 46, 108, 184)):
        for x in range((i % 2) * 150, TW, 300): cv2.line(floor, (x, y), (x - 20 - i * 22, (46, 108, 184, 250)[i]), ctx.c((34, 56, 92)), 2)
    cv2.rectangle(floor, (0, 0), (TW, 10), ctx.c((190, 202, 208)), -1)
    for rx, ry, col in ((340, 74, (60, 56, 148)), (300, 64, (222, 232, 240)), (260, 54, (72, 70, 170)), (200, 40, (210, 150, 90)), (130, 26, (60, 56, 148))):
        cv2.ellipse(floor, (700, 112), (rx, ry), 0, 0, 360, ctx.c(col), -1, cv2.LINE_AA)
    cv2.ellipse(floor, (700, 112), (340, 74), 0, 0, 360, ctx.c(_INK), 3, cv2.LINE_AA)
    # ---- lights: lamp pool, moon through the window, TV flicker
    lights = np.zeros((H, W, 3), np.uint8)
    lights = _bloom(lights, [(831, 256, 120), (831, 300, 70)], (22, 70, 112), 56)
    pool = np.zeros_like(lights); cv2.ellipse(pool, (820, 590), (300, 60), 0, 0, 360, (12, 40, 66), -1)
    lights = cv2.add(lights, cv2.GaussianBlur(pool, (0, 0), 40))
    beam = np.zeros_like(lights); cv2.fillPoly(beam, [np.array([(884, 310), (1076, 310), (1230, 720), (800, 720)], np.int32)], (14, 10, 6), cv2.LINE_AA)
    lights = cv2.add(lights, cv2.GaussianBlur(beam, (0, 0), 30))
    return mk_env(wall, mid, floor, lights)



# ============================================================== DAD'S GARAGE  (cinder blocks, pegboard, bare bulb, coiled ROPE, open door to the night)
def _tool_hammer(d, x, y):
    d.ln((x, y), (x, y + 64), (70, 120, 176), 8); d.rect(x - 20, y - 12, x + 20, y + 6, (150, 154, 164), _INK, 3)


def _tool_wrench(d, x, y):
    d.ln((x, y + 6), (x, y + 70), (180, 184, 194), 9); d.circ(x, y, 14, (180, 184, 194), _INK, 3); d.circ(x, y, 6, (140, 146, 156))


def _tool_cutters(d, x, y):
    d.ln((x - 8, y + 90), (x - 2, y + 20), (60, 60, 200), 8); d.ln((x + 8, y + 90), (x + 2, y + 20), (60, 60, 200), 8)
    d.poly([(x - 14, y + 20), (x + 14, y + 20), (x + 8, y - 8), (x - 8, y - 8)], (176, 180, 190), _INK, 3)


def _tool_saw(d, x, y):
    d.poly([(x, y), (x + 70, y + 30), (x, y + 44)], (190, 194, 204), _INK, 3); d.rect(x - 18, y + 8, x, y + 38, (70, 120, 176), _INK, 3)


def _tool_pliers(d, x, y):
    d.ln((x - 6, y + 56), (x, y + 14), (60, 150, 230), 8); d.ln((x + 6, y + 56), (x, y + 14), (60, 150, 230), 8); d.poly([(x - 8, y + 14), (x + 8, y + 14), (x, y - 8)], (176, 180, 190), _INK, 2)


def _garage():
    wall = np.zeros((HZ, TW, 3), np.uint8); wall[:] = (150, 154, 160)
    d = _D(wall, (0.9, 0.9, 0.94))
    for i, y in enumerate(range(40, HZ, 38)):            # cinder blocks
        d.ln((0, y), (TW, y), (116, 120, 128), 3)
        for x in range((i % 2) * 60, TW, 120): d.ln((x, y), (x, y + 38), (116, 120, 128), 3)
    d.rect(0, 0, TW, 44, (60, 76, 104)); d.ln((0, 44), (TW, 44), _INK, 4)                     # rafters
    for x in range(0, TW, 170): d.rect(x, 0, x + 22, 44, (74, 94, 128))
    # pegboard with tool outlines
    d.rect(80, 84, 548, 322, (96, 134, 170), _INK, 5)
    for x in range(98, 540, 20):
        for y in range(100, 314, 20): d.circ(x, y, 2, (70, 104, 138))
    _tool_hammer(d, 130, 150); _tool_wrench(d, 210, 140); _tool_cutters(d, 300, 126); _tool_saw(d, 360, 150); _tool_pliers(d, 470, 150)
    d.rect(118, 250, 520, 262, (70, 120, 176), _INK, 3)
    for x in (150, 230, 310, 390, 470): d.rect(x - 14, 230, x + 14, 250, (190, 196, 206), _INK, 2)
    # the coil of ROPE on a hook
    d.ln((760, 150), (760, 176), (70, 70, 80), 6); d.circ(760, 150, 8, (150, 154, 164), _INK, 2)
    for k in range(5):  # coiled rope: separate loops with dark gaps
        d.ell(760, 252, 50 - k * 8, 78 - k * 11, _INK, 0, 0, 360, 9); d.ell(760, 252, 50 - k * 8, 78 - k * 11, (150, 196, 228) if k % 2 == 0 else (122, 170, 208), 0, 0, 360, 6)
    d.ell(760, 252, 12, 26, (140, 144, 152), 0, 0, 360, -1)
    d.ln((760, 332), (790, 380), (150, 196, 228), 8); d.ln((790, 380), (770, 430), (150, 196, 228), 8)
    # shelf with paint cans
    for y in (200, 330): d.rect(850, y, 1090, y + 12, (70, 112, 170), _INK, 3)
    for i, x in enumerate((862, 912, 962, 1012)):
        d.rect(x, 150, x + 40, 200, [(60, 60, 210), (200, 140, 70), (70, 190, 220), (100, 170, 90)][i], _INK, 3); d.rect(x - 2, 144, x + 42, 154, (190, 196, 206), _INK, 2)
    d.rect(870, 262, 940, 330, (110, 160, 205), _INK, 3); d.rect(950, 276, 1000, 330, (90, 130, 190), _INK, 3); d.circ(1050, 300, 24, (200, 150, 90), _INK, 3); d.rect(1030, 270, 1070, 280, (190, 196, 206), _INK, 2)
    # the open garage door: roll-up housing, night outside, street lamp
    d.rect(1150, 60, 1560, 472, (60, 76, 104), _INK, 6)
    for y in range(66, 466):
        t_ = (y - 66) / 400.0
        cv2.line(wall, (1158, y), (1552, y), (int(54 + 70 * t_), int(24 + 40 * t_), int(14 + 26 * t_)), 1)
    for _ in range(70): cv2.circle(wall, (int(_R.integers(1160, 1550)), int(_R.integers(70, 240))), 1, (236, 226, 206), -1)
    d.circ(1470, 120, 22, (224, 236, 242)); d.rect(1158, 380, 1552, 470, (66, 58, 66))
    for x, w in ((1170, 80), (1290, 110), (1420, 90)): d.rect(x, 300, x + w, 392, (44, 34, 44)); d.poly([(x - 8, 302), (x + w // 2, 262), (x + w + 8, 302)], (36, 26, 40))
    d.rect(1380, 190, 1388, 400, (40, 36, 44)); d.rect(1360, 184, 1388, 194, (40, 36, 44)); d.ell(1362, 196, 14, 5, (170, 235, 255))
    d.rect(1136, 36, 1576, 104, (176, 182, 192), _INK, 5)
    for x in range(1146, 1570, 24): d.ln((x, 38), (x, 102), (120, 126, 138), 3)
    d.rect(1140, 460, 1570, 474, (104, 108, 116), _INK, 3)
    # ---- mid
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); d = _D(mid, (0.9, 0.9, 0.94))
    d.rect(40, 392, 580, 410, (86, 130, 176), _INK, 4); d.rect(52, 410, 568, 478, (70, 110, 156), _INK, 4)
    for x0, x1 in ((64, 304), (316, 556)):
        d.rect(x0, 420, x1, 466, (84, 124, 168), _INK, 3); d.rect((x0 + x1) // 2 - 22, 438, (x0 + x1) // 2 + 22, 446, (190, 196, 206), _INK, 2)
    d.rect(84, 360, 124, 392, (60, 60, 190), _INK, 3); d.rect(96, 372, 112, 392, (150, 154, 164), _INK, 2); d.ln((124, 372), (150, 372), (150, 154, 164), 5)   # vice
    d.rect(250, 366, 282, 392, (190, 160, 130), _INK, 3); d.circ(236, 378, 10, (150, 154, 164), _INK, 2)                                               # mug + bolt
    d.rect(380, 372, 500, 392, (50, 50, 200), _INK, 3); d.rect(380, 360, 500, 374, (62, 62, 214), _INK, 3); d.rect(428, 352, 452, 362, (150, 154, 164), _INK, 2)  # open toolbox
    d.ln((520, 392), (520, 330), (70, 70, 80), 5); d.ln((520, 330), (568, 316), (70, 70, 80), 5); d.poly([(556, 310), (592, 316), (582, 336), (550, 326)], (120, 210, 250), _INK, 3)   # work lamp
    # red rolling tool cabinet
    d.rect(604, 330, 724, 468, (52, 52, 206), _INK, 4)
    for y in (350, 384, 418): d.rect(612, y, 716, y + 28, (64, 64, 222), _INK, 3); d.rect(648, y + 10, 680, y + 16, (200, 206, 214), _INK, 2)
    d.circ(620, 474, 6, (50, 50, 60), _INK, 2); d.circ(708, 474, 6, (50, 50, 60), _INK, 2)
    # hanging bulb
    d.ln((900, 44), (900, 118), (50, 50, 60), 4); d.rect(892, 118, 908, 134, (60, 56, 64), _INK, 2); _D(mid).circ(900, 146, 14, (150, 240, 255), _INK, 2)
    # right half: lawn mower, ladder, crates, bike
    d.rect(1700, 400, 1800, 440, (60, 60, 200), _INK, 3); d.circ(1716, 456, 18, (46, 44, 52), _INK, 3); d.circ(1790, 456, 18, (46, 44, 52), _INK, 3); d.ln((1790, 400), (1850, 330), (70, 70, 80), 6); d.ln((1830, 330), (1880, 330), (70, 70, 80), 7)
    for x in (1950, 2200): d.ln((x, 150), (x - 40, 478), (90, 150, 200), 8); d.ln((x + 60, 150), (x + 20, 478), (90, 150, 200), 8)
    for y in range(190, 470, 52):
        for x in (1950, 2200): d.ln((x - 6 - (y - 150) * .12, y), (x + 54 - (y - 150) * .12, y), (90, 150, 200), 6)
    d.rect(2290, 400, 2380, 478, (90, 140, 190), _INK, 3); d.rect(2300, 340, 2370, 400, (70, 120, 170), _INK, 3)
    d.circ(2480, 440, 36, (46, 44, 52), _INK, 4); d.circ(2480, 440, 20, (60, 60, 70)); d.circ(2400, 440, 36, (46, 44, 52), _INK, 4)
    # ---- floor: concrete, joints, oil stains, yellow safety line
    ctx = _D(np.zeros((1, 1, 3), np.uint8), (0.9, 0.9, 0.94))
    floor = grad_img(FH, TW, ctx.c((124, 126, 134)), ctx.c((72, 74, 82)), 0.85)
    for x in range(0, TW, 420): cv2.line(floor, (x, 0), (x - 120, FH), ctx.c((52, 54, 62)), 3)
    for y in (96, 190): cv2.line(floor, (0, y), (TW, y), ctx.c((52, 54, 62)), 3)
    for x, y, a, b in ((420, 130, 80, 22), (1200, 70, 110, 24), (1800, 170, 70, 18)): cv2.ellipse(floor, (x, y), (a, b), 0, 0, 360, ctx.c((52, 54, 62)), -1, cv2.LINE_AA)
    _specks(floor, 900, [(98, 100, 108), (66, 68, 76), (140, 142, 148)], (1, 3), 0, ctx)
    cv2.rectangle(floor, (0, 0), (TW, 8), ctx.c((176, 180, 190)), -1)
    for x in range(1140, 1580, 80): cv2.rectangle(floor, (x, 14), (x + 46, 26), (50, 200, 245), -1)
    lights = np.zeros((H, W, 3), np.uint8)
    lights = _bloom(lights, [(900, 146, 90)], (40, 120, 170), 60)
    lights = _bloom(lights, [(900, 250, 220)], (16, 46, 76), 90)
    pool = np.zeros_like(lights); cv2.ellipse(pool, (900, 600), (360, 64), 0, 0, 360, (18, 54, 90), -1)
    lights = cv2.add(lights, cv2.GaussianBlur(pool, (0, 0), 44))
    lights = _bloom(lights, [(1330, 380, 120)], (30, 18, 8), 50)
    return mk_env(wall, mid, floor, lights)



# ============================================================== MAILBOX STREET  (dawn, pastel houses, a row of mailboxes, lamps still on)
def _mailbox(d, x, top, col, s=1.0, flag=True, dent=False):
    d.rect(x - 9 * s, top + 58 * s, x + 9 * s, 478, (70, 112, 152), _INK, 2); d.rect(x - 22 * s, 440, x + 22 * s, 478, (70, 112, 152), _INK, 2) if s > 1.2 else None
    d.rect(x - 50 * s, top + 24 * s, x + 50 * s, top + 62 * s, col)
    d.ell(x, top + 24 * s, 50 * s, 28 * s, col, 0, 180, 360)
    d.ell(x, top + 24 * s, 50 * s, 28 * s, _INK, 0, 180, 360, 4)
    d.ln((x - 50 * s, top + 24 * s), (x - 50 * s, top + 62 * s), _INK, 4); d.ln((x + 50 * s, top + 24 * s), (x + 50 * s, top + 62 * s), _INK, 4); d.ln((x - 50 * s, top + 62 * s), (x + 50 * s, top + 62 * s), _INK, 4)
    d.ln((x + 38 * s, top + 8 * s), (x + 38 * s, top + 62 * s), tuple(max(0, c - 40) for c in col), 3)
    d.circ(x + 44 * s, top + 46 * s, 4 * s, (200, 210, 220), _INK, 2)
    d.rect(x - 24 * s, top + 40 * s, x + 14 * s, top + 54 * s, (240, 244, 246), _INK, 2)
    if flag:
        d.rect(x + 52 * s, top - 14 * s, x + 62 * s, top + 40 * s, (52, 52, 214), _INK, 3); d.rect(x + 52 * s, top - 14 * s, x + 80 * s, top + 4 * s, (52, 52, 214), _INK, 3)
    if dent:
        d.ln((x - 30 * s, top + 30 * s), (x - 12 * s, top + 46 * s), (140, 70, 20), 3); d.ln((x - 12 * s, top + 46 * s), (x - 24 * s, top + 54 * s), (140, 70, 20), 3)


def _lamppost(d, x, top, lit):
    d.rect(x - 6, top, x + 6, 478, (46, 44, 56), _INK, 2); d.rect(x - 6, top, x + 56, top + 9, (46, 44, 56)); d.poly([(x + 36, top + 9), (x + 68, top + 9), (x + 76, top + 28), (x + 28, top + 28)], (46, 44, 56), _INK, 2)
    _D(d.a).ell(x + 52, top + 29, 22, 8, lit)


def _street():
    G = (0.95, 0.88, 0.98); A = (16, 8, 6)
    wall = _sky([(0, (214, 142, 116)), (.45, (196, 156, 230)), (.8, (150, 190, 255)), (1, (170, 214, 255))])
    d = _D(wall, G, A); raw = _D(wall)
    raw.circ(520, 440, 150, (170, 204, 252)); raw.circ(520, 440, 90, (120, 196, 255)); raw.circ(520, 440, 58, (160, 226, 255))
    for cx, cy, a, b in ((300, 100, 200, 12), (860, 170, 260, 14), (1400, 90, 190, 12), (1950, 180, 250, 14), (2400, 110, 160, 11)):
        raw.ell(cx, cy, a, b, (190, 160, 240)); raw.ell(cx + 36, cy + 12, a * .55, b * .8, (160, 150, 238))
    for _ in range(40): cv2.circle(wall, (int(_R.integers(0, TW)), int(_R.integers(6, 90))), 1, (240, 226, 220), -1)
    _hillband(d, 404, 20, 3, (176, 168, 158), 1.0); _hillband(d, 430, 14, 5, (120, 150, 120), 2.0)
    # pastel houses
    HOUSES = [((196, 220, 250), (90, 100, 190)), ((200, 238, 206), (90, 130, 100)), ((240, 214, 200), (110, 84, 130)), ((190, 236, 250), (80, 120, 180)), ((220, 206, 244), (120, 90, 120))]
    for i, (wc, rc) in enumerate(HOUSES):
        x0 = 30 + i * 500; w = 400 if i % 2 == 0 else 360; top = 236 + (i % 3) * 18
        d.rect(x0, top, x0 + w, 470, wc, (84, 80, 104), 4)
        for y in range(top + 20, 470, 26): d.ln((x0, y), (x0 + w, y), tuple(max(0, c - 22) for c in wc), 2)
        d.poly([(x0 - 24, top + 2), (x0 + w // 2, top - 96), (x0 + w + 24, top + 2)], rc, (46, 40, 64), 4)
        if i % 2 == 0: d.rect(x0 + w - 30, top - 70, x0 + w - 4, top - 20, (90, 100, 170), _INK, 3)
        d.rect(x0 + w // 2 - 30, top + 80, x0 + w // 2 + 30, 470, (74, 100, 150), _INK, 4); d.circ(x0 + w // 2 + 20, top + 150, 4, (60, 200, 240))
        for wx in (x0 + 36, x0 + w - 110):
            lit_ = (i in (1, 3))
            _win(d, wx, top + 56, 74, 84, (236, 218, 176), glass_d=_D(wall) if lit_ else None) if not lit_ else _win(d, wx, top + 56, 74, 84, (110, 206, 255), glass_d=raw)
    # telephone wires (periodic-safe: only between 1300 and 2300)
    for k in range(3):
        pts = [(1310 + (2300 - 1310) * t / 20.0, 262 + k * 14 + 36 * math.sin(math.pi * t / 20.0)) for t in range(21)]
        cv2.polylines(wall, [np.array(pts, np.int32)], False, d.c((60, 56, 72)), 2, cv2.LINE_AA)
    # ---- mid
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); d = _D(mid, G, A); raw = _D(mid)
    for x, r in ((70, 40), (560, 36), (1180, 44), (1760, 38), (2330, 42)): _bush(d, x, 440, r)
    for x0 in (250, 1000, 1900):
        for x in range(x0, x0 + 300, 26): d.poly([(x, 478), (x, 428), (x + 11, 416), (x + 22, 428), (x + 22, 478)], (240, 244, 246))
        d.rect(x0, 436, x0 + 300, 446, (214, 220, 226)); d.rect(x0, 462, x0 + 300, 470, (214, 220, 226))
    _lamppost(d, 330, 220, (140, 226, 255)); _lamppost(d, 1760, 220, (140, 226, 255))
    d.rect(1306, 130, 1322, 478, (60, 84, 112), _INK, 2); d.rect(1276, 148, 1352, 160, (60, 84, 112), _INK, 2); d.rect(1286, 176, 1342, 186, (60, 84, 112), _INK, 2)
    d.rect(2292, 130, 2308, 478, (60, 84, 112), _INK, 2); d.rect(2262, 148, 2338, 160, (60, 84, 112), _INK, 2)
    # THE mailbox (big, centre, dented) + neighbours' mailboxes
    _mailbox(d, 700, 232, (210, 120, 46), 1.45, True, True)
    for x, col, fl in ((130, (80, 160, 90), False), (1160, (60, 60, 210), True), (1560, (60, 190, 240), False), (2060, (200, 130, 60), True), (2440, (236, 236, 240), False)):
        _mailbox(d, x, 330, col, 0.85, fl)
    d.rect(960, 392, 1000, 478, (60, 60, 214), _INK, 3); d.rect(952, 384, 1008, 396, (74, 74, 228), _INK, 3); d.circ(980, 404, 7, (140, 140, 150), _INK, 2)   # fire hydrant
    d.rect(1360, 360, 1450, 478, (110, 150, 80), _INK, 3); d.rect(1352, 352, 1458, 366, (96, 134, 68), _INK, 3); d.rect(1750, 400, 1830, 478, (130, 134, 144), _INK, 3)  # bins
    # ---- floor: sidewalk, curb, road with dashed line, a puddle that holds the dawn
    ctx = _D(np.zeros((1, 1, 3), np.uint8), G, A)
    floor = np.zeros((FH, TW, 3), np.uint8)
    floor[:] = ctx.c((92, 90, 100))
    floor[:] = grad_img(FH, TW, ctx.c((100, 98, 108)), ctx.c((58, 56, 66)), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 72), ctx.c((196, 196, 206)), -1)
    for x in range(0, TW, 180): cv2.line(floor, (x, 0), (x - 50, 72), ctx.c((140, 140, 152)), 3)
    cv2.rectangle(floor, (0, 72), (TW, 86), ctx.c((218, 218, 226)), -1); cv2.line(floor, (0, 86), (TW, 86), ctx.c((60, 58, 70)), 3)
    for x in range(0, TW, 260): cv2.rectangle(floor, (x, 190), (x + 130, 200), (80, 210, 245), -1)
    _specks(floor, 1100, [(78, 76, 86), (120, 118, 128), (52, 50, 60)], (1, 3), 90, ctx)
    cv2.ellipse(floor, (1320, 158), (150, 20), 0, 0, 360, ctx.c((200, 176, 214)), -1, cv2.LINE_AA); cv2.ellipse(floor, (1300, 154), (80, 8), 0, 0, 360, (200, 226, 255), -1, cv2.LINE_AA)
    cv2.ellipse(floor, (420, 220), (70, 14), 0, 0, 360, ctx.c((200, 176, 214)), -1, cv2.LINE_AA)
    cv2.ellipse(floor, (900, 160), (46, 12), 0, 0, 360, ctx.c((50, 50, 60)), -1, cv2.LINE_AA)   # manhole
    # ---- lights
    lights = np.zeros((H, W, 3), np.uint8)
    lights = _bloom(lights, [(520, 440, 190)], (20, 64, 118), 70)
    lights = _bloom(lights, [(382, 250, 40), (1812, 250, 40)], (14, 56, 88), 30)
    return mk_env(wall, mid, floor, lights)


# >>> ENVS (each one is pushed on its own)
ENVS['lawn_ring_day'] = _lawn_ring('day')
ENVS['lawn_ring_dusk'] = _lawn_ring('dusk')
ENVS['lawn_ring_night'] = _lawn_ring('night')
ENVS['kitchen'] = _kitchen()
ENVS['living_room'] = _living_room()
ENVS['dad_garage'] = _garage()
ENVS['mailbox_street'] = _street()


# ============================================================== contact sheet: references/envs-A.jpg
NAMES = ['lawn_ring_day', 'lawn_ring_dusk', 'lawn_ring_night', 'kitchen', 'living_room', 'dad_garage', 'mailbox_street']


def sheet(path=None):
    """named 3-column grid of every env in this file, each with HERO_18 + LILY_9 for scale."""
    from engine.extra.cast import put
    cam = Cam(1.0, W / 2, H / 2); tiles = []
    for n in NAMES:
        begin_frame()
        img = background(cam, n, 0, 0, 0, 1.0, 1.0)
        for x, who in ((250, 'HERO_18'), (520, 'LILY_9')):
            shadow(img, cam, x, GY, 26, 5); put(img, cam, who, x, GY)
        t = cv2.resize(finish(img, new_fx(), 0.0), (640, 360), interpolation=cv2.INTER_AREA)
        cv2.rectangle(t, (0, 0), (640, 32), (22, 20, 26), -1)
        cv2.putText(t, n, (12, 23), cv2.FONT_HERSHEY_SIMPLEX, 0.72, (255, 255, 255), 2, cv2.LINE_AA)
        cv2.rectangle(t, (0, 0), (639, 359), (22, 20, 26), 2)
        tiles.append(t)
    while len(tiles) % 3: tiles.append(np.full((360, 640, 3), 22, np.uint8))
    rows = [np.concatenate(tiles[i:i + 3], axis=1) for i in range(0, len(tiles), 3)]
    path = path or os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'references', 'envs-A.jpg'))
    cv2.imwrite(path, np.concatenate(rows, axis=0), [cv2.IMWRITE_JPEG_QUALITY, 88])
    return path


if __name__ == '__main__':
    print(sheet())
