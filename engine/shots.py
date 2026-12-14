"""Shot runner + helpers so a part is just a list of shots.

    SHOTS = [(t0, t1, fn), ...]        # seconds inside the part, contiguous, cover 0..TOTAL
    render = make_render(SHOTS, TOTAL)

fn(c) gets a Ctx and RETURNS a BGR image; it may set c.fx[...] (flash, red, speed, fade) and use
c.u (0..1 progress), c.lt (seconds since shot start), c.dur, c.t (seconds in part).
"""
from engine.core import *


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


def make_render(shots, total):
    shots = sorted(shots, key=lambda s: s[0])

    def render(t):
        begin_frame()
        t = min(max(t, 0.0), total - 1e-3)
        i = max(k for k, s in enumerate(shots) if t >= s[0])
        t0, t1, fn = shots[i][:3]
        c = Ctx()
        c.t, c.lt, c.dur, c.i = t, t - t0, max(t1 - t0, 1e-3), i
        c.u = clamp(c.lt / c.dur)
        c.flick = 1.0 + 0.04 * math.sin(t * 17) + 0.03 * math.sin(t * 41)
        c.fx = new_fx()
        img = fn(c)
        if c.lt < 0.12 and i > 0:  # tiny white pop on every cut
            c.fx['flash'] = max(c.fx['flash'], 0.15 * (1 - c.lt / 0.12))
        return finish(img, c.fx, t)
    return render


def scene(c, env, cam, hero=None, lifter_=None, dark=1.0, dust_wind=None, bg_off=(0, 0, 0)):
    """One-call wide/medium shot: background + shadows + lifter + hero (+dust).
    hero    = dict(x=250, s=1.0, pose=pose_stand(c.t), face='worry', lift=0, label=False, gy=GY)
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
