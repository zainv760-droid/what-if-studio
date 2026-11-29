import React from 'react';
import {
  Hero, Pose, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN,
  Basement, BasementStage, SteelDoorFace, Glow, stand,
  SCH, SchLabel, FONT, ShotProps, Expr, rnd,
} from '../../engine';
import { headOf, ChapterCard } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { YOU, standAt, RED } from '../bunker-p01/shots';
import { Card, SchFrame } from '../bunker-p05/shots';
import { R, LIVED, GP, GaryAt, Rm, YC, pulse, Clock, INK, SKIN, BULB_COL } from '../bunker-p08/shots';
import { MonFeed, GrantFig, Hall, SCR } from '../bunker-p09/shots';

// "bunker" part 10: "Nine: the torch". Mr. Grant: "You have until sunrise. Then we cut." A hiss, sparks fly under the door, a
// white-hot line crawls across the steel (SteelDoorFace `cut`), burning smell, "It will take hours ... I'm patient." You look
// for a plan (radio, mini fridge, banana flashlight), drag the ONE chair in front of the door and sit, Gary watches, sparks /
// silence / sparks, the line grows, eyes sting, hands tremble, then the hissing stops. Mr. Grant leans to the pipe: "I brought
// someone who wants to say hello." Grant only on the monitor / as a voice (the door opens in p12). Stage: LIVED, tally 170.

const ST: BasementStage = { ...LIVED, tally: 170 };
const GRANT = LOOKS.suit;
const FIRE = '#FFB347';
const BLUE = '#8FD8FF';

// ---------------------------------------------------------------- bits
const Sparks: React.FC<{ t: number; x: number; y: number; n?: number; vx?: number; vy?: number; g?: number; s?: number; o?: number }> = ({ t, x, y, n = 26, vx = 260, vy = -240, g = 520, s = 1, o = 1 }) => (
  <g strokeLinecap="round" opacity={o}>
    {Array.from({ length: n }).map((_, i) => {
      const ph = (t * 0.045 + rnd(11, i)) % 1;
      const ang = (rnd(3, i) - 0.5) * 1.6;
      const dx = (vx * (0.4 + rnd(5, i)) * Math.cos(ang) + (rnd(7, i) - 0.5) * 120) * ph * s;
      const dy = (vy * (0.4 + rnd(9, i)) * Math.cos(ang) * ph + g * ph * ph) * s;
      const px = x + dx;
      const py = y + dy;
      return <path key={i} d={`M ${px} ${py} l ${-dx * 0.06} ${-dy * 0.06 - 4}`} stroke={i % 3 ? FIRE : '#FFF2C0'} strokeWidth={(3 + rnd(2, i) * 4) * s} opacity={1 - ph} />;
    })}
  </g>
);

