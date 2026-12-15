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


# >>> ENVS (each one is pushed on its own)
ENVS['tv_studio'] = _tv_studio()
ENVS['driveway_truck'] = _driveway_truck()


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
    path = path or os.path.normpath(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..', 'references', 'envs-C.jpg'))
    cv2.imwrite(path, np.concatenate(rows, axis=0), [cv2.IMWRITE_JPEG_QUALITY, 88])
    return path


if __name__ == '__main__':
    print(sheet())
