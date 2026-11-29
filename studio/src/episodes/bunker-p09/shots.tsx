import React from 'react';
import {
  Hero, Pose, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN,
  Basement, BasementStage, SteelDoorFace, Tally, Glow, stand,
  Tag, SCH, SchLabel, FONT, ShotProps, Expr, rnd,
} from '../../engine';
import { shk, headOf, ChapterCard, Waves } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { STAGE, YOU, standAt, RED } from '../bunker-p01/shots';
import { YOUSPOT } from '../bunker-p04/shots';
import { Card, SchFrame } from '../bunker-p05/shots';
import { R, LIVED, GP, GaryAt, Rm, YC, Man, pulse, Dots, Table, BigCan, INK, BULB_COL } from '../bunker-p08/shots';

// "bunker" part 09: "Eight: the tap". p08 ended on "Then you hear a tap". The tap comes from the VENT PIPE (not the door).
// You freeze, only Gary has talked to you for months, then a calm smooth voice. You glance at the baby monitor by the door:
// MR. GRANT (look `suit`) is seen ON THE MONITOR (a big screen of our own: `MonFeed` + `Hall`). He only appears on the
// monitor and as a voice here; the door opens in p12. Ends on the steel door staring back (SteelDoorFace, same as p08 S31).
// Stage: LIVED (gary drawn by us) with tally 170.

const DAY170: BasementStage = { ...LIVED, tally: 170 };
const GRANT = LOOKS.suit;
const MO = LOOKS.mo;
const TEAL = '#5FD0C0';

// ---------------------------------------------------------------- the monitor (exported for later parts)
export const SCR = { x: 240, y: 110, w: 1440, h: 810 };
const wallPt = (side: 1 | -1, u: number, v: number) => {
  const xl = lerp(240, 800, u);
  const top = lerp(110, 380, u);
  const bot = lerp(920, 620, u);
  const y = lerp(top, bot, v);
  return side === 1 ? [xl, y] : [1920 - xl, y];
};
const poly = (side: 1 | -1, u0: number, u1: number, v0: number, v1: number) =>
  [wallPt(side, u0, v0), wallPt(side, u1, v0), wallPt(side, u1, v1), wallPt(side, u0, v1)].map((p) => p.join(',')).join(' ');

/** The hallway seen by the baby monitor's camera (screen coordinates). `lamp` 0..1 the ceiling light. */
export const Hall: React.FC<{ t: number; lamp?: number; ash?: boolean }> = ({ t, lamp = 1, ash = true }) => (
  <g>
    <rect x={SCR.x - 600} y={SCR.y - 600} width={SCR.w + 1200} height={SCR.h + 1200} fill="#0D1217" />
    <polygon points="240,110 1680,110 1120,380 800,380" fill="#1A232B" />
    <polygon points="240,110 800,380 800,620 240,920" fill="#222D37" />
    <polygon points="1680,110 1120,380 1120,620 1680,920" fill="#1E2933" />
    <polygon points="240,920 1680,920 1120,620 800,620" fill="#2A353F" />
    <rect x={800} y={380} width={320} height={240} fill="#151D24" />
    {/* the door at the end of the hall, with light under it */}
    <rect x={896} y={430} width={128} height={190} fill="#33414E" stroke="#0A0E12" strokeWidth={4} />
    <rect x={910} y={446} width={100} height={70} fill="none" stroke="#28343F" strokeWidth={3} />
    <circle cx={1004} cy={540} r={5} fill="#C9A44A" />
    <rect x={900} y={612} width={120} height={8} fill="#FFE3A0" opacity={0.55} />
    {/* doors on the side walls */}
    {[1, -1].map((s) => (
      <g key={s}>
        <polygon points={poly(s as 1 | -1, 0.3, 0.5, 0.16, 1)} fill="#2D3A46" stroke="#0A0E12" strokeWidth={4} />
        <polygon points={poly(s as 1 | -1, 0.62, 0.72, 0.5, 0.75)} fill="#C9B98A" opacity={0.55} />
      </g>
    ))}
    {/* floor lines */}
    {[240, 560, 880, 1200, 1520, 1840].map((x, i) => <path key={i} d={`M ${x - 80} 920 L ${lerp(800, 1120, (x - 240) / 1600)} 620`} stroke="#1A232B" strokeWidth={4} />)}
    {[0.25, 0.5, 0.7, 0.85].map((k, i) => <path key={i} d={`M ${lerp(240, 800, k)} ${lerp(920, 620, k)} L ${lerp(1680, 1120, k)} ${lerp(920, 620, k)}`} stroke="#1A232B" strokeWidth={3} />)}
    <path d="M 240 920 L 800 620 M 1680 920 L 1120 620" stroke="#0A0E12" strokeWidth={8} />
    {/* the ceiling lamp and its pool of light */}
    <polygon points="900,200 1020,200 1420,920 500,920" fill="#FFE3A0" opacity={0.07 * lamp} />
    <ellipse cx={960} cy={205} rx={110} ry={20} fill="#FFE3A0" opacity={0.25 + 0.7 * lamp} />
    <ellipse cx={960} cy={205} rx={230} ry={50} fill="#FFE3A0" opacity={0.16 * lamp} />
    {ash ? Array.from({ length: 22 }).map((_, i) => (
      <circle key={i} cx={420 + rnd(4, i) * 1080} cy={150 + ((rnd(8, i) * 700 + t * (0.8 + rnd(2, i))) % 760)} r={2 + rnd(6, i) * 3} fill="#CFC8B8" opacity={0.35} />
    )) : null}
  </g>
);

