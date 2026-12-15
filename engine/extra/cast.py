# engine/extra/cast.py
"""RAIL STUDIO cast: every person of the story as ready `stick()` kwargs + additive decorations.

Nothing here edits engine/core.py. Every entry is plain kwargs for `stick(...)` / `fig(...)`
(they include s= and face=, so call with keywords):

    from engine.extra.cast import *
    stick(img, cam, x, GY, pose=pose_stand(t), **HERO_18)              # pure core look
    put(img, cam, 'VANCE_GRIN', 900, GY, pose, flip=True)              # core look + decorations (teeth, cap...)
    fig-style rotate/mirror: put(img, cam, 'LILY_6', x, GY, pose, deg=-80, pivot=(x, GY))

Decorations (drawn after stick, only by put()/decorate()): teeth (Vance), cap + jumpsuit legs (bolt man),
headset + shoulder camera (crew). Characters face RIGHT; use flip=True to face left.
Test sheet: `python3 -m engine.extra.cast`  ->  references/cast3-test.png
"""
from engine.core import *

from engine.core import stick as _core_stick
from engine.extra import story_props as _sp

GREY = (108, 108, 106)          # bolt man jumpsuit
CAP_NAVY = (112, 62, 34)        # bolt man cap (BGR)
CREW_BLACK = (56, 52, 56)

# ------------------------------------------------------------------ the cast (pure core kwargs)
HERO_18 = dict(s=1.00, face='calm', outfit='hoodie', hair='spiky', weighted=False)   # before the first Click
HERO_18W = dict(HERO_18, weighted=True)                                              # after the anklet is on
HERO_28 = dict(s=1.04, face='worry', outfit='hoodie', hair='spiky', weighted=True)   # same body, a bit taller, tired

_LILY = dict(face='happy', outfit='dress', hair='pigtails')
LILY_6 = dict(_LILY, s=0.62)
LILY_9 = dict(_LILY, s=0.78)
LILY_10 = dict(_LILY, s=0.80)
LILY_16 = dict(_LILY, s=0.92)

DAD = dict(s=1.02, face='calm', outfit='shirt', hair='cap')                          # red-brown flannel, green cap
MOM = dict(s=0.97, face='calm', outfit='dress', hair='long', col=(150, 120, 60), hair_col=(40, 30, 60))
VANCE = dict(s=1.00, face='happy', outfit='suit', hair='slick')                      # navy suit, red tie, the grin
VANCE_GRIN = dict(VANCE)                                                             # same kwargs; put() adds HUGE teeth
BOLT_MAN = dict(s=0.98, face='calm', outfit='shirt', hair='short', col=GREY)         # + cap, grey legs via put()
OLD_WOMAN = dict(s=0.92, face='calm', outfit='shawl', hair='bun')                    # put() stoops her (lean .25)

DOCTOR_1 = dict(s=1.00, face='calm', outfit='coat', hair='short', glasses=True)
DOCTOR_2 = dict(s=1.04, face='calm', outfit='coat', hair='short', glasses=False, hair_col=(170, 168, 172))
DOCTOR_3 = dict(s=0.98, face='calm', outfit='coat', hair='short', glasses=True, hair_col=(40, 70, 110))
DOCTOR_4 = dict(s=1.02, face='worry', outfit='coat', hair='short', glasses=False)    # put() drops his chin: never meets his eye
DOCTOR = DOCTOR_1

CREW = dict(s=0.98, face='calm', outfit='shirt', hair='short', col=CREW_BLACK)       # + headset + shoulder camera via put()

CAST = dict(HERO_18=HERO_18, HERO_18W=HERO_18W, HERO_28=HERO_28, LILY_6=LILY_6, LILY_9=LILY_9, LILY_10=LILY_10,
            LILY_16=LILY_16, DAD=DAD, MOM=MOM, VANCE=VANCE, VANCE_GRIN=VANCE_GRIN, BOLT_MAN=BOLT_MAN,
            OLD_WOMAN=OLD_WOMAN, DOCTOR=DOCTOR_1, DOCTOR_1=DOCTOR_1, DOCTOR_2=DOCTOR_2, DOCTOR_3=DOCTOR_3,
            DOCTOR_4=DOCTOR_4, CREW=CREW)
