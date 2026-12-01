import React from 'react';
import { AbsoluteFill, useCurrentFrame } from 'remotion';
import {
  Hero, Pose, faceAt, Expr, Look, KitDefs, ShotFrame, Grade, Glow, FONT, camT,
  Basement, BASEMENT, SteelDoorFace, Tally,
} from './engine';
import { full, Stamp } from './episodes/wake-p02/shots';
import { YOU, STAGE } from './episodes/bunker-p01/shots';
import { S23 as GrantGrin } from './episodes/bunker-p11/shots';

// Thumbnail concepts for "bunker" (one frame each, 1920x1080; YouTube shows them at 1280x720).
//   npx remotion still src/index.ts BunkerThumbs out/thumbs/t1.png --frame=0

/** A big face: head centre at (x, y), head about `r` px. */
const BigFace: React.FC<{ x: number; y: number; r: number; look?: Look; expr: Expr; pose?: Partial<Pose> }> = ({ x, y, r, look = YOU, expr, pose = {} }) => {
  const scale = r / 55;
  const p = { x, y: y + 176 * scale, scale, yaw: 0, look: 0, armL: { a: 10, b: 0 }, armR: { a: 10, b: 0 }, ...pose };
  return <Hero look={look} pose={{ ...full(0, p), ...faceAt(0, [[0, expr]]) } as Pose} rimId="rimR" shadow={0} />;
};

/** Thumbnail text: heavy, white (or yellow) with a thick dark outline. */
const Big: React.FC<{ x: number; y: number; size: number; text: string; fill?: string; anchor?: 'start' | 'middle' | 'end'; rot?: number }> = ({ x, y, size, text, fill = '#FFFFFF', anchor = 'middle', rot = 0 }) => (
  <text x={x} y={y} textAnchor={anchor} transform={`rotate(${rot} ${x} ${y})`} fontFamily={FONT.title} fontWeight={800} fontSize={size}
    fill={fill} stroke="#0A0812" strokeWidth={size * 0.16} strokeLinejoin="round" paintOrder="stroke">{text}</text>
);

const Red: React.FC<{ o?: number }> = ({ o = 0.35 }) => <rect x={0} y={0} width={1920} height={1080} fill="#E0463A" opacity={o} style={{ mixBlendMode: 'multiply' }} />;

// 1: THE KNOCK: the steel door, a knock on it, your terrified face: "OPEN IT?"
const T1 = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#1E2028" />
    <g transform="translate(-260 0) scale(1.0)">
      <SteelDoorFace x={360} y={40} w={720} h={1180} wheel={20} cut={0} t={0} />
    </g>
    <Glow x={460} y={80} r={600} o={0.3} />
    <Red o={0.3} />
    <Big x={470} y={330} size={130} text="KNOCK" rot={-10} />
    <Big x={520} y={500} size={130} text="KNOCK" rot={-6} />
    <BigFace x={1380} y={470} r={300} expr="shock" pose={{ look: -1, yaw: -0.3 }} />
    <Big x={1380} y={1020} size={170} text="OPEN IT?" fill="#FFE27A" />
  </g>
);

// 2: DAY 365: the tally wall, you worn out, SEALED
const T2 = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#4A4E58" />
    {Array.from({ length: 13 }).map((_, i) => <path key={i} d={`M 0 ${i * 90} L 1920 ${i * 90}`} stroke="#3E424C" strokeWidth={4} />)}
    <Tally x={60} y={60} n={160} s={1.7} />
    <rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.35} />
    <BigFace x={1420} y={520} r={290} expr="tired" pose={{ look: -0.3, headTilt: 8 }} />
    <Big x={560} y={560} size={230} text="DAY 365" fill="#FFE27A" rot={-4} />
    <Stamp x={560} y={820} t={20} text="SEALED" size={120} />
  </g>
);

// 3: 7 DAYS TO BUILD: messy basement vs. finished bunker, you proud in the middle
const T3 = () => (
  <g>
    <defs>
      <clipPath id="thL"><rect x={0} y={0} width={960} height={1080} /></clipPath>
      <clipPath id="thR"><rect x={960} y={0} width={960} height={1080} /></clipPath>
    </defs>
    <g clipPath="url(#thL)"><g transform="translate(-480 0)"><g transform={camT(960, 560, 1.15)}><Basement t={1200} id="th3a" stage={STAGE.day1} /></g></g></g>
    <g clipPath="url(#thR)"><g transform="translate(480 0)"><g transform={camT(960, 560, 1.15)}><Basement t={1200} id="th3b" stage={STAGE.stocked} /></g></g></g>
    <rect x={0} y={0} width={960} height={1080} fill="#06040E" opacity={0.1} />
    <rect x={948} y={0} width={24} height={1080} fill="#FFE27A" />
    <Big x={480} y={1010} size={110} text="DAY 1" />
    <Big x={1440} y={1010} size={110} text="DAY 7" fill="#FFE27A" />
    <BigFace x={960} y={560} r={210} expr="smug" pose={{ look: 0.6 }} />
    <Big x={960} y={190} size={180} text="7 DAYS?!" fill="#FFE27A" />
  </g>
);