/** The baby monitor: a big screen on a cream body, a feed (hallway) inside, scanlines, REC and a clock. */
export const MonFeed: React.FC<{ t: number; len: number; id: string; fz?: [number, number]; fc?: [number, number]; fc2?: [number, number]; lamp?: number; hall?: boolean; glitch?: number; children?: React.ReactNode; over?: React.ReactNode }> = ({
  t, len, id, fz = [1, 1.04], fc = [960, 515], fc2, lamp = 1, hall = true, glitch = 0, children, over,
}) => {
  const z = kf(t, [[0, fz[0]], [len, fz[1]]]);
  const cx = kf(t, [[0, fc[0]], [len, (fc2 ?? fc)[0]]]);
  const cy = kf(t, [[0, fc[1]], [len, (fc2 ?? fc)[1]]]);
  const sec = 12 + Math.floor(t / 30);
  const flick = 1 - (Math.floor(t / 2) % 9 === 4 ? 0.08 : 0) - glitch * 0.3;
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#14121A" />
      <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.04]]))}>
        {/* body */}
        <rect x={170} y={50} width={1580} height={940} rx={70} fill="#E4DCCB" stroke={INK} strokeWidth={10} />
        <rect x={190} y={60} width={1540} height={30} rx={14} fill="#FFFFFF" opacity={0.22} />
        <rect x={210} y={84} width={1500} height={862} rx={46} fill="#0A0C10" stroke="#B8AE98" strokeWidth={8} />
        <circle cx={282} cy={954} r={9} fill="#4CC774" opacity={0.7 + 0.3 * Math.sin(t / 8)} />
        {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={1480 + i * 40} y={936} width={14} height={36} rx={7} fill="#B8AE98" />)}
        <clipPath id={`mf${id}`}><rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} rx={30} /></clipPath>
        <g clipPath={`url(#mf${id})`}>
          <g transform={`translate(960 515) scale(${z}) translate(${-cx} ${-cy})`} opacity={flick}>
            {hall ? <Hall t={t + 200} lamp={lamp} /> : null}
            {children}
          </g>
          {/* screen tint, scanlines, noise band */}
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="#2C7A6C" opacity={0.28} style={{ mixBlendMode: 'screen' }} />
          {Array.from({ length: 41 }).map((_, i) => <rect key={i} x={SCR.x} y={SCR.y + i * 20 + (t % 4)} width={SCR.w} height={5} fill="#000" opacity={0.2} />)}
          <rect x={SCR.x} y={SCR.y + ((t * 9) % (SCR.h + 200)) - 100} width={SCR.w} height={60} fill="#CFFFF0" opacity={0.05 + glitch * 0.25} />
          {glitch > 0 ? Array.from({ length: 6 }).map((_, i) => <rect key={i} x={SCR.x + rnd(i, 3) * 900} y={SCR.y + rnd(i, 5) * 760} width={200 + rnd(i, 7) * 500} height={10 + rnd(i, 9) * 20} fill="#CFFFF0" opacity={glitch * 0.5} />) : null}
          <rect x={SCR.x} y={SCR.y} width={SCR.w} height={SCR.h} fill="none" stroke="#000" strokeWidth={80} opacity={0.35} />
          {/* readouts */}
          <circle cx={SCR.x + 56} cy={SCR.y + 56} r={14} fill={RED} opacity={Math.floor(t / 15) % 2 ? 0.25 : 1} />
          <text x={SCR.x + 88} y={SCR.y + 70} fontFamily={FONT.ui} fontSize={38} fill="#CFFFF0" opacity={0.85}>HALL</text>
          <text x={SCR.x + SCR.w - 40} y={SCR.y + SCR.h - 36} textAnchor="end" fontFamily={FONT.ui} fontSize={34} fill="#CFFFF0" opacity={0.75}>{`03:12:${String(sec % 60).padStart(2, '0')}`}</text>
        </g>
        {over}
      </g>
    </g>
  );
};