DOCTORS = ['DOCTOR_1', 'DOCTOR_2', 'DOCTOR_3', 'DOCTOR_4']

# decorations per cast name (see decorate()); override per call: put(..., teeth=0.5)
DECOR = dict(VANCE_GRIN=dict(teeth=1.0),
             BOLT_MAN=dict(cap=CAP_NAVY, pants=GREY),
             CREW=dict(headset=True, camera=True))
LEAN = dict(OLD_WOMAN=0.25)       # default body lean when the pose has none
TILT = dict(DOCTOR_4=0.45)        # default head tilt (chin down) when the pose has none
OVERLAY = ('teeth', 'cap', 'pants', 'zipper', 'headset', 'camera')

# Lily grows with the years: 6 -> .62, 9 -> .78, 10 -> .80, 16 -> .92
_LILY_S = [(6, 0.62), (9, 0.78), (10, 0.80), (16, 0.92)]


def lily_age(age, **over):
    """Lily kwargs for any age 6..16 (scale interpolated). put(img, cam, lily_age(12.5), ...)"""
    age = max(_LILY_S[0][0], min(_LILY_S[-1][0], age))
    s = _LILY_S[-1][1]
    for (a0, s0), (a1, s1) in zip(_LILY_S, _LILY_S[1:]):
        if age <= a1:
            s = lerp(s0, s1, (age - a0) / (a1 - a0)); break
    d = dict(LILY_10, s=round(s, 3)); d.update(over)
    return d


# ------------------------------------------------------------------ extras (foreground, full stick())
EX_COLS = [(70, 70, 215), (205, 150, 60), (60, 190, 225), (90, 185, 95), (190, 90, 160), (225, 225, 225)]   # BGR


