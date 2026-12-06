import React from 'react';
import { Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT } from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, Shadow, Chip, ChapterCard, Dunkley,
  DOCTOR, KID, DUNKLEY, EMMA, HERO, INK, GOLD, RED, CREAM, handOf,
} from '../grocery-common';
import { DayCard, Puff } from '../grocery-common/extra';
import { Porch, Flowers } from '../grocery-p15/shots';
import { Courtyard } from '../grocery-p01/shots';

// Grocery full video, part 13: the last lemon candy (sour, perfect), lying on the empty floor and crying, "The store is empty. You did it.",
// TEN: THE ANSWER, DAY 30, waking up in a store with no food (no rice, no chips, bare shelves, an empty humming fridge), Mr. Dunkley's
// certificate (Fairmart's Most Dedicated Customer), the hug that almost breaks him, can't fit in the car, the two-hour walk (school,
// park, courtyard), "like carrying a refrigerator", Emma's house, flowers, the crowd filming, knock once / twice / three times,
// the door opens, Emma's jaw drops, "What happened to you?", a proud exhausted smile. Belly k = 1.05.

const K = 1.05;
const SG = 940; // store floor ground
const GRD = 900; // porch ground

const standing = (x: number, s: number, ground: number, extra: Record<string, unknown> = {}) =>
  P(x, groundY(s, ground), s, { yaw: 0.3, look: 0.4, ...ARMS, ...extra } as any);

const lying = (x: number, y: number, s: number, extra: Record<string, unknown> = {}) =>
  P(x, y, s, { yaw: 0, look: 0, spin: -86, armL: { a: 30, b: 0 }, armR: { a: 30, b: 0 }, ...extra } as any);

// ---------- the empty Fairmart ----------

/** Fairmart after day 30: bare shelf units either side, a bank of empty fridge doors at the back, tiled floor, ceiling lights. */
const EmptyStore: React.FC<{ t: number; id: string; dim?: number; warm?: number; fridgeGlow?: number }> = ({ t, id, dim = 0, warm = 0, fridgeGlow = 0.5 }) => {
  const side = (flip: boolean) => {
    const X = (x: number) => (flip ? 1920 - x : x);
    const boards = [0, 1, 2, 3, 4];
    return (
      <g>
        <path d={`M ${X(-60)} 40 L ${X(470)} 250 L ${X(470)} 700 L ${X(-60)} 1010 Z`} fill={`url(#${id}unit)`} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {boards.map((i) => {
          const yo = 40 + (i + 0.8) * (970 / 5);
          const yi = 250 + (i + 0.8) * (450 / 5);
          return (
            <g key={i}>
              <path d={`M ${X(-60)} ${yo} L ${X(470)} ${yi} L ${X(470)} ${yi + 12} L ${X(-60)} ${yo + 30} Z`} fill="#C8CED4" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
              <path d={`M ${X(-60)} ${yo + 30} L ${X(470)} ${yi + 12} L ${X(470)} ${yi + 26} L ${X(-60)} ${yo + 52} Z`} fill="#000" opacity={0.18} />
              {[0.18, 0.42, 0.66, 0.88].map((u, j) => {
                const px = -60 + u * 530;
                const py = yo + (yi - yo) * u + 10 + (yo + 30 - (yi + 12)) * 0 + u * 2;
                return <rect key={j} x={X(px) - 14} y={py + 4} width={28} height={14 - u * 6} rx={2} fill={CREAM} stroke={INK} strokeWidth={2} opacity={0.9} />;
              })}
            </g>
          );
        })}
        <rect x={flip ? 1700 : -20} y={0} width={14} height={1080} fill="#000" opacity={0} />
      </g>
    );
  };
  return (
    <g>
      <defs>
        <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#CFC8B6" /><stop offset="1" stopColor="#B4AC98" /></linearGradient>
        <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A29C8B" /><stop offset="1" stopColor="#6E695D" /></linearGradient>
        <linearGradient id={`${id}ceil`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5E5A54" /><stop offset="1" stopColor="#7C776E" /></linearGradient>
        <linearGradient id={`${id}unit`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7E8791" /><stop offset="1" stopColor="#9AA3AB" /></linearGradient>
        <linearGradient id={`${id}fr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E3F1F2" /><stop offset="1" stopColor="#BFD9DC" /></linearGradient>
        <radialGradient id={`${id}pool`} cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FFF6DA" stopOpacity={0.5} /><stop offset="1" stopColor="#FFF6DA" stopOpacity={0} /></radialGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id}wall)`} />
      <rect x={0} y={0} width={1920} height={260} fill={`url(#${id}ceil)`} />
      {/* far wall: bank of empty fridge doors */}
      <rect x={470} y={300} width={980} height={360} fill="#4E545C" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const x = 480 + i * 160;
        return (
          <g key={i}>
            <rect x={x} y={312} width={150} height={336} fill={`url(#${id}fr)`} stroke={INK} strokeWidth={5} opacity={0.5 + fridgeGlow * 0.5} />
            {[0, 1, 2].map((r) => <path key={r} d={`M ${x + 6} ${392 + r * 92} H ${x + 144}`} stroke="#8FA6AB" strokeWidth={6} />)}
            <rect x={x + 124} y={420} width={8} height={90} rx={4} fill="#8E98A0" stroke={INK} strokeWidth={3} />
            <path d={`M ${x + 14} 326 L ${x + 64} 326 L ${x + 14} 420 Z`} fill="#FFFFFF" opacity={0.28} />
          </g>
        );
      })}
      <rect x={470} y={270} width={980} height={34} fill="#3E444C" stroke={INK} strokeWidth={5} />
      <text x={960} y={296} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fontWeight={800} letterSpacing={10} fill="#C8D0D6">FRESH  FROZEN  DAIRY</text>
      {/* floor */}
      <rect x={0} y={640} width={1920} height={440} fill={`url(#${id}floor)`} />
      <path d="M 0 640 H 1920" stroke={INK} strokeWidth={5} />
      {[-900, -600, -300, 0, 300, 600, 900, 1200, 1500, 1800, 2100, 2400, 2700].map((x) => <path key={x} d={`M 960 560 L ${x} 1080`} stroke="#000" strokeWidth={3} opacity={0.16} />)}
      {[680, 740, 820, 920, 1050].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#000" strokeWidth={3} opacity={0.14} />)}
      {[[960, 760, 520], [960, 900, 760]].map(([cx, cy, rx], i) => <ellipse key={i} cx={cx} cy={cy} rx={rx} ry={rx * 0.16} fill={`url(#${id}pool)`} />)}
      {side(false)}
      {side(true)}
      {/* ceiling lights */}
      {[0, 1, 2, 3].map((i) => {
        const y = 60 + i * 52;
        const w = 120 + i * 64;
        const flick = i === 2 ? (Math.sin(t * 0.7) > 0.8 ? 0.3 : 1) : 1;
        return (
          <g key={i} opacity={flick}>
            <rect x={960 - w / 2} y={y} width={w} height={20 + i * 5} rx={6} fill="#FFF6DA" stroke={INK} strokeWidth={4} />
            <ellipse cx={960} cy={y + 10} rx={w * 0.9} ry={30 + i * 6} fill="#FFF6DA" opacity={0.1} />
          </g>
        );
      })}
      {/* hanging aisle sign */}
      <path d="M 700 0 V 120 M 1220 0 V 120" stroke={INK} strokeWidth={4} />
      <rect x={680} y={110} width={560} height={64} rx={8} fill="#3E6FA3" stroke={INK} strokeWidth={5} />
      <text x={960} y={156} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fontWeight={800} letterSpacing={6} fill="#FFFFFF">FAIRMART</text>
      {/* dust drifting in the light */}
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={300 + rnd(71, i) * 1300} cy={260 + rnd(72, i) * 560 + ((t * 0.3 + i * 31) % 40)} r={2.5} fill="#FFFFFF" opacity={0.28} />)}
      {warm > 0 ? <rect width={1920} height={1080} fill="#F2B866" opacity={warm} /> : null}
      {dim ? <rect width={1920} height={1080} fill="#14101E" opacity={dim} /> : null}
    </g>
  );
};

