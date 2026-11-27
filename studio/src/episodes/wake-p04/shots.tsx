import React from 'react';
import {
  Hero, Pose, poseAt, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, settle, camT, LOOKS,
  Bedroom, BedDuvet, Schematic, SCH, SchLabel, DrawOn, Tabletop, Foreground, Glow, Tag, FloatLabel,
  AlarmClock, PizzaBox, PizzaSlice, Phone, FONT, ShotProps,
} from '../../engine';
import { STAND, SIT, sitBase, ChapterCard, Morning, Sparkle, headOf, shk } from '../wake-p01/shots';
import { Mono, Stamp, TableLight, full, Mirror, MirrorBg, MX, MY, MW, MH, REFL, reflHead } from '../wake-p02/shots';
import { PhoneFrame } from '../wake-p03/shots';

// "wake" part 04 (of 4): "Six: the twist" (the Y chromosome in every cell: hormones can't, surgery can't, nothing
// can), so it was a dream: pizza at midnight. Jake wakes up, beard intact, cries with relief, late for work.
// Then the CTA. Same cast: HER = jakeLong, JAKE = jake (now the real Jake again).

const JAKE = LOOKS.jake;
const HER = LOOKS.jakeLong;
const RED = '#E0463A';
const BLUE = '#7FD4FF';

// ---------------------------------------------------------------- shared pieces

/** A chromosome: 'X' (two crossed arms) or 'Y' (short, three arms). Centre cx, cy; s = arm length. */
const Chromo: React.FC<{ kind: 'X' | 'Y'; cx: number; cy: number; s: number; color: string; glow?: boolean; o?: number }> = ({ kind, cx, cy, s, color, glow, o = 1 }) => {
  const d = kind === 'X'
    ? `M ${cx - 0.5 * s} ${cy - 1.3 * s} L ${cx + 0.5 * s} ${cy + 1.3 * s} M ${cx + 0.5 * s} ${cy - 1.3 * s} L ${cx - 0.5 * s} ${cy + 1.3 * s}`
    : `M ${cx - 0.45 * s} ${cy - 0.8 * s} L ${cx} ${cy} M ${cx + 0.45 * s} ${cy - 0.8 * s} L ${cx} ${cy} M ${cx} ${cy} L ${cx} ${cy + 0.95 * s}`;
  return <path d={d} stroke={color} strokeWidth={s * 0.42} strokeLinecap="round" fill="none" opacity={o} style={glow ? { filter: `drop-shadow(0 0 ${s * 0.4}px ${SCH.glow})` } : undefined} />;
};

/** A cell: membrane, nucleus, and a tiny Y inside. */
const Cell: React.FC<{ x: number; y: number; r: number; o?: number; live?: boolean; flip?: number }> = ({ x, y, r, o = 1, live, flip = 0 }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r} fill="none" stroke={live ? SCH.live : SCH.line} strokeWidth={Math.max(2, r * 0.08)} />
    <circle cx={x} cy={y} r={r * 0.42} fill="none" stroke={SCH.dim} strokeWidth={Math.max(1.5, r * 0.05)} />
    {flip > 0.5
      ? <Chromo kind="X" cx={x} cy={y} s={r * 0.16} color={SCH.dim} />
      : <Chromo kind="Y" cx={x} cy={y} s={r * 0.2} color={SCH.live} />}
  </g>
);

const GRID = (() => {
  const out: [number, number][] = [];
  for (let r = 0; r < 6; r++) for (let c = 0; c < 11; c++) out.push([210 + c * 150 + (r % 2) * 75, 230 + r * 128]);
  return out;
})();

