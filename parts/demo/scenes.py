"""Demo part (24 s): the owner-approved look. WORKED EXAMPLE of a hand-coded part. New parts should prefer engine/shots.py."""
import sys, os, math
sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))))
from engine.core import *

TOTAL = 24.04

CUTS = [0, 1.8, 3.7, 6.1, 6.8, 8.1, 9.7, 12.5, 18.8, 22.4, 99]
REST = math.pi - 0.18
LX0 = 950

def render(t):
    begin_frame()
    si = max(i for i in range(10) if t >= CUTS[i])
    t0, t1 = CUTS[si], min(CUTS[si + 1], TOTAL)
    lt = t - t0; u = clamp(lt / (t1 - t0))
    fx = new_fx()
    flick = 1.0 + 0.04 * math.sin(t * 17) + 0.03 * math.sin(t * 41)

    if si == 0:  # 1: rail at the dusk rail yard
        cam = Cam(lerp(1.0, 1.18, u), 640, GY - 20)
        img = background(cam, 'rail', dark=0.62, flick=flick)
        spot(img, 640, 440, 460, 150, 0.45, (120, 190, 255))
        shadow(img, cam, 640, GY + 20, 420, 16)
        rail(img, cam, (250, GY - 6), (1030, GY - 6), 44)
        dust(img, t, 0.3)
        fx['fade'] = sm(0, 0.5, lt)
    elif si == 1:  # 2: close-up "200 LB"
        cam = Cam(lerp(1.5, 2.5, u), lerp(860, 950, u), GY - 20)
        img = background(cam, 'rail', dark=0.66, flick=flick)
        spot(img, 640, 400, 520, 190, 0.4, (120, 190, 255))
        vy = math.sin(lt * 52) * 1.4 * math.exp(-lt * 2.2)
        rail(img, cam, (250, GY - 6 + vy), (1030, GY - 6 + vy), 44)
        if lt > 0.35:
            pop = eo((lt - 0.35) / 0.25)
            add_text("200 LB", cam.p(880, GY - 6 + vy), 46 * cam.z * 0.52 * (0.6 + 0.4 * pop), (236, 236, 232))
            fx['flash'] = 0.22 * math.exp(-(lt - 0.35) * 9)
        dust(img, t, 0.5)
    elif si == 2:  # 3: lifter reveal in the gym
        cam = Cam(lerp(1.0, 1.1, u), lerp(640, 720, u), lerp(430, 405, u))
        img = background(cam, 'gym', flick=flick)
        shadow(img, cam, STX, GY + 2, 70, 9); shadow(img, cam, LX0, GY + 6, 170, 16)
        lifter(img, cam, LX0, GY, 1.0, REST, crouch=math.sin(t * 2.2) * 2)
        stick(img, cam, STX, GY, 1.0, pose_stand(t), 'worry', t=t)
    elif si == 3:  # 4: knees (gym, close-up)
        cam = Cam(lerp(2.8, 3.4, u), lerp(255, 268, u), GY - 70)
        img = background(cam, 'gym', dark=0.9, flick=flick)
        shadow(img, cam, STX, GY + 2, 70, 9)
        info = stick(img, cam, STX, GY, 1.0, pose_stand(t, 0.08), 'scared', t=t)
        kn = info['knees'][1]; tx = lerp(560, 352, eo(u)); ty = kn[1] + 6
        rail(img, cam, (tx + 900, ty - 162), (tx, ty), 36)
        pulse = 0.5 + 0.5 * math.sin(lt * 26)
        circ(img, cam.p(kn[0], kn[1]), (20 + 6 * pulse) * cam.z, (40, 40, 235), 3.5)
        fx['red'] = 0.12 + 0.1 * pulse
    elif si == 4:  # 5: the swing (stadium track)
        e = u ** 2.1; phi = lerp(-1.05, -(math.pi + 0.18), e)
        trail = [lerp(-1.05, -(math.pi + 0.18), (max(0, u - d)) ** 2.1) for d in (0.05, 0.1, 0.15, 0.2)] if u > 0.25 else ()
        cam = Cam(lerp(1.0, 1.18, u ** 2), lerp(640, 520, u), 400)
        fx['shake'] = lerp(2, 12, u); cam.sx, cam.sy = shake_xy(t, fx['shake'])
        img = background(cam, 'track', flick=flick)
        shadow(img, cam, STX, GY + 2, 70, 9); shadow(img, cam, LX0, GY + 6, 170, 16)
        lifter(img, cam, LX0, GY, 1.0, phi, crouch=lerp(0, 24, e), lunge=lerp(-8, 40, e), trail=trail)
        stick(img, cam, STX, GY, 1.0, dict(lean=-0.12, la=[0.1, -0.1], lb=[0.1, -0.1], aa=[0.5, 0.9], ab=[0.8, 1.4]), 'scared', t=t)
        fx['speed'] = sm(0.35, 0.8, u)
        if u > 0.92: fx['flash'] = 0.5 * (1 - (u - 0.92) / 0.08)
        dust(img, t, 3.0)
    elif si == 5:  # 6: you cannot jump (track)
        cam = Cam(lerp(1.5, 1.85, u), 285, GY - 105)
        fx['shake'] = 9 * math.exp(-(u - 0.56) * 14) if u > 0.56 else 0.5
        cam.sx, cam.sy = shake_xy(t, fx['shake'])
        img = background(cam, 'track', flick=flick)
        shadow(img, cam, STX, GY + 2, 80, 9)
        c = sm(0, 0.26, u) - sm(0.26, 0.34, u); L_ = bump(u, 0.3, 0.58)
        pose = dict(lean=lerp(0.05, 0.42, c), la=[lerp(0.05, 0.95, c), lerp(-0.05, 1.05, c)], lb=[lerp(0.06, -0.35, c), lerp(-0.06, -0.3, c)],
                    aa=[0.1 - 0.7 * c + 2.3 * L_, -0.1 - 0.5 * c + 2.7 * L_], ab=[0.2 - 0.6 * c + 2.6 * L_, 0.1 + 2.9 * L_], sweat=1)
        lifter(img, cam, LX0, GY, 1.0, REST)
        stick(img, cam, STX, GY, 1.0, pose, 'strain' if 0.3 < u < 0.6 else 'scared', lift=12 * L_, label=True, t=t)
        dust_ring(img, cam, STX + 8, GY - 4, u - 0.56)
    elif si == 6:  # 7: you cannot step back (warehouse + chain)
        cam = Cam(lerp(1.25, 1.55, u), lerp(330, 300, u), GY - 125)
        fx['shake'] = 1.5 + 5 * bump(u, 0.45, 0.62); cam.sx, cam.sy = shake_xy(t, fx['shake'])
        img = background(cam, 'warehouse', dark=0.9, flick=flick)
        wl = [cam.p(-400, -100), cam.p(46, -100), cam.p(46, GY + 70), cam.p(-400, GY + 70)]
        poly(img, wl, (34, 36, 46)); line(img, wl[1], wl[2], 5 * cam.z, INK)
        ring = cam.p(40, GY - 34)
        circ(img, ring, 17 * cam.z, INK); circ(img, ring, 12 * cam.z, (150, 148, 152)); circ(img, ring, 6 * cam.z, (34, 36, 46))
        att = bump(u, 0.08, 0.42) + 0.6 * bump(u, 0.6, 0.9); yank = bump(u, 0.42, 0.55)
        rx_ = lerp(950, 893, eo(u * 1.4))
        shadow(img, cam, STX, GY + 2, 80, 9); shadow(img, cam, rx_, GY + 6, 170, 16)
        lifter(img, cam, rx_, GY, 1.0, REST, lunge=6 * math.sin(t * 3))
        pose = dict(lean=lerp(0.05, -0.32, att) + 0.28 * yank, la=[-0.7 * att, 0.05], lb=[lerp(0.06, -1.0, att), -0.06],
                    aa=[-0.4 * att, 1.5 * att], ab=[0.1 - .6 * att, 2.0 * att], hx=-22 * att + 12 * yank, sweat=1)
        info = stick(img, cam, STX, GY, 1.0, pose, 'scared' if yank < .01 else 'strain', t=t)
        a = info['ankles'][0]
        chain(img, cam, (40, GY - 34), (a[0], a[1] + 4), 16 * (1 - 0.9 * clamp(att)))
        fx['red'] = 0.22 * u * (0.5 + 0.5 * math.sin(t * 9))
    elif si == 7:  # 8: running through days, nights and seasons
        v = 0.8 + 0.5 * sm(0, 1, u)
        tod = (lt / 0.85) % 1.0; sf = clamp(lt / 6.3, 0, 0.999) * 4
        cam = Cam(1.0, 640, 400, 0, math.sin(t * 9) * 3)
        img = landscape(lt, tod, sf, v)
        gamp = lerp(1.0, 0.7, u); step = 1.0 + 0.5 * u
        p = lt * 2 * math.pi * 3.0 * step
        shadow(img, cam, 560, GY + 2, 90, 10)
        lifter(img, cam, -20, GY, 1.15, -1.25, F=1, bob=math.sin(p) * 3)
        pose = pose_run(p, 0.9 * gamp, lerp(0.22, 0.38, u), lerp(0.0, 0.5, u))
        stick(img, cam, 560, GY, 1.35, pose, 'strain' if u > 0.35 else 'scared', t=t)
        speed_lines(img, t, 0.55, y0=140, y1=620, rate=3000)
        n = int(3652 * clamp(lt / 5.5))
        add_text(f"{n:,}", (640, 92), 104, (250, 250, 250), 5)
        add_text("DAYS WITHOUT STOPPING", (640, 160), 26, (36, 215, 250), 3)
        si_ = int(sf) % 4
        add_text(SEASON_NAMES[si_], (140, 44), 30, SEASON_COL[si_][::-1], 3)
        night = 1 - clamp((0.5 + 0.5 * math.sin(2 * math.pi * tod)) * 2.2)
        add_text("NIGHT" if night > 0.5 else "DAY", (140, 80), 22, (220, 220, 235), 3)
        fx['shake'] = 1.2
    elif si == 8:  # 9: weighted shoes (autumn forest trail)
        cam = Cam(3.0, 262, GY - 72)
        beats = [(19.45, 0), (20.5, 1), (21.5, 0)]
        la = [0.06, -0.06]; lb = [0.06, -0.06]; shk = 0.0; ring_t = [-1, 0]
        for bt, k in beats:
            dt = t - bt
            if -0.62 < dt <= 0:
                q = eo((dt + 0.62) / 0.62)
                la[k] = lerp(la[k], 0.75 if k == 1 else -0.65, q); lb[k] = lerp(lb[k], -0.1 if k == 1 else -1.1, q)
            elif 0 < dt <= 0.5:
                q = clamp(1 - dt / 0.12)
                la[k] = lerp(la[k], 0.75 if k == 1 else -0.65, q); lb[k] = lerp(lb[k], -0.1 if k == 1 else -1.1, q)
                shk = max(shk, 11 * math.exp(-dt * 9)); ring_t = [dt, k]
        cam.sx, cam.sy = shake_xy(t, shk + 0.4)
        img = background(cam, 'forest', flick=flick)
        shadow(img, cam, STX, GY + 2, 90, 9)
        stick(img, cam, STX, GY, 1.0, dict(lean=0.18, la=la, lb=lb, aa=[0.2, -0.2], ab=[0.3, 0.1]), 'strain', label=True, t=t)
        if ring_t[0] >= 0: dust_ring(img, cam, STX + (20 if ring_t[1] == 1 else -12), GY, ring_t[0], (70, 110, 160))
        dust(img, t, 0.7, (80, 140, 220))
    else:  # 10: for my master (champion hall)
        cam = Cam(lerp(1.0, 1.2, u), lerp(560, 500, u), lerp(420, 400, u))
        img = background(cam, 'hall', dark=lerp(1.0, 0.78, u), flick=flick)
        shadow(img, cam, STX + 90, GY + 2, 70, 9)
        pose = dict(lean=lerp(0.08, 0.3, u), tilt=lerp(0.0, 0.55, u), la=[0.05, -0.05], lb=[0.05, -0.05], aa=[0.05, -0.1], ab=[0.1, -0.1])
        stick(img, cam, STX + 90, GY, 1.0, pose, 'worry', t=t)
        m = eo(sm(0.0, 0.7, u))
        lifter(img, Cam(1.0, 640, 360), lerp(1500, 1000, m), 720, 1.5, with_rail=False, F=-1, gold=True, shades=True)
        dust(img, t, 0.4)
        fx['fade'] = 1 - sm(23.45, 24.04, t)

    if lt < 0.12 and si != 0: fx['flash'] = max(fx['flash'], 0.18 * (1 - lt / 0.12))
    return finish(img, fx, t)
