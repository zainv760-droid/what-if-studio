"""p02: "Hour ten" -> the mailbox -> rope + oak + ring -> calories, sandwiches -> march fracture. 37 shots cut on words.json.
Hero 18 (HERO_18W, anklet on, legs never stop) / Lily 6 (LILY_6). Shots 1-6 coded; 7-37 are labelled placeholders (steps 5-9)."""
import sys, os, json, math
HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, os.path.dirname(os.path.dirname(HERE)))
from engine.shots import *
from engine.extra.cast import *
from engine.extra.poses import *
from engine.extra.props import *
from engine.extra.envs import *
from engine.extra.story_props import *

HERE = os.path.dirname(os.path.abspath(__file__))   # engine star-imports overwrite HERE, set it again
TOTAL = json.load(open(os.path.join(HERE, 'meta.json')))['duration']
WORDS = json.load(open(os.path.join(HERE, 'words.json')))

# ---------------------------------------------------------------- helpers
def bg(c, env, cam, dark=1.0, off=0.0):
    return background(cam, env, off * .2, off * .5, off, dark=dark, flick=c.flick)

def hero(c, img, cam, x, p=None, face='strain', flip=False, s=None, sh=True):
    """HERO_18W (anklet on); legs never stop. s = scale override for far shots."""
    who = spec(HERO_18W, s=s) if s else HERO_18W
    if sh:
        shadow(img, cam, x, GY + 2, 52 * (s or 1), 8 * (s or 1))
    return put(img, cam, who, x, GY, p or walk_steady(c.t), face, flip=flip, t=c.t)

def lily(c, img, cam, x, p=None, face='worry', flip=True, s=None, sh=True):
    who = spec(LILY_6, s=s) if s else LILY_6
    if sh:
        shadow(img, cam, x, GY + 2, 40 * (s or .62) / .62, 7)
    return put(img, cam, who, x, GY, p or open_arms(c.t, run=False), face, flip=flip, t=c.t)

def footprints(img, cam, pts, col=(40, 48, 66), r=15):
    """pts = [(x, y)] world points; small oval prints (alternating left/right)."""
    for i, (x, y) in enumerate(pts):
        dy = 5 if i % 2 else -5
        q = cam.p(x, y + dy)
        cv2.ellipse(img, (int(q[0]), int(q[1])), (max(3, int(r * cam.z)), max(2, int(r * .5 * cam.z))),
                    0, 0, 360, col, -1, cv2.LINE_AA)

def arc_pts(a0, a1, n, x0=140, x1=1140, y0=GY + 34, bulge=90):
    """footprints on a lazy half-circle: runs left->right and curves back (bulge = how far it swings down/up)."""
    out = []
    for k in range(n):
        a = lerp(a0, a1, k / max(1, n - 1))
        out.append((x0 + (x1 - x0) * a, y0 - bulge * math.sin(math.pi * a) * .55))
    return out

# ---------------------------------------------------------------- 1-6: the slow turn, her arms still open
def s01(c):   # 0.0-1.5 You walk past her.
    cam = c.cam(z=(1.0, 1.08), cx=(640, 700), cy=(470, 465))
    img = bg(c, 'lawn_ring_day', cam)
    x = 300 + 600 * c.u
    lily(c, img, cam, 760, flip=(x < 760))
    hero(c, img, cam, x, face='strain')
    return img

def s02(c):   # 1.5-3.5 only a few degrees of turn, legs still marching
    cam = c.cam(z=(1.6, 1.8), cx=(640, 650), cy=(478, 478))
    img = bg(c, 'street_am', cam, off=c.lt * 8)
    lean = .12 - .20 * sm(.2, 1.9, c.lt)
    p = walk_steady(c.t, lean=lean)
    p['tilt'] = -.10 * sm(.2, 1.9, c.lt)
    hero(c, img, cam, 640 + 12 * math.sin(c.lt * 1.6), p=p, face='strain', flip=(c.lt > 1.2))
    return img

def s03(c):   # 3.5-5.0 wide, lazy: tiny hero, the arc starts to print itself
    cam = Cam(1.0, W / 2, H / 2)
    img = walk_land(c.lt, season=1.0, tod=.25)
    n = 6 + int(16 * c.u)
    pts = arc_pts(0, .5 * (.25 + .75 * c.u) / 1.0, n, x0=140, x1=1140, bulge=110)
    footprints(img, cam, pts[:-1], r=16)
    hx, hy = pts[-1]
    hero(c, img, cam, hx, face='strain', s=.5)
    return img

def s04(c):   # 5.0-6.0 pull back: the arc swings right round the garden
    cam = c.cam(z=(1.45, .95), cx=(640, 640), cy=(480, 450))
    img = bg(c, 'garden', cam)
    pts = arc_pts(0, 1.0, 34, x0=180, x1=1100, bulge=170)
    k = 18 + int(16 * sm(0, .9, c.lt))
    footprints(img, cam, pts[:k - 1], col=(70, 112, 150), r=15)
    hx, hy = pts[k - 1]
    hero(c, img, cam, hx, face='strain', flip=True, s=.8)
    return img

def s05(c):   # 6.0-7.5 he comes back around; Lily is tiny and has not moved
    cam = c.cam(z=(1.05, 1.15), cx=(760, 560), cy=(470, 465))
    img = bg(c, 'porch_side', cam, off=c.lt * 6)
    lily(c, img, cam, 380, s=.42, flip=False)
    hero(c, img, cam, 1320 - 520 * c.u, face='strain', flip=True)
    return img

def s06(c):   # 7.5-9.4 her arms are still open: close, trembling, a leaf lands
    cam = c.cam(z=(2.1, 2.3), cx=(640, 650), cy=(GY - 85, GY - 100))
    img = bg(c, 'yard', cam)
    p = open_arms(c.t, run=False)
    w = .05 * math.sin(c.lt * 17)
    p['aa'] = [p['aa'][0] + w, p['aa'][1] - w]
    info = lily(c, img, cam, 640, p=p, face='worry', flip=True)
    k = sm(.2, 1.5, c.lt); ly = lerp(GY - 470, GY - 98, k); lx = 590 + 26 * (1 - k) * math.sin(c.lt * 5)
    q = cam.p(lx, ly)
    cv2.ellipse(img, (int(q[0]), int(q[1])), (int(14 * cam.z), int(6 * cam.z)),
                25 + 40 * math.sin(c.lt * 4), 0, 360, (40, 120, 70), -1, cv2.LINE_AA)
    return img

# ---------------------------------------------------------------- 7-12 (step 5)
import importlib.util as _ilu
_sp = _ilu.spec_from_file_location('p02_props', os.path.join(HERE, 'props.py'))
p02_props = _ilu.module_from_spec(_sp); _sp.loader.exec_module(p02_props)
fingers = p02_props.fingers

def blur_fg(img, draw, k=41):
    """draw(img2) paints a foreground on a copy; it is blurred and composited (out-of-focus passer-by)."""
    fg = img.copy(); draw(fg)
    m = (cv2.absdiff(fg, img).sum(axis=2) > 0).astype(np.float32)
    m = cv2.GaussianBlur(m, (k, k), 0)[..., None]
    fgb = cv2.GaussianBlur(fg, (k, k), 0).astype(np.float32)
    return (img.astype(np.float32) * (1 - m) + fgb * m).astype(np.uint8)

