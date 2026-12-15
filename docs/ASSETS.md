# ASSETS — catalog for the part workers (p01 – p08)

**Reuse, never redraw.** Everything shared lives in `engine/extra/`. Do not copy these into `parts/pNN/props.py`; only add something there if it is really new and only used by your part.
Timeline / continuity: `docs/STORY.md` · sound: `docs/SOUND.md` · locked look: `LOOK.md`.

One import block gives you everything:

```python
from engine.shots import *
from engine.extra.cast import *     # put(), HERO_*, LILY_*, DAD ... make_crowd/draw_crowd, lily_age, extra, names()
from engine.extra.poses import *    # walk_steady, spin_fig, hug, pair_walk ... (needs cast)
from engine.extra.props import *    # oak, rope, stage, cake, contract ... (also re-exports anklet)
from engine.extra.envs import *     # registers all 28 new envs in ENVS + walk_land(t, season, tod)
```

Contact sheets (look at them first): `references/cast3-test.png` (cast) · `references/poses-test.png` · `references/props-test.png` · `references/envs-sheet.jpg` (all 28 envs, labelled; per-group `envs-A..D.jpg`).
Characters face RIGHT; `put(..., flip=True)` = face left. Colours are BGR. Ground line = `GY` (610).
Part-by-part use below is taken from the STORY.md timeline (P1..P8); treat it as a guide, not a limit.

## 1. CAST (`engine/extra/cast.py`)

Draw with `put(img, cam, NAME_or_dict, x, GY, pose, face, t=c.t, flip=False)`. `NAME` is a cast key (string) or the kwargs dict itself. `put()` adds the decorations (Vance teeth, bolt-man cap, crew headset...). `names()` lists every key.

