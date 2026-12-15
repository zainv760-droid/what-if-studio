"""demo2: Day 3652 / Lily / iron anklet. 22 shots cut on the voice."""
import sys, os, json, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(os.path.dirname(HERE)))
sys.path.insert(0, HERE)
from engine.shots import *
from props import anklet, fig

TOTAL = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'meta.json')))['duration']
LS, L6 = 0.92, 0.62
LILY = dict(outfit='dress', hair='pigtails')
DOC = dict(outfit='coat', hair='short')
OLD = dict(outfit='shawl', hair='bun')


def bg(c, env, cam, dark=1.0, off=0.0):
    return background(cam, env, off * .2, off * .5, off, dark=dark, flick=c.flick)


def walk(t, rate=1.7, amp=0.42, lean=0.1):
    p = pose_run(t * math.tau * rate / 2, amp, lean, 0.04)
    p['aa'] = [a * .6 for a in p['aa']]; p['ab'] = [a + .35 for a in p['aa']]; p['sweat'] = 0
    return p


def pose(**kw):
    p = pose_stand(0); p.update(kw); return p


def man(c, img, cam, x, s, p, face, gy=GY, sh=True, **kw):
    if sh: shadow(img, cam, x, gy + 2, 52 * s, 8 * s)
    return fig(img, cam, x, gy, s, p, face, t=c.t, **kw)


def rings(img, cam, c, x, y, rate=1.6, col=(230, 235, 245), r0=34):
    for k in range(3):
        ph = (c.lt * rate + k / 3) % 1
        ov = img.copy()
        cv2.ellipse(ov, P(cam.p(x, y)), (int((r0 + 90 * ph) * cam.z * 16),) * 2, 0, -38, 38, col, max(2, int(4 * cam.z)), cv2.LINE_AA, 4)
        img[:] = cv2.addWeighted(ov, 1 - ph, img, ph, 0)


def puff(img, cam, x, y, ts):
    """Softer dust ring so it never hides the figure."""
    ov = img.copy(); dust_ring(ov, cam, x, y + 4, ts)
    img[:] = cv2.addWeighted(ov, .42, img, .58, 0)


def one_label():
    """The two ankles overlap: keep a single 500LB stamp."""
    lab = [t for t in TEXTS if t['text'] == '500LB']
    for t in lab[:-1]:
        if abs(t['pos'][0] - lab[-1]['pos'][0]) < t['size'] * 3.5: TEXTS.remove(t)


def day_chip():
    add_text("DAY 3,652", (640, 96), 76, (255, 255, 255), 6)


FALL = pose(lean=.25, la=[.5, -.45], lb=[-.1, -.9], aa=[1.5, 1.3], ab=[1.9, 1.6])
DOWN = pose(lean=.15, tilt=-.45, la=[.12, -.2], lb=[-.05, -.3], aa=[2.6, .8], ab=[2.4, 1.4])


def lying(c, img, cam, x, face='scared', p=DOWN):
    """Lily (16) face-down, head toward +x (toward the hero), one hand reaching."""
    shadow(img, cam, x + 74, GY + 4, 110, 11)
    return fig(img, cam, x, GY - 22, LS, p, face, deg=-76, t=c.t, **LILY)


# ---------------- Day 3652
def s01(c):
    img = landscape(c.lt + .3, .66, 2.3, .55)
    cam = c.cam(z=(1.55, 1.75), cx=(620, 610), cy=(520, 522))
    man(c, img, cam, 600, 1.0, walk(c.t), 'strain')
    chip(c, "DAY 3,652", (640, 96), 76, (255, 255, 255), 6, anim='pop', t0=0.2); c.fx['fade'] = sm(0, .25, c.lt)
    return img


def s02(c):
    k = (c.lt * 1.7) % 1
    cam = c.cam(z=(3.4, 3.9), cx=(600, 606), cy=(560, 562), shake=7 if k < .18 else 0)
    img = bg(c, 'night_bridge', cam, off=c.lt * 120)
    man(c, img, cam, 600, 1.0, walk(c.t), 'strain', label=True)
    one_label()
    puff(img, cam, 614, GY, k / 1.7)
    chip(c, "DAY 3,652", (640, 96), 76, (255, 255, 255), 6, anim='slide')
    return img