/** A tear stream from each eye; h = head centre, s = scale. */
const Tears: React.FC<{ h: { x: number; y: number }; s: number; t: number; o?: number }> = ({ h, s, t, o = 1 }) => (
  <g opacity={o}>
    {[-1, 1].map((side) => [0, 1, 2].map((i) => {
      const ph = ((t * 2.2 + i * 18) % 54) / 54;
      return (
        <path
          key={`${side}${i}`}
          d={`M ${h.x + side * (24 + ph * 10) * s} ${h.y + (6 + ph * 70) * s} q ${side * 4 * s} ${8 * s} 0 ${12 * s} q ${-side * 4 * s} ${-4 * s} 0 ${-12 * s} Z`}
          fill={BLUE}
          stroke="#2A5A7A"
          strokeWidth={1.5 * s}
          opacity={1 - ph * 0.6}
          transform={`scale(1) translate(0 0)`}
        />
      );
    }))}
    {[-1, 1].map((side) => (
      <path key={side} d={`M ${h.x + side * 22 * s} ${h.y + 4 * s} Q ${h.x + side * 30 * s} ${h.y + 40 * s} ${h.x + side * 34 * s} ${h.y + 72 * s}`} stroke={BLUE} strokeWidth={5 * s} fill="none" strokeLinecap="round" opacity={0.7} />
    ))}
  </g>
);

const standPose = (p: Partial<Pose>): Partial<Pose> => ({ x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: 0, look: 0, armL: { a: 12, b: -6 }, armR: { a: 12, b: -6 }, ...p });

// ---------- S1: chapter card: 6 / THE TWIST ----------
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="6" name="THE TWIST" bg={<g transform={camT(800, 560, 1.4)}><Bedroom t={t + 1200} id="z1" day duvet={false} clock="07:52" crossed={0} /></g>} />
);

// ---------- S2: close-up: her face; the room light drains away. The darkest part ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standPose({ yaw: 0.1, headTilt: -4 }));
  const h = headOf(pose);
  const dark = kf(t, [[0, 0], [len, 0.62]]);
  return (
    <g transform={camT(h.x, h.y + 30 * STAND.scale, kf(t, [[0, 3.2], [len, 3.6]]))}>
      <Bedroom t={t + 1240} id="z2" day clock="07:52" crossed={0} />
      <Morning o={0.8 * (1 - dark)} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [8, 'worried']]) } as Pose} rimId="rimR" shadow={0} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={dark} />
      <circle cx={h.x - 30} cy={h.y - 40} r={260} fill="#5C7AB8" opacity={0.12 * dark} style={{ mixBlendMode: 'screen' }} />
    </g>
  );
};

// ---------- S3: schematic: one cell splits into a grid: TRILLIONS OF CELLS ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t + 100} id="z3" />
    <g transform={camT(960, 560, kf(t, [[0, 1.25], [len, 1.0]]))}>
      {GRID.map(([x, y], i) => {
        const d = Math.hypot(x - 960, y - 550);
        const k = backOut(clamp((t * 30 - d) / 120));
        return k > 0 ? <Cell key={i} x={x} y={y} r={52 * k} /> : null;
      })}
    </g>
    <rect x={560} y={60} width={800} height={110} rx={18} fill="#0B1220" opacity={0.75} />
    <SchLabel x={960} y={140} t={t - 6} text="TRILLIONS OF CELLS" size={60} color={SCH.live} />
  </g>
);

// ---------- S4: schematic: into one cell: X and Y; the Y lights up ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const y = backOut(clamp((t - 4) / 8));
  return (
    <g>
      <Schematic t={t + 140} id="z4" />
      <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.08]]))}>
        <circle cx={960} cy={560} r={420} fill="none" stroke={SCH.line} strokeWidth={8} />
        <circle cx={960} cy={560} r={240} fill="none" stroke={SCH.dim} strokeWidth={5} />
        <Chromo kind="X" cx={870} cy={560} s={80} color={SCH.line} />
        <g transform={`translate(1060 580) scale(${y}) translate(-1060 -580)`}>
          <Chromo kind="Y" cx={1060} cy={580} s={90} color={SCH.live} glow />
        </g>
        <SchLabel x={870} y={760} t={t} text="X" size={52} />
        <SchLabel x={1060} y={760} t={t - 6} text="Y" size={64} color={SCH.live} />
      </g>
    </g>
  );
};

