#!/usr/bin/env python3
"""Steel Rail demo - stickman (yellow coat) vs the strongest runner.
Pure code render: OpenCV + NumPy + PIL -> raw frames -> ffmpeg (with voice-over).

Usage:
  python render.py --stills 0.9,2.8,4.9      # save PNG previews to ./stills
  python render.py --out output/steel_rail_demo.mp4
"""
import argparse, math, os, subprocess
import cv2
import numpy as np
from PIL import Image, ImageDraw, ImageFont

W, H, FPS = 1280, 720, 30
HZ = 470          # horizon (wall/floor boundary)
GY = 610          # ground line where characters stand
TW = 2560         # background tile width
STX = 250         # stickman world x
HERE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

INK = (16, 14, 18)
WHITE = (240, 240, 238)
YEL = (30, 215, 250)
YELD = (8, 150, 205)
STEEL = (132, 128, 124)
STEEL_L = (178, 174, 170)
STEEL_D = (80, 77, 75)
BLK = (22, 20, 26)

rng = np.random.default_rng(11)

# ---------------------------------------------------------------- utils
def clamp(x, a=0.0, b=1.0): return max(a, min(b, x))
def lerp(a, b, t): return a + (b - a) * t
def sm(a, b, x):
    t = clamp((x - a) / (b - a)) if b != a else 1.0
    return t * t * (3 - 2 * t)
def bump(u, a, b):
    return math.sin(math.pi * (u - a) / (b - a)) if a < u < b else 0.0
def eo(t): return 1 - (1 - clamp(t)) ** 3

FONT_PATHS = ["/usr/share/fonts/truetype/google-fonts/Poppins-Bold.ttf",
              "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"]
_fc = {}
def font(sz):
    sz = max(8, int(sz))
    if sz not in _fc:
        for p in FONT_PATHS:
            if os.path.exists(p):
                _fc[sz] = ImageFont.truetype(p, sz); break
        else:
            _fc[sz] = ImageFont.load_default()
    return _fc[sz]

def P(pt): return (int(round(pt[0] * 16)), int(round(pt[1] * 16)))
def line(img, a, b, w, col):
    cv2.line(img, P(a), P(b), col, max(1, int(round(w))), cv2.LINE_AA, 4)
def circ(img, c, r, col, th=-1):
    cv2.circle(img, P(c), int(round(max(r, 0.3) * 16)), col,
               th if th < 0 else max(1, int(round(th))), cv2.LINE_AA, 4)
def poly(img, pts, col):
    cv2.fillPoly(img, [np.array([P(p) for p in pts], np.int32)], col, cv2.LINE_AA, 4)
def polyl(img, pts, col, th, closed=True):
    cv2.polylines(img, [np.array([P(p) for p in pts], np.int32)], closed, col,
                  max(1, int(round(th))), cv2.LINE_AA, 4)

class Cam:
    def __init__(s, z=1.0, cx=W / 2, cy=H / 2, sx=0.0, sy=0.0):
        s.z, s.cx, s.cy, s.sx, s.sy = z, cx, cy, sx, sy
    def p(s, x, y):
        return ((x - s.cx) * s.z + W / 2 + s.sx, (y - s.cy) * s.z + H / 2 + s.sy)

def shake_xy(t, amp):
    return (amp * (math.sin(t * 63.1) + 0.6 * math.sin(t * 97.7 + 1.0)),
            amp * 0.7 * (math.sin(t * 71.3 + 2.0) + 0.6 * math.sin(t * 113.0 + 0.3)))

# ---------------------------------------------------------------- environments
HAIR = (44, 36, 56)
SHORTS = (34, 32, 38)
SHORTS_OL = (92, 90, 102)
SKIN = (128, 168, 222)
FH = H - HZ

def vgrad(h, top, bot, power=1.0):
    t = (np.linspace(0, 1, h) ** power)[:, None]
    return np.array(top, np.float32)[None, :] * (1 - t) + np.array(bot, np.float32)[None, :] * t

def grad_img(h, w, top, bot, power=1.0):
    return np.repeat(vgrad(h, top, bot, power)[:, None, :], w, axis=1).astype(np.uint8)

def mk_env(wall, mid, floor, lights):
    return dict(wall=wall, mid=mid, mid_m=mid.any(axis=2), floor=floor, lights=lights)

def glow_layer(pts, col, r, sigma=24):
    g = np.zeros((H, W, 3), np.uint8)
    for (x, y, rr_) in pts:
        cv2.circle(g, (int(x), int(y)), int(rr_), col, -1)
    return cv2.GaussianBlur(g, (0, 0), sigma)

