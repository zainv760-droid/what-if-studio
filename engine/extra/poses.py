# engine/extra/poses.py
"""RAIL STUDIO pose library: every movement the story needs, built on the locked core `stick()` (nothing in core is edited).

Pose functions return a pose dict for `stick()` / `put()`: lean, tilt, la[2]/lb[2] (thigh/shin), aa[2]/ab[2] (upper/fore arm), hx, sweat.
Index 0 = far/back limb, index 1 = near/front limb. Characters face RIGHT (put(..., flip=True) to face left).
Drawing helpers (they draw whole scenes of 1-2 people): spin_fig, jump_catch, hug, pair_walk, fall_forward, lily_fall.

    from engine.extra.poses import *
    put(img, cam, HERO_18W, x, GY, walk_steady(t), 'worry', t=t)          # legs NEVER stop: use this after the first Click
    spin_fig(img, cam, x, GY, t, rate=0.7, **HERO_18W)                    # the washing machine
    pair_walk(img, cam, x, GY, t, lily=LILY_9, ratio=2.0)                 # hand-holding lap

Test sheet: `python3 -m engine.extra.poses`  ->  references/poses-test.png
"""
from engine.core import *
from engine.extra.cast import *

TAU = math.tau


def _pose(**kw):
    p = pose_stand(0.0); p.update(kw)
    for k in ('la', 'lb', 'aa', 'ab'): p[k] = list(p[k])
    return p


def _ymax(p, s, bsz=0.9):
    """distance hip -> ground (what stick() uses to put the lowest foot on gy)."""
    L = 42 * s; pb = 10 * bsz * s; m = -1e9
    for k in range(2):
        kn = math.cos(p['la'][k]) * L
        m = max(m, kn + math.cos(p['lb'][k]) * L + pb)
    return m


def _joints(p, x, gy, s, lift=0.0):
    """(hip, shoulder) in world coords, same maths as stick()."""
    hip = (x + p.get('hx', 0) * s, gy - _ymax(p, s) - lift * s)
    ln = p.get('lean', 0.05)
    return hip, (hip[0] + math.sin(ln) * 58 * s, hip[1] - math.cos(ln) * 58 * s)


def arm_to(p, k, x, gy, s, tg, down=True):
    """Set arm k of pose p so the hand reaches world point tg (clamped to arm length). Returns p."""
    sh = _joints(p, x, gy, s)[1]; UA = 30 * s; best = None
    for b in (-1, 1):
        e, h = ik(sh, tg, UA, UA, b)
        if best is None or ((e[1] > best[0][1]) == down): best = (e, h)
    e, h = best
    p['aa'][k] = math.atan2(e[0] - sh[0], e[1] - sh[1]); p['ab'][k] = math.atan2(h[0] - e[0], h[1] - e[1])
    return p


def _hip_put(img, cam, who, hx, hy, pose, face=None, deg=0.0, flip=False, t=0.0, **kw):
    """put() a person so that the HIP is at world (hx, hy) (handy for jumps/falls). pivot = hip when rotated."""
    s = spec(who)['s']
    gy = hy + _ymax(pose, s)
    return put(img, cam, who, hx, gy, pose, face, deg=deg, flip=flip, pivot=(hx, hy), t=t, **kw)


# =============================================================== walking family (legs never stop)
def walk_steady(t, rate=1.7, amp=0.42, lean=0.1, arms='swing'):
    """STEADY WALK, the hero's default after the Click. rate = steps/s. arms: 'swing' | 'eat' (spoon to mouth) |
    'sign' (pen hand forward, writing) | 'hang' (asleep/limp). Legs identical for every arms mode."""
    p = pose_run(t * math.pi * rate, amp, lean, 0.04)
    p['aa'] = [a * .6 for a in p['aa']]; p['ab'] = [a + .35 for a in p['aa']]; p['sweat'] = 0
    if arms == 'eat':
        p['aa'][1] = 0.5; p['ab'][1] = 3.0 + 0.1 * math.sin(t * 5)
    elif arms == 'sign':
        p['aa'][1] = 0.55; p['ab'][1] = 1.25 + 0.1 * math.sin(t * 7); p['aa'][0] = 0.35; p['ab'][0] = 1.1; p['tilt'] = 0.12
    elif arms == 'hang':
        p['aa'] = [0.06 + 0.08 * math.sin(t * math.pi * rate), -0.06 - 0.08 * math.sin(t * math.pi * rate)]; p['ab'] = [a + .15 for a in p['aa']]
    return p


