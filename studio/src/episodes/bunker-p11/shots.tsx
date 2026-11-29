import React from 'react';
import {
  Hero, Pose, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN,
  Basement, BasementStage, SteelDoorFace, Tally, Glow, stand,
  Tag, SCH, SchLabel, FONT, ShotProps, Expr, rnd,
} from '../../engine';
import { headOf, ChapterCard } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { YOU, standAt, RED, WheelShot, DayCard } from '../bunker-p01/shots';
import { Card, SchFrame, Jug } from '../bunker-p05/shots';
import { R, LIVED, GaryAt, Rm, YC, Man, pulse, INK, SKIN, BULB_COL } from '../bunker-p08/shots';
import { MonFeed, GrantFig } from '../bunker-p09/shots';

// "bunker" part 11: "Ten: Mom's voice". p10 ended on "I brought someone who wants to say hello". A crackle in the pipe, then
// Mom: "Honey? It's Mom." Your knees buckle. "Lily and I were at the school shelter. Mr. Grant brought us here." Lily, tiny:
// "I'm cold." Mom's voice cracks: "We miss you so much." You press your forehead on the steel. Mr. Grant returns: "Open up.
// They'll be fed. I promise." You do the math: one gallon a day, three people, your water lasts a third as long. Day seven:
// you closed the door, you chose the bunker. Grant: "Radiation fades fast." 7-10 rule (7 h / 10x, 2 d / 100x, 2 wk / 1000x).
// "That's real. The scary part? He's telling the truth." Mom and Lily are only voices / on the monitor feed here (they walk
// INTO the basement in p12). Stage: LIVED, tally 170.

const ST: BasementStage = { ...LIVED, tally: 170 };
const MOMLOOK = LOOKS.mom;
const LILYLOOK = LOOKS.sis;
const WARM = '#FFC9A8';
const PINKW = '#FFC4D8';
const BLUE = '#6FB8E8';

// ---------------------------------------------------------------- bits
/** A person on the monitor feed (feet on the hallway floor). */
export const Fig: React.FC<{ t: number; look: typeof MOMLOOK; x: number; s: number; feet?: number; yaw?: number; tilt?: number; face?: [number, Expr][]; arm?: Partial<Pose>; o?: number }> = ({
  t, look, x, s, feet = 830, yaw = 0, tilt = 0, face = [[0, 'neutral']], arm = {}, o = 1,
}) => {
  const y = feet - LEG_LEN * s;
  const pose = full(t, { x, y, scale: s, yaw, look: 0, tilt, armL: { a: 6, b: -3 }, armR: { a: 6, b: -3 }, ...arm });
  return (
    <g opacity={o}>
      <Hero look={look} pose={{ ...pose, ...faceAt(t, face) } as Pose} rimId="rimR" shadow={1} />
    </g>
  );
};
export const headAt = (x: number, s: number, feet = 830, yaw = 0) => headOf({ x, y: feet - LEG_LEN * s, scale: s, yaw });

/** Little rings out of the vent pipe. */
const VENT_TOP = R.P(0.965, 0, 0.03);
const VENT_BOT = R.P(0.965, 0.42, 0.03);
export const VentRings: React.FC<{ t: number; col?: string; n?: number; speed?: number; static_?: boolean }> = ({ t, col = '#FFE3C0', n = 3, speed = 0.05, static_ }) => (
  <g>
    <Glow x={VENT_BOT.x} y={VENT_BOT.y + 22} r={190} o={0.22 + 0.1 * Math.sin(t)} />
    {Array.from({ length: n }).map((_, i) => {
      const ph = (t * speed + i / n) % 1;
      return <circle key={i} cx={VENT_BOT.x} cy={VENT_BOT.y + 20} r={20 + ph * 140} fill="none" stroke={col} strokeWidth={9 - ph * 6} opacity={(1 - ph) * 0.8} strokeDasharray={static_ ? '14 10' : undefined} />;
    })}
  </g>
);

