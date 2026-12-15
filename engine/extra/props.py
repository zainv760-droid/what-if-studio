# engine/extra/props.py
"""RAIL STUDIO props (flat vector + ink outline, demo2 look; colours BGR). Nothing in core is edited.

Every prop is a function  prop(img, cam, x, gy, ...)  drawing in WORLD coords (x = centre, gy = ground y; for held props
cx, cy = centre). Many take `t` (seconds) so they can move. Characters stand at GY=610; props sit on it.

    from engine.extra.props import *
    oak(img, cam, 900, GY)                       # oak + dead-grass ring        rope(img, cam, hero_hip, (900, GY - 120))
    mailbox(img, cam, 700, GY, hit=c.lt - t0)    # hit<0 intact, hit>=0 seconds since the bump
    stage(img, cam, 640, tilt=u)                 # 30-foot stage, tilt 0..1 = tips over / collapses onto the road

Test sheet: `python3 -m engine.extra.props`  ->  references/props-test.png
"""
from engine.core import *
from engine.extra.story_props import anklet            # re-exported: the iron anklet prop lives there

# palette (BGR)
WOOD, WOOD_D = (70, 116, 168), (44, 76, 118)
GREEN, GREEN_D, GREEN_L = (74, 150, 84), (46, 106, 58), (104, 184, 112)
TAN, DEAD = (112, 160, 190), (96, 140, 172)
PAPER, PAPER_D = (236, 240, 244), (200, 206, 212)
GOLD, RED, BLUE = (60, 190, 245), (56, 56, 214), (190, 120, 60)
BALLOON_COLS = [(60, 60, 220), (70, 200, 250), (200, 140, 60), (90, 190, 100), (190, 90, 170), (60, 140, 245)]


class X:
    """Local frame: origin (ox, oy) in world, scale s, rotation deg CCW, optional mirror. Draw with ink outlines."""
    def __init__(self, cam, ox, oy, s=1.0, deg=0.0, flip=False):
        self.cam, self.ox, self.oy, self.s, self.f = cam, ox, oy, s, -1.0 if flip else 1.0
        a = math.radians(deg); self.c, self.sn = math.cos(a), math.sin(a)

    def w(self, px, py):                                   # local -> world
        px *= self.f; return (self.ox + self.s * (px * self.c + py * self.sn), self.oy + self.s * (-px * self.sn + py * self.c))

    def p(self, px, py): return self.cam.p(*self.w(px, py))

    def poly(self, img, pts, col, ol=2.6, fill=True):
        q = [self.p(*a) for a in pts]
        if fill: poly(img, q, col)
        if ol: polyl(img, q, INK, ol * self.cam.z * self.s)

    def rect(self, img, x0, y0, x1, y1, col, ol=2.6): self.poly(img, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], col, ol)

    def circ(self, img, c, r, col, ol=2.4):
        q = self.p(*c); z = self.cam.z * self.s
        if ol: circ(img, q, r * z + ol * z * 0.5, INK)
        circ(img, q, r * z, col)

    def line(self, img, a, b, w, col): line(img, self.p(*a), self.p(*b), w * self.cam.z * self.s, col)

    def ink(self, img, a, b, w, col, ol=1.5):               # outlined thick line
        line(img, self.p(*a), self.p(*b), (w + 2 * ol) * self.cam.z * self.s, INK); self.line(img, a, b, w, col)

    def pl(self, img, pts, col, w=2.0): polyl(img, [self.p(*a) for a in pts], col, w * self.cam.z * self.s, closed=False)


def ell(cx, cy, rx, ry, a0=0, a1=360, n=28):
    return [(cx + rx * math.cos(math.radians(a0 + (a1 - a0) * i / n)), cy + ry * math.sin(math.radians(a0 + (a1 - a0) * i / n))) for i in range(n + 1)]


def _mix(a, b, k): return tuple(int(a[i] + (b[i] - a[i]) * k) for i in range(3))


# ===================================================================== oak, ring, rope
def ring_decal(img, cam, x, gy, rx=330, ry=40, dead=1.0, seed=3):
    """The worn RING of dead grass on the lawn around the oak (flat ellipse on the ground). dead 0..1 = how dead (0 = green)."""
    c = cam.p(x, gy + 22); col = _mix((80, 160, 90), DEAD, dead); z = cam.z
    cv2.ellipse(img, P(c), (int(rx * z * 16), int(ry * z * 16)), 0, 0, 360, _mix(col, INK, .35), max(2, int(40 * z)), cv2.LINE_AA, 4)
    cv2.ellipse(img, P(c), (int(rx * z * 16), int(ry * z * 16)), 0, 0, 360, col, max(1, int(34 * z)), cv2.LINE_AA, 4)
    r = np.random.default_rng(seed)
    for _ in range(int(90 * dead)):                                        # dry grass tufts
        a = r.uniform(0, TAUC); px, py = x + (rx + r.uniform(-16, 16)) * math.cos(a), gy + 22 + (ry + r.uniform(-6, 6)) * math.sin(a)
        line(img, cam.p(px, py), cam.p(px + r.uniform(-4, 4), py - r.uniform(4, 10)), 1.5 * z, _mix(DEAD, (60, 90, 120), r.random()))


TAUC = math.tau


def oak(img, cam, x, gy, s=1.0, ring=True, dead=1.0, sway=0.0, t=0.0):
    """Big old OAK (trunk + roots + 3-lobe crown + a rope-worn branch). ring=True draws the dead-grass RING first."""
    if ring: ring_decal(img, cam, x, gy, 330 * s, 40 * s, dead)
    o = X(cam, x, gy, s); sw = sway * math.sin(t * 1.3)
    o.poly(img, [(-46, 0), (-30, -40), (-26, -150), (-34, -250), (34, -250), (26, -150), (32, -40), (50, 0)], (60, 98, 140))
    o.poly(img, [(-30, -250), (-90, -330), (-76, -340), (-14, -270)], (60, 98, 140)); o.poly(img, [(30, -250), (96, -322), (82, -334), (16, -268)], (60, 98, 140))
    for a, b in ((-12, -190), (10, -120), (-8, -70)): o.line(img, (a, b), (a + 3, b + 34), 3, (36, 62, 96))
    o.circ(img, (4, -150), 9, (40, 68, 100))                                # knot
    for dx, dy, r, col in ((-120, -330, 105, GREEN_D), (125, -325, 100, GREEN_D), (0, -400, 130, GREEN), (-60, -300, 85, GREEN),
                           (70, -290, 88, GREEN), (-30, -440, 80, GREEN_L), (60, -430, 70, GREEN_L)):
        o.circ(img, (dx + sw * dy * -0.02, dy), r, col, 3)
    for a in range(0, 360, 40): o.circ(img, (math.cos(a) * 70 - 10, -400 + math.sin(a) * 40), 10, GREEN_L, 0)