// ---------- S5: medium: her in the bedroom, looking down at her hands ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: standPose({ yaw: 0.15, look: 0.1, headTilt: 4 }) },
    { f: 8, p: { headTilt: 12, armL: { a: 52, b: 80 }, armR: { a: 52, b: 80 } }, ease: easeOut },
  ]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 150 * STAND.scale, kf(t, [[0, 1.9], [len, 2.0]]))}>
      <Bedroom t={t + 1300} id="z5" day clock="07:53" crossed={0} />
      <Morning o={0.5} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'worried']]) } as Pose} rimId="rimR" shadow={1} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.25} />
    </g>
  );
};

// ---------- S6: schematic: a scan sweeps the grid, flipping each Y: REWRITE EVERY ONE. OVERNIGHT ----------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const sweep = lerp(80, 1900, clamp((t - 6) / (len - 14)));
  return (
    <g>
      <Schematic t={t + 180} id="z6" />
      {GRID.map(([x, y], i) => <Cell key={i} x={x} y={y} r={52} flip={x < sweep - 40 ? 1 : 0} o={x < sweep - 40 ? 0.55 : 1} />)}
      <rect x={sweep - 6} y={150} width={12} height={800} fill={SCH.live} opacity={t > 6 ? 0.9 : 0} style={{ filter: `drop-shadow(0 0 18px ${SCH.glow})` }} />
      <rect x={430} y={50} width={1060} height={120} rx={18} fill="#0B1220" opacity={0.8} />
      <SchLabel x={960} y={130} t={t - 2} text="REWRITE EVERY ONE" size={58} color={SCH.live} />
      <g opacity={clamp((t - 30) / 6)}>
        <rect x={720} y={960} width={480} height={84} rx={14} fill="#0B1220" opacity={0.85} />
        <Mono x={960} y={1018} size={46} anchor="middle" fill="#FFE27A">OVERNIGHT</Mono>
      </g>
    </g>
  );
};

