import React from 'react';
import {
  Hero, Pose, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN, walkPose,
  Basement, BasementStage, SteelDoorFace, Tally, Glow, stand, Foreground,
  SCH, SchLabel, FONT, ShotProps, rnd,
} from '../../engine';
import { ChapterCard } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { YOU, standAt, WheelShot, RED } from '../bunker-p01/shots';
import { Card, SchFrame } from '../bunker-p05/shots';
import { R, LIVED, GP, GaryAt, Rm, YC, LilyGhost, INK, SKIN } from '../bunker-p08/shots';
import { MonFeed, GrantFig } from '../bunker-p09/shots';
import { Fig, headAt, Wave, Hand } from '../bunker-p11/shots';

// "bunker" part 12: "Eleven: the choice". p11 ended on "He's telling the truth." You look around the bunker: steel, a wall of
// cans, ONE bed, ONE chair, ONE mug, Gary (he seems to have an opinion). A perfect room for one is just a cage. Lily humming,
// Grant is probably lying, but Lily's voice wasn't. Mom's thin coat, Lily's cold hands. Safe from what? You grab the handle,
// your hands shake, you turn it, the door groans open, light pours in. Mom runs in, Lily runs in (they walk INTO the basement
// now), the hug, the first smile in months. Then Mr. Grant over their shoulders, two men with carts. "Thank you. We needed that
// door open." Ends on that line (p13 starts with Grant stepping inside). Stage: LIVED, tally 170 (as p11).

export const ST: BasementStage = { ...LIVED, tally: 170 };
const MOMLOOK = LOOKS.mom;
const LILYLOOK = LOOKS.sis;
const SUITLOOK = LOOKS.suit;
const PINKW = '#FFC4D8';
export const DOOR_TL = R.P(0.06, 0.3, 0);
export const DOOR_BR = R.P(0.25, 1, 0);
export const DOOR_C = R.P(0.155, 0.65, 0);
export const LIGHT = '#FFF3D2';

// ---------------------------------------------------------------- bits
/** The light pouring through the open door (drawn behind the people, over the set). `k` 0..1, `open` the door's swing. */
export const DoorLight: React.FC<{ k: number; open: number }> = ({ k, open }) => {
  const w = DOOR_BR.x - DOOR_TL.x;
  const leaf = w * (1 - open * 0.85);
  return (
    <g opacity={clamp(k)}>
      <rect x={DOOR_TL.x + leaf + 10} y={DOOR_TL.y} width={Math.max(0, w - leaf - 10)} height={DOOR_BR.y - DOOR_TL.y} fill={LIGHT} />
      <polygon points={R.Q([[0.06, 1, 0], [0.25, 1, 0], [0.95, 1, 0.9], [0.0, 1, 0.95]])} fill={LIGHT} opacity={0.3} style={{ mixBlendMode: 'screen' }} filter="url(#blur10)" />
      <Glow x={DOOR_C.x} y={DOOR_C.y} r={520} o={0.95} />
      <Glow x={DOOR_C.x + 60} y={DOOR_C.y + 80} r={300} o={0.7} />
    </g>
  );
};

/** A person walking / running into the room along the floor from the door: u, w are floor coordinates. */
export const pathPos = (k: number, u1: number, w1: number) => ({ u: lerp(0.165, u1, k), w: lerp(0.03, w1, k) });

export const Cart: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke="#0A0810" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -90 -150 L -150 -230 L -120 -240" fill="none" />
    <rect x={-100} y={-170} width={200} height={110} rx={8} fill="#1C1A24" />
    {[-50, 0, 50].map((dx) => <path key={dx} d={`M ${dx} -166 L ${dx} -64`} stroke="#34323E" strokeWidth={5} />)}
    <path d="M -96 -118 L 96 -118" stroke="#34323E" strokeWidth={5} />
    <circle cx={-70} cy={-30} r={26} fill="#14121A" /><circle cx={70} cy={-30} r={26} fill="#14121A" />
  </g>
);

/** A dark suited man (silhouette) at hip x, feet y, scale s. */
export const Silhouette: React.FC<{ t: number; x: number; feet: number; s: number; yaw?: number; dim?: number }> = ({ t, x, feet, s, yaw = 0, dim = 0.14 }) => (
  <g style={{ filter: `brightness(${dim})` }}>
    <Hero look={SUITLOOK} pose={{ ...full(t, { x, y: feet - LEG_LEN * s, scale: s, yaw, look: 0, armL: { a: 6, b: -3 }, armR: { a: 6, b: -3 } }), ...faceAt(t, [[0, 'neutral']]) } as Pose} rimId="rimR" shadow={0} />
  </g>
);