def s07(c):   # 9.4-11.6 "When are you going to stop and hug me?" Lily's face, his legs blur through
    cam = c.cam(z=(2.7, 2.95), cx=(640, 650), cy=(GY - 100, GY - 108))
    img = bg(c, 'lawn_ring_day', cam)
    p = open_arms(c.t, run=False)
    p['tilt'] = -.05 + .03 * math.sin(c.lt * 9)   # head bobs with each word
    lily(c, img, cam, 640, p=p, face='worry', flip=True)
    k = sm(.9, 2.0, c.lt)
    cam3 = Cam(3.2, 640, GY - 70)
    def fg(im):
        hero(c, im, cam3, 380 + 520 * k, sh=False, face='strain')
    return blur_fg(img, fg) if 0 < k < 1 else img

def s08(c):   # 11.6-13.1 "Ten years, Lil." he walks on, head turned down to her
    cam = c.cam(z=(1.25, 1.4), cx=(660, 700), cy=(450, 445))
    img = bg(c, 'porch', cam, off=c.lt * 40)
    lily(c, img, cam, 900, flip=True, face='worry', p=pose_stand(c.t))
    p = walk_steady(c.t, lean=.06)
    p['tilt'] = .20
    hero(c, img, cam, 560 + 40 * c.u, p=p, face='worry')
    chip(c, '10 YEARS', pos=(640, 110), size=92, anim='pop', t0=0.2)
    return img

def s09(c):   # 13.1-14.6 she counts on her fingers: 1..10, faster each time
    cam = c.cam(z=(1.0, 1.06), cx=(640, 640), cy=(400, 400))
    img = bg(c, 'garden', cam)
    cv2.GaussianBlur(img, (0, 0), 14, dst=img)
    img[:] = (img * .72).astype(np.uint8)
    ticks = [.10 + .115 * k for k in range(10)]
    n = sum(1 for tk in ticks if c.lt >= tk)
    fingers(img, cam, 640, 440, n, s=1.55, t=c.t)
    for k, tk in enumerate(ticks, 1):
        nxt = ticks[k] if k < 10 else c.dur
        chip(c, str(k), pos=(640, 150), size=120, anim='pop', t0=tk, t1=nxt)
    return img

def s10(c):   # 14.6-16.0 she runs out of fingers: hands up, stares, shoulders sag
    cam = c.cam(z=(2.3, 2.2), cx=(640, 640), cy=(GY - 85, GY - 85))
    img = bg(c, 'street_am', cam)
    k = sm(.75, 1.3, c.lt)
    p = pose_stand(c.t, lerp(.03, .16, k))
    a = lerp(1.85, .25, k)
    p['aa'] = [a, a + .1]; p['ab'] = [a + .35, a + .4]
    p['tilt'] = lerp(0, .24, k)
    lily(c, img, cam, 640, p=p, face='worry', flip=False)
    return img

def s11(c):   # 16.0-17.3 Hour ten: small hero, new road
    cam = c.cam(z=(1.0, 1.12), cx=(640, 660), cy=(470, 465))
    img = bg(c, 'city_street_day', cam, off=c.lt * 110)
    hero(c, img, cam, 520 + 60 * c.u, face='strain')
    chip(c, 'HOUR 10', pos=(640, 100), size=96, anim='pop', t0=0.12)
    return img

def s12(c):   # 17.3-18.9 socks wet: a dark stain creeps up from both ankles
    cam = c.cam(z=(2.6, 2.9), cx=(640, 650), cy=(GY - 70, GY - 70))
    img = bg(c, 'bridge_day', cam, off=c.lt * 70)
    info = hero(c, img, cam, 640, p=walk_steady(c.t), face='strain')
    k = sm(.1, 1.3, c.lt)
    for a in info['ankles']:
        q = cam.p(a[0], a[1] - 12 - 8 * k)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(10 * cam.z), int((5 + 10 * k) * cam.z)),
                    0, 0, 360, (88, 76, 62), -1, cv2.LINE_AA)
        img[:] = cv2.addWeighted(ov, .7, img, .3, 0)
    return img

# ---------------------------------------------------------------- 13-18 (step 6)
RED = (45, 40, 175)          # BGR blood-red

def s13(c):                    # 18.9-20.4 "and it is not water." red drops + red footprints on the asphalt
    cam = c.cam(z=(2.8, 3.0), cx=(640, 640), cy=(GY - 45, GY - 45))
    img = bg(c, 'highway', cam, off=c.lt * 120)
    SP = 120.0                                        # ground speed (world px/s) = floor scroll
    for k in range(8):                                # a red print every step, sliding left with the road
        tk = .10 + .27 * k
        if c.lt < tk: continue
        x = 640 - SP * (c.lt - tk) + (30 if k % 2 else -30)
        q = cam.p(x, GY + 8 + (6 if k % 2 else -4))
        a = sm(0, .12, c.lt - tk)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(34 * cam.z), int(8 * cam.z)), 0, 0, 360, RED, -1, cv2.LINE_AA)
        img[:] = cv2.addWeighted(ov, .85 * a, img, 1 - .85 * a, 0)
    info = hero(c, img, cam, 640, p=walk_steady(c.t), face='strain')
    for j in range(4):                                # drops falling off the ankles
        ph = (c.lt * 2.2 + j / 4) % 1
        for a in info['ankles']:
            x = a[0] + 6 + 22 * ph * (1 if j % 2 else -1) * .3
            y = lerp(a[1] - 4, GY + 4, ph * ph)
            q = cam.p(x, y)
            cv2.circle(img, (int(q[0]), int(q[1])), max(2, int((5 - 2 * ph) * cam.z)), RED, -1, cv2.LINE_AA)
    c.fx['red'] = .06 + .05 * math.sin(c.lt * 9) ** 2
    return img

def s14(c):                    # 20.4-22.35 blisters burst on both heels, close + shake
    cam = c.cam(z=(1.0, 1.06), cx=(640, 640), cy=(400, 400), shake=5)
    img = bg(c, 'desert_day', cam, off=c.lt * 50)
    cv2.GaussianBlur(img, (0, 0), 9, dst=img)
    heels(img, cam, 640, 420 + 6 * math.sin(c.lt * 7), s=2.3, state='wet', t=c.t)
    for tb, bx, by in ((.45, 738, 440), (.95, 390, 495)):   # the two bursts: white pop ring + red spray
        d = c.lt - tb
        if 0 <= d < .45:
            q = (bx, by); r = int(14 + 90 * d)
            ov = img.copy()
            cv2.circle(ov, (int(q[0]), int(q[1])), r, (240, 240, 250), 5, cv2.LINE_AA)
            for a in range(0, 360, 45):
                dx, dy = math.cos(math.radians(a)), math.sin(math.radians(a))
                cv2.circle(ov, (int(q[0] + dx * r * 1.4), int(q[1] + dy * r * 1.4)),
                           max(2, int(7 * (1 - d / .45))), RED, -1, cv2.LINE_AA)
            al = 1 - d / .45
            img[:] = cv2.addWeighted(ov, al, img, 1 - al, 0)
    dust(img, c.t, 1.0, (150, 175, 205))
    return img

def s15(c):                    # 22.35-23.9 Hour thirty: he shrinks toward the low sun
    cam = c.cam(z=(1.0, .92), cx=(640, 640), cy=(470, 450))
    img = bg(c, 'sunset_hill_road', cam, off=c.lt * 25)
    sc = lerp(1.0, .5, eo(c.u)); x = 470 + 330 * c.u; gy = GY - 30 * c.u
    who = spec(HERO_18W, s=sc)
    shadow(img, cam, x, gy + 2, 52 * sc, 8 * sc)
    put(img, cam, who, x, gy, walk_steady(c.t), 'strain', t=c.t)
    chip(c, 'HOUR 30', pos=(640, 100), size=96, anim='pop', t0=0.12)
    return img