// ---------- S7 / S8: schematic: HORMONES, crossed; SURGERY, crossed ----------
const Vial: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(960 520) rotate(${-14 + Math.sin(t / 5) * 2})`}>
    <rect x={-60} y={-200} width={120} height={330} rx={26} fill="none" stroke={SCH.line} strokeWidth={8} />
    <rect x={-52} y={-40} width={104} height={162} rx={20} fill={SCH.live} opacity={0.5} />
    <rect x={-74} y={-240} width={148} height={46} rx={10} fill="none" stroke={SCH.line} strokeWidth={8} />
    {[-120, -80].map((y) => <path key={y} d={`M -60 ${y} L -20 ${y}`} stroke={SCH.line} strokeWidth={6} />)}
  </g>
);
const Scalpel: React.FC<{ t: number }> = ({ t }) => (
  <g transform={`translate(960 540) rotate(${-30 + Math.sin(t / 5) * 2})`}>
    <rect x={-300} y={-22} width={340} height={44} rx={14} fill="none" stroke={SCH.line} strokeWidth={8} />
    <path d="M 40 -22 L 120 -22 Q 300 -10 330 30 L 40 22 Z" fill="none" stroke={SCH.live} strokeWidth={8} strokeLinejoin="round" />
    {[-240, -200, -160].map((x) => <path key={x} d={`M ${x} -10 L ${x} 10`} stroke={SCH.line} strokeWidth={5} />)}
  </g>
);
const Cross: React.FC<{ t: number }> = ({ t }) => {
  const a = clamp(t / 4);
  const b = clamp((t - 3) / 4);
  return (
    <g stroke={RED} strokeWidth={30} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 14px #E0463A88)' }}>
      <path d={`M 700 280 L ${700 + 520 * a} ${280 + 520 * a}`} opacity={a > 0 ? 1 : 0} />
      <path d={`M 1220 280 L ${1220 - 520 * b} ${280 + 520 * b}`} opacity={b > 0 ? 1 : 0} />
    </g>
  );
};
export const S7: React.FC<ShotProps> = ({ t }) => (
  <g transform={shk(t, 7, 5, 5)}>
    <Schematic t={t + 240} id="z7" />
    <Vial t={t} />
    <SchLabel x={960} y={930} t={t} text="HORMONES" size={64} />
    <Cross t={t - 5} />
  </g>
);
export const S8: React.FC<ShotProps> = ({ t }) => (
  <g transform={shk(t, 7, 5, 5)}>
    <Schematic t={t + 260} id="z8" />
    <Scalpel t={t} />
    <SchLabel x={960} y={930} t={t} text="SURGERY" size={64} />
    <Cross t={t - 5} />
  </g>
);

// ---------- S9: schematic: the Y glows, untouched: NOTHING CAN ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const p = 1 + 0.06 * Math.sin(t / 2.5);
  return (
    <g>
      <Schematic t={t + 280} id="z9" />
      <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.12]]))}>
        <g transform={`translate(960 500) scale(${p}) translate(-960 -500)`}>
          <Chromo kind="Y" cx={960} cy={500} s={170} color={SCH.live} glow />
        </g>
      </g>
      <SchLabel x={960} y={900} t={t - 2} text="NOTHING CAN" size={72} color="#FFE27A" />
    </g>
  );
};

// ---------- S10: medium: she flickers with Jake: glitch. He never left ----------
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standPose({ yaw: 0.1, look: 0.2 }));
  const h = headOf(pose);
  const glitchOn = t > 6 && t < len - 10;
  const showJake = glitchOn ? Math.floor(t / 2) % 3 === 0 : t >= len - 10;
  const off = glitchOn ? (Math.floor(t / 2) % 2 ? 14 : -10) : 0;
  const face = faceAt(t, [[0, 'worried'], [len - 10, 'oops']]);
  return (
    <g transform={camT(h.x, h.y + 140 * STAND.scale, kf(t, [[0, 2.0], [len, 2.1]]))}>
      <Bedroom t={t + 1400} id="z10" day clock="07:54" crossed={0} />
      <Morning o={0.6} />
      {glitchOn ? (
        <g opacity={0.5} style={{ mixBlendMode: 'screen' }}>
          <g transform={`translate(${off} 0)`}><Hero look={showJake ? HER : JAKE} pose={{ ...pose, ...face } as Pose} rimId="rimR" shadow={0} /></g>
        </g>
      ) : null}
      <Hero look={showJake ? JAKE : HER} pose={{ ...pose, ...face } as Pose} rimId="rimR" shadow={1} />
      {glitchOn ? [0, 1, 2].map((i) => (
        <rect key={i} x={h.x - 220} y={h.y - 120 + ((t * 37 + i * 140) % 520)} width={440} height={10 + i * 4} fill={i % 2 ? '#FF4FA0' : BLUE} opacity={0.35} />
      )) : null}
    </g>
  );
};

// ---------- S11: macro insert: the pizza box, one slice, the clock at 00:00 ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
    <Tabletop edge={860} />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#0A0814" opacity={0.35} />
    <Glow x={1500} y={300} r={700} o={0.3} />
    <PizzaBox x={760} y={760} w={560} />
    <PizzaSlice x={1240} y={820} len={300} rot={-20} bite={1} drip={clamp(t / 20)} />
    <AlarmClock x={1560} y={640} s={2.0} text="00:00" />
    <Tag x={760} y={300} t={t - 6} text="MIDNIGHT PIZZA" w={460} />
    <Foreground blur={16}><ellipse cx={160} cy={1000} rx={320} ry={240} fill="#0B0A14" /></Foreground>
  </g>
);

// ---------- S12: close-up: her in bed; the dream ripples and whites out: WAKE UP ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, { ...sitBase, yaw: 0.15, look: 0, headTilt: 4 });
  const h = headOf(pose);
  const wob = kf(t, [[0, 0], [len * 0.4, 18], [len, 70]]);
  const white = kf(t, [[0, 0], [len - 16, 0], [len, 1]]);
  return (
    <g>
      <defs>
        <filter id="z12w" x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.006 0.02" numOctaves={2} seed={Math.floor(t / 2)} />
          <feDisplacementMap in="SourceGraphic" scale={wob} />
        </filter>
      </defs>
      <g filter="url(#z12w)">
        <g transform={camT(h.x + 40, h.y + 40, kf(t, [[0, 3.0], [len, 3.5]]))}>
          <Bedroom t={t + 1500} id="z12" day duvet={false} clock="07:55" crossed={0} />
          <Morning />
          <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [12, 'dizzy']]) } as Pose} rimId="rimR" shadow={0} />
          <BedDuvet knees={0.7} />
        </g>
      </g>
      <FloatLabel x={1360} y={300} t={t - 2} text="WAKE UP!" />
      <rect x={0} y={0} width={1920} height={1080} fill="#FFFFFF" opacity={white} />
    </g>
  );
};

// ---------- S13: medium: Jake (beard) jolts awake in bed, gasping ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, tilt: -18, headTilt: -10, squash: 0.04 } },
    { f: 5, p: { tilt: 0, headTilt: -4, squash: -0.06, armL: { a: 50, b: 40 }, armR: { a: 50, b: 40 } }, ease: easeOut },
    { f: 10, p: { squash: 0 } },
  ]);
  const h = headOf(pose);
  const flash = kf(t, [[0, 1], [6, 0]]);
  return (
    <g>
      <g transform={`${shk(t, 4, 6, 5)} ${camT(h.x, h.y + 110, kf(t, [[0, 2.1], [len, 2.2]]))}`}>
        <Bedroom t={t + 1600} id="z13" day duvet={false} clock="09:41" crossed={0} />
        <Morning />
        <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'shock']]) } as Pose} rimId="rimR" shadow={0} />
        <BedDuvet knees={0.7} />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#FFFFFF" opacity={flash} />
    </g>
  );
};

// ---------- S14 / S15: the mirror again, with Jake in it ----------
const JakeMirror: React.FC<{ id: string; t: number; zoom: number; cy?: number; pose?: Partial<Pose>; faces: [number, any][]; over?: React.ReactNode }> = ({ id, t, zoom, cy = MY, pose, faces, over }) => (
  <g transform={camT(MX, cy, zoom)}>
    <MirrorBg id={id} t={t} />
    <Mirror id={`${id}m`} x={MX} y={MY} w={MW} h={MH}>
      <rect x={MX - MW / 2} y={MY - MH / 2} width={MW} height={MH} fill="#3E4A63" opacity={0.7} />
      <Glow x={MX + 220} y={MY - 200} r={520} o={0.3} />
      <Hero look={JAKE} pose={{ ...full(t, { ...REFL, ...pose }), ...faceAt(t, faces) } as Pose} rimId="rimR" shadow={0} />
      {over}
    </Mirror>
  </g>
);
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <JakeMirror id="z14" t={t + 1650} zoom={kf(t, [[0, 1.3], [len, 1.6]])} faces={[[0, 'worried']]} pose={{ yaw: 0.1, headTilt: 4 } as Partial<Pose>} />
);
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const h = reflHead;
  return (
    <JakeMirror
      id="z15" t={t + 1680} zoom={kf(t, [[0, 3.1], [len, 3.3]])} cy={h.y + 40} faces={[[0, 'happy']]}
      pose={{ yaw: 0, headTilt: -4 } as Partial<Pose>}
      over={
        <g>
          <Sparkle x={h.x + 40} y={h.y + 90} r={22 * (0.7 + 0.3 * Math.sin(t))} o={clamp(t / 3)} />
          <Tag x={1030} y={h.y + 165} t={t - 1} text="BEARD" mark="check" markT={4} w={260} />
        </g>
      }
    />
  );
};

// ---------- S16: medium: Jake cries with relief, arms up ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: standPose({ yaw: 0, headTilt: 0 }) },
    { f: 8, p: { headTilt: -8, armL: { a: 150, b: 20 }, armR: { a: 150, b: 20 }, squash: -0.04 }, ease: easeOut },
    { f: 14, p: { squash: 0 } },
  ]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 120 * STAND.scale, kf(t, [[0, 1.9], [len, 2.05]]))}>
      <Bedroom t={t + 1700} id="z16" day clock="09:42" crossed={0} />
      <Morning />
      <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]), sway: Math.sin(t / 3) * 3 } as Pose} rimId="rimR" shadow={1} />
      <Tears h={h} s={STAND.scale} t={t} o={clamp((t - 4) / 4)} />
    </g>
  );
};

// ---------- S17: macro insert: his phone buzzes on the bedside ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const buzz = Math.floor(t / 8) % 2 === 0 ? 1 : 0;
  return (
    <g transform={camT(960, kf(t, [[0, 540], [len, 520]]), kf(t, [[0, 1.0], [len, 1.12]]))}>
      <Tabletop edge={860} />
      <TableLight id="z17v" />
      <AlarmClock x={1460} y={700} s={2.0} text="09:43" />
      <Phone x={800} y={580} w={300} rot={-8} on={1} caller="BOSS" buzz={buzz * 2} f={t} />
      {buzz ? [0, 1].map((i) => (
        <path key={i} d={`M ${560 - i * 30} ${420 + i * 10} q -20 40 0 80 M ${1040 + i * 30} ${420 + i * 10} q 20 40 0 80`} stroke="#FFE27A" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
      )) : null}
      <Foreground blur={16}><ellipse cx={1820} cy={1000} rx={300} ry={220} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S18: insert: the phone screen: YOU'RE LATE FOR WORK ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp((t - 2) / 7));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#3E4C7A" />
      <Glow x={960} y={500} r={800} o={0.35} />
      <PhoneFrame id="z18" x={960} y={560} w={460} rot={-3}>
        <Mono x={0} y={-300} size={96} anchor="middle" fill="#F6EFE3" weight={700}>09:43</Mono>
        <g transform={`translate(0 ${-110}) scale(${k})`}>
          <rect x={-196} y={-70} width={392} height={190} rx={26} fill="#F6EFE3" />
          <circle cx={-140} cy={-18} r={30} fill={RED} />
          <Mono x={-96} y={-6} size={40} fill="#2A2236" weight={700}>BOSS</Mono>
          <Mono x={0} y={50} size={30} anchor="middle" fill={RED} weight={700}>{`YOU'RE LATE`}</Mono>
          <Mono x={0} y={86} size={30} anchor="middle" fill={RED} weight={700}>FOR WORK.</Mono>
        </g>
      </PhoneFrame>
    </g>
  );
};