const GFEET = 830;
const GS = 1.25;
/** Mr. Grant on the monitor: gray suit, clean shoes. `grin` 0..1 draws the teeth-only smile over a flat face. */
export const GrantFig: React.FC<{ t: number; x?: number; s?: number; feet?: number; yaw?: number; tilt?: number; face?: [number, Expr][]; grin?: number; arm?: Partial<Pose> }> = ({
  t, x = 960, s = GS, feet = GFEET, yaw = 0, tilt = 0, face = [[0, 'neutral']], grin = 0, arm = {},
}) => {
  const y = feet - LEG_LEN * s;
  const pose = full(t, { x, y, scale: s, yaw, look: 0, tilt, armL: { a: 5, b: -3 }, armR: { a: 5, b: -3 }, ...arm });
  const h = headOf({ x, y, scale: s, yaw });
  return (
    <g>
      <Hero look={GRANT} pose={{ ...pose, ...faceAt(t, face) } as Pose} rimId="rimR" shadow={1} />
      {grin > 0 ? (
        <g transform={`translate(${h.x + tilt * 0.5} ${h.y + 27 * s}) scale(${s * grin})`}>
          <path d="M -30 -4 Q 0 -10 30 -4 Q 26 22 0 24 Q -26 22 -30 -4 Z" fill="#F6F2E8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <path d="M -29 7 Q 0 3 29 7" stroke={INK} strokeWidth={2.5} fill="none" />
          {[-20, -10, 0, 10, 20].map((tx) => <path key={tx} d={`M ${tx} -6 L ${tx} 18`} stroke={INK} strokeWidth={2} opacity={0.7} />)}
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- small shared bits
const rings = (t: number, ats: number[], x: number, y: number, r0 = 30, r1 = 330, col = '#FFE3C0', dur = 14) => (
  <g fill="none" stroke={col}>
    {ats.map((b, i) => {
      const d = t - b;
      if (d < 0 || d > dur) return null;
      const k = d / dur;
      return <circle key={i} cx={x} cy={y} r={lerp(r0, r1, easeOut(k))} strokeWidth={14 - k * 10} opacity={1 - k} />;
    })}
  </g>
);
const VENT_TOP = R.P(0.965, 0, 0.03);
const VENT_BOT = R.P(0.965, 0.42, 0.03);

const Wave: React.FC<{ t: number; amp: number; col: string; w?: number; y?: number; speed?: number; k?: number; o?: number }> = ({ t, amp, col, w = 18, y = 540, speed = 0.12, k = 0.012, o = 1 }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const x = -200 + i * 28;
    pts.push(`${i ? 'L' : 'M'} ${x} ${y + Math.sin(x * k + t * speed) * amp}`);
  }
  return <path d={pts.join(' ')} fill="none" stroke={col} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
};

const House: React.FC<{ x: number; y: number; s?: number; color?: string; o?: number; fill?: string }> = ({ x, y, s = 1, color = SCH.line, o = 1, fill = 'none' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={color} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" fill="none">
    <path d="M -70 0 L -70 -90 L 0 -150 L 70 -90 L 70 0 Z" fill={fill} />
    <path d="M -16 0 L -16 -50 L 16 -50 L 16 0" />
  </g>
);

// ---------------------------------------------------------------- S1: chapter card
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="8" name="THE TAP" bg={<g transform={camT(VENT_BOT.x - 120, VENT_BOT.y - 40, 2.0)}><Basement t={t + 1500} id="p1" stage={DAY170} /></g>} />
);

// ---------------------------------------------------------------- S2: Tap. Tap. Tap. (you flinch at each one)
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const hit = Math.max(pulse(t, 15, 8), pulse(t, 31, 8), pulse(t, 47, 8));
  return (
    <YC t={t} len={len} id="p2" stage={DAY170} z={[3.3, 3.6]} dx={-60} face={[[0, 'neutral'], [15, 'worried']]}
      pose={{ yaw: 0.3, look: 0.8, headTilt: hit * 5 }}
      over={rings(t, [15, 31, 47], 1960, 640, 40, 700, '#FFE3C0', 12)}
      shakeT={15}>
      {null}
    </YC>
  );
};

// ---------------------------------------------------------------- S3: it's coming from... (wide, rings from the vent corner)
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.42, 0.62);
  return (
    <Rm t={t} len={len} id="p3" stage={DAY170} cx={1060} cy={560} z={[1.0, 1.15]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: kf(t, [[0, 0.1], [8, 0.6]], easeOut), look: 0.8, tilt: 2, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried']] }]}>
      {rings(t, [4, 16], VENT_BOT.x, VENT_BOT.y + 20, 20, 150, '#FFE3C0', 12)}
      <GaryAt plain />
    </Rm>
  );
};

// ---------------------------------------------------------------- S4: the vent pipe (insert)
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="p4" stage={DAY170} cx={VENT_BOT.x - 50} cy={(VENT_TOP.y + VENT_BOT.y) / 2 + 40} z={[2.6, 3.0]}>
    {rings(t, [3, 14], VENT_BOT.x, VENT_BOT.y + 20, 20, 120, '#FFE3C0', 10)}
    <Glow x={VENT_BOT.x} y={VENT_BOT.y + 22} r={160} o={0.18 + pulse(t, 3) * 0.3} />
  </Rm>
);