def s16(c):                    # 23.9-25.3 he lies down to sleep; his legs keep walking
    cam = c.cam(z=(1.0, 1.25), cx=(640, 700), cy=(400, 450))
    img = bg(c, 'night_field', cam, dark=.7)
    u = sm(0, 1.0, c.lt)
    fall_forward(img, cam, 560, GY, u, c.t, who=HERO_18W, face='calm')
    return img

def s17(c):                    # 25.3-27.4 eyes close, chin drops: head sinks onto his chest
    cam = c.cam(z=(3.0, 3.3), cx=(640, 650), cy=(GY - 150, GY - 140))
    img = bg(c, 'night_town', cam, dark=.75, off=c.lt * 6)
    d = .10 + .60 * sm(.3, 1.9, c.lt)
    info = hero(c, img, cam, 640, p=sleep_walk(c.t, droop=d), face='calm', sh=False)
    if c.lt > .55:             # lids slide shut: cover the eye dots, draw closed arcs
        hc = info['hc']; HR = 20.0
        for ex in ((hc[0] + HR * .22, hc[1] - HR * .08), (hc[0] + HR * .68, hc[1] - HR * .08)):
            q = cam.p(*ex)
            cv2.circle(img, (int(q[0]), int(q[1])), int(5.5 * cam.z), (238, 238, 242), -1, cv2.LINE_AA)
            cv2.ellipse(img, (int(q[0]), int(q[1]) - int(1.5 * cam.z)),
                        (int(4.5 * cam.z), int(2.6 * cam.z)), 0, 20, 160, INK,
                        max(2, int(1.9 * cam.z)), cv2.LINE_AA)
    return img

def s18(c):                    # 27.4-29.4 legs march alone; the mailboxes come closer
    cam = c.cam(z=(2.4, 2.6), cx=(640, 640), cy=(GY - 70, GY - 70))
    img = bg(c, 'night_street', cam, dark=.8, off=c.lt * 150)
    for mx in (1010, 1520):
        mailbox(img, cam, mx - 150 * c.lt, GY)
    p = sleep_walk(c.t, droop=.7)
    hero(c, img, cam, 640, p=p, face='calm')
    return img

# ---------------------------------------------------------------- 19-24 (step 7)
ROPE_C = (96, 158, 204)      # BGR rope colour (same as props.rope)
OAK_X = 930                  # trunk of the lawn_ring_* oak (world x)

def coil(img, cam, x, y, s=1.0):
    """a coiled rope lying on the floor (concentric flat ellipses)."""
    for k in range(5):
        r = (74 - 11 * k) * s
        q = cam.p(x, y)
        cv2.ellipse(img, (int(q[0]), int(q[1])), (int(r * cam.z), int(r * .26 * cam.z)), 0, 0, 360, INK, max(3, int(8 * cam.z * s)), cv2.LINE_AA)
        cv2.ellipse(img, (int(q[0]), int(q[1])), (int(r * cam.z), int(r * .26 * cam.z)), 0, 0, 360, ROPE_C, max(2, int(5 * cam.z * s)), cv2.LINE_AA)

def s19(c):                    # 29.4-31.2 straight into a mailbox (hit on the word "mailbox", lt ~1.05)
    HIT = 1.05
    cam = c.cam(z=(1.0, 1.2), cx=(620, 700), cy=(470, 450), shake=16 * max(0, 1 - max(0, c.lt - HIT) / .3) * (c.lt > HIT))
    img = bg(c, 'mailbox_street', cam, dark=.6)
    mailbox(img, cam, 760, GY, hit=c.lt - HIT)
    x = 300 + 410 * min(c.lt, HIT) / HIT + 22 * max(0, c.lt - HIT)
    p = sleep_walk(c.t) if c.lt < HIT else walk_steady(c.t, lean=.22, arms='hang')
    hero(c, img, cam, x, p=p, face='calm' if c.lt < HIT else 'scared')
    if c.lt > HIT:
        c.fx['flash'] = .35 * max(0, 1 - (c.lt - HIT) / .1)
    return img

def s20(c):                    # 31.2-32.5 So your dad ties... Dad bends over the rope coil, hero marches beside him
    cam = c.cam(z=(1.0, 1.2), cx=(640, 700), cy=(470, 450))
    img = bg(c, 'dad_garage', cam, off=c.lt * 14)
    coil(img, cam, 640, GY + 8)
    shadow(img, cam, 520, GY + 2, 54, 8)
    p = pose_stand(c.t, .38); p['tilt'] = .12
    arm_to(p, 1, 520, GY, 1.02, (610, GY - 8)); arm_to(p, 0, 520, GY, 1.02, (650, GY - 8))
    put(img, cam, 'DAD', 520, GY, p, 'calm', t=c.t)
    hero(c, img, cam, 880, p=sleep_walk(c.t, droop=.35), face='calm')
    return img

def s21(c):                    # 32.5-34.1 the rope goes round his waist, Dad pulls the knot tight
    cam = c.cam(z=(2.4, 2.6), cx=(650, 660), cy=(GY - 110, GY - 110))
    img = bg(c, 'yard', cam, off=c.lt * 20)
    info = hero(c, img, cam, 700, p=walk_steady(c.t, lean=.06), face='calm')
    hx, hy = info['hip']
    pull = sm(.6, 1.0, c.lt)
    for k in range(3):          # three turns round the waist
        q = cam.p(hx + 4, hy + 6 - 6 * k)
        cv2.ellipse(img, (int(q[0]), int(q[1])), (int(28 * cam.z), int(9 * cam.z)), 0, 0, 360, INK, max(3, int(9 * cam.z)), cv2.LINE_AA)
        cv2.ellipse(img, (int(q[0]), int(q[1])), (int(28 * cam.z), int(9 * cam.z)), 0, 0, 360, ROPE_C, max(2, int(5.5 * cam.z)), cv2.LINE_AA)
    rope(img, cam, (hx - 26, hy + 2), (hx - 560, GY - 40), sag=26, t=c.t)
    dp = pose_stand(c.t, .12 + .06 * pull)
    arm_to(dp, 1, 590, GY, 1.02, (hx - 28 - 8 * pull, hy + 2)); arm_to(dp, 0, 590, GY, 1.02, (hx - 20, hy + 8))
    shadow(img, cam, 590, GY + 2, 54, 8)
    put(img, cam, 'DAD', 590, GY, dp, 'strain', t=c.t)
    q = cam.p(hx - 26, hy + 2); k = 1 + .5 * math.sin(math.pi * clamp((c.lt - .75) / .3))
    cv2.circle(img, (int(q[0]), int(q[1])), int(9 * cam.z * k), INK, -1, cv2.LINE_AA)
    cv2.circle(img, (int(q[0]), int(q[1])), int(6.5 * cam.z * k), ROPE_C, -1, cv2.LINE_AA)
    return img

def s22(c):                    # 34.1-35.6 rope runs from his waist to the old oak, camera tilts up the tree
    cam = c.cam(z=(1.0, 1.12), cx=(700, 760), cy=(520, 400))
    img = bg(c, 'lawn_ring_day', cam)
    x = 480 + 60 * c.u
    info = hero(c, img, cam, x, p=walk_steady(c.t, lean=.06), face='calm')
    rope(img, cam, info['hip'], (OAK_X - 40, GY - 105), sag=14, t=c.t)
    return img