def rope(img, cam, a, b, sag=22.0, w=5.0, t=0.0):
    """Long ROPE from the hero's waist `a` to the oak `b` (world points). sag = px it hangs; it sways a little with t."""
    pts = []
    for i in range(41):
        u = i / 40.0; pts.append((lerp(a[0], b[0], u), lerp(a[1], b[1], u) + sag * 4 * u * (1 - u) + 2 * math.sin(t * 2 + u * 6) * u * (1 - u) * 4))
    q = [cam.p(*p) for p in pts]; z = cam.z
    polyl(img, q, INK, (w + 3.2) * z, closed=False); polyl(img, q, (96, 158, 204), w * z, closed=False)
    for i in range(1, 40, 2):                                               # twist
        n = (pts[i + 1][1] - pts[i - 1][1], -(pts[i + 1][0] - pts[i - 1][0])); d = math.hypot(*n) or 1
        line(img, cam.p(pts[i][0] - n[0] / d * w * .45 + 2, pts[i][1] - n[1] / d * w * .45), cam.p(pts[i][0] + n[0] / d * w * .45 - 2, pts[i][1] + n[1] / d * w * .45), 1.4 * z, (56, 98, 140))


# ===================================================================== mailbox
def mailbox(img, cam, x, gy, s=1.0, hit=-1.0, flag=False):
    """Roadside mailbox. hit = seconds since the sleep-walking hero walks into it (hit<0: untouched). The post tips, the box is
    knocked off and tumbles down the road, the door flies open, letters scatter. flag=True raises the red flag."""
    k = 0.0 if hit < 0 else clamp(hit / 0.4)
    post = X(cam, x, gy, s, deg=-12 * eo(k))
    post.poly(img, [(-8, 0), (8, 0), (8, -130), (-8, -130)], WOOD); post.line(img, (0, -4), (0, -126), 2, WOOD_D)
    post.rect(img, -30, -130, 30, -122, WOOD_D)
    if hit < 0: ox, oy, dg = x, gy - 122 * s, 0.0
    else:
        tt = min(hit, 0.9); ox = x + 250 * s * tt; oy = min(gy - 30 * s, gy - 126 * s + (-300 * tt + 760 * tt * tt) * s); dg = -min(420 * tt, 100)
    b = X(cam, ox, oy, s, dg)
    body = ell(0, -22, 50, 30, 180, 360) + [(50, -22), (50, 0), (-50, 0), (-50, -22)]
    b.poly(img, [(px, py + (8 * k if px > 20 else 0)) for px, py in body], BLUE)
    b.line(img, (-48, -12), (48, -12), 3, _mix(BLUE, (255, 255, 255), .25))
    b.poly(img, [(-6, -50), (14, -50), (14, 0), (-6, 0)], _mix(BLUE, (255, 255, 255), .18), 1.6)
    if hit >= 0: b.poly(img, [(48, -48), (96, -22), (96, 0), (50, 0)], _mix(BLUE, INK, .25))
    fl = 1.0 if (flag or hit >= 0) else 0.0
    b.rect(img, 40, -62 - 30 * fl, 48, -22, (200, 200, 205), 1.8); b.poly(img, [(40, -62 - 30 * fl), (70, -62 - 30 * fl), (70, -48 - 30 * fl), (40, -48 - 30 * fl)], RED, 2)
    if hit >= 0:
        r = np.random.default_rng(7)
        for i in range(6):
            vx, vy = r.uniform(80, 260), r.uniform(-300, -120)
            px, py = x + 40 + vx * hit, gy - 120 + vy * hit + 520 * hit * hit
            if py < gy - 6:
                a = math.radians(r.uniform(-50, 50) + 300 * hit); c_, s_ = math.cos(a), math.sin(a)
                pts = [cam.p(px + c_ * dx - s_ * dy, py + s_ * dx + c_ * dy) for dx, dy in ((-12, -8), (12, -8), (12, 8), (-12, 8))]
                poly(img, pts, PAPER); polyl(img, pts, INK, 1.8 * cam.z)

# ===================================================================== food held in the hand
def sandwich_tray(img, cam, cx, cy, s=1.0, t=0.0):
    """Lily's job: a tray of sandwiches held up. (cx, cy) = centre of the tray top surface (put it at her hands)."""
    o = X(cam, cx, cy + 2 * math.sin(t * 3), s)
    for i, (dx, col) in enumerate(((-56, GOLD), (0, (120, 120, 235)), (56, GREEN))):
        o.poly(img, [(dx - 26, -4), (dx + 26, -4), (dx + 26, -26), (dx - 26, -26)], (170, 205, 235))                 # bread bottom
        o.rect(img, dx - 28, -34, dx + 28, -26, col, 2); o.rect(img, dx - 24, -42, dx + 24, -34, (200, 230, 250), 2)
        o.poly(img, [(dx - 26, -42), (dx + 26, -42), (dx + 22, -62), (dx - 22, -62)], (170, 205, 235))               # top
        o.line(img, (dx, -62), (dx, -84), 2, (200, 200, 205)); o.poly(img, [(dx, -84), (dx + 14, -80), (dx, -74)], RED, 1.6)
    o.poly(img, [(-92, 0), (92, 0), (82, 14), (-82, 14)], WOOD, 3); o.rect(img, -92, -3, 92, 3, WOOD_D, 2)


def soup_bowl(img, cam, cx, cy, s=1.0, t=0.0):
    """Bowl of soup with spoon + steam (the video 'eat soup while walking'). (cx, cy) = centre of the rim."""
    o = X(cam, cx, cy, s)
    o.poly(img, [(-70, 0), (-58, 40), (-34, 62), (34, 62), (58, 40), (70, 0)] + ell(0, 0, 70, 14, 0, 180)[::-1], (236, 236, 232), 3)   # bowl body
    o.poly(img, [(-64, 22), (-52, 46), (52, 46), (64, 22)] + [(48, 30), (-48, 30)], (190, 120, 60), 1.8)                           # blue band
    o.poly(img, ell(0, 0, 70, 14), (236, 236, 232), 3); o.poly(img, ell(0, 1, 62, 10), (80, 150, 235), 2)                          # rim + soup
    for dx, dy, r in ((-30, 0, 6), (14, 3, 5), (36, -1, 4), (-8, 4, 4)): o.circ(img, (dx, dy), r, (100, 190, 120) if dx < 0 else (60, 120, 230), 1.2)
    for i in range(3):                                                                                                        # steam
        ph = (t * 0.7 + i / 3) % 1; sx = -26 + i * 26
        o.pl(img, [(sx + 7 * math.sin(ph * 8 + k), -12 - ph * 56 - k * 10) for k in range(5)], (250, 250, 252), 3.2 * (1 - ph) + .8)
    o.ink(img, (40, -4), (104, -52), 7, (200, 200, 205)); o.circ(img, (44, -6), 9, (200, 200, 205), 1.8)                       # spoon