def sleep_walk(t, rate=1.4, droop=0.62):
    """Asleep on his feet: head drooping and bobbing, arms hanging limp, legs carry on."""
    p = walk_steady(t, rate, 0.36, 0.2, 'hang')
    p['tilt'] = droop + 0.07 * math.sin(t * 1.9); p['lean'] = 0.2 + 0.04 * math.sin(t * 0.8)
    return p


def washing_machine(t, rate=2.6):
    """THE WASHING MACHINE (side view): left toe planted (leg 0), right foot marches around it, body stays put.
    Draw with spin_fig() so the body turns too."""
    q = t * math.pi * rate
    p = _pose(lean=0.04 + 0.02 * math.sin(q), hx=1.8 * math.sin(q * 0.5))
    p['la'] = [0.05, 0.62 * math.sin(q)]
    p['lb'] = [0.05, p['la'][1] - (0.35 + 0.95 * max(0.0, math.cos(q)))]
    p['aa'] = [-0.55 + 0.3 * math.sin(q), 0.55 - 0.3 * math.sin(q)]; p['ab'] = [a + 0.5 for a in p['aa']]
    return p


def spin_fig(img, cam, x, gy, t, rate=0.7, pose=None, face='worry', **kw):
    """Draw the washing machine: the figure turns on the spot (rate = full turns/s) by squashing it horizontally about x,
    facing flips every half turn. kw = cast kwargs (**HERO_18W). Legs march (washing_machine pose) the whole time."""
    kw = dict(kw); kw.setdefault('s', 1.0); s = kw.pop('s'); fc = kw.pop('face', face)
    p = pose or washing_machine(t)
    a = np.zeros_like(img); b = np.full_like(img, 255)
    n0 = len(TEXTS)
    stick(a, cam, x, gy, s, p, fc, t=t, **kw)
    n1 = len(TEXTS); stick(b, cam, x, gy, s, p, fc, t=t, **kw); del TEXTS[n1:]
    al = 255 - cv2.subtract(b, a)
    k = math.cos(t * rate * TAU); k = math.copysign(max(0.16, abs(k)), k)
    sx = cam.p(x, gy)[0]; M = np.float32([[k, 0, sx * (1 - k)], [0, 1, 0]])
    a = cv2.warpAffine(a, M, (W, H)); al = cv2.warpAffine(al, M, (W, H))
    img[:] = np.clip(img.astype(np.float32) * (1 - al / 255.0) + a, 0, 255).astype(np.uint8)
    return p


def limp(t, rate=1.25):
    """March-fracture limp: the bad leg (1) barely loads, the body dips on each step, hand pressed to the thigh."""
    q = t * math.pi * rate
    p = walk_steady(t, rate, 0.4, 0.22)
    p['la'][1] *= 0.55; p['lb'][1] = p['la'][1] - 0.18 - 0.25 * max(0.0, math.cos(q + math.pi))
    p['hx'] = -3 + 2.5 * math.sin(q); p['tilt'] = 0.18; p['sweat'] = 1
    p['aa'][1] = 0.1; p['ab'][1] = 0.05; p['aa'][0] = -0.5 * math.sin(q); p['ab'][0] = p['aa'][0] + 0.4
    return p


def wobble(t, k=1.0):
    """'Forgot how to stand still': feet apart, knees shaking, body swaying, arms out for balance."""
    w = math.sin(t * 6.3) * k; w2 = math.sin(t * 9.1 + 1.0) * k; sh = math.sin(t * 24) * 0.05 * k
    p = _pose(lean=0.02 + 0.12 * w, tilt=0.06 * w2, hx=3 * w)
    p['la'] = [0.24 + sh, -0.22 - sh]; p['lb'] = [0.18 - sh, -0.16 + sh]
    p['aa'] = [-1.25 - 0.3 * w, 1.25 + 0.3 * w2]; p['ab'] = [-1.7 - 0.3 * w, 1.7 + 0.3 * w2]; p['sweat'] = 1
    return p


def feet_together(t=0.0, shake=0.0, held=False):
    """'Feet together. Like this.': legs side by side, standing straight. shake 0..1 = leftover trembling,
    held=True puts the near hand out forward (Lily's hand slides into it)."""
    sh = math.sin(t * 22) * 0.05 * shake
    p = _pose(lean=0.01 + 0.03 * shake * math.sin(t * 5), tilt=0.0)
    p['la'] = [0.015 + sh, -0.015 - sh]; p['lb'] = [0.015, -0.015]
    p['aa'] = [0.08, 0.1]; p['ab'] = [0.14, 0.16]
    if held: p['aa'][1] = 0.75; p['ab'][1] = 0.95
    return p


