"""envs_3 (envC): tv_studio, driveway_truck, meeting_room, vance_office, road_wall, road_gate + walk_land(t, season, tod).
Mr. Vance / TV-show world. Flat-vector demo2 look, colours BGR. Each env = mk_env(wall 470x2560, mid 480x2560 (black = transparent), floor 250x2560, lights 720x1280).
Registered in ENVS on import.  `python3 -m engine.extra.envs_3` writes references/envs-C.jpg (named grid)."""
from engine.core import *

_R = np.random.default_rng(303)
_INK = (30, 24, 34)
_HW = TW // 2   # every env is drawn 1280 wide and tiled twice (seamless scrolling)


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
        cv2.fillPoly(s.a, [p], s.c(col), cv2.LINE_AA)
        if ol is not None: cv2.polylines(s.a, [p], True, s.c(ol), th, cv2.LINE_AA)

    def circ(s, x, y, r, col, ol=None, th=3):
        cv2.circle(s.a, (int(x), int(y)), int(r), s.c(col), -1, cv2.LINE_AA)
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
    """drawn 1280 wide -> tiled to 2560 so the scroll is seamless. lights is 720x1280 (screen sized)."""
    tl = lambda a: np.concatenate([a, a], axis=1)
    return mk_env(tl(wall), tl(mid), tl(floor), lights)


def _blank():
    return (np.zeros((HZ, _HW, 3), np.uint8), np.zeros((HZ + 10, _HW, 3), np.uint8),
            np.zeros((FH, _HW, 3), np.uint8), np.zeros((H, W, 3), np.uint8))