// ---------- S19: wide: Jake panics; the clock 09:47 ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: standPose({ yaw: -0.3, look: -0.6 }) },
    { f: 5, p: { yaw: 0.2, look: 0.3, squash: -0.06, armL: { a: 120, b: 60 }, armR: { a: 120, b: 60 } }, ease: easeOut },
    { f: 10, p: { squash: 0 } },
  ]);
  return (
    <g transform={`${shk(t, 4, 6, 6)} ${camT(kf(t, [[0, 960], [len, 950]]), 560, kf(t, [[0, 1.05], [len, 1.12]]))}`}>
      <Bedroom t={t + 1760} id="z19" day clock="09:47" crossed={0} veil={0.36} />
      <Morning o={0.8} />
      <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [4, 'shock']]), sway: settle(t - 5, 8, 1.2, 6) } as Pose} rimId="rimR" shadow={1} />
      <Tag x={1500} y={240} t={t - 6} text="LATE" w={200} />
    </g>
  );
};

// ---------- S20: close-up: Jake strokes the beard, smug: HIS, tick ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const rub = Math.sin(t / 2.5) * 8;
  const pose = poseAt(t, [
    { f: 0, p: standPose({ yaw: 0.2, look: 0.3, headTilt: 6 }) },
    { f: 8, p: { armR: { a: 125, b: 120 } }, ease: easeOut },
  ]);
  const posed = { ...pose, armR: { a: pose.armR.a + (t > 8 ? rub : 0), b: pose.armR.b } } as Pose;
  const h = headOf(pose);
  return (
    <g transform={camT(h.x + 30, h.y + 60 * STAND.scale, kf(t, [[0, 3.0], [len, 3.25]]))}>
      <Bedroom t={t + 1800} id="z20" day clock="09:47" crossed={0} />
      <Morning />
      <Hero look={JAKE} pose={{ ...posed, ...faceAt(t, [[0, 'happy'], [10, 'smug']]) } as Pose} rimId="rimR" shadow={0} />
      <Sparkle x={h.x + 36 * STAND.scale} y={h.y + 70 * STAND.scale} r={12 * (0.6 + 0.4 * Math.sin(t / 2))} o={clamp((t - 10) / 4)} />
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 3.1}) translate(${-h.x} ${-h.y})`}>
        <Tag x={h.x + 420} y={h.y + 300} t={t - 14} text="HIS" mark="check" markT={6} w={200} />
      </g>
    </g>
  );
};

// ---------- S21: close-up: Jake turns to camera: be honest ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [{ f: 0, p: standPose({ yaw: 0.3, look: 0.4 }) }, { f: 6, p: { yaw: 0, look: 0, headTilt: -3 }, ease: easeOut }]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 30 * STAND.scale, kf(t, [[0, 3.4], [len, 3.7]]))}>
      <Bedroom t={t + 1830} id="z21" day clock="09:47" crossed={0} />
      <Morning />
      <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [6, 'smug']]) } as Pose} rimId="rimR" shadow={0} />
    </g>
  );
};

// ---------- S22: schematic: two body outlines, swap arrows: 1 DAY? ----------
const Outline: React.FC<{ x: number; long?: boolean; o?: number; color?: string }> = ({ x, long, o = 1, color = SCH.line }) => (
  <g stroke={color} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <circle cx={x} cy={330} r={70} />
    {long ? <path d={`M ${x - 72} 320 Q ${x - 90} 440 ${x - 70} 480 M ${x + 72} 320 Q ${x + 90} 440 ${x + 70} 480`} /> : null}
    <path d={`M ${x - 110} 440 Q ${x} 410 ${x + 110} 440 L ${x + 90} 700 L ${x - 90} 700 Z`} />
    <path d={`M ${x - 70} 700 L ${x - 64} 900 M ${x + 70} 700 L ${x + 64} 900`} />
  </g>
);
export const S22: React.FC<ShotProps> = ({ t }) => {
  const a = clamp((t - 8) / 12);
  const q = backOut(clamp((t - 30) / 8));
  return (
    <g>
      <Schematic t={t + 320} id="z22" />
      <Outline x={600} o={clamp(t / 6)} />
      <Outline x={1320} long o={clamp((t - 3) / 6)} color={SCH.live} />
      <DrawOn d="M 760 300 Q 960 180 1160 300" t={t - 8} dur={10} width={7} />
      <DrawOn d="M 1160 820 Q 960 940 760 820" t={t - 12} dur={10} width={7} />
      <path d="M 1160 300 l -40 -6 m 40 6 l -16 -36" stroke={SCH.line} strokeWidth={7} strokeLinecap="round" opacity={a >= 1 ? 1 : 0} />
      <path d="M 760 820 l 40 6 m -40 -6 l 16 36" stroke={SCH.line} strokeWidth={7} strokeLinecap="round" opacity={clamp((t - 22) / 2)} />
      <g transform={`translate(960 600) scale(${q})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#FFE27A" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">1 DAY?</text>
      </g>
    </g>
  );
};