# =============================================================== arms: Lily's hand, hugs
def lily_run(t, rate=3.4):
    """Lily running (fast small steps); arms swing."""
    return pose_run(t * math.pi * rate, 0.6, 0.12, 0.0)


def open_arms(t=0.0, run=True):
    """Morning hug: both arms wide open toward the hero (she runs out in her socks). run=False = standing, arms open."""
    p = lily_run(t) if run else _pose(lean=0.04)
    w = 0.08 * math.sin(t * 6)
    p['aa'] = [1.45 + w, 1.75 - w]; p['ab'] = [1.75 + w, 2.05 - w]; p['sweat'] = 0; p['tilt'] = -0.05
    return p


def hand_up(u=1.0, wave=0.0):
    """Lily's raised hand ('Not tonight'): near arm lifts straight out/up, palm held there. u 0..1 = raising."""
    p = _pose(lean=0.03); e = eo(u)
    p['aa'][1] = lerp(0.15, 2.25, e); p['ab'][1] = lerp(0.2, 2.6 + wave * 0.1, e)
    return p


def hand_to_pocket(u):
    """The raised hand slides down and into her pocket; shoulders sag, head drops. u 0..1."""
    e = eo(u); p = hand_up(1.0)
    p['aa'][1] = lerp(2.25, 0.28, e); p['ab'][1] = lerp(2.6, -0.1, e)
    p['lean'] = 0.03 + 0.11 * e; p['tilt'] = 0.3 * e
    return p


def palm_out(u=1.0):
    """Hero's own 'Not tonight': arm up, flat palm out toward Lily, head turned away a little."""
    p = hand_up(u); p['tilt'] = -0.1 * u
    return p


def hug(img, cam, x, gy, u, t, hero=None, lily=None, hface='calm', lface='happy', gap0=150.0, gap1=30.0):
    """Two people hug (u 0..1): Lily (right, facing left) closes the gap and wraps both arms around the hero (left).
    Hero's arms follow after u>.35. Legs of both stand still (hero holds his feet together: use after the last Click)."""
    hero = hero or HERO_28; lily = lily or LILY_16
    sh_, sl_ = spec(hero)['s'], spec(lily)['s']
    e = eo(u); gap = lerp(gap0, gap1, e); xl = x + gap
    ph = feet_together(t, 0.2); pl = _pose(lean=0.04)
    ph['lean'] = 0.04 + 0.04 * e
    _, hsh = _joints(ph, x, gy, sh_); _, lsh = _joints(pl, xl, gy, sl_)
    ml = lambda px: 2 * xl - px                       # Lily draws in her own frame, mirrored about xl
    # Lily: arms open then around his back
    a = sm(0.0, 0.7, u)
    for k in (0, 1):
        tg_open = (xl - 26 * sl_ - 12 * k, lsh[1] + 4 * sl_ - 14 * k)           # world, toward him, arms out
        tg_hug = (x - 12 * sh_ + 6 * k, hsh[1] + 24 * sh_ - 8 * k)                # his back
        tg = (lerp(tg_open[0], tg_hug[0], a), lerp(tg_open[1], tg_hug[1], a))
        arm_to(pl, k, xl, gy, sl_, (ml(tg[0]), tg[1]))
    b = sm(0.35, 0.95, u)
    for k in (0, 1):
        tg = (xl + 14 * sl_ - 4 * k, lsh[1] + 30 * sl_ - 8 * k)                   # around her back
        tg2 = (lerp(x + 30 * sh_, tg[0], b), lerp(hsh[1] + 26 * sh_, tg[1], b))
        arm_to(ph, k, x, gy, sh_, tg2)
    if u > .6: pl['tilt'] = 0.15; ph['tilt'] = -0.08
    put(img, cam, lily, xl, gy, pl, lface, flip=True, t=t)
    put(img, cam, hero, x, gy, ph, hface, t=t)
    return dict(hero=ph, lily=pl, xl=xl)