const Soft: React.FC<{ t: number; id: string; blur?: number; dim?: number; z?: number; x?: number; y?: number }> = ({ t, id, blur = 10, dim = 0.3, z = 1.5, x = 960, y = 560 }) => (
  <g>
    <g style={{ filter: `blur(${blur}px)` }}>
      <Cam x={x} y={y} z={z}><EmptyStore t={t} id={id} /></Cam>
    </g>
    <rect width={1920} height={1080} fill="#14101E" opacity={dim} />
    <Vignette id={id + 'v'} o={0.5} />
  </g>
);

// ---------- props ----------

const Candy: React.FC<{ x: number; y: number; s?: number; rot?: number; wrapped?: boolean }> = ({ x, y, s = 1, rot = 0, wrapped = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {wrapped ? <path d="M -62 -8 L -112 -42 L -112 42 Z M 62 -8 L 112 -42 L 112 42 Z" fill="#F6E27A" stroke={INK} strokeWidth={6} strokeLinejoin="round" /> : null}
    <circle r={64} fill="#F4D33C" stroke={INK} strokeWidth={8} />
    <path d="M -42 -6 A 42 42 0 0 1 22 -42" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M 0 -64 V 64 M -64 0 H 64 M -45 -45 L 45 45 M 45 -45 L -45 45" stroke="#D9B21C" strokeWidth={4} opacity={0.5} />
  </g>
);

const Mitten: React.FC<{ x: number; y: number; s?: number; rot?: number; from?: [number, number] }> = ({ x, y, s = 1, rot = 0, from }) => (
  <g>
    {from ? <path d={`M ${from[0]} ${from[1]} L ${x} ${y}`} stroke={HERO.line} strokeWidth={118 * s + 10} strokeLinecap="round" /> : null}
    {from ? <path d={`M ${from[0]} ${from[1]} L ${x} ${y}`} stroke={HERO.jacket} strokeWidth={118 * s} strokeLinecap="round" /> : null}
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <circle r={62} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <path d="M -36 -34 Q -8 -62 30 -48" stroke="#EFEFEF" strokeWidth={8} fill="none" strokeLinecap="round" />
    </g>
  </g>
);

const Sweat: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = ((t * 0.04 + i / 3) % 1);
      return <path key={i} transform={`translate(${x + (i - 1) * 70 * s} ${y + k * 120 * s}) scale(${s})`} d="M 0 -18 Q 12 4 0 14 Q -12 4 0 -18 Z" fill="#9FD3F0" stroke={INK} strokeWidth={3} opacity={1 - k} />;
    })}
  </g>
);

const Tears: React.FC<{ x: number; y: number; t: number; s?: number; n?: number }> = ({ x, y, t, s = 1, n = 6 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const k = ((t * 0.05 + i / n) % 1);
      const side = i % 2 ? 1 : -1;
      return <path key={i} transform={`translate(${x + side * (62 + (i % 3) * 8) * s} ${y + k * 150 * s}) scale(${s * 1.3})`} d="M 0 -16 Q 11 4 0 13 Q -11 4 0 -16 Z" fill="#8FD0F4" stroke={INK} strokeWidth={3} opacity={Math.min(1, 1.6 * (1 - k))} />;
    })}
  </g>
);

const Spark: React.FC<{ x: number; y: number; t: number; n?: number; r?: number; c?: string }> = ({ x, y, t, n = 7, r = 200, c = '#FFF6BE' }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + 0.3;
      const k = 0.55 + 0.45 * Math.sin(t * 0.22 + i * 1.7);
      return <path key={i} transform={`translate(${x + Math.cos(a) * r * (0.8 + rnd(81, i) * 0.4)} ${y + Math.sin(a) * r * 0.8}) scale(${0.5 + k})`} d="M 0 -22 Q 3 -3 22 0 Q 3 3 0 22 Q -3 3 -22 0 Q -3 -3 0 -22 Z" fill={c} stroke={INK} strokeWidth={2} />;
    })}
  </g>
);

const Cert: React.FC<{ x: number; y: number; s?: number; open?: number; rot?: number; text?: boolean }> = ({ x, y, s = 1, open = 1, rot = 0, text = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-330} y={-230 * open} width={660} height={460 * open} rx={14} fill="#F8F0D8" stroke={INK} strokeWidth={9} />
    {open > 0.6 ? (
      <g opacity={clamp((open - 0.6) / 0.4)}>
        <rect x={-300} y={-200} width={600} height={400} rx={8} fill="none" stroke="#C99A2E" strokeWidth={7} />
        <text y={-140} textAnchor="middle" fontFamily={FONT.ui} fontSize={42} fontWeight={800} letterSpacing={10} fill="#8A6A2E">CERTIFICATE</text>
        {text ? (
          <g>
            <text y={-52} textAnchor="middle" fontFamily={FONT.ui} fontSize={78} fontWeight={800} fill={INK}>Fairmart's</text>
            <text y={36} textAnchor="middle" fontFamily={FONT.ui} fontSize={66} fontWeight={800} fill={RED}>MOST DEDICATED</text>
            <text y={112} textAnchor="middle" fontFamily={FONT.ui} fontSize={66} fontWeight={800} fill={RED}>CUSTOMER</text>
          </g>
        ) : null}
        <circle cx={240} cy={170} r={44} fill={GOLD} stroke={INK} strokeWidth={6} />
        <path d="M 240 140 L 250 164 L 276 166 L 256 182 L 262 208 L 240 194 L 218 208 L 224 182 L 204 166 L 230 164 Z" fill="#FFF3C4" stroke={INK} strokeWidth={3} strokeLinejoin="round" />
      </g>
    ) : null}
  </g>
);

const Clock: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={120} fill={CREAM} stroke={INK} strokeWidth={9} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -104 V -88" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 V -78" stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 14})`} />
    <path d="M 0 0 V -50" stroke={RED} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 1.2})`} />
    <circle r={9} fill={INK} />
  </g>
);