// 4: DON'T OPEN: Mr. Grant grinning on the monitor, you in front, scared
const T4 = () => (
  <g>
    <g transform="translate(560 -40) scale(0.78)"><GrantGrin t={20} len={27} f={0} /></g>
    <rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.15} />
    <BigFace x={420} y={600} r={270} expr="worried" pose={{ look: 1, yaw: 0.3 }} />
    <Big x={1290} y={1020} size={160} text="DON'T OPEN" fill="#FFFFFF" />
    <Red o={0.12} />
  </g>
);


// ---------- high-CTR set: bright, one idea each, 1-2 words ----------

/** Cartoon mushroom cloud at (x, ground y), size k. */
const Mushroom: React.FC<{ x: number; y: number; k: number }> = ({ x, y, k }) => (
  <g transform={`translate(${x} ${y}) scale(${k})`}>
    <path d="M -60 0 C -50 -120 -40 -220 -45 -300 L 45 -300 C 40 -220 50 -120 60 0 Z" fill="#F08A3A" stroke="#0A0812" strokeWidth={8} />
    {[[-150, -330, 110], [0, -380, 140], [150, -330, 110], [-80, -440, 110], [90, -450, 110]].map(([cx, cy, r], i) => (
      <circle key={i} cx={cx} cy={cy} r={r} fill={i < 3 ? '#F6B44A' : '#FFD86A'} stroke="#0A0812" strokeWidth={8} />
    ))}
    <ellipse cx={0} cy={-10} rx={220} ry={40} fill="#F6B44A" stroke="#0A0812" strokeWidth={8} />
  </g>
);

const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; w?: number }> = ({ x1, y1, x2, y2, w = 34 }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const hx = x2 - Math.cos(a) * 70, hy = y2 - Math.sin(a) * 70;
  const n = (d: number) => [Math.cos(a + Math.PI / 2) * d, Math.sin(a + Math.PI / 2) * d];
  const [px, py] = n(60);
  return (
    <g stroke="#0A0812" strokeWidth={10} strokeLinejoin="round">
      <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + 60} ${(y1 + y2) / 2 - 80} ${hx} ${hy}`} stroke="#0A0812" strokeWidth={w + 20} fill="none" strokeLinecap="round" />
      <path d={`M ${x1} ${y1} Q ${(x1 + x2) / 2 + 60} ${(y1 + y2) / 2 - 80} ${hx} ${hy}`} stroke="#FF2E2E" strokeWidth={w} fill="none" strokeLinecap="round" />
      <path d={`M ${x2} ${y2} L ${hx + px} ${hy + py} L ${hx - px} ${hy - py} Z`} fill="#FF2E2E" />
    </g>
  );
};

// 5: CROSS-SECTION: a little house on the grass, your glowing bunker underneath, a mushroom cloud far away
const T5 = () => {
  const sp = { x: 1180, y: 830, scale: 1.05 };
  return (
    <g>
      <rect x={0} y={0} width={1920} height={430} fill="#FF7A3D" />
      <rect x={0} y={0} width={1920} height={200} fill="#E0463A" opacity={0.6} />
      <Mushroom x={330} y={430} k={0.62} />
      <rect x={0} y={420} width={1920} height={40} fill="#5EB44E" stroke="#0A0812" strokeWidth={8} />
      <rect x={0} y={460} width={1920} height={620} fill="#7A5236" />
      {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={(i * 263) % 1920} cy={520 + ((i * 131) % 520)} rx={26} ry={16} fill="#5E3E28" />)}
      <g transform="translate(1180 420)">
        <rect x={-230} y={-230} width={460} height={230} fill="#F2ECDE" stroke="#0A0812" strokeWidth={10} />
        <path d="M -280 -220 L 0 -400 L 280 -220 Z" fill="#C2563E" stroke="#0A0812" strokeWidth={10} strokeLinejoin="round" />
        <rect x={-170} y={-170} width={110} height={90} fill="#2A2C34" stroke="#0A0812" strokeWidth={8} />
        <rect x={60} y={-170} width={110} height={90} fill="#2A2C34" stroke="#0A0812" strokeWidth={8} />
        <rect x={-45} y={-120} width={90} height={120} fill="#7A5236" stroke="#0A0812" strokeWidth={8} />
      </g>
      <rect x={780} y={560} width={800} height={460} rx={10} fill="#FFD86A" stroke="#0A0812" strokeWidth={14} />
      <Glow x={1180} y={600} r={420} o={0.5} />
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={820} y={620 + i * 70} width={180} height={50} fill={['#C2563E', '#5E8C4E', '#3E6EA6', '#E9C46A'][i]} stroke="#0A0812" strokeWidth={5} />)}
      {Array.from({ length: 4 }).map((_, i) => <rect key={i} x={1400 + (i % 2) * 70} y={880 - Math.floor(i / 2) * 110} width={60} height={100} rx={10} fill="#3E7EC6" stroke="#0A0812" strokeWidth={5} />)}
      <Hero look={YOU} pose={{ ...full(0, { ...sp, yaw: 0, look: -0.4, armL: { a: 150, b: 30 }, armR: { a: 150, b: 30 } }), ...faceAt(0, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={0} />
      <Big x={560} y={330} size={160} text="1 YEAR" fill="#FFFFFF" />
      <Arrow x1={1640} y1={260} x2={1520} y2={640} />
    </g>
  );
};

// 6: TRANSFORMATION: DAY 1 (fresh) vs DAY 365 (a wreck)
const T6 = () => (
  <g>
    <rect x={0} y={0} width={960} height={1080} fill="#4EA6E8" />
    <rect x={960} y={0} width={960} height={1080} fill="#4E5E3A" />
    <BigFace x={480} y={520} r={250} expr="happy" pose={{ look: 0.2 }} />
    <BigFace x={1440} y={540} r={250} expr="tired" pose={{ look: -0.2, headTilt: 10 }} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${1260 + i * 170} 260 q 30 -40 0 -80 q -30 -40 0 -80`} stroke="#9ED86A" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    {[[1700, 300], [1180, 380], [1720, 620]].map(([x, y], i) => <g key={i}><circle cx={x} cy={y} r={12} fill="#0A0812" /><ellipse cx={x - 10} cy={y - 14} rx={12} ry={7} fill="#FFFFFF" opacity={0.8} /></g>)}
    <rect x={948} y={0} width={24} height={1080} fill="#FFFFFF" />
    <Big x={480} y={1010} size={150} text="DAY 1" />
    <Big x={1440} y={1010} size={150} text="DAY 365" fill="#FFE27A" />
  </g>
);