# ============================================================== TV STUDIO
def _tv_studio():
    wall = _grad(HZ, _HW, (44, 18, 34), (96, 40, 84), 1.1)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (84, 52, 58), (44, 26, 34), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    # side neon strips + soft wall panels
    for x in range(0, _HW, 160):
        d.rect(x, 0, x + 156, HZ, (60 + (x // 160 % 2) * 12, 26, 50 + (x // 160 % 2) * 12))
        d.ln((x, 0), (x, HZ), (30, 16, 30), 3)
    # big LED screen wall
    d.rect(110, 78, 1170, 392, (70, 70, 80), _INK, 5)
    sc = _grad(296, 1036, (210, 120, 40), (150, 40, 210), 1.0)
    wall[88:384, 120:1156] = sc
    s2 = _D(wall)
    # skyline silhouette on the screen
    for i, x in enumerate(range(130, 1150, 56)):
        hgt = 70 + int(_R.integers(0, 120))
        s2.rect(x, 384 - hgt, x + 48, 384, (90, 30, 90))
        for wy in range(384 - hgt + 12, 376, 24):
            for wx in (x + 10, x + 28):
                if _R.random() < .55: s2.rect(wx, wy, wx + 8, wy + 10, (110, 230, 250))
    s2.circ(900, 190, 58, (120, 220, 250)); s2.circ(900, 190, 40, (200, 250, 255))
    for r in (84, 112): s2.circ(900, 190, r, None, (150, 230, 250), 2) if False else cv2.circle(wall, (900, 190), r, (230, 200, 120), 2, cv2.LINE_AA)
    cv2.rectangle(wall, (110, 78), (1170, 392), _INK, 5)
    # truss + lamps
    d.rect(0, 22, _HW, 44, (96, 92, 100), _INK, 3)
    for x in range(0, _HW, 36): d.ln((x, 22), (x + 18, 44), (60, 58, 64), 2)
    for i, x in enumerate(range(80, _HW, 140)):
        d.rect(x - 16, 44, x + 16, 74, (60, 58, 66), _INK, 3)
        d.circ(x, 78, 11, (190, 240, 255), _INK, 2)
        _cone(lights, x, 78 + 6, x - 70 + (i % 3) * 20, x + 70 + (i % 3) * 20, 560, (26, 20, 30) if i % 2 else (34, 24, 20))
    # ON AIR sign
    d.rect(28, 404, 208, 452, (36, 30, 190), _INK, 4)
    d.rect(38, 412, 198, 444, (50, 50, 240))
    cv2.putText(wall, "ON AIR", (62, 438), cv2.FONT_HERSHEY_DUPLEX, 0.95, (240, 245, 255), 2, cv2.LINE_AA)
    lights = _bloom(lights, [(118, 428, 80)], (20, 26, 110), 30)
    m = _D(mid)
    # host desk
    m.rect(690, HZ - 102, 1030, HZ - 6, (90, 130, 190), _INK, 4)
    m.rect(676, HZ - 118, 1044, HZ - 98, (150, 190, 230), _INK, 4)
    m.rect(716, HZ - 86, 1004, HZ - 28, (60, 90, 150), _INK, 3)
    m.circ(860, HZ - 57, 20, (110, 220, 250), _INK, 2)
    for x in (730, 990): m.rect(x, HZ - 154, x + 24, HZ - 118, (230, 230, 236), _INK, 2)   # mugs
    # TV camera on tripod
    for cx in (1190,):
        for dx in (-34, 0, 34): m.ln((cx, HZ - 70), (cx + dx, HZ - 4), (70, 70, 80), 5)
        m.rect(cx - 8, HZ - 100, cx + 8, HZ - 66, (80, 80, 92), _INK, 2)
        m.rect(cx - 52, HZ - 168, cx + 36, HZ - 100, (60, 60, 72), _INK, 4)
        m.rect(cx - 74, HZ - 156, cx - 52, HZ - 112, (40, 40, 52), _INK, 3)
        m.circ(cx + 26, HZ - 150, 6, (40, 40, 240))
    # floor: glossy stage, tape lines, light pools, reflections
    f = _D(floor)
    for x in range(0, _HW, 80): cv2.line(floor, (x, 0), (x - 50, FH), (60, 38, 46), 2)
    f.rect(0, 2, _HW, 14, (230, 220, 230))
    for x in range(10, _HW, 40): f.circ(x, 8, 4, (90, 230, 250))
    f.ell(300, 120, 230, 40, (112, 72, 82))
    f.ell(300, 120, 140, 22, (140, 92, 100))
    for x in range(80, _HW, 220): cv2.line(floor, (x, 30), (x + 60, 240), (86, 60, 72), 3)
    cv2.rectangle(floor, (0, 168), (_HW, 174), (120, 190, 240), -1)
    cv2.rectangle(wall, (0, HZ - 4), (_HW, HZ), (40, 22, 40), -1)
    lights = _bloom(lights, [(640, 230, 360)], (30, 12, 34), 90)
    lights = _bloom(lights, [(300, 610, 220)], (40, 34, 44), 60)
    return _finish(wall, mid, floor, lights)


# ============================================================== DRIVEWAY + BLACK TRUCK
def _tree(d, x, base, s=1.0, col=(80, 150, 70), dk=(60, 120, 56)):
    d.rect(x - 9 * s, base - 80 * s, x + 9 * s, base, (60, 84, 120), _INK, 3)
    for dx, dy, r in ((0, 140, 54), (-34, 110, 40), (34, 110, 40), (0, 96, 42)):
        d.circ(x + dx * s, base - dy * s, r * s, col, _INK, 3)
    d.circ(x + 14 * s, base - 150 * s, 24 * s, dk)


def _driveway_truck():
    wall = _grad(HZ, _HW, (200, 150, 96), (200, 214, 250), 1.0)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (150, 156, 164), (110, 116, 126), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    # warm late sun + clouds
    d.circ(1080, 330, 70, (190, 230, 255)); d.circ(1080, 330, 44, (220, 245, 255))
    for cx, cy, a in ((260, 120, 110), (700, 80, 150), (1050, 150, 120)):
        d.ell(cx, cy, a, 22, (240, 244, 252)); d.ell(cx + 40, cy - 14, a // 2, 20, (250, 252, 255))
    # far hills + neighbour houses
    pts = [(x, 392 + 22 * math.sin(2 * math.pi * 2 * x / _HW) + 10 * math.sin(2 * math.pi * 5 * x / _HW)) for x in range(0, _HW + 8, 8)]
    d.poly(pts + [(_HW, HZ), (0, HZ)], (120, 160, 96))
    for x, col, rf in ((640, (150, 200, 240), (60, 60, 150)), (900, (200, 220, 170), (80, 90, 120)), (1190, (170, 180, 230), (70, 80, 150))):
        d.rect(x - 80, 360, x + 80, HZ, col, _INK, 3)
        d.poly([(x - 100, 362), (x, 296), (x + 100, 362)], rf, _INK, 3)
        d.rect(x - 52, 396, x - 22, 428, (230, 240, 190), _INK, 2); d.rect(x + 22, 396, x + 52, 428, (230, 240, 190), _INK, 2)
    for x, s_ in ((560, 1.0), (770, 1.2), (1060, .9), (1250, 1.1), (30, 1.1)): _tree(d, x, HZ, s_)
    # white picket fence
    for x in range(0, _HW, 26):
        d.rect(x, HZ - 66, x + 16, HZ, (250, 250, 252), (150, 150, 160), 2)
    d.rect(0, HZ - 54, _HW, HZ - 44, (240, 240, 246), (150, 150, 160), 2)
    m = _D(mid)
    # house on the left with a garage door
    m.rect(0, HZ - 330, 560, HZ, (170, 200, 240), _INK, 4)
    m.poly([(-20, HZ - 330), (280, HZ - 450), (580, HZ - 330)], (66, 70, 150), _INK, 4)
    m.rect(60, HZ - 280, 170, HZ - 190, (230, 240, 190), _INK, 3); m.ln((115, HZ - 280), (115, HZ - 190), _INK, 3); m.ln((60, HZ - 235), (170, HZ - 235), _INK, 3)
    m.rect(190, HZ - 215, 540, HZ, (210, 214, 222), _INK, 4)           # garage door
    for yy in range(HZ - 215 + 44, HZ, 44): m.ln((190, yy), (540, yy), (150, 156, 168), 3)
    for xx in range(215, 540, 90):
        m.rect(xx, HZ - 196, xx + 66, HZ - 176, (150, 156, 168), None); m.rect(xx + 8, HZ - 192, xx + 58, HZ - 180, (230, 240, 190))
    m.rect(205, HZ - 78, 240, HZ - 60, (120, 126, 140))
    # the black truck (big pickup, facing left, parked on the driveway)
    TX = 690
    body = [(TX - 60, HZ - 26), (TX - 66, HZ - 120), (TX - 20, HZ - 150), (TX + 84, HZ - 156), (TX + 130, HZ - 232), (TX + 262, HZ - 236),
            (TX + 300, HZ - 160), (TX + 520, HZ - 160), (TX + 534, HZ - 28)]
    m.poly(body, (56, 48, 58), _INK, 4)
    m.poly([(TX + 138, HZ - 220), (TX + 250, HZ - 224), (TX + 280, HZ - 164), (TX + 100, HZ - 164)], (190, 170, 130), _INK, 3)    # windows
    m.ln((TX + 196, HZ - 224), (TX + 196, HZ - 164), _INK, 3)
    m.ln((TX + 60, HZ - 160), (TX + 72, HZ - 40), (30, 26, 34), 3)
    m.rect(TX + 520, HZ - 150, TX + 534, HZ - 130, (60, 60, 240), _INK, 2)                                                       # tail light
    m.rect(TX - 62, HZ - 100, TX - 40, HZ - 74, (190, 250, 255), _INK, 2)                                                        # headlight
    m.rect(TX - 66, HZ - 70, TX - 36, HZ - 46, (170, 170, 178), _INK, 3)                                                         # grill
    m.rect(TX - 70, HZ - 38, TX + 534, HZ - 26, (150, 150, 160), _INK, 3)                                                        # bumper
    m.ln((TX - 18, HZ - 146), (TX + 84, HZ - 150), (120, 108, 124), 3); m.ln((TX + 300, HZ - 156), (TX + 520, HZ - 156), (120, 108, 124), 3)
    for wx in (TX + 40, TX + 400):
        m.circ(wx, HZ - 24, 46, (34, 30, 38), _INK, 4); m.circ(wx, HZ - 24, 22, (170, 170, 180), _INK, 3); m.circ(wx, HZ - 24, 6, (80, 80, 90))
    # floor: concrete drive, lawn strip, joints, oil stain
    f = _D(floor)
    f.rect(0, 0, _HW, 24, (70, 150, 84)); f.rect(0, 22, _HW, 30, (170, 172, 182), _INK, 2)
    for x in range(0, _HW, 220): cv2.line(floor, (x, 30), (x - 40, FH), (90, 96, 108), 3)
    for yy in (120, 196): cv2.line(floor, (0, yy), (_HW, yy), (96, 102, 114), 2)
    f.ell(940, 96, 70, 11, (84, 86, 98)); f.ell(910, 92, 38, 6, (64, 66, 78))
    for _ in range(260):
        x = int(_R.integers(0, _HW)); y = int(_R.integers(34, FH)); v = int(_R.integers(120, 190))
        cv2.circle(floor, (x, y), 1, (v, v + 4, v + 10), -1)
    lights = _bloom(lights, [(1080, 330, 150)], (40, 90, 140), 70)
    return _finish(wall, mid, floor, lights)


# ============================================================== MEETING ROOM (glass boardroom, daytime)
def _meeting_room():
    wall = _grad(HZ, _HW, (214, 206, 190), (232, 226, 214), 1.0)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (150, 118, 96), (110, 86, 72), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    # ceiling strip + panel lights
    d.rect(0, 0, _HW, 36, (236, 232, 226), _INK, 3)
    for x in range(70, _HW, 190): d.rect(x, 10, x + 110, 26, (250, 252, 255), (150, 150, 160), 2)
    # glass window wall with the city (right)
    d.rect(660, 66, 1250, 410, (80, 70, 60), _INK, 5)
    sky = _grad(340, 580, (250, 214, 150), (252, 240, 214), 1.0)
    wall[72:412 - 2, 666:1246] = sky[:338]
    for i, x in enumerate(range(670, 1240, 46)):
        hgt = 70 + int(_R.integers(0, 150))
        d.rect(x, 408 - hgt, x + 40, 408, (176, 150, 134) if i % 2 else (196, 170, 150), (120, 100, 92), 2)
        for wy in range(408 - hgt + 10, 400, 22):
            if _R.random() < .6: d.rect(x + 8, wy, x + 30, wy + 8, (250, 240, 214))
    for x in (856, 1052): d.rect(x, 66, x + 10, 410, (80, 70, 60), _INK, 3)       # window frames
    d.ln((680, 360), (840, 90), (255, 252, 245), 6); d.ln((716, 380), (800, 250), (255, 252, 245), 4)   # glass shine
    d.rect(660, 66, 1250, 410, None, _INK, 5)
    # whiteboard with a rising ratings chart (left)
    d.rect(70, 92, 560, 356, (252, 252, 252), (112, 112, 120), 8)
    d.rect(76, 98, 554, 350, (250, 250, 250))
    d.ln((110, 320), (110, 130), (90, 90, 100), 4); d.ln((110, 320), (520, 320), (90, 90, 100), 4)
    for i, hh in enumerate((40, 62, 80, 112, 134, 170)):
        x = 140 + i * 62
        d.rect(x, 320 - hh, x + 40, 320, (70, 70, 230) if i == 5 else (200, 130, 60), _INK, 2)
    pts = [(160 + i * 62, 320 - hh - 24) for i, hh in enumerate((40, 62, 80, 112, 134, 170))]
    cv2.polylines(wall, [np.array(pts, np.int32)], False, (60, 160, 60), 5, cv2.LINE_AA)
    cv2.arrowedLine(wall, pts[-2], (pts[-1][0] + 16, pts[-1][1] - 10), (60, 160, 60), 5, cv2.LINE_AA, tipLength=.6)
    d.rect(140, 338, 300, 346, (150, 150, 158))   # marker tray
    for k, c in enumerate(((60, 60, 230), (200, 120, 60), (60, 60, 60))): d.rect(320 + k * 24, 336, 336 + k * 24, 346, c, _INK, 1)
    d.rect(0, HZ - 10, _HW, HZ, (170, 160, 150))
    m = _D(mid)
    # long conference table + chairs
    m.rect(120, HZ - 96, 1160, HZ - 70, (120, 160, 210), _INK, 4)
    m.rect(120, HZ - 70, 1160, HZ - 58, (80, 110, 160), _INK, 3)
    m.rect(210, HZ - 58, 240, HZ - 2, (80, 80, 92), _INK, 3); m.rect(1040, HZ - 58, 1070, HZ - 2, (80, 80, 92), _INK, 3)
    for x in range(170, 1130, 130):
        m.rect(x, HZ - 150, x + 62, HZ - 112, (60, 74, 120), _INK, 3)      # chair backs
        m.rect(x + 22, HZ - 112, x + 40, HZ - 96, (50, 50, 60), _INK, 2)
    for x in (230, 560, 900):
        m.poly([(x, HZ - 98), (x + 66, HZ - 98), (x + 56, HZ - 128), (x + 12, HZ - 128)], (200, 200, 210), _INK, 2)   # laptops
    for x in (420, 760, 1050):
        m.rect(x, HZ - 120, x + 20, HZ - 98, (240, 240, 246), _INK, 2)            # cups
    m.rect(690, HZ - 118, 770, HZ - 98, (110, 150, 90), _INK, 2); m.circ(730, HZ - 126, 14, (90, 190, 100), _INK, 2)          # plant
    f = _D(floor)
    f.rect(0, 0, _HW, 10, (96, 74, 62))
    for x in range(0, _HW, 180): cv2.line(floor, (x, 10), (x - 90, FH), (96, 74, 62), 2)
    f.ell(640, 160, 420, 46, (132, 104, 88)); f.ell(640, 160, 300, 30, (146, 118, 100))
    lights = _bloom(lights, [(950, 230, 200)], (70, 90, 110), 90)
    for x in range(120, _HW, 190): _cone(lights, x + 55, 20, x - 20, x + 130, 240, (14, 14, 12))
    return _finish(wall, mid, floor, lights)


# ============================================================== VANCE'S OFFICE (rich, warm, night skyline)
def _vance_office():
    wall = _grad(HZ, _HW, (40, 30, 70), (64, 44, 118), 1.0)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (40, 34, 108), (24, 18, 62), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    # wood panelling
    for x in range(0, _HW, 96):
        d.rect(x, 0, x + 92, HZ, (44, 70, 132), None)
        d.rect(x + 12, 50, x + 80, HZ - 50, (56, 88, 160), (30, 50, 100), 3)
    d.rect(0, 0, _HW, 36, (30, 50, 100), _INK, 3); d.rect(0, HZ - 24, _HW, HZ, (30, 50, 100), _INK, 3)
    # tall window with night skyline (centre-left)
    d.rect(300, 70, 820, 440, (60, 40, 30), _INK, 6)
    wall[78:434, 308:812] = _grad(356, 504, (70, 30, 20), (150, 80, 60), 1.0)
    for x in range(322, 806, 4):
        if _R.random() < .06: cv2.circle(wall, (x, int(_R.integers(90, 190))), 1, (230, 230, 240), -1)
    d.circ(720, 140, 26, (220, 236, 246)); d.circ(710, 134, 6, (190, 204, 214))
    for i, x in enumerate(range(312, 800, 52)):
        hgt = 90 + int(_R.integers(0, 160))
        d.rect(x, 432 - hgt, x + 46, 432, (60, 36, 40), None)
        for wy in range(432 - hgt + 10, 424, 20):
            for wx in (x + 8, x + 26):
                if _R.random() < .5: d.rect(wx, wy, wx + 10, wy + 8, (120, 220, 250))
    d.rect(300, 70, 820, 440, None, _INK, 6); d.rect(552, 70, 566, 440, (60, 40, 30), _INK, 3)
    # framed TV screens + gold trophy shelf (right)
    for i, (x, y) in enumerate(((900, 70), (1050, 70), (900, 210), (1050, 210))):
        d.rect(x, y, x + 130, y + 110, (30, 26, 30), (110, 190, 230), 5)
        d.rect(x + 8, y + 8, x + 122, y + 102, (170, 130, 80) if i % 2 else (90, 60, 140))
        cv2.line(wall, (x + 65, y + 44), (x + 65, y + 82), (30, 215, 250), 4); cv2.circle(wall, (x + 65, y + 34), 9, (240, 240, 240), -1)
    d.rect(0, HZ - 10, _HW, HZ, (30, 40, 90))
    # big desk + leather chair + lamp + gold bars on wall
    m = _D(mid)
    m.rect(560, HZ - 104, 1130, HZ - 78, (40, 70, 140), _INK, 4)
    m.rect(580, HZ - 78, 1110, HZ - 4, (50, 86, 168), _INK, 4)
    m.rect(612, HZ - 66, 1078, HZ - 20, (44, 72, 150), (110, 190, 230), 3)
    m.rect(870, HZ - 56, 940, HZ - 30, (60, 210, 250), _INK, 2)
    m.rect(1000, HZ - 134, 1060, HZ - 104, (30, 50, 90), _INK, 3); m.rect(1010, HZ - 128, 1050, HZ - 108, (70, 200, 250))  # laptop
    m.rect(640, HZ - 130, 676, HZ - 104, (200, 210, 230), _INK, 2); m.circ(658, HZ - 136, 10, (230, 240, 250), _INK, 2)     # globe-ish
    m.rect(740, HZ - 128, 760, HZ - 104, (90, 90, 100), _INK, 2); m.poly([(716, HZ - 128), (784, HZ - 128), (760, HZ - 164), (740, HZ - 164)], (120, 220, 250), _INK, 3)  # lamp
    m.rect(830, HZ - 274, 940, HZ - 108, (40, 36, 100), _INK, 5); m.rect(842, HZ - 262, 928, HZ - 124, (56, 50, 130)) # high-back chair
    m.rect(1140, HZ - 140, 1200, HZ - 4, (60, 90, 80), _INK, 3); m.circ(1170, HZ - 160, 34, (80, 150, 90), _INK, 3); m.circ(1150, HZ - 138, 22, (70, 130, 80), _INK, 3)
    # floor: red carpet + gold border + rug
    f = _D(floor)
    f.rect(0, 0, _HW, 14, (30, 50, 100), _INK, 2)
    f.rect(120, 40, 1160, 220, (54, 40, 150), (90, 190, 240), 5)
    f.rect(150, 62, 1130, 198, (60, 46, 170), (90, 190, 240), 2)
    for x in range(180, 1130, 70): cv2.line(floor, (x, 70), (x, 190), (70, 56, 190), 2)
    f.circ(640, 130, 48, (90, 190, 240), (50, 120, 190), 3); f.circ(640, 130, 26, (60, 46, 170))
    lights = _bloom(lights, [(560, 250, 200), (1000, 260, 180)], (22, 40, 60), 90)
    lights = _bloom(lights, [(750, 330, 40)], (30, 70, 90), 30)
    return _finish(wall, mid, floor, lights)


# ============================================================== ROAD + WALL (cold grey morning, brick wall across the road)
def _road_floor(floor, dashes=True, col_edge=(190, 190, 196)):
    f = _D(floor)
    f.rect(0, 0, _HW, 18, (82, 110, 86)); f.rect(0, 16, _HW, 26, col_edge, _INK, 2)
    for _ in range(420):
        x = int(_R.integers(0, _HW)); y = int(_R.integers(30, FH)); v = int(_R.integers(54, 108))
        cv2.circle(floor, (x, y), int(_R.integers(1, 3)), (v, v + 2, v + 8), -1)
    for x in range(0, _HW, 70): cv2.line(floor, (x, 26), (x - 6, FH), (58, 58, 66), 1)
    if dashes:
        for x in range(30, _HW, 190): f.rect(x, 188, x + 90, 198, (210, 226, 240))
    f.rect(0, 238, _HW, FH, (40, 40, 48))


def _road_wall():
    wall = _grad(HZ, _HW, (170, 156, 150), (222, 214, 206), 1.0)      # cold overcast morning
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (92, 90, 100), (60, 60, 70), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    for cx, cy, a in ((180, 90, 160), (620, 150, 200), (1100, 80, 170)):
        d.ell(cx, cy, a, 26, (206, 200, 196)); d.ell(cx + 60, cy + 20, a // 2, 18, (190, 184, 180))
    d.circ(300, 250, 44, (200, 232, 250)); d.circ(300, 250, 26, (232, 246, 255))
    pts = [(x, 372 + 30 * math.sin(2 * math.pi * 2 * x / _HW + 1) + 14 * math.sin(2 * math.pi * 5 * x / _HW)) for x in range(0, _HW + 8, 8)]
    d.poly(pts + [(_HW, HZ), (0, HZ)], (116, 130, 118))
    pts = [(x, 420 + 18 * math.sin(2 * math.pi * 3 * x / _HW) + 8 * math.sin(2 * math.pi * 7 * x / _HW + 2)) for x in range(0, _HW + 8, 8)]
    d.poly(pts + [(_HW, HZ), (0, HZ)], (96, 124, 96))
    for x in range(40, _HW, 120):         # bare grey fence posts
        d.rect(x, 430, x + 6, HZ, (120, 110, 104)); 
    d.ln((0, 440), (_HW, 440), (130, 120, 112), 2); d.ln((0, 458), (_HW, 458), (130, 120, 112), 2)
    m = _D(mid)
    # the wall: tall brick wall standing across the road (right of centre)
    X0, X1, Y0 = 640, 1240, HZ - 330
    m.rect(X0, Y0, X1, HZ + 4, (60, 78, 160), _INK, 5)
    for r, yy in enumerate(range(Y0 + 6, HZ, 32)):
        m.ln((X0, yy), (X1, yy), (36, 44, 100), 3)
        for xx in range(X0 + (0 if r % 2 else 30), X1, 60): m.ln((xx, yy), (xx, yy + 32), (36, 44, 100), 3)
    m.rect(X0 - 12, Y0 - 22, X1 + 12, Y0 + 2, (150, 156, 168), _INK, 4)          # cap stones
    for k in range(14):                                                             # hazard stripes at the base
        x = X0 + k * 42
        m.poly([(x, HZ - 40), (x + 21, HZ - 40), (x + 42, HZ), (x + 21, HZ)], (30, 210, 250), None)
    m.rect(X0, HZ - 42, X1, HZ, None, _INK, 3)
    m.rect(X0 + 250, Y0 + 60, X0 + 360, Y0 + 120, (40, 40, 220), _INK, 4)           # red STOP plate (no words)
    m.rect(X0 + 266, Y0 + 84, X0 + 344, Y0 + 96, (240, 240, 244), None)
    # cones + wooden sawhorse in front on both sides
    for x in (560, 598):
        m.poly([(x - 18, HZ - 2), (x + 18, HZ - 2), (x + 8, HZ - 50), (x - 8, HZ - 50)], (30, 130, 250), _INK, 3)
        m.rect(x - 10, HZ - 30, x + 10, HZ - 22, (240, 240, 244), None)
    # distant trucks / crows
    for x, y in ((420, 140), (470, 112), (1180, 200)): d.ln((x - 14, y), (x, y - 8), (60, 56, 60), 3); d.ln((x, y - 8), (x + 14, y), (60, 56, 60), 3)
    f = floor
    _road_floor(f)
    # the road bends around the wall: gravel detour path on the lawn strip
    fd = _D(floor)
    fd.poly([(620, 20), (1180, 20), (1230, 2), (560, 2)], (96, 130, 150))
    for x in range(580, 1230, 26): cv2.circle(floor, (x, 12), 2, (140, 170, 190), -1)
    lights = _bloom(lights, [(300, 250, 140)], (40, 56, 70), 80)
    return _finish(wall, mid, floor, lights)


# ============================================================== ROAD + CLOSED GATE (night, chain + padlock)
def _road_gate():
    wall = _grad(HZ, _HW, (40, 22, 14), (90, 56, 40), 1.2)
    mid = np.zeros((HZ + 10, _HW, 3), np.uint8)
    floor = _grad(FH, _HW, (62, 56, 54), (32, 28, 30), 0.9)
    lights = np.zeros((H, W, 3), np.uint8)
    d = _D(wall)
    for _ in range(150):
        cv2.circle(wall, (int(_R.integers(0, _HW)), int(_R.integers(4, 260))), int(_R.integers(1, 3)), (236, 226, 206), -1, cv2.LINE_AA)
    d.circ(150, 90, 40, (200, 230, 240)); d.circ(138, 82, 10, (170, 196, 210))
    pts = [(x, 380 + 34 * math.sin(2 * math.pi * 2 * x / _HW + 2) + 14 * math.sin(2 * math.pi * 6 * x / _HW)) for x in range(0, _HW + 8, 8)]
    d.poly(pts + [(_HW, HZ), (0, HZ)], (46, 36, 34))
    for x in range(30, _HW, 90):           # dark pines
        h = 80 + int(_R.integers(0, 50))
        d.poly([(x - 34, HZ), (x, HZ - h - 70), (x + 34, HZ)], (46, 60, 30)); d.poly([(x - 26, HZ - 50), (x, HZ - h - 100), (x + 26, HZ - 50)], (54, 72, 36))
    m = _D(mid)
    # compound: long fence both sides + the big steel gate across the road
    GX0, GX1 = 560, 1000
    for x in list(range(0, GX0 - 20, 34)) + list(range(GX1 + 40, _HW, 34)):
        m.ln((x, HZ - 150), (x, HZ), (100, 100, 110), 3)
    for yy in (HZ - 150, HZ - 100, HZ - 50): m.ln((0, yy), (GX0 - 20, yy), (100, 100, 110), 3); m.ln((GX1 + 40, yy), (_HW, yy), (100, 100, 110), 3)
    for x in range(0, GX0 - 20, 20): m.ln((x, HZ - 150), (x + 20, HZ - 168), (110, 110, 120), 2)       # barbed wire
    for x in range(GX1 + 40, _HW, 20): m.ln((x, HZ - 150), (x + 20, HZ - 168), (110, 110, 120), 2)
    for px in (GX0 - 40, GX1 + 24):        # stone gate posts
        m.rect(px, HZ - 330, px + 56, HZ + 2, (120, 130, 150), _INK, 5); m.rect(px - 8, HZ - 346, px + 64, HZ - 326, (160, 170, 190), _INK, 4)
        m.circ(px + 28, HZ - 368, 22, (170, 190, 210), _INK, 3)
    m.rect(GX0 + 16, HZ - 300, GX1 - 8, HZ - 280, (60, 70, 90), _INK, 4)       # top beam
    for k, x in enumerate(range(GX0 + 20, GX1, 38)):
        m.rect(x, HZ - 292, x + 14, HZ - 4, (66, 78, 100), _INK, 3); m.poly([(x - 4, HZ - 292), (x + 18, HZ - 292), (x + 7, HZ - 330)], (80, 96, 130), _INK, 2)
    m.rect(GX0 + 16, HZ - 150, GX1 - 8, HZ - 136, (60, 70, 90), _INK, 3); m.rect(GX0 + 16, HZ - 60, GX1 - 8, HZ - 46, (60, 70, 90), _INK, 3)
    m.ln((780, HZ - 292), (780, HZ - 4), (30, 26, 36), 6)                       # centre seam where the two leaves meet
    # chain + big padlock at the seam
    for i in range(11):
        cx = 712 + i * 14; cy = HZ - 146 + 5 * math.sin(i * .9)
        m.ell(cx, cy, 10, 6, (90, 200, 240), 0, 0, 360, 3)
    m.rect(764, HZ - 142, 798, HZ - 106, (40, 190, 240), _INK, 3); m.ell(781, HZ - 144, 10, 13, (40, 190, 240), 0, 180, 360, 5)
    m.circ(781, HZ - 126, 3, (30, 26, 36))
    m.rect(1030, HZ - 250, 1124, HZ - 190, (40, 40, 220), _INK, 4); m.rect(1044, HZ - 226, 1110, HZ - 214, (240, 240, 244), None)   # NO ENTRY plate
    m.rect(1074, HZ - 190, 1080, HZ - 4, (100, 100, 110), _INK, 2)
    # floodlight on a pole (left)
    m.rect(450, HZ - 360, 458, HZ, (90, 90, 100), _INK, 3); m.rect(430, HZ - 372, 490, HZ - 354, (70, 70, 80), _INK, 3); m.circ(440, HZ - 364, 8, (190, 250, 255)); m.circ(480, HZ - 364, 8, (190, 250, 255))
    _road_floor(floor, col_edge=(120, 120, 130))
    for x in range(0, _HW, 90): cv2.line(floor, (x, 26), (x + 30, 120), (50, 46, 50), 1)
    fd = _D(floor); fd.rect(0, 224, _HW, FH, (24, 22, 26))
    lights = _bloom(lights, [(440, 106, 60), (480, 106, 60)], (90, 110, 120), 44)
    lights = _bloom(lights, [(780, 330, 260)], (46, 36, 24), 110)
    _cone(lights, 460, 112, 300, 700, 700, (30, 34, 40))
    lights = _bloom(lights, [(150, 90, 120)], (40, 50, 60), 70)
    return _finish(wall, mid, floor, lights)


# >>> ENVS (each one is pushed on its own)
ENVS['tv_studio'] = _tv_studio()
ENVS['driveway_truck'] = _driveway_truck()
ENVS['meeting_room'] = _meeting_room()
ENVS['vance_office'] = _vance_office()
ENVS['road_wall'] = _road_wall()
ENVS['road_gate'] = _road_gate()


# ============================================================== walk_land: time-passing montage helper
_SEASONS = {'spring': 0, 'summer': 1, 'autumn': 2, 'fall': 2, 'winter': 3}
_TODS = {'dawn': 0.03, 'morning': 0.12, 'day': 0.25, 'noon': 0.25, 'afternoon': 0.36, 'dusk': 0.5, 'evening': 0.55,
         'night': 0.75, 'midnight': 0.8}


def walk_land(t, season=1.0, tod=0.25, v=0.55):
    """Walking-montage background (reuses engine landscape(): live day/night + 4 seasons). Returns a full BGR frame (H, W, 3).
    t      scene-local seconds (scrolls hills/trees/path; use c.lt or c.t)
    season 0 spring, 1 summer, 2 autumn, 3 winter (float blends into the next one; 3.65+ -> spring) or a name
    tod    time of day 0..1: 0 dawn, .25 midday, .5 dusk, .75 night (float or 'dawn'/'day'/'dusk'/'night')
    v      walking speed (scroll speed), default .55
    Pass season/tod as functions of u (e.g. season=u*4, tod=(u*3)%1) to make time fly by; the hero is drawn on top by the part."""
    if isinstance(season, str): season = _SEASONS[season.lower()]
    if isinstance(tod, str): tod = _TODS[tod.lower()]
    return landscape(float(t), float(tod) % 1.0, float(season) % 4.0, float(v))


# ============================================================== contact sheet: references/envs-C.jpg
NAMES = ['tv_studio', 'driveway_truck', 'meeting_room', 'vance_office', 'road_wall', 'road_gate']
_WHO = ((250, 'HERO_18'), (520, 'VANCE_GRIN'))


def still(n, path=None, who=_WHO):
    """full-size still of one env: /tmp/envC_<n>.png"""
    from engine.extra.cast import put
    cam = Cam(1.0, W / 2, H / 2); begin_frame()
    img = background(cam, n, 0, 0, 0, 1.0, 1.0)
    for x, nm in who:
        shadow(img, cam, x, GY, 26, 5); put(img, cam, nm, x, GY, flip=(nm == 'VANCE_GRIN'))
    out = finish(img, new_fx(), 0.0)
    path = path or '/tmp/envC_%s.png' % n
    os.makedirs(os.path.dirname(path), exist_ok=True); cv2.imwrite(path, out)
    return path


def _tile(n):
    return cv2.resize(cv2.imread(still(n)), (640, 360), interpolation=cv2.INTER_AREA)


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
    wl = []   # walk_land: 4 seasons (different time of day each) in one row
    for lab, se, td in (('walk_land spring / dawn', 0, .05), ('walk_land summer / day', 1, .25),
                        ('walk_land autumn / dusk', 2, .48), ('walk_land winter / night', 3, .75)):
        t = cv2.resize(walk_land(1.3, se + .1, td), (480, 270), interpolation=cv2.INTER_AREA)
        cv2.rectangle(t, (0, 0), (480, 28), (22, 20, 26), -1)
        cv2.putText(t, lab, (10, 20), cv2.FONT_HERSHEY_SIMPLEX, 0.58, (255, 255, 255), 2, cv2.LINE_AA)
        cv2.rectangle(t, (0, 0), (479, 269), (22, 20, 26), 2)
        wl.append(t)
    rows.append(np.concatenate(wl, axis=1))
    path = path or os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'references', 'envs-C.jpg'))
    cv2.imwrite(path, np.concatenate(rows, axis=0), [cv2.IMWRITE_JPEG_QUALITY, 88])
    return path


if __name__ == '__main__':
    print(sheet())