export const Wave: React.FC<{ t: number; amp: number; col: string; w?: number; y?: number; speed?: number; k?: number; o?: number; broken?: number }> = ({ t, amp, col, w = 18, y = 540, speed = 0.12, k = 0.012, o = 1, broken = 0 }) => {
  const segs: string[] = [];
  let cur: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -200 + i * 28;
    const gap = broken > 0 && i > 34 && i < 40;
    const jag = broken > 0 && i >= 40 ? (rnd(4, i) - 0.5) * 70 * broken : 0;
    if (gap) {
      if (cur.length) { segs.push(cur.join(' ')); cur = []; }
      continue;
    }
    cur.push(`${cur.length ? 'L' : 'M'} ${x} ${y + Math.sin(x * k + t * speed) * amp + jag}`);
  }
  if (cur.length) segs.push(cur.join(' '));
  return <g fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o}>{segs.map((d, i) => <path key={i} d={d} />)}</g>;
};

export const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; sleeve?: string }> = ({ x, y, s = 1, rot = 0, sleeve = '#E9A33A' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -150 420 L -120 120 Q -120 40 -60 40 L 60 40 Q 130 40 130 120 L 150 420 Z" fill={sleeve} />
    <rect x={-100} y={-120} width={200} height={190} rx={70} fill={SKIN} />
    <ellipse cx={-104} cy={-40} rx={30} ry={56} transform="rotate(-28 -104 -40)" fill={SKIN} />
    <path d="M -40 -110 L -40 -20 M 10 -118 L 10 -20 M 60 -108 L 60 -20" stroke="#B88A62" strokeWidth={5} fill="none" />
  </g>
);

// ---------------------------------------------------------------- S1: chapter card
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="10" name="MOM'S VOICE" bg={<g transform={camT(VENT_BOT.x - 300, VENT_BOT.y + 40, 1.9)}><Basement t={t + 1500} id="r1" stage={ST} /><VentRings t={t} /></g>} />
);

// ---------------------------------------------------------------- S2: a crackle in the pipe (you freeze)
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.55, 0.5);
  return (
    <Rm t={t} len={len} id="r2" stage={ST} cx={lerp(sp.x, VENT_BOT.x, 0.45)} cy={sp.y - 150} z={[1.5, 1.7]} bulb={Math.floor(t / 3) % 5 === 2 ? 0.65 : 1}
      who={[{ look: YOU, pose: standAt(sp, { yaw: kf(t, [[0, -0.2], [8, 0.7]], easeOut), look: 0.8, tilt: 1, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried']] }]}>
      <VentRings t={t} static_ />
    </Rm>
  );
};

// ---------------------------------------------------------------- S3: the pipe crackles (static)
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r3" stage={ST} cx={VENT_BOT.x - 50} cy={(VENT_TOP.y + VENT_BOT.y) / 2 + 40} z={[2.9, 3.4]} bulb={Math.floor(t / 2) % 4 === 1 ? 0.6 : 1}
    over={<g>{Array.from({ length: 10 }).map((_, i) => <rect key={i} x={rnd(3, i + Math.floor(t / 2)) * 1700} y={rnd(5, i + Math.floor(t / 2)) * 1000} width={120 + rnd(7, i) * 300} height={6} fill="#CFFFF0" opacity={0.18} />)}</g>}>
    <VentRings t={t} static_ n={4} speed={0.08} />
  </Rm>
);

// ---------------------------------------------------------------- S4: then a voice you know (you turn)
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r4" stage={ST} z={[3.1, 3.4]} dx={-60} dark={0.12} face={[[0, 'worried']]}
    pose={{ yaw: kf(t, [[0, -0.5], [14, 0.6]], easeOut), look: kf(t, [[0, -0.8], [14, 0.8]], easeOut), headTilt: kf(t, [[0, 0], [14, -5]]) }} />
);

// ---------------------------------------------------------------- S5: warm waves out of the pipe (Honey?)
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r5" stage={ST} cx={VENT_BOT.x - 40} cy={VENT_BOT.y - 40} z={[2.3, 2.7]}>
    <VentRings t={t} col={WARM} n={4} speed={0.035} />
    <g style={{ filter: `drop-shadow(0 0 14px ${WARM})` }}>
      {[0, 1, 2].map((i) => {
        const ph = (t * 0.03 + i / 3) % 1;
        return <path key={i} d={`M ${VENT_BOT.x - 60 - ph * 260} ${VENT_BOT.y - 50 - ph * 60} q -30 60 0 120`} fill="none" stroke={WARM} strokeWidth={12 - ph * 8} strokeLinecap="round" opacity={(1 - ph) * 0.9} />;
      })}
    </g>
  </Rm>
);

// ---------------------------------------------------------------- S6: it's Mom (you, eyes wide)
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r6" stage={ST} z={[3.5, 4.3]} dx={0} dark={0.1} face={[[0, 'shock']]} shakeT={0}
    pose={{ yaw: 0.3, look: 0.6, headTilt: kf(t, [[0, 6], [10, 0]], easeOut) }} />
);