// 7: SAFE OR TRAPPED: red world outside, you safe and smug inside
const T7 = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#D8402E" />
    <rect x={0} y={0} width={1920} height={500} fill="#FF8A3D" opacity={0.7} />
    <Mushroom x={420} y={1000} k={1.15} />
    {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={i * 120 - 40} y={1000 - 120 - ((i * 53) % 4) * 60} width={100} height={200 + ((i * 53) % 4) * 60} fill="#2A1618" />)}
    <g transform="translate(980 0)">
      <rect x={0} y={0} width={940} height={1080} fill="#2A2C34" stroke="#0A0812" strokeWidth={20} />
      <rect x={30} y={30} width={880} height={1020} fill="#FFD86A" />
      <Glow x={470} y={300} r={600} o={0.5} />
    </g>
    <BigFace x={1450} y={560} r={250} expr="smug" pose={{ look: -0.8 }} />
    <Big x={1450} y={1010} size={150} text="SAFE?" fill="#FFFFFF" />
  </g>
);

// 8: WHO'S THERE: bright yellow, the steel door, a red arrow, terrified you
const T8 = () => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#FFD23F" />
    <g transform="translate(-160 0)"><SteelDoorFace x={260} y={90} w={640} h={1100} wheel={10} cut={0} t={0} /></g>
    <circle cx={420} cy={560} r={250} fill="none" stroke="#FF2E2E" strokeWidth={22} />
    <Big x={420} y={420} size={110} text="KNOCK" rot={-8} />
    <Arrow x1={900} y1={170} x2={640} y2={420} />
    <BigFace x={1400} y={520} r={320} expr="shock" pose={{ look: -1, yaw: -0.3 }} />
    <Big x={1400} y={1030} size={160} text="DAY 170" fill="#FFFFFF" />
  </g>
);

const LIST = [T1, T2, T3, T4, T5, T6, T7, T8];

export const BunkerThumbs: React.FC = () => {
  const f = useCurrentFrame();
  const T = LIST[Math.min(f, LIST.length - 1)];
  return (
    <AbsoluteFill style={{ backgroundColor: '#0E0C1E' }}>
      <ShotFrame><T /></ShotFrame>
      <Grade f={0} grain={false} vignette />
    </AbsoluteFill>
  );
};
export const THUMB_COUNT = LIST.length;