def env_rail():  # dusk rail yard
    wall = grad_img(HZ, TW, (92, 44, 72), (50, 128, 250), 1.5)
    cv2.circle(wall, (1500, HZ - 40), 60, (150, 215, 255), -1)
    g = np.zeros_like(wall); cv2.circle(g, (1500, HZ - 40), 130, (40, 110, 200), -1)
    wall = cv2.add(wall, cv2.GaussianBlur(g, (0, 0), 40))
    for cx, cy, a, b in ((300, 140, 150, 12), (720, 210, 220, 14), (1180, 120, 180, 11), (1900, 170, 240, 14), (2350, 230, 170, 10)):
        cv2.ellipse(wall, (cx, cy), (a, b), 0, 0, 360, (130, 90, 170), -1)
        cv2.ellipse(wall, (cx + 30, cy - 10), (a // 2, b), 0, 0, 360, (150, 110, 200), -1)
    xs = np.arange(TW)
    hy = (385 + 30 * np.sin(2 * np.pi * 3 * xs / TW) + 18 * np.sin(2 * np.pi * 8 * xs / TW + 1)).astype(int)
    pts = np.array([(x, hy[x]) for x in range(0, TW, 8)] + [(TW, HZ), (0, HZ)], np.int32)
    cv2.fillPoly(wall, [pts], (48, 30, 56))
    for k in range(TW // 320):
        x = k * 320 + 60
        cv2.line(wall, (x, 250), (x, HZ), (26, 20, 34), 5)
        cv2.line(wall, (x - 36, 272), (x + 36, 272), (26, 20, 34), 4)
        cv2.line(wall, (x - 28, 292), (x + 28, 292), (26, 20, 34), 3)
        x2 = x + 320
        for dy in (272, 292):
            ptsw = [(x + (x2 - x) * i / 10, dy + 26 * math.sin(math.pi * i / 10)) for i in range(11)]
            cv2.polylines(wall, [np.array(ptsw, np.int32)], False, (26, 20, 34), 2, cv2.LINE_AA)
    cv2.rectangle(wall, (690, 260), (790, 320), (28, 22, 38), -1)
    cv2.fillPoly(wall, [np.array([(680, 260), (800, 260), (740, 232)])], (28, 22, 38))
    for lx in (700, 780): cv2.line(wall, (lx, 320), (lx, HZ), (28, 22, 38), 6)
    cv2.line(wall, (1500 + 600, 300), (2100, HZ), (26, 20, 34), 6)
    cv2.circle(wall, (2100, 304), 7, (60, 60, 240), -1); cv2.circle(wall, (2100, 324), 7, (70, 220, 90), -1)
    mid = np.zeros((HZ + 10, TW, 3), np.uint8)
    C = (36, 28, 46)
    for cx in (980, 1240, 1500):
        cv2.rectangle(mid, (cx, HZ - 92), (cx + 240, HZ - 8), C, -1)
        for i in range(1, 6): cv2.line(mid, (cx + i * 40, HZ - 92), (cx + i * 40, HZ - 8), (50, 40, 62), 2)
        for wx in (cx + 36, cx + 190):
            cv2.circle(mid, (wx, HZ - 4), 15, (22, 18, 28), -1)
    cv2.rectangle(mid, (1760, HZ - 70), (1990, HZ), C, -1)
    cv2.rectangle(mid, (1990, HZ - 54), (2090, HZ), C, -1)
    floor = grad_img(FH, TW, (64, 74, 92), (34, 38, 48), 0.8)
    for x in range(-60, TW, 120):
        cv2.rectangle(floor, (x, 12), (x + 74, 44), (22, 36, 58), -1)
        cv2.rectangle(floor, (x, 12), (x + 74, 44), (14, 20, 34), 2)
    cv2.rectangle(floor, (0, 2), (TW, 10), (168, 160, 150), -1); cv2.line(floor, (0, 10), (TW, 10), (70, 70, 74), 2)
    for _ in range(1400):
        x = int(rng.integers(0, TW)); y = int(rng.integers(48, FH)); r = int(rng.integers(1, 4))
        v = int(rng.integers(36, 110)); cv2.circle(floor, (x, y), r, (v, v + 6, v + 14), -1)
    lights = glow_layer([(640, HZ - 30, 520)], (28, 70, 130), 520, 60)
    return mk_env(wall, mid, floor, lights)

def env_gym():
    wall = np.zeros((HZ, TW, 3), np.uint8); wall[:] = (84, 74, 66)
    cv2.rectangle(wall, (0, 0), (TW, 96), (44, 40, 38), -1)
    for k in range(TW // 320):
        x0 = k * 320
        cv2.rectangle(wall, (x0 + 10, 130), (x0 + 310, 410), (150, 138, 122), -1)
        cv2.rectangle(wall, (x0 + 10, 130), (x0 + 310, 410), (46, 44, 52), 6)
        for sx in (60, 140, 230):
            cv2.line(wall, (x0 + sx, 132), (x0 + sx - 70, 408), (190, 180, 165), 9)
        cv2.rectangle(wall, (x0 + 4, 412), (x0 + 316, HZ), (60, 54, 52), -1)
    cv2.rectangle(wall, (0, 110), (TW, 124), (54, 54, 205), -1)
    for k in range(TW // 320):
        x0 = k * 320
        cv2.rectangle(wall, (x0 + 60, 56), (x0 + 260, 68), (252, 252, 255), -1)
    g = np.zeros_like(wall)
    for k in range(TW // 320): cv2.rectangle(g, (k * 320 + 60, 56), (k * 320 + 260, 68), (150, 140, 120), -1)
    wall = cv2.add(wall, cv2.GaussianBlur(g, (0, 0), 20))
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); C = (52, 48, 58); C2 = (86, 82, 94)
    def plate(cx, cy, r):
        cv2.circle(mid, (cx, cy), r, C, -1); cv2.circle(mid, (cx, cy), r, C2, 3); cv2.circle(mid, (cx, cy), r // 4, C2, -1)
    def squat(x):
        cv2.rectangle(mid, (x, 250), (x + 12, HZ + 8), C, -1); cv2.rectangle(mid, (x + 190, 250), (x + 202, HZ + 8), C, -1)
        cv2.rectangle(mid, (x - 60, 262), (x + 262, 272), C2, -1)
        for px in (x - 40, x - 22, x + 224, x + 242): cv2.rectangle(mid, (px, 232), (px + 10, 302), C, -1)
    squat(160); squat(1500)
    for rx in (700, 1900):
        cv2.line(mid, (rx, 330), (rx + 40, HZ + 8), C, 10); cv2.line(mid, (rx + 220, 330), (rx + 180, HZ + 8), C, 10)
        for row, yy_ in enumerate((350, 395, 440)):
            cv2.rectangle(mid, (rx + 4, yy_), (rx + 216, yy_ + 12), C2, -1)
            for i in range(5):
                cv2.circle(mid, (rx + 26 + i * 42, yy_ - 12), 14 - row * 2, C, -1)
    for tx in (1100, 2250):
        cv2.line(mid, (tx, 300), (tx, HZ + 8), C2, 8)
        for i, r in enumerate((52, 44, 38, 30)): plate(tx + (i % 2) * 2, 340 + i * 26, r)
    cv2.rectangle(mid, (1260, 410), (1420, 428), C2, -1); cv2.rectangle(mid, (1280, 428), (1292, HZ + 8), C, -1); cv2.rectangle(mid, (1390, 428), (1402, HZ + 8), C, -1)
    floor = grad_img(FH, TW, (50, 46, 52), (30, 28, 32), 0.9)
    cv2.rectangle(floor, (0, 0), (TW, 10), (190, 185, 175), -1)
    for x in range(0, TW, 200): cv2.line(floor, (x, 10), (x - 70, FH), (66, 62, 70), 3)
    for y in (70, 150, 230): cv2.line(floor, (0, y), (TW, y), (62, 58, 66), 3)
    cv2.rectangle(floor, (0, 20), (TW, 28), (40, 40, 180), -1)
    lights = glow_layer([(x, 60, 70) for x in range(160, W + 300, 320)], (160, 150, 120), 70, 40)
    return mk_env(wall, mid, floor, lights)

def env_track():  # stadium, daytime
    wall = grad_img(HZ, TW, (238, 168, 76), (252, 232, 200), 1.2)
    for cx, cy in ((260, 120), (700, 190), (1240, 100), (1760, 170), (2250, 130)):
        for dx, dy, a, b in ((0, 0, 90, 26), (-60, 12, 60, 20), (70, 14, 70, 22)):
            cv2.ellipse(wall, (cx + dx, cy + dy), (a, b), 0, 0, 360, (255, 252, 248), -1)
    wall = cv2.GaussianBlur(wall, (0, 0), 3)
    mid = np.zeros((HZ + 10, TW, 3), np.uint8)
    cv2.rectangle(mid, (0, 290), (TW, HZ + 8), (150, 146, 140), -1)
    for i in range(8):
        y0 = 290 + i * 22
        cv2.line(mid, (0, y0), (TW, y0), (110, 106, 100), 2)
        for _ in range(110):
            x = int(rng.integers(0, TW)); col = [(60, 60, 220), (220, 160, 60), (60, 200, 230), (240, 240, 240), (80, 190, 90), (200, 80, 160)][int(rng.integers(0, 6))]
            cv2.circle(mid, (x, y0 + 12), 5, col, -1); cv2.circle(mid, (x, y0 + 4), 3, (140, 175, 220), -1)
    cv2.rectangle(mid, (0, 270), (TW, 292), (96, 92, 90), -1)
    for x in range(0, TW, 640):
        cv2.line(mid, (x + 80, 120), (x + 80, 290), (90, 88, 94), 8)
        cv2.rectangle(mid, (x + 30, 90), (x + 130, 130), (80, 78, 84), -1)
        for i in range(3):
            for j in range(2): cv2.circle(mid, (x + 52 + i * 28, 105 + j * 18), 7, (240, 250, 255), -1)
    cv2.rectangle(mid, (1120, 210), (1400, 280), (50, 46, 44), -1); cv2.rectangle(mid, (1130, 218), (1390, 272), (30, 30, 30), -1)
    cv2.putText(mid, "00:00", (1180, 262), cv2.FONT_HERSHEY_DUPLEX, 1.7, (60, 80, 250), 3, cv2.LINE_AA)
    floor = grad_img(FH, TW, (50, 98, 210), (34, 70, 170), 0.8)
    cv2.rectangle(floor, (0, 0), (TW, 18), (70, 160, 80), -1); cv2.rectangle(floor, (0, 18), (TW, 24), (240, 240, 240), -1)
    for y in (70, 140, 215): cv2.line(floor, (0, y), (TW, y), (240, 240, 240), 4)
    for x in range(0, TW, 320): cv2.line(floor, (x, 24), (x, FH), (225, 225, 228), 3)
    lights = glow_layer([(900, 80, 300)], (40, 70, 80), 300, 60)
    return mk_env(wall, mid, floor, lights)

def env_warehouse():  # dark industrial (v1 look)
    g = vgrad(HZ, (30, 26, 28), (62, 88, 140), 1.7)
    wall = np.repeat(g[:, None, :], TW, axis=1).astype(np.uint8)
    for k in range(TW // 320):
        x0 = k * 320; sh = int(rng.integers(-8, 9))
        cv2.rectangle(wall, (x0 + 4, 130), (x0 + 316, HZ), (54 + sh, 62 + sh, 80 + sh), -1)
        cv2.rectangle(wall, (x0 + 4, 130), (x0 + 316, HZ), (30, 30, 38), 3)
        cv2.line(wall, (x0 + 4, 262), (x0 + 316, 262), (34, 36, 46), 3)
        if k % 3 == 1: cv2.rectangle(wall, (x0 + 90, 172), (x0 + 230, 190), (40, 120, 225), -1)
    wall = cv2.addWeighted(wall, 0.82, np.repeat(g[:, None, :], TW, axis=1).astype(np.uint8), 0.32, 0)
    cv2.rectangle(wall, (0, 96), (TW, 130), (22, 22, 28), -1)
    for x in range(0, TW, 640):
        cv2.rectangle(wall, (x - 26, 0), (x + 26, HZ), (30, 34, 46), -1); cv2.rectangle(wall, (x - 26, 0), (x + 26, HZ), (18, 18, 24), 2)
    glow = np.zeros_like(wall)
    for k in range(TW // 320):
        x = k * 320 + 160
        cv2.line(wall, (x, 0), (x, 70), (18, 18, 22), 3)
        cv2.fillPoly(wall, [np.array([(x - 26, 70), (x + 26, 70), (x + 16, 98), (x - 16, 98)])], (30, 30, 36))
        cv2.circle(wall, (x, 99), 7, (140, 220, 255), -1); cv2.circle(glow, (x, 104), 34, (30, 95, 170), -1)
    wall = cv2.add(wall, cv2.GaussianBlur(glow, (0, 0), 22))
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); C = (22, 21, 26); C2 = (31, 30, 38)
    def gear(cx, cy, r, teeth):
        pts = []; step = 2 * math.pi / teeth
        for i in range(teeth):
            for f, r2 in ((0.0, .82), (.15, 1.0), (.45, 1.0), (.6, .82)):
                a = i * step + f * step; pts.append((cx + r * r2 * math.cos(a), cy + r * r2 * math.sin(a)))
        cv2.fillPoly(mid, [np.array(pts, np.int32)], C); cv2.circle(mid, (int(cx), int(cy)), int(r * .22), C2, -1)
    for gx, gr, gt in ((300, 95, 14), (1000, 62, 11), (1750, 112, 16), (2330, 70, 12)): gear(gx, HZ - 40, gr, gt)
    for cx0 in (640, 1920):
        cv2.rectangle(mid, (cx0 - 14, 210), (cx0 + 14, HZ + 8), C, -1); cv2.rectangle(mid, (cx0 - 170, 205), (cx0 + 270, 225), C, -1)
        cv2.line(mid, (cx0 + 210, 225), (cx0 + 210, 335), C, 4); cv2.circle(mid, (cx0 + 210, 345), 12, C, 4)
    cv2.rectangle(mid, (900, 350), (1500, 376), C, -1); cv2.rectangle(mid, (2010, 330), (2210, HZ + 8), C, -1)
    floor = grad_img(FH, TW, (48, 58, 78), (22, 24, 30), 0.8)
    cv2.rectangle(floor, (0, 0), (TW, 14), (24, 24, 28), -1)
    for x in range(-40, TW + 40, 40): cv2.fillPoly(floor, [np.array([(x, 0), (x + 20, 0), (x + 8, 14), (x - 12, 14)])], (20, 150, 200))
    for yy_, th in ((40, 2), (100, 3), (190, 4)): cv2.line(floor, (0, yy_), (TW, yy_), (30, 34, 44), th)
    for x in range(-200, TW + 200, 160): cv2.line(floor, (x, 15), (x - 130, FH), (32, 36, 48), 3)
    lights = glow_layer([(640, HZ, 520)], (16, 52, 96), 520, 60)
    return mk_env(wall, mid, floor, lights)

def env_forest():  # autumn trail
    wall = grad_img(HZ, TW, (196, 186, 170), (170, 205, 240), 1.2)
    pal = [(46, 100, 205), (40, 70, 170), (56, 150, 225), (34, 62, 130)]
    for band, (y0, sc, alpha) in enumerate(((330, 0.7, 0.55), (390, 1.0, 0.8))):
        lay = np.zeros_like(wall)
        for x in range(30, TW, int(110 * sc)):
            xx_ = x + int(rng.integers(-20, 20)); hh = int(rng.integers(70, 120) * sc)
            cv2.rectangle(lay, (xx_ - 5, y0 - hh // 2), (xx_ + 5, HZ), (30, 50, 78), -1)
            col = pal[int(rng.integers(0, 4))]
            for dx, dy, r in ((0, -hh, 46), (-30, -hh + 26, 34), (30, -hh + 26, 34), (0, -hh + 44, 38)):
                cv2.circle(lay, (xx_ + int(dx * sc), y0 + int(dy * sc) - 20), int(r * sc), col, -1)
        m = lay.any(axis=2)
        wall[m] = (wall[m] * (1 - alpha) + lay[m] * alpha).astype(np.uint8)
    mid = np.zeros((HZ + 10, TW, 3), np.uint8)
    for x in range(100, TW, 380):
        xx_ = x + int(rng.integers(-40, 40)); cv2.rectangle(mid, (xx_ - 16, 170), (xx_ + 16, HZ + 8), (28, 44, 66), -1)
        for dx, dy, r in ((0, 130, 80), (-60, 190, 62), (60, 190, 62), (0, 220, 66)):
            cv2.circle(mid, (xx_ + dx, dy), r, pal[int(rng.integers(0, 4))], -1)
    floor = grad_img(FH, TW, (40, 90, 140), (26, 52, 84), 0.8)
    cv2.rectangle(floor, (0, 0), (TW, 16), (36, 110, 150), -1)
    for _ in range(700):
        x = int(rng.integers(0, TW)); y = int(rng.integers(20, FH)); col = pal[int(rng.integers(0, 4))]
        cv2.ellipse(floor, (x, y), (int(rng.integers(4, 9)), 3), int(rng.integers(0, 180)), 0, 360, col, -1)
    for x in range(0, TW, 260): cv2.line(floor, (x, 40), (x + 90, FH), (30, 56, 90), 4)
    lights = glow_layer([(900, 140, 420)], (30, 90, 150), 420, 70)
    return mk_env(wall, mid, floor, lights)

def env_hall():  # dark champion hall
    wall = np.zeros((HZ, TW, 3), np.uint8); wall[:] = (14, 10, 18)
    for x in range(0, TW, 40):
        v = 70 + 38 * ((x // 40) % 2)
        cv2.rectangle(wall, (x, 100), (x + 40, HZ), (10, 10, v), -1)
    cv2.rectangle(wall, (0, 80), (TW, 104), (38, 150, 205), -1); cv2.rectangle(wall, (0, 0), (TW, 80), (12, 10, 14), -1)
    for x in range(160, TW, 320):
        cv2.rectangle(wall, (x - 34, 104), (x + 34, HZ), (30, 24, 30), -1); cv2.rectangle(wall, (x - 34, 104), (x + 34, HZ), (70, 58, 66), 3)
    mid = np.zeros((HZ + 10, TW, 3), np.uint8); G = (36, 160, 215)
    for x in range(400, TW, 640):
        cv2.rectangle(mid, (x - 30, HZ - 40), (x + 30, HZ + 8), (44, 38, 46), -1)
        cv2.fillPoly(mid, [np.array([(x - 36, HZ - 130), (x + 36, HZ - 130), (x + 24, HZ - 60), (x - 24, HZ - 60)])], G)
        cv2.rectangle(mid, (x - 6, HZ - 60), (x + 6, HZ - 40), G, -1)
        cv2.ellipse(mid, (x - 44, HZ - 100), (14, 22), 0, 90, 270, G, 5); cv2.ellipse(mid, (x + 44, HZ - 100), (14, 22), 0, -90, 90, G, 5)
    floor = grad_img(FH, TW, (30, 22, 30), (10, 8, 12), 0.8)
    for x in range(0, TW, 160): cv2.line(floor, (x, 0), (x - 100, FH), (24, 18, 28), 3)
    lights = np.zeros((H, W, 3), np.uint8)
    cv2.fillPoly(lights, [np.array([(560, 0), (720, 0), (950, 700), (330, 700)])], (80, 90, 110))
    cv2.ellipse(lights, (640, 640), (330, 56), 0, 0, 360, (90, 100, 140), -1)
    lights = cv2.GaussianBlur(lights, (0, 0), 34)
    return mk_env(wall, mid, floor, lights)

ENVS = {k: f() for k, f in (('rail', env_rail), ('gym', env_gym), ('track', env_track),
                            ('warehouse', env_warehouse), ('forest', env_forest), ('hall', env_hall))}

yy, xx = np.mgrid[0:H, 0:W].astype(np.float32)
rr = np.sqrt(((xx - W / 2) / (W / 2)) ** 2 + ((yy - H / 2) / (H / 2)) ** 2)
VIG = (1 - 0.42 * np.clip(rr / 1.35, 0, 1) ** 2.2).astype(np.float32)[..., None]

def scroll(layer, off):
    off = int(off) % TW
    if off + W <= TW: return layer[:, off:off + W]
    return np.concatenate([layer[:, off:], layer[:, :off + W - TW]], axis=1)

def cam_warp(img, cam):
    bz = 1 + (cam.z - 1) * 0.35
    if bz > 1.002:
        tx = W / 2 - bz * (W / 2 + (cam.cx - W / 2) * 0.4); ty = H / 2 - bz * (H / 2 + (cam.cy - H / 2) * 0.4)
        img = cv2.warpAffine(img, np.float32([[bz, 0, tx], [0, bz, ty]]), (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
        if cam.z > 1.8: img = cv2.GaussianBlur(img, (0, 0), 2.0 * (bz - 1) * 4)
    return img

def background(cam, env, offf=0, offm=0, offfl=0, dark=1.0, flick=1.0):
    e = ENVS[env]
    img = np.empty((H, W, 3), np.uint8)
    img[:HZ] = scroll(e['wall'], offf); img[HZ:] = scroll(e['floor'], offfl)
    m = scroll(e['mid_m'], offm); mc = scroll(e['mid'], offm)
    reg = img[:HZ + 10]; reg[m] = mc[m]
    img = cv2.add(img, cv2.convertScaleAbs(e['lights'], alpha=flick))
    img = cam_warp(img, cam)
    if dark != 1.0: img = cv2.convertScaleAbs(img, alpha=dark)
    return img

# ---- dynamic landscape: fast day/night + 4 seasons (scene 8)
def build_land():
    xs = np.arange(TW)
    per = lambda k, ph=0: np.sin(2 * np.pi * k * xs / TW + ph)
    my = (300 + 55 * per(2) + 28 * per(5, 2) + 12 * per(11, 1)).astype(int)
    hy = (385 + 30 * per(3, 1) + 18 * per(7) + 8 * per(15, 3)).astype(int)
    rows = np.arange(HZ)[:, None]
    mount = rows >= my[None, :]; hills = rows >= hy[None, :]
    can = np.zeros((HZ + 10, TW), np.uint8); tru = np.zeros((HZ + 10, TW), np.uint8)
    for x in range(60, TW - 60, 150):
        xx_ = x + int(rng.integers(-30, 30)); k = rng.uniform(.8, 1.3)
        cv2.rectangle(tru, (xx_ - int(7 * k), HZ - int(80 * k)), (xx_ + int(7 * k), HZ + 8), 255, -1)
        for dx, dy, r in ((0, 110, 40), (-26, 84, 30), (26, 84, 30), (0, 70, 30)):
            cv2.circle(can, (xx_ + int(dx * k), HZ - int(dy * k)), int(r * k), 255, -1)
    det = np.ones((FH, TW), np.float32)
    for _ in range(2200):
        x = int(rng.integers(0, TW)); y = int(rng.integers(0, FH)); v = rng.uniform(.78, 1.15)
        cv2.line(det, (x, y), (x + int(rng.integers(-3, 4)), y - int(rng.integers(5, 14))), float(v), 1)
    path = np.zeros((FH, TW), bool); path[78:218] = True
    dash = np.zeros((FH, TW), bool)
    for x in range(0, TW, 160): dash[190:196, x:x + 80] = True
    return mount, hills, can > 0, tru > 0, det, path, dash

MOUNT, HILLS, CANOPY, TRUNK, FDET, PATHM, DASHM = build_land()
STARS = [(rng.uniform(0, W), rng.uniform(5, 300), rng.uniform(.6, 1.6)) for _ in range(70)]
SEA = dict(
    hill=[(90, 170, 100), (55, 130, 70), (45, 110, 175), (225, 225, 235)],
    can=[(150, 190, 240), (50, 125, 55), (30, 110, 225), (238, 236, 245)],
    grd=[(70, 170, 100), (55, 135, 60), (45, 105, 160), (232, 232, 240)],
    path=[(100, 130, 150), (95, 125, 148), (85, 112, 150), (212, 218, 224)])
SKY = [((120, 70, 60), (120, 160, 245)), ((236, 160, 70), (250, 216, 172)),
       ((110, 60, 70), (70, 112, 236)), ((36, 18, 12), (72, 42, 30))]
SEASON_NAMES = ["SPRING", "SUMMER", "AUTUMN", "WINTER"]
SEASON_COL = [(150, 150, 250), (70, 210, 250), (50, 140, 240), (240, 230, 200)]
PART = [(rng.uniform(0, W), rng.uniform(0, H), rng.uniform(.5, 1.5), rng.uniform(.6, 1.4)) for _ in range(110)]

def mixc(a, b, t): return tuple(a[i] + (b[i] - a[i]) * t for i in range(3))
def seas(key, sf):
    i = int(sf) % 4; fr = sf - int(sf); b = sm(0.65, 1.0, fr)
    return mixc(SEA[key][i], SEA[key][(i + 1) % 4], b)

def landscape(lt, tod, sf, v):
    day = 0.5 + 0.5 * math.sin(2 * math.pi * tod)
    i = int(tod * 4) % 4; fr = tod * 4 - int(tod * 4); b = sm(0.0, 1.0, fr)
    top = mixc(SKY[i][0], SKY[(i + 1) % 4][0], b); hor = mixc(SKY[i][1], SKY[(i + 1) % 4][1], b)
    img = np.empty((H, W, 3), np.uint8)
    img[:HZ] = np.repeat(vgrad(HZ, top, hor, 1.3)[:, None, :], W, axis=1).astype(np.uint8)
    night = 1 - clamp(day * 2.2)
    if night > 0.2:
        for x, y, r in STARS: circ(img, (x, y), r, (int(255 * night), int(240 * night), int(220 * night)))
    if tod < 0.5:
        a = tod / 0.5; sx = W * (0.08 + 0.84 * a); sy = HZ - 20 - 330 * math.sin(math.pi * a)
        circ(img, (sx, sy), 62, mixc(hor, (120, 220, 255), .35)); circ(img, (sx, sy), 36, (175, 240, 255))
    else:
        a = (tod - 0.5) / 0.5; sx = W * (0.08 + 0.84 * a); sy = HZ - 20 - 330 * math.sin(math.pi * a)
        circ(img, (sx, sy), 28, (232, 226, 214)); circ(img, (sx - 9, sy - 5), 6, (205, 198, 188))
    mcol = mixc(hor, seas('hill', sf), 0.45)
    m = scroll(MOUNT, v * 0.35 * lt * 60)[:HZ]; reg = img[:HZ]; reg[m] = mcol
    hcol = seas('hill', sf)
    m = scroll(HILLS, v * lt * 120)[:HZ]; reg[m] = hcol
    offm = v * lt * 300
    mt = scroll(TRUNK, offm); mcn = scroll(CANOPY, offm)
    reg2 = img[:HZ + 10]; reg2[mt] = (30, 50, 80); reg2[mcn] = seas('can', sf)
    gcol = np.array(seas('grd', sf), np.float32)
    offfl = v * lt * 900
    det = scroll(FDET, offfl)[..., None]
    fl = (gcol[None, None, :] * det)
    pm = scroll(PATHM, offfl); pc = np.array(seas('path', sf), np.float32)
    fl[pm] = pc[None, :] * det[pm]
    dm = scroll(DASHM, offfl); fl[dm] = (225, 228, 232)
    img[HZ:] = np.clip(fl, 0, 255).astype(np.uint8)
    mul = np.array(mixc((0.66, 0.46, 0.4), (1, 1, 1), clamp(day * 1.25)), np.float32)
    img = np.clip(img.astype(np.float32) * mul[None, None, :], 0, 255).astype(np.uint8)
    si_ = int(sf) % 4
    cnt = (40, 0, 46, 100)[si_]
    colp = ((200, 170, 250), (0, 0, 0), (40, 140, 240), (250, 250, 250))[si_]
    for k_ in range(cnt):
        x0, y0, sz, vv = PART[k_]
        fall = 70 + 60 * vv * (1.6 if si_ == 3 else 1)
        x = (x0 - lt * (600 * v + 120) * vv) % W; y = (y0 + lt * fall) % H
        circ(img, (x, y), sz * (1.2 if si_ == 3 else 2.2), colp)
    return img

# ---------------------------------------------------------------- props
TEXTS = []
def add_text(text, pos, size, col=(255, 255, 255), stroke=0, alpha=1.0, box=False, parts=None, gapk=1.0):
    """Text chip (screen coords, centred, colours RGB). alpha 0..1; box=True adds a dark rounded pill;
    parts=[(word, (R,G,B)), ...] draws a multi-colour line (used by captions)."""
    TEXTS.append(dict(text=text, pos=pos, size=size, col=col, stroke=stroke, alpha=alpha, box=box, parts=parts, gapk=gapk))

def shadow(img, cam, x, y, rx, ry):
    c = cam.p(x, y)
    cv2.ellipse(img, P(c), (int(rx * cam.z * 16), int(ry * cam.z * 16)), 0, 0, 360, (18, 20, 26), -1, cv2.LINE_AA, 4)

def rail(img, cam, p0, p1, th):
    a = cam.p(*p0); b = cam.p(*p1)
    dx, dy = b[0] - a[0], b[1] - a[1]
    d = math.hypot(dx, dy) or 1
    ux, uy = dx / d, dy / d
    nx, ny = -uy, ux
    if ny < 0: nx, ny = -nx, -ny
    T = th * cam.z / 2
    def quad(o1, o2, col, t0=0.0, t1=1.0):
        s0 = (a[0] + dx * t0, a[1] + dy * t0); s1 = (a[0] + dx * t1, a[1] + dy * t1)
        poly(img, [(s0[0] + nx * o1, s0[1] + ny * o1), (s1[0] + nx * o1, s1[1] + ny * o1),
                   (s1[0] + nx * o2, s1[1] + ny * o2), (s0[0] + nx * o2, s0[1] + ny * o2)], col)
    quad(-T - 3 * max(1, cam.z * .8), T + 3 * max(1, cam.z * .8), INK)
    quad(-T, T, STEEL); quad(-T, -T * .55, STEEL_L); quad(T * .55, T, STEEL_D)
    for tt, ll in ((0.12, .05), (0.31, .035), (0.47, .06), (0.66, .04), (0.83, .05)):
        quad(-T * .3, T * .3 * (1 if tt > .4 else .6), (38, 66, 108), tt, tt + ll * 780 / max(d / cam.z, 1))
    for o in (-T * .55, T * .55):
        line(img, (a[0] + nx * o, a[1] + ny * o), (b[0] + nx * o, b[1] + ny * o), max(1, T * .06), (70, 68, 66))
    line(img, (a[0] + nx * (-T * .86), a[1] + ny * (-T * .86)), (b[0] + nx * (-T * .86), b[1] + ny * (-T * .86)), max(1, T * .08), (228, 226, 224))
    n = int(d / (85 * cam.z))
    for i in range(1, n):
        t = i * 85 * cam.z / d
        circ(img, (a[0] + dx * t, a[1] + dy * t), T * .16, STEEL_D)

def stroke(img, cam, pts, w, col=WHITE, ol=INK):
    sp = [cam.p(*p) for p in pts]
    wz = w * cam.z; ow = wz * 1.5 + 1
    for i in range(len(sp) - 1): line(img, sp[i], sp[i + 1], ow, ol)
    for q in sp: circ(img, q, ow / 2, ol)
    for i in range(len(sp) - 1): line(img, sp[i], sp[i + 1], wz, col)
    for q in sp: circ(img, q, wz / 2, col)

def shoe(img, cam, ankle, ang, bs):
    ca, sa = math.cos(ang), math.sin(ang)
    def tr(pts): return [cam.p(ankle[0] + (x * ca - y * sa) * bs, ankle[1] + (x * sa + y * ca) * bs) for x, y in pts]
    pts = [(-9, -9), (5, -9), (8, -1), (20, 3), (21, 10), (-10, 10)]
    poly(img, tr(pts), INK); polyl(img, tr(pts), INK, 3 * cam.z * bs)
    poly(img, tr(pts), (210, 210, 214))
    poly(img, tr([(-10, 6), (21, 6), (21, 10), (-10, 10)]), (60, 58, 64))
    poly(img, tr([(-9, -9), (5, -9), (6, -4), (-9, -4)]), (40, 40, 46))

OUTFITS = {   # body colour, shade, hem extension (x leg length), sleeves
    'hoodie': dict(col=YEL, shade=YELD, ext=0.0),
    'dress':  dict(col=(190, 150, 250), shade=(140, 100, 205), ext=0.0),      # Lily: pink dress
    'coat':   dict(col=(240, 238, 240), shade=(190, 186, 196), ext=0.55),     # doctor: white coat
    'shawl':  dict(col=(120, 96, 140), shade=(84, 64, 100), ext=0.95),        # old woman: purple-grey robe/shawl
    'suit':   dict(col=(78, 52, 40), shade=(52, 34, 26), ext=0.5),            # Mr Vance: dark navy suit (+ red tie)
    'shirt':  dict(col=(60, 80, 170), shade=(40, 54, 120), ext=0.12),         # dad: red-brown flannel shirt
}
HAIRS = {  # style -> colour (BGR)
    'spiky': HAIR, 'pigtails': (50, 90, 150), 'bun': (206, 204, 208), 'short': (40, 34, 38),
    'slick': (30, 26, 30), 'cap': (50, 110, 60), 'long': (50, 90, 150),
}

def stick(img, cam, x, gy, s, pose, face='worry', lift=0.0, bsz=0.9, weighted=True, label=False, t=0.0,
          outfit='hoodie', hair='spiky', glasses=False, col=None, hair_col=None):
    """outfit: hoodie (HERO, default) | dress (Lily) | coat (doctor) | shawl (old woman).
    hair: spiky (hero) | pigtails (Lily) | bun (old woman) | short (doctor). faces: worry scared strain happy calm.
    Only the hero (outfit='hoodie') has black shorts + 500 LB ankle weights."""
    OF = OUTFITS[outfit]; BODY, SHADE = (col or OF['col']), (tuple(int(v * .7) for v in col) if col else OF['shade'])
    if outfit != 'hoodie': weighted = False
    L = 42 * s; T = 58 * s; UA = 30 * s; HR = 20 * s
    lean = pose.get('lean', 0.05); tilt = pose.get('tilt', 0.0)
    la = pose.get('la', [0.05, -0.05]); lb = pose.get('lb', [0.05, -0.05])
    aa = pose.get('aa', [0.1, -0.1]); ab = pose.get('ab', [0.15, -0.05])
    bs = bsz * s; pb = 10 * bs
    rel = []; ymax = -1e9
    for k in range(2):
        kn = (math.sin(la[k]) * L, math.cos(la[k]) * L)
        an = (kn[0] + math.sin(lb[k]) * L, kn[1] + math.cos(lb[k]) * L)
        rel.append((kn, an)); ymax = max(ymax, an[1] + pb)
    hip = (x + pose.get('hx', 0) * s, gy - ymax - lift * s)
    knees = [(hip[0] + r[0][0], hip[1] + r[0][1]) for r in rel]
    ankles = [(hip[0] + r[1][0], hip[1] + r[1][1]) for r in rel]
    ux, uy = math.sin(lean), -math.cos(lean); nx, ny = math.cos(lean), math.sin(lean)
    sh = (hip[0] + ux * T, hip[1] + uy * T)
    hc = (sh[0] + math.sin(lean + tilt) * (HR + 6 * s), sh[1] - math.cos(lean + tilt) * (HR + 6 * s))
    elbows = []; hands = []
    for k in range(2):
        e = (sh[0] + math.sin(aa[k]) * UA, sh[1] + math.cos(aa[k]) * UA)
        elbows.append(e); hands.append((e[0] + math.sin(ab[k]) * UA, e[1] + math.cos(ab[k]) * UA))
    sw = 6.5 * s
    for k in range(2):
        stroke(img, cam, [hip, knees[k], ankles[k]], sw)
        a = ankles[k]; dxs, dys = a[0] - knees[k][0], a[1] - knees[k][1]; dl = math.hypot(dxs, dys) or 1
        if weighted:
            c1 = (a[0] - dxs / dl * 22 * s, a[1] - dys / dl * 22 * s); c2 = (a[0] - dxs / dl * 8 * s, a[1] - dys / dl * 8 * s)
            stroke(img, cam, [c1, c2], 15 * s, (70, 68, 78), INK)
            if label and cam.z >= 1.8:
                cc = cam.p((c1[0] + c2[0]) / 2, (c1[1] + c2[1]) / 2)
                add_text("500LB", cc, 6.2 * s * cam.z, (235, 235, 235))
        shoe(img, cam, a, lb[k] * 0.3, bs)
    if outfit == 'hoodie':
        for k in range(2):  # shorts
            stroke(img, cam, [hip, (lerp(hip[0], knees[k][0], .6), lerp(hip[1], knees[k][1], .6))], 15 * s, SHORTS, SHORTS_OL)
        circ(img, cam.p(*hip), 12 * s * cam.z, SHORTS)
    # back arm (sleeve), hood, hoodie
    stroke(img, cam, [sh, elbows[0], hands[0]], 10 * s, BODY, INK)
    circ(img, cam.p(*hands[0]), 4.6 * s * cam.z, (238, 238, 240))
    hood_c = (sh[0] + ux * 4 * s - nx * 11 * s, sh[1] + uy * 4 * s - ny * 11 * s)
    if outfit == 'hoodie':
        circ(img, cam.p(*hood_c), 12.5 * s * cam.z + 3 * cam.z * s, INK); circ(img, cam.p(*hood_c), 12.5 * s * cam.z, YELD)
    ext = OF['ext'] * 84 * s
    hem = (hip[0] - ux * (8 * s + ext), hip[1] - uy * (8 * s + ext))
    if outfit == 'dress':
        sk = [cam.p(hem[0] + nx * 19 * s, hem[1] + ny * 19 * s), cam.p(hem[0] - nx * 19 * s, hem[1] - ny * 19 * s),
              cam.p(hem[0] - ux * 20 * s - nx * 31 * s, hem[1] - uy * 20 * s - ny * 31 * s), cam.p(hem[0] - ux * 20 * s + nx * 31 * s, hem[1] - uy * 20 * s + ny * 31 * s)]
        polyl(img, sk, INK, 6 * cam.z * s); poly(img, sk, BODY)
    body = [(sh[0] - nx * 15 * s, sh[1] - ny * 15 * s), (sh[0] + nx * 15 * s, sh[1] + ny * 15 * s),
            (hem[0] + nx * 19 * s, hem[1] + ny * 19 * s), (hem[0] - nx * 19 * s, hem[1] - ny * 19 * s)]
    bs_ = [cam.p(*q) for q in body]
    polyl(img, bs_, INK, 7 * cam.z * s); poly(img, bs_, BODY)
    if outfit == 'hoodie':
      pass
    HD = outfit == 'hoodie'
    pk = [(hem[0] + ux * 4 * s - nx * 13 * s, hem[1] + uy * 4 * s - ny * 13 * s), (hem[0] + ux * 4 * s + nx * 13 * s, hem[1] + uy * 4 * s + ny * 13 * s),
          (hem[0] + ux * 18 * s + nx * 11 * s, hem[1] + uy * 18 * s + ny * 11 * s), (hem[0] + ux * 18 * s - nx * 11 * s, hem[1] + uy * 18 * s - ny * 11 * s)]
    if HD:
        poly(img, [cam.p(*q) for q in pk], YELD)
        polyl(img, [cam.p(*q) for q in pk], INK, 1.8 * cam.z * s)
        for sg in (-1, 1):
            c0 = (sh[0] + nx * sg * 4 * s, sh[1] + ny * sg * 4 * s)
            line(img, cam.p(*c0), cam.p(c0[0] - ux * 14 * s + nx * sg * 1.5 * s, c0[1] - uy * 14 * s), 1.6 * cam.z * s, (240, 240, 240))
    elif outfit in ('coat', 'shawl'):
        line(img, cam.p(sh[0], sh[1]), cam.p(*hem), 2.2 * cam.z * s, SHADE)
    if outfit == 'coat':
        poly(img, [cam.p(sh[0] - nx * 6 * s, sh[1] - ny * 6 * s), cam.p(sh[0] + nx * 6 * s, sh[1] + ny * 6 * s), cam.p(sh[0] - ux * 22 * s, sh[1] - uy * 22 * s)], (200, 150, 90))
    # head + hair + face
    hs = cam.p(*hc)
    circ(img, hs, HR * cam.z + 3.2 * cam.z * s, INK); circ(img, hs, HR * cam.z, (238, 238, 242))
    ex = [(hc[0] + HR * .22, hc[1] - HR * .08), (hc[0] + HR * .68, hc[1] - HR * .08)]
    er = (3.9 if face == 'scared' else 2.8) * s
    for e in ex: circ(img, cam.p(*e), er * cam.z, INK)
    if face in ('happy', 'calm'):
        b1 = [(ex[0][0] - 4 * s, ex[0][1] - 7 * s), (ex[0][0] + 3.5 * s, ex[0][1] - 7.5 * s)]
        b2 = [(ex[1][0] - 3.5 * s, ex[1][1] - 7.5 * s), (ex[1][0] + 4 * s, ex[1][1] - 7 * s)]
    elif face in ('worry', 'scared'):
        b1 = [(ex[0][0] - 4 * s, ex[0][1] - 5.5 * s), (ex[0][0] + 3.5 * s, ex[0][1] - 9 * s)]
        b2 = [(ex[1][0] - 3.5 * s, ex[1][1] - 9 * s), (ex[1][0] + 4 * s, ex[1][1] - 5.5 * s)]
    else:
        b1 = [(ex[0][0] - 4 * s, ex[0][1] - 9 * s), (ex[0][0] + 3.5 * s, ex[0][1] - 5 * s)]
        b2 = [(ex[1][0] - 3.5 * s, ex[1][1] - 5 * s), (ex[1][0] + 4 * s, ex[1][1] - 9 * s)]
    for b_ in (b1, b2): line(img, cam.p(*b_[0]), cam.p(*b_[1]), 1.9 * s * cam.z, INK)
    my = (hc[0] + HR * .42, hc[1] + HR * .5)
    if face in ('scared', 'strain'):
        cv2.ellipse(img, P(cam.p(*my)), (int(4.2 * s * cam.z * 16), int((5.5 if face == 'scared' else 3.5) * s * cam.z * 16)), 0, 0, 360, INK, -1, cv2.LINE_AA, 4)
    elif face == 'happy':
        polyl(img, [cam.p(my[0] - 5 * s, my[1] - 1.0 * s), cam.p(my[0], my[1] + 2.5 * s), cam.p(my[0] + 5 * s, my[1] - 1.0 * s)], INK, 1.9 * s * cam.z, closed=False)
    elif face == 'calm':
        line(img, cam.p(my[0] - 4 * s, my[1]), cam.p(my[0] + 4 * s, my[1]), 1.9 * s * cam.z, INK)
    else:
        polyl(img, [cam.p(my[0] - 5 * s, my[1] + 1.5 * s), cam.p(my[0], my[1] - 1.5 * s), cam.p(my[0] + 5 * s, my[1] + 1.5 * s)], INK, 1.9 * s * cam.z, closed=False)
    at = lean + tilt; ca, sa = math.cos(at), math.sin(at)
    def hl(px, py): return cam.p(hc[0] + (px * ca - py * sa) * HR, hc[1] + (px * sa + py * ca) * HR)
    HC = hair_col or HAIRS[hair]
    if hair == 'bun':
        circ(img, hl(-0.6, -1.25), 0.55 * HR * cam.z + 2.5 * cam.z * s, INK); circ(img, hl(-0.6, -1.25), 0.55 * HR * cam.z, HC)
    if hair == 'long':
        lp = [hl(-0.9, -0.4), hl(-1.35, 0.2), hl(-1.25, 1.9), hl(-0.6, 1.6)]
        poly(img, lp, HC); polyl(img, lp, INK, 2.2 * cam.z * s)
    if hair == 'pigtails':
        for px, py in ((-1.25, 0.1), (-1.05, 0.85)):
            circ(img, hl(px, py), 0.5 * HR * cam.z + 2.5 * cam.z * s, INK); circ(img, hl(px, py), 0.5 * HR * cam.z, HC)
    hair_pts = []
    spk = {'spiky': 0.42, 'pigtails': 0.06, 'bun': 0.04, 'short': 0.08, 'slick': 0.02, 'cap': 0.04, 'long': 0.05}[hair]
    for i in range(9):
        a_ = math.radians(180 + i * 17.5); sp_ = spk if i % 2 else 0.04
        hair_pts.append(hl(math.cos(a_) * (1.04 + sp_), math.sin(a_) * (1.04 + sp_)))
    hair_pts += [hl(0.92, -0.52), hl(0.4, -0.72), hl(-0.25, -0.58), hl(-0.98, -0.12)]
    poly(img, hair_pts, HC); polyl(img, hair_pts, INK, 2.2 * cam.z * s)
    if hair == 'pigtails':
        circ(img, hl(-1.1, 0.05), 0.16 * HR * cam.z, (60, 60, 230))
    if hair == 'cap':   # dad's cap: brim toward the facing side
        cp = [hl(-1.0, -0.35), hl(1.25, -0.35), hl(1.7, -0.2), hl(1.25, -0.08), hl(-1.0, -0.12)]
        poly(img, cp, (50, 110, 60)); polyl(img, cp, INK, 2.2 * cam.z * s)
    if outfit == 'suit':   # red tie
        tp = [cam.p(sh[0] - ux * 1 * s, sh[1] - uy * 1 * s), cam.p(sh[0] + nx * 4 * s - ux * 12 * s, sh[1] + ny * 4 * s - uy * 12 * s), cam.p(sh[0] - ux * 26 * s, sh[1] - uy * 26 * s), cam.p(sh[0] - nx * 4 * s - ux * 12 * s, sh[1] - ny * 4 * s - uy * 12 * s)]
        poly(img, tp, (40, 40, 210)); polyl(img, tp, INK, 1.4 * cam.z * s)
    if glasses:
        for e in ex:
            circ(img, cam.p(*e), 5.6 * s * cam.z, INK, 1.6 * s * cam.z)
        line(img, cam.p(ex[0][0] + 5.6 * s, ex[0][1]), cam.p(ex[1][0] - 5.6 * s, ex[1][1]), 1.4 * s * cam.z, INK)
    if pose.get('sweat'):
        for i in range(3):
            ph = (t * 1.6 + i * .37) % 1
            circ(img, cam.p(hc[0] - HR * (1.0 + ph * .6), hc[1] - HR * .5 + ph * HR * 1.8), (3.0 - ph) * s * cam.z, (235, 205, 120))
    stroke(img, cam, [sh, elbows[1], hands[1]], 10 * s, BODY, INK)
    circ(img, cam.p(*hands[1]), 4.6 * s * cam.z, (238, 238, 240))
    return dict(hip=hip, sh=sh, hc=hc, knees=knees, ankles=ankles, hands=hands)

def ik(S, Tg, l1, l2, bend=-1):
    dx, dy = Tg[0] - S[0], Tg[1] - S[1]
    d0 = math.hypot(dx, dy) or 1e-6
    d = max(1e-6, min(d0, l1 + l2 - 1e-3))
    a = (l1 * l1 - l2 * l2 + d * d) / (2 * d); h = math.sqrt(max(l1 * l1 - a * a, 0))
    ux, uy = dx / d0, dy / d0
    mx, my = S[0] + ux * a, S[1] + uy * a
    return (mx - uy * h * bend, my + ux * h * bend), (S[0] + ux * d, S[1] + uy * d)

def lifter(img, cam, x, gy, s, phi=math.pi - 0.18, F=-1, with_rail=True, crouch=0.0, lunge=0.0, trail=(),
           hand_base=None, bob=0.0, gold=False, shades=False, rail_len=520):
    """Muscular gym weightlifter: tan skin, buzz cut, red tank top, brown belt, white wrist wraps."""
    hipy = gy - 205 * s + crouch * s + bob * s
    sy = hipy - 170 * s; L = lunge * s
    SH = (70, 66, 72)
    for side in (-1, 1):
        hx = x + F * side * 20 * s
        kn = (x + F * side * 30 * s + F * 14 * s, gy - 108 * s + crouch * s * .5)
        an = (x + F * side * 40 * s, gy - 18 * s)
        stroke(img, cam, [(hx, hipy), kn, an], 46 * s, SKIN, INK)
        stroke(img, cam, [(hx, hipy), (lerp(hx, kn[0], .72), lerp(hipy, kn[1], .72))], 55 * s, SH, INK)
        sp = [(F * px * s + an[0], py * s + an[1]) for px, py in ((-24, -16), (14, -16), (42, 2), (42, 16), (-24, 16))]
        poly(img, [cam.p(*q) for q in sp], INK)
        poly(img, [cam.p(an[0] + F * px * s, an[1] + py * s) for px, py in ((-22, -14), (13, -14), (39, 3), (39, 13), (-22, 13))], (36, 34, 42))
        poly(img, [cam.p(an[0] + F * px * s, an[1] + py * s) for px, py in ((-22, 9), (39, 9), (39, 13), (-22, 13))], (230, 230, 232))
    poly(img, [cam.p(x - 46 * s, hipy + 6 * s), cam.p(x + 46 * s, hipy + 6 * s), cam.p(x + 44 * s, hipy + 54 * s), cam.p(x - 44 * s, hipy + 54 * s)], SH)
    tor = [cam.p(x - 64 * s + F * L, sy), cam.p(x + 64 * s + F * L, sy), cam.p(x + 42 * s, hipy + 10 * s), cam.p(x - 42 * s, hipy + 10 * s)]
    polyl(img, tor, INK, 6 * cam.z * s); poly(img, tor, SKIN)
    tank = [cam.p(x - 46 * s + F * L, sy + 6 * s), cam.p(x + 46 * s + F * L, sy + 6 * s), cam.p(x + 40 * s, hipy), cam.p(x - 40 * s, hipy)]
    poly(img, tank, (52, 52, 210)); polyl(img, tank, INK, 3 * cam.z * s)
    poly(img, [cam.p(x - 14 * s + F * L, sy + 6 * s), cam.p(x + 14 * s + F * L, sy + 6 * s), cam.p(x + F * L, sy + 40 * s)], SKIN)
    belt = [cam.p(x - 44 * s, hipy - 8 * s), cam.p(x + 44 * s, hipy - 8 * s), cam.p(x + 44 * s, hipy + 14 * s), cam.p(x - 44 * s, hipy + 14 * s)]
    poly(img, belt, (36, 160, 220) if gold else (34, 66, 118)); polyl(img, belt, INK, 3 * cam.z * s)
    poly(img, [cam.p(x - 12 * s, hipy - 6 * s), cam.p(x + 12 * s, hipy - 6 * s), cam.p(x + 12 * s, hipy + 12 * s), cam.p(x - 12 * s, hipy + 12 * s)], (70, 215, 250) if gold else (150, 170, 190))
    for sg in (-1, 1):
        circ(img, cam.p(x + sg * 62 * s + F * L, sy + 10 * s), 31 * s * cam.z + 3 * cam.z * s, INK)
        circ(img, cam.p(x + sg * 62 * s + F * L, sy + 10 * s), 31 * s * cam.z, SKIN)
    hcx, hcy = x + F * (L + 12) * s, sy - 52 * s
    poly(img, [cam.p(hcx - 20 * s, sy - 8 * s), cam.p(hcx + 20 * s, sy - 8 * s), cam.p(hcx + 16 * s, hcy), cam.p(hcx - 16 * s, hcy)], SKIN)
    if gold:
        polyl(img, [cam.p(x - 30 * s + F * L, sy - 4 * s), cam.p(x + F * L, sy + 30 * s), cam.p(x + 30 * s + F * L, sy - 4 * s)], (60, 200, 250), 4 * cam.z * s, closed=False)
    hs = cam.p(hcx, hcy)
    circ(img, hs, 34 * s * cam.z + 3.5 * cam.z * s, INK); circ(img, hs, 34 * s * cam.z, SKIN)
    circ(img, cam.p(hcx - F * 32 * s, hcy + 4 * s), 9 * s * cam.z, SKIN)
    hairp = [cam.p(hcx + F * px * s, hcy + py * s) for px, py in ((-34, 2), (-30, -22), (-14, -36), (10, -36), (28, -24), (35, -8), (24, -20), (4, -24), (-18, -18), (-30, -6))]
    poly(img, hairp, (30, 26, 34)); polyl(img, hairp, INK, 2 * cam.z * s)
    for ey_ in (14, 30):
        ex_ = hcx + F * ey_ * s
        if shades: continue
        circ(img, cam.p(ex_, hcy - 2 * s), 6 * s * cam.z, (245, 245, 245)); circ(img, cam.p(ex_ + F * 2 * s, hcy - 1 * s), 3.2 * s * cam.z, INK)
        line(img, cam.p(ex_ - F * 8 * s, hcy - 14 * s), cam.p(ex_ + F * 9 * s, hcy - 7 * s), 4 * s * cam.z, (24, 22, 30))
    if shades:
        sg_ = [cam.p(hcx + F * px * s, hcy + py * s) for px, py in ((6, -10), (42, -10), (42, 4), (6, 4))]
        poly(img, sg_, (12, 10, 14)); line(img, cam.p(hcx + F * 10 * s, hcy - 8 * s), cam.p(hcx + F * 18 * s, hcy - 3 * s), 2 * cam.z * s, (150, 150, 160))
    poly(img, [cam.p(hcx + F * 36 * s, hcy + 2 * s), cam.p(hcx + F * 46 * s, hcy + 12 * s), cam.p(hcx + F * 34 * s, hcy + 12 * s)], SKIN)
    mth = [cam.p(hcx + F * px * s, hcy + py * s) for px, py in ((12, 16), (32, 16), (32, 26), (12, 26))]
    poly(img, mth, (245, 245, 245)); polyl(img, mth, INK, 2 * cam.z * s)
    for px in (17, 22, 27): line(img, cam.p(hcx + F * px * s, hcy + 16 * s), cam.p(hcx + F * px * s, hcy + 26 * s), 1.2 * cam.z * s, INK)
    SF = (x + F * 42 * s + F * L, sy + 14 * s); SB = (x - F * 40 * s + F * L, sy + 14 * s)
    def arm(Sx, tg):
        e, h = ik(Sx, tg, 126 * s, 126 * s)
        stroke(img, cam, [Sx, e, h], 36 * s, SKIN, INK)
        w0 = (lerp(e[0], h[0], .72), lerp(e[1], h[1], .72))
        stroke(img, cam, [w0, h], 38 * s, (240, 240, 240), INK)
        circ(img, cam.p(*h), 23 * s * cam.z + 3 * cam.z * s, INK); circ(img, cam.p(*h), 23 * s * cam.z, SKIN)
    if with_rail:
        base = hand_base or (x + F * 95 * s, gy - 185 * s)
        def rd(ph): return math.cos(ph), math.sin(ph)
        if trail:
            ov = img.copy()
            for ph in trail:
                dx_, dy_ = rd(ph)
                rail(ov, cam, (base[0] - dx_ * 140 * s, base[1] - dy_ * 140 * s), (base[0] + dx_ * rail_len * s, base[1] + dy_ * rail_len * s), 36 * s)
            img[:] = cv2.addWeighted(ov, 0.28, img, 0.72, 0)
        dx_, dy_ = rd(phi)
        hf = (base[0] + dx_ * 35 * s, base[1] + dy_ * 35 * s); hb = (base[0] - dx_ * 45 * s, base[1] - dy_ * 45 * s)
        arm(SB, hb)
        rail(img, cam, (base[0] - dx_ * 140 * s, base[1] - dy_ * 140 * s), (base[0] + dx_ * rail_len * s, base[1] + dy_ * rail_len * s), 36 * s)
        arm(SF, hf)
    else:
        arm(SF, (x + F * 100 * s, gy - 120 * s)); arm(SB, (x - F * 100 * s, gy - 120 * s))

# ---------------------------------------------------------------- fx
DUST = [(rng.uniform(0, W), rng.uniform(150, 700), rng.uniform(-30, -6), rng.uniform(-8, 6), rng.uniform(1, 2.8)) for _ in range(60)]
def dust(img, t, wind=1.0, col=(150, 165, 185)):
    for x0, y0, vx, vy, r in DUST:
        circ(img, ((x0 + vx * wind * t) % W, (y0 + vy * t) % H), r, col)

SL = [(rng.uniform(0, H), rng.uniform(0, W + 400), rng.uniform(120, 420), rng.uniform(.6, 1.6)) for _ in range(34)]
def speed_lines(img, t, amt, col=(235, 235, 235), y0=0, y1=H, rate=2400):
    if amt <= 0.01: return
    ov = img.copy()
    for yv, x0, ln, k in SL:
        y = y0 + (yv / H) * (y1 - y0); x = (x0 - t * rate * k) % (W + 500) - 250
        line(ov, (x, y), (x + ln, y), 1.5 + k, col)
    img[:] = cv2.addWeighted(ov, 0.35 * amt, img, 1 - 0.35 * amt, 0)

def dust_ring(img, cam, x, y, ts, col=(110, 120, 138)):
    if ts < 0 or ts > 0.7: return
    k = ts / 0.7; c = cam.p(x, y); r = (20 + 150 * eo(k)) * cam.z
    cv2.ellipse(img, P(c), (int(r * 16), int(r * .22 * 16)), 0, 0, 360, col, max(1, int(6 * (1 - k) * cam.z)), cv2.LINE_AA, 4)
    for i in range(10):
        a = i / 10 * math.tau
        circ(img, cam.p(x + math.cos(a) * (30 + 130 * eo(k)), y - 10 - abs(math.sin(a)) * 50 * eo(k) * (1 - k)), (9 * (1 - k) + 1) * cam.z, col)

def spot(img, cx, cy, rx, ry, amp, col=(150, 205, 255)):
    m = np.exp(-(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)).astype(np.float32)[..., None]
    img[:] = np.clip(img.astype(np.float32) + m * np.array(col, np.float32)[None, None, :] * amp, 0, 255).astype(np.uint8)

def chain(img, cam, a, b, sag, s=1.0):
    n = 14; pts = [(lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n) + sag * math.sin(math.pi * i / n)) for i in range(n + 1)]
    for i in range(n):
        p = cam.p(*pts[i]); q = cam.p(*pts[i + 1])
        line(img, p, q, 6 * s * cam.z, INK); line(img, p, q, 3.4 * s * cam.z, (150, 148, 152) if i % 2 else (96, 94, 100))

# ---------------------------------------------------------------- poses
def pose_stand(t, lean=0.05):
    b = math.sin(t * 2.2) * 0.01
    return dict(lean=lean + b, la=[0.06, -0.06], lb=[0.06, -0.06], aa=[0.12, -0.14], ab=[0.18, -0.08])

def pose_run(p, amp, lean, droop):
    la, lb, aa, ab = [], [], [], []
    for k in range(2):
        q = p + k * math.pi
        th = amp * math.sin(q); bend = 0.25 + 0.95 * max(0.0, math.cos(q)) * (amp / 0.9)
        la.append(th); lb.append(th - bend)
        a = -0.75 * math.sin(q) * (0.5 + 0.5 * amp); aa.append(a); ab.append(a + 1.25)
    return dict(lean=lean, tilt=droop, la=la, lb=lb, aa=aa, ab=ab, sweat=1)


REST = math.pi - 0.18   # lifter rail angle: pointing left, slightly down (knee height of the hero)
LX0 = 950               # default lifter x

# ---------------------------------------------------------------- frame helpers (used by every part)
def begin_frame():
    TEXTS.clear()

def new_fx():
    return dict(flash=0.0, fade=1.0, red=0.0, shake=0.0, speed=0.0)

def finish(img, fx, t):
    """Common post: speed lines, vignette, red edge, grain, flash, text chips, fade. Returns BGR uint8 frame."""
    if fx.get('speed', 0) > 0:
        speed_lines(img, t, fx['speed'], y0=100, y1=640, rate=3600)
    img = (img.astype(np.float32) * VIG).astype(np.uint8)
    if fx.get('red', 0) > 0:
        edge = np.clip((rr - 0.5) / 0.9, 0, 1)[..., None].astype(np.float32)
        img = np.clip(img.astype(np.float32) + edge * np.array((20, 20, 215), np.float32) * fx['red'] * 1.6, 0, 255).astype(np.uint8)
    grain = rng.integers(-4, 5, (H, W, 1), dtype=np.int16)
    img = np.clip(img.astype(np.int16) + grain, 0, 255).astype(np.uint8)
    if fx.get('flash', 0) > 0:
        img = cv2.addWeighted(img, 1 - fx['flash'], np.full_like(img, 255), fx['flash'], 0)
    if TEXTS:
        pil = Image.fromarray(img[:, :, ::-1]).convert('RGBA'); ov = Image.new('RGBA', pil.size, (0, 0, 0, 0)); d = ImageDraw.Draw(ov)
        for tx in TEXTS:
            al = clamp(tx.get('alpha', 1.0))
            if al <= 0.01: continue
            a8 = int(255 * al); f = font(tx['size']); sk = (12, 12, 16, a8)
            if tx.get('parts'):
                gap = f.getlength(' ') * tx.get('gapk', 1.0)
                ws = [f.getlength(w) for w, _ in tx['parts']]; tot = sum(ws) + gap * (len(ws) - 1)
                x0 = tx['pos'][0] - tot / 2; y = tx['pos'][1]
                if tx.get('box'):
                    d.rounded_rectangle((x0 - 22, y - tx['size'] * .72, x0 + tot + 22, y + tx['size'] * .72), radius=int(tx['size'] * .45), fill=(0, 0, 0, int(150 * al)))
                x = x0
                for (w, col), wl in zip(tx['parts'], ws):
                    d.text((x, y), w, font=f, fill=tuple(col) + (a8,), anchor='lm', stroke_width=tx['stroke'], stroke_fill=sk); x += wl + gap
            else:
                if tx.get('box'):
                    bb = d.textbbox(tx['pos'], tx['text'], font=f, anchor='mm'); pad = int(tx['size'] * .35)
                    d.rounded_rectangle((bb[0] - pad, bb[1] - pad * .6, bb[2] + pad, bb[3] + pad * .6), radius=pad, fill=(0, 0, 0, int(150 * al)))
                d.text(tx['pos'], tx['text'], font=f, fill=tuple(tx['col']) + (a8,), anchor='mm', stroke_width=tx['stroke'], stroke_fill=sk)
        img = np.array(Image.alpha_composite(pil, ov).convert('RGB'))[:, :, ::-1].copy()
    if fx.get('fade', 1) < 1:
        img = (img.astype(np.float32) * fx['fade']).astype(np.uint8)
    return img
