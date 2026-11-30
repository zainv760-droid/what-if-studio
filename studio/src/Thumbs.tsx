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

const LIST = [T1, T2, T3, T4];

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