# ===================================================================== screens
def tv_frame(img, cam, cx, cy, w=520, kind='tv', t=0.0, title=None, content=None):
    """Phone or TV frame for the viral video. kind 'tv' | 'phone'. content(img, cam, (x0,y0,x1,y1)) can draw inside (world rect);
    default = dark screen with a red play button + progress bar. Returns the inner world rect. title -> add_text (screen)."""
    h = w * (0.58 if kind == 'tv' else 1.9)
    if kind == 'phone': w, h = w * 0.55, h * 0.55
    x0, y0, x1, y1 = cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2
    o = X(cam, 0, 0)
    if kind == 'tv':
        o.poly(img, [(cx - w * .12, y1), (cx + w * .12, y1), (cx + w * .26, y1 + 24), (cx - w * .26, y1 + 24)], (60, 56, 64), 3)
    o.poly(img, [(x0, y0), (x1, y0), (x1, y1), (x0, y1)], (44, 40, 48), 3.5)
    ix0, iy0, ix1, iy1 = x0 + w * .035, y0 + w * .035, x1 - w * .035, y1 - w * .035
    o.poly(img, [(ix0, iy0), (ix1, iy0), (ix1, iy1), (ix0, iy1)], (84, 62, 58), 2)
    if content: content(img, cam, (ix0, iy0, ix1, iy1))
    else:
        o.rect(img, ix0, iy0, ix1, iy1, (92, 66, 60), 0)
        r = min(ix1 - ix0, iy1 - iy0) * 0.14; c = ((ix0 + ix1) / 2, (iy0 + iy1) / 2 - r * .3)
        o.circ(img, c, r, (50, 50, 215), 3); o.poly(img, [(c[0] - r * .3, c[1] - r * .45), (c[0] - r * .3, c[1] + r * .45), (c[0] + r * .5, c[1])], (245, 245, 245), 0)
        o.rect(img, ix0 + 12, iy1 - 22, ix1 - 12, iy1 - 14, (150, 140, 140), 1.5); o.rect(img, ix0 + 12, iy1 - 22, lerp(ix0 + 12, ix1 - 12, (t * .12) % 1), iy1 - 14, (50, 50, 215), 0)
    if title: add_text(title, cam.p((ix0 + ix1) / 2, iy0 + w * .06), w * cam.z * .052, (255, 255, 255), 4)
    return (ix0, iy0, ix1, iy1)


# ===================================================================== vehicles
def black_truck(img, cam, x, gy, s=1.0, flip=False, t=0.0, lights=True):
    """Mr Vance's BLACK TRUCK (pickup, faces right; flip=True faces left). ~430 px long at s=1."""
    o = X(cam, x, gy, s, flip=flip); K, K2 = (40, 36, 42), (76, 72, 82)
    if lights:
        ov = img.copy(); poly(ov, [o.p(214, -66), o.p(640, -150), o.p(640, 20), o.p(214, -42)], (170, 235, 255)); img[:] = cv2.addWeighted(ov, .25, img, .75, 0)
    shadow(img, cam, x, gy + 3, 230 * s, 14 * s)
    o.poly(img, [(-215, -34), (-215, -82), (-150, -86), (-148, -128), (-24, -128), (-6, -86), (30, -90), (60, -148), (140, -156), (170, -112), (214, -100), (216, -34)], K, 3.4)   # body
    o.rect(img, -215, -88, -34, -82, K2, 2); o.poly(img, [(-215, -128), (-150, -128), (-150, -88), (-215, -88)], _mix(K, INK, .4), 2)
    o.poly(img, [(66, -142), (138, -150), (160, -110), (66, -110)], (196, 168, 120), 2.4)                                  # window glass
    o.poly(img, [(76, -138), (96, -140), (80, -112), (66, -112)], (240, 232, 215), 0); o.line(img, (6, -86), (212, -100), 3, K2)
    o.rect(img, -222, -46, -206, -26, (150, 150, 158), 2); o.rect(img, 208, -52, 226, -30, (170, 170, 178), 2)                # bumpers
    o.circ(img, (204, -78), 10, (190, 240, 255), 2)                                                                          # headlight
    o.rect(img, 100, -92, 130, -84, (160, 160, 170), 1.5)                                                                    # door handle
    for wx in (-130, 118):                                                                                                   # wheels
        o.circ(img, (wx, -34), 38, (30, 28, 32), 3); o.circ(img, (wx, -34), 22, (176, 176, 184), 2); o.circ(img, (wx, -34), 7, (60, 60, 66), 1.4)
        for k in range(5):
            a = t * -9 + k * TAUC / 5; o.line(img, (wx, -34), (wx + 20 * math.cos(a), -34 + 20 * math.sin(a)), 2.4, (100, 100, 108))


# ===================================================================== paper + screens with numbers
def contract(img, cam, cx, cy, w=230, page=9, hot=False, t=0.0, deg=0.0):
    """Vance's CONTRACT page. page=9 + hot=True highlights the one line ('page nine') and draws the red underline + page number."""
    h = w * 1.3; o = X(cam, cx, cy, 1.0, deg)
    o.poly(img, [(-w / 2 + 8, -h / 2 + 8), (w / 2 + 8, -h / 2 + 8), (w / 2 + 8, h / 2 + 8), (-w / 2 + 8, h / 2 + 8)], (150, 156, 162), 0)
    o.rect(img, -w / 2, -h / 2, w / 2, h / 2, PAPER, 3)
    o.rect(img, -w * .32, -h * .42, w * .1, -h * .39, (110, 110, 120), 0)
    for i in range(11):
        y = -h * .3 + i * h * .052; ln = w * (0.78 if i % 4 != 3 else 0.5)
        if hot and i == 7:
            o.rect(img, -w * .4, y - 6, -w * .4 + ln, y + 6, (110, 235, 255), 0); o.rect(img, -w * .4, y + 8, -w * .4 + ln, y + 11, RED, 0)
        o.rect(img, -w * .4, y - 2, -w * .4 + ln, y + 2, (96, 96, 108), 0)
    o.line(img, (-w * .36, h * .4), (-w * .02, h * .4), 2, (60, 60, 70))
    o.pl(img, [(-w * .3 + k * 9, h * .38 - 7 * math.sin(k * 1.7)) for k in range(8)], (190, 70, 40), 2.2)                  # signature scribble
    if page: add_text(str(page), cam.p(*o.w(w * .38, h * .43)), w * cam.z * .2, (210, 50, 50), 3)