export const GPOS = stand(R, 0.18, 0.07, 0.62);
export const GFEET = GPOS.y + LEG_LEN * GPOS.scale;
const GHEAD = { x: GPOS.x, y: GPOS.y - 176 * GPOS.scale };

/** Mr. Grant in the doorway, teeth only. */
const GrantDoor: React.FC<{ t: number; grin: number; tilt?: number; x?: number; feet?: number; s?: number }> = ({ t, grin, tilt = 0, x = GPOS.x, feet = GFEET, s = GPOS.scale }) => (
  <GrantFig t={t} x={x} s={s} feet={feet} grin={grin} tilt={tilt} />
);

const Notes: React.FC<{ t: number }> = ({ t }) => (
  <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    {[0, 1, 2, 3].map((i) => {
      const ph = (t * 0.03 + i / 4) % 1;
      const x = 640 + i * 210 + Math.sin(t * 0.12 + i * 2) * 34;
      const y = 900 - ph * 760;
      return (
        <g key={i} transform={`translate(${x} ${y}) scale(${1.5 - ph * 0.3})`} opacity={clamp(ph * 8) * (1 - ph * 0.7)}>
          <ellipse cx={0} cy={0} rx={30} ry={22} transform="rotate(-20)" fill={PINKW} />
          <path d="M 26 -8 L 26 -110" fill="none" />
          <path d="M 26 -110 Q 70 -90 64 -50" fill="none" />
        </g>
      );
    })}
  </g>
);

const WArm: React.FC<{ a: number; jit?: number; r?: number }> = ({ a, jit = 0, r = 140 }) => {
  const hx = 960 + Math.cos(a) * r + jit;
  const hy = 570 + Math.sin(a) * r + jit * 0.6;
  return (
    <g>
      <path d={`M 1700 1300 L ${hx} ${hy}`} stroke={YOU.jacket} strokeWidth={70} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={44} fill={YOU.hand} stroke="#1A1622" strokeWidth={6} />
    </g>
  );
};

const Snow: React.FC<{ t: number; n?: number }> = ({ t, n = 40 }) => (
  <g fill="#FFFFFF">
    {Array.from({ length: n }).map((_, i) => {
      const sp = 3 + rnd(3, i) * 5;
      const y = ((rnd(5, i) * 1500 + t * sp * 2.2) % 1500) - 200;
      const x = rnd(7, i) * 2200 - 140 + Math.sin(t * 0.08 + i) * 30;
      return <circle key={i} cx={x} cy={y} r={3 + rnd(9, i) * 6} opacity={0.35 + rnd(11, i) * 0.5} />;
    })}
  </g>
);

const ShieldPath = 'M 0 -190 L 150 -130 L 150 20 Q 150 130 0 200 Q -150 130 -150 20 L -150 -130 Z';

// ---------------------------------------------------------------- S1: chapter card
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="11" name="THE CHOICE" bg={<g transform={camT(R.P(0.5, 0.6, 0.4).x, R.P(0.5, 0.6, 0.4).y, 1.7)}><Basement t={t + 1500} id="q1" stage={ST} /></g>} />
);

// ---------------------------------------------------------------- S2: you look around
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.55);
  return (
    <Rm t={t} len={len} id="q2" stage={ST} cx={sp.x} cy={sp.y - 110} z={[1.45, 1.6]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: kf(t, [[0, -0.7], [len, 0.75]], easeOut), look: kf(t, [[0, -0.9], [len, 0.9]]), tilt: 1, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried']] }]} />
  );
};

// ---------------------------------------------------------------- S3: the steel (door)
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1A1C24" glow="#8FB8FF">
    <SteelDoorFace x={560} y={-80} w={800} h={1300} wheel={0} t={t} />
    <Glow x={960} y={80} r={800} o={0.3} />
  </Card>
);

// ---------------------------------------------------------------- S4: the wall of cans
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const c = R.P(0.97, 0.55, 0.3);
  return <Rm t={t} len={len} id="q4" stage={ST} cx={c.x - 60} cy={c.y} z={[1.9, 2.15]} />;
};

