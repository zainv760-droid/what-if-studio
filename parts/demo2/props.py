"""demo2 environments + iron anklet prop + figure helpers (colours BGR). Characters come unchanged from engine.core.stick."""
from engine.core import *

R = np.random.default_rng(5)


def _rect(a, x0, y0, x1, y1, col, ol=None, th=3):
    cv2.rectangle(a, (x0, y0), (x1, y1), col, -1)
    if ol is not None:
        cv2.rectangle(a, (x0, y0), (x1, y1), ol, th)


def _pl(a, pts, col):
    cv2.fillPoly(a, [np.array(pts, np.int32)], col, cv2.LINE_AA)


def _mk(top, bot, ftop, fbot, wall_fn=None, mid_fn=None, floor_fn=None, glows=()):
    wall = grad_img(HZ, TW, top, bot, 1.2)
    mid = np.zeros((HZ + 10, TW, 3), np.uint8)
    floor = grad_img(FH, TW, ftop, fbot, 0.85)
    if wall_fn: wall_fn(wall)
    if mid_fn: mid_fn(mid)
    if floor_fn: floor_fn(floor)
    lights = np.zeros((H, W, 3), np.uint8)
    for x, y, r, col in glows:
        lights = cv2.add(lights, glow_layer([(x, y, r)], col, r, max(20, r // 2)))
    return mk_env(wall, mid, floor, lights)


def _stars(a, n=220, ymax=260):
    for _ in range(n):
        cv2.circle(a, (int(R.integers(0, TW)), int(R.integers(5, ymax))), int(R.integers(1, 3)), (230, 220, 200), -1)


def _moon(a, x, y, r=34):
    cv2.circle(a, (x, y), r + 16, (110, 80, 66), -1, cv2.LINE_AA)
    cv2.circle(a, (x, y), r, (220, 232, 236), -1, cv2.LINE_AA)


def _hills(a, y, amp, k, col, ph=0.0):
    xs = range(0, TW + 8, 8)
    _pl(a, [(x, int(y + amp * math.sin(2 * math.pi * k * x / TW + ph))) for x in xs] + [(TW, a.shape[0]), (0, a.shape[0])], col)


def _specks(a, n, cols, r=(1, 4), y0=14):
    for _ in range(n):
        cv2.circle(a, (int(R.integers(0, TW)), int(R.integers(y0, a.shape[0]))), int(R.integers(*r)), cols[int(R.integers(len(cols)))], -1)


def _lamp(a, x, top, col=(40, 32, 36)):
    _rect(a, x - 6, top, x + 6, a.shape[0], col)
    _rect(a, x - 6, top, x + 56, top + 9, col)
    _pl(a, [(x + 36, top + 9), (x + 68, top + 9), (x + 76, top + 28), (x + 28, top + 28)], col)
    cv2.ellipse(a, (x + 52, top + 29), (22, 8), 0, 0, 360, (170, 235, 255), -1)


def _planks(f, col=(40, 58, 84)):
    for y in (40, 90, 150, 220): cv2.line(f, (0, y), (TW, y), col, 3)
    for i, x in enumerate(range(0, TW, 210)): cv2.line(f, (x + (i % 2) * 60, 0), (x - 60, FH), col, 2)


def _road(f):
    _rect(f, 0, 0, TW, 8, (150, 130, 120))
    for x in range(0, TW, 200): _rect(f, x, 170, x + 100, 180, (170, 180, 190))


# ---------------- night (Day 3652)
def _bridge_w(a):
    _stars(a); _moon(a, 960, 110)
    _hills(a, 420, 14, 7, (52, 34, 36))
    for tx in (180, 1100, 2000):
        _rect(a, tx, 90, tx + 46, HZ, (48, 34, 44), (22, 16, 22))
        for k in range(-7, 8):
            cv2.line(a, (tx + 23, 100), (tx + 23 + k * 62, 400), (86, 66, 72), 2, cv2.LINE_AA)


def _bridge_m(m):
    _rect(m, 0, 392, TW, 404, (60, 46, 56))
    for x in range(0, TW, 64): _rect(m, x, 400, x + 8, HZ + 8, (52, 40, 50))


def _field_w(a):
    _stars(a); _moon(a, 240, 120, 44)
    _hills(a, 350, 34, 3, (66, 42, 40), 1); _hills(a, 410, 24, 6, (46, 44, 30))


def _field_m(m):
    for _ in range(1500):
        x = int(R.integers(0, TW)); h = int(R.integers(14, 52))
        cv2.line(m, (x, HZ + 8), (x + int(R.integers(-9, 10)), HZ + 8 - h), (34, 58, 36), 2, cv2.LINE_AA)


def _ditch_w(a):
    _stars(a, 120, 180)
    for x in range(0, TW, 70):
        h = int(R.integers(120, 250))
        _pl(a, [(x - 50, HZ), (x + 10, HZ - h), (x + 70, HZ)], (44, 34, 20))


def _ditch_m(m):
    for x in range(30, TW, 150):
        cv2.ellipse(m, (x, HZ + 4), (60, int(R.integers(20, 46))), 0, 180, 360, (28, 44, 30), -1)


def _nroad_w(a):
    _stars(a); _moon(a, 640, 90, 26)
    _hills(a, 385, 30, 5, (58, 36, 34))


def _nroad_m(m):
    for x in range(120, TW, 420): _lamp(m, x, 250)
    for x in range(0, TW, 90):
        _rect(m, x, 436, x + 10, HZ + 8, (70, 60, 66))
    _rect(m, 0, 440, TW, 448, (70, 60, 66))


def _hill_w(a):
    _stars(a, 380, 330); _moon(a, 900, 190, 92)
    cv2.circle(a, (870, 165), 17, (196, 210, 214), -1); cv2.circle(a, (935, 222), 24, (196, 210, 214), -1)
    _hills(a, 420, 32, 2, (44, 24, 30), 2)


def _town_w(a):
    _stars(a, 150, 170)
    x = 0
    while x < TW:
        w = int(R.integers(90, 170)); top = int(R.integers(200, 350))
        _rect(a, x, top, x + w, HZ, (52, 34, 34), (30, 20, 22))
        _pl(a, [(x - 6, top), (x + w // 2, top - 40), (x + w + 6, top)], (36, 24, 40))
        for wx in range(x + 16, x + w - 24, 34):
            for wy in range(top + 20, HZ - 40, 46):
                if R.random() < 0.4: _rect(a, wx, wy, wx + 18, wy + 24, (90, 190, 245))
        x += w + 10


def _cobble(f):
    for y in range(14, FH, 28):
        for x in range((y // 28 % 2) * 26, TW, 52):
            cv2.ellipse(f, (x, y), (23, 11), 0, 0, 360, (58, 48, 52), 2, cv2.LINE_AA)


# ---------------- flashback: morning
SKY_AM = ((240, 190, 120), (200, 232, 255))


def _house(a, x0):
    _rect(a, x0, 110, x0 + 700, HZ, (196, 222, 236), (60, 70, 90), 4)
    for y in range(140, HZ, 30): cv2.line(a, (x0, y), (x0 + 700, y), (170, 198, 214), 2)
    _pl(a, [(x0 - 50, 128), (x0 + 350, 14), (x0 + 750, 128)], (70, 84, 168))
    _rect(a, x0 - 36, 182, x0 + 736, 208, (80, 96, 184), (40, 48, 90))
    _rect(a, x0 + 290, 250, x0 + 410, HZ, (62, 104, 150), (30, 46, 70), 5)
    cv2.circle(a, (x0 + 390, 366), 7, (60, 200, 240), -1)
    for wx in (x0 + 70, x0 + 500):
        _rect(a, wx, 268, wx + 130, 380, (235, 214, 170), (245, 245, 245), 9)
        cv2.line(a, (wx + 65, 268), (wx + 65, 380), (245, 245, 245), 5); cv2.line(a, (wx, 324), (wx + 130, 324), (245, 245, 245), 5)


def _porch_w(a):
    cv2.circle(a, (1120, 80), 40, (150, 230, 255), -1, cv2.LINE_AA)
    _hills(a, 390, 18, 6, (110, 170, 120))
    _house(a, 250); _house(a, 1550)


def _porch_m(m):
    for x in (235, 500, 790, 965, 1535, 2265):
        _rect(m, x, 196, x + 16, HZ + 8, (240, 244, 246), (90, 100, 120), 2)
    for x0, x1 in ((235, 500), (790, 981), (1535, 1900)):
        _rect(m, x0, 388, x1, 402, (236, 240, 244), (90, 100, 120), 2)
        for x in range(x0 + 30, x1 - 10, 34): _rect(m, x, 402, x + 9, HZ + 8, (232, 236, 240))


def _tree(a, x, y, s, col=(70, 150, 80)):
    _rect(a, x - int(12 * s), y - int(110 * s), x + int(12 * s), a.shape[0], (40, 70, 110))
    for dx, dy, r in ((0, 160, 66), (-48, 120, 50), (48, 120, 50), (0, 110, 56)):
        cv2.circle(a, (x + int(dx * s), y - int(dy * s)), int(r * s), col, -1, cv2.LINE_AA)


def _yard_w(a):
    cv2.circle(a, (180, 90), 36, (150, 230, 255), -1, cv2.LINE_AA)
    _hills(a, 340, 30, 4, (120, 190, 150))
    for x in range(80, TW, 330): _tree(a, x, 420, 1.0)


def _fence_m(m):
    for x in range(0, TW, 54):
        _pl(m, [(x, HZ + 8), (x, 366), (x + 15, 348), (x + 30, 366), (x + 30, HZ + 8)], (236, 240, 242))
    _rect(m, 0, 392, TW, 402, (212, 218, 224)); _rect(m, 0, 438, TW, 448, (212, 218, 224))


def _grass(f):
    _specks(f, 1500, [(60, 150, 80), (70, 175, 100), (50, 120, 60)])


def _side_w(a):
    a[:] = (150, 196, 224)
    for y in range(20, HZ, 44): cv2.line(a, (0, y), (TW, y), (122, 166, 198), 3)
    for x in range(130, TW, 560):
        _rect(a, x, 120, x + 230, 340, (240, 222, 176), (248, 248, 248), 14)
        cv2.line(a, (x + 115, 120), (x + 115, 340), (248, 248, 248), 7)
        for cx, sg in ((x, 1), (x + 230, -1)):
            _pl(a, [(cx, 126), (cx + sg * 74, 126), (cx + sg * 16, 334), (cx, 334)], (140, 120, 225))
        _rect(a, x - 10, 344, x + 240, 368, (60, 100, 150), (30, 50, 80))
        for k in range(8):
            cv2.circle(a, (x + 16 + k * 29, 340), 11, [(90, 90, 230), (70, 200, 250), (200, 130, 230)][k % 3], -1, cv2.LINE_AA)
    _rect(a, 0, 0, TW, 40, (80, 96, 170))


def _street_w(a):
    cv2.circle(a, (1040, 96), 42, (160, 232, 255), -1, cv2.LINE_AA)
    for i, x in enumerate(range(20, TW, 300)):
        col = [(170, 200, 240), (200, 220, 170), (150, 215, 240), (215, 190, 225)][i % 4]
        _rect(a, x, 270, x + 220, HZ, col, (60, 60, 80))
        _pl(a, [(x - 20, 272), (x + 110, 186), (x + 240, 272)], (80, 90, 160))
        _rect(a, x + 30, 310, x + 90, 370, (230, 210, 160), (245, 245, 245), 5)
        _rect(a, x + 130, 360, x + 180, HZ, (70, 100, 140))


def _street_m(m):
    for x in range(290, TW, 600): _tree(m, x, 430, 1.05, (60, 140, 90))


def _pave(f):
    _rect(f, 0, 0, TW, 10, (200, 200, 205))
    for x in range(0, TW, 180): cv2.line(f, (x, 10), (x - 60, 130), (120, 126, 134), 3)
    _rect(f, 0, 130, TW, 142, (190, 190, 196)); _rect(f, 0, 142, TW, FH, (86, 80, 82))


def _garden_w(a):
    for cx, cy in ((300, 100), (840, 150), (1500, 90), (2100, 140)):
        for dx, r in ((-50, 28), (0, 42), (52, 30)):
            cv2.circle(a, (cx + dx, cy), r, (252, 250, 250), -1, cv2.LINE_AA)
    _hills(a, 360, 26, 5, (90, 170, 110))


def _garden_m(m):
    for x in range(40, TW, 92):
        top = int(R.integers(330, 400))
        cv2.line(m, (x, HZ + 8), (x, top), (50, 130, 60), 6)
        for k in range(10):
            a_ = k * math.tau / 10
            cv2.circle(m, (x + int(20 * math.cos(a_)), top + int(20 * math.sin(a_))), 9, (40, 200, 250), -1, cv2.LINE_AA)
        cv2.circle(m, (x, top), 14, (40, 70, 110), -1, cv2.LINE_AA)


# ---------------- indoors
def _window_night(a, x, y, w, h):
    _rect(a, x, y, x + w, y + h, (60, 32, 24), (80, 116, 160), 12)
    cv2.circle(a, (x + w - 55, y + 52), 24, (215, 232, 240), -1, cv2.LINE_AA)
    for _ in range(18):
        cv2.circle(a, (x + int(R.integers(16, w - 16)), y + int(R.integers(16, h - 16))), 2, (230, 220, 200), -1)
    cv2.line(a, (x + w // 2, y), (x + w // 2, y + h), (80, 116, 160), 6)


def _bed_w(a):
    for x in range(0, TW, 60): cv2.line(a, (x, 0), (x, HZ), (96, 100, 140), 9)
    _window_night(a, 860, 90, 220, 200)
    _rect(a, 200, 120, 330, 220, (170, 205, 225), (50, 80, 120), 8)
    cv2.circle(a, (265, 165), 24, (90, 90, 220), -1); _window_night(a, 1900, 90, 220, 200)


def _bed_m(m):
    _rect(m, 1010, 340, 1140, 356, (50, 80, 120)); _rect(m, 1024, 356, 1126, HZ + 8, (44, 66, 100))
    _pl(m, [(1044, 278), (1096, 278), (1112, 318), (1028, 318)], (110, 205, 255)); _rect(m, 1067, 318, 1074, 340, (60, 60, 70))
    for x in (100, 1600):
        _rect(m, x, 250, x + 150, HZ + 8, (60, 80, 120), (30, 36, 56))
        for y in (300, 350, 400): cv2.line(m, (x, y), (x + 150, y), (30, 36, 56), 4)


def _bwin_w(a):
    _window_night(a, 380, 40, 520, 340)
    for x0, sg in ((300, 1), (980, -1)):
        _pl(a, [(x0, 20), (x0 + sg * 140, 20), (x0 + sg * 60, 420), (x0, 420)], (70, 60, 150))
    _rect(a, 280, 8, 1000, 26, (44, 60, 90))


def _corr_w(a):
    _rect(a, 0, 0, TW, 70, (210, 208, 200))
    for x in range(90, TW, 380): _rect(a, x, 24, x + 200, 46, (255, 255, 250))
    _rect(a, 0, 330, TW, 346, (150, 140, 90))
    for x in range(60, TW, 420):
        _rect(a, x, 150, x + 170, HZ, (160, 150, 118), (80, 76, 60), 5)
        _rect(a, x + 46, 180, x + 124, 270, (230, 220, 180), (80, 76, 60))
    for x in (300, 1140):
        _rect(a, x, 130, x + 76, 206, (245, 245, 245), (80, 76, 60))
        _rect(a, x + 30, 142, x + 46, 194, (60, 60, 220)); _rect(a, x + 12, 160, x + 64, 176, (60, 60, 220))


def _corr_m(m):
    for x in range(250, TW, 840):
        for k in range(3):
            _rect(m, x + k * 64, 396, x + k * 64 + 54, 414, (160, 110, 70)); _rect(m, x + k * 64, 346, x + k * 64 + 54, 392, (170, 120, 80))
        _rect(m, x + 8, 414, x + 18, HZ + 8, (90, 90, 90)); _rect(m, x + 164, 414, x + 174, HZ + 8, (90, 90, 90))


def _tiles(f):
    for x in range(-100, TW, 140): cv2.line(f, (x, 0), (x - 110, FH), (150, 148, 138), 2)
    for y in (46, 108, 190): cv2.line(f, (0, y), (TW, y), (150, 148, 138), 2)


def _exam_w(a):
    _rect(a, 190, 100, 400, 320, (250, 248, 244), (90, 90, 80), 8)
    for y, fs in ((160, 2.0), (212, 1.3), (250, 0.9), (284, 0.6)):
        cv2.putText(a, "E F P T"[:int(9 - fs * 3)], (240, y), cv2.FONT_HERSHEY_SIMPLEX, fs, (30, 30, 30), 3, cv2.LINE_AA)
    _rect(a, 860, 130, 1150, 320, (60, 52, 48), (200, 200, 196), 10)
    cv2.ellipse(a, (1005, 220), (52, 72), 0, 0, 360, (150, 140, 130), 3, cv2.LINE_AA)
    for k in range(5): cv2.ellipse(a, (1005, 180 + k * 20), (44, 9), 0, 0, 180, (200, 196, 190), 3, cv2.LINE_AA)


def _exam_m(m):
    _rect(m, 60, 380, 330, 404, (170, 140, 60)); _rect(m, 80, 404, 96, HZ + 8, (110, 106, 100)); _rect(m, 294, 404, 310, HZ + 8, (110, 106, 100))
    _rect(m, 1100, 300, 1220, HZ + 8, (200, 196, 190), (100, 96, 90))
    for x in (1118, 1150, 1182): _rect(m, x, 270, x + 22, 300, (120, 170, 90))


def _office_w(a):
    _rect(a, 340, 60, 940, 360, (190, 170, 150), (50, 60, 80), 14)
    for y in range(76, 350, 26): _rect(a, 348, y, 932, y + 15, (150, 160, 178))
    for x in (90, 1040):
        _rect(a, x, 110, x + 150, 230, (210, 235, 245), (40, 60, 110), 9)
        for y in (145, 170, 195): cv2.line(a, (x + 26, y), (x + 124, y), (90, 90, 100), 3)


def _office_m(m):
    for x in (120, 1080):
        _rect(m, x, 270, x + 110, HZ + 8, (90, 92, 100), (36, 36, 44))
        for y in (336, 402): cv2.line(m, (x, y), (x + 110, y), (36, 36, 44), 4)
        for y in (302, 368, 434): _rect(m, x + 36, y, x + 74, y + 8, (170, 170, 180))


# ---------------- night (bus stop)
def _bus_w(a):
    _stars(a); _moon(a, 190, 100, 28)
    _town_w_low(a)


def _town_w_low(a):
    for x in range(0, TW, 150):
        top = int(R.integers(300, 400))
        _rect(a, x, top, x + 130, HZ, (50, 32, 34))
        for wx in range(x + 16, x + 110, 36):
            if R.random() < 0.4: _rect(a, wx, top + 18, wx + 16, top + 38, (80, 180, 240))


def _bus_m(m):
    C = (86, 70, 60)
    _rect(m, 600, 206, 960, 230, (60, 64, 160), (30, 30, 60))
    for x in (616, 936): _rect(m, x, 230, x + 10, HZ + 8, C)
    _rect(m, 640, 250, 910, 390, (100, 72, 56), C, 5)
    cv2.line(m, (680, 380), (760, 260), (140, 112, 92), 6); cv2.line(m, (700, 384), (740, 324), (140, 112, 92), 4)
    _rect(m, 660, 420, 900, 434, (50, 80, 120))
    for x in (676, 874): _rect(m, x, 434, x + 10, HZ + 8, C)
    _lamp(m, 410, 120, (60, 50, 56))
    _rect(m, 1010, 240, 1018, HZ + 8, C); _rect(m, 980, 230, 1056, 286, (50, 190, 240), (20, 20, 30))
    cv2.putText(m, "BUS", (988, 268), cv2.FONT_HERSHEY_DUPLEX, 0.8, (20, 20, 30), 2, cv2.LINE_AA)


def _nst_w(a):
    _rect(a, 0, 90, TW, HZ, (48, 46, 78))
    for y in range(100, HZ, 24):
        for x in range((y // 24 % 2) * 30, TW, 60): _rect(a, x, y, x + 54, y + 19, (54, 54, 92))
    for x in range(120, TW, 430):
        _rect(a, x, 170, x + 200, 390, (44, 34, 30), (80, 80, 110), 6)
        for y in range(190, 390, 26): cv2.line(a, (x, y), (x + 200, y), (70, 58, 54), 3)
        _pl(a, [(x - 20, 170), (x + 220, 170), (x + 200, 132), (x, 132)], (60, 100, 60))


def _alley_w(a):
    a[:] = (38, 26, 24)
    for y in range(0, HZ, 34):
        for x in range((y // 34 % 2) * 45, TW, 90): _rect(a, x, y, x + 84, y + 28, (52, 36, 40))


for _n, _e in dict(
    night_bridge=_mk((48, 22, 18), (110, 70, 60), (84, 64, 66), (38, 28, 34), _bridge_w, _bridge_m, _road),
    night_field=_mk((60, 24, 20), (130, 80, 56), (44, 70, 40), (18, 30, 18), _field_w, _field_m,
                    lambda f: _specks(f, 900, [(50, 90, 50), (36, 66, 40)])),
    night_ditch=_mk((40, 30, 16), (96, 80, 40), (50, 62, 66), (22, 28, 34), _ditch_w, _ditch_m,
                    lambda f: _specks(f, 700, [(70, 80, 88), (34, 42, 50)], (2, 7))),
    night_road=_mk((44, 20, 22), (104, 58, 66), (70, 58, 62), (30, 24, 30), _nroad_w, _nroad_m, _road,
                   [(172, 300, 70, (40, 110, 150)), (592, 300, 70, (40, 110, 150)), (1012, 300, 70, (40, 110, 150))]),
    night_hill=_mk((52, 16, 26), (150, 70, 100), (60, 40, 50), (24, 16, 26), _hill_w, None,
                   lambda f: _specks(f, 800, [(72, 58, 66), (46, 34, 44)])),
    night_town=_mk((50, 24, 30), (120, 66, 92), (66, 56, 62), (30, 24, 30), _town_w, None, _cobble),
    porch=_mk(SKY_AM[0], SKY_AM[1], (96, 140, 180), (56, 86, 122), _porch_w, _porch_m, _planks, [(1100, 80, 160, (30, 80, 120))]),
    yard=_mk((236, 180, 110), (210, 236, 255), (96, 140, 180), (56, 86, 122), _yard_w, _fence_m, _planks),
    porch_side=_mk((150, 196, 224), (150, 196, 224), (90, 134, 176), (52, 80, 116), _side_w, None, _planks),
    street_am=_mk((240, 196, 140), (190, 224, 255), (160, 166, 172), (116, 120, 128), _street_w, _street_m, _pave),
    garden=_mk((240, 170, 90), (240, 236, 215), (60, 150, 100), (40, 100, 60), _garden_w, _garden_m, _grass),
    bedroom=_mk((88, 90, 128), (106, 116, 164), (60, 82, 118), (34, 46, 70), _bed_w, _bed_m, _planks,
                [(1070, 300, 150, (40, 100, 160))]),
    bed_window=_mk((96, 82, 110), (112, 100, 140), (56, 70, 104), (30, 38, 62), _bwin_w, None, _planks,
                   [(200, 380, 220, (30, 70, 130))]),
    corridor=_mk((200, 196, 168), (222, 220, 200), (186, 184, 170), (130, 128, 118), _corr_w, _corr_m, _tiles),
    exam_room=_mk((196, 206, 170), (214, 222, 196), (164, 160, 150), (104, 100, 94), _exam_w, _exam_m, _tiles),
    office=_mk((112, 130, 150), (130, 148, 170), (52, 66, 98), (28, 36, 56), _office_w, _office_m, _planks),
    bus_stop=_mk((46, 20, 18), (100, 62, 50), (90, 80, 78), (40, 34, 36), _bus_w, _bus_m, _pave,
                 [(462, 170, 90, (60, 150, 200)), (480, 610, 170, (30, 80, 110))]),
    night_street=_mk((40, 22, 30), (56, 40, 60), (80, 68, 74), (36, 30, 36), _nst_w, None, _cobble,
                     [(640, 260, 260, (20, 60, 100))]),
    lamp_alley=_mk((38, 26, 24), (38, 26, 24), (50, 42, 46), (18, 14, 18), _alley_w, None, _cobble,
                   [(640, 320, 240, (40, 100, 150))]),
).items():
    ENVS[_n] = _e


# ---------------- prop: thin iron anklet with a small tag
def anklet(img, cam, c, r, t=0.0, tilt=0.42):
    p = cam.p(*c); z = cam.z
    ax = (int(r * z * 16), int(r * tilt * z * 16))
    for th, col in ((r * .34, INK), (r * .20, (92, 88, 94))):
        cv2.ellipse(img, P(p), ax, -8, 0, 360, col, max(1, int(th * z)), cv2.LINE_AA, 4)
    cv2.ellipse(img, P((p[0], p[1] - r * .03 * z)), ax, -8, 195, 300, (200, 200, 208), max(1, int(r * .06 * z)), cv2.LINE_AA, 4)
    a = (c[0] + r * .55, c[1] + r * tilt * .78)
    sw = math.sin(t * 3) * r * .08
    b = (a[0] + sw, a[1] + r * .42)
    line(img, cam.p(*a), cam.p(*b), max(1, r * .05 * z), INK)
    tg = [(b[0] - r * .2, b[1]), (b[0] + r * .2, b[1]), (b[0] + r * .2, b[1] + r * .42), (b[0] - r * .2, b[1] + r * .42)]
    pts = [cam.p(*q) for q in tg]
    poly(img, pts, (104, 100, 108)); polyl(img, pts, INK, max(1, r * .07 * z))
    circ(img, cam.p(b[0], b[1] + r * .1), r * .05 * z, INK)


# ---------------- draw a locked character rotated / mirrored (does not change the character itself)
def fig(img, cam, x, gy, s, pose, face, deg=0.0, flip=False, pivot=None, **kw):
    """Renders stick() to an alpha layer, then mirrors about x and/or rotates `deg` CCW about pivot (world)."""
    # draw on an oversized canvas, so a figure taller than the screen is not clipped before it is rotated
    PAD = 700 if deg else 0
    wide = Cam(cam.z, cam.cx, cam.cy, cam.sx + PAD, cam.sy + PAD)
    a = np.zeros((H + 2 * PAD, W + 2 * PAD, 3), np.uint8); b = np.full_like(a, 255)
    n0 = len(TEXTS)
    info = stick(a, wide, x, gy, s, pose, face, **kw)
    for tx in TEXTS[n0:]:
        tx['pos'] = (tx['pos'][0] - PAD, tx['pos'][1] - PAD)
    n1 = len(TEXTS)
    stick(b, wide, x, gy, s, pose, face, **kw)
    del TEXTS[n1:]
    al = 255 - cv2.subtract(b, a)
    M = np.float32([[1, 0, 0], [0, 1, 0], [0, 0, 1]])
    if flip:
        sx = cam.p(x, gy)[0]
        M = np.float32([[-1, 0, 2 * sx], [0, 1, 0], [0, 0, 1]]) @ M
    if deg:
        pv = cam.p(*(pivot or (x, gy)))
        M = np.vstack([cv2.getRotationMatrix2D((float(pv[0]), float(pv[1])), deg, 1.0), [0, 0, 1]]).astype(np.float32) @ M

    def tr(q):
        v = M @ np.array([*cam.p(*q), 1.0])
        return ((v[0] - W / 2 - cam.sx) / cam.z + cam.cx, (v[1] - H / 2 - cam.sy) / cam.z + cam.cy)
    Mw = (M @ np.float32([[1, 0, -PAD], [0, 1, -PAD], [0, 0, 1]]))[:2]
    a = cv2.warpAffine(a, Mw, (W, H)); al = cv2.warpAffine(al, Mw, (W, H))
    img[:] = np.clip(img.astype(np.float32) * (1 - al / 255.0) + a, 0, 255).astype(np.uint8)
    return dict(hip=tr(info['hip']), sh=tr(info['sh']), hc=tr(info['hc']),
                hands=[tr(q) for q in info['hands']], ankles=[tr(q) for q in info['ankles']])