_SEG = {0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg'}


def _digit(img, o, x, y, h, d, col, off):
    w = h * .55; t = h * .11
    seg = dict(a=[(x + t, y), (x + w - t, y), (x + w - 2 * t, y + t), (x + 2 * t, y + t)], g=[(x + t, y + h / 2), (x + 2 * t, y + h / 2 - t / 2), (x + w - 2 * t, y + h / 2 - t / 2), (x + w - t, y + h / 2), (x + w - 2 * t, y + h / 2 + t / 2), (x + 2 * t, y + h / 2 + t / 2)],
               d=[(x + t, y + h), (x + w - t, y + h), (x + w - 2 * t, y + h - t), (x + 2 * t, y + h - t)],
               f=[(x, y + t), (x + t, y + 1.5 * t), (x + t, y + h / 2 - t), (x, y + h / 2 - t / 2)], b=[(x + w, y + t), (x + w - t, y + 1.5 * t), (x + w - t, y + h / 2 - t), (x + w, y + h / 2 - t / 2)],
               e=[(x, y + h / 2 + t / 2), (x + t, y + h / 2 + t), (x + t, y + h - 1.5 * t), (x, y + h - t)], c=[(x + w, y + h / 2 + t / 2), (x + w - t, y + h / 2 + t), (x + w - t, y + h - 1.5 * t), (x + w, y + h - t)])
    for k, pts in seg.items(): o.poly(img, pts, col if k in _SEG[d] else off, 0)


def countdown_clock(img, cam, cx, cy, w=420, left=365 * 86400.0, t=0.0, hot=0.0):
    """Vance's COUNTDOWN CLOCK: red 7-segment DDD:HH:MM:SS from `left` seconds (animate: left = start - t). hot 0..1 = red glow."""
    n = int(max(0, left)); d, r = divmod(n, 86400); hh, r = divmod(r, 3600); mm, ss = divmod(r, 60)
    txt = '%03d%02d%02d%02d' % (min(d, 999), hh, mm, ss); h = w * .115; dw = h * .55 + h * .12; gap = h * .5
    tot = 9 * dw + 3 * gap; o = X(cam, cx, cy)
    if hot > 0:
        gx, gy_ = cam.p(cx, cy); rr = int(w * .5 * cam.z); img[:] = cv2.add(img, (glow_layer([(gx, gy_, rr)], (30, 30, 200), rr, max(20, rr // 2)).astype(np.float32) * hot).astype(np.uint8))
    o.rect(img, -w / 2, -w * .12, w / 2, w * .12, (36, 32, 38), 4); o.rect(img, -w / 2 + 10, -w * .12 + 10, w / 2 - 10, w * .12 - 10, (14, 12, 16), 2)
    for bx, by in ((-w / 2 + 5, -w * .12 + 5), (w / 2 - 5, -w * .12 + 5), (-w / 2 + 5, w * .12 - 5), (w / 2 - 5, w * .12 - 5)): o.circ(img, (bx, by), 2.6, (150, 150, 158), 1)
    x = -tot / 2; y0 = -h / 2
    for i, ch in enumerate(txt):
        if i in (3, 5, 7):
            for yy in (y0 + h * .3, y0 + h * .7): o.circ(img, (x + gap / 2, yy), h * .06, (60, 60, 240) if int(t * 2) % 2 == 0 else (30, 30, 130), 0)
            x += gap
        _digit(img, o, x, y0, h, int(ch), (70, 70, 255), (28, 22, 46)); x += dw

# ===================================================================== party
def cake(img, cam, x, gy, s=1.0, squash=0.0, t=0.0):
    """Lily's 16th BIRTHDAY CAKE (3 tiers, pink icing, strawberries, 2 candles). squash 0..1 = Vance sits in it: tiers flatten, icing splats."""
    o = X(cam, x, gy, s); k = clamp(squash); sy = 1 - 0.74 * k; sx = 1 + 0.38 * k
    shadow(img, cam, x, gy + 3, 130 * s * sx, 11 * s)
    o.poly(img, [(-150 * sx, 0), (150 * sx, 0), (150 * sx, -12), (-150 * sx, -12)], (180, 180, 190), 2.4)
    for i, (hw, h, col) in enumerate(((120, 70, (196, 150, 245)), (86, 62, (210, 170, 250)), (54, 52, (226, 196, 252)))):
        y1 = -12 - sum(a[1] for a in ((0, 70), (0, 62), (0, 52))[:i]) * sy; y0 = y1 - h * sy
        o.rect(img, -hw * sx, y0, hw * sx, y1, col, 2.8)
        for j in range(int(hw / 14)):                                                    # icing drips
            xx = -hw * sx + 14 + j * 28 * sx; o.poly(img, ell(xx, y0 + 4, 10 * sx, (10 + 14 * ((j * 7) % 3)) * sy, 0, 180), (252, 240, 252), 1.8)
        o.rect(img, -hw * sx, y1 - 8 * sy, hw * sx, y1, (250, 250, 252), 1.6)
    top = -12 - 184 * sy
    if k < 0.2:
        for cxx in (-16, 16):
            o.rect(img, cxx - 4, top - 44, cxx + 4, top, (90, 200, 250) if cxx < 0 else (250, 150, 90), 2)
            fl = 1 + 0.2 * math.sin(t * 17 + cxx); o.poly(img, [(cxx, top - 76 * fl), (cxx + 8, top - 52), (cxx, top - 44), (cxx - 8, top - 52)], (60, 190, 250), 1.6)
    for dx in (-30, 0, 30): o.circ(img, (dx, top - 6 * sy), 9, (70, 70, 220), 2)
    if k > 0.05:
        r = np.random.default_rng(5)
        for i in range(14):
            a = r.uniform(-2.9, -0.2); v = r.uniform(120, 330) * k; px = v * math.cos(a) * (0.4 + k) ; py = -30 + v * math.sin(a) * 0.9 + 60 * k
            o.circ(img, (px, py), r.uniform(7, 16), (252, 240, 252) if i % 2 else (196, 150, 245), 1.8)


def balloons(img, cam, x, y, n=7, s=1.0, t=0.0, seed=1):
    """Cluster of BALLOONS tied at (x, y) (the string end). They bob in t. 6 colours; n up to ~10."""
    r = np.random.default_rng(seed); o = X(cam, x, y, s)
    for i in range(n):
        a = -math.pi / 2 + (i - (n - 1) / 2) * 0.34 + math.sin(t * 1.5 + i) * 0.04; L = r.uniform(110, 190)
        bx, by = L * math.cos(a), L * math.sin(a) - 30; col = BALLOON_COLS[i % 6]
        o.pl(img, [(0, 0), (bx * .5 + 10 * math.sin(t * 2 + i), by * .5), (bx, by + 38)], (60, 60, 66), 1.6)
        o.poly(img, ell(bx, by, 32, 40), col, 2.6); o.poly(img, [(bx - 5, by + 40), (bx + 5, by + 40), (bx, by + 50)], col, 2)
        o.poly(img, ell(bx - 11, by - 14, 6, 11, 0, 360, 10), _mix(col, (255, 255, 255), .6), 0)


def table(img, cam, x, gy, w=520, s=1.0, style=0, t=0.0):
    """Long PARTY TABLE (centre x). style 0 red/white check, 1 blue stripe, 2 yellow: use different styles on the two sides."""
    o = X(cam, x, gy, s); c0, c1 = [((60, 60, 220), (240, 240, 244)), ((200, 130, 60), (244, 240, 236)), ((60, 200, 245), (250, 250, 252))][style % 3]
    shadow(img, cam, x, gy + 3, w / 2 * s, 9 * s)
    for dx in (-w / 2 + 40, w / 2 - 40): o.rect(img, dx - 6, -44, dx + 6, 0, WOOD_D, 2)
    o.rect(img, -w / 2 - 4, -96, w / 2 + 4, -40, c1, 0)
    for j in range(int(w / 34) + 1):
        if (j + style) % 2 == 0: o.rect(img, -w / 2 - 4 + j * 34, -96, min(w / 2 + 4, -w / 2 + 30 + j * 34), -40, c0, 0)
    o.poly(img, [(-w / 2 - 4, -96), (w / 2 + 4, -96), (w / 2 + 4, -40), (-w / 2 - 4, -40)], c1, 3, fill=False)
    o.rect(img, -w / 2 - 8, -104, w / 2 + 8, -94, c1, 2.6)
    for j in range(int(w / 90)):
        xx = -w / 2 + 50 + j * 90; col = BALLOON_COLS[(j + style * 2) % 6]
        o.poly(img, ell(xx, -106, 24, 6), (236, 236, 240), 1.8); o.rect(img, xx + 30, -130, xx + 46, -106, col, 1.8)
        if j % 2 == 0: o.poly(img, [(xx - 12, -110), (xx + 12, -110), (xx, -136)], (140, 180, 250), 1.8)

# ===================================================================== the stage (30 ft)
def stage(img, cam, x, tilt=0.0, gy=GY, s=1.0, side=-1):
    """Vance's 30-FOOT STAGE (deck 500 px high at s=1, 760 wide; use cam z ~0.3 to see it all). tilt 0..1: 0 standing, .5 deck
    tipped like a ramp, 1 collapsed on the road with the backdrop fallen. side=-1: the LEFT end drops (Lily stands at the left edge).
    Returns dict(edge=(x,y) world top of the dropping edge, deck=(left, right) world top corners)."""
    k = clamp(tilt); a1 = sm(0.0, 0.5, k); a2 = sm(0.5, 1.0, k); HD = 500.0
    ang = 41 * a1 * (1 - 0.82 * a2) * (-side)                       # + = CCW = left end goes down
    px, py = 380 * (-side), -HD * (1 - 0.9 * a2)                    # the end that stays up (stage-local, origin = ground centre)
    d = X(cam, x + px * s, gy + py * s, s, ang)
    def D(lx, ly): return d.w(lx - px, ly + HD)                     # stage-local point -> world
    o = X(cam, x, gy, s)
    for lx in (-340, -120, 120, 340):                               # lattice legs: ground -> deck underside
        bx, by = x + lx * s, gy; ex, ey = D(lx, -HD + 28)
        for off in (-14, 14):
            line(img, cam.p(bx + off * s, by), cam.p(ex + off * s, ey), 7 * s * cam.z, INK); line(img, cam.p(bx + off * s, by), cam.p(ex + off * s, ey), 3.8 * s * cam.z, (120, 118, 126))
        for j in range(6):
            u0, u1 = j / 6, (j + 1) / 6; sa = -14 if j % 2 else 14
            pa = (lerp(bx, ex, u0) + sa * s, lerp(by, ey, u0)); pb = (lerp(bx, ex, u1) - sa * s, lerp(by, ey, u1))
            line(img, cam.p(*pa), cam.p(*pb), 3.4 * s * cam.z, INK); line(img, cam.p(*pa), cam.p(*pb), 1.8 * s * cam.z, (150, 148, 156))
        o.rect(img, lx - 22, -8, lx + 22, 0, (70, 68, 76), 2)
    bd = X(cam, *D(0, -HD), s, ang); hk = 1 - 0.8 * a2             # red backdrop + lights (it sags down when the stage collapses)
    bd.rect(img, -340, -230 * hk, 340, 0, (36, 30, 120), 3)
    for j in range(-8, 9): bd.line(img, (j * 40, 0), (j * 40, -230 * hk), 2, (54, 46, 160))
    bd.rect(img, -350, -246 * hk, 350, -230 * hk, GOLD, 2.6)
    for lx in (-250, -80, 90, 260):
        bd.ink(img, (lx, -246 * hk), (lx + 20 + 40 * a2 * (-side), -296 * hk), 8, (60, 58, 66), 1.4); bd.circ(img, (lx + 22 + 40 * a2 * (-side), -300 * hk), 17, (200, 240, 255), 2)
    d.rect(img, -380 - px, 0, 380 - px, 26, (100, 96, 106), 3.4); d.rect(img, -380 - px, -6, 380 - px, 4, (176, 190, 214), 2.6)      # deck
    for rx in ((-150, 0, 150, 300) if side < 0 else (-300, -150, 0, 150)): d.ink(img, (rx - px, -4), (rx - px, -54), 6, GOLD, 1.2)
    d.line(img, (-380 - px, -54), (380 - px, -54), 4, GOLD)
    return dict(edge=D(380 * side, -HD), deck=(D(-380, -HD), D(380, -HD)))

# ===================================================================== hardware
def bolt(img, cam, cx, cy, s=1.0, deg=0.0, pull=0.0):
    """The single BOLT (big close-up: hex head, threaded shaft, nut). pull 0..1 slides it out of the nut along its axis."""
    o = X(cam, cx, cy, s, deg); sl = pull * 120
    o.rect(img, 30 + sl, -18, 250 + sl, 18, (140, 138, 146), 3)
    for i in range(0, 12): o.poly(img, [(46 + i * 17 + sl, -18), (58 + i * 17 + sl, -18), (46 + i * 17 + sl, 18), (34 + i * 17 + sl, 18)], (98, 96, 106), 1.2)
    o.poly(img, [(-10 + sl, -42), (34 + sl, -50), (34 + sl, 50), (-10 + sl, 42)], (170, 168, 176), 3)                      # head
    o.poly(img, [(-30 + sl, -34), (-10 + sl, -42), (-10 + sl, 42), (-30 + sl, 34)], (112, 110, 120), 3); o.line(img, (14 + sl, -40), (14 + sl, 40), 2, (214, 212, 220))
    o.rect(img, 180, -34, 214, 34, (128, 126, 136), 3); o.rect(img, 214, -30, 226, 30, (176, 174, 182), 2.4)               # nut
    o.rect(img, 170, -38, 182, 38, (96, 94, 104), 2.4)                                                                        # washer


def bolt_cutters(img, cam, cx, cy, s=1.0, deg=0.0, snap=0.0):
    """Dad's BOLT CUTTERS (long red handles, jaws). snap 0 open .. 1 closed."""
    o = X(cam, cx, cy, s, deg); a = 24 * (1 - snap)
    for sg in (-1, 1):
        o.ink(img, (0, 0), (-230, sg * (40 + a * 3.0) * .5), 11, (50, 50, 215), 1.6)
        o.poly(img, [(0, 0), (60, sg * (8 + a * .5)), (70, sg * (3 + a * .4)), (8, sg * -4)], (150, 148, 156), 2.2)
    o.circ(img, (4, 0), 9, (190, 188, 196), 2)


def wall(img, cam, x, gy, w=520, h=270, s=1.0):
    """BRICK WALL across the road (front face, stone cap, caution bars, base shadow)."""
    o = X(cam, x, gy, s); shadow(img, cam, x, gy + 4, w / 2 * s + 20, 11 * s)
    o.rect(img, -w / 2, -h, w / 2, 0, (70, 90, 190), 3.4)
    for r in range(int(h / 30)):
        y = -h + r * 30; o.line(img, (-w / 2, y), (w / 2, y), 2.2, (50, 60, 120))
        for c in range(int(w / 70) + 2):
            xx = -w / 2 + c * 70 + (35 if r % 2 else 0)
            if -w / 2 < xx < w / 2: o.line(img, (xx, y), (xx, y + 30), 2.2, (50, 60, 120))
    o.poly(img, [(-w / 2 - 12, -h), (w / 2 + 12, -h), (w / 2, -h - 22), (-w / 2, -h - 22)], (110, 108, 118), 3)
    o.rect(img, -w / 2 - 12, -h - 2, w / 2 + 12, -h + 14, (150, 150, 158), 2.6)
    for i in range(int(w / 56)):
        o.poly(img, [(-w / 2 + i * 56, -h * .45), (-w / 2 + 28 + i * 56, -h * .45), (-w / 2 + 14 + i * 56, -h * .45 + 26), (-w / 2 - 14 + i * 56, -h * .45 + 26)], (50, 210, 250) if i % 2 else (40, 40, 50), 0)

def gate(img, cam, x, gy, w=380, h=300, s=1.0, cut=0.0, t=0.0):
    """Locked steel GATE with chain + padlock. cut 0..1: Dad cuts the chain (links drop, padlock falls, leaves swing open a bit)."""
    o = X(cam, x, gy, s); op = 18 * sm(0.5, 1.0, cut); STEEL_K = (60, 58, 70)
    o.rect(img, -w / 2 - 26, -h - 20, -w / 2, 0, (130, 128, 136), 3); o.rect(img, w / 2, -h - 20, w / 2 + 26, 0, (130, 128, 136), 3)
    for sg in (-1, 1):
        o.ink(img, (sg * 8, -50), (sg * (w / 2 - 6), -50), 8, STEEL_K, 1.4); o.ink(img, (sg * 8, -h + 40), (sg * (w / 2 - 6), -h + 40), 8, STEEL_K, 1.4)
        for i in range(8):
            xx = sg * (6 + i * (w / 2 - 12) / 7) * (1 - op / 90)
            o.ink(img, (xx, -10), (xx, -h + 24), 7, STEEL_K, 1.4); o.poly(img, [(xx - 6, -h + 24), (xx + 6, -h + 24), (xx, -h + 2)], (130, 128, 136), 1.6)
    for j in range(9):                                                                         # chain across the middle
        px = -48 + j * 12
        py = -h * .5 + 10 * math.sin(j / 8 * math.pi) if cut < .3 else -h * .5 + (j - 4) ** 2 * (cut * 5) + 22 * cut
        o.circ(img, (px, py), 8, (150, 148, 156), 2.2); o.circ(img, (px, py), 3.2, STEEL_K, 0)
    py0 = -h * .5 + (40 * cut if cut > .3 else 14)
    o.rect(img, -10, py0, 12, py0 + 24, (60, 190, 245), 2.4)                                   # padlock

# ===================================================================== TV crew + science
def camera_tripod(img, cam, x, gy, s=1.0, flip=False, t=0.0, rec=True):
    """TV CAMERA on a tripod (lens faces right; flip=True left). Red REC light blinks."""
    o = X(cam, x, gy, s, flip=flip); shadow(img, cam, x, gy + 3, 60 * s, 7 * s)
    for dx in (-52, 0, 52): o.ink(img, (0, -118), (dx, 0), 7, (70, 66, 76), 1.4)
    o.ink(img, (-30, -64), (30, -64), 4, (70, 66, 76), 1)
    o.rect(img, -12, -136, 12, -116, (90, 86, 96), 2.4)
    o.rect(img, -46, -214, 34, -136, (58, 54, 62), 3); o.poly(img, [(34, -204), (74, -214), (74, -150), (34, -146)], (36, 34, 40), 3)
    o.poly(img, [(74, -222), (96, -228), (96, -140), (74, -146)], (28, 26, 32), 3); o.circ(img, (86, -184), 16, (90, 70, 40), 2); o.circ(img, (88, -186), 5, (230, 220, 200), 0)
    o.rect(img, -34, -232, 20, -214, (110, 106, 116), 2.4); o.circ(img, (-30, -196), 5, (50, 50, 225) if (rec and int(t * 1.6) % 2 == 0) else (40, 40, 80), 1.6)
    o.line(img, (-46, -190), (-66, -170), 5, (50, 50, 60))


def earth_moon(img, cam, cx, cy, w=1000, miles=0.0, around=False, t=0.0):
    """EARTH + MOON diagram with the walker marker. around=False: Earth (left) -> Moon (right), marker at miles/239000 of the way
    (200000 = nearly there). around=True: Earth big, marker circles it (miles/26000 = laps: 26000 = once around)."""
    o = X(cam, 0, 0)
    def earth(c, r):
        o.circ(img, c, r, (190, 120, 40), 3)
        for dx, dy, rx, ry in ((-.3, -.2, .38, .24), (.35, .15, .26, .38), (-.1, .45, .3, .14)):
            o.poly(img, ell(c[0] + dx * r, c[1] + dy * r, rx * r, ry * r, 0, 360, 14), (90, 170, 90), 0)
        o.poly(img, ell(c[0] - r * .35, c[1] - r * .4, r * .22, r * .12, 0, 360, 10), (240, 220, 190), 0)
    if around:
        r = w * .2; earth((cx, cy), r); R = r * 1.5
        cv2.ellipse(img, P(cam.p(cx, cy)), (int(R * cam.z * 16), int(R * cam.z * 16)), 0, 0, 360, (210, 210, 215), max(1, int(3 * cam.z)), cv2.LINE_AA, 4)
        a = -math.pi / 2 + (miles / 26000.0) * TAUC; o.circ(img, (cx + R * math.cos(a), cy + R * math.sin(a)), 13, (30, 215, 250), 3)
        add_text('EARTH', cam.p(cx, cy + r + 42), 24 * cam.z, (255, 255, 255), 3); return
    ex, mx = cx - w / 2 + w * .1, cx + w / 2 - w * .05
    earth((ex, cy), w * .1); o.circ(img, (mx, cy), w * .03, (190, 188, 192), 3)
    for dx, dy, rr in ((-.4, -.3, .3), (.3, .2, .22), (-.1, .45, .18)): o.circ(img, (mx + dx * w * .03, cy + dy * w * .03), rr * w * .03, (150, 148, 152), 0)
    x0, x1 = ex + w * .12, mx - w * .05; n = 26
    for i in range(n):
        if i % 2 == 0: line(img, cam.p(lerp(x0, x1, i / n), cy), cam.p(lerp(x0, x1, (i + 1) / n), cy), 4 * cam.z, (220, 220, 226))
    u = clamp(miles / 239000.0); px = lerp(x0, x1, u); o.circ(img, (px, cy), 15, (30, 215, 250), 3)
    o.poly(img, [(px - 8, cy - 18), (px + 8, cy - 18), (px, cy - 4)], (30, 215, 250), 1.6) if False else None
    add_text('EARTH', cam.p(ex, cy + w * .1 + 38), 24 * cam.z, (255, 255, 255), 3); add_text('MOON', cam.p(mx, cy + w * .03 + 38), 24 * cam.z, (255, 255, 255), 3)


# ===================================================================== Lily's window, frog, feet
def curtain_window(img, cam, x, y, w=210, h=280, shadow_a=1.0, peek=0.0, t=0.0):
    """Lily's WINDOW at night: warm light, sheer curtain, pink side curtains, and LILY'S SHADOW (pigtails) behind it. (x, y) = centre.
    shadow_a 0..1 = shadow strength; peek 0..1 pulls the curtain edge aside (the curtain moves; she tries not to laugh)."""
    o = X(cam, x, y); x0, y0, x1, y1 = -w / 2, -h / 2, w / 2, h / 2
    o.rect(img, x0 - 12, y0 - 12, x1 + 12, y1 + 12, (230, 232, 236), 3.4); o.rect(img, x0, y0, x1, y1, (80, 200, 250), 2.4)
    ov = img.copy(); poly(ov, [o.p(0, y1 + 2), o.p(-w * .9, y1 + 150), o.p(w * .9, y1 + 150)], (150, 235, 255)); img[:] = cv2.addWeighted(ov, .22, img, .78, 0)
    sh = shadow_a * 0.7; ov = img.copy(); bx = (-8 + 14 * peek) if peek else 6
    for pts, f in ((ell(bx, 16, 21, 25, 0, 360, 16), 1), (ell(bx, 92, 42, 58, 180, 360, 14) + [(bx + 42, h / 2 - 16), (bx - 42, h / 2 - 16)], 1),
                   (ell(bx - 26, 6, 7, 9, 0, 360, 8), 1), (ell(bx + 26, 6, 7, 9, 0, 360, 8), 1), (ell(bx - 28, 26, 6, 8, 0, 360, 8), 1), (ell(bx + 28, 26, 6, 8, 0, 360, 8), 1)):
        poly(ov, [o.p(*a) for a in pts], (60, 40, 40))
    img[:] = cv2.addWeighted(ov, sh, img, 1 - sh, 0)
    ov = img.copy(); poly(ov, [o.p(x0, y0), o.p(x1, y0), o.p(x1, y1), o.p(x0, y1)], (250, 250, 255)); img[:] = cv2.addWeighted(ov, .30, img, .70, 0)   # sheer
    gap = 30 * peek
    for sg in (-1, 1):
        edge = sg * (w * .22 + gap) * (1 if sg < 0 else 1)
        pts = [(sg * w / 2, y0 - 4), (edge, y0 - 4), (edge + sg * 10 + 6 * math.sin(t * 2 + sg), y1 + 4), (sg * w / 2, y1 + 4)]
        o.poly(img, pts, (170, 130, 235) if sg < 0 else (190, 150, 245), 2.6)
        for j in range(1, 4): o.line(img, (lerp(sg * w / 2, edge, j / 4), y0), (lerp(sg * w / 2, edge, j / 4) + 4, y1), 1.6, (140, 100, 200))
    o.rect(img, x0 - 30, y0 - 22, x1 + 30, y0 - 10, (60, 90, 140), 2.4); o.rect(img, x0 - 20, y1 + 12, x1 + 20, y1 + 24, (200, 204, 210), 2.6)
    o.line(img, (0, y0), (0, y1), 4, (230, 232, 236))


def frog(img, cam, x, gy, s=1.0, hop=0.0, t=0.0):
    """Lily's FROG (green, big eyes). hop 0..1 = one jump (lifts and stretches)."""
    lift = 70 * math.sin(math.pi * clamp(hop)) * s; o = X(cam, x, gy - lift, s); st = 0.18 * math.sin(math.pi * clamp(hop))
    shadow(img, cam, x, gy + 3, 30 * s * (1 - .4 * math.sin(math.pi * clamp(hop))), 5 * s)
    o.poly(img, [(-14, -14), (-44, -4 + 20 * st), (-4, 0)], (60, 150, 70), 2.4); o.poly(img, [(14, -14), (44, -4 + 20 * st), (4, 0)], (60, 150, 70), 2.4)
    o.poly(img, ell(0, -22, 34, 26 * (1 + st)), (80, 190, 96), 2.8); o.poly(img, ell(0, -12, 22, 12, 0, 180), (150, 232, 170), 0)
    for dx in (-18, 18): o.circ(img, (dx, -42), 11, (80, 190, 96), 2.6); o.circ(img, (dx, -42), 6, (245, 245, 245), 1.4); o.circ(img, (dx + 1, -42), 3, INK, 0)
    o.pl(img, [(-12, -26), (0, -20), (12, -26)], INK, 2.2)
    for dx, dy in ((-16, -30), (6, -34), (18, -24)): o.circ(img, (dx, dy), 3, (50, 130, 62), 0)


def heels(img, cam, cx, cy, s=1.0, state='wet', t=0.0):
    """Close-up of two socked HEELS (hour ten), side view. state 'wet': socks stained red, blisters burst, drips;
    'bandaged': gauze + tape over them."""
    o = X(cam, cx, cy, s)
    for dx, dy, back in ((70, -12, 0), (-70, 10, 1)):
        c = _mix((238, 238, 240), (150, 150, 160), 0.25 * back)
        sock = [(-30, -150), (30, -150), (30, 10), (60, 24), (160, 36), (180, 56), (176, 76), (-40, 76), (-54, 50), (-44, 10), (-32, -30)]
        o.poly(img, [(a + dx, b + dy) for a, b in sock], c, 3)
        for yy in range(-130, 0, 26): o.line(img, (dx - 30, yy + dy), (dx + 30, yy + dy), 2, (206, 206, 214))
        o.rect(img, dx - 56, dy + 74, dx + 190, dy + 90, (60, 58, 66), 3)                                            # sole
        if state == 'wet':
            o.poly(img, ell(dx - 38 + 2, dy + 38, 28, 36, 0, 360, 16), (80, 70, 210), 0); o.poly(img, ell(dx - 36, dy + 38, 16, 22, 0, 360, 12), (50, 40, 180), 0)
            for bx, by, r in ((-40, 22, 9), (-26, 48, 10), (-46, 56, 6)): o.circ(img, (dx + bx, dy + by), r, (190, 190, 245), 2); o.circ(img, (dx + bx - 2, dy + by - 2), r * .3, (250, 250, 255), 0)
            for kk in range(2): o.circ(img, (dx - 20 + kk * 22, dy + 100 + 8 * math.sin(t * 4 + kk)), 4, (70, 60, 200), 0)
        else:
            o.poly(img, [(dx - 52, dy + 14), (dx + 4, dy + 4), (dx + 8, dy + 26), (dx - 50, dy + 38)], (206, 228, 245), 2.4)
            o.poly(img, [(dx - 52, dy + 48), (dx + 6, dy + 36), (dx + 8, dy + 58), (dx - 46, dy + 70)], (206, 228, 245), 2.4)
            o.rect(img, dx - 44, dy + 28, dx - 4, dy + 60, (250, 250, 252), 2.2); o.circ(img, (dx - 24, dy + 44), 5, (70, 70, 215), 0)

def taped_shoes(img, cam, cx, cy, s=1.0, deg=0.0, t=0.0):
    """Pair of TAPED SHOES (grey duct tape round the toes + a flapping sole). (cx, cy) = centre of the pair on the ground."""
    for dx, dd, big in ((-130, 3, 1.0), (110, -3, 0.94)):
        o = X(cam, cx + dx * s, cy, s * big, deg + dd); shadow(img, cam, cx + dx * s + 20 * s, cy + 4 * s, 110 * s, 10 * s)
        o.poly(img, [(-100, -10), (-100, -78), (-46, -92), (-6, -118), (50, -78), (116, -52), (150, -22), (150, 0), (-100, 0)], (214, 214, 220), 3.2)   # upper
        o.poly(img, [(-100, -40), (-46, -48), (-46, -92), (-100, -78)], (70, 66, 76), 2.4)                                                              # heel counter
        o.poly(img, [(-102, 0), (150, 0), (150, 16), (-102, 16)], (66, 62, 70), 2.6)                                                                    # sole
        fl = 22 + 10 * math.sin(t * 6)
        o.poly(img, [(70, 0), (152, 0), (160, 16 + fl), (76, 16)], (66, 62, 70), 2)                                                                     # flapping sole
        for bx in (-16, 30, 76):                                                                                                                         # tape bands
            o.poly(img, [(bx, -112 + (bx + 16) * .6), (bx + 26, -104 + (bx + 16) * .6), (bx + 40, 4), (bx + 12, 4)], (150, 156, 160), 2.4); o.line(img, (bx + 6, -60), (bx + 22, -4), 1.2, (196, 202, 206))
        for i in range(3): o.line(img, (-2 + i * 14, -112 + i * 5), (4 + i * 14, -96 + i * 5), 2.2, (245, 245, 248))                                      # laces
        o.ink(img, (-20, -118), (-70, -130), 5, (225, 225, 230), 1.2)

# ===================================================================== registry + contact sheet
PROPS = dict(oak=oak, ring_decal=ring_decal, rope=rope, mailbox=mailbox, sandwich_tray=sandwich_tray, soup_bowl=soup_bowl, tv_frame=tv_frame,
             black_truck=black_truck, contract=contract, countdown_clock=countdown_clock, cake=cake, balloons=balloons, table=table,
             stage=stage, bolt=bolt, bolt_cutters=bolt_cutters, wall=wall, gate=gate, camera_tripod=camera_tripod, earth_moon=earth_moon,
             curtain_window=curtain_window, frog=frog, heels=heels, taped_shoes=taped_shoes, anklet=anklet)


def _cell(fn, label, z=1.0, cx=640, cy=470, w=213, h=180):
    begin_frame()
    img = grad_img(H, W, (240, 234, 228), (212, 206, 198)); cam = Cam(z, cx, cy)
    p0 = cam.p(0, GY); cv2.line(img, (0, int(p0[1])), (W, int(p0[1])), (186, 180, 170), 2, cv2.LINE_AA)
    fn(img, cam)
    out = finish(img, new_fx(), 0.0)
    crop = cv2.resize(out[360 - 143:360 + 143, 640 - 170:640 + 170], (w, h), interpolation=cv2.INTER_AREA)
    cv2.putText(crop, label, (6, h - 6), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (40, 40, 48), 1, cv2.LINE_AA)
    return crop


def contact_sheet(path=None):
    t = 0.6
    cells = [
        ('oak + ring', 0.38, 640, 371, lambda i, c: oak(i, c, 640, GY)),
        ('ring decal (green->dead)', 0.42, 640, 590, lambda i, c: (ring_decal(i, c, 640, GY, dead=0.3))),
        ('rope', 0.55, 680, 520, lambda i, c: (rope(i, c, (360, GY - 100), (920, GY - 130), t=t), oak(i, c, 1000, GY, 0.55, ring=False))),
        ('mailbox', 1.0, 640, 520, lambda i, c: mailbox(i, c, 640, GY)),
        ('mailbox hit .25s', 0.8, 760, 500, lambda i, c: mailbox(i, c, 640, GY, hit=0.25)),
        ('sandwich tray', 1.2, 640, 560, lambda i, c: sandwich_tray(i, c, 640, 590, t=t)),
        ('soup bowl', 1.5, 640, 520, lambda i, c: soup_bowl(i, c, 640, 560, t=t)),
        ('tv_frame', 0.5, 640, 360, lambda i, c: tv_frame(i, c, 640, 360, 560, 'tv', t, title="THE MAN WHO CAN'T STOP")),
        ('phone frame', 0.4, 640, 360, lambda i, c: tv_frame(i, c, 640, 360, 560, 'phone', t)),
        ('black truck', 0.6, 640, 540, lambda i, c: black_truck(i, c, 640, GY, t=t)),
        ('contract p9', 0.6, 640, 360, lambda i, c: contract(i, c, 640, 360, 300, hot=True)),
        ('countdown clock', 0.6, 640, 360, lambda i, c: countdown_clock(i, c, 640, 360, 520, left=365 * 86400 - 5, t=t, hot=1)),
        ('cake', 0.85, 640, 500, lambda i, c: cake(i, c, 640, GY, t=t)),
        ('cake squashed', 0.85, 640, 560, lambda i, c: cake(i, c, 640, GY, squash=1.0)),
        ('balloons', 0.75, 640, 450, lambda i, c: balloons(i, c, 640, GY - 40, 8, t=t)),
        ('table style 0', 0.6, 640, 530, lambda i, c: table(i, c, 640, GY, 520, style=0)),
        ('table style 1', 0.6, 640, 530, lambda i, c: table(i, c, 640, GY, 520, style=1)),
        ('stage standing', 0.26, 640, 330, lambda i, c: stage(i, c, 640)),
        ('stage tipped .5', 0.26, 640, 330, lambda i, c: stage(i, c, 640, tilt=0.5)),
        ('stage collapsed', 0.26, 640, 400, lambda i, c: stage(i, c, 640, tilt=1.0)),
        ('bolt', 0.8, 640, 360, lambda i, c: bolt(i, c, 560, 360, 1.0, 0, 0.0)),
        ('bolt pulled', 0.8, 640, 360, lambda i, c: bolt(i, c, 540, 360, 1.0, 12, 1.0)),
        ('wall', 0.5, 640, 520, lambda i, c: wall(i, c, 640, GY)),
        ('gate chained', 0.6, 640, 480, lambda i, c: gate(i, c, 640, GY)),
        ('gate cut + cutters', 0.6, 640, 480, lambda i, c: (gate(i, c, 640, GY, cut=1.0), bolt_cutters(i, c, 790, GY - 150, 0.9, 20, 1.0))),
        ('camera tripod', 0.95, 640, 500, lambda i, c: camera_tripod(i, c, 640, GY, t=t)),
        ('earth -> moon', 0.33, 640, 360, lambda i, c: earth_moon(i, c, 640, 360, 1000, 200000)),
        ('earth around', 0.55, 640, 360, lambda i, c: earth_moon(i, c, 640, 360, 800, 17000, True)),
        ('window + Lily shadow', 0.8, 640, 360, lambda i, c: curtain_window(i, c, 640, 360)),
        ('window curtain moves', 0.8, 640, 360, lambda i, c: curtain_window(i, c, 640, 360, peek=1.0, t=t)),
        ('frog (hop .5)', 1.6, 640, 560, lambda i, c: frog(i, c, 640, GY, hop=0.5)),
        ('heels: blisters', 0.55, 700, 450, lambda i, c: heels(i, c, 640, 420)),
        ('heels: bandaged', 0.55, 700, 450, lambda i, c: heels(i, c, 640, 420, state='bandaged')),
        ('taped shoes', 0.5, 640, 550, lambda i, c: taped_shoes(i, c, 640, GY, t=t)),
        ('anklet', 2.2, 640, 470, lambda i, c: anklet(i, c, (640, 470), 60, t)),
    ]
    tiles = [_cell(lambda i, c, f=f: f(i, c), lb, z, cx, cy) for lb, z, cx, cy, f in cells]
    while len(tiles) % 6: tiles.append(np.full_like(tiles[0], 200))
    sheet = np.vstack([np.hstack(tiles[r * 6:(r + 1) * 6]) for r in range(len(tiles) // 6)])
    path = path or os.path.join(HERE, 'references', 'props-test.png')
    cv2.imwrite(path, sheet)
    return path


if __name__ == '__main__':
    print(contact_sheet())