// ---------------------------------------------------------------- S5: you freeze (medium)
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  const h = headOf({ x: sp.x, y: sp.y, scale: sp.scale, yaw: 0.2 });
  const pose = standAt(sp, { yaw: 0.2, look: 0.7, tilt: -1, armL: { a: 8, b: 2 }, armR: { a: 8, b: 2 }, headTilt: Math.sin(t * 1.4) * 0.8 });
  return (
    <Rm t={t} len={len} id="p5" stage={DAY170} cx={h.x + 20} cy={h.y + 90} z={[1.9, 2.0]} who={[{ look: YOU, pose, face: [[0, 'shock']] }]}
      over={<rect x={0} y={0} width={1920} height={1080} fill="#BFE4FF" opacity={0.07 * clamp(t / 6)} style={{ mixBlendMode: 'screen' }} />} />
  );
};

// ---------------------------------------------------------------- S6: for months nobody has talked to you (the tally wall)
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(kf(t, [[0, 1180], [len, 900]]), kf(t, [[0, 560], [len, 540]]), kf(t, [[0, 1.1], [len, 1.5]], easeOut))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#3E424C" />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M -400 ${i * 90} L 2320 ${i * 90}`} stroke="#34373F" strokeWidth={4} />)}
    <Tally x={240} y={330} n={170} s={3.6} />
    <Glow x={640} y={60} r={1000} o={0.4} />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={200 + rnd(4, i) * 1500} cy={200 + ((rnd(2, i) * 700 + t * 0.4) % 700)} r={2.5} fill="#E6E0D0" opacity={0.35} />)}
    <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.25} />
  </g>
);

// ---------------------------------------------------------------- S7: ...but Gary (he says nothing)
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3A2A3A" glow="#FFB15A">
    <Table />
    <BigCan x={800} y={820} s={7.2} face="calm" />
    <Dots x={1130} y={380} t={t - 10} s={1.6} />
  </Card>
);

// ---------------------------------------------------------------- S8: then a voice (you jerk toward the vent)
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="p8" stage={DAY170} z={[3.0, 3.5]} dx={-30} bulb={t > 3 ? 0.75 : 1} shakeT={2}
    face={[[0, 'worried'], [3, 'shock']]} dark={0.08}
    pose={{ yaw: kf(t, [[0, -0.2], [5, 0.7]], easeOut), look: kf(t, [[0, 0], [5, 1]], easeOut), headTilt: kf(t, [[0, 0], [5, -5]]) }} />
);

// ---------------------------------------------------------------- S9 / S10: calm / smooth (the voice as a waveform)
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1C2A34" glow={TEAL}>
    <Wave t={t} amp={42} col={TEAL} w={22} />
    <Wave t={t} amp={26} col="#9FE8DC" w={8} y={540} speed={0.09} k={0.009} o={0.5} />
  </Card>
);
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E2430" glow="#FFC46A">
    {[-16, 0, 16].map((d, i) => <Wave key={i} t={t} amp={78 - Math.abs(d)} col={i === 1 ? '#FFD98A' : '#C8873A'} w={i === 1 ? 26 : 10} y={540 + d} speed={0.07} k={0.006} o={i === 1 ? 1 : 0.55} />)}
    <rect x={-100 + ((t * 24) % 2400)} y={380} width={120} height={320} fill="#FFFFFF" opacity={0.08} transform="skewX(-20)" />
  </Card>
);

// ---------------------------------------------------------------- S11: "Hello? Anyone home?" (the pipe speaks)
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#22262E" glow="#FFE3C0">
    <rect x={-400} y={470} width={1130} height={150} fill="#7A808A" stroke={INK} strokeWidth={10} />
    <rect x={-400} y={478} width={1130} height={34} fill="#FFFFFF" opacity={0.15} />
    <rect x={700} y={430} width={70} height={230} rx={10} fill="#5A606A" stroke={INK} strokeWidth={10} />
    <ellipse cx={770} cy={545} rx={24} ry={95} fill="#14151A" />
    {[0, 1, 2, 3].map((i) => {
      const ph = (t * 0.05 + i / 4) % 1;
      const r = 80 + ph * 560;
      return <path key={i} d={`M ${770 + r * 0.25} ${545 - r * 0.75} Q ${770 + r * 1.1} 545 ${770 + r * 0.25} ${545 + r * 0.75}`} fill="none" stroke="#FFE3C0" strokeWidth={14 - ph * 10} strokeLinecap="round" opacity={(1 - ph) * 0.9} />;
    })}
    <Dots x={1330} y={330} t={t - 4} s={2.0} />
  </Card>
);