def extra(i, **over):
    """Plain town person #i as stick() kwargs (6 colours, 6 hairs, small size variety)."""
    i = int(i)
    hair = ('short', 'spiky', 'slick', 'bun', 'long', 'cap')[(i * 5 // 2) % 6]
    d = dict(s=round(0.88 + 0.03 * ((i * 7) % 5), 3), face='calm',
             outfit='dress' if hair in ('bun', 'long') else 'shirt', hair=hair, col=EX_COLS[i % 6])
    d.update(over)
    return d


def spec(name, **over):
    """name: cast key, 'EXTRA_<n>', or a kwargs dict -> fresh kwargs dict (with s= and face=)."""
    if isinstance(name, dict): d = dict(name)
    elif name in CAST: d = dict(CAST[name])
    elif name.startswith('EXTRA_'): d = extra(int(name[6:]))
    else: raise KeyError('unknown cast name: %s (see names())' % name)
    d.update(over)
    return d


def names():
    return sorted(CAST) + ['EXTRA_<n>']


def stand(name='', t=0.0):
    """Idle pose that respects the person (old woman stooped, 4th doctor chin down)."""
    p = pose_stand(t, LEAN.get(name, 0.05))
    if name in TILT: p['tilt'] = TILT[name]
    return p


# ------------------------------------------------------------------ decorations (additive, drawn after stick)
def _hl(cam, info, pose, s):
    """head-local -> screen (same transform as core stick's hair code)."""
    hc = info['hc']; HR = 20 * s
    at = pose.get('lean', 0.05) + pose.get('tilt', 0.0)
    ca, sa = math.cos(at), math.sin(at)
    return lambda px, py: cam.p(hc[0] + (px * ca - py * sa) * HR, hc[1] + (px * sa + py * ca) * HR)


def _teeth(img, cam, hl, s, k):
    """HUGE white grin over the small happy mouth. k 0..1 = how wide it opens."""
    k = clamp(k)
    if k <= 0.02: return
    cx, hw, top, dp = 0.44, 0.46, 0.22, 0.54
    n = 16
    pts = [hl(cx + hw * math.cos(math.pi * i / n), top + dp * k * math.sin(math.pi * i / n)) for i in range(n + 1)]
    poly(img, pts, (250, 250, 252))
    gr = (150, 150, 158)
    for j in range(-3, 4):
        px = cx + j * hw / 4.0
        yb = top + dp * k * math.sqrt(max(0.0, 1 - ((px - cx) / hw) ** 2))
        line(img, hl(px, top), hl(px, yb), 1.0 * cam.z * s, gr)
    r = 0.42; half = hw * math.sqrt(1 - r * r); ym = top + dp * k * r
    line(img, hl(cx - half, ym), hl(cx + half, ym), 1.0 * cam.z * s, gr)
    polyl(img, pts, INK, 2.4 * cam.z * s)


def _cap(img, cam, hl, s, col):
    brim = [hl(0.55, -0.34), hl(1.8, -0.22), hl(1.8, -0.04), hl(0.55, -0.14)]
    poly(img, brim, tuple(int(v * 0.8) for v in col)); polyl(img, brim, INK, 2.2 * cam.z * s)
    dome = [hl(-1.02, -0.26)] + [hl(1.12 * math.cos(math.radians(a)), 1.12 * math.sin(math.radians(a)))
                                 for a in range(196, 345, 12)] + [hl(1.02, -0.26)]
    poly(img, dome, col); polyl(img, dome, INK, 2.2 * cam.z * s)
    circ(img, hl(0.0, -1.12), 2.2 * s * cam.z, INK)


def _headset(img, cam, hl, s):
    band = [hl(-0.30, 0.12), hl(-0.55, -0.6), hl(-0.2, -1.12), hl(0.45, -1.10), hl(0.9, -0.65)]
    boom = [hl(-0.30, 0.30), hl(-0.1, 0.85), hl(0.38, 0.97)]
    for pts in (band, boom):
        polyl(img, pts, INK, 4.2 * cam.z * s, closed=False)
        polyl(img, pts, (70, 66, 74), 2.2 * cam.z * s, closed=False)
    circ(img, hl(-0.30, 0.12), 0.34 * 20 * s * cam.z + 1.6 * cam.z * s, INK)
    circ(img, hl(-0.30, 0.12), 0.34 * 20 * s * cam.z, (70, 66, 74))
    circ(img, hl(0.38, 0.97), 2.6 * s * cam.z, INK)


def _shoulder_cam(img, cam, info, pose, s):
    lean = pose.get('lean', 0.05)
    ux, uy = math.sin(lean), -math.cos(lean); nx, ny = math.cos(lean), math.sin(lean)
    sh = info['sh']
    c = (sh[0] + nx * 20 * s - ux * 4 * s, sh[1] + ny * 20 * s - uy * 4 * s)
    def q(a, b): return cam.p(c[0] + nx * a * s + ux * b * s, c[1] + ny * a * s + uy * b * s)
    body = [q(-22, -10), q(22, -10), q(22, 10), q(-22, 10)]
    poly(img, body, (58, 52, 56)); polyl(img, body, INK, 2.4 * cam.z * s)
    poly(img, [q(-22, 6), q(22, 6), q(22, 10), q(-22, 10)], (112, 108, 114))
    lens = [q(22, -7), q(36, -10), q(36, 10), q(22, 7)]
    poly(img, lens, (32, 30, 34)); polyl(img, lens, INK, 2.0 * cam.z * s)
    circ(img, q(34, 0), 3.0 * s * cam.z, (196, 190, 204))
    circ(img, q(-16, 4), 2.2 * s * cam.z, (40, 40, 225))


def decorate(img, cam, info, pose, s, outfit='shirt', teeth=0.0, cap=None, pants=None, zipper=False,
             headset=False, camera=False):
    """Draw the extras on a figure just drawn with stick() (info = stick's return value)."""
    lean = pose.get('lean', 0.05)
    hip = info['hip']; sh = info['sh']
    if pants is not None:      # trouser legs from under the hem down to just above the shoe
        ext = OUTFITS.get(outfit, OUTFITS['shirt'])['ext']
        fr = clamp((8 + ext * 84) / 42.0, 0.2, 0.9)
        for k in range(2):
            kn, an = info['knees'][k], info['ankles'][k]
            st = (lerp(hip[0], kn[0], fr), lerp(hip[1], kn[1], fr))
            en = (lerp(kn[0], an[0], 0.84), lerp(kn[1], an[1], 0.84))
            stroke(img, cam, [st, kn, en], 10 * s, pants, INK)
    if zipper:
        ux, uy = math.sin(lean), -math.cos(lean)
        ext = OUTFITS.get(outfit, OUTFITS['shirt'])['ext'] * 84 * s
        hem = (hip[0] - ux * (8 * s + ext), hip[1] - uy * (8 * s + ext))
        line(img, cam.p(*sh), cam.p(*hem), 2.0 * cam.z * s, (62, 62, 66))
    hl = _hl(cam, info, pose, s)
    if cap is not None: _cap(img, cam, hl, s, cap)
    if headset: _headset(img, cam, hl, s)
    if teeth: _teeth(img, cam, hl, s, teeth)
    if camera: _shoulder_cam(img, cam, info, pose, s)


def _stick_x(img, cam, x, gy, s, pose, face='worry', _dec=None, **kw):
    info = _core_stick(img, cam, x, gy, s, pose, face, **kw)
    if _dec: decorate(img, cam, info, pose, s, kw.get('outfit', 'hoodie'), **_dec)
    return info


def _fig_x(img, cam, x, gy, s, pose, face, deg, flip, pivot, **kw):
    # engine.extra.story_props.fig calls its module-level `stick`; swap in the decorated one for this call only
    old = _sp.stick; _sp.stick = _stick_x
    try:
        return _sp.fig(img, cam, x, gy, s, pose, face, deg=deg, flip=flip, pivot=pivot, **kw)
    finally:
        _sp.stick = old


def put(img, cam, name, x, gy, pose=None, face=None, deg=0.0, flip=False, pivot=None, t=0.0, **over):
    """Draw a cast member. name = cast key | 'EXTRA_<n>' | kwargs dict. pose=None -> idle pose.
    deg/flip/pivot work like story_props.fig (rotate CCW about pivot / mirror about x). **over overrides stick kwargs
    (weighted=, glasses=, col=, lift=, label=, bsz=...) or decorations (teeth=0..1, cap=, pants=, headset=, camera=).
    Returns stick's dict(hip, sh, hc, knees, ankles, hands)."""
    key = name if isinstance(name, str) else None
    sp = spec(name)
    dec = dict(DECOR.get(key, {}))
    for k_ in list(over):
        if k_ in OVERLAY: dec[k_] = over.pop(k_)
    sp.update(over)
    s = sp.pop('s'); f0 = sp.pop('face', 'worry'); fc = face or f0
    p = dict(pose) if pose is not None else stand(key or '', t)
    if key in LEAN: p.setdefault('lean', LEAN[key])
    if key in TILT: p.setdefault('tilt', TILT[key])
    sp['t'] = t
    if deg or flip:
        return _fig_x(img, cam, x, gy, s, p, fc, deg, flip, pivot, _dec=dec, **sp)
    return _stick_x(img, cam, x, gy, s, p, fc, _dec=dec, **sp)


# ------------------------------------------------------------------ crowd: cheap small figures, 40 at a time
CROWD_HAIR = [(30, 26, 30), (40, 66, 70), (60, 60, 70), (170, 168, 172), (50, 90, 150)]


def make_crowd(n=40, x0=0, x1=W, seed=1, depth=40, smin=0.8, smax=1.15, cols=None):
    """List of people for draw_crowd(). x0..x1 world x; depth = px the back row stands higher; far = smaller."""
    r = np.random.default_rng(seed); cols = cols or EX_COLS; out = []
    for _ in range(n):
        d = float(r.random())
        out.append(dict(x=float(r.uniform(x0, x1)), dy=-depth * (1 - d), s=lerp(smin, smax, d),
                        col=cols[int(r.integers(len(cols)))], hair=CROWD_HAIR[int(r.integers(len(CROWD_HAIR)))],
                        ph=float(r.uniform(0, 6.283)), sp=float(r.uniform(0.8, 1.2)), arms=int(r.integers(0, 3))))
    out.sort(key=lambda p: p['dy'])
    return out


def draw_crowd(img, cam, crowd, t=0.0, gy=GY, walk=0.0, cheer=0.0, flip=False, shadows=True):
    """walk 0..1 = legs march, cheer 0..1 = hop + raised arms. All figures face right (flip=True: left)."""
    f = -1 if flip else 1
    for p in crowd:
        s, x, ph = p['s'], p['x'], p['ph']; y = gy + p['dy']
        hop = abs(math.sin(t * 6 * p['sp'] + ph)) * 7 * s * cheer
        y0 = y - hop
        if shadows: shadow(img, cam, x, y, 13 * s, 3.2 * s)
        hip = (x, y0 - 24 * s); sh = (x, hip[1] - 27 * s)
        for k in (-1, 1):
            sw = math.sin(t * 7 * p['sp'] + ph + (0 if k < 0 else math.pi)) * 9 * s * walk
            an = (x + k * 3 * s + sw, y0 - 3 * s)
            stroke(img, cam, [hip, an], 4.6 * s, WHITE, INK)
            circ(img, cam.p(an[0] + f * 3 * s, an[1] + 1.5 * s), 3.4 * s * cam.z, INK)
        stroke(img, cam, [hip, sh], 13 * s, p['col'], INK)
        up = cheer * (0.5 + 0.5 * math.sin(t * 6 * p['sp'] + ph))
        for k in (-1, 1):
            raised = p['arms'] == 2 or (p['arms'] == 1 and k == 1)
            hand = (x + k * (9 * s + 6 * s * up), sh[1] + 22 * s - (up * 42 * s if raised else 0.0))
            stroke(img, cam, [(x + k * 5 * s, sh[1] + 2 * s), hand], 4.0 * s, p['col'], INK)
        hc = (x, sh[1] - 11 * s); r = 9.4 * s; c = cam.p(*hc)
        circ(img, c, (r + 1.7 * s) * cam.z, INK); circ(img, c, r * cam.z, (238, 238, 242))
        cv2.ellipse(img, P((c[0], c[1] - 0.14 * r * cam.z)), (int(r * cam.z * 16), int(r * cam.z * 16)), 0, 196, 344,
                    p['hair'], -1, cv2.LINE_AA, 4)
        for ex in (0.30, 0.72):
            circ(img, cam.p(hc[0] + f * ex * r, hc[1] + 0.04 * r), max(0.8, 0.13 * r * cam.z), INK)


# ------------------------------------------------------------------ contact sheet: references/cast3-test.png
def contact_sheet(path=None):
    begin_frame()
    img = grad_img(H, W, (240, 234, 228), (212, 206, 198))
    Z = 0.7; cam = Cam(Z, W / 2, H / 2)
    def wx(sx): return 640 + (sx - 640) / Z
    def wy(sy): return 360 + (sy - 360) / Z
    rows = [(['HERO_18', 'HERO_18W', 'HERO_28', 'LILY_6', 'LILY_9', 'LILY_10', 'LILY_16', 'DAD'], 225),
            (['MOM', 'VANCE', 'VANCE_GRIN', 'BOLT_MAN', 'OLD_WOMAN', 'DOCTOR_1', 'DOCTOR_2', 'DOCTOR_3',
              'DOCTOR_4', 'CREW'], 440)]
    for nm, gs in rows:
        cv2.line(img, (30, gs), (W - 30, gs), (186, 180, 170), 2, cv2.LINE_AA)
        for i, n in enumerate(nm):
            sx = 90 + i * (1100 / (len(nm) - 1)); x = wx(sx); gy = wy(gs)
            shadow(img, cam, x, gy, 26 * spec(n)['s'], 5)
            put(img, cam, n, x, gy)
            add_text(n, (sx, gs + 22), 13, (40, 40, 48))
    crowd = make_crowd(30, wx(60), wx(1220), seed=3, depth=60)
    gyc = wy(655)
    cv2.line(img, (30, 655), (W - 30, 655), (186, 180, 170), 2, cv2.LINE_AA)
    draw_crowd(img, cam, crowd, t=0.7, gy=gyc, walk=0.0, cheer=0.6)
    add_text('EXTRAS (draw_crowd, 6 colours)', (W / 2, 692), 13, (40, 40, 48))
    out = finish(img, new_fx(), 0.0)
    path = path or os.path.join(HERE, 'references', 'cast3-test.png')
    cv2.imwrite(path, out)
    return path


if __name__ == '__main__':
    print(contact_sheet())