/** The door face close-up: camera follows the white-hot tip when `follow`. */
const DoorCut: React.FC<{ t: number; len: number; cut: [number, number]; z: [number, number]; follow?: boolean; dark?: number; sparks?: number; glow?: number }> = ({ t, len, cut, z, follow = true, dark = 0.3, sparks = 1, glow = 1 }) => {
  const c = kf(t, [[0, cut[0]], [len, cut[1]]]);
  const run = c * (1105 + 640);
  const tip = run <= 1105 ? { x: 1244, y: 1220 - run } : { x: 1244 - (run - 1105), y: 115 };
  const cx = follow ? tip.x : 960;
  const cy = follow ? tip.y : 520;
  return (
    <g transform={camT(follow ? lerp(960, cx, 0.8) : cx, follow ? lerp(520, cy, 0.8) : cy, kf(t, [[0, z[0]], [len, z[1]]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2C34" />
      <SteelDoorFace x={560} y={-80} w={800} h={1300} wheel={0} cut={c} t={t} />
      <Glow x={960} y={-60} r={700} o={0.25} />
      {c > 0 ? <Glow x={tip.x} y={tip.y} r={260} o={0.5 * glow} /> : null}
      {c > 0 && sparks > 0 ? <Sparks t={t} x={tip.x} y={tip.y} vx={220} vy={-120} g={600} s={1.1} o={sparks} /> : null}
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={dark} />
    </g>
  );
};

/** The torch: a red gas tank by Grant's feet, a hose, a nozzle in his hand (feed coordinates). */
const TorchProp: React.FC<{ t: number; lit?: number }> = ({ t, lit = 0 }) => (
  <g stroke={INK} strokeWidth={5} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={1210} cy={835} rx={60} ry={12} fill="#000" opacity={0.4} stroke="none" />
    <rect x={1160} y={600} width={100} height={236} rx={40} fill="#C23A2E" />
    <rect x={1182} y={566} width={56} height={44} rx={10} fill="#7A808A" />
    <path d="M 1210 568 Q 1210 500 1130 560 Q 1070 600 1050 600" fill="none" stroke="#2A2C34" strokeWidth={9} />
    <path d="M 1040 596 L 1000 650" stroke="#9AA0AA" strokeWidth={12} />
    {lit > 0 ? (
      <g transform={`translate(1000 650) rotate(${-20 + Math.sin(t * 1.3) * 3})`} opacity={lit} stroke="none">
        <path d="M 0 0 Q 18 40 0 96 Q -18 40 0 0 Z" fill={BLUE} />
        <path d="M 0 0 Q 8 30 0 62 Q -8 30 0 0 Z" fill="#FFFFFF" />
      </g>
    ) : null}
  </g>
);

const Chair: React.FC<{ x: number; y: number; s: number; rot?: number }> = ({ x, y, s, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke="#2A2026" strokeWidth={7 * s} strokeLinecap="round">
    <ellipse cx={6} cy={2} rx={60 * s} ry={10 * s} fill="#000" stroke="none" opacity={0.3} />
    <path d={`M ${-40 * s} 0 L ${-40 * s} ${-90 * s} M ${40 * s} 0 L ${40 * s} ${-90 * s} M ${-40 * s} ${-90 * s} L ${-40 * s} ${-190 * s}`} />
    <rect x={-48 * s} y={-100 * s} width={96 * s} height={14 * s} fill="#7A5A44" stroke="none" />
    <rect x={-46 * s} y={-190 * s} width={14 * s} height={96 * s} fill="#7A5A44" stroke="none" />
  </g>
);

const DOORBASE = R.P(0.15, 1, 0.3);

// ---------------------------------------------------------------- S1: chapter card
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="9" name="THE TORCH" bg={<g transform={camT(R.P(0.2, 0.7, 0.2).x, R.P(0.2, 0.7, 0.2).y, 2.0)}><Basement t={t + 1500} id="q1" stage={ST} /></g>} />
);

// ---------------------------------------------------------------- S2: you have until sunrise (Grant on the monitor, the tank by his side)
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="q2" fz={[1.3, 1.5]} fc={[1010, 600]}>
    <TorchProp t={t} />
    <GrantFig t={t} />
  </MonFeed>
);

// ---------------------------------------------------------------- S3: sunrise (the deadline)
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 4)));
  const sunY = lerp(860, 600, k);
  const mix = (a: number, b: number) => Math.round(lerp(a, b, k));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.07]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`rgb(${mix(20, 88)} ${mix(24, 52)} ${mix(54, 92)})`} />
      <rect x={-400} y={500} width={2720} height={400} fill={`rgb(${mix(40, 255)} ${mix(30, 150)} ${mix(60, 80)})`} opacity={0.35 * k + 0.05} />
      {Array.from({ length: 24 }).map((_, i) => <circle key={i} cx={rnd(2, i) * 1920} cy={rnd(4, i) * 480} r={2 + rnd(6, i) * 3} fill="#F6EFE3" opacity={(1 - k) * 0.8} />)}
      <circle cx={960} cy={sunY} r={260 + k * 60} fill="#FFC46A" opacity={0.25} />
      <circle cx={960} cy={sunY} r={190} fill="#FFD98A" stroke={INK} strokeWidth={10} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${960 + Math.cos(i * 0.52) * 240} ${sunY + Math.sin(i * 0.52) * 240} L ${960 + Math.cos(i * 0.52) * (300 + k * 40)} ${sunY + Math.sin(i * 0.52) * (300 + k * 40)}`} stroke="#FFD98A" strokeWidth={14} strokeLinecap="round" opacity={0.6 * k} />)}
      <rect x={-400} y={780} width={2720} height={700} fill="#1A1622" />
      <path d="M -400 780 L 2320 780" stroke={INK} strokeWidth={10} />
    </g>
  );
};

// ---------------------------------------------------------------- S4: then we cut (Grant close, torch glow)
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf({ x: 960, y: 830 - LEG_LEN * 1.25, scale: 1.25 });
  return (
    <MonFeed t={t} len={len} id="q4" fz={[2.8, 3.3]} fc={[h.x, h.y + 30]} lamp={0.7}>
      <GrantFig t={t} grin={kf(t, [[0, 0], [14, 0], [20, 1]])} />
      <Glow x={h.x + 20} y={h.y + 110} r={260} o={0.2 + (t > 20 ? 0.25 : 0)} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S5: a hiss (the nozzle lights)
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const fl = clamp((t - 8) / 6);
  return (
    <Card t={t} len={len} bg="#15171F" glow="#8FD8FF">
      <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
        <path d="M -400 440 L 560 480 L 560 620 L -400 660 Z" fill="#7A808A" />
        <path d="M -400 460 L 560 490 L 560 510 L -400 480 Z" fill="#FFFFFF" opacity={0.2} stroke="none" />
        <path d="M 560 470 L 760 520 L 760 580 L 560 630 Z" fill="#B8BEC8" />
        <rect x={740} y={510} width={40} height={80} fill="#2A2C34" />
      </g>
      {fl > 0 ? (
        <g transform={`translate(780 550)`} opacity={fl}>
          <path d={`M 0 -36 Q ${520 * fl} -20 ${740 * fl} ${Math.sin(t) * 6} Q ${520 * fl} 20 0 36 Z`} fill={BLUE} opacity={0.8} />
          <path d={`M 0 -18 Q ${300 * fl} -10 ${440 * fl} 0 Q ${300 * fl} 10 0 18 Z`} fill="#FFFFFF" />
        </g>
      ) : null}
      <Glow x={1100} y={550} r={600} o={0.5 * fl} />
    </Card>
  );
};

// ---------------------------------------------------------------- S6: sparks fly under the door (low angle)
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.1]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#1A1B22" />
    <rect x={260} y={-300} width={1400} height={1040} fill="#4A505C" stroke={INK} strokeWidth={10} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={320 + i * 420} cy={680} r={14} fill="#8A909C" />)}
    <rect x={260} y={730} width={1400} height={14} fill="#FFE3A0" />
    <rect x={-400} y={744} width={2720} height={800} fill="#22232A" />
    <Glow x={960} y={750} r={800} o={0.5} />
    <Sparks t={t} x={960} y={748} n={36} vx={520} vy={-220} g={900} />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.15} />
  </g>
);

// ---------------------------------------------------------------- S7: you jump (sparks light your face)
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q7" stage={ST} z={[3.0, 3.3]} dx={-90} bulb={0.8} shakeT={2}
    face={[[0, 'shock']]} pose={{ yaw: -0.6, look: -1, headTilt: kf(t, [[0, 6], [10, -2]], easeOut) }}
    over={<Glow x={300} y={620} r={520} o={0.4 + 0.15 * Math.sin(t)} />} />
);

// ---------------------------------------------------------------- S8 / S9: a white-hot line crawls across the steel
export const S8: React.FC<ShotProps> = ({ t, len }) => <DoorCut t={t} len={len} cut={[0.12, 0.32]} z={[1.0, 1.35]} follow={false} />;
export const S9: React.FC<ShotProps> = ({ t, len }) => <DoorCut t={t} len={len} cut={[0.32, 0.5]} z={[2.6, 3.0]} />;

// ---------------------------------------------------------------- S10: your heart pounds
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const pp = Math.max(pulse(t, 6), pulse(t, 20));
  return (
    <YC t={t} len={len} id="q10" stage={ST} z={[3.6, 4.2]} dx={20} dark={0.15} face={[[0, 'worried'], [12, 'shock']]}
      pose={{ yaw: 0.2, look: 0.1 }}
      over={<rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={pp * 0.2} style={{ mixBlendMode: 'screen' }} />} />
  );
};

// ---------------------------------------------------------------- S11 / S12: the room fills with a burning smell
const Smoke: React.FC<{ t: number; x: number; y: number; w?: number }> = ({ t, x, y, w = 500 }) => (
  <g filter="url(#blur10)">
    {Array.from({ length: 16 }).map((_, i) => {
      const ph = (t * 0.012 + rnd(3, i)) % 1;
      return <ellipse key={i} cx={x + ph * w + (rnd(5, i) - 0.5) * 120} cy={y - ph * 330 - rnd(7, i) * 90} rx={70 + ph * 90} ry={46 + ph * 50} fill="#9A9AA4" opacity={0.5 * Math.sin(ph * Math.PI)} />;
    })}
  </g>
);
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.55);
  const d = R.P(0.2, 0.8, 0.05);
  return (
    <Rm t={t + 0} len={len} id="q11" stage={{ ...ST, cut: 0.5 }} cx={960} cy={560} z={[1.0, 1.15]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.4, look: -0.6, tilt: 1, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried'], [14, 'oops']] }]}>
      <GaryAt plain />
      <Smoke t={t} x={d.x} y={d.y + 80} w={700} />
    </Rm>
  );
};
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q12" stage={ST} z={[3.5, 3.8]} dx={10} dark={0.1} face={[[0, 'oops']]}
    pose={{ yaw: 0.1, look: 0, headTilt: Math.sin(t / 3) * 3 }}
    over={<g>{[0, 1, 2].map((i) => <path key={i} d={`M ${1250 + i * 80} ${700 - ((t * 3 + i * 40) % 200)} q 30 -30 0 -60 q -30 -30 0 -60`} fill="none" stroke="#9AD58A" strokeWidth={12} strokeLinecap="round" opacity={0.7} />)}</g>}
    />
);

// ---------------------------------------------------------------- S13: it will take hours (a clock racing)
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="q13">
    <Clock x={960} y={560} s={1.6} hand={t * 40} />
    <SchLabel x={960} y={170} t={t - 2} text="HOURS" size={80} color="#FF9A5A" />
  </SchFrame>
);

// ---------------------------------------------------------------- S14: he says kindly
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf({ x: 960, y: 830 - LEG_LEN * 1.25, scale: 1.25 });
  return (
    <MonFeed t={t} len={len} id="q14" fz={[2.2, 2.5]} fc={[h.x, h.y + 70]}>
      <TorchProp t={t} lit={1} />
      <GrantFig t={t} face={[[0, 'happy']]} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S15: but I'm patient
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf({ x: 960, y: 830 - LEG_LEN * 1.25, scale: 1.25 });
  return (
    <MonFeed t={t} len={len} id="q15" fz={[3.2, 3.6]} fc={[h.x, h.y + 20]} lamp={0.8}>
      <GrantFig t={t} grin={kf(t, [[0, 0], [8, 1]])} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S16: you look for a plan
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.55, 0.5);
  return (
    <Rm t={t} len={len} id="q16" stage={ST} cx={sp.x - 20} cy={sp.y - 130} z={[1.8, 1.9]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: kf(t, [[0, 0.6], [14, -0.6], [28, 0.7]], easeOut), look: kf(t, [[0, 0.8], [14, -0.8], [28, 0.8]], easeOut), tilt: 1, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried']] }]} />
  );
};

// ---------------------------------------------------------------- S17: any plan (question marks)
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q17" stage={ST} z={[3.3, 3.5]} dx={30} face={[[0, 'worried']]}
    pose={{ yaw: 0.25, look: kf(t, [[0, 0.8], [14, -0.8]]), headTilt: 4 }}
    over={<g>{[0, 1, 2].map((i) => <text key={i} x={1300 + i * 120} y={360 - i * 40} fontFamily={FONT.title} fontWeight={800} fontSize={140} fill="#E9C0FF" textAnchor="middle" opacity={clamp((t - 3 - i * 4) / 5) * 0.85}>?</text>)}</g>} />
);

// ---------------------------------------------------------------- S18-S20: the things you have
const radioP = R.P(0.63, 0.86, 0.4);
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q18" stage={ST} cx={radioP.x} cy={radioP.y - 20} z={[4.4, 5.0]} />
);
const fridgeP = R.P(0.278, 0.9, 0.21);
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q19" stage={ST} cx={fridgeP.x} cy={fridgeP.y - 30} z={[3.6, 4.1]} />
);
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp(t / 7));
  return (
    <Card t={t} len={len} bg="#2E2C22" glow="#FFE070">
      <Glow x={1500} y={440} r={700} o={0.4} />
      <g transform={`translate(900 560) rotate(-18) scale(${k})`} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
        <path d="M -420 60 Q -300 -120 0 -110 Q 300 -100 400 -20 L 430 -10 L 430 70 L 380 80 Q 280 20 0 40 Q -260 60 -380 140 Q -430 130 -420 60 Z" fill="#F2D24A" />
        <path d="M -380 90 Q -250 -40 0 -60" fill="none" stroke="#FFF3A0" strokeWidth={14} opacity={0.7} />
        <rect x={400} y={-30} width={70} height={110} rx={14} fill="#B8BEC8" />
        <path d="M 470 -10 L 1400 -260 L 1400 330 L 470 70 Z" fill="#FFF3C0" opacity={0.28} stroke="none" />
        <circle cx={-410} cy={80} r={12} fill="#4A3A22" />
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S21: you are not ready for this
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q21" stage={ST} z={[3.2, 3.9]} dx={0} dark={0.2} face={[[0, 'worried'], [14, 'tired']]}
    pose={{ yaw: 0.1, look: 0, headTilt: kf(t, [[0, 0], [len, -6]]) }} />
);

// ---------------------------------------------------------------- S22 / S23: you drag the one chair in front of the door
const NOBED: BasementStage = { ...ST, bed: false, gary: false };
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const f = easeOut(clamp(t / (len - 4)));
  const cw = 0.3;
  const cx = lerp(R.P(0.62, 1, cw).x, R.P(0.2, 1, cw).x, f);
  const cy = R.P(0.4, 1, cw).y;
  const cs = R.s(cw) * 0.5;
  const sp = { ...stand(R, 0.2, cw) };
  const me = { x: cx - 150 * R.s(cw), y: sp.y, scale: sp.scale };
  return (
    <Rm t={t} len={len} id="q22" stage={{ ...NOBED, cut: 0.55 }} cx={(cx + R.P(0.15, 1, cw).x) / 2 + 40} cy={cy - 190} z={[1.7, 1.8]}
      who={[{ look: YOU, pose: standAt(me, { yaw: 0.85, look: 0.9, tilt: -4, armL: { a: 20, b: 4 }, armR: { a: 70, b: 0 } }), face: [[0, 'worried']] }]}>
      <Chair x={cx} y={cy} s={cs} rot={Math.sin(t * 0.9) * 1.5} />
    </Rm>
  );
};
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const cw = 0.3;
  const c = R.P(0.2, 1, cw);
  return (
    <Rm t={t} len={len} id="q23" stage={{ ...NOBED, cut: 0.55 }} cx={c.x - 30} cy={c.y - 150} z={[2.5, 2.7]}>
      <Chair x={c.x} y={c.y} s={R.s(cw) * 0.5} rot={Math.max(0, 3 - t * 0.3) * Math.sin(t)} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S24: you sit
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const cw = 0.3;
  const c = R.P(0.2, 1, cw);
  const cs = R.s(cw) * 0.5;
  const sp = stand(R, 0.2, cw);
  const sit = easeOut(clamp(t / 10));
  const hip = { x: c.x + 6, y: lerp(sp.y, c.y - 100 * cs - 4, sit), scale: sp.scale };
  return (
    <Rm t={t} len={len} id="q24" stage={{ ...NOBED, cut: 0.55 }} cx={c.x + 60} cy={c.y - 170} z={[2.0, 2.2]}
      who={[{ look: YOU, pose: standAt(hip, { yaw: -0.9, look: -1, facing: -1, tilt: 2, legL: { a: 80 * sit, b: -80 * sit }, legR: { a: 80 * sit, b: -80 * sit }, armL: { a: 12, b: 20 }, armR: { a: 12, b: 20 } }), face: [[0, 'worried']] }]}>
      <Chair x={c.x} y={c.y} s={cs} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S25: Gary watches from the shelf
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q25" stage={ST} cx={GP.x - 30} cy={GP.y - 30} z={[4.0, 4.4]}>
    <GaryAt face={t > 20 ? 'side' : 'calm'} />
    <Glow x={GP.x} y={GP.y - 20} r={200} o={0.12 + 0.05 * Math.sin(t / 4)} />
  </Rm>
);

// ---------------------------------------------------------------- S26 / S28: sparks, silence, sparks
export const S26: React.FC<ShotProps> = S6;
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q27" stage={ST} z={[3.0, 3.1]} dx={0} dark={0.55} bulb={0.4} face={[[0, 'tired']]}
    pose={{ yaw: -0.5, look: -1, headTilt: 0 }} />
);
export const S28: React.FC<ShotProps> = ({ t, len }) => <DoorCut t={t} len={len} cut={[0.55, 0.62]} z={[1.6, 1.9]} follow dark={0.25} />;

// ---------------------------------------------------------------- S29: the line grows longer
export const S29: React.FC<ShotProps> = ({ t, len }) => <DoorCut t={t} len={len} cut={[0.62, 0.92]} z={[1.1, 1.5]} follow={false} />;

// ---------------------------------------------------------------- S30: your eyes sting
export const S30: React.FC<ShotProps> = ({ t, len }) => {
  const squint = 0.45 + 0.15 * Math.sin(t / 3);
  const tear = clamp((t - 8) / 30);
  return (
    <Card t={t} len={len} bg="#3A2A2A" glow="#FF9A5A">
      <Glow x={200} y={540} r={900} o={0.5} />
      <g transform="translate(960 560)" stroke={INK} strokeWidth={10} strokeLinejoin="round">
        <ellipse cx={0} cy={0} rx={560} ry={380} fill={SKIN} stroke="none" />
        <clipPath id="eyeclip"><path d={`M -350 0 Q 0 ${-330 + squint * 320} 350 0 Q 0 ${330 - squint * 320} -350 0 Z`} /></clipPath>
        <g clipPath="url(#eyeclip)">
          <rect x={-360} y={-200} width={720} height={400} fill="#F6EFE3" stroke="none" />
          {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-330 + i * 10} ${-20 + i * 30} q 90 ${10 - i * 8} 150 ${-10 + i * 6}`} stroke="#E0463A" strokeWidth={4} fill="none" opacity={0.6} />)}
          <circle cx={40} cy={0} r={110} fill="#3A2E24" /><circle cx={40} cy={0} r={52} fill={INK} stroke="none" /><circle cx={0} cy={-34} r={20} fill="#FFFFFF" stroke="none" />
        </g>
        <path d={`M -350 0 Q 0 ${-330 + squint * 320} 350 0`} fill="none" strokeWidth={16} strokeLinecap="round" />
        <path d={`M -350 0 Q 0 ${330 - squint * 320} 350 0`} fill="none" strokeWidth={12} strokeLinecap="round" />
        <path d="M 120 150 q 18 30 0 56 q -18 -26 0 -56 Z" fill="#9FD8FF" transform={`translate(${tear * 10} ${tear * 200})`} opacity={clamp(tear * 3)} />
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S31: your hands tremble
export const S31: React.FC<ShotProps> = ({ t, len }) => {
  const hand = (x: number, side: number, i: number) => (
    <g transform={`translate(${x + Math.sin(t * 2.7 + i * 2) * 7} ${660 + Math.cos(t * 3.1 + i) * 6}) scale(${side} 1)`} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
      <path d="M -150 420 L -120 120 Q -120 40 -60 40 L 60 40 Q 130 40 130 120 L 150 420 Z" fill="#E9A33A" />
      <rect x={-100} y={-120} width={200} height={190} rx={70} fill={SKIN} />
      <ellipse cx={-104} cy={-40} rx={30} ry={56} transform="rotate(-28 -104 -40)" fill={SKIN} />
      <path d="M -40 -110 L -40 -20 M 10 -118 L 10 -20 M 60 -108 L 60 -20" stroke="#B88A62" strokeWidth={5} fill="none" />
    </g>
  );
  return (
    <Card t={t} len={len} bg="#2A2630" glow="#FFB15A">
      <rect x={-400} y={200} width={2720} height={80} fill="#06040E" opacity={0.0} />
      {hand(640, 1, 0)}{hand(1280, -1, 1)}
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${400 + i * 360} 300 l 14 -26 l -14 -26`} stroke="#F6EFE3" strokeWidth={7} fill="none" strokeLinecap="round" opacity={0.5 * (Math.floor(t / 2) % 2)} />)}
    </Card>
  );
};

// ---------------------------------------------------------------- S32: then the hissing stops (the glow dies)
export const S32: React.FC<ShotProps> = ({ t, len }) => {
  const f = clamp((t - 6) / (len - 10));
  return <DoorCut t={t} len={len} cut={[0.92, 0.93]} z={[1.5, 1.35]} follow={false} sparks={1 - clamp(t / 10)} glow={1 - f} dark={0.25 + f * 0.35} />;
};

// ---------------------------------------------------------------- S33: real silence
export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q33" stage={ST} z={[3.4, 3.6]} dx={0} dark={0.35} bulb={0.7} face={[[0, 'tired'], [10, 'worried']]}
    pose={{ yaw: 0.1, look: 0.3, headTilt: kf(t, [[0, 0], [10, -5]], easeOut) }} />
);

// ---------------------------------------------------------------- S34: Mr. Grant leans close to the pipe
export const S34: React.FC<ShotProps> = ({ t, len }) => {
  const s = kf(t, [[0, 1.25], [len, 1.55]], easeOut);
  return (
    <MonFeed t={t} len={len} id="q34" fz={[1.9, 2.1]} fc={[960, 420]}>
      <GrantFig t={t} s={s} tilt={kf(t, [[0, 0], [len, 9]])} face={[[0, 'neutral']]} />
    </MonFeed>
  );
};
export const S35: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.2;
  const x = 650;
  const y = 888;
  const pose = full(t, { x, y, scale: sc, yaw: 0.95, look: 0.5, tilt: kf(t, [[0, 6], [len, 12]]), armL: { a: 8, b: -3 }, armR: { a: 8, b: -3 } });
  return (
    <Card t={t} len={len} bg="#171A20" glow="#8FB8FF">
      <rect x={1020} y={250} width={1000} height={150} fill="#7A808A" stroke={INK} strokeWidth={10} />
      <rect x={1020} y={258} width={1000} height={34} fill="#FFFFFF" opacity={0.15} />
      <rect x={990} y={215} width={60} height={220} rx={10} fill="#5A606A" stroke={INK} strokeWidth={10} />
      <ellipse cx={990} cy={325} rx={20} ry={90} fill="#0A0C10" />
      <Hero look={GRANT} pose={{ ...pose, ...faceAt(t, [[0, 'neutral']]) } as Pose} rimId="rimR" shadow={0} />
    </Card>
  );
};

// ---------------------------------------------------------------- S36: his voice goes soft
export const S36: React.FC<ShotProps> = ({ t, len }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -200 + i * 28;
    pts.push(`${i ? 'L' : 'M'} ${x} ${540 + Math.sin(x * 0.006 + t * 0.05) * 26}`);
  }
  return (
    <Card t={t} len={len} bg="#2A2230" glow="#FFB7A0">
      <path d={pts.join(' ')} fill="none" stroke="#FFC4B0" strokeWidth={20} strokeLinecap="round" />
      <path d={pts.join(' ')} fill="none" stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.5} transform="translate(0 -8)" />
    </Card>
  );
};

// ---------------------------------------------------------------- S37: I think you'll want to hear this (you, listening)
export const S37: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q37" stage={ST} z={[3.3, 3.5]} dx={-70} dark={0.15} face={[[0, 'worried']]}
    pose={{ yaw: 0.65, look: 0.9, headTilt: kf(t, [[0, 0], [len, -6]]) }} />
);

// ---------------------------------------------------------------- S38: the pipe crackles
const VENT_TOP = R.P(0.965, 0, 0.03);
const VENT_BOT = R.P(0.965, 0.42, 0.03);
export const S38: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q38" stage={ST} cx={VENT_BOT.x - 50} cy={(VENT_TOP.y + VENT_BOT.y) / 2 + 40} z={[2.8, 3.4]} bulb={Math.floor(t / 3) % 4 === 2 ? 0.7 : 1}>
    <Glow x={VENT_BOT.x} y={VENT_BOT.y + 22} r={190} o={0.2 + 0.1 * Math.sin(t)} />
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.05 + i / 3) % 1;
      return <circle key={i} cx={VENT_BOT.x} cy={VENT_BOT.y + 20} r={20 + ph * 140} fill="none" stroke="#FFE3C0" strokeWidth={9 - ph * 6} opacity={(1 - ph) * 0.8} />;
    })}
  </Rm>
);

// ---------------------------------------------------------------- S39: hello (you, shock)
export const S39: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q39" stage={ST} z={[3.6, 4.3]} dx={10} dark={0.2} face={[[0, 'worried'], [14, 'shock']]}
    pose={{ yaw: 0.3, look: 0.6 }} shakeT={14} />
);
