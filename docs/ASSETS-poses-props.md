# ASSETS — poses + props (assetsA)

Sheets: `references/poses-test.png`, `references/props-test.png`. Source: `engine/extra/poses.py`, `engine/extra/props.py`.
Part workers only REUSE these; do not redraw them in `parts/pNN/props.py`. Characters come from `engine/extra/cast.py` (`put`, `HERO_18W`, `LILY_9`...).

```python
from engine.shots import *
from engine.extra.cast import *          # put(), HERO_*, LILY_*, DAD, VANCE_GRIN, make_crowd/draw_crowd ...
from engine.extra.poses import *         # pose functions + scene helpers (needs cast)
from engine.extra.props import *         # props (also re-exports anklet)
```
Pose convention: `pose` dict for `stick()`/`put()`; characters face RIGHT (`put(..., flip=True)` = face left). Index 0 = far limb, 1 = near limb.
Props: `prop(img, cam, x, gy, ...)` in WORLD coords, ground = `GY` (610). Prop colours BGR, same flat-vector + ink-outline look as demo2.
Parts come from `docs/STORY.md` (P1..P8).

## POSES (`engine/extra/poses.py`)

| name | what it does | one-line example | parts |
|---|---|---|---|
| `walk_steady(t, rate=1.7, amp=.42, lean=.1, arms='swing')` | the hero's steady walk, legs NEVER stop (arms: `'swing' 'eat' 'sign' 'hang'`) | `put(img, cam, HERO_18W, x, GY, walk_steady(c.t, arms='eat'), 'worry', t=c.t)` | P1-P8 (soup P3, signing P3) |
| `sleep_walk(t, rate=1.4, droop=.62)` | asleep on his feet: head drooping, arms limp, legs go on | `put(img, cam, HERO_18W, x, GY, sleep_walk(c.t), 'calm', t=c.t)` | P2 (hour 30, mailbox), rope/oak |
| `washing_machine(t, rate=2.6)` | pose: left toe planted, right foot marches around it | `spin_fig(img, cam, x, GY, c.t, 0.7, **HERO_18W)` | P4, P5 (3 hours under the window), P8 |
| `spin_fig(img, cam, x, gy, t, rate=.7, **cast_kwargs)` | draws the washing machine: the body turns on the spot (rate = turns/s), legs march | `spin_fig(img, cam, 640, GY, c.t, rate=1.4, **HERO_28)` (P8 = faster) | P4, P5, P8 |
| `jump_catch(img, cam, x, gy, u, t, hero=HERO_18W, lily=LILY_9)` | Lily's game, u 0..1: runs up, jumps, he catches without looking, swings onto his back, piggyback | `jump_catch(img, cam, x, GY, c.u, c.t)` | P4 (year three) |
| `catch_blind(t, u=1)` | his arm sweeps back to scoop, head stays forward, legs walk | `put(img, cam, HERO_28, x, GY, catch_blind(c.t), 'worry', t=c.t)` | P4, P8 (the real catch) |
| `hug(img, cam, x, gy, u, t, hero=HERO_28, lily=LILY_16)` | Lily closes the gap and wraps both arms round him; his arms follow | `hug(img, cam, 560, GY, sm(0, 2, c.lt), c.t)` | P8 (end hug), P1 (morning, `lily=LILY_6`) |
| `open_arms(t, run=True)` | Lily runs / stands with both arms open | `put(img, cam, LILY_6, x, GY, open_arms(c.t), 'happy', t=c.t)` | P1 (morning hug), P2 (arms still open) |
| `lily_run(t, rate=3.4)` | Lily's fast small steps | `put(img, cam, LILY_9, x, GY, lily_run(c.t), 'happy', t=c.t)` | P1, P4 |
| `pair_walk(img, cam, x, gy, t, hero, lily, hero_rate=1.5, ratio=1.0)` | HAND-HOLDING walk, hero x + Lily just ahead; `ratio` = Lily steps per hero step (2.0, then 1.5 in year three) | `pair_walk(img, cam, x, GY, c.t, lily=LILY_9, ratio=2.0)` | P3 (lap + frog), P4, P5 (end) |
| `hand_up(u, wave)` | Lily's raised hand, palm out | `put(img, cam, LILY_10, x, GY, hand_up(sm(0, .4, c.lt)), 'worry', t=c.t)` | P5 ("Not tonight") |
| `hand_to_pocket(u)` | raised hand slides into her pocket, shoulders sag | `put(img, cam, LILY_10, x, GY, hand_to_pocket(c.u), 'worry', t=c.t)` | P5 |
| `palm_out(u)` | hero's own "Not tonight" arm | `put(img, cam, HERO_28, x, GY, palm_out(1), 'worry', t=c.t)` | P5 |
| `limp(t, rate=1.25)` | march-fracture limp, bad leg barely loads | `put(img, cam, HERO_18W, x, GY, limp(c.t), 'strain', t=c.t)` | P2 (week two), P3 |
| `stumble(t, u)` | scrabbling legs, windmill arms (pose only) | `put(..., stumble(c.t, c.u), 'scared')` | P8 |
| `fall_forward(img, cam, x, gy, u, t, who=HERO_28, face='scared')` | stumble, then tips forward and lies on the road (legs still walking); `flip=`/`deg` via put overrides | `fall_forward(img, cam, x, GY, c.u, c.t)` | P8 ("you start to fall") |
| `lily_tuck_reach(u)` / `lily_fall(img, cam, x, y, u, t, lily=LILY_16, flip=False)` | Lily falls back to the ground, knees tucked, arms reaching; (x, y) = her HIP, move y yourself | `lily_fall(img, cam, x, GY - 300 + 280 * c.u, c.u, c.t)` | P1 (opening), P7, P8 |
| `wobble(t, k=1)` | "forgot how to stand": feet apart, knees shaking, arms out | `put(img, cam, HERO_28, x, GY, wobble(c.t), 'scared', t=c.t)` | P8 |
| `feet_together(t, shake=0, held=False)` | legs side by side; `held=True` hand out for Lily's | `put(img, cam, HERO_28, x, GY, feet_together(c.t, .3, held=True), 'calm', t=c.t)` | P8 ("Feet together. Like this.") |
| helpers | `arm_to(pose, k, x, gy, s, target)` IK an arm to a world point; `POSES`, `DRAWERS` dicts | `arm_to(p, 1, x, GY, 1.0, (x + 60, GY - 90))` | any |

