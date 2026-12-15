"""Shot runner + helpers: transitions, text chips, auto captions, sound hooks.

    SHOTS = [(t0, t1, fn), (t0, t1, fn, opts), ...]     # seconds inside the part, contiguous, cover 0..TOTAL
    render = make_render(SHOTS, TOTAL, words=WORDS)       # words = parts/pNN/words.json -> automatic captions

fn(c) gets a Ctx and RETURNS a BGR image; it may set c.fx[...] (flash, red, speed, fade) and use
c.u (0..1 progress), c.lt (seconds since shot start), c.dur, c.t (seconds in part). Call chip(c, ...) for text overlays.

opts (4th element, all optional) = what happens INTO this shot and its sound:
    trans = 'cut'(default, tiny white pop) | 'dissolve' | 'whip' | 'zoom' | 'dip' (to black) | 'flashwhite' | 'push' | 'glitch'
    d     = transition seconds (defaults per type)      dir = 1 / -1 (whip/push direction)
    amb   = ambience bed under the shot: 'crickets' 'wind' 'traffic' 'room' 'birds' 'hum' 'monitor' (+ amb_gain dB)
    sfx   = [(dt, 'impact', gain_db), ...]  dt = seconds after the shot start (see docs/SOUND.md for names)
The mixer (tools/mix_audio.py) reads opts: transitions get whooshes automatically, amb becomes crossfaded beds, sfx become cues.
"""
from engine.core import *

TRANS_D = dict(cut=0.0, dissolve=0.35, whip=0.28, zoom=0.30, dip=0.42, flashwhite=0.30, push=0.32, glitch=0.24)
YELLOW = (255, 214, 30)


class Ctx:
    def lerp(self, a, b, ease=None):
        u = self.u if ease is None else ease(self.u)
        return lerp(a, b, u)

    def cam(self, z=(1.0, 1.0), cx=(640, 640), cy=(400, 400), ease=None, shake=0.0):
        """Camera that moves from the first to the second value over the shot. shake = px amplitude."""
        u = self.u if ease is None else ease(self.u)
        cam = Cam(lerp(z[0], z[1], u), lerp(cx[0], cx[1], u), lerp(cy[0], cy[1], u))
        if shake:
            cam.sx, cam.sy = shake_xy(self.t, shake)
        return cam


def chip(c, text, pos=(640, 92), size=64, col=(255, 255, 255), stroke=5, anim='pop', t0=0.0, t1=None, box=False):
    """Animated text overlay inside a shot. t0/t1 = seconds after shot start (t1=None -> until the shot ends).
    anim: 'pop' (scale-in with overshoot) | 'slide' (rises in) | 'type' (typewriter) | 'shake' | 'fade'."""
    end = c.dur if t1 is None else t1
    lt = c.lt - t0
    if lt < 0 or c.lt > end: return
    a_in = clamp(lt / 0.18); a_out = clamp((end - c.lt) / 0.15)
    alpha = min(sm(0, 1, a_in), sm(0, 1, a_out))
    sz = size; x, y = pos; txt = text
    if anim == 'pop':
        sz = size * (0.7 + 0.3 * eo(a_in) + 0.10 * math.sin(math.pi * clamp(lt / 0.26)))
    elif anim == 'slide':
        y = y + 34 * (1 - eo(a_in))
    elif anim == 'type':
        txt = text[:max(1, int(len(text) * clamp(lt / 0.55)))]; alpha = min(1.0, sm(0, 1, a_out))
    elif anim == 'shake':
        dx, dy = shake_xy(c.t * 1.7, 4); x += dx; y += dy
    add_text(txt, (x, y), sz, col, stroke, alpha=alpha, box=box)


STOP_PUNCT = ('.', '!', '?', ',', ';', ':')
RED, YEL_C = (255, 80, 70), (255, 218, 50)