def s03(c):
    cam = c.cam(z=(2.2, 2.55), cx=(600, 630), cy=(512, 520))
    img = bg(c, 'night_field', cam)
    a = sm(.05, 1.0, c.u)
    shadow(img, cam, 570 + 60 * a, GY + 2, 50 + 40 * a, 8)
    fig(img, cam, 570, GY, LS, FALL, 'scared', deg=-58 * a * a, t=c.t, **LILY)
    c.fx['speed'] = .5 * a; c.fx['red'] = .2 * a
    return img


def s04(c):
    hit = .14
    cam = c.cam(z=(2.9, 3.1), cx=(668, 674), cy=(562, 564), shake=11 if hit < c.lt < .5 else 0)
    img = bg(c, 'night_ditch', cam)
    a = sm(0, hit, c.lt)
    if a < 1:
        fig(img, cam, 590, GY - 22, LS, FALL, 'scared', deg=lerp(-55, -76, a), t=c.t, **LILY)
    else:
        lying(c, img, cam, 590)
        puff(img, cam, 680, GY, c.lt - hit)
        c.fx['flash'] = .55 * max(0, 1 - (c.lt - hit) / .12)
    c.fx['red'] = .25
    return img


def s05(c):
    cam = c.cam(z=(1.45, 1.6), cx=(610, 660), cy=(505, 510))
    img = bg(c, 'night_road', cam)
    x = 800 + 45 * c.lt
    n = int(clamp((c.lt - .25) / .15, 0, 10))
    for i in range(10):
        if i < n:
            px = 470 + i * 32
            cv2.ellipse(img, P(cam.p(px, GY + 6 + (i % 2) * 9)), (int(11 * cam.z * 16), int(4.5 * cam.z * 16)), 0, 0, 360, (90, 215, 250), -1, cv2.LINE_AA, 4)
    lying(c, img, cam, 310)
    man(c, img, cam, x, 1.0, walk(c.t), 'worry')
    if n: add_text(f"{n} STEPS" if n > 1 else "1 STEP", (640, 96), 66, (255, 224, 90), 6)
    return img


def s06(c):
    cam = c.cam(z=(2.7, 3.4), cx=(560, 572), cy=(560, 552), shake=5)
    img = bg(c, 'night_hill', cam)
    p = dict(DOWN, tilt=-.68)
    info = lying(c, img, cam, 480, 'scared', p)
    hx, hy = info['hc']
    rings(img, cam, c, hx + 8, hy, 2.0)
    c.fx['red'] = .3
    return img


def s07(c):
    cam = c.cam(z=(3.2, 3.6), cx=(600, 608), cy=(470, 468), shake=3)
    img = bg(c, 'night_town', cam, off=c.lt * 60)
    p = walk(c.t); p['sweat'] = 1
    man(c, img, cam, 600, 1.0, p, 'scared' if c.lt > .35 else 'worry', sh=False)
    m = img.copy()
    for k in range(3):
        ph = (c.lt * 1.8 + k / 3) % 1
        cv2.ellipse(m, (int(170 + 250 * ph), 300), (int(60 + 80 * ph),) * 2, 0, -40, 40, (235, 235, 245), 7, cv2.LINE_AA)
    img = cv2.addWeighted(m, .65, img, .35, 0)
    c.fx['red'] = .2
    return img


def s08(c):
    k = (c.lt * 2.0) % 1
    cam = c.cam(z=(3.8, 4.2), cx=(600, 612), cy=(566, 568), shake=8 if k < .16 else 0)
    img = bg(c, 'rail', cam, dark=.42, off=c.lt * 200)
    man(c, img, cam, 600, 1.0, walk(c.t, 2.0), 'strain', label=True)
    one_label()
    puff(img, cam, 616, GY, k / 2.0)
    return img


def s09(c):
    cam = c.cam(z=(2.1, 1.35), cx=(640, 610), cy=(515, 500), ease=eo)
    img = bg(c, 'forest', cam, dark=.4)
    img = cv2.convertScaleAbs(img * np.array((1.3, .9, .7), np.float32))
    reach = dict(DOWN, aa=[2.6 + .15 * math.sin(c.t * 5), .8])
    lying(c, img, cam, 430 - 10 * c.lt, 'scared', reach)
    man(c, img, cam, 660 + 100 * c.lt, 1.0, walk(c.t), 'worry')
    dust(img, c.t, .6, (120, 170, 190))
    c.fx['fade'] = 1 - .6 * sm(c.dur - .35, c.dur, c.lt)
    return img