## PROPS (`engine/extra/props.py`)

| name | what it is | one-line example | parts |
|---|---|---|---|
| `oak(img, cam, x, gy, s=1, ring=True, dead=1)` | the old OAK + dead-grass RING decal (dead 0 = green -> 1 = dead; `ring_decal()` alone for the ground only) | `oak(img, cam, 900, GY, dead=sm(0, 20, c.t))` | P2 (rope + ring), P3, P5, P6 |
| `rope(img, cam, a, b, sag=22, t=0)` | rope from hero waist `a` to oak `b` (world pts) | `rope(img, cam, info['hip'], (900, GY - 130), t=c.t)` | P2 |
| `mailbox(img, cam, x, gy, hit=-1, flag=False)` | roadside mailbox; `hit` = secs since the bump (post tips, box + letters fly) | `mailbox(img, cam, 700, GY, hit=c.lt - 1.2)` | P2 (hour 30) |
| `sandwich_tray(img, cam, cx, cy, s=1, t)` | tray of 3 sandwiches (put at Lily's hands) | `sandwich_tray(img, cam, hands[1][0], hands[1][1] - 6)` | P2 (day three) |
| `soup_bowl(img, cam, cx, cy, s=1, t)` | soup + steam + spoon | `soup_bowl(img, cam, x + 40, GY - 130, 0.5, c.t)` | P3 (month two) |
| `tv_frame(img, cam, cx, cy, w, kind='tv'/'phone', t, title, content)` | TV / phone frame; returns inner world rect | `tv_frame(img, cam, 640, 330, 700, title="THE MAN WHO CAN'T STOP")` | P3 (viral video, 40 million) |
| `black_truck(img, cam, x, gy, s=1, flip=False, t, lights=True)` | Vance's BLACK TRUCK (~430 px long) | `black_truck(img, cam, 900, GY, flip=True, t=c.t)` | P3 (driveway) |
| `contract(img, cam, cx, cy, w, page=9, hot=False)` | contract page; `hot=True` highlights the one line + big 9 | `contract(img, cam, 640, 360, 420, hot=sm(0, .5, c.lt) > .5)` | P3 (page nine), P6 |
| `countdown_clock(img, cam, cx, cy, w, left, t, hot)` | Vance's red 7-segment clock DDD:HH:MM:SS from `left` seconds | `countdown_clock(img, cam, 640, 300, 520, left=365 * 86400 - c.t * 3600)` | P6 (year nine) |
| `cake(img, cam, x, gy, s=1, squash=0, t)` | 16th BIRTHDAY CAKE; `squash` 0..1 = Vance sits in it | `cake(img, cam, 800, GY, squash=sm(0, .3, c.lt))` | P7, P8 |
| `balloons(img, cam, x, y, n=7, s=1, t, seed)` | balloon cluster tied at (x, y) | `balloons(img, cam, 300, GY - 40, 8, t=c.t, seed=2)` | P7 |
| `table(img, cam, x, gy, w=520, s=1, style=0..2)` | long party table (style = cloth colour: use 2 styles) | `table(img, cam, 400, GY + 20, style=0)` | P7 (both sides of the road) |
| `stage(img, cam, x, tilt=0, gy=GY, s=1, side=-1)` | 30-FOOT STAGE; `tilt` 0..1 tips then collapses onto the road; returns `edge` (where Lily stands) and `deck` corners. Use cam z ~0.3 | `st = stage(img, Cam(.3, x, 330), x, tilt=c.u)` | P7, P8 |
| `bolt(img, cam, cx, cy, s=1, deg=0, pull=0)` | big BOLT close-up; `pull` slides it out | `bolt(img, cam, 560, 360, 1.2, 0, sm(0, .6, c.lt))` | P7 (bolt man) |
| `bolt_cutters(img, cam, cx, cy, s, deg, snap)` | dad's red cutters | `bolt_cutters(img, cam, 790, GY - 150, .9, 20, 1)` | P6 (gate) |
| `wall(img, cam, x, gy, w=520, h=270)` | brick wall across the road | `wall(img, cam, 900, GY)` | P6 |
| `gate(img, cam, x, gy, w, h, cut=0)` | locked steel gate + chain + padlock; `cut` 0..1 chain cut, leaves open | `gate(img, cam, 800, GY, cut=sm(0, .8, c.lt))` | P6 |
| `camera_tripod(img, cam, x, gy, s=1, flip=False, t)` | TV camera on tripod, blinking REC | `camera_tripod(img, cam, 1000, GY, flip=True, t=c.t)` | P5 (end of the street), P6, P7 |
| `earth_moon(img, cam, cx, cy, w, miles, around=False)` | Earth -> Moon diagram (miles/239000), or `around=True` (miles/26000 laps) | `earth_moon(img, cam, 640, 360, 1000, 200000)` | P4 (26,000 = once round), P6 (200,000 vs Moon) |
| `curtain_window(img, cam, x, y, w=210, h=280, shadow_a=1, peek=0, t)` | Lily's lit window, sheer curtain + her shadow; `peek` pulls the curtain | `curtain_window(img, cam, 640, 300, peek=sm(0, 1, c.lt))` | P5 (the longest lap, laugh) |
| `frog(img, cam, x, gy, s=1, hop=0, t)` | Lily's frog | `frog(img, cam, x, GY, hop=(c.lt * 1.2) % 1)` | P3 (the frog story) |
| `heels(img, cam, cx, cy, s=1, state='wet'/'bandaged')` | close-up of socked heels, burst blisters / gauze | `heels(img, cam, 640, 420, state='wet', t=c.t)` | P2 (hour ten) |
| `taped_shoes(img, cam, cx, cy, s=1, deg=0, t)` | duct-taped sneakers, flapping sole | `taped_shoes(img, cam, 640, GY, t=c.t)` | P3 (parents broke) |
| `ring_decal`, `anklet` | the ring on the ground alone; iron anklet (from story_props) | `anklet(img, cam, (640, 470), 60, c.t)` | P1, P2, P8 |
| helper class `X(cam, ox, oy, s, deg, flip)` | local drawing frame with ink outlines (`poly rect circ line ink pl`), used by every prop | `o = X(cam, x, gy); o.rect(img, -20, -40, 20, 0, WOOD)` | new props |

## Notes
- Legs keep walking: after the first Click always use `walk_steady` / `limp` / `sleep_walk` (not `pose_stand`) for the hero while he moves.
- `jump_catch`, `hug`, `pair_walk` draw BOTH people; `hug` and `jump_catch` use the heights of `HERO_*`/`LILY_*` (change with `hero=`/`lily=`).
- Numbers and names are chips from the script (see docs/SOUND.md): props draw no text except the page number on `contract`, the TV `title` and the EARTH/MOON labels.
- Regenerate sheets: `python3 -m engine.extra.poses` and `python3 -m engine.extra.props`.