def s23(c):                    # 35.6-37.8 asleep, he walks circles round the oak under Lily's lit window
    cam = c.cam(z=(1.35, .9), cx=(760, 700), cy=(480, 400))
    img = bg(c, 'lawn_ring_night', cam)
    ang = c.t * 1.3
    x = OAK_X + 340 * math.cos(ang); d = math.sin(ang)   # d>0 = passing in front, moving left
    gy = GY + 14 * d; sc = 1 + .05 * d
    who = spec(HERO_18W, s=sc)
    shadow(img, cam, x, gy + 2, 52 * sc, 8 * sc)
    info = put(img, cam, who, x, gy, sleep_walk(c.t), 'calm', flip=(d > 0), t=c.t)
    rope(img, cam, info['hip'], (OAK_X, GY - 105), sag=6, t=c.t)
    return img

def s24(c):                    # 37.8-39.3 the grass browns under every step; the oak's ring creeps in
    cam = c.cam(z=(2.2, 2.4), cx=(640, 700), cy=(GY - 70, GY - 70))
    img = bg(c, 'garden', cam, off=c.lt * 40)
    dk = lerp(0, .5, c.u)
    oak(img, cam, 960, GY, dead=dk, ring=True, t=c.t)
    for k in range(7):          # a dead patch left behind each footfall
        tk = .05 + .2 * k
        if c.lt < tk: continue
        q = cam.p(640 - 40 * (c.lt - tk) - 40 * k + 130 * (k % 2), GY + 12 + 8 * (k % 2))
        a = sm(0, .25, c.lt - tk)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(55 * cam.z), int(12 * cam.z)), 0, 0, 360, (92, 140, 176), -1, cv2.LINE_AA)
        img[:] = cv2.addWeighted(ov, .8 * a, img, 1 - .8 * a, 0)
    info = hero(c, img, cam, 640, p=sleep_walk(c.t, droop=.5), face='calm')
    rope(img, cam, info['hip'], (960, GY - 105), sag=10, t=c.t)
    return img

# ---------------------------------------------------------------- 25-30 (step 8)
PAPER = (232, 240, 246); GOLD_C = (60, 190, 245)
RED_C = (45, 40, 190)

def silhouette(img, draw, col=(34, 30, 40), a=.92):
    """draw(img2) paints a figure on a copy; the figure becomes a flat dark shape (shadow passing a window)."""
    fg = img.copy(); draw(fg)
    m = (cv2.absdiff(fg, img).sum(axis=2) > 0)
    img[m] = (img[m] * (1 - a) + np.array(col, np.float32) * a).astype(np.uint8)

def wall_calendar(img, cam, cx, cy, w, marks=0, circle=0.0):
    """paper wall calendar (no text): header band, 4x7 grid; marks = days crossed off with a red X; circle 0..1 = red ring slapped on the next day."""
    o = X(cam, cx, cy, w / 300.0)
    o.rect(img, -150, -120, 150, 120, PAPER, 3)
    o.rect(img, -150, -120, 150, -88, (60, 60, 200), 3)
    for r in range(4):
        for k in range(7):
            x0 = -136 + k * 39; y0 = -76 + r * 48
            o.rect(img, x0, y0, x0 + 34, y0 + 42, (250, 252, 255), 1.6)
    for d in range(marks):
        x0 = -136 + d * 39; y0 = -76
        o.line(img, (x0 + 4, y0 + 4), (x0 + 30, y0 + 38), 4, RED_C)
        o.line(img, (x0 + 30, y0 + 4), (x0 + 4, y0 + 38), 4, RED_C)
    if circle > 0:
        x0 = -136 + marks * 39 + 17; y0 = -76 + 21
        k = sm(0, 1, circle); r = lerp(70, 27, eo(k))
        q = cam.p(cx + x0 * (w / 300.0), cy + y0 * (w / 300.0))
        a = min(1, circle * 3)
        ov = img.copy()
        cv2.ellipse(ov, (int(q[0]), int(q[1])), (int(r * w / 300.0 * cam.z), int((r * .86) * w / 300.0 * cam.z)), -12, 0, int(360 * min(1, circle * 1.6)),
                    (40, 36, 215), max(3, int(9 * w / 300.0 * cam.z)), cv2.LINE_AA)
        img[:] = cv2.addWeighted(ov, a, img, 1 - a, 0)

def heat_glow(img, cam, info, k=1.0, t=0.0):
    """orange heat aura around the whole body + a wobbling shimmer of the air above it."""
    hip = info['hip']; hc = info['hc']
    cx, cy = cam.p((hip[0] + hc[0]) / 2, (hip[1] + hc[1]) / 2 + 20)
    Hh, Ww = img.shape[:2]
    yy, xx = np.mgrid[0:Hh, 0:Ww].astype(np.float32)
    rx, ry = 150 * cam.z, 270 * cam.z
    d = np.sqrt(((xx - cx) / rx) ** 2 + ((yy - cy) / ry) ** 2)
    g = np.clip(1 - d, 0, 1) ** 1.6 * (.8 + .2 * math.sin(t * 9)) * k
    add = np.zeros_like(img, np.float32)
    add[..., 2] = 255 * g * .9; add[..., 1] = 140 * g * .8; add[..., 0] = 30 * g * .5
    out = np.clip(img.astype(np.float32) + add * .75, 0, 255)
    m = np.clip(1 - d / 1.5, 0, 1) * k
    mapx = xx + 7 * m * np.sin(yy * .09 + t * 14)
    out = cv2.remap(out.astype(np.uint8), mapx.astype(np.float32), yy, cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)
    img[:] = out

def crumbs(img, cam, src, lt, t0, n=10, seed=3):
    """little bread crumbs flying off the mouth and dropping."""
    r = np.random.default_rng(seed)
    for j in range(n):
        tj = t0 + .09 * j
        if lt < tj: continue
        d = lt - tj
        vx = r.uniform(-90, 140); vy = r.uniform(-150, -40)
        x = src[0] + vx * d; y = src[1] + vy * d + 520 * d * d
        if y > GY + 8: continue
        q = cam.p(x, y)
        cv2.circle(img, (int(q[0]), int(q[1])), max(3, int(6 * cam.z)), (150, 200, 235), -1, cv2.LINE_AA)

def plate_stack(img, cam, cx, cy, n=3, s=1.0, t=0.0):
    """tower of huge plates piled with food, held in front of the hero (cx, cy = bottom plate centre)."""
    o = X(cam, cx, cy, s)
    for k in range(n):
        y = -k * 46
        o.poly(img, ell(0, y, 92, 16), (236, 236, 232), 3)
        o.poly(img, ell(0, y - 2, 70, 10), (210, 214, 222), 1.6)
        o.poly(img, [(-58, y - 4), (-44, y - 36), (-16, y - 46), (14, y - 40), (46, y - 44), (58, y - 4)] + ell(0, y - 4, 58, 9, 0, 180)[::-1], (70, 130, 220) if k != 1 else (96, 160, 120), 2.4)
        for dx in (-30, 6, 34): o.circ(img, (dx, y - 36), 9, (60, 190, 245) if k != 1 else (60, 60, 200), 1.6)