// ---------------------------------------------------------------- S5 / S6 / S7: one bed, one chair, one mug
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const c = R.P(0.08, 0.88, 0.5);
  return <Rm t={t} len={len} id="q5" stage={ST} cx={c.x + 20} cy={c.y - 20} z={[2.3, 2.5]} />;
};
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const c = R.P(0.48, 0.82, 0.42);
  return <Rm t={t} len={len} id="q6" stage={ST} cx={c.x} cy={c.y} z={[2.9, 3.1]} />;
};
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const c = R.P(0.585, 0.82, 0.41);
  return <Rm t={t} len={len} id="q7" stage={ST} cx={c.x} cy={c.y} z={[6.6, 7.0]} />;
};

// ---------------------------------------------------------------- S8: Gary
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q8" stage={ST} cx={GP.x} cy={GP.y - 28} z={[7.2, 7.8]}>
    <GaryAt face="calm" />
  </Rm>
);

// ---------------------------------------------------------------- S9: you glance at Gary
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q9" stage={ST} z={[3.1, 3.3]} dx={0} face={[[0, 'worried']]}
    pose={{ yaw: kf(t, [[0, 0.1], [10, 0.85]], easeOut), look: kf(t, [[0, 0], [10, 0.95]], easeOut), headTilt: 3 }} />
);

// ---------------------------------------------------------------- S10: Gary has an opinion
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q10" stage={ST} cx={GP.x} cy={GP.y - 28} z={[8.0, 8.6]}>
    <g transform={`rotate(${t > 14 ? Math.sin((t - 14) * 0.5) * 2 : 0} ${GP.x} ${GP.y})`}>
      <GaryAt face={t < 14 ? 'side' : 'smile'} />
    </g>
  </Rm>
);

// ---------------------------------------------------------------- S11: a perfect room for one (wide, you alone)
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.42, 0.62);
  return (
    <Rm t={t} len={len} id="q11" stage={ST} cx={960} cy={560} z={[1.0, 1.08]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.5, look: 0.3, tilt: 2, headTilt: -3, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'neutral']] }]}>
      <GaryAt face="calm" />
    </Rm>
  );
};

// ---------------------------------------------------------------- S12: a room for one (the walls close in)
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.45, 0.6);
  const k = easeOut(clamp(t / len));
  return (
    <Rm t={t} len={len} id="q12" stage={ST} cx={lerp(960, sp.x, 0.5)} cy={lerp(560, sp.y - 120, 0.5)} z={[1.2, 1.7]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.4, look: 0.2, tilt: 2, headTilt: -5, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried'], [16, 'tired']] }]}
      over={
        <g fill="#06040E" opacity={0.92}>
          <rect x={-10} y={-10} width={lerp(0, 420, k)} height={1100} />
          <rect x={1930 - lerp(0, 420, k)} y={-10} width={lerp(0, 420, k)} height={1100} />
          <rect x={-10} y={-10} width={1940} height={lerp(0, 190, k)} />
          <rect x={-10} y={1090 - lerp(0, 190, k)} width={1940} height={lerp(0, 190, k)} />
        </g>
      } />
  );
};

// ---------------------------------------------------------------- S13: a cage (bars slam down)
const Bars: React.FC<{ t: number; at: number; h?: number }> = ({ t, at, h = 1080 }) => (
  <g>
    {Array.from({ length: 11 }).map((_, i) => {
      const k = easeOut(clamp((t - at - i * 0.35) / 4));
      return (
        <g key={i} transform={`translate(${60 + i * 180} ${-h + k * h})`}>
          <rect x={-14} y={0} width={28} height={h + 40} fill="#2A2C34" stroke={INK} strokeWidth={5} />
          <rect x={-10} y={0} width={7} height={h + 40} fill="#FFFFFF" opacity={0.18} />
        </g>
      );
    })}
    <g opacity={clamp((t - at - 3) / 3)}><rect x={0} y={150} width={1920} height={26} fill="#2A2C34" stroke={INK} strokeWidth={5} /><rect x={0} y={880} width={1920} height={26} fill="#2A2C34" stroke={INK} strokeWidth={5} /></g>
  </g>
);
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q13" stage={ST} z={[3.0, 3.3]} dx={0} dark={0.12} face={[[0, 'worried'], [12, 'tired']]} shakeT={14}
    pose={{ yaw: 0.2, look: 0.3 }} over={<Bars t={t} at={8} />} />
);