// ---------------------------------------------------------------- S7: your knees buckle
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  const d = easeOut(clamp((t - 4) / 12));
  const hip = { x: sp.x, y: sp.y + d * LEG_LEN * sp.scale * 0.22, scale: sp.scale };
  return (
    <Rm t={t} len={len} id="r7" stage={ST} cx={sp.x} cy={sp.y - 120} z={[2.0, 2.2]}
      who={[{ look: YOU, pose: standAt(hip, { yaw: 0.35, look: 0.4, tilt: 3 + d * 5, headTilt: d * 8,
        legL: { a: 38 * d, b: -78 * d }, legR: { a: 30 * d, b: -66 * d },
        armL: { a: 10 + d * 26, b: 6 + d * 24 }, armR: { a: 12 + d * 30, b: 6 + d * 24 } }), face: [[0, 'shock'], [12, 'worried']] }]} />
  );
};

// ---------------------------------------------------------------- S8: you dreamed of this voice (eyes wet)
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const tear = (at: number, x: number) => {
    const k = clamp((t - at) / 26);
    return <path d={`M ${x} ${490 + k * 150} q 30 56 0 84 q -30 -28 0 -84 Z`} fill="#9FD8FF" stroke={INK} strokeWidth={5} opacity={clamp(k * 5) * (1 - k * 0.4)} />;
  };
  return (
    <YC t={t} len={len} id="r8" stage={ST} z={[3.4, 3.7]} dx={0} dark={0.15} face={[[0, 'worried'], [6, 'tired']]}
      pose={{ yaw: -0.15, look: 0, headTilt: kf(t, [[0, 0], [len, -5]]) }}
      over={<g>{tear(8, 815)}{tear(14, 1000)}</g>} />
  );
};