def s25(c):                    # 39.3-40.65 perfect ring: high wide pull-up, tiny hero circles inside the dead ring
    cam = c.cam(z=(1.15, .82), cx=(760, 700), cy=(470, 380))
    img = bg(c, 'lawn_ring_dusk', cam)
    ang = c.t * 1.3 + 1.0
    x = OAK_X + 330 * math.cos(ang); d = math.sin(ang)
    gy = GY + 14 * d; sc = .8 + .05 * d
    who = spec(HERO_18W, s=sc)
    shadow(img, cam, x, gy + 2, 52 * sc, 8 * sc)
    info = put(img, cam, who, x, gy, sleep_walk(c.t, droop=.5), 'calm', flip=(d > 0), t=c.t)
    rope(img, cam, info['hip'], (OAK_X, GY - 105), sag=6, t=c.t)
    return img

def s26(c):                    # 40.65-41.5 DAY 3: calendar, red circle slaps day 3, his shadow walks past the window
    cam = c.cam(z=(1.0, 1.08), cx=(640, 640), cy=(380, 380))
    img = bg(c, 'living_room', cam, dark=.9)
    wall_calendar(img, cam, 600, 345, 300, marks=2, circle=clamp((c.lt - .22) / .35))
    def fig(im):
        hero(c, im, cam, 1500 - 1000 * c.u, p=walk_steady(c.t), face='strain', flip=True, sh=False)
    silhouette(img, fig)
    if .22 < c.lt < .30: c.fx['flash'] = .30 * (1 - (c.lt - .22) / .08)
    chip(c, 'DAY 3', pos=(640, 108), size=104, anim='pop', t0=.10)
    return img

def s27(c):                    # 41.5-43.4 six thousand: he walks wrapped in a heat glow
    cam = c.cam(z=(2.2, 2.35), cx=(640, 650), cy=(GY - 120, GY - 125), shake=3)
    img = bg(c, 'street_am', cam, off=c.lt * 60)
    info = hero(c, img, cam, 640, p=walk_steady(c.t), face='strain')
    heat_glow(img, cam, info, k=sm(0, .8, c.lt), t=c.t)
    chip(c, '6,000', pos=(640, 92), size=150, col=(255, 218, 50), anim='pop', t0=.95)
    return img

def s28(c):                    # 43.4-44.5 calories a day: he eats on the move, crumbs fly
    hx = 260 + 620 * c.u
    cam = c.cam(z=(1.5, 1.5), cx=(hx + 120, hx + 120), cy=(GY - 150, GY - 150))
    img = bg(c, 'porch', cam)
    info = hero(c, img, cam, hx, p=walk_steady(c.t, arms='eat'), face='strain')
    crumbs(img, cam, info['hc'], c.lt, .1)
    chip(c, 'CALORIES / DAY', pos=(640, 120), size=84, col=(255, 218, 50), anim='slide', t0=.1)
    return img

def s29(c):                    # 44.5-46.8 three times: one small plate vs three huge ones
    cam = c.cam(z=(1.22, 1.3), cx=(640, 640), cy=(450, 450))
    img = bg(c, 'kitchen', cam)
    x = 1000 - 400 * c.u
    shadow(img, cam, 300, GY + 2, 50, 8)
    p = pose_stand(c.t); p['tilt'] = .05
    put(img, cam, 'EXTRA_7', 300, GY, p, 'calm', t=c.t)
    table(img, cam, 300, GY + 40, w=330, s=.9, style=1)
    o = X(cam, 300, GY - 122)
    o.poly(img, ell(0, 0, 40, 8), (236, 236, 232), 2.4); o.circ(img, (4, -5), 8, (60, 190, 245), 1.4)
    info = hero(c, img, cam, x, p=walk_steady(c.t, lean=.06, arms='hang'), face='strain', flip=True)
    hnd = info['hands'][1]
    plate_stack(img, cam, hnd[0] - 62, hnd[1] + 16, 3, s=.62, t=c.t)
    chip(c, '3X', pos=(640, 118), size=170, col=(255, 90, 70), anim='pop', t0=1.1)
    return img

def s30(c):                    # 46.8-49.0 Lily's job: on tiptoe, sandwiches held over her head, hero circles behind her
    cam = c.cam(z=(1.5, 2.05), cx=(640, 640), cy=(470, 500))
    img = bg(c, 'porch_side', cam)
    hx = 1010 - 640 * c.u
    hero(c, img, cam, hx, p=walk_steady(c.t, lean=.06), face='strain', flip=True, s=.8)
    lx = 640; bob = 2.5 * abs(math.sin(c.lt * 3.2))
    p = pose_stand(c.t)
    arm_to(p, 0, lx, GY - bob, .62, (lx - 22, GY - 190)); arm_to(p, 1, lx, GY - bob, .62, (lx + 22, GY - 190))
    p['tilt'] = -.05
    shadow(img, cam, lx, GY + 2, 40, 7)
    info = put(img, cam, spec(LILY_6), lx, GY - bob, p, 'worry', t=c.t)
    hd = info['hands']
    sandwich_tray(img, cam, (hd[0][0] + hd[1][0]) / 2, (hd[0][1] + hd[1][1]) / 2 - 2 + 2 * math.sin(c.t * 9) * (c.lt > 1.2), s=.36, t=c.t)
    return img

# ---------------------------------------------------------------- 31-37 (step 9)
BONE = (232, 238, 232); XBLUE = (74, 46, 24); SOLDIER = (44, 62, 52)
SKIN_D = (170, 200, 240)

def zig(p0, p1, n=6, amp=10, seed=1, grow=1.0):
    """jagged crack polyline from p0 towards p1 (grow 0..1 = how far it has run)."""
    r = np.random.default_rng(seed); pts = [p0]
    for k in range(1, n + 1):
        f = k / n * grow
        pts.append((lerp(p0[0], p1[0], f) + r.uniform(-amp, amp), lerp(p0[1], p1[1], f) + r.uniform(-amp, amp)))
    return pts

def polyline_w(img, cam, pts, col, w, ink=None):
    q = [tuple(int(v) for v in cam.p(*p)) for p in pts]
    if ink is not None:
        cv2.polylines(img, [np.array(q, np.int32)], False, ink, int(w * cam.z) + 4, cv2.LINE_AA)
    cv2.polylines(img, [np.array(q, np.int32)], False, col, max(1, int(w * cam.z)), cv2.LINE_AA)

def xray_foot(img, cam, cx, cy, s=1.0, crack=0.0):
    """side-on foot bones on a light box (white-blue bones). crack 0..1 = hairline on the 2nd metatarsal. Returns the crack spot (world)."""
    o = X(cam, cx, cy, s)
    o.ink(img, (-130, -190), (-112, -50), 34, BONE)            # tibia
    o.ink(img, (-96, -190), (-86, -60), 20, BONE)              # fibula
    o.circ(img, (-104, 4), 40, BONE, 2.4)                      # heel bone
    o.circ(img, (-36, -14), 34, BONE, 2.4)                     # ankle / arch bones
    o.circ(img, (10, 0), 26, BONE, 2.4)
    for i, (ex, ey) in enumerate(((196, -22), (206, 0), (206, 22), (198, 42), (184, 60))):
        o.ink(img, (28, -6 + i * 7), (ex - 56, ey), 13, BONE)  # metatarsals
        o.ink(img, (ex - 52, ey), (ex, ey + 3), 10, BONE)      # toe bones
    sx, sy = 150, -2
    if crack > 0:
        pts = zig((sx - 6, sy - 9), (sx + 8, sy + 14), 4, 3, 5, crack)
        pl = [(cx + p[0] * s, cy + p[1] * s) for p in pts]
        polyline_w(img, cam, pl, (30, 30, 190), 3.4 * s)
    return (cx + sx * s, cy + sy * s)