// ---------------------------------------------------------------- S14: you think about Lily
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q14" stage={ST} z={[3.0, 3.2]} dx={-70} dark={0.1} face={[[0, 'worried'], [8, 'neutral']]}
    pose={{ yaw: -0.3, look: -0.8, headTilt: -4 }}>
    <LilyGhost t={t} u={0.36} w={0.5} o={0.6 * clamp(t / 8)} />
  </YC>
);

// ---------------------------------------------------------------- S15: humming
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2A2230" glow="#FFB7D0">
    <Wave t={t} amp={12} col={PINKW} w={10} speed={0.12} k={0.014} y={900} o={0.5} />
    <Notes t={t} />
  </Card>
);

// ---------------------------------------------------------------- S16 / S17: Mr. Grant on the monitor
const GH = headAt(960, 1.25, 830);
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 4)));
  return (
    <MonFeed t={t} len={len} id="q16" fz={[1.25, 1.45]} fc={[960, 560]} lamp={0.85}>
      <GrantFig t={t} x={lerp(1380, 1000, k)} feet={830} face={[[0, 'neutral']]} />
    </MonFeed>
  );
};
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="q17" fz={[2.7, 3.1]} fc={[GH.x, GH.y + 30]} lamp={0.7}>
    <GrantFig t={t} tilt={kf(t, [[0, 0], [len, 5]])} grin={kf(t, [[0, 0], [8, 1]])} />
  </MonFeed>
);

// ---------------------------------------------------------------- S18: Probably.
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q18" stage={ST} z={[3.3, 3.5]} dx={0} dark={0.1} face={[[0, 'worried']]}
    pose={{ yaw: 0.15, look: kf(t, [[0, 0.7], [len, -0.2]]), headTilt: kf(t, [[0, 6], [len, 9]]) }} />
);

// ---------------------------------------------------------------- S19: Lily's voice (a steady wave)
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2A2230" glow="#FFB7D0">
    <circle cx={960} cy={540} r={380 + Math.sin(t * 0.3) * 14} fill={PINKW} opacity={0.08} />
    <Wave t={t} amp={34} col={PINKW} w={18} speed={0.16} k={0.012} />
    <Wave t={t} amp={34} col="#FFFFFF" w={5} speed={0.16} k={0.012} y={532} o={0.55} />
  </Card>
);

// ---------------------------------------------------------------- S20: you think about Mom
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q20" stage={ST} z={[3.2, 3.4]} dx={0} dark={0.18} face={[[0, 'tired']]}
    pose={{ yaw: -0.1, look: -0.2, headTilt: kf(t, [[0, 4], [len, 10]]) }} />
);

// ---------------------------------------------------------------- S21: Mom's thin coat
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const sh = Math.sin(t * 1.9) * 3;
  const s = 2.3;
  const feet = 430 + 176 * s + LEG_LEN * s;
  const hd = headAt(960, s, feet);
  return (
    <Card t={t} len={len} bg="#16203A" glow="#9FC6FF">
      <Snow t={t} />
      <Fig t={t} look={MOMLOOK} x={960 + sh} s={s} feet={feet} face={[[0, 'tired']]} arm={{ armL: { a: -15, b: -80 }, armR: { a: -15, b: -80 } }} />
      {[0, 1, 2].map((i) => {
        const ph = ((t - 6) * 0.04 + i / 3) % 1;
        return t > 6 ? <circle key={i} cx={hd.x + 70 + ph * 90} cy={hd.y + 60 - ph * 30} r={18 + ph * 36} fill="#E8F4FF" opacity={(1 - ph) * 0.5} filter="url(#blur10)" /> : null;
      })}
      <Snow t={t * 1.4 + 90} n={12} />
    </Card>
  );
};

// ---------------------------------------------------------------- S22: Lily's cold hands
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sh = Math.sin(t * 2.3) * 5;
  const hands = (
    <g>
      <g style={{ filter: 'hue-rotate(170deg) saturate(0.7) brightness(1.08)' }}>
        <Hand x={690 + sh} y={660} s={1.15} rot={-14} sleeve={LILYLOOK.jacket} />
        <Hand x={1230 - sh} y={670} s={1.15} rot={14} sleeve={LILYLOOK.jacket} />
      </g>
      {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d="M 0 -26 L 6 -6 L 26 0 L 6 6 L 0 26 L -6 6 L -26 0 L -6 -6 Z" transform={`translate(${620 + rnd(2, i) * 700} ${300 + rnd(4, i) * 300}) scale(${0.6 + 0.6 * Math.abs(Math.sin(t * 0.2 + i))})`} fill="#E8F4FF" opacity={0.7} />)}
    </g>
  );
  return (
    <Card t={t} len={len} bg="#16203A" glow="#9FC6FF">
      <Snow t={t} n={20} />
      {hands}
    </Card>
  );
};