// ---------------------------------------------------------------- S9: months (the tally wall, a dream of Mom)
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const s = 2.6;
  const h0 = headOf({ x: 0, y: 0, scale: s });
  const y = 470 - h0.y;
  const o = 0.55 * clamp((t - 2) / 10);
  return (
    <Card t={t} len={len} bg="#2A2630" glow="#FFB7A0">
      <Tally x={120} y={150} n={170} s={1.3} color="#E7DFD0" />
      <circle cx={1330} cy={470} r={330} fill="#FFFFFF" opacity={o * 0.18} filter="url(#blur10)" />
      <g opacity={o}>
        <Hero look={MOMLOOK} pose={{ ...full(t, { x: 1330, y, scale: s, yaw: 0.2, look: 0, armL: { a: 6, b: -3 }, armR: { a: 6, b: -3 } }), ...faceAt(t, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={0} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2630" opacity={0.15} />
    </Card>
  );
};

// ---------------------------------------------------------------- S10: the school shelter (cots)
export const Cot: React.FC<{ x: number; y: number; s?: number; col: string }> = ({ x, y, s = 1, col }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={0} cy={118} rx={190} ry={16} fill="#000" opacity={0.35} stroke="none" />
    <path d="M -170 70 L -170 120 M 170 70 L 170 120" />
    <rect x={-180} y={20} width={360} height={56} rx={14} fill="#8A909C" />
    <rect x={-176} y={-20} width={352} height={50} rx={18} fill={col} />
    <rect x={-170} y={-40} width={90} height={40} rx={16} fill="#E9E2D2" />
  </g>
);
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1E2230" glow="#9FB8FF">
    <rect x={-400} y={620} width={2720} height={860} fill="#14161F" />
    {[0, 1, 2].map((i) => <Cot key={i} x={480 + i * 480} y={560 + (i % 2) * 40} s={1.0 - (i % 2) * 0.1} col={['#7A8EC0', '#C08E7A', '#7AC0A8'][i]} />)}
    {[0, 1].map((i) => <Cot key={i} x={720 + i * 480} y={810} s={1.15} col={['#C0A87A', '#A87AC0'][i]} />)}
    <Glow x={960} y={80} r={900} o={0.35 + 0.05 * Math.sin(t / 5)} />
    {/* a dim lamp swinging */}
    <path d="M 960 -400 L 960 120" stroke={INK} strokeWidth={8} />
    <path d="M 900 160 L 920 110 L 1000 110 L 1020 160 Z" fill="#E7D2A0" stroke={INK} strokeWidth={8} />
  </Card>
);

// ---------------------------------------------------------------- S11: a school building at night
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#161A2A" glow="#8FA8FF">
    {Array.from({ length: 28 }).map((_, i) => <circle key={i} cx={rnd(2, i) * 1920} cy={rnd(4, i) * 420} r={2 + rnd(6, i) * 3} fill="#F6EFE3" opacity={0.5 + 0.3 * Math.sin(t / 6 + i)} />)}
    <Moon2 x={1560} y={190} />
    <rect x={-400} y={800} width={2720} height={700} fill="#0E1018" />
    <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={420} y={420} width={1080} height={390} fill="#8A5A44" />
      <path d="M 380 420 L 960 300 L 1540 420 Z" fill="#5A3A2E" />
      <rect x={870} y={620} width={180} height={190} fill="#2E2218" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={500 + i * 130} y={500} width={90} height={110} fill="#FFE3A0" opacity={i === 1 || i === 3 ? 0.95 : 0.35} />)}
      {[0, 1, 2, 3].map((i) => <rect key={i} x={1090 + i * 100} y={500} width={70} height={110} fill="#FFE3A0" opacity={i === 2 ? 0.95 : 0.3} />)}
      <circle cx={960} cy={380} r={34} fill="#F6EFE3" />
      <path d="M 960 380 L 960 358 M 960 380 L 976 390" stroke={INK} strokeWidth={6} fill="none" />
      <path d="M 1560 800 L 1560 420" strokeWidth={9} />
      <path d="M 1560 430 L 1680 460 L 1560 500 Z" fill="#E0463A" />
    </g>
    <Glow x={700} y={560} r={420} o={0.3} />
  </Card>
);
const Moon2: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y}) scale(2.4)`}><path d="M 0 -50 A 50 50 0 1 0 50 0 A 38 38 0 1 1 0 -50 Z" fill="#BFD0FF" stroke={INK} strokeWidth={5} /></g>
);

// ---------------------------------------------------------------- S12: Mr. Grant brought us here (Mom and Lily, Grant behind)
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r12" fz={[1.2, 1.4]} fc={[960, 560]} lamp={0.9}>
    <GrantFig t={t} feet={786} s={1.22} grin={kf(t, [[0, 0], [14, 0], [22, 1]])} />
    <Fig t={t} look={MOMLOOK} x={770} s={1.12} feet={850} face={[[0, 'worried']]} />
    <Fig t={t} look={LILYLOOK} x={1140} s={0.72} feet={850} face={[[0, 'worried']]} />
  </MonFeed>
);

// ---------------------------------------------------------------- S13: Lily's voice, tiny
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2A2230" glow="#FFB7D0">
    <Wave t={t} amp={9} col={PINKW} w={14} speed={0.2} k={0.02} />
    <Wave t={t} amp={9} col="#FFFFFF" w={4} speed={0.2} k={0.02} y={532} o={0.5} />
  </Card>
);

// ---------------------------------------------------------------- S14 / S15: Lily on the feed
const LH = headAt(960, 0.8, 850);
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r14" fz={[2.8, 3.1]} fc={[LH.x, LH.y + 30]} lamp={0.7}>
    <Fig t={t} look={LILYLOOK} x={960 + Math.sin(t * 2.3) * 2} s={0.8} feet={850} face={[[0, 'worried']]} />
  </MonFeed>
);
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r15" fz={[3.2, 3.5]} fc={[LH.x, LH.y + 20]} lamp={0.7}
    over={<rect x={240} y={110} width={1440} height={810} fill="#7FB8FF" opacity={0.14} style={{ mixBlendMode: 'screen' }} />}>
    <Fig t={t} look={LILYLOOK} x={960 + Math.sin(t * 2.7) * 3} s={0.8} feet={850} face={[[0, 'tired']]} />
    {[0, 1, 2].map((i) => {
      const ph = ((t - 4) * 0.045 + i / 3) % 1;
      return t > 4 ? <circle key={i} cx={LH.x + 50 + ph * 80} cy={LH.y + 30 - ph * 40} r={16 + ph * 34} fill="#E8F4FF" opacity={(1 - ph) * 0.5} filter="url(#blur10)" /> : null;
    })}
  </MonFeed>
);

// ---------------------------------------------------------------- S16: Mom's voice cracks (a broken wave)
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E2428" glow="#FFB090">
    <Wave t={t} amp={46} col={WARM} w={20} speed={0.14} k={0.011} broken={clamp((t - 8) / 8)} />
    <Wave t={t} amp={46} col="#FFFFFF" w={5} speed={0.14} k={0.011} y={532} o={0.45} broken={clamp((t - 8) / 8)} />
  </Card>
);

// ---------------------------------------------------------------- S17: we miss you so much (Mom, tears)
const MH = headAt(960, 1.15, 850);
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const tear = (at: number, dx: number) => {
    const k = clamp((t - at) / 30);
    return <path d={`M ${MH.x + dx} ${MH.y - 4 + k * 60} q 11 20 0 32 q -11 -12 0 -32 Z`} fill="#9FD8FF" stroke={INK} strokeWidth={3} opacity={clamp(k * 5) * (1 - k * 0.5)} />;
  };
  return (
    <MonFeed t={t} len={len} id="r17" fz={[2.5, 2.9]} fc={[MH.x, MH.y + 40]} lamp={0.8}>
      <Fig t={t} look={MOMLOOK} x={960} s={1.15} feet={850} face={[[0, 'worried'], [10, 'tired']]} />
      {tear(6, -34)}{tear(14, 30)}
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S18: Mom and Lily hold each other
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r18" fz={[1.5, 1.65]} fc={[975, 600]} lamp={0.9}>
    <Fig t={t} look={LILYLOOK} x={905} s={0.78} feet={850} yaw={0.15} face={[[0, 'worried']]} />
    <Fig t={t} look={MOMLOOK} x={1030} s={1.12} feet={850} yaw={-0.15} face={[[0, 'worried']]} arm={{ armL: { a: 30, b: 12 } }} />
  </MonFeed>
);

// ---------------------------------------------------------------- S19: you press your forehead against the steel
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.3;
  const lean = kf(t, [[0, 0], [14, 1]], easeOut);
  const x = 600 + lean * 70;
  const y = 905;
  const pose = full(t, { x, y, scale: sc, yaw: 0.95, look: 0.3, tilt: 6 + lean * 10, headTilt: -4 - lean * 4, armL: { a: 8, b: -3 }, armR: { a: 8, b: -3 } });
  return (
    <Card t={t} len={len} bg="#1A1C24" glow="#8FB8FF">
      <SteelDoorFace x={960} y={-80} w={1100} h={1500} wheel={0} t={t} />
      <Glow x={1500} y={100} r={800} o={0.25} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [14, 'tired']]) } as Pose} rimId="rimR" shadow={0} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.2} />
    </Card>
  );
};

// ---------------------------------------------------------------- S20: your hand flat on the cold steel
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / 8));
  return (
    <Card t={t} len={len} bg="#1A1C24" glow="#8FB8FF">
      <SteelDoorFace x={360} y={-120} w={1200} h={1500} wheel={0} t={t} />
      <Glow x={960} y={100} r={800} o={0.3} />
      <ellipse cx={960} cy={560} rx={120 + k * 80} ry={90 + k * 50} fill="#CFE8FF" opacity={0.12 * k} filter="url(#blur10)" />
      <Hand x={lerp(1500, 1000, k)} y={lerp(1000, 640, k)} s={1.2} rot={-18} />
    </Card>
  );
};

// ---------------------------------------------------------------- S21: Mr. Grant returns
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 6)));
  return (
    <MonFeed t={t} len={len} id="r21" fz={[1.25, 1.45]} fc={[960, 560]} lamp={Math.floor(t / 7) % 5 === 3 ? 0.55 : 0.9}>
      <GrantFig t={t} x={lerp(1450, 960, k)} feet={830 + Math.abs(Math.sin(t * 0.6)) * (1 - k) * 8} face={[[0, 'neutral']]} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S22 / S23: open up / they'll be fed
const GH = headAt(960, 1.25, 830);
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r22" fz={[2.3, 2.6]} fc={[GH.x, GH.y + 60]} lamp={0.75}>
    <GrantFig t={t} tilt={kf(t, [[0, 0], [len, 4]])} face={[[0, 'happy']]} />
  </MonFeed>
);
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r23" fz={[3.1, 3.5]} fc={[GH.x, GH.y + 30]} lamp={0.75}>
    <GrantFig t={t} tilt={4} grin={kf(t, [[0, 0], [8, 1]])} />
  </MonFeed>
);

// ---------------------------------------------------------------- S24: I promise (his hand on his chest)
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp((t - 2) / 8));
  return (
    <Card t={t} len={len} bg="#22252E" glow="#A8B0C0">
      <g stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
        <path d="M 360 1100 L 420 520 Q 460 420 640 400 L 1280 400 Q 1460 420 1500 520 L 1560 1100 Z" fill="#6A707C" />
        <path d="M 760 400 L 960 640 L 1160 400 Z" fill="#F2EEE4" />
        <path d="M 940 520 L 980 520 L 1010 900 L 960 960 L 910 900 Z" fill={RED} />
        <path d="M 700 400 L 960 760 L 760 1100 L 560 1100 L 600 520 Z" fill="#7A808C" />
        <path d="M 1220 400 L 960 760 L 1160 1100 L 1360 1100 L 1320 520 Z" fill="#7A808C" />
      </g>
      <g transform={`translate(${lerp(1500, 1190, k)} ${lerp(1000, 700, k)}) rotate(-28)`} stroke={INK} strokeWidth={10} strokeLinejoin="round" strokeLinecap="round">
        <rect x={-100} y={-120} width={200} height={190} rx={70} fill={SKIN} />
        <ellipse cx={-104} cy={-40} rx={30} ry={56} transform="rotate(-28 -104 -40)" fill={SKIN} />
        <path d="M -40 -110 L -40 -20 M 10 -118 L 10 -20 M 60 -108 L 60 -20" stroke="#B88A62" strokeWidth={5} fill="none" />
        <path d="M -120 70 L -130 420 L 130 420 L 120 70 Z" fill="#6A707C" />
        <rect x={-62} y={52} width={124} height={34} fill="#F2EEE4" />
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S25: you do the math
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r25" stage={ST} z={[3.2, 3.5]} dx={-20} dark={0.15} face={[[0, 'worried']]}
    pose={{ yaw: 0.2, look: kf(t, [[0, -0.6], [10, 0.7]], easeOut), headTilt: 5 }}
    over={
      <g fontFamily={FONT.ui} fontWeight={700} fill="#E9C0FF">
        {[['÷ 3', 1340, 300, 120], ['365', 1450, 520, 90], ['?', 480, 360, 150], ['x 3', 520, 640, 90]].map(([tx, x, y, sz], i) => (
          <text key={i} x={x as number} y={(y as number) - ((t * 1.2 + i * 17) % 40)} fontSize={sz as number} textAnchor="middle" opacity={clamp((t - 2 - i * 3) / 5) * 0.85}>{tx}</text>
        ))}
      </g>
    } />
);

// ---------------------------------------------------------------- S26: one gallon a day
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="r26">
    <g transform="translate(960 520) scale(1.35)"><Jug s={1} fill={0.85} id="r26j" /></g>
    <SchLabel x={960} y={160} t={t - 6} text="PER DAY" size={80} color="#FF9A5A" />
  </SchFrame>
);

// ---------------------------------------------------------------- S27: three people
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="r27">
    {[0, 1, 2].map((i) => {
      const k = backOut(clamp((t - 2 - i * 4) / 6));
      return (
        <g key={i} opacity={clamp(k)}>
          <Man x={560 + i * 400} y={560} s={1.9 * (i === 2 ? 0.8 : 1)} color={i === 0 ? '#FFC46A' : SCH.line} />
          <g transform={`translate(${560 + i * 400} 780) scale(0.34)`}><Jug s={1} fill={0.85} id={`r27j${i}`} text="1" /></g>
        </g>
      );
    })}
  </SchFrame>
);

// ---------------------------------------------------------------- S28: your water lasts a third as long (the bar drains)
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const f = lerp(1, 1 / 3, easeOut(clamp((t - 6) / 20)));
  return (
    <SchFrame t={t} len={len} id="r28">
      {[0, 1, 2].map((i) => <Man key={i} x={760 + i * 200} y={390} s={1.0} color={i === 0 ? '#FFC46A' : SCH.line} />)}
      <g stroke={SCH.line} strokeWidth={9} fill="none" strokeLinejoin="round">
        <rect x={260} y={440} width={1400} height={200} rx={34} />
      </g>
      <rect x={272} y={452} width={1376 * f} height={176} rx={24} fill={BLUE} opacity={0.9} />
      <rect x={272} y={452} width={1376 * f} height={34} rx={16} fill="#FFFFFF" opacity={0.25} />
      <path d={`M ${260 + 1400 / 3} 420 L ${260 + 1400 / 3} 670`} stroke="#FF9A5A" strokeWidth={8} strokeDasharray="14 10" />
      <SchLabel x={960} y={850} t={t - 24} text="1/3" size={190} color="#FF9A5A" />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S29: a third as long (the barrels dwindle)
const BARREL_C = R.P(0.75, 0.75, 0.07);
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const n = t < 8 ? 5 : t < 16 ? 3 : 2;
  return <Rm t={t} len={len} id="r29" stage={{ ...ST, barrels: n }} cx={BARREL_C.x} cy={BARREL_C.y} z={[2.0, 2.3]} />;
};

// ---------------------------------------------------------------- S30: day seven
export const S30: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={7} marks={7} />;

// ---------------------------------------------------------------- S31: you closed the door (the wheel spins shut)
export const S31: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={kf(t, [[0, 0], [30, 250]], easeOut)} stampT={999} />;

// ---------------------------------------------------------------- S32: you chose the bunker
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r32" stage={ST} z={[3.2, 3.6]} dx={0} dark={0.25} bulb={0.7} face={[[0, 'worried'], [14, 'tired']]}
    pose={{ yaw: -0.3, look: -0.5, headTilt: kf(t, [[0, 0], [len, -8]]) }} />
);

// ---------------------------------------------------------------- S33: radiation fades fast (the trefoil dims)
const Trefoil: React.FC<{ x: number; y: number; s?: number; o?: number; col?: string }> = ({ x, y, s = 1, o = 1, col = '#FFB347' }) => {
  const blade = (a0: number) => {
    const r0 = 60;
    const r1 = 250;
    const p = (r: number, a: number) => `${Math.cos((a * Math.PI) / 180) * r} ${Math.sin((a * Math.PI) / 180) * r}`;
    return `M ${p(r0, a0)} L ${p(r1, a0)} A ${r1} ${r1} 0 0 1 ${p(r1, a0 + 60)} L ${p(r0, a0 + 60)} A ${r0} ${r0} 0 0 0 ${p(r0, a0)} Z`;
  };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={INK} strokeWidth={10} strokeLinejoin="round">
      {[-30, 90, 210].map((a) => <path key={a} d={blade(a)} fill={col} />)}
      <circle cx={0} cy={0} r={46} fill={col} />
    </g>
  );
};
export const S33: React.FC<ShotProps> = ({ t, len }) => {
  const f = clamp((t - 6) / (len - 10));
  return (
    <SchFrame t={t} len={len} id="r33">
      <Glow x={960} y={540} r={560} o={0.5 * (1 - f)} />
      <Trefoil x={960} y={540} s={1.5} o={lerp(1, 0.22, easeOut(f))} />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M ${960 + Math.cos(i * 0.785) * 440} ${540 + Math.sin(i * 0.785) * 440} l ${Math.cos(i * 0.785) * 60 * (1 - f)} ${Math.sin(i * 0.785) * 60 * (1 - f)}`} stroke="#FFB347" strokeWidth={10} strokeLinecap="round" opacity={0.7 * (1 - f)} />)}
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S34: Mr. Grant says
export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r34" fz={[2.0, 2.2]} fc={[GH.x, GH.y + 90]} lamp={0.85}>
    <GrantFig t={t} face={[[0, 'neutral']]} tilt={kf(t, [[0, 0], [len, -3]])} />
  </MonFeed>
);