def light_panel(img, cam, cx, cy, w, h, t=0.0):
    """glowing X-ray light box."""
    q0 = cam.p(cx - w / 2, cy - h / 2); q1 = cam.p(cx + w / 2, cy + h / 2)
    p0 = (int(q0[0]), int(q0[1])); p1 = (int(q1[0]), int(q1[1]))
    cv2.rectangle(img, (p0[0] - 14, p0[1] - 14), (p1[0] + 14, p1[1] + 14), (36, 36, 42), -1)
    cv2.rectangle(img, p0, p1, XBLUE, -1)
    g = np.zeros_like(img, np.float32); g[p0[1]:p1[1], p0[0]:p1[0]] = (150, 110, 50)
    g = cv2.GaussianBlur(g, (0, 0), 60 * cam.z)
    img[:] = np.clip(img.astype(np.float32) + g * (.55 + .05 * math.sin(t * 40)), 0, 255).astype(np.uint8)
    cv2.rectangle(img, (p0[0] - 14, p0[1] - 14), (p1[0] + 14, p1[1] + 14), (22, 22, 28), 8, cv2.LINE_AA)

def pointing_hand(img, cam, tip, s=1.0, bob=0.0):
    """doctor's hand from the right, index finger pointing at tip (world)."""
    o = X(cam, tip[0] + 92 * s + bob, tip[1] - 22 * s, s)
    o.rect(img, 60, -26, 220, 46, (250, 250, 252), 2.4)           # white coat sleeve
    o.poly(img, ell(30, 6, 46, 34), SKIN_D, 2.4)                    # palm
    o.ink(img, (14, -4), (-88, 20), 17, SKIN_D)                     # index finger
    for k, dy in enumerate((16, 30, 44)): o.ink(img, (34, dy - 6), (8, dy + 6), 15, SKIN_D)

def s31(c):                    # 49.0-51.0 Lily frowns hard, tray rock-steady; he passes and grabs a sandwich without looking
    cam = c.cam(z=(1.55, 1.7), cx=(640, 640), cy=(470, 490))
    img = bg(c, 'lawn_ring_day', cam)
    lx = 640; hx = 140 + 1000 * sm(0, 2.0, c.lt)
    grab = abs(hx - lx) < 150
    p = walk_steady(c.t, lean=.06, arms='eat' if (hx > lx + 40) else 'swing')
    if grab and hx <= lx + 40:
        arm_to(p, 1, hx, GY, 1.0, (lx + 14, GY - 150))
    hero(c, img, cam, hx, p=p, face='strain', s=.9)
    q = pose_stand(c.t)
    arm_to(q, 0, lx, GY, .62, (lx - 22, GY - 190)); arm_to(q, 1, lx, GY, .62, (lx + 22, GY - 190))
    q['tilt'] = -.04
    shadow(img, cam, lx, GY + 2, 40, 7)
    info = put(img, cam, spec(LILY_6), lx, GY, q, 'strain', t=c.t)
    hd = info['hands']
    sandwich_tray(img, cam, (hd[0][0] + hd[1][0]) / 2, (hd[0][1] + hd[1][1]) / 2 - 2, s=.36, t=0)
    if hx > lx + 20 and hx < lx + 200:
        crumbs(img, cam, (hx + 20, GY - 170), c.lt - 1.2, 0, n=6, seed=8)
    return img

def s32(c):                    # 51.0-52.6 Week two: days flicker by, the dead ring keeps growing under his feet
    cam = Cam(1.0, W / 2, H / 2)
    img = walk_land(c.lt, season=1.0, tod=(.2 + c.u * 2.0) % 1.0)
    r = 60 + 330 * eo(c.u)
    ov = img.copy()
    cv2.ellipse(ov, (640, GY + 10), (int(r * 1.3), int(r * .16)), 0, 0, 360, (80, 124, 160), -1, cv2.LINE_AA)
    img[:] = cv2.addWeighted(ov, .8, img, .2, 0)
    hero(c, img, cam, 640, face='strain', s=.8)
    chip(c, 'WEEK 2', pos=(640, 100), size=104, anim='pop', t0=.1)
    return img

def s33(c):                    # 52.6-54.4 a sharp pain: white flash on the foot, red crack lines run up the leg, the limp begins
    cam = c.cam(z=(2.5, 2.6), cx=(640, 650), cy=(GY - 95, GY - 95), shake=4 * (c.lt > .5))
    img = bg(c, 'rain_road', cam, off=c.lt * 90)
    HIT = .5
    p = walk_steady(c.t) if c.lt < HIT else limp(c.t)
    info = hero(c, img, cam, 640, p=p, face='strain' if c.lt < HIT else 'scared')
    if c.lt >= HIT:
        a = info['ankles'][1]; k = info['knees'][1]; d = c.lt - HIT
        r = int((46 + 120 * sm(0, .25, d)) * cam.z); q = cam.p(a[0], a[1] - 14)
        ov = img.copy(); cv2.circle(ov, (int(q[0]), int(q[1])), r, (255, 255, 255), -1, cv2.LINE_AA)
        al = (1 - sm(0, .5, d)) * .85
        img[:] = cv2.addWeighted(ov, al, img, 1 - al, 0)
        grow = sm(.05, .8, d)
        for j, off in enumerate((-6, 4, 12)):
            pts = zig((a[0] + off, a[1] - 20), (k[0] + off * 2, k[1] - 40), 7, 6, 3 + j, grow * (1 - .15 * j))
            polyline_w(img, cam, pts, (40, 36, 215), 3.2, ink=INK)
        c.fx['flash'] = .45 * max(0, 1 - d / .12)
    return img

def s34(c):                    # 54.4-55.7 soldiers march in unison, he limps along beside them
    cam = c.cam(z=(1.05, 1.15), cx=(560, 760), cy=(470, 470))
    img = bg(c, 'mountain_pass', cam, off=c.lt * 30)
    base = 120 + 330 * c.u
    def col(im):
        for k in range(7):
            x = base + k * 130; p = walk_steady(c.t, rate=1.9, amp=.46)
            p['aa'] = [.7, -.7]; p['ab'] = [.9, -.5]
            i2 = put(im, cam, 'EXTRA_%d' % (k % 3 + 2), x, GY - 22, p, 'calm', t=c.t, s=.78)
            q = cam.p(i2['hc'][0], i2['hc'][1] - 14)
            cv2.ellipse(im, (int(q[0]), int(q[1])), (int(22 * cam.z), int(15 * cam.z)), 0, 180, 360, (30, 120, 40), -1, cv2.LINE_AA)
    silhouette(img, col, col=SOLDIER, a=.93)
    hero(c, img, cam, base + 3 * 130 + 62, p=limp(c.t), face='strain', s=1.0)
    return img