// ---------------------------------------------------------------- S23: what safe really means
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q23" stage={ST} z={[3.1, 3.3]} dx={0} dark={0.12} face={[[0, 'worried'], [14, 'neutral']]}
    pose={{ yaw: 0.25, look: kf(t, [[0, 0.1], [len, 0.5]]), headTilt: -4 }} />
);

// ---------------------------------------------------------------- S24: safe (a shield)
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp(t / 8));
  const c = clamp((t - 10) / 8);
  return (
    <SchFrame t={t} len={len} id="q24">
      <g transform={`translate(960 560) scale(${2.0 * k})`}>
        <path d={ShieldPath} fill="#1E2A44" stroke={SCH.line} strokeWidth={9} strokeLinejoin="round" />
        <path d="M -70 10 L -20 70 L 80 -50" fill="none" stroke="#7CE0A0" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={260} strokeDashoffset={260 * (1 - c)} />
      </g>
      <SchLabel x={960} y={150} t={t - 6} text="SAFE" size={110} color="#7CE0A0" />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S25: safe from what? (the shield cracks)
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const crack = clamp((t - 8) / 8);
  const q = backOut(clamp((t - 14) / 7));
  return (
    <SchFrame t={t} len={len} id="q25">
      <g transform="translate(960 560) scale(2.0)">
        <path d={ShieldPath} fill="#1E2A44" stroke={SCH.line} strokeWidth={9} strokeLinejoin="round" />
        <path d="M 10 -186 L -20 -110 L 30 -60 L -30 10 L 20 70 L -10 120" fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={520} strokeDashoffset={520 * (1 - crack)} />
        <g transform={`scale(${q})`} fontFamily={FONT.title} fontWeight={800} fontSize={150} textAnchor="middle" fill="#FFB05A"><text y={52}>?</text></g>
      </g>
      {[[300, 340], [1620, 340], [300, 800], [1620, 800]].map(([x, y], i) => <text key={i} x={x} y={y} fontFamily={FONT.title} fontWeight={800} fontSize={120} textAnchor="middle" fill="#FFB05A" opacity={clamp((t - 18 - i * 2) / 5) * 0.6}>?</text>)}
      <SchLabel x={960} y={170} t={t - 4} text="SAFE FROM WHAT?" size={80} color="#FF9A5A" />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S26: you grab the handle
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.3, 0.32);
  const reach = easeOut(clamp(t / 10));
  return (
    <Rm t={t} len={len} id="q26" stage={ST} cx={lerp(sp.x, DOOR_C.x, 0.4)} cy={sp.y - 70} z={[2.0, 2.3]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.85, look: -0.8, tilt: -3 * reach, headTilt: 0, armL: { a: 8, b: -3 }, armR: { a: lerp(10, -78, reach), b: lerp(4, 6, reach) } }), face: [[0, 'worried']] }]} />
  );
};

// ---------------------------------------------------------------- S27 - S29: the wheel
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <WheelShot t={t} len={len} spin={0} hand={<WArm a={-20 * (Math.PI / 180)} r={lerp(330, 140, easeOut(clamp(t / 8)))} />} />
);
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <WheelShot t={t} len={len} spin={0} dark={0.1} hand={<WArm a={-20 * (Math.PI / 180)} jit={Math.sin(t * 2.6) * 9} />} />
);
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const spin = easeOut(clamp(t / (len - 2))) * 200;
  return <WheelShot t={t} len={len} spin={spin} hand={<WArm a={(-20 + spin) * (Math.PI / 180)} />} />;
};

