# ENGINE quick reference (`from engine.shots import *` gives everything)
Screen 1280x720, world = screen at zoom 1. Horizon y=`HZ`=470, ground line `GY`=610 (characters stand here), hero default x=`STX`=250, lifter x=`LX0`=950.
**Colours inside drawing code are BGR (OpenCV). `add_text` colour is RGB.**

## Sound, transitions, text: READ docs/SOUND.md (mandatory). `chip()`, captions (`words=`), `opts` with trans/amb/sfx.

## Shots
`SHOTS=[(t0,t1,fn),...]`, `render=make_render(SHOTS,TOTAL)`. `fn(c)->img`. `c.t` secs in part, `c.lt` secs in shot, `c.u` 0..1 progress, `c.dur`, `c.fx` dict(flash,fade,red,shake,speed), `c.flick`.
`c.cam(z=(a,b),cx=(a,b),cy=(a,b),shake=px)` -> `Cam` (moves a->b over the shot). Zoom is crisp: characters are vector-drawn at zoom.
`scene(c, env, cam, hero=dict(x,s,pose,face,lift,label,gy), lifter_=dict(x,s,phi,F,crouch,lunge,trail,gold,shades,with_rail,bob,gy), dark=1.0, dust_wind=None)` -> img (background+shadows+lifter+hero).
Fade the last shot of the video: `c.fx['fade']=1-sm(TOTAL-0.6,TOTAL,c.t)`. First shot fade-in: `sm(0,0.5,c.lt)`.

## Backgrounds
`background(cam, env, offf, offm, offfl, dark, flick)`; env in `ENVS`: `rail` (dusk yard) `gym` `track` (stadium) `warehouse` `forest` (autumn) `hall` (champion hall). offf/offm/offfl = scroll px of far/mid/floor layers (use for parallax runs).
`landscape(lt, tod, sf, v)` live scene: lt = secs, tod 0..1 day cycle (0 dawn .25 noon .5 dusk .75 night), sf 0..4 season (0 spring,1 summer,2 autumn,3 winter), v = run speed multiplier. Returns img.
Add a new env: in `parts/pNN/props.py` build `wall (470 x 2560 BGR)`, `mid (480 x 2560 BGR, black = transparent)`, `floor (250 x 2560 BGR)`, `lights (720x1280 additive)` and `ENVS['name']=mk_env(wall,mid,floor,lights)` (see `env_gym` in core.py as model; period 2560 px so it can scroll).

## Characters (angles in radians from straight-down, + = toward facing/right)
`stick(img,cam,x,gy,s,pose,face,lift=0,bsz=0.9,weighted=True,label=False,t=0,outfit='hoodie',hair='spiky',glasses=False)` face: 'worry' 'scared' 'strain' 'happy' 'calm'; outfit: hoodie(HERO) dress(Lily) coat(doctor) shawl(old woman); hair: spiky pigtails bun short. Cast table in LOOK.md. pose keys: lean, tilt(head), la[2]/lb[2] (thigh/shin back,front leg), aa[2]/ab[2] (upper/fore arm back,front), hx (body shift), sweat(0/1). Helpers: `pose_stand(t,lean)`, `pose_run(phase,amp,lean,droop)` (phase = t*2π*steps/s). Returns dict(hip,sh,hc,knees,ankles,hands) in world coords (use for rings/chains).
`lifter(img,cam,x,gy,s,phi=REST,F=-1,with_rail=True,crouch,lunge,trail=(),hand_base,bob,gold,shades,rail_len)` F=-1 faces left. Rail angle phi: REST (=π-0.18, tip at hero knee height), swing wind-up -1.05 -> -(π+0.18).
`rail(img,cam,p0,p1,th)` any steel beam. `chain(img,cam,a,b,sag)`. `shadow(img,cam,x,y,rx,ry)`.
## FX
`dust(img,t,wind,col)`, `dust_ring(img,cam,x,y,secs_since_impact)`, `speed_lines(img,t,amt,...)` (or `c.fx['speed']=0..1`), `spot(img,cx,cy,rx,ry,amp,col)` light pool (screen px), `shake_xy(t,amp)`, `add_text(text,(x,y),size,(R,G,B),stroke)` screen coords, centered. Helpers: `lerp clamp sm(a,b,x) eo(x) bump(u,a,b)`.
Impacts: `c.fx['flash']=0.5*max(0,1-(c.lt-t_hit)/0.1)` + shake via `c.cam(..., shake=10)` for 0.3 s.
Worked examples: `parts/_template/scenes.py` (3 shots) and `parts/demo/scenes.py` (full 24 s hand-coded).