def pair_walk(img, cam, x, gy, t, hero=None, lily=None, gap=None, hero_rate=1.5, ratio=1.0,
              hface='worry', lface='happy', lap=None):
    """HAND-HOLDING PAIR WALK. x = hero x, Lily walks just AHEAD (right) and holds his near hand with her far hand.
    ratio = Lily's steps per hero step (year three: 2.0, then 1.5). The nightly lap is the same call, move x yourself.
    Lily kwargs default LILY_9 (pass lily=LILY_6 / LILY_10 / lily_age(12)). Returns both poses."""
    hero = hero or HERO_28; lily = lily or LILY_9
    sh_, sl_ = spec(hero)['s'], spec(lily)['s']
    gap = gap if gap is not None else 62 + 14 * sl_
    xl = x + gap
    ph = walk_steady(t, hero_rate, 0.34, 0.08); pl = walk_steady(t, hero_rate * ratio, 0.4 / math.sqrt(max(ratio, 1)), 0.05)
    hsh = _joints(ph, x, gy, sh_)[1]; lsh = _joints(pl, xl, gy, sl_)[1]
    my = min(lsh[1] + 50 * sl_, hsh[1] + 52 * sh_)
    m = ((hsh[0] + lsh[0]) / 2, my)
    arm_to(ph, 1, x, gy, sh_, m); arm_to(pl, 1, xl, gy, sl_, m)
    put(img, cam, lily, xl, gy, pl, lface, t=t)
    put(img, cam, hero, x, gy, ph, hface, t=t)
    return dict(hero=ph, lily=pl, xl=xl, hands=m)


# =============================================================== the jump game (year three)
def catch_blind(t, u=1.0):
    """Hero catches without looking: head stays forward, near arm sweeps back (and up) to scoop her, legs keep walking.
    u 0..1 = how far the arm has swung. Use with walk legs."""
    p = walk_steady(t, 1.5, 0.38, 0.09)
    e = eo(u); p['tilt'] = 0.0
    p['aa'][0] = lerp(p['aa'][0], -2.3, e); p['ab'][0] = lerp(p['ab'][0], -2.5, e)
    return p


def jump_catch(img, cam, x, gy, u, t, hero=None, lily=None, hface='worry', lface='happy'):
    """LILY'S GAME in one call, u 0..1: she runs behind -> jumps (u .30-.58) -> hero's back hand scoops her without a look
    (his head stays forward) -> she swings round onto his back (.58-.82) -> rides piggyback (.82-1), legs still walking.
    x = hero x (hero keeps walking in place relative to x; move x yourself), gy ground."""
    hero = hero or HERO_18W; lily = lily or LILY_9
    sh_, sl_ = spec(hero)['s'], spec(lily)['s']
    ph = walk_steady(t, 1.5, 0.38, 0.09); hip_h = gy - _ymax(ph, sh_)
    if u >= 0.5: ph = catch_blind(t, sm(0.5, 0.64, u))
    if u >= 0.82:
        ph['aa'][0] = lerp(ph['aa'][0], -0.55, sm(0.82, 0.9, u)); ph['ab'][0] = lerp(ph['ab'][0], -0.3, sm(0.82, 0.9, u))
    ride = (x - 29 * sl_ - 4, hip_h - 6)
    tuck = dict(la=[0.9, 0.6], lb=[0.2, 0.0], aa=[1.9, 2.1], ab=[2.1, 2.3])
    if u < 0.30:                                       # running up behind him
        pl = lily_run(t, 3.4); put(img, cam, lily, x - 96 + 40 * u / 0.3, gy, pl, lface, t=t)
    elif u < 0.58:                                     # the jump
        s = (u - 0.30) / 0.28; h = 80 * s + 45 * math.sin(math.pi * s)
        pl = _pose(lean=0.2 + 0.3 * s, **tuck)
        _hip_put(img, cam, lily, lerp(x - 56, x - 38, s), gy - 62 * sl_ - h, pl, lface, deg=18 * math.sin(math.pi * s), t=t)
    elif u < 0.82:                                     # swing onto his back
        s = (u - 0.58) / 0.24; e = eo(s); c0 = (x - 38, gy - 62 * sl_ - 80)
        pl = _pose(lean=lerp(0.5, 0.16, e), la=[lerp(.9, 1.1, e), lerp(.6, .9, e)], lb=[0.2, 0.0],
                   aa=[lerp(1.9, 1.3, e), lerp(2.1, 1.5, e)], ab=[lerp(2.1, 1.5, e), lerp(2.3, 1.7, e)])
        _hip_put(img, cam, lily, lerp(c0[0], ride[0], e), lerp(c0[1], ride[1], e) - 36 * math.sin(math.pi * s), pl, lface,
                 deg=44 * math.sin(math.pi * s), t=t)
    else:                                              # piggyback
        pl = _pose(lean=0.16, la=[1.1, 0.9], lb=[0.3, 0.1], aa=[1.35, 1.5], ab=[1.6, 1.8])
        _hip_put(img, cam, lily, ride[0], ride[1] + 2 * math.sin(t * math.pi * 3), pl, 'happy', t=t)
    put(img, cam, hero, x, gy, ph, hface, t=t)
    return dict(hero=ph, lily=pl)