// ---------- S23: UI: a comment box, typing ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const text = "I'D LAST ONE HOUR.";
  const n = Math.floor(clamp((t - 4) / 18) * text.length);
  const caret = Math.floor(t / 5) % 2 ? '|' : '';
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#1B1830" />
      <Glow x={960} y={540} r={900} o={0.25} />
      <rect x={360} y={380} width={1200} height={300} rx={36} fill="#F6EFE3" />
      <circle cx={470} cy={480} r={56} fill="#7FA650" />
      <Mono x={560} y={470} size={34} fill="#8A8070">ADD A COMMENT...</Mono>
      <Mono x={560} y={560} size={52} fill="#2A2236" weight={700}>{text.slice(0, n) + caret}</Mono>
      <rect x={1320} y={600} width={200} height={56} rx={28} fill={n >= text.length ? '#4C8DFF' : '#B9B2A2'} />
      <Mono x={1420} y={640} size={30} anchor="middle" fill="#FFFFFF" weight={700}>POST</Mono>
      <Mono x={960} y={300} size={56} anchor="middle" fill="#FFE27A" weight={700} o={clamp(t / 5)}>TELL ME IN THE COMMENTS</Mono>
    </g>
  );
};

// ---------- S24: UI: the subscribe button pressed; a bell rings ----------
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const press = 6;
  const done = t >= press;
  const k = t < press ? 1 : t < press + 3 ? 0.9 : backOut(clamp((t - press - 3) / 5)) * 0.1 + 0.9 + 0.1 * clamp((t - press - 3) / 5);
  const hand = kf(t, [[0, 260], [press, 0], [press + 6, 30]]);
  const ring = Math.sin(t * 1.4) * 18 * clamp((t - press) / 3);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.05]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#1B1830" />
      <Glow x={960} y={540} r={900} o={0.25} />
      <g transform={`translate(860 540) scale(${k})`}>
        <rect x={-300} y={-80} width={600} height={160} rx={80} fill={done ? '#5A5468' : RED} />
        <text y={24} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill="#FFFFFF" letterSpacing={3}>{done ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
      </g>
      <g transform={`translate(1290 540) rotate(${ring})`}>
        <path d="M -50 40 Q -50 -60 0 -64 Q 50 -60 50 40 L 66 60 L -66 60 Z" fill="#FFE27A" stroke="#1A1230" strokeWidth={6} />
        <circle cx={0} cy={74} r={14} fill="#FFE27A" stroke="#1A1230" strokeWidth={6} />
      </g>
      <g transform={`translate(${980 + hand} ${600 + hand})`}>
        <path d="M 0 0 L 0 90 L 24 70 L 44 112 L 62 104 L 42 62 L 74 60 Z" fill="#F6EFE3" stroke="#1A1230" strokeWidth={6} strokeLinejoin="round" />
      </g>
    </g>
  );
};