# ---------------- ten years earlier
def step(img, cam, x0, x1, top):
    q = [(x0, top), (x1, top), (x1, GY + 4), (x0, GY + 4)]
    pts = [cam.p(*v) for v in q]
    poly(img, pts, (84, 124, 170)); polyl(img, pts, INK, 3 * cam.z)
    line(img, cam.p(x0, top + 7), cam.p(x1, top + 7), 2.5 * cam.z, (52, 80, 116))


def eating(c, img, cam, x, face='happy'):
    """Lily (6) sitting on a porch step with a cereal bowl."""
    u = .5 - .5 * math.cos(c.t * math.tau * 1.15)      # 0 = spoon in bowl, 1 = spoon at mouth
    p = pose(lean=.05, la=[1.5, 1.45], lb=[.05, -.05], aa=[.45, .35], ab=[1.55, lerp(1.6, 2.75, u)])
    step(img, cam, x - 46, x + 14, GY - 26)
    h = man(c, img, cam, x, L6, p, face, **LILY)
    bx, by = h['hands'][0][0] + 8, h['hands'][0][1] + 1
    bowl = [(bx - 15, by - 5), (bx + 15, by - 5), (bx + 9, by + 9), (bx - 9, by + 9)]
    for dx, dy in ((-8, -7), (0, -9), (8, -7), (-3, -6), (5, -5)):
        circ(img, cam.p(bx + dx, by + dy), 3.2 * cam.z, (60, 180, 245))
    pts = [cam.p(*v) for v in bowl]
    poly(img, pts, (235, 160, 80)); polyl(img, pts, INK, 2.2 * cam.z)
    sx, sy = h['hands'][1]
    tip = (sx + lerp(6, -3, u), sy + lerp(6, -7, u))
    line(img, cam.p(sx, sy), cam.p(*tip), 4 * cam.z, INK); line(img, cam.p(sx, sy), cam.p(*tip), 2 * cam.z, (210, 210, 215))
    circ(img, cam.p(*tip), 3.6 * cam.z, (60, 180, 245))


def s10(c):
    cam = c.cam(z=(1.35, 1.7), cx=(640, 655), cy=(480, 505))
    img = bg(c, 'porch', cam)
    eating(c, img, cam, 660)
    chip(c, "10 YEARS EARLIER", (640, 92), 62, (255, 255, 255), 6, anim='type', t0=0.1, t1=1.3)
    c.fx['flash'] = .8 * max(0, 1 - c.lt / .3)
    return img


def s11(c):
    cam = c.cam(z=(4.0, 4.4), cx=(668, 670), cy=(553, 551))
    img = bg(c, 'yard', cam)
    eating(c, img, cam, 660)
    return img


def s12(c):
    cam = c.cam(z=(2.5, 2.7), cx=(580, 620), cy=(515, 515))
    img = bg(c, 'porch_side', cam)
    eating(c, img, cam, 680)
    man(c, img, cam, 500, 1.0, pose_stand(c.t), 'happy', weighted=False)
    return img


def s13(c):
    cam = c.cam(z=(2.2, 2.75), cx=(600, 600), cy=(505, 500), ease=eo)
    img = bg(c, 'street_am', cam)
    man(c, img, cam, 600, 1.0, pose_stand(c.t), 'calm', weighted=False)
    if c.lt > .25: add_text("18", (930, 300), int(150 + 50 * max(0, 1 - (c.lt - .25) / .15)), (255, 224, 90), 9)
    return img


def s14(c):
    cam = c.cam(z=(2.3, 2.45), cx=(590, 610), cy=(510, 510))
    img = bg(c, 'garden', cam)
    hop = abs(math.sin(c.lt * 6)) * 16
    man(c, img, cam, 540, 1.0, pose(aa=[.1, .9], ab=[.15, 1.5]), 'happy', weighted=False)
    man(c, img, cam, 660, L6, pose(aa=[-.7, .9], ab=[-1.9, 2.2]), 'happy', lift=hop, flip=True, **LILY)
    return img