# =============================================================== falls
def stumble(t, u):
    """Stumble: u 0..1, legs scrabble, lean grows, arms windmill."""
    p = walk_steady(t, 2.4, 0.5, 0.1); e = sm(0.05, 0.95, u); w = math.sin(t * 15)
    p['lean'] = lerp(0.1, 0.72, e); p['tilt'] = -0.15 * e
    p['aa'] = [-1.6 + 0.5 * w, 1.9 - 0.5 * w]; p['ab'] = [-2.0 + 0.5 * w, 2.3 - 0.5 * w]; p['sweat'] = 1
    return p


def fall_forward(img, cam, x, gy, u, t, who=None, face='scared', stumble_part=0.45, **over):
    """STUMBLE-FALL, u 0..1: first a stumble (legs still walking!), then he tips over forward about his toes and lies on the
    road. Works for anyone (who = cast name/kwargs; hero default). Ends lying with head toward +x (flip=True for -x)."""
    who = who or HERO_28; s = spec(who)['s']
    if u < stumble_part: p = stumble(t, u / stumble_part); deg = 0.0
    else:
        e = eo((u - stumble_part) / (1 - stumble_part)); deg = -88 * e
        p = walk_steady(t, 2.2, 0.4, 0.2); p['aa'] = [-2.4 + 1.0 * e, 2.6 - 0.4 * e]; p['ab'] = [-2.6 + 1.0 * e, 2.9 - 0.4 * e]; p['tilt'] = -0.2
    ground = deg / -88.0
    if ground > 0.5: shadow(img, cam, x + 70 * s, gy + 3, 90 * s * ground, 10)
    return put(img, cam, who, x, gy - 14 * s * (deg / -88.0), p, face, deg=deg, pivot=(x + 16 * s, gy), t=t, **over)


def lily_tuck_reach(u):
    """Lily's fall pose: back to the ground, knees tucked, arms reaching toward the hero. u 0..1 = how far tucked."""
    e = eo(u)
    return _pose(lean=lerp(0.05, 0.1, e), tilt=-0.1 * e, la=[lerp(0.1, 1.45, e), lerp(0.0, 1.25, e)],
                 lb=[lerp(0.1, 0.1, e), lerp(0.0, -0.15, e)], aa=[lerp(0.2, 2.5, e), lerp(0.3, 2.3, e)],
                 ab=[lerp(0.3, 2.8, e), lerp(0.4, 2.6, e)])


def lily_fall(img, cam, x, y, u, t, lily=None, flip=False, face='scared'):
    """Lily falls off the stage, u 0..1: turns her back to the fall, tucks her knees, reaches for him. (x, y) = her HIP in
    world coords (move it down yourself). flip=False: she faces right (reaching toward +x)."""
    lily = lily or LILY_16
    p = lily_tuck_reach(sm(0.0, 0.5, u))
    deg = lerp(6, 66, eo(u)) * (-1 if flip else 1)
    return _hip_put(img, cam, lily, x, y, p, face, deg=deg, flip=flip, t=t)


# =============================================================== registry + contact sheet
POSES = dict(walk_steady=walk_steady, sleep_walk=sleep_walk, washing_machine=washing_machine, limp=limp, wobble=wobble,
             feet_together=feet_together, lily_run=lily_run, open_arms=open_arms, hand_up=hand_up,
             hand_to_pocket=hand_to_pocket, palm_out=palm_out, catch_blind=catch_blind, stumble=stumble,
             lily_tuck_reach=lily_tuck_reach)
DRAWERS = dict(spin_fig=spin_fig, jump_catch=jump_catch, hug=hug, pair_walk=pair_walk, fall_forward=fall_forward,
               lily_fall=lily_fall)