def _caption_groups(words):
    """Phrases cut on sentence punctuation and real pauses (>0.35 s); max 9 words."""
    groups, cur = [], []
    for w in words:
        if cur and (len(cur) >= 9 or w['s'] - cur[-1]['e'] > 0.35 or cur[-1]['w'].endswith(STOP_PUNCT)):
            groups.append(cur); cur = []
        cur.append(w)
    if cur: groups.append(cur)
    return groups


def _captions(groups, t, hot=(), size=46, y=662):
    """APPROVED STYLE (demo2): ALL CAPS, one phrase at a time at the bottom, white + thick dark outline, the word being
    spoken is YELLOW, words listed in `hot` are RED when spoken (key emotional words)."""
    for k, g in enumerate(groups):
        t_in = g[0]['s'] - 0.04
        t_out = min(groups[k + 1][0]['s'] - 0.04 if k + 1 < len(groups) else 1e9, g[-1]['e'] + 0.35)
        if t_in <= t < t_out:
            pop = 1 + 0.10 * max(0.0, 1 - (t - t_in) / 0.14)
            txt = ' '.join(w['w'] for w in g).upper(); f_sz = size
            while font(f_sz).getlength(txt) * 1.1 > 1140 and f_sz > 24: f_sz -= 2
            parts = []
            for w in g:
                cur = w['s'] - 0.02 <= t < w['e'] + 0.08
                key = w['w'].lower().strip('.,;:!?"\'')
                col = (RED if key in hot else YEL_C) if cur else (255, 255, 255)
                parts.append((w['w'].upper(), col))
            add_text(txt, (640, y), f_sz * pop, (255, 255, 255), 6, parts=parts, gapk=1.25)
            return


# ---------------------------------------------------------------- transitions (operate on two finished shot images)
def _shift_h(a, b, p, dirn):
    both = np.concatenate([a, b], axis=1) if dirn > 0 else np.concatenate([b, a], axis=1)
    off = int(round((p if dirn > 0 else 1 - p) * W))
    out = both[:, off:off + W]
    k = int(6 + 150 * math.sin(math.pi * p)) | 1
    return cv2.blur(out, (k, 1)) if k > 7 else out


def _shift_v(a, b, p, dirn):
    both = np.concatenate([a, b], axis=0) if dirn > 0 else np.concatenate([b, a], axis=0)
    off = int(round((p if dirn > 0 else 1 - p) * H))
    return both[off:off + H]


def _zoom(img, z):
    M = np.float32([[z, 0, W / 2 * (1 - z)], [0, z, H / 2 * (1 - z)]])
    return cv2.warpAffine(img, M, (W, H), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE)


def blend_transition(kind, a, b, p, dirn=1, seed=0):
    p = clamp(p); e = sm(0, 1, p)
    if kind == 'dissolve':
        return cv2.addWeighted(a, 1 - e, b, e, 0)
    if kind == 'whip':
        return _shift_h(a, b, e, dirn)
    if kind == 'push':
        return _shift_v(a, b, e, dirn)
    if kind == 'zoom':
        za = cv2.GaussianBlur(_zoom(a, 1 + 1.1 * e * e), (0, 0), 1 + 7 * e); zb = cv2.GaussianBlur(_zoom(b, 1.6 - 0.6 * e), (0, 0), 1 + 7 * (1 - e))
        al = sm(0.30, 0.70, p)
        return cv2.addWeighted(za, 1 - al, zb, al, 0)
    if kind in ('dip', 'flashwhite'):
        base = 0 if kind == 'dip' else 255
        if p < 0.5:
            f = sm(0, 1, p * 2); return cv2.addWeighted(a, 1 - f, np.full_like(a, base), f, 0)
        f = sm(0, 1, (p - 0.5) * 2); return cv2.addWeighted(np.full_like(b, base), 1 - f, b, f, 0)
    if kind == 'glitch':
        src = a if p < 0.5 else b
        out = src.copy(); r = np.random.default_rng(int(p * 40) + seed)
        for _ in range(9):
            y0 = int(r.integers(0, H - 20)); h = int(r.integers(8, 70)); dx = int(r.integers(-120, 120))
            out[y0:y0 + h] = np.roll(src[y0:y0 + h], dx, axis=1)
        out[:, :, 2] = np.roll(out[:, :, 2], int(10 * math.sin(p * 30)), axis=1)
        out[:, :, 0] = np.roll(out[:, :, 0], -int(10 * math.sin(p * 30)), axis=1)
        return out
    return b