// ---------------------------------------------------------------- S30: the door groans open
export const S30: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.36, 0.4);
  const open = easeOut(clamp(t / (len - 4))) * 0.6;
  const back = clamp((t - 2) / 20);
  return (
    <Rm t={t} len={len} id="q30" stage={{ ...ST, open }} cx={lerp(sp.x, DOOR_C.x, 0.45)} cy={sp.y - 80} z={[1.9, 1.7]} shakeT={0}
      back={<DoorLight k={back * 0.6} open={open} />}
      who={[{ look: YOU, pose: standAt(sp, { x: sp.x + 20 * clamp((t - 6) / 14), yaw: -0.7, look: -0.9, tilt: 4 * clamp((t - 6) / 10), armL: { a: 10, b: 4 }, armR: { a: 10, b: 4 } }), face: [[0, 'worried'], [14, 'shock']] }]} />
  );
};

// ---------------------------------------------------------------- S31: light pours in (you squint)
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q31" stage={ST} z={[3.1, 3.3]} dx={-40} face={[[0, 'shock']]}
    pose={{ yaw: -0.5, look: -0.9, headTilt: -3 }}
    over={
      <g>
        <defs><linearGradient id="q31g" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={LIGHT} stopOpacity={1} /><stop offset="1" stopColor={LIGHT} stopOpacity={0} /></linearGradient></defs>
        <rect x={0} y={0} width={1920} height={1080} fill="url(#q31g)" opacity={clamp(t / 14) * 0.95} style={{ mixBlendMode: 'screen' }} />
        <rect x={0} y={0} width={1920} height={1080} fill={LIGHT} opacity={clamp((t - 8) / 12) * 0.25} />
      </g>
    } />
);

// ---------------------------------------------------------------- S32: the room floods with light
export const S32: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.55, 0.55);
  return (
    <Rm t={t} len={len} id="q32" stage={{ ...ST, open: 1 }} cx={960} cy={560} z={[1.05, 1.12]}
      back={<DoorLight k={1} open={1} />}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.6, look: -0.8, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'shock']] }]}
      over={<rect x={0} y={0} width={1920} height={1080} fill={LIGHT} opacity={0.6 * (1 - clamp(t / len))} />} />
  );
};

// ---------------------------------------------------------------- S33 / S34: Mom runs in, Lily runs in
export const S33: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 2)));
  const pp = pathPos(k, 0.4, 0.5);
  const sp = stand(R, pp.u, pp.w);
  const you = stand(R, 0.58, 0.55);
  return (
    <Rm t={t} len={len} id="q33" stage={{ ...ST, open: 1 }} cx={960} cy={570} z={[1.15, 1.3]}
      back={<DoorLight k={1} open={1} />}
      who={[
        { look: MOMLOOK, pose: walkPose(sp.x, t * 0.75, sp.y + LEG_LEN * sp.scale, sp.scale, { yaw: 0.45, armL: { a: 50, b: 20 }, armR: { a: -40, b: 20 } }, 1), face: [[0, 'worried'], [14, 'happy']] },
        { look: YOU, pose: standAt(you, { yaw: -0.55, look: -0.8, armL: { a: 14, b: 6 }, armR: { a: 20, b: 10 } }), face: [[0, 'shock']] },
      ]} />
  );
};
export const S34: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 2)));
  const pp = pathPos(k, 0.5, 0.68);
  const sp = stand(R, pp.u, pp.w, 0.62 * 0.7);
  const mom = stand(R, 0.4, 0.5);
  const you = stand(R, 0.58, 0.55);
  return (
    <Rm t={t} len={len} id="q34" stage={{ ...ST, open: 1 }} cx={1000} cy={600} z={[1.3, 1.5]}
      back={<DoorLight k={1} open={1} />}
      who={[
        { look: MOMLOOK, pose: standAt(mom, { yaw: 0.2, look: 0.3, tilt: 4, armL: { a: -70, b: 10 }, armR: { a: 75, b: -6 } }), face: [[0, 'happy']] },
        { look: YOU, pose: standAt(you, { yaw: -0.55, look: -0.8, armL: { a: 14, b: 6 }, armR: { a: 20, b: 10 } }), face: [[0, 'shock'], [10, 'worried']] },
        { look: LILYLOOK, pose: walkPose(sp.x, t * 0.9, sp.y + LEG_LEN * sp.scale, sp.scale, { yaw: 0.5, armL: { a: 55, b: 20 }, armR: { a: -45, b: 20 } }, 1), face: [[0, 'happy']] },
      ]} />
  );
};