// ---------------------------------------------------------------- S12: you glance toward the door (medium)
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.45, 0.5);
  const dm = R.P(0.28, 0.5, 0);
  return (
    <Rm t={t} len={len} id="p12" stage={DAY170} cx={(sp.x + dm.x) / 2 - 10} cy={sp.y - 120} z={[1.7, 1.9]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: kf(t, [[0, 0.5], [7, -0.75]], easeOut), look: kf(t, [[0, 0.4], [7, -1]], easeOut), tilt: 2, armL: { a: 8, b: 4 }, armR: { a: 10, b: 4 } }), face: [[0, 'worried']] }]} />
  );
};

// ---------------------------------------------------------------- S13: the baby monitor on the wall (insert)
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const m = R.P(0.28, 0.5, 0);
  return (
    <Rm t={t} len={len} id="p13" stage={DAY170} cx={m.x + 17} cy={m.y} z={[5.2, 6.0]}>
      <Glow x={m.x + 17} y={m.y - 6} r={110} o={0.18 + 0.1 * Math.sin(t / 3)} />
      <circle cx={m.x + 17} cy={m.y + 11} r={4 + 2 * Math.sin(t / 5)} fill="#4CC774" opacity={0.5} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S14: its camera sees the hallway (empty)
export const S14: React.FC<ShotProps> = ({ t, len }) => <MonFeed t={t} len={len} id="s14" fz={[1.0, 1.1]} lamp={Math.floor(t / 7) % 5 === 3 ? 0.55 : 1} />;

// ---------------------------------------------------------------- S15: a man in a gray suit (the light flickers, he is there)
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const dark = t >= 4 && t < 9;
  return (
    <MonFeed t={t} len={len} id="s15" fz={[1.0, 1.25]} fc={[960, 515]} fc2={[960, 540]} lamp={dark ? 0.1 : 1} glitch={t >= 4 && t < 10 ? 0.8 : 0}>
      {t >= 9 ? <GrantFig t={t - 9} /> : null}
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S16: clean shoes (insert on the monitor)
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const shoe = (x: number, y: number) => (
    <g transform={`translate(${x} ${y}) scale(1.35)`} stroke={INK} strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
      <ellipse cx={20} cy={96} rx={190} ry={16} fill="#000" opacity={0.35} />
      <path d="M -142 -330 L -142 -66 L -16 -66 L -12 -330 Z" fill="#4A5260" />
      <path d="M -142 -150 L -14 -150" stroke="#363D48" strokeWidth={10} />
      <path d="M -150 -78 L -150 52 L 162 52 Q 200 52 192 24 Q 178 -6 130 -16 Q 60 -28 12 -66 L -16 -78 Z" fill="#14151B" />
      <rect x={-156} y={52} width={354} height={20} rx={8} fill="#2A1F1A" />
      <rect x={-156} y={72} width={86} height={22} rx={6} fill="#2A1F1A" />
      <path d="M 60 -22 Q 104 -16 128 6" fill="none" stroke="#3A3C46" strokeWidth={5} />
      {[-4, 18, 40].map((dx, i) => <path key={i} d={`M ${dx - 4} ${-56 + i * 10} L ${dx + 24} ${-46 + i * 10}`} stroke="#E8E2D2" strokeWidth={6} />)}
      <path d="M -112 -24 Q -30 -44 70 -8" fill="none" stroke="#FFFFFF" strokeWidth={14} opacity={0.8} />
      <path d="M 100 14 Q 150 20 166 34" fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={0.55} />
    </g>
  );
  const k = backOut(clamp(t / 6));
  return (
    <MonFeed t={t} len={len} id="s16" fz={[1.0, 1.08]} hall={false}>
      <rect x={-600} y={-600} width={3120} height={2280} fill="#2C3A44" />
      <rect x={-600} y={760} width={3120} height={800} fill="#4A5A66" />
      {Array.from({ length: 28 }).map((_, i) => <ellipse key={i} cx={250 + rnd(3, i) * 1420} cy={800 + rnd(5, i) * 110} rx={14 + rnd(7, i) * 40} ry={4 + rnd(9, i) * 8} fill="#8A8678" opacity={0.28} />)}
      <ellipse cx={960} cy={805} rx={400} ry={30} fill="#000" opacity={0.35} />
      <g transform={`translate(960 760) scale(${k}) translate(-960 -760)`}>
        {shoe(700, 700)}{shoe(1040, 760)}
      </g>
      {Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={300 + rnd(2, i) * 1300} cy={200 + ((rnd(6, i) * 600 + t * 1.2) % 640)} r={3} fill="#CFC8B8" opacity={0.4} />)}
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S17: who has clean shoes now? (you, doubtful)
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="p17" stage={DAY170} z={[3.3, 3.5]} dx={-110} face={[[0, 'worried'], [16, 'smug']]}
    pose={{ yaw: -0.6, look: -0.9, headTilt: kf(t, [[0, 0], [16, 6]]) }}
    over={<Glow x={380} y={600} r={420} o={0.12} />} />
);

// ---------------------------------------------------------------- S18 / S19: "My name is Mr. Grant" (medium, then close)
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <MonFeed t={t} len={len} id="s18" fz={[1.7, 1.85]} fc={[960, 560]} over={<Tag x={1400} y={330} t={t - 22} text="MR. GRANT" />}>
    <GrantFig t={t} face={[[0, 'neutral']]} tilt={kf(t, [[0, 0], [len, -2]])} />
    <Waves x={1040} y={GFEET - LEG_LEN * GS - 150} t={t} s={0.9} dir={1} o={0.7} />
  </MonFeed>
);
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf({ x: 960, y: GFEET - LEG_LEN * GS, scale: GS });
  return (
    <MonFeed t={t} len={len} id="s19" fz={[3.2, 3.6]} fc={[h.x, h.y + 20]}>
      <GrantFig t={t} face={[[0, 'neutral']]} />
      <Waves x={h.x + 90} y={h.y + 24} t={t} s={0.9} dir={1} o={0.7} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S20: the city's emergency office (an ID badge)
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp(t / 8));
  const sw = Math.sin(t / 12) * 2.5;
  return (
    <Card t={t} len={len} bg="#2A3240" glow="#8FB8FF">
      <g transform={`translate(960 130) rotate(${sw})`}>
        <path d="M -150 -300 L -34 20 M 150 -300 L 34 20" stroke="#C0392B" strokeWidth={26} strokeLinecap="round" />
        <g transform={`translate(0 20) scale(${k})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
          <rect x={-250} y={0} width={500} height={700} rx={36} fill="#F2EDE0" />
          <rect x={-250} y={0} width={500} height={150} rx={36} fill="#2E5FA8" />
          <rect x={-250} y={100} width={500} height={50} fill="#2E5FA8" />
          <circle cx={-170} cy={75} r={40} fill="#F2EDE0" />
          <path d="M -170 50 L -170 100 M -195 75 L -145 75" stroke="#C0392B" strokeWidth={14} strokeLinecap="round" />
          <text x={40} y={86} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={700} fill="#F2EDE0" stroke="none">EMERGENCY OFFICE</text>
          <rect x={-120} y={200} width={240} height={250} rx={20} fill="#C9C4B8" />
          <circle cx={0} cy={300} r={52} fill="#D9C6AE" /><path d="M -86 450 Q -86 370 0 370 Q 86 370 86 450 Z" fill="#2B2F3A" />
          <path d="M -70 520 L 70 520 M -50 570 L 50 570 M -90 620 L 90 620" stroke="#9A907E" strokeWidth={14} strokeLinecap="round" />
        </g>
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S21: he smiles (medium on the monitor)
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const g = backOut(clamp((t - 10) / 6));
  const h = headOf({ x: 960, y: GFEET - LEG_LEN * GS, scale: GS });
  return (
    <MonFeed t={t} len={len} id="s21" fz={[2.2, 2.5]} fc={[h.x, h.y + 70]}>
      <GrantFig t={t} grin={g} face={[[0, 'neutral']]} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S22: ...with only his teeth (extreme close-up)
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf({ x: 960, y: GFEET - LEG_LEN * GS, scale: GS });
  return (
    <MonFeed t={t} len={len} id="s22" fz={[5.0, 5.6]} fc={[h.x, h.y + 10]} lamp={0.9}>
      <GrantFig t={t} grin={1} face={[[0, 'neutral']]} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S23: we know about your bunker (a crosshair locks onto one house)
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const lock = easeOut(clamp((t - 4) / 34));
  const r = lerp(330, 110, lock);
  return (
    <SchFrame t={t} len={len} id="p23">
      <path d="M 100 760 L 1820 760" stroke={SCH.dim} strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => <House key={i} x={220 + i * 185} y={740} s={0.82} color={i === 4 ? '#FF9A5A' : SCH.line} fill={i === 4 ? '#3A2418' : 'none'} />)}
      <g transform={`translate(${220 + 4 * 185} 640)`} stroke={RED} strokeWidth={10} strokeLinecap="round" fill="none" opacity={clamp(t / 6)}>
        <circle r={r} />
        <path d={`M ${-r - 40} 0 L ${-r + 50} 0 M ${r + 40} 0 L ${r - 50} 0 M 0 ${-r - 40} L 0 ${-r + 50} M 0 ${r + 40} L 0 ${r - 50}`} />
        <circle r={10} fill={RED} stroke="none" opacity={lock} />
      </g>
      <SchLabel x={960} y={230} t={t - 8} text="YOUR BUNKER" size={72} color="#FF9A5A" />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S24: Max told half the street (the news spreads)
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="p24">
    <path d="M 100 760 L 1820 760" stroke={SCH.dim} strokeWidth={8} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
      const lit = clamp((t - 8 - Math.abs(i - 1) * 5) / 6) * (i <= 5 ? 1 : 0);
      return <House key={i} x={420 + i * 160} y={740} s={0.72} color={lit > 0.5 ? '#FF9A5A' : SCH.dim} fill={lit > 0.5 ? '#3A2418' : 'none'} />;
    })}
    <Man x={200} y={740} s={1.0} color={SCH.live} />
    <SchLabel x={200} y={420} t={t - 2} text="MAX" size={56} color={SCH.live} />
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.03 + i / 3) % 1;
      return <path key={i} d={`M ${260 + ph * 380} ${520 - ph * 190} Q ${300 + ph * 380} 560 ${260 + ph * 380} ${600 + ph * 190}`} fill="none" stroke={SCH.live} strokeWidth={10} strokeLinecap="round" opacity={(1 - ph) * clamp(t / 6)} />;
    })}
    <SchLabel x={1100} y={280} t={t - 30} text="HALF THE STREET" size={64} color="#FF9A5A" />
  </SchFrame>
);

// ---------------------------------------------------------------- S25: Max can't keep a secret (the padlock pops open)
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.0;
  const hy = 560;
  const pose = full(t, { x: 640, y: hy + 176 * sc, scale: sc, yaw: 0.15, look: 0.3, armL: { a: 8, b: -4 }, armR: { a: 8, b: -4 } });
  const open = easeOut(clamp((t - 40) / 8));
  const k = backOut(clamp((t - 6) / 8));
  return (
    <Card t={t} len={len} bg="#2B3A34" glow="#9AE0A0">
      <g><Hero look={MO} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [30, 'oops']]) } as Pose} rimId="rimR" shadow={0} /></g>
      <g transform={`translate(1290 400) scale(${k})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
        <rect x={-200} y={-170} width={400} height={340} rx={170} fill="#F6EFE3" />
        <path d="M -190 40 L -290 130 L -170 110 Z" fill="#F6EFE3" />
        <g transform={`translate(0 20)`}>
          <path d={`M -56 -30 L -56 ${-82 - open * 36} Q -56 ${-136 - open * 36} 0 ${-136 - open * 36} Q 56 ${-136 - open * 36} 56 ${-82 - open * 36} L 56 ${-30 - open * 12}`} fill="none" stroke="#9AA0AA" strokeWidth={20} transform={`rotate(${open * -22} 56 -30)`} />
          <rect x={-86} y={-30} width={172} height={120} rx={20} fill="#E9A33A" />
          <circle cx={0} cy={22} r={14} fill={INK} /><path d="M 0 22 L 0 62" stroke={INK} strokeWidth={10} />
        </g>
      </g>
      {open > 0.3 ? Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${1290 + Math.cos(i * 1.05) * 150} ${360 + Math.sin(i * 1.05) * 120} l ${Math.cos(i * 1.05) * 40} ${Math.sin(i * 1.05) * 40}`} stroke="#FFE3A0" strokeWidth={9} strokeLinecap="round" opacity={open} />) : null}
    </Card>
  );
};

// ---------------------------------------------------------------- S26: our people are hungry (a crowd behind him in the hall)
const Sil: React.FC<{ x: number; y: number; s: number; o: number; t: number; i: number }> = ({ x, y, s, o, t, i }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) translate(0 ${Math.sin(t / 7 + i) * 3})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={50} ry={10} fill="#000" opacity={0.4} />
    <path d="M -44 0 Q -50 -150 0 -160 Q 50 -150 44 0 Z" fill="#080A0E" />
    <circle cx={0} cy={-198} r={40} fill="#080A0E" />
    <circle cx={-14} cy={-202} r={5} fill="#FFE3A0" /><circle cx={14} cy={-202} r={5} fill="#FFE3A0" />
  </g>
);
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const rows: [number, number, number][] = [[560, 700, 0.85], [700, 690, 0.85], [1230, 690, 0.85], [1370, 700, 0.85], [820, 650, 0.62], [1100, 650, 0.62], [640, 640, 0.6], [1280, 640, 0.6]];
  return (
    <MonFeed t={t} len={len} id="s26" fz={[1.15, 1.35]} fc={[960, 540]}>
      {rows.map(([x, y, s], i) => <Sil key={i} x={x} y={y} s={s} o={clamp((t - 3 - i * 2) / 5)} t={t} i={i} />)}
      <GrantFig t={t} face={[[0, 'neutral']]} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S27: "says Mr. Grant" (he leans toward the camera)
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const s = kf(t, [[0, GS], [len, 1.6]], easeOut);
  const h = headOf({ x: 960, y: 830 - LEG_LEN * s, scale: s });
  return (
    <MonFeed t={t} len={len} id="s27" fz={[1.9, 2.0]} fc={[960, 420]} fc2={[960, 380]} lamp={0.2}>
      <GrantFig t={t} s={s} tilt={kf(t, [[0, 0], [len, 4]])} face={[[0, 'neutral']]} />
      <rect x={h.x - 2000} y={0} width={4000} height={1100} fill="#000" opacity={0} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S28: your pantry (the snack wall, a slow pan)
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const a = R.P(1, 0.6, 0.3);
  const b = R.P(1, 0.6, 0.12);
  return (
    <Rm t={t} len={len} id="p28" stage={{ ...DAY170, snacks: 1 }} cx={kf(t, [[0, a.x - 80], [len, b.x - 40]])} cy={a.y - 20} z={[1.9, 2.0]} />
  );
};

// ---------------------------------------------------------------- S29: ...the biggest on the block (pantry bars)
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const vals = [1, 2, 1, 1, 22, 1, 2, 1];
  return (
    <SchFrame t={t} len={len} id="p29">
      <SchLabel x={960} y={190} t={t - 2} text="PANTRY" size={64} />
      <path d="M 200 860 L 1720 860" stroke={SCH.line} strokeWidth={8} strokeLinecap="round" />
      {vals.map((v, i) => {
        const g = easeOut(clamp((t - 4 - i * 2) / 10));
        const big = v > 10;
        const hh = (big ? 560 : 28 + v * 26) * g;
        return (
          <g key={i}>
            <rect x={240 + i * 190} y={860 - hh} width={130} height={hh} rx={14} fill={big ? '#FF9A5A' : SCH.dim} stroke={INK} strokeWidth={6} />
            <House x={305 + i * 190} y={950} s={0.34} color={big ? '#FF9A5A' : SCH.dim} />
          </g>
        );
      })}
      <Tag x={1400} y={420} t={t - 22} text="BIGGEST" mark="check" markT={8} />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S30: you say nothing
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="p30" stage={DAY170} z={[3.5, 3.8]} dx={10} dark={0.16} face={[[0, 'neutral'], [10, 'tired']]}
    pose={{ yaw: 0.1, look: -0.2, headTilt: kf(t, [[0, 0], [len, -3]]) }} />
);

// ---------------------------------------------------------------- S31: open the door, he says (close on the monitor)
export const S31: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf({ x: 960, y: GFEET - LEG_LEN * GS, scale: GS });
  return (
    <MonFeed t={t} len={len} id="s31" fz={[2.6, 3.4]} fc={[h.x, h.y + 40]} lamp={0.8}>
      <GrantFig t={t} face={[[0, 'neutral']]} grin={kf(t, [[0, 0], [20, 0], [26, 1]])} />
      <Waves x={h.x + 90} y={h.y + 26} t={t} s={0.9} dir={1} o={0.7} />
    </MonFeed>
  );
};

// ---------------------------------------------------------------- S32: "Share." (you, a heartbeat of dread)
export const S32: React.FC<ShotProps> = ({ t, len }) => {
  const pp = Math.max(pulse(t, 2, 10), pulse(t, 22, 10));
  return (
    <YC t={t} len={len} id="p32" stage={DAY170} z={[3.8, 4.3]} dx={20} dark={0.2} face={[[0, 'worried'], [14, 'shock']]}
      pose={{ yaw: 0.2, look: 0.1, headTilt: 0 }}
      over={<rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={pp * 0.16} style={{ mixBlendMode: 'screen' }} />} />
  );
};

// ---------------------------------------------------------------- S33: you stare at the steel door (medium)
export const S33: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  const dm = R.P(0.16, 0.65, 0);
  return (
    <Rm t={t} len={len} id="p33" stage={DAY170} cx={kf(t, [[0, (sp.x + dm.x) / 2], [len, dm.x + 120]])} cy={sp.y - 110} z={[1.6, 2.1]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.85, look: -1, tilt: 1, armL: { a: 8, b: 4 }, armR: { a: 10, b: 4 } }), face: [[0, 'worried']] }]} dark={0.1} />
  );
};

// ---------------------------------------------------------------- S34: it stares back (the steel door, same as p08 S31)
export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 520, kf(t, [[0, 1.02], [len, 1.18]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2C34" />
    <SteelDoorFace x={560} y={-80} w={800} h={1300} wheel={0} cut={0} t={t} />
    <Glow x={960} y={-60} r={700} o={0.3} />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.3 + clamp(t / len) * 0.25} />
  </g>
);