# ---------------- fever
def in_bed(c, img, cam, x0):
    """Head at about x0, feet to the right, on a bed."""
    def box(q, col, ol=3):
        pts = [cam.p(*v) for v in q]; poly(img, pts, col); polyl(img, pts, INK, ol * cam.z)
    shadow(img, cam, x0 + 70, GY + 4, 140, 12)
    box([(x0 - 62, 500), (x0 - 46, 500), (x0 - 46, GY), (x0 - 62, GY)], (50, 84, 128))
    box([(x0 - 46, 566), (x0 + 208, 566), (x0 + 208, 592), (x0 - 46, 592)], (60, 100, 150))
    box([(x0 + 192, 540), (x0 + 208, 540), (x0 + 208, GY), (x0 + 192, GY)], (50, 84, 128))
    box([(x0 - 46, 552), (x0 + 196, 552), (x0 + 196, 568), (x0 - 46, 568)], (225, 228, 232))
    box([(x0 - 42, 540), (x0 + 24, 538), (x0 + 28, 556), (x0 - 42, 556)], (250, 248, 246), 2)
    feet = x0 + 118
    h = fig(img, cam, feet, 540, L6, pose(lean=0, aa=[.05, .05], ab=[.05, .05]), 'worry', deg=90, t=c.t, **LILY)
    hx, hy = h['hc']
    br = math.sin(c.t * 4) * 1.5
    box([(hx + 20, 532 - br), (x0 + 60, 524 - br), (x0 + 194, 536), (x0 + 200, 570), (hx + 14, 570)], (170, 120, 210))
    for k in (50, 100, 150):
        line(img, cam.p(x0 + k, 530), cam.p(x0 + k + 8, 568), 2 * cam.z, (135, 90, 172))
    ov = img.copy()
    circ(ov, cam.p(hx + 1, hy - 4), 6.5 * cam.z, (70, 70, 240))
    img[:] = cv2.addWeighted(ov, .5, img, .5, 0)
    for i in range(3):
        ph = (c.t * 1.3 + i / 3) % 1
        circ(img, cam.p(hx - 15 - 9 * ph - i * 2, hy - 8 + 14 * ph), (2.6 - 1.5 * ph) * cam.z, (245, 210, 130))
    return (hx, hy)


def s15(c):
    cam = c.cam(z=(2.1, 2.45), cx=(630, 615), cy=(525, 532))
    img = bg(c, 'bedroom', cam)
    in_bed(c, img, cam, 580)
    c.fx['red'] = .12 + .08 * math.sin(c.lt * 6)
    return img


def s16(c):
    cam = c.cam(z=(2.4, 2.52), cx=(624, 627), cy=(510, 510))
    img = bg(c, 'bed_window', cam)
    h = man(c, img, cam, 535, 1.0, pose(lean=.14, tilt=.12, aa=[.15, .85], ab=[.25, 1.8]), 'worry', weighted=False)
    hx, hy = h['hands'][1]
    a, b = (hx - 4, hy + 6), (hx + 14, hy - 40)
    top = (lerp(a[0], b[0], .35 + .55 * sm(0, 1, c.u)), lerp(a[1], b[1], .35 + .55 * sm(0, 1, c.u)))
    line(img, cam.p(*a), cam.p(*b), 9 * cam.z, INK); line(img, cam.p(*a), cam.p(*b), 6 * cam.z, (245, 245, 248))
    line(img, cam.p(*a), cam.p(*top), 2.6 * cam.z, (50, 50, 225)); circ(img, cam.p(*a), 5.4 * cam.z, (50, 50, 225))
    in_bed(c, img, cam, 640)
    c.fx['red'] = .15
    return img


# ---------------- hospital
SHRUG = dict(aa=[-.75, .75], ab=[-2.0, 2.0])


def s17(c):
    cam = c.cam(z=(1.75, 1.9), cx=(625, 645), cy=(505, 505))
    img = bg(c, 'corridor', cam)
    man(c, img, cam, 390, 1.0, pose_stand(c.t), 'worry', weighted=False)
    for i, (x, gl) in enumerate(((550, True), (680, False), (810, True))):
        a = sm(.1 + .28 * i, .32 + .28 * i, c.lt)
        p = pose(tilt=-.2 * a, aa=[lerp(.12, v, a) for v in SHRUG['aa']], ab=[lerp(.15, v, a) for v in SHRUG['ab']])
        man(c, img, cam, x, 1.0, p, 'calm', lift=5 * bump(a, 0, 1), flip=True, glasses=gl, **DOC)
    return img


def s18(c):
    cam = c.cam(z=(2.15, 2.35), cx=(615, 620), cy=(505, 500))
    img = bg(c, 'exam_room', cam)
    man(c, img, cam, 530, 1.0, pose_stand(c.t, .1), 'worry', weighted=False)
    man(c, img, cam, 710, 1.0, pose(tilt=.1, aa=[.3, .5], ab=[1.1, 1.3]), 'calm', flip=True, glasses=True, **DOC)
    bx = [cam.p(*q) for q in ((672, 494), (694, 488), (702, 524), (680, 530))]
    poly(img, bx, (80, 130, 180)); polyl(img, bx, INK, 2.5 * cam.z)
    return img