// ---------------------------------------------------------------- S35: the hug
export const S35: React.FC<ShotProps> = ({ t, len }) => {
  const you = stand(R, 0.55, 0.56);
  const mom = stand(R, 0.45, 0.58);
  const lil = stand(R, 0.545, 0.62, 0.62 * 0.7);
  const sq = kf(t, [[0, 0], [20, 1]], easeOut);
  const bob = Math.sin(t * 0.35) * 2;
  return (
    <Rm t={t} len={len} id="q35" stage={{ ...ST, open: 1 }} cx={(you.x + mom.x) / 2 + 10} cy={you.y - 90} z={[2.0, 2.3]}
      back={<DoorLight k={1} open={1} />}
      who={[
        { look: YOU, pose: standAt(you, { yaw: 0, look: -0.3, headTilt: -4 + bob, squash: 0.05 * sq, armL: { a: 62, b: 24 }, armR: { a: 62, b: 24 } }), face: [[0, 'shock'], [16, 'oops']] },
        { look: LILYLOOK, pose: standAt(lil, { yaw: 0, look: 0, headTilt: 5, armL: { a: 52, b: 34 }, armR: { a: 52, b: 34 } }), face: [[0, 'happy']] },
        { look: MOMLOOK, pose: standAt(mom, { x: mom.x + sq * 14, yaw: 0.15, look: 0.5, tilt: 5 * sq, headTilt: 7, armL: { a: -66, b: 8 }, armR: { a: 68, b: -4 } }), face: [[0, 'happy']] },
      ]} />
  );
};

// ---------------------------------------------------------------- S36: you can't breathe (squeezed)
export const S36: React.FC<ShotProps> = ({ t, len }) => {
  const sq = easeOut(clamp(t / 12));
  return (
    <YC t={t} len={len} id="q36" stage={{ ...ST, open: 1 }} z={[3.4, 3.8]} dx={0} face={[[0, 'oops']]}
      pose={{ yaw: 0.1, look: 0, headTilt: 5, squash: 0.08 * sq }}
      over={
        <g filter="url(#blur10)" fill="#B86A80" stroke="#4A2A38" strokeWidth={8}>
          <path d={`M -100 1100 Q ${lerp(-40, 260, sq)} 700 ${lerp(120, 560, sq)} 520 L ${lerp(160, 640, sq)} 660 Q 220 800 260 1100 Z`} />
          <path d={`M 2020 1100 Q ${lerp(1960, 1660, sq)} 700 ${lerp(1800, 1360, sq)} 520 L ${lerp(1760, 1280, sq)} 660 Q 1700 800 1660 1100 Z`} />
        </g>
      } />
  );
};

// ---------------------------------------------------------------- S37: first time in months (the tally wall, light)
export const S37: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / len));
  return (
    <Card t={t} len={len} bg="#2A2630" glow="#FFB7A0">
      <Tally x={90} y={140} n={170} s={2.3} color="#E7DFD0" />
      <Glow x={1700} y={500} r={lerp(500, 1300, k)} o={0.8 * k} />
      <Glow x={1700} y={500} r={lerp(250, 700, k)} o={0.7 * k} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2630" opacity={0.15 * (1 - k)} />
    </Card>
  );
};

// ---------------------------------------------------------------- S38: you smile
export const S38: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q38" stage={{ ...ST, open: 1 }} z={[3.2, 3.5]} dx={0} face={[[0, 'neutral'], [8, 'happy']]}
    pose={{ yaw: 0.1, look: 0, headTilt: kf(t, [[0, 0], [len, -5]]) }}
    over={<rect x={0} y={0} width={1920} height={1080} fill="#FFD7A0" opacity={0.12} style={{ mixBlendMode: 'screen' }} />} />
);

// ---------------------------------------------------------------- S39: then you see him (the smile fades)
export const S39: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="q39" stage={{ ...ST, open: 1 }} z={[3.3, 3.5]} dx={0} face={[[0, 'happy'], [8, 'shock']]}
    pose={{ yaw: kf(t, [[0, 0.1], [10, -0.7]], easeOut), look: kf(t, [[0, 0], [10, -0.9]], easeOut), headTilt: 0 }}
    over={<rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.28 * clamp((t - 8) / 14)} />} />
);