| name | who | how to use | parts |
|---|---|---|---|
| `HERO_18` | hero, 18, yellow hoodie, BEFORE the first Click | `put(img, cam, HERO_18, x, GY, pose_stand(c.t), 'calm', t=c.t)` | P1 (before the anklet) |
| `HERO_18W` | hero 18, anklet on (weighted look) | `put(img, cam, HERO_18W, x, GY, walk_steady(c.t), 'worry', t=c.t)` | P1 (after Click) - P4 |
| `HERO_28` | hero 28, same hoodie, a bit taller, tired | `put(img, cam, HERO_28, x, GY, walk_steady(c.t), 'worry', t=c.t)` | P7, P8 (and year 9-10 shots in P6) |
| `LILY_6` / `LILY_9` / `LILY_10` / `LILY_16` | Lily, pink dress, pigtails, scale .62 / .78 / .80 / .92 | `put(img, cam, LILY_9, x, GY, lily_run(c.t), 'happy', t=c.t)` | P1 (6) · P3-P4 (6-9) · P5 (10) · P7-P8 (16) |
| `lily_age(age, **over)` | Lily at any age 6..16 (scale interpolated) | `put(img, cam, lily_age(12.5), x, GY, pose_stand(c.t), t=c.t)` | P4 time-passing |
| `DAD` | red flannel shirt, green cap | `put(img, cam, 'DAD', x, GY, pose_stand(c.t), 'calm', t=c.t)` | P2 (rope + oak), P3, P6 (cuts the chain) |
| `MOM` | teal dress, long hair (barely in the script: "your parents") | `put(img, cam, 'MOM', x, GY, pose_stand(c.t), t=c.t)` | P1, P3 |
| `VANCE` / `VANCE_GRIN` | Mr. Vance, dark suit, red tie, slick hair; `VANCE_GRIN` adds the HUGE white teeth (`teeth=0.5` for half) | `put(img, cam, 'VANCE_GRIN', x, GY, pose_stand(c.t), 'happy', flip=True, t=c.t)` | P3, P4, P6, P7, P8 |
| `BOLT_MAN` | Vance's man, grey jumpsuit, navy cap | `put(img, cam, 'BOLT_MAN', x, GY, pose_stand(c.t), t=c.t)` | P7 (pulls the bolt), P8 (points at Vance) |
| `OLD_WOMAN` | purple shawl, grey bun, stoops by default | `put(img, cam, 'OLD_WOMAN', x, GY, stand('OLD_WOMAN', c.t), t=c.t)` | P1 (bus stop, the anklet) |
| `DOCTOR_1..4` (`DOCTOR` = 1, list `DOCTORS`) | white coats; 4th keeps his chin down and never meets his eye | `put(img, cam, DOCTORS[3], x, GY, stand('DOCTOR_4', c.t), t=c.t)` | P1 (3 shrug, the 4th won't look) |
| `CREW` | camera operator: headset + shoulder camera | `put(img, cam, 'CREW', x, GY, pose_stand(c.t), t=c.t)` | P5 (end of the street), P6, P7 |
| `extra(i)` / `'EXTRA_<n>'` | plain town person (6 colours, 6 hairs) | `put(img, cam, 'EXTRA_7', x, GY, pose_stand(c.t), t=c.t)` | P4, P5, P7 crowds |
| `make_crowd(n, x0, x1, seed, ...)` + `draw_crowd(img, cam, crowd, t, walk=, cheer=, flip=)` | cheap crowd of 40+ stick extras | `crowd = make_crowd(40, 100, 1180); draw_crowd(img, cam, crowd, c.t, cheer=sm(0, 2, c.lt))` | P4 (crowds), P7 (whole town) |
| `spec(name, **over)` / `stand(name, t)` / `names()` | kwargs with overrides · idle pose that respects the person · list of keys | `spec('LILY_9', s=.8)` | any |

Rules: Lily's age/scale must match the year (STORY.md). Hero has NO anklet before the first Click; legs never stop walking after it (use `walk_steady`, never `pose_stand`, while he moves).

## 2. POSES (`engine/extra/poses.py`)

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

## 3. PROPS (`engine/extra/props.py`)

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

### Notes (poses + props)
- Legs keep walking: after the first Click always use `walk_steady` / `limp` / `sleep_walk` (not `pose_stand`) for the hero while he moves.
- `jump_catch`, `hug`, `pair_walk` draw BOTH people; `hug` and `jump_catch` use the heights of `HERO_*`/`LILY_*` (change with `hero=`/`lily=`).
- Numbers and names are chips from the script (see docs/SOUND.md): props draw no text except the page number on `contract`, the TV `title` and the EARTH/MOON labels.
- Regenerate sheets: `python3 -m engine.extra.poses` and `python3 -m engine.extra.props`.

---

## 4. ENVIRONMENTS (`engine/extra/envs.py`, sources `envs_1..4.py`)

`from engine.extra.envs import *` registers all 28 below in `ENVS` (`len(ENVS)` is 53 with the older ones). Use:
`img = background(cam, 'lawn_ring_dusk', off_far, off_mid, off_floor, dark=1.0, flick=c.flick)`  (or `scene(c, env, cam, hero=...)`), then draw cast / props on top.
Rule: NEVER the same background for the whole part; time of day follows the story (dusk -> night over a walk).
Each env is a still wide frame (they scroll sideways with the offsets). Sheet: `references/envs-sheet.jpg`.

| env | what / when it looks like | parts (STORY.md) |
|---|---|---|
| `lawn_ring_day` | front lawn, big oak, dead-grass RING, porch + Lily's window, bright day | P2 (rope + ring, grass dies), P3, P5 (home week) |
| `lawn_ring_dusk` | same lawn at sunset, window lit | P3 (nightly lap + frog story), P5 |
| `lawn_ring_night` | same lawn at night, only the window lit | P5 (longest lap, Lily's shadow, washing machine under the window) |
| `kitchen` | family kitchen, checker floor, gingham curtains, morning light | P1 (cereal morning), P3 (soup) |
| `living_room` | living room, sofa, rug, photos, lamp, night window | P3 (parents broke, taped shoes), P5 |
| `dad_garage` | Dad's garage, tool wall, workbench, rolled rope | P2 (dad ties the rope), P6 (bolt cutters) |
| `mailbox_street` | quiet street at sunset, row of mailboxes, white fences | P2 (hour thirty, the mailbox) |
| `desert_day` | orange desert, mesas, cactus, dead tree, big sun | P4 (year one, deserts) |
| `desert_night` | desert under stars and moon | P4 |
| `city_street_day` | coloured shop fronts, cafe, traffic light, car | P4 (cities), P3 (a new road every week) |
| `city_street_night` | the same street at night, lit windows, lamps | P4 |
| `bridge_day` | suspension bridge over a bay, boats, skyline | P4 (bridges) |
| `highway` | sunset highway, pylons, exit sign, truck | P4 |
| `mountain_pass` | snow peaks, pines, "PASS" sign | P4 |
| `snow_road` | snowy road, snow pines, guard rail, lamp | P4 (winter), P6 time-passing |
| `rain_road` | storm, lightning, wet road, gas station | P4, P6 time-passing |
| `tv_studio` | purple TV set, ON AIR sign, desk, spotlights, camera | P3 (viral video), P6 (ratings), P8 (live TV) |
| `driveway_truck` | home driveway with Vance's black truck spot | P3 (black truck, Vance arrives) |
| `meeting_room` | glass meeting room, ratings chart, long table | P6 ("What if he stopped early?") |
| `vance_office` | wood office, red rug, city at night, big desk | P3 (contract, page nine), P6 (Vance reads page nine) |
| `road_wall` | brick wall across the road, hazard stripes | P6 (curve around the wall) |
| `road_gate` | locked steel gate + chain, night, lamp | P6 (dad cuts the chain) |
| `party_road` | road with long tables, balloons, bunting, "HAPPY 16th LILY", town | P7 (the party on the road) |
| `stage_front` | the 30-foot stage's front side, lights, dusk | P7 (Vance's stage, Lily at the edge) |
| `sunset_hill_road` | long road toward a hill, sun setting | P7 ("4 minutes away"), P8 |
| `sunset_hill_close` | the sun at the hilltop, very big and close | P8 (sun touches the hill, Click) |
| `stage_ruins_road` | collapsed stage on the road, confetti, bunting | P8 (after the fall) |
| `cake_stage` | red curtain stage, big "16" cake position, spotlights | P8 (Vance sits in the cake on live TV) |

`walk_land(t, season=1.0, tod=0.25, v=0.55)` returns a full frame (H, W, 3) of a walking landscape: season 0 spring, 1 summer, 2 autumn, 3 winter (or names), tod 0 dawn, .25 day, .5 dusk, .75 night (or names). Pass season/tod as functions of `u` to make time fly. Draw the hero on top yourself.
`img = walk_land(c.lt, season=c.u * 4, tod=(c.u * 3) % 1)` -> P2 (day/week passing), P4 (years), P6 (year nine).

Older envs (already in `engine/extra/story_props.py`, import it): `porch, porch_side, yard, street_am, garden, bedroom, bed_window, corridor, exam_room, office, bus_stop, night_street, night_road, night_bridge, night_field, night_ditch, night_hill, night_town, lamp_alley`, and base `rail, gym, track, warehouse, forest, hall`. Mostly P1 (porch, bedroom, corridor/exam_room for the doctors, bus_stop at night).
Note: the lawn_ring_* envs already contain the oak and ring; the `oak()` prop is for other backgrounds or the dead-grass animation (`dead=` 0..1). `mailbox_street` has its own background mailboxes; put the `mailbox()` prop (hit animation) between them.

## 5. ONE FULL SHOT (environment + cast + pose + prop)

P2, hour thirty: the hero sleep-walks into the mailbox. Tested: it renders.

```python
from engine.shots import *
from engine.extra.cast import *
from engine.extra.poses import *
from engine.extra.props import *
from engine.extra.envs import *

def shot(c):                                   # c: the shot clock (c.t, c.lt, c.u, c.flick)
    cam = Cam(1.0, W / 2, H / 2)
    img = background(cam, 'mailbox_street', 0, 0, 0, 1.0, c.flick)       # environment
    mailbox(img, cam, 800, GY, hit=c.lt - 1.2)                           # prop (bumps at 1.2 s)
    shadow(img, cam, 560, GY, 40, 7)
    put(img, cam, HERO_18W, 560, GY, sleep_walk(c.t), 'calm', t=c.t)     # cast + pose (legs never stop)
    return img
```

Add the anklet close-up with `anklet(img, cam, (640, 470), 60, c.t)`, a chip/caption via the engine as in `docs/SOUND.md`.
Run the engine your usual way (`tools/render_part.py pNN`); stills for checking: see `still()` in `engine/extra/envs_3.py`.

---

Sources: `engine/extra/cast.py`, `poses.py`, `props.py`, `envs.py` (+ `envs_1..4.py`). Poses/props tables are copied from `docs/ASSETS-poses-props.md` (assetsA).