def _cell(fn, label, w=213, h=180):
    begin_frame()
    img = grad_img(H, W, (240, 234, 228), (212, 206, 198)); cam = Cam(1.0, W / 2, H / 2)
    cv2.line(img, (0, GY), (W, GY), (186, 180, 170), 2, cv2.LINE_AA)
    shadow(img, cam, 640, GY + 2, 40, 6)
    fn(img, cam)
    crop = img[GY - 252:GY + 38, 640 - 172:640 + 172]
    crop = cv2.resize(crop, (w, h), interpolation=cv2.INTER_AREA)
    cv2.putText(crop, label, (6, h - 6), cv2.FONT_HERSHEY_SIMPLEX, 0.4, (40, 40, 48), 1, cv2.LINE_AA)
    return crop


def contact_sheet(path=None):
    H0, L9, L6, L16, L10 = HERO_18W, LILY_9, LILY_6, LILY_16, LILY_10
    t = 0.37
    cells = [
        ('walk_steady', lambda i, c: put(i, c, H0, 640, GY, walk_steady(t), 'worry', t=t)),
        ("walk arms='eat'", lambda i, c: put(i, c, H0, 640, GY, walk_steady(t, arms='eat'), 'worry', t=t)),
        ("walk arms='sign'", lambda i, c: put(i, c, H0, 640, GY, walk_steady(t, arms='sign'), 'worry', t=t)),
        ('sleep_walk', lambda i, c: put(i, c, H0, 640, GY, sleep_walk(t), 'calm', t=t)),
        ('washing_machine (0.10)', lambda i, c: spin_fig(i, c, 640, GY, 0.10, 0.7, **H0)),
        ('washing_machine (0.55)', lambda i, c: spin_fig(i, c, 640, GY, 0.55, 0.7, **H0)),
        ('jump_catch u=.45', lambda i, c: jump_catch(i, c, 660, GY, 0.45, t)),
        ('jump_catch u=.70', lambda i, c: jump_catch(i, c, 660, GY, 0.70, t)),
        ('jump_catch u=.95', lambda i, c: jump_catch(i, c, 660, GY, 0.95, t)),
        ('open_arms (Lily 6)', lambda i, c: put(i, c, L6, 640, GY, open_arms(t), 'happy', t=t)),
        ('hug u=.5', lambda i, c: hug(i, c, 560, GY, 0.5, t)),
        ('hug u=1', lambda i, c: hug(i, c, 560, GY, 1.0, t)),
        ('pair_walk Lily 6', lambda i, c: pair_walk(i, c, 570, GY, t, lily=L6)),
        ('pair_walk Lily 9 x2', lambda i, c: pair_walk(i, c, 570, GY, t, lily=L9, ratio=2.0)),
        ('hand_up (Not tonight)', lambda i, c: put(i, c, L16, 640, GY, hand_up(1.0), 'worry', t=t)),
        ('hand_to_pocket', lambda i, c: put(i, c, L16, 640, GY, hand_to_pocket(0.9), 'worry', t=t)),
        ('palm_out (hero)', lambda i, c: put(i, c, HERO_28, 640, GY, palm_out(1.0), 'worry', t=t)),
        ('limp', lambda i, c: put(i, c, HERO_28, 640, GY, limp(t), 'strain', t=t)),
        ('stumble u=.35', lambda i, c: fall_forward(i, c, 600, GY, 0.35, t)),
        ('fall_forward u=1', lambda i, c: fall_forward(i, c, 470, GY, 1.0, t)),
        ('catch_blind', lambda i, c: put(i, c, H0, 640, GY, catch_blind(t), 'worry', t=t)),
        ('lily_fall u=.7', lambda i, c: lily_fall(i, c, 600, GY - 90, 0.7, t)),
        ('wobble', lambda i, c: put(i, c, HERO_28, 640, GY, wobble(t), 'scared', t=t)),
        ('feet_together', lambda i, c: put(i, c, HERO_28, 640, GY, feet_together(t, 0.3, held=True), 'calm', t=t)),
    ]
    tiles = [_cell(lambda i, c, f=f: f(i, c), lb) for lb, f in cells]
    rows = [np.hstack(tiles[r * 6:(r + 1) * 6]) for r in range(4)]
    sheet = np.vstack(rows)
    path = path or os.path.join(HERE, 'references', 'poses-test.png')
    cv2.imwrite(path, sheet)
    return path


if __name__ == '__main__':
    print(contact_sheet())