/** A big open fridge, bare inside, humming. */
const EmptyFridge: React.FC<{ x: number; y: number; s?: number; t: number; open?: number }> = ({ x, y, s = 1, t, open = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={250} ry={26} fill="#000" opacity={0.3} />
    <rect x={-190} y={-620} width={380} height={620} rx={18} fill="#D8DEE2" stroke={INK} strokeWidth={9} />
    <rect x={-160} y={-590} width={320} height={560} rx={8} fill="#EAF6F7" stroke={INK} strokeWidth={6} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-160} y={-500 + i * 122} width={320} height={12} fill="#9FC0C4" stroke={INK} strokeWidth={3} />)}
    <rect x={-160} y={-590} width={320} height={560} fill="#FFFFFF" opacity={0.14 + 0.05 * Math.sin(t * 0.8)} />
    <path d="M 160 -590 L 300 -640 L 300 -40 L 160 -30 Z" fill="#C4CBD0" stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={open} />
    <rect x={270} y={-420} width={10} height={140} rx={5} fill="#7A838A" stroke={INK} strokeWidth={3} opacity={open} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${-240 - i * 40} ${-380 - i * 10} q -22 -40 0 -80`} fill="none" stroke="#9FC0C4" strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 0.4 + i)} />)}
    <text x={0} y={-60} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={800} letterSpacing={6} fill="#6E7A80">FRIDGE</text>
  </g>
);

const BigCar: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={330} ry={26} fill="#000" opacity={0.3} />
    <path d="M -300 -20 L -300 -150 Q -300 -190 -250 -196 L -150 -200 L -90 -300 Q -70 -330 -30 -330 L 150 -330 Q 190 -330 210 -300 L 260 -200 L 290 -190 Q 320 -180 320 -150 L 320 -20 Z" fill="#4E86C2" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -70 -296 L -128 -204 L 50 -204 L 50 -300 Z M 80 -300 L 80 -204 L 232 -204 L 190 -290 Z" fill="#CDE6F4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <rect x={40} y={-196} width={110} height={170} rx={10} fill="#3F74AA" stroke={INK} strokeWidth={6} opacity={0.95} />
    <rect x={64} y={-168} width={46} height={10} rx={5} fill={INK} />
    <rect x={284} y={-130} width={26} height={30} rx={6} fill="#F6E27A" stroke={INK} strokeWidth={5} />
    <path d="M -300 -50 H -270" stroke={RED} strokeWidth={10} />
    {[-190, 190].map((wx) => (
      <g key={wx}>
        <circle cx={wx} cy={-6} r={62} fill="#2A2630" stroke={INK} strokeWidth={8} />
        <circle cx={wx} cy={-6} r={28} fill="#B8BEC4" stroke={INK} strokeWidth={5} />
      </g>
    ))}
    {open > 0 ? <path d="M 40 -196 L 150 -222 L 150 -52 L 40 -26 Z" fill="#3F74AA" stroke={INK} strokeWidth={6} opacity={open} /> : null}
  </g>
);

const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number; t: number }> = ({ x, y, s = 1, rot = 0, t }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-90} y={-170} width={180} height={340} rx={26} fill="#22262E" stroke={INK} strokeWidth={8} />
    <rect x={-76} y={-150} width={152} height={300} rx={16} fill="#1E2A40" />
    <circle cx={-48} cy={-120} r={11 + (Math.floor(t / 8) % 2 ? 0 : 3)} fill={RED} />
    <text x={-26} y={-111} fontFamily={FONT.ui} fontSize={26} fontWeight={800} fill="#FFFFFF">REC</text>
    <rect x={-60} y={-70} width={120} height={150} rx={10} fill="#34456A" opacity={0.7} />
    <path d="M -60 -70 H -30 M 60 -70 H 30 M -60 80 H -30 M 60 80 H 30" stroke="#FFFFFF" strokeWidth={4} opacity={0.7} />
  </g>
);

const Boot: React.FC<{ x: number; y: number; s?: number; lift?: number }> = ({ x, y, s = 1, lift = 0 }) => (
  <g transform={`translate(${x} ${y - lift}) scale(${s})`}>
    <path d="M -70 -240 L 70 -240 L 70 -80 Q 150 -70 190 -20 Q 210 20 160 40 L -120 40 Q -150 40 -150 0 L -150 -90 Z" fill="#7A4A2A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -150 20 H 190 L 190 50 Q 190 60 170 60 L -130 60 Q -150 60 -150 40 Z" fill="#5A3420" stroke={INK} strokeWidth={8} />
    <path d="M -50 -240 L -50 -300 M 50 -240 L 50 -300" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M -110 -70 q 60 -26 130 -10" stroke="#9A6A44" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

// ---------- porch characters (from p14) ----------

const Emma: React.FC<{ x: number; s?: number; t: number; face?: [number, string][]; extra?: Record<string, unknown>; ground?: number }> = ({ x, s = 1.5, t, face = [[0, 'neutral']], extra = {}, ground = GRD }) => (
  <Hero look={EMMA} pose={{ ...standing(x, s, ground, { yaw: 0.5, look: 0.8, ...extra }), ...faceAt(t, face as any) } as any} rimId="rimSoft" shadow={0.7} />
);

const EmmaClose: React.FC<{ x?: number; t: number; face: [number, string][]; yaw?: number; look?: number; y?: number; s?: number }> = ({ x = 960, t, face, yaw = 0.1, look = 0, y = 540, s = 3.1 }) => (
  <Hero look={EMMA} pose={{ ...close(x, y, s, { yaw, look }), ...faceAt(t, face as any) } as any} rimId="rimSoft" shadow={0} />
);

const mk = (b: any, j: string, js: string, h: string, acc: string = CREAM) => ({ ...b, jacket: j, jacketShade: js, hair: h, accent: acc });
const CR = [
  mk(DOCTOR, '#C4542E', '#9A3E20', '#2E2E36'), mk(DUNKLEY, '#3E6FA3', '#2F5580', '#3A3A44', GOLD), mk(KID, '#7A9A52', '#5C7A3C', '#3A2620'),
  mk(DOCTOR, '#2F8E86', '#206A64', '#5A3A28'), mk(DUNKLEY, '#8E7AB5', '#6E5A95', '#1A1A22'), mk(KID, '#B8403C', '#8A2E2C', '#4A3426'),
  mk(DOCTOR, '#7A6A5A', '#5A4A3C', '#2A2A32'),
];
const CX: [number, number][] = [[1250, 1.12], [1410, 1.2], [1570, 1.1], [1730, 1.18], [1860, 1.1], [1330, 0.95], [1650, 0.95]];

const Crowd: React.FC<{ t: number; x0?: number; scale?: number; gy?: number }> = ({ t, x0 = 150, scale = 0.78, gy = -50 }) => (
  <g>
    {CX.map(([x, s], i) => {
      const p = standing(x + x0, s * scale, (i >= 5 ? GRD - 24 : GRD + 40) + gy, { yaw: -0.4, look: -0.6, armR: { a: 118, b: 40 }, sway: 3 } as any);
      const h = handOf(p as any, 'R');
      return (
        <g key={i}>
          <Hero look={CR[i]} pose={{ ...p, ...faceAt(t, [[0, 'happy']] as any) } as any} rimId="rimSoft" shadow={0.6} />
          <rect x={h.x - 12} y={h.y - 30} width={26} height={44} rx={5} fill="#1E2A40" stroke={INK} strokeWidth={3} transform={`rotate(-14 ${h.x} ${h.y})`} />
        </g>
      );
    })}
  </g>
);

const Scene: React.FC<{ t: number; id: string; open?: number; dim?: number; emmaX?: number; emmaFace?: [number, string][]; heroFace?: [number, string][]; crowd?: boolean; heroX?: number; hideEmma?: boolean; heroExtra?: Record<string, unknown>; emmaExtra?: Record<string, unknown> }> = ({
  t, id, open = 1, dim = 0, emmaX = 680, emmaFace = [[0, 'neutral']], heroFace = [[0, 'tired']], crowd = true, heroX = 1010, hideEmma = false, heroExtra = {}, emmaExtra = {},
}) => (
  <g>
    <Porch t={t} id={id} dim={dim} open={open} />
    {crowd ? <Crowd t={t} /> : null}
    {hideEmma ? null : <Emma x={emmaX} t={t} face={emmaFace} extra={emmaExtra} />}
    <Pip pose={{ ...standing(heroX, 1.5, GRD, { yaw: -0.6, look: -0.9, armR: { a: 40, b: -10 }, ...heroExtra }), ...faceAt(t, heroFace as any) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    <Flowers x={heroX - 90} y={GRD - 120} s={1.0} t={t} droop={0.3} />
  </g>
);

/** A street backdrop: school or park, sidewalk in front, slow parallax by t. */
const Street: React.FC<{ t: number; id: string; kind: 'school' | 'park'; dim?: number }> = ({ t, id, kind, dim = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8FB4CC" /><stop offset="1" stopColor="#E8DEC0" /></linearGradient>
      <linearGradient id={`${id}walk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#A8A294" /><stop offset="1" stopColor="#7C766A" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}sky)`} />
    {[[300, 140, 1], [1100, 100, 0.8], [1700, 180, 1.1]].map(([cx, cy, s], i) => (
      <g key={i} transform={`translate(${(cx as number) - t * 0.2 * (i + 1)} ${cy})`} opacity={0.8}>
        <ellipse cx={0} cy={0} rx={120 * (s as number)} ry={32 * (s as number)} fill="#FFFFFF" /><ellipse cx={64 * (s as number)} cy={-14} rx={74 * (s as number)} ry={28 * (s as number)} fill="#FFFFFF" />
      </g>
    ))}
    {kind === 'school' ? (
      <g transform={`translate(${-t * 0.6} 0)`}>
        <rect x={240} y={250} width={1100} height={500} fill="#B65A48" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 240 ${290 + i * 38} H 1340`} stroke="#8E4234" strokeWidth={3} opacity={0.5} />)}
        <path d="M 200 250 L 790 120 L 1380 250 Z" fill="#5E4A44" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <rect x={640} y={170} width={300} height={60} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
        <text x={790} y={214} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={8} fill={INK}>SCHOOL</text>
        {[300, 450, 1000, 1150].map((x) => [330, 510].map((y) => <rect key={x + '-' + y} x={x} y={y} width={110} height={120} rx={6} fill="#CDE2EE" stroke={INK} strokeWidth={5} />))}
        <rect x={720} y={560} width={140} height={190} fill="#3E2E2A" stroke={INK} strokeWidth={6} />
        <path d="M 1400 750 V 160" stroke={INK} strokeWidth={10} /><path d="M 1405 170 L 1500 200 L 1405 240 Z" fill={RED} stroke={INK} strokeWidth={5} />
      </g>
    ) : (
      <g transform={`translate(${-t * 0.6} 0)`}>
        <path d="M 0 560 Q 400 470 800 540 Q 1200 460 1700 540 L 1700 760 L 0 760 Z" fill="#7FA862" />
        {[220, 520, 1000, 1300].map((x, i) => (
          <g key={x}>
            <rect x={x - 22} y={420 + (i % 2) * 20} width={44} height={260} fill="#6E4A3E" stroke={INK} strokeWidth={6} />
            <circle cx={x} cy={380 + (i % 2) * 20} r={150} fill="#4E8A4E" stroke={INK} strokeWidth={7} /><circle cx={x - 70} cy={430 + (i % 2) * 20} r={90} fill="#5E9A5C" stroke={INK} strokeWidth={5} />
          </g>
        ))}
        <ellipse cx={780} cy={700} rx={190} ry={40} fill="#6AA8C8" stroke={INK} strokeWidth={6} />
        <rect x={1150} y={640} width={180} height={18} fill="#8A6A4E" stroke={INK} strokeWidth={5} /><rect x={1160} y={658} width={14} height={60} fill={INK} /><rect x={1306} y={658} width={14} height={60} fill={INK} />
        <path d="M 1560 700 V 440 M 1700 700 V 440 M 1540 440 H 1720" stroke={INK} strokeWidth={10} /><path d="M 1590 440 V 580 M 1670 440 V 580" stroke={INK} strokeWidth={4} /><rect x={1580} y={580} width={100} height={14} rx={5} fill="#D9534F" stroke={INK} strokeWidth={4} />
      </g>
    )}
    <rect x={0} y={760} width={1920} height={320} fill={`url(#${id}walk)`} />
    <rect x={0} y={760} width={1920} height={14} fill="#B8B2A4" />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${((i * 260 - t * 3) % 2400 + 2400) % 2400 - 200} 760 V 1080`} stroke="#000" strokeWidth={3} opacity={0.15} />)}
    {dim ? <rect width={1920} height={1080} fill="#14101E" opacity={dim} /> : null}
    <Vignette id={id} o={0.4} />
  </g>
);

/** The parking lot outside Fairmart: facade with doors on the left, asphalt, lamp. */
const Lot: React.FC<{ t: number; id: string; dim?: number }> = ({ t, id, dim = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9DB6C8" /><stop offset="1" stopColor="#E4D8BC" /></linearGradient>
      <linearGradient id={`${id}asp`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E6C72" /><stop offset="1" stopColor="#4E4C54" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}sky)`} />
    <path d="M 700 600 L 700 480 L 880 480 L 920 420 L 1100 420 L 1140 480 L 1300 480 L 1300 600 Z" fill="#8A9AA6" opacity={0.5} />
    <rect x={-40} y={200} width={900} height={560} fill="#D9CDB0" stroke={INK} strokeWidth={8} />
    <rect x={-40} y={170} width={900} height={70} fill="#3E6FA3" stroke={INK} strokeWidth={7} />
    <text x={400} y={226} textAnchor="middle" fontFamily={FONT.ui} fontSize={54} fontWeight={800} letterSpacing={12} fill="#FFFFFF">FAIRMART</text>
    <rect x={200} y={420} width={420} height={340} fill="#CDE6F4" stroke={INK} strokeWidth={7} opacity={0.9} />
    <path d="M 410 420 V 760" stroke={INK} strokeWidth={6} /><path d="M 220 440 L 330 440 L 220 560 Z" fill="#FFFFFF" opacity={0.3} />
    {[0, 1, 2].map((i) => <rect key={i} x={20 + i * 0} y={300 + i * 0} width={0} height={0} />)}
    <rect x={0} y={760} width={1920} height={320} fill={`url(#${id}asp)`} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${940 + i * 220} 800 L ${900 + i * 240} 1080`} stroke="#E8E2CE" strokeWidth={8} opacity={0.6} />)}
    <path d="M 1500 770 V 340" stroke={INK} strokeWidth={12} /><rect x={1440} y={300} width={120} height={50} rx={10} fill="#E9C46A" stroke={INK} strokeWidth={6} />
    {dim ? <rect width={1920} height={1080} fill="#14101E" opacity={dim} /> : null}
    <Vignette id={id} o={0.4} />
  </g>
);

// ---------- shots ----------

// "You eat the candy."
const S1: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 0, len));
  return (
    <g>
      <Soft t={t} id="p13a" blur={14} dim={0.34} z={1.9} />
      <Pip pose={{ ...close(1180, 520, 3.0, { yaw: -0.3, look: -0.5 }), ...faceAt(t, [[0, 'neutral']]) } as any} k={K * 0.4} />
      <Mitten x={560 + 520 * k} y={860 - 270 * k} s={1.1} rot={-20} from={[300, 1100]} />
      <Candy x={600 + 520 * k} y={770 - 200 * k} s={0.75 - 0.1 * k} rot={-18} />
      <Vignette id="p13s1" o={0.5} />
    </g>
  );
};

// "It is sour."
const S2: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Soft t={t} id="p13b" blur={14} dim={0.34} z={1.9} />
    <g transform={`translate(${Math.sin(t * 1.4) * 4} 0)`}>
      <Pip pose={{ ...close(960, 520, 3.2, { yaw: 0.1, look: 0 }), ...faceAt(t, [[0, 'oops'], [14, 'scared']]) } as any} k={K * 0.4} />
    </g>
    <path d="M 640 360 L 700 420 M 1280 360 L 1220 420 M 660 700 L 720 660 M 1260 700 L 1200 660" stroke="#C8E04A" strokeWidth={10} strokeLinecap="round" opacity={0.9} />
    <Vignette id="p13s2" o={0.5} />
  </g>
);

// "It is perfect."
const S3: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Soft t={t} id="p13c" blur={14} dim={0.3} z={1.9} />
    <Spark x={960} y={500} t={t} n={9} r={330} />
    <Pip pose={{ ...close(960, 520, 3.2, { yaw: 0.0, look: 0, headTilt: -4 }), ...faceAt(t, [[0, 'happy']]) } as any} k={K * 0.4} />
    <Vignette id="p13s3" o={0.45} />
  </g>
);

// "You lie down on the floor."
const S4: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 4, 26));
  const y = kf(t, [[0, groundY(1.4, SG)], [26, 884]]);
  return (
    <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={600}>
      <EmptyStore t={t} id="p13d" />
      <Shadow x={960} y={SG - 10} rx={260 * (0.5 + 0.5 * k)} o={0.3} />
      <Pip pose={{ ...P(960, y, 1.4, { yaw: 0, look: 0, spin: -86 * k, armL: { a: 14 + 16 * k, b: 0 }, armR: { a: 14 + 16 * k, b: 0 } } as any), ...faceAt(t, [[0, 'happy'], [20, 'tired']]) } as any} k={K} shadow={0} />
    </Cam>
  );
};

// "and cry."
const S5: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#8E887A" />
    <rect y={650} width={1920} height={430} fill="#A29C8B" />
    {[300, 700, 1100, 1500].map((x) => <path key={x} d={`M ${x} 650 V 1080`} stroke="#000" strokeWidth={3} opacity={0.14} />)}
    <g style={{ filter: 'blur(10px)' }}><Cam x={960} y={560} z={1.6}><EmptyStore t={t} id="p13e" /></Cam></g>
    <rect width={1920} height={1080} fill="#14101E" opacity={0.4} />
    <g transform={`translate(0 ${Math.sin(t * 0.9) * 3})`}>
      <Pip pose={{ ...close(960, 520, 3.0, { yaw: 0.0, look: 0.0, headTilt: 10 }), ...faceAt(t, [[0, 'worried'], [16, 'tired']]) } as any} k={K * 0.4} />
    </g>
    <Tears x={960} y={560} t={t} s={1.3} />
    <Vignette id="p13s5" o={0.55} />
  </g>
);

// "The store is empty."
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.1 * clamp(t / len)} x={960} y={620}>
    <EmptyStore t={t} id="p13f" dim={0.12} />
    <Shadow x={960} y={SG - 20} rx={170} o={0.28} />
    <Pip pose={{ ...lying(960, 884, 1.0), ...faceAt(t, [[0, 'tired']]) } as any} k={K} shadow={0} />
  </Cam>
);

// "You did it."
const S7: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Soft t={t} id="p13g" blur={14} dim={0.32} z={1.9} />
    <Pip pose={{ ...close(960, 520, 3.1, { yaw: 0.0, look: 0 }), ...faceAt(t, [[0, 'tired'], [10, 'happy']]) } as any} k={K * 0.4} />
    <Tears x={960} y={560} t={t} s={1.2} n={4} />
    <Spark x={960} y={500} t={t} n={6} r={360} />
    <Vignette id="p13s7" o={0.5} />
  </g>
);

// "Ten: the answer."
const S8: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} id="p13ch" n="TEN" title="THE ANSWER" icons={<g><Candy x={0} y={0} s={0.8} /></g>} />
);

// "Day thirty."
const S9: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p13d30" word="DAY" n="30" size={520} />;

// "You wake up in a store with no food."
const S10: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(seg(t, 10, 44));
  return (
    <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={610}>
      <EmptyStore t={t} id="p13h" warm={0.1} />
      <Shadow x={960} y={SG - 14} rx={220} o={0.28} />
      <Pip pose={{ ...P(960, kf(t, [[0, 884], [44, groundY(1.35, SG) + 120]]), 1.35, { yaw: 0.2, look: 0.5, spin: -86 + 70 * up, armL: { a: 30 + 30 * up, b: 0 }, armR: { a: 30 + 60 * up, b: 40 * up } } as any), ...faceAt(t, [[0, 'tired'], [34, 'worried']]) } as any} k={K} shadow={0} />
    </Cam>
  );
};

// "Not one grain of rice."
const S11: React.FC<ShotProps> = ({ t, len }) => {
  const z = 1.0 + 0.05 * clamp(t / len);
  return (
    <g>
      <Soft t={t} id="p13i" blur={12} dim={0.3} z={1.9} />
      <g transform={`translate(960 540) scale(${z}) translate(-960 -540)`}>
        <rect x={-40} y={-40} width={2000} height={740} fill="#6E7780" />
        <rect x={-40} y={330} width={2000} height={26} fill="#B9C0C7" stroke={INK} strokeWidth={6} />
        <rect x={700} y={250} width={520} height={70} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} opacity={0.9} />
        <rect x={-40} y={700} width={2000} height={400} fill="#9AA3AB" stroke={INK} strokeWidth={7} />
        <rect x={-40} y={700} width={2000} height={20} fill="#C8CED4" />
        <rect x={-40} y={700} width={2000} height={380} fill="#000" opacity={0.12} />
        <rect x={560} y={560} width={800} height={110} rx={10} fill={CREAM} stroke={INK} strokeWidth={8} />
        <text x={960} y={638} textAnchor="middle" fontFamily={FONT.ui} fontSize={72} fontWeight={800} letterSpacing={14} fill={INK}>RICE</text>
        <ellipse cx={1060} cy={712} rx={46} ry={20} fill="#F6EFE3" stroke={INK} strokeWidth={5} />
        <circle cx={1060} cy={712} r={150} fill="none" stroke={RED} strokeWidth={8} opacity={0.8 * pop(t, 6, 8)} strokeDasharray="18 12" />
        {Array.from({ length: 9 }).map((_, i) => <ellipse key={i} cx={260 + rnd(91, i) * 1400} cy={780 + rnd(92, i) * 200} rx={30 + rnd(93, i) * 40} ry={6} fill="#000" opacity={0.08} />)}
      </g>
      <Vignette id="p13s11" o={0.5} />
    </g>
  );
};

// "Not one bag of chips."
const S12: React.FC<ShotProps> = ({ t, len }) => {
  const sw = Math.sin(t * 0.3) * 2;
  return (
    <g>
      <Soft t={t} id="p13j" blur={12} dim={0.3} z={1.9} />
      <g transform={`translate(960 540) scale(${1.0 + 0.05 * clamp(t / len)}) translate(-960 -540)`}>
        <rect x={160} y={200} width={1600} height={720} rx={14} fill="#B8C0C8" stroke={INK} strokeWidth={9} />
        <rect x={200} y={236} width={1520} height={80} rx={8} fill="#E94C3D" stroke={INK} strokeWidth={6} />
        <text x={960} y={294} textAnchor="middle" fontFamily={FONT.ui} fontSize={58} fontWeight={800} letterSpacing={14} fill="#FFFFFF">CHIPS</text>
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={200} y={400 + r * 160} width={1520} height={12} fill="#7A838A" stroke={INK} strokeWidth={4} />
            {Array.from({ length: 8 }).map((_, i) => (
              <g key={i} transform={`translate(${290 + i * 190} ${412 + r * 160}) rotate(${sw * (i % 2 ? 1 : -1)})`}>
                <path d="M 0 0 V 40 M -14 40 H 14" stroke={INK} strokeWidth={7} strokeLinecap="round" />
                <rect x={-12} y={36} width={24} height={14} rx={4} fill="#5E666E" stroke={INK} strokeWidth={4} />
              </g>
            ))}
          </g>
        ))}
        <rect x={880} y={560} width={160} height={50} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} transform={`rotate(${sw * 2} 960 560)`} />
        <text x={960} y={596} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fontWeight={800} fill={INK} letterSpacing={4}>SOLD OUT</text>
      </g>
      <Vignette id="p13s12" o={0.5} />
    </g>
  );
};

// "The shelves are bare."
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.1 * clamp(t / len)} x={960} y={640}>
    <EmptyStore t={t} id="p13k" dim={0.1} />
    <Pip pose={{ ...standing(960, 1.1, SG - 40, { yaw: 0.05, look: 0 }), ...faceAt(t, [[0, 'worried']]) } as any} k={K} />
  </Cam>
);

// "The fridge hums with nothing inside."
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
    <EmptyStore t={t} id="p13l" dim={0.25} fridgeGlow={0.8} />
    <rect x={380} y={300} width={520} height={680} fill="#CFEFF2" opacity={0.1 + 0.04 * Math.sin(t * 0.8)} />
    <EmptyFridge x={640} y={SG + 20} s={1.15} t={t} />
    <Pip pose={{ ...standing(1160, 1.55, SG, { yaw: -0.7, look: -0.9, armR: { a: 30, b: 10 } }), ...faceAt(t, [[0, 'neutral'], [26, 'worried']]) } as any} k={K} />
    <Vignette id="p13s14" o={0.4} />
  </Cam>
);

// "Mr. Dunkley hands you a certificate."
const S15: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 6, 28));
  const dp = standing(640, 1.5, SG, { yaw: 0.5, look: 0.6, armR: { a: 70 - 10 * k, b: 10 } });
  const h = handOf(dp as any, 'R');
  return (
    <g>
      <Soft t={t} id="p13m" blur={9} dim={0.22} z={1.4} />
      <Dunkley pose={{ ...dp, ...faceAt(t, [[0, 'neutral'], [16, 'happy']]) } as any} />
      <g transform={`translate(${h.x + 80} ${h.y - 10}) rotate(-8)`}>
        <rect x={-120} y={-26} width={240} height={52} rx={26} fill="#F8F0D8" stroke={INK} strokeWidth={6} />
        <path d="M -20 -26 V 26" stroke={RED} strokeWidth={12} />
      </g>
      <Pip pose={{ ...standing(1200, 1.5, SG, { yaw: -0.5, look: -0.7, armR: { a: 40, b: -10 } }), ...faceAt(t, [[0, 'tired'], [22, 'happy']]) } as any} k={K} />
    </g>
  );
};

// "a certificate."
const S16: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 0, 18));
  return (
    <g>
      <Soft t={t} id="p13n" blur={14} dim={0.34} z={1.9} />
      <g transform={`translate(960 540) rotate(${-6 + 6 * k})`}>
        <rect x={-340} y={-60} width={680} height={120} rx={60} fill="#F8F0D8" stroke={INK} strokeWidth={9} />
        <rect x={-30} y={-60} width={60} height={120} fill={RED} stroke={INK} strokeWidth={7} />
        <path d="M -30 60 L -70 150 L -10 120 L 30 150 L 30 60" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      </g>
      <Spark x={960} y={540} t={t} n={6} r={420} />
      <Vignette id="p13s16" o={0.5} />
    </g>
  );
};

// "Fairmart's Most Dedicated Customer."
const S17: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 0, 16));
  return (
    <g>
      <Soft t={t} id="p13o" blur={14} dim={0.4} z={1.9} />
      <Cert x={960} y={540} s={1.35 + 0.05 * clamp(t / len)} open={k} rot={-2} />
      <Spark x={960} y={540} t={t} n={8} r={520} />
      <Vignette id="p13s17" o={0.5} />
    </g>
  );
};

// "You hug him."
const S18: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 4, 22));
  return (
    <g>
      <Soft t={t} id="p13p" blur={9} dim={0.22} z={1.4} />
      <Pip pose={{ ...standing(1020, 1.7, SG, { yaw: -0.3, look: -0.4, armL: { a: 40 + 30 * k, b: 70 * k }, armR: { a: 40 + 30 * k, b: 70 * k } }), ...faceAt(t, [[0, 'happy']]) } as any} k={K} />
      <Dunkley pose={standing(780 + 40 * k, 1.3, SG + 30, { yaw: -0.2, look: 0.4, armL: { a: 30 - 10 * k, b: 0 }, armR: { a: 30 - 10 * k, b: 0 } }) as any} />
    </g>
  );
};

// "You almost break him."
const S19: React.FC<ShotProps> = ({ t }) => {
  const sq = Math.sin(t * 1.3) * 5;
  return (
    <g>
      <Soft t={t} id="p13q" blur={14} dim={0.34} z={1.9} />
      <ellipse cx={1500} cy={640} rx={560 - sq} ry={520} fill={HERO.jacket} stroke={INK} strokeWidth={9} />
      <path d="M 1100 420 Q 1160 640 1100 860" stroke={HERO.jacketShade} strokeWidth={14} fill="none" opacity={0.6} />
      <path d="M 1180 820 Q 1500 940 1860 760" stroke={HERO.jacketShade} strokeWidth={18} fill="none" opacity={0.6} strokeLinecap="round" />
      <ellipse cx={1330} cy={470} rx={110} ry={60} fill="#FFFFFF" opacity={0.14} />
      <path d="M 1500 660 l 0 26" stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
      <g transform={`translate(${sq} 0)`}>
        <Hero look={DUNKLEY} pose={{ ...close(700, 520, 3.0, { yaw: 0.25, look: 0.3, headTilt: -6 }), ...faceAt(t, [[0, 'shocked']]) } as any} rimId="rimSoft" shadow={0} />
      </g>
      <path d="M 520 300 L 590 360 M 880 300 L 820 360 M 480 560 L 560 560" stroke={RED} strokeWidth={10} strokeLinecap="round" />
      <Vignette id="p13s19" o={0.5} />
    </g>
  );
};

// "He survives. Barely."
const S20: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Soft t={t} id="p13r" blur={14} dim={0.34} z={1.9} />
    <Hero look={DUNKLEY} pose={{ ...close(960, 540, 3.1, { yaw: 0.1, look: 0, headTilt: Math.sin(t * 0.3) * 4 }), ...faceAt(t, [[0, 'dizzy'], [30, 'tired']]) } as any} rimId="rimSoft" shadow={0} />
    {[0, 1, 2].map((i) => <path key={i} transform={`translate(${960 + Math.cos(t * 0.2 + i * 2.1) * 260} ${300 + Math.sin(t * 0.2 + i * 2.1) * 40}) scale(1.2)`} d="M 0 -22 Q 3 -3 22 0 Q 3 3 0 22 Q -3 3 -22 0 Q -3 -3 0 -22 Z" fill={GOLD} stroke={INK} strokeWidth={3} />)}
    <Vignette id="p13s20" o={0.5} />
  </g>
);

// "You can't fit in your car."
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={600}>
    <Lot t={t} id="p13lot1" />
    <BigCar x={1300} y={900} s={1.5} open={1} />
    <Pip pose={{ ...standing(1250 + 14 * Math.sin(t * 0.5), 1.55, 920, { yaw: 0.5, look: 0.7, armR: { a: 70, b: 20 }, tilt: 5 }), ...faceAt(t, [[0, 'worried'], [24, 'scared']]) } as any} k={K} wob={Math.sin(t * 0.8) * 0.04} />
    <Sweat x={1290} y={470} t={t} />
  </Cam>
);

// "So you walk."
const S22: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 300], [len, 1500]]);
  return (
    <g>
      <Lot t={t} id="p13lot2" />
      <Pip pose={{ ...walkPose(x, t / 5, 940, 1.55, { yaw: 0.75, look: 0.5, headTilt: -3 }, 1), ...faceAt(t, [[0, 'neutral']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
    </g>
  );
};

// "It takes two hours."
const S23: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p13s23" />
    <Clock x={600} y={540} s={2.2 * (0.7 + 0.3 * pop(t, 0, 8))} t={t} />
    <text x={1260} y={560} textAnchor="middle" fontFamily={FONT.ui} fontSize={300} fontWeight={800} fill={SCH.live}>2</text>
    <text x={1260} y={720} textAnchor="middle" fontFamily={FONT.ui} fontSize={130} fontWeight={800} letterSpacing={8} fill={SCH.line}>HOURS</text>
  </g>
);

// "You walk past the school."
const S24: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 360], [len, 1400]]);
  return (
    <g>
      <Street t={t} id="p13st1" kind="school" />
      <Pip pose={{ ...walkPose(x, t / 5, 960, 1.5, { yaw: 0.75, look: 0.4, headTilt: -3 }, 1), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
    </g>
  );
};

// "Past the park."
const S25: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 360], [len, 1400]]);
  return (
    <g>
      <Street t={t} id="p13st2" kind="park" />
      <Pip pose={{ ...walkPose(x, t / 5, 960, 1.5, { yaw: 0.75, look: 0.4, headTilt: -3 }, 1), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
    </g>
  );
};

// "Past the courtyard where it all began."
const S26: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 420], [len, 1300]]);
  return (
    <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={560}>
      <Courtyard t={t} dim={0.06} />
      <Pip pose={{ ...walkPose(x, t / 5, 920, 1.5, { yaw: 0.75, look: 0.4, headTilt: -3 }, 1), ...faceAt(t, [[0, 'tired'], [40, 'neutral']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
    </Cam>
  );
};

// "Each step feels..."
const S27: React.FC<ShotProps> = ({ t, len }) => {
  const down = easeOut(seg(t, 0, 10));
  const lift = 80 * (1 - down);
  return (
    <g>
      <rect width={1920} height={1080} fill="#9A9486" />
      <rect y={760} width={1920} height={320} fill="#6E695D" /><rect y={760} width={1920} height={12} fill="#B8B2A4" />
      <path d="M 0 900 H 1920 M 600 760 V 1080 M 1400 760 V 1080" stroke="#000" strokeWidth={3} opacity={0.14} />
      <ellipse cx={940} cy={766} rx={300} ry={26} fill="#000" opacity={0.3} />
      <ellipse cx={960} cy={140} rx={640} ry={260} fill={HERO.jacket} stroke={INK} strokeWidth={9} />
      <path d="M 960 250 V 400" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <Boot x={960} y={760} s={1.5} lift={lift} />
      {down > 0.9 ? <path d="M 760 770 L 700 830 M 1160 770 L 1220 830 M 960 790 V 860" stroke={INK} strokeWidth={8} strokeLinecap="round" /> : null}
      <Puff x={760} y={770} t={t} at={8} r={150} c="#C9C2B0" />
      <Puff x={1160} y={770} t={t} at={8} r={150} c="#C9C2B0" />
      <Vignette id="p13s27" o={0.5} />
    </g>
  );
};

// "...like carrying a refrigerator."
const S28: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 900], [len, 1200]]);
  const bob = Math.sin(t / 5) * 6;
  return (
    <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
      <Street t={t} id="p13st3" kind="park" dim={0.1} />
      <g transform={`translate(${x - 260} ${700 + bob}) rotate(-6)`}>
        <rect x={-130} y={-360} width={260} height={440} rx={14} fill="#E3E8EC" stroke={INK} strokeWidth={9} />
        <rect x={-130} y={-360} width={260} height={180} rx={14} fill="#CED5DA" stroke={INK} strokeWidth={6} />
        <rect x={-100} y={-170} width={14} height={90} rx={5} fill="#7A838A" /><rect x={-100} y={-330} width={14} height={70} rx={5} fill="#7A838A" />
        <path d="M -130 -100 H 140 M -130 -250 H 140" stroke="#C8302A" strokeWidth={14} />
      </g>
      <Pip pose={{ ...walkPose(x, t / 6, 960, 1.6, { yaw: 0.6, look: 0.2, tilt: 14, headTilt: 6 }, 1), ...faceAt(t, [[0, 'worried'], [20, 'scared']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
      <Sweat x={x + 40} y={560 + bob} t={t} />
    </Cam>
  );
};

// "You stop at Emma's house."
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
    <Porch t={t} id="p13po1" dim={0.04} open={0} />
    <Pip pose={{ ...standing(kf(t, [[0, 1500], [26, 1060]]), 1.5, GRD, { yaw: -0.6, look: -0.8, armR: { a: 40, b: -10 } }), ...faceAt(t, [[0, 'tired'], [24, 'neutral']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
  </Cam>
);

// "You hold flowers in one hand."
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p13po2" dim={0.36} open={0} />
    <Cam z={1.0} x={960} y={540}>
      <Flowers x={960} y={640 + 20 * (1 - easeOut(seg(t, 0, 14)))} s={4.2} t={t} droop={0.0} />
      <Mitten x={960} y={1000} s={1.6} from={[960, 1300]} />
    </Cam>
    <Vignette id="p13s30" o={0.55} />
  </g>
);

// "A crowd follows you from a distance, filming."
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
    <Porch t={t} id="p13po3" dim={0.06} open={0} />
    <Crowd t={t} x0={420 - 270 * easeOut(seg(t, 0, 40))} />
    <Pip pose={{ ...standing(1010, 1.5, GRD, { yaw: -0.6, look: -0.9, armR: { a: 40, b: -10 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    <Flowers x={920} y={GRD - 120} s={1.0} t={t} droop={0.3} />
  </Cam>
);

// "filming."
const S32: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Soft t={t} id="p13t" blur={14} dim={0.4} z={1.9} />
    <Phone x={960 + Math.sin(t * 0.3) * 6} y={540} s={2.2} rot={-8} t={t} />
    <Vignette id="p13s32" o={0.55} />
  </g>
);

const DoorClose: React.FC<{ t: number; hit?: number; n?: string }> = ({ t, hit = 0, n = '' }) => {
  const k = hit ? easeOut(seg(t, hit - 6, hit)) : 0;
  const r = hit ? seg(t, hit, hit + 10) : 0;
  return (
    <g>
      <rect width={1920} height={1080} fill="#6E2E2A" />
      <rect x={440} y={0} width={1040} height={1080} fill="#B5463C" stroke={INK} strokeWidth={10} />
      <rect x={540} y={80} width={320} height={380} rx={14} fill="#9A362F" stroke={INK} strokeWidth={6} /><rect x={1060} y={80} width={320} height={380} rx={14} fill="#9A362F" stroke={INK} strokeWidth={6} />
      <rect x={540} y={560} width={840} height={420} rx={14} fill="#9A362F" stroke={INK} strokeWidth={6} />
      <circle cx={1280} cy={520} r={56} fill={GOLD} stroke={INK} strokeWidth={8} />
      <g transform={`translate(${-100 * (1 - k)} 0)`}>
        <Mitten x={560 + 120 * k} y={520} s={1.5} rot={-90} from={[-200, 540]} />
      </g>
      {r > 0 && r < 1 ? <g>{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} transform={`rotate(${i * 60} 760 520)`} d={`M 760 ${520 - 120 - 40 * r} v -50`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" opacity={1 - r} />)}</g> : null}
      {n ? <Chip x={1640} y={240} t={t - hit} text={n} size={150} bg={GOLD} fg={INK} rot={6} /> : null}
      <Vignette id={`dc${n}${hit}`} o={0.55} />
    </g>
  );
};

// "You knock."
const S33: React.FC<ShotProps> = ({ t }) => <DoorClose t={t} />;
// "Once."
const S34: React.FC<ShotProps> = ({ t }) => <DoorClose t={t} hit={10} n="1" />;
// "Twice."
const S35: React.FC<ShotProps> = ({ t }) => <DoorClose t={t} hit={10} n="2" />;
// "Three times."
const S36: React.FC<ShotProps> = ({ t }) => <DoorClose t={t} hit={12} n="3" />;

// "The door opens."
const S37: React.FC<ShotProps> = ({ t, len }) => {
  const open = easeOut(seg(t, 4, 24));
  return (
    <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={600}>
      <Porch t={t} id="p13po4" dim={0.05} open={open} />
      <Crowd t={t} />
      {open > 0.5 ? <Emma x={680} t={t} face={[[0, 'neutral']]} extra={{ yaw: 0.5 }} /> : null}
      <Pip pose={{ ...standing(1010, 1.5, GRD, { yaw: -0.6, look: -0.9, armR: { a: 40, b: -10 } }), ...faceAt(t, [[0, 'neutral']]) } as any} k={K} />
      <Flowers x={920} y={GRD - 120} s={1.0} t={t} droop={0.2} />
    </Cam>
  );
};

// "Emma looks at you."
const S38: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.04 + 0.04 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p13po5" emmaFace={[[0, 'neutral']]} heroFace={[[0, 'neutral'], [16, 'tired']]} />
  </Cam>
);

// "Her jaw drops."
const S39: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Porch t={t} id="p13po6" dim={0.3} open={1} />
    <EmmaClose x={960} t={t} yaw={0.1} look={0} face={[[0, 'neutral'], [8, 'shocked']]} />
    {[0, 1].map((i) => <circle key={i} cx={960} cy={560} r={300 + seg(t, 8 + i * 6, 30) * 360} fill="none" stroke={RED} strokeWidth={8} opacity={0.4 * (1 - seg(t, 8 + i * 6, 30))} />)}
    <Vignette id="p13s39" o={0.55} />
  </g>
);

// "'Oh my gosh,' she says."
const S40: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Porch t={t} id="p13po7" dim={0.3} open={1} />
    <g transform={`translate(${Math.sin(t * 0.5) * 6} 0)`}>
      <EmmaClose x={900} t={t} yaw={0.2} look={0.5} face={[[0, 'shocked']]} />
    </g>
    <Vignette id="p13s40" o={0.55} />
  </g>
);

// "'What happened to you?'"
const S41: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.04 + 0.05 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p13po8" emmaX={640} emmaFace={[[0, 'shocked']]} heroFace={[[0, 'tired']]} emmaExtra={{ armL: { a: 30, b: 40 }, armR: { a: 30, b: 40 } }} />
  </Cam>
);

// "You smile."
const S42: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Porch t={t} id="p13po9" dim={0.3} open={1} />
    <Pip pose={{ ...close(960, 540, 3.0, { yaw: 0.0, look: 0 }), ...faceAt(t, [[0, 'tired'], [14, 'happy']]) } as any} k={K * 0.4} />
    <Vignette id="p13s42" o={0.55} />
  </g>
);

// "A proud, exhausted smile."
const S43: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p13po10" dim={0.34} open={1} />
    <Pip pose={{ ...close(960, 530, 3.3 + 0.2 * clamp(t / len), { yaw: 0.0, look: 0, headTilt: -5 }), ...faceAt(t, [[0, 'happy']]) } as any} k={K * 0.4} />
    <Sweat x={960} y={420} t={t} s={1.2} />
    <Spark x={960} y={520} t={t} n={7} r={440} c="#FFE9A0" />
    <Vignette id="p13s43" o={0.6} />
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30,
  S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43,
};