// ---------- S25: schematic: case files: NEW CASE EVERY WEEK ----------
const Folder: React.FC<{ x: number; y: number; label: string; live?: boolean; k: number }> = ({ x, y, label, live, k }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`} opacity={clamp(k * 2)}>
    <path d="M -150 -110 L -60 -110 L -36 -80 L 150 -80 L 150 110 L -150 110 Z" fill="#0B1220" stroke={live ? SCH.live : SCH.line} strokeWidth={7} strokeLinejoin="round" />
    <text y={24} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fill={live ? SCH.live : SCH.line}>{label}</text>
  </g>
);
export const S25: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t + 360} id="z25" />
    <SchLabel x={960} y={240} t={t - 2} text="A NEW CASE EVERY WEEK" size={58} />
    {['CASE 1', 'CASE 2', 'CASE 3'].map((l, i) => (
      <Folder key={i} x={560 + i * 400} y={600} label={i === 2 ? 'NEXT ?' : l} live={i === 2} k={backOut(clamp((t - 6 - i * 8) / 8))} />
    ))}
  </g>
);

// ---------- S26: close-up: Jake to camera, smug; a sparkle; fade out ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [{ f: 0, p: standPose({ yaw: 0, look: 0, headTilt: 0 }) }, { f: 30, p: { headTilt: 8 }, ease: easeOut }]);
  const h = headOf(pose);
  const out = kf(t, [[0, 0], [len - 18, 0], [len, 1]]);
  return (
    <g>
      <g transform={camT(h.x, h.y + 40 * STAND.scale, kf(t, [[0, 3.0], [len, 3.5]]))}>
        <Bedroom t={t + 1900} id="z26" day clock="09:48" crossed={0} />
        <Morning />
        <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [24, 'smug']]) } as Pose} rimId="rimR" shadow={0} />
        <Sparkle x={h.x + 36 * STAND.scale} y={h.y + 70 * STAND.scale} r={12 * (0.6 + 0.4 * Math.sin(t / 2))} o={clamp((t - 26) / 4)} />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#000000" opacity={out} />
    </g>
  );
};