// ---------------------------------------------------------------- S35 - S37: the 7-10 rule (a decay chart, three crops)
const BARS = [
  { h: 640, col: '#FF9A5A', label: 'START', sub: '' },
  { h: 250, col: '#F2C14E', label: '7 HOURS', sub: '10x WEAKER' },
  { h: 110, col: '#9BD36A', label: '2 DAYS', sub: '100x WEAKER' },
  { h: 36, col: '#6FD0C8', label: '2 WEEKS', sub: '1000x WEAKER' },
];
const Decay: React.FC<{ t: number; hi: number; cam: [number, number, number, number, number] }> = ({ t, hi, cam }) => {
  const z = kf(t, [[0, cam[2]], [90, cam[3]]]);
  return (
    <g transform={camT(cam[0], cam[1], z)}>
      <path d="M 260 860 L 1660 860" stroke={SCH.line} strokeWidth={8} strokeLinecap="round" />
      {BARS.map((b, i) => {
        const x = 420 + i * 360;
        const on = i <= hi;
        const grow = easeOut(clamp((t - (i === hi ? 3 : -20)) / 10));
        const hh = b.h * (on ? grow : 0);
        return (
          <g key={i} opacity={on ? 1 : 0.25}>
            <rect x={x - 100} y={860 - hh} width={200} height={hh} rx={14} fill={b.col} stroke={INK} strokeWidth={8} />
            <rect x={x - 100} y={860 - hh} width={200} height={Math.min(hh, 24)} rx={12} fill="#FFFFFF" opacity={0.25} />
            <SchLabel x={x} y={930} t={on ? t - 2 : -1} text={b.label} size={42} color={SCH.line} />
            {b.sub ? <SchLabel x={x} y={860 - hh - 30} t={i === hi ? t - 8 : (on ? 99 : -1)} text={b.sub} size={46} color={b.col} /> : null}
          </g>
        );
      })}
    </g>
  );
};
export const S35: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="r35" z={[1, 1]}><Decay t={t} hi={1} cam={[960, 540, 1.0, 1.1, 0]} /></SchFrame>
);
export const S36: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="r36" z={[1, 1]}><Decay t={t} hi={2} cam={[1020, 760, 2.0, 2.3, 0]} /></SchFrame>
);
export const S37: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="r37" z={[1, 1]}><Decay t={t} hi={3} cam={[1190, 690, 1.45, 1.65, 0]} /></SchFrame>
);

// ---------------------------------------------------------------- S38: That's real.
export const S38: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="r38">
    <g transform="translate(960 540) scale(2.4) translate(-960 -540)"><Tag x={960} y={540} t={t - 2} text="THAT'S REAL" mark="check" markT={14} /></g>
  </SchFrame>
);

// ---------------------------------------------------------------- S39: the scary part (you, dread)
export const S39: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r39" stage={ST} z={[3.4, 3.9]} dx={0} dark={0.3} bulb={0.6} face={[[0, 'worried'], [12, 'shock']]}
    pose={{ yaw: 0.15, look: 0.2 }} />
);

// ---------------------------------------------------------------- S40: he's telling the truth (teeth smile)
export const S40: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="r40" fz={[3.0, 3.8]} fc={[GH.x, GH.y + 20]} lamp={0.7} glitch={t > len - 14 ? 0.25 : 0}>
    <GrantFig t={t} grin={kf(t, [[0, 0], [12, 1]])} />
  </MonFeed>
);