def s19(c):
    turned = c.lt > .45
    cam = c.cam(z=(3.0, 3.5), cx=(645, 660), cy=(478, 476))
    img = bg(c, 'office', cam)
    man(c, img, cam, 575, 1.0, pose(lean=.1), 'scared' if turned else 'worry', weighted=False, sh=False)
    a = sm(.45, .7, c.lt)
    man(c, img, cam, 708, 1.0, pose(tilt=.45 * a, lean=.04), 'calm', flip=not turned, glasses=True, sh=False, **DOC)
    c.fx['fade'] = 1 - .45 * sm(c.dur - .4, c.dur, c.lt)
    return img


# ---------------- that night: bus stop
def granny(c, img, cam, x, reach, r=15):
    p = pose(lean=.25, tilt=-.12, aa=[.15, lerp(.2, 1.15, reach)], ab=[.3, lerp(.3, 1.6, reach)])
    h = man(c, img, cam, x, LS, p, 'calm', flip=True, **OLD)
    hx, hy = h['hands'][1]
    if reach > .3: anklet(img, cam, (hx - 10, hy + 6), r, c.t, .55)


def s20(c):
    cam = c.cam(z=(1.4, 1.65), cx=(620, 650), cy=(480, 495))
    img = bg(c, 'bus_stop', cam)
    a = sm(0, 1.25, c.lt)
    man(c, img, cam, lerp(430, 560, a), 1.0, walk(c.t, 1.5, .34) if a < .97 else pose_stand(c.t), 'worry', weighted=False)
    granny(c, img, cam, 760, sm(1.0, 1.45, c.lt))
    c.fx['fade'] = .5 + .5 * sm(0, .35, c.lt)
    return img


def s21(c):
    cam = c.cam(z=(2.5, 2.8), cx=(628, 632), cy=(505, 505))
    img = bg(c, 'night_street', cam)
    man(c, img, cam, 540, 1.0, pose_stand(c.t), 'worry', weighted=False)
    granny(c, img, cam, 730, sm(0, .4, c.lt))
    return img


def s22(c):
    cam = c.cam(z=(1.0, 1.14), cx=(640, 640), cy=(360, 364))
    img = bg(c, 'lamp_alley', cam)
    spot(img, 640, 330, 300, 230, .28)
    y = 330 + 8 * math.sin(c.lt * 4)

    def limb(a_, b_, w, col):
        line(img, cam.p(*a_), cam.p(*b_), (w + 12) * cam.z, INK)
        circ(img, cam.p(*b_), (w + 12) / 2 * cam.z, INK)
        line(img, cam.p(*a_), cam.p(*b_), w * cam.z, col); circ(img, cam.p(*b_), w / 2 * cam.z, col)
    limb((150, 690), (362, y + 150), 100, (120, 96, 140))           # her sleeve
    anklet(img, cam, (640, y), 185, c.t, .5)
    limb((362, y + 150), (394, y + 116), 92, (238, 238, 240))       # palm
    limb((394, y + 112), (462, y + 18), 28, (238, 238, 240))        # thumb over the ring
    limb((414, y + 134), (496, y + 72), 28, (238, 238, 240))        # finger under it
    g = (c.lt * 1.4) % 1
    gx, gy = 540 + 200 * g, y - 92 + 8 * g
    for dx, dy in ((22, 0), (0, 22)):
        line(img, cam.p(gx - dx, gy - dy), cam.p(gx + dx, gy + dy), 3, (240, 245, 255))
    c.fx['fade'] = 1 - sm(TOTAL - .25, TOTAL, c.t)
    return img


CUTS = [0.0, 1.4, 2.86, 4.0, 4.89, 7.28, 8.7, 10.12, 11.45, 13.28, 14.69, 16.0, 17.6, 19.0, 20.21, 21.5,
        22.82, 24.25, 25.45, 27.08, 28.6, 29.7, TOTAL]
FNS = [s01, s02, s03, s04, s05, s06, s07, s08, s09, s10, s11, s12, s13, s14, s15, s16, s17, s18, s19, s20, s21, s22]
WORDS = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'words.json')))

# extra text overlays (only words from the script): shot index -> (text, pos, size, colour, anim, t0)
EXTRA = {14: ("LILY", (640, 92), 62, (255, 190, 220), 'pop', 0.25), 16: ("THREE DOCTORS", (640, 92), 58, (255, 255, 255), 'slide', 0.1),
         17: ("THE FOURTH", (640, 92), 58, (255, 224, 90), 'pop', 0.2), 21: ("A THIN IRON ANKLET", (640, 92), 56, (255, 255, 255), 'type', 0.15)}