def s35(c):                    # 55.7-57.1 march fracture: lit X-ray of the foot, a finger points at the crack
    cam = c.cam(z=(1.0, 1.1), cx=(640, 640), cy=(380, 370))
    img = bg(c, 'exam_room', cam, dark=.55)
    light_panel(img, cam, 640, 360, 640, 360, c.t)
    spot = xray_foot(img, cam, 540, 420, 1.15, crack=sm(.1, .6, c.lt))
    k = sm(.15, .7, c.lt)
    q = cam.p(*spot); r = int((38 + 6 * math.sin(c.lt * 8)) * cam.z)
    if k > .3: cv2.circle(img, (int(q[0]), int(q[1])), r, (60, 60, 230), 3, cv2.LINE_AA)
    pointing_hand(img, cam, (spot[0] + 46, spot[1] - 4), 1.0, bob=lerp(160, 0, eo(k)) + 3 * math.sin(c.lt * 6))
    chip(c, 'MARCH FRACTURE', pos=(640, 96), size=88, col=(255, 218, 50), anim='pop', t0=.25)
    return img

def s36(c):                    # 57.1-58.9 extreme close on one bone: the hairline grows a little on every step
    cam = c.cam(z=(1.0, 1.07), cx=(640, 640), cy=(360, 360))
    img = bg(c, 'corridor', cam, dark=.35)
    cv2.GaussianBlur(img, (0, 0), 10, dst=img)
    ov = np.zeros_like(img); ov[:] = XBLUE
    img[:] = cv2.addWeighted(ov, .8, img, .2, 0)
    o = X(cam, 640, 360, 1.0)
    o.ink(img, (-470, -6), (470, 8), 150, BONE)               # the long bone
    o.circ(img, (-486, -34), 82, BONE, 2.4); o.circ(img, (-486, 40), 82, BONE, 2.4)
    o.circ(img, (486, -30), 86, BONE, 2.4); o.circ(img, (486, 44), 86, BONE, 2.4)
    beats = [.15, .5, .85, 1.2, 1.55]
    n = sum(1 for b in beats if c.lt >= b)
    last = max([b for b in beats if c.lt >= b] or [-9])
    grow = (n - 1 + sm(0, .12, c.lt - last)) / 5.0 if n else 0
    if n:
        pts = zig((-30, -80), (50, 76), 12, 7, 11, clamp(.18 + grow * 1.0))
        polyline_w(img, cam, [(640 + p[0], 360 + p[1]) for p in pts], (28, 28, 40), 2.4 + 1.6 * grow, ink=None)
        c.fx['flash'] = .12 * max(0, 1 - (c.lt - last) / .08) if c.lt >= last else 0
    return img

def s37(c):                    # 58.9-end after step: foot slams down, crack widens, pull back to him limping alone (hand-over to p03)
    pull = sm(.95, 2.0, c.lt)
    hit = (c.lt * 1.25 * 2) % 1.0
    z = lerp(3.0, 1.0, eo(pull)); cyy = lerp(GY - 40, 470, eo(pull))
    sh = 8 * (1 - pull) * (1 - hit) ** 2
    cam = Cam(z, 640, cyy)
    if sh > .2: cam.sx, cam.sy = shake_xy(c.t, sh)
    img = bg(c, 'night_road', cam, dark=.8, off=c.lt * 110)
    info = hero(c, img, cam, 640, p=limp(c.t), face='strain')
    if pull < .98:
        a = info['ankles'][1]; k = info['knees'][1]
        w = 3.0 + 4.0 * clamp(c.lt / 1.0)
        for j, off in enumerate((-6, 4, 12)):
            pts = zig((a[0] + off, a[1] - 20), (k[0] + off * 2, k[1] - 40), 7, 6, 3 + j, 1 - .12 * j)
            polyline_w(img, cam, pts, (40, 36, 215), w, ink=INK)
    return img

# ---------------------------------------------------------------- placeholders (none left) (coded in steps 5-9)
def placeholder(i, env):
    def fn(c):
        cam = Cam(1.0, W / 2, H / 2)
        e = env if env in ENVS else 'lawn_ring_day'
        img = bg(c, e, cam)
        add_text('p02 shot %d  (%s)' % (i, env), (640, 360), 44, (255, 255, 255), 5)
        return img
    return fn

# (start, end, env of the shot) -- ALL 37 shots, cuts on words.json (SHOTLIST.md)
CUTS = [
    (0.0, 1.5, 'lawn_ring_day'), (1.5, 3.5, 'street_am'), (3.5, 5.0, 'walk_land'), (5.0, 6.0, 'garden'),
    (6.0, 7.5, 'porch_side'), (7.5, 9.4, 'yard'), (9.4, 11.6, 'lawn_ring_day'), (11.6, 13.1, 'porch'),
    (13.1, 14.6, 'garden'), (14.6, 16.0, 'street_am'), (16.0, 17.3, 'city_street_day'), (17.3, 18.9, 'bridge_day'),
    (18.9, 20.4, 'highway'), (20.4, 22.35, 'desert_day'), (22.35, 23.9, 'sunset_hill_road'), (23.9, 25.3, 'night_field'),
    (25.3, 27.4, 'night_town'), (27.4, 29.4, 'night_street'), (29.4, 31.2, 'mailbox_street'),
    (31.2, 32.5, 'dad_garage'), (32.5, 34.1, 'yard'), (34.1, 35.6, 'lawn_ring_day'), (35.6, 37.8, 'lawn_ring_night'),
    (37.8, 39.3, 'garden'), (39.3, 40.65, 'lawn_ring_dusk'), (40.65, 41.5, 'living_room'), (41.5, 43.4, 'street_am'),
    (43.4, 44.5, 'porch'), (44.5, 46.8, 'kitchen'), (46.8, 49.0, 'porch_side'), (49.0, 51.0, 'lawn_ring_day'),
    (51.0, 52.6, 'walk_land'), (52.6, 54.4, 'rain_road'), (54.4, 55.7, 'mountain_pass'), (55.7, 57.1, 'exam_room'),
    (57.1, 58.9, 'corridor'), (58.9, TOTAL, 'night_road'),
]
assert len(CUTS) == 37 and abs(CUTS[-1][1] - TOTAL) < 1e-6
REAL = {1: s01, 2: s02, 3: s03, 4: s04, 5: s05, 6: s06, 7: s07, 8: s08, 9: s09, 10: s10, 11: s11, 12: s12, 13: s13, 14: s14, 15: s15, 16: s16, 17: s17, 18: s18, 19: s19, 20: s20, 21: s21, 22: s22, 23: s23, 24: s24, 25: s25, 26: s26, 27: s27, 28: s28, 29: s29, 30: s30, 31: s31, 32: s32, 33: s33, 34: s34, 35: s35, 36: s36, 37: s37}