// ---------------------------------------------------------------- S40: over their shoulders (Grant in the doorway)
export const S40: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q40" stage={{ ...ST, open: 1 }} cx={DOOR_C.x + 60} cy={DOOR_C.y + 30} z={[2.1, 2.35]}
    back={<DoorLight k={1} open={1} />}
    over={
      <Foreground blur={10}>
        <g fill="#14101C">
          <circle cx={310} cy={650} r={170} />
          <path d="M -80 1100 Q 20 800 310 800 Q 600 800 700 1100 Z" />
          <circle cx={1560} cy={800} r={110} />
          <path d="M 1300 1100 Q 1380 940 1560 940 Q 1740 940 1820 1100 Z" />
        </g>
      </Foreground>
    }>
    <GrantDoor t={t} grin={kf(t, [[0, 0], [20, 1]])} />
  </Rm>
);

// ---------------------------------------------------------------- S41: Mr. Grant, teeth only
export const S41: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q41" stage={{ ...ST, open: 1 }} cx={GHEAD.x} cy={GHEAD.y + 50} z={[3.2, 3.5]}
    back={<DoorLight k={1} open={1} />}>
    <GrantDoor t={t} grin={kf(t, [[0, 0.5], [10, 1]])} tilt={kf(t, [[0, 0], [len, 4]])} />
  </Rm>
);

// ---------------------------------------------------------------- S42: two men with carts (silhouettes in the light)
export const S42: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / 10));
  return (
    <Card t={t} len={len} bg="#FFEFC4" glow="#FFFFFF">
      <defs><radialGradient id="q42g" cx="0.5" cy="0.45" r="0.7"><stop offset="0" stopColor="#FFF8E4" /><stop offset="1" stopColor="#E9B66A" /></radialGradient></defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill="url(#q42g)" />
      <rect x={-400} y={-400} width={820} height={1880} fill="#14131A" />
      <rect x={1500} y={-400} width={820} height={1880} fill="#14131A" />
      <g transform={`translate(${lerp(60, 0, k)} 0)`}><Silhouette t={t} x={780} feet={1010} s={2.1} dim={0.1} /><Cart x={560} y={1020} s={1.5} /></g>
      <g transform={`translate(${lerp(-60, 0, k)} 0)`}><Silhouette t={t} x={1150} feet={1010} s={2.1} dim={0.1} /><Cart x={1400} y={1020} s={1.5} /></g>
    </Card>
  );
};

// ---------------------------------------------------------------- S43: they stand behind him (wide)
export const S43: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / 12));
  const a = stand(R, 0.1, 0.0, 0.58);
  const b = stand(R, 0.19, 0.0, 0.58);
  const gp = stand(R, lerp(0.22, 0.3, k), lerp(0.1, 0.2, k), 0.62);
  return (
    <Rm t={t} len={len} id="q43" stage={{ ...ST, open: 1 }} cx={DOOR_C.x + 160} cy={DOOR_C.y + 80} z={[1.8, 1.55]}
      back={<DoorLight k={1} open={1} />}>
      <Silhouette t={t} x={a.x} feet={a.y + LEG_LEN * a.scale} s={a.scale} />
      <Silhouette t={t} x={b.x} feet={b.y + LEG_LEN * b.scale} s={b.scale} />
      <Cart x={a.x - 70} y={a.y + LEG_LEN * a.scale + 6} s={0.34} />
      <Cart x={b.x + 70} y={b.y + LEG_LEN * b.scale + 6} s={0.34} />
      <GrantFig t={t} x={gp.x} s={gp.scale} feet={gp.y + LEG_LEN * gp.scale} grin={1} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S44: "Thank you," he says
const GCL = stand(R, 0.24, 0.16, 0.62);
const GCH = { x: GCL.x, y: GCL.y - 176 * GCL.scale };
export const S44: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q44" stage={{ ...ST, open: 1 }} cx={GCH.x} cy={GCH.y + 40} z={[3.4, 3.7]}
    back={<DoorLight k={1} open={1} />}>
    <GrantFig t={t} x={GCL.x} s={GCL.scale} feet={GCL.y + LEG_LEN * GCL.scale} grin={1} tilt={kf(t, [[0, 0], [len, 4]])} />
  </Rm>
);

// ---------------------------------------------------------------- S45: "We needed that door open."
export const S45: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="q45" stage={{ ...ST, open: 1 }} cx={GCH.x} cy={GCH.y + 30} z={[4.6, 6.0]}
    back={<DoorLight k={1} open={1} />}
    over={<rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.3 * clamp((t - 18) / 30)} />}>
    <GrantFig t={t} x={GCL.x} s={GCL.scale} feet={GCL.y + LEG_LEN * GCL.scale} grin={1} tilt={4} />
  </Rm>
);