def _wrap(fn, ex):
    def f(c):
        img = fn(c)
        chip(c, ex[0], ex[1], ex[2], ex[3], 6, anim=ex[4], t0=ex[5])
        return img
    return f


# per-shot transition INTO the shot + ambience + sound effects (dt = seconds after shot start)
O = {
    0: dict(amb='crickets', sfx=[(0.2, 'ping', -17), (0.15, 'heavy_step', -16), (0.6, 'heavy_step', -16), (1.05, 'heavy_step', -16)]),
    1: dict(trans='zoom', amb='wind', sfx=[(0.15, 'heavy_step', -12), (0.2, 'clank', -17), (0.75, 'heavy_step', -12), (0.8, 'chain', -20), (1.3, 'heavy_step', -12)]),
    2: dict(amb='crickets', sfx=[(0.1, 'gasp', -17), (0.75, 'fall', -10)]),
    3: dict(trans='cut', sfx=[(0.04, 'impact', -9), (0.04, 'thud', -12)]),
    4: dict(trans='whip', amb='wind', sfx=[(0.3, 'heavy_step', -15), (0.75, 'heavy_step', -15), (1.2, 'heavy_step', -15), (1.65, 'heavy_step', -15), (2.1, 'heavy_step', -15), (0.5, 'tick', -22), (0.9, 'tick', -22), (1.3, 'tick', -22)]),
    5: dict(amb='wind', sfx=[(0.0, 'riser', -21, dict(dur=1.4)), (0.3, 'gasp', -19)]),
    6: dict(trans='zoom', sfx=[(0.1, 'heartbeat', -13), (0.9, 'heartbeat', -13)]),
    7: dict(trans='cut', amb='hum', sfx=[(0.2, 'heavy_step', -13), (0.25, 'clank', -17), (0.65, 'heavy_step', -13), (0.7, 'clank', -17), (1.1, 'heavy_step', -13)]),
    8: dict(amb='wind', sfx=[(0.3, 'heavy_step', -15), (0.85, 'heavy_step', -15), (1.4, 'heavy_step', -15), (0.0, 'swell', -23, dict(dur=1.8))]),
    9: dict(trans='flashwhite', d=0.35, amb='birds', sfx=[(0.05, 'ping', -17), (0.0, 'whoosh_down', -20)]),
    10: dict(amb='birds', sfx=[(0.35, 'spoon', -22), (0.95, 'spoon', -22)]),
    11: dict(amb='birds', sfx=[(0.5, 'spoon', -22), (1.1, 'spoon', -23)]),
    12: dict(trans='dissolve', amb='traffic', sfx=[(0.28, 'ping', -17)]),
    13: dict(amb='birds', sfx=[(0.3, 'step', -22)]),
    14: dict(trans='dissolve', amb='room', sfx=[(0.2, 'heartbeat', -17), (1.0, 'heartbeat', -17), (0.25, 'ping', -22)]),
    15: dict(amb='monitor', sfx=[(0.4, 'tick', -20)]),
    16: dict(trans='whip', amb='hum', sfx=[(0.3, 'whoosh', -26, dict(dur=0.3)), (0.75, 'whoosh', -26, dict(dur=0.3)), (1.2, 'whoosh', -26, dict(dur=0.3)), (0.1, 'ping', -22)]),
    17: dict(amb='hum', sfx=[(0.2, 'ping', -22)]),
    18: dict(amb='hum', sfx=[(0.5, 'whoosh_down', -22, dict(dur=0.35)), (0.9, 'heartbeat', -15)]),
    19: dict(trans='dip', d=0.45, amb='traffic', sfx=[(0.3, 'step', -20), (0.75, 'step', -20), (1.15, 'step', -20)]),
    20: dict(amb='crickets', sfx=[(0.3, 'sting', -15)]),
    21: dict(trans='zoom', sfx=[(0.12, 'clank', -11), (0.1, 'chain', -17), (0.3, 'riser', -22, dict(dur=0.6))]),
}
SHOTS = []
for i, f in enumerate(FNS):
    if i in EXTRA: f = _wrap(f, EXTRA[i])
    SHOTS.append((CUTS[i], CUTS[i + 1], f, O.get(i, {})))
render = make_render(SHOTS, TOTAL, words=WORDS)