# per-shot opts (trans / ambience / hand-timed sfx). Shots 1-6 here; later shots filled in with their code.
OPTS = {
    1: dict(trans='cut', amb='wind', sfx=[(0.25, 'heavy_step', -15), (0.7, 'heavy_step', -15), (1.15, 'clank', -17)]),
    2: dict(trans='cut', amb='wind', sfx=[(0.3, 'heavy_step', -15), (0.85, 'heavy_step', -15), (1.4, 'heavy_step', -15)]),
    3: dict(trans='whip', amb='wind', sfx=[(0.2, 'step', -18), (0.6, 'step', -18), (1.0, 'step', -18), (1.4, 'step', -18)]),
    4: dict(trans='zoom', amb='wind', sfx=[(0.1, 'swell', -22), (0.5, 'step', -18)]),
    5: dict(trans='whip', amb='birds', sfx=[(0.2, 'heavy_step', -15), (0.7, 'heavy_step', -15), (1.2, 'tick', -17)]),
    6: dict(trans='cut', amb='birds', sfx=[(0.3, 'swell', -22), (1.1, 'ping', -19)]),
    7: dict(trans='cut', amb='wind', sfx=[(0.2, 'swell', -24), (1.0, 'heavy_step', -13), (1.5, 'heavy_step', -13)]),
    8: dict(trans='push', amb='birds', sfx=[(0.2, 'ping', -16), (0.3, 'heavy_step', -15), (0.8, 'heavy_step', -15), (1.2, 'heavy_step', -15)]),
    9: dict(trans='cut', amb='birds', sfx=[(.10 + .115 * k, 'tick', -15 + k // 3) for k in range(10)]),
    10: dict(trans='cut', amb='birds', sfx=[(0.05, 'gasp', -17), (0.8, 'swell', -22)]),
    11: dict(trans='whip', amb='traffic', sfx=[(0.12, 'ping', -16), (0.3, 'heavy_step', -15), (0.8, 'heavy_step', -15), (1.2, 'tick', -17)]),
    12: dict(trans='cut', amb='wind', sfx=[(0.2, 'heavy_step', -14), (0.7, 'heavy_step', -14), (1.2, 'heavy_step', -14)]),
    13: dict(trans='cut', amb='traffic', sfx=[(0.10, 'heavy_step', -14), (0.14, 'tick', -17), (0.37, 'heavy_step', -14), (0.64, 'heavy_step', -14), (0.91, 'heavy_step', -14), (1.18, 'sting', -17)]),
    14: dict(trans='cut', amb='wind', sfx=[(0.45, 'impact', -9), (0.95, 'impact', -9), (1.3, 'heavy_step', -15)]),
    15: dict(trans='dissolve', amb='wind', sfx=[(0.12, 'ping', -16), (0.2, 'swell', -22), (0.5, 'heavy_step', -16), (1.1, 'heavy_step', -16)]),
    16: dict(trans='dissolve', amb='crickets', sfx=[(0.3, 'thud', -15), (0.9, 'step', -17), (1.1, 'step', -17), (1.3, 'step', -17)]),
    17: dict(trans='zoom', amb='crickets', sfx=[(0.3, 'heartbeat', -16), (1.1, 'heartbeat', -17), (1.9, 'heartbeat', -18)]),
    18: dict(trans='cut', amb='crickets', sfx=[(0.2, 'clank', -13), (0.65, 'clank', -13), (1.1, 'clank', -12), (1.55, 'clank', -12), (1.8, 'riser', -20)]),
    19: dict(trans='cut', amb='crickets', sfx=[(0.2, 'heavy_step', -14), (0.65, 'heavy_step', -14), (1.05, 'impact', -8), (1.08, 'clank', -10), (1.2, 'sting', -14)]),
    20: dict(trans='cut', amb='room', sfx=[(0.05, 'thud', -16), (0.35, 'heavy_step', -16), (0.9, 'heavy_step', -16)]),
    21: dict(trans='push', amb='birds', sfx=[(0.2, 'step', -17), (0.65, 'whoosh', -16), (0.95, 'thud', -13), (1.05, 'step', -17)]),
    22: dict(trans='cut', amb='birds', sfx=[(0.1, 'step', -17), (0.55, 'step', -17), (1.0, 'step', -17), (0.35, 'swell', -22)]),
    23: dict(trans='dip', amb='crickets', sfx=[(0.2, 'step', -17), (0.65, 'step', -17), (1.1, 'step', -17), (1.55, 'step', -17), (2.0, 'step', -17), (0.5, 'swell', -24)]),
    24: dict(trans='cut', amb='crickets', sfx=[(0.05, 'tick', -15), (0.25, 'tick', -15), (0.45, 'tick', -15), (0.65, 'tick', -15), (0.85, 'tick', -15), (1.05, 'tick', -15), (1.25, 'tick', -15)]),
    25: dict(trans='dissolve', amb='crickets', sfx=[(0.05, 'sting', -16), (0.55, 'ping', -15), (0.2, 'swell', -24)]),
    26: dict(trans='cut', amb='room', sfx=[(0.05, 'tick', -16), (0.22, 'whoosh', -17), (0.3, 'thud', -9), (0.5, 'heavy_step', -16), (0.75, 'heavy_step', -16)]),
    27: dict(trans='cut', amb='traffic', sfx=[(0.15, 'heavy_step', -15), (0.6, 'heavy_step', -15), (0.9, 'riser', -20), (0.95, 'ping', -14), (1.3, 'heavy_step', -15), (1.75, 'heavy_step', -15)]),
    28: dict(trans='whip', amb='birds', sfx=[(0.1, 'whoosh', -18), (0.25, 'tick', -14), (0.5, 'tick', -14), (0.75, 'tick', -14), (0.95, 'step', -18)]),
    29: dict(trans='cut', amb='room', sfx=[(0.1, 'spoon', -17), (0.5, 'heavy_step', -16), (1.0, 'heavy_step', -16), (1.1, 'ping', -14), (1.3, 'ping', -14), (1.5, 'ping', -13), (1.55, 'clank', -14), (2.0, 'heavy_step', -16)]),
    30: dict(trans='push', amb='birds', sfx=[(0.15, 'clank', -17), (0.6, 'clank', -18), (1.0, 'tick', -16), (1.4, 'clank', -18), (1.7, 'gasp', -22)]),
    31: dict(trans='cut', amb='birds', sfx=[(0.2, 'heavy_step', -16), (0.7, 'heavy_step', -16), (1.0, 'whoosh', -15), (1.15, 'sting', -17), (1.3, 'spoon', -16), (1.5, 'tick', -16), (1.7, 'tick', -16)]),
    32: dict(trans='whip', amb='wind', sfx=[(0.1, 'tick', -15), (0.4, 'tick', -15), (0.7, 'tick', -15), (1.0, 'tick', -15), (1.3, 'tick', -15), (0.1, 'swell', -22)]),
    33: dict(trans='cut', amb='room', sfx=[(0.1, 'heavy_step', -15), (0.5, 'impact', -8), (0.52, 'sting', -12), (0.6, 'glitch', -18), (1.0, 'heavy_step', -17), (1.5, 'heavy_step', -17)]),
    34: dict(trans='whip', amb='wind', sfx=[(0.1, 'heavy_step', -12), (0.4, 'heavy_step', -12), (0.7, 'heavy_step', -12), (1.0, 'heavy_step', -12), (1.3, 'heavy_step', -12)]),
    35: dict(trans='cut', amb='monitor', sfx=[(0.05, 'hum', -22), (0.3, 'ping', -13), (0.35, 'tick', -12), (0.7, 'sting', -18)]),
    36: dict(trans='cut', amb='hum', sfx=[(0.15, 'tick', -12), (0.5, 'tick', -12), (0.85, 'tick', -12), (1.2, 'tick', -12), (1.55, 'tick', -12), (0.2, 'drone', -24)]),
    37: dict(trans='cut', amb='crickets', sfx=[(0.1, 'heavy_step', -10), (0.5, 'heavy_step', -10), (0.9, 'impact', -11), (1.3, 'heavy_step', -14), (1.7, 'heavy_step', -16), (1.1, 'drone', -22)]),
}

SHOTS = []
for _i, (_a, _b, _env) in enumerate(CUTS, 1):
    SHOTS.append((_a, _b, REAL.get(_i) or placeholder(_i, _env), OPTS.get(_i, dict(trans='cut', amb='wind'))))

render = make_render(SHOTS, TOTAL, words=WORDS, hot={'fingers', 'water', 'mailbox', 'ring', 'fracture'})