def make_render(shots, total, words=None, captions=True, hot=()):
    """words = parts/pNN/words.json (captions on). hot = set of lowercase words shown RED when spoken, e.g. {'fever','scream'}."""
    hot = {h.lower() for h in hot}
    shots = sorted(shots, key=lambda s: s[0])
    groups = _caption_groups(words) if (words and captions) else []

    def run(i, t, fresh_fx=True):
        t0, t1, fn = shots[i][:3]
        c = Ctx(); c.t, c.lt, c.dur, c.i = t, t - t0, max(t1 - t0, 1e-3), i
        c.u = clamp(c.lt / c.dur); c.flick = 1.0 + 0.04 * math.sin(t * 17) + 0.03 * math.sin(t * 41)
        c.fx = new_fx()
        return fn(c), c

    def render(t):
        begin_frame()
        t = min(max(t, 0.0), total - 1e-3)
        i = max(k for k, s in enumerate(shots) if t >= s[0])
        opts = shots[i][3] if len(shots[i]) > 3 else {}
        kind = opts.get('trans', 'cut'); d = opts.get('d', TRANS_D.get(kind, 0.0))
        lt = t - shots[i][0]
        img, c = run(i, t)
        if i > 0 and kind != 'cut' and d > 0 and lt < d:
            prev_img, pc = run(i - 1, t)          # previous shot keeps animating under the transition
            img = blend_transition(kind, prev_img, img, lt / d, opts.get('dir', 1), seed=i)
            # captions/chips of the previous shot are dropped on purpose (new shot's chips only)
        elif lt < 0.12 and i > 0:                 # plain cut: tiny white pop
            c.fx['flash'] = max(c.fx['flash'], 0.15 * (1 - lt / 0.12))
        if groups:
            _captions(groups, t, hot)
        return finish(img, c.fx, t)
    return render


def scene(c, env, cam, hero=None, lifter_=None, dark=1.0, dust_wind=None, bg_off=(0, 0, 0)):
    """One-call wide/medium shot: background + shadows + lifter + hero (+dust).
    hero    = dict(x=250, s=1.0, pose=pose_stand(c.t), face='worry', lift=0, label=False, gy=GY, outfit=..., hair=...)
    lifter_ = dict(x=950, s=1.0, phi=REST, gy=GY, **lifter() kwargs: F, crouch, lunge, trail, gold, shades, with_rail, bob)
    Draw order: lifter first, hero in front."""
    img = background(cam, env, *bg_off, dark=dark, flick=c.flick)
    if lifter_:
        l = dict(lifter_); x = l.pop('x', 950); s = l.pop('s', 1.0); gy = l.pop('gy', GY)
        shadow(img, cam, x, gy + 6 * s, 170 * s, 16 * s)
        lifter(img, cam, x, gy, s, **l)
    if hero:
        h = dict(hero); x = h.pop('x', STX); s = h.pop('s', 1.0); gy = h.pop('gy', GY)
        pose = h.pop('pose', None) or pose_stand(c.t)
        face = h.pop('face', 'worry')
        shadow(img, cam, x, gy + 2 * s, 70 * s, 9 * s)
        stick(img, cam, x, gy, s, pose, face, t=c.t, **h)
    if dust_wind is not None:
        dust(img, c.t, dust_wind)
    return img
