import React from 'react';
import { rnd, clamp, backOut, easeOut } from '../anim';
import { Glow } from '../light';
import { FONT } from '../fonts';

// DOCUMENTARY-ILLUSTRATION look ("jungle" video, modelled on the Antarctic reference): layered flat shapes with dark
// outlines, soft light shafts, drifting mist, gradient skies, big clean captions. No stick figures here: animals are
// stylised silhouettes with a lit rim, people are simple explorers. Two tones: 'congo' (warm green, sunlit) and
// 'other' (the strange jungle: dark teal, cold green light). Everything is a pure function of t (frames).

export type JungleTone = 'congo' | 'other';
export const JT = {
  congo: { skyTop: '#244D32', skyBot: '#A8CC84', far: '#2F6140', mid: '#214F36', mid2: '#2B6444', near: '#143824', ground: '#1D4029', light: '#FFEBB0', mist: '#D4EBBE', ink: '#0A1A11', leaf: '#2F7A44', leaf2: '#43944F', water: '#4E8E86' },
  other: { skyTop: '#06222B', skyBot: '#2B7C84', far: '#12414B', mid: '#0C2F39', mid2: '#14434F', near: '#06202A', ground: '#08242E', light: '#8DF5E4', mist: '#6FD0D0', ink: '#03111A', leaf: '#16606A', leaf2: '#1F8A8A', water: '#1C6E78' },
} as const;
const INK = '#0A0812';

const trunkPath = (x: number, w: number, y0: number, y1: number, bend: number) =>
  `M ${x - w / 2} ${y1} C ${x - w / 2 + bend} ${(y0 + y1) / 2} ${x - w / 2 - bend} ${(y0 + y1) / 2} ${x - w / 2 + bend * 0.3} ${y0} L ${x + w / 2 + bend * 0.3} ${y0} C ${x + w / 2 - bend} ${(y0 + y1) / 2} ${x + w / 2 + bend} ${(y0 + y1) / 2} ${x + w / 2} ${y1} Z`;

const Frond: React.FC<{ x: number; y: number; rot: number; len: number; fill: string; ink: string; t: number; i: number }> = ({ x, y, rot, len, fill, ink, t, i }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot + Math.sin(t / 34 + i * 1.7) * 2.4})`}>
    {Array.from({ length: 9 }).map((_, k) => {
      const p = (k + 1) / 10;
      const px = len * p;
      const ll = len * 0.24 * (1 - p * 0.55);
      return (
        <g key={k}>
          <path d={`M ${px} 0 Q ${px + ll * 0.3} ${-ll * 0.8} ${px + ll * 0.95} ${-ll * 0.9} Q ${px + ll * 0.45} ${-ll * 0.2} ${px} 0 Z`} fill={fill} stroke={ink} strokeWidth={5} strokeLinejoin="round" />
          <path d={`M ${px} 0 Q ${px + ll * 0.3} ${ll * 0.8} ${px + ll * 0.95} ${ll * 0.9} Q ${px + ll * 0.45} ${ll * 0.2} ${px} 0 Z`} fill={fill} stroke={ink} strokeWidth={5} strokeLinejoin="round" />
        </g>
      );
    })}
    <path d={`M 0 0 L ${len} 0`} stroke={ink} strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** The forest. World space is 1920x1080 plus margins; put animals/people in `children` (they sit between the mid trunks and the near fronds). */
export const Jungle: React.FC<{ t: number; id: string; tone?: JungleTone; mist?: number; shafts?: number; dim?: number; fronds?: boolean; children?: React.ReactNode }> = ({ t, id, tone = 'congo', mist = 1, shafts = 1, dim = 0, fronds = true, children }) => {
  const C = JT[tone];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.skyTop} /><stop offset="1" stopColor={C.skyBot} /></linearGradient>
        <linearGradient id={`${id}sh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.light} stopOpacity={0.85} /><stop offset="1" stopColor={C.light} stopOpacity={0} /></linearGradient>
        <radialGradient id={`${id}mi`}><stop offset="0" stopColor={C.mist} stopOpacity={0.9} /><stop offset="1" stopColor={C.mist} stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#${id}sky)`} />
      {Array.from({ length: 16 }).map((_, i) => {
        const x = -300 + i * 170 + rnd(3, i) * 60;
        return <path key={i} d={trunkPath(x, 36 + rnd(4, i) * 40, -50, 900, (rnd(5, i) - 0.5) * 50)} fill={C.far} opacity={0.75} />;
      })}
      {Array.from({ length: 6 }).map((_, i) => {
        const x0 = 120 + i * 330 + rnd(6, i) * 80;
        return <path key={i} d={`M ${x0} -60 L ${x0 + 110} -60 L ${x0 + 380} 900 L ${x0 + 130} 900 Z`} fill={`url(#${id}sh)`} opacity={shafts * (0.3 + 0.14 * Math.sin(t / 45 + i * 2))} style={{ mixBlendMode: 'screen' }} />;
      })}
      {Array.from({ length: 9 }).map((_, i) => {
        const x = -200 + i * 270 + rnd(7, i) * 90;
        const w = 70 + rnd(8, i) * 50;
        return (
          <g key={i}>
            <path d={trunkPath(x, w, -60, 960, (rnd(9, i) - 0.5) * 70)} fill={C.mid} stroke={C.ink} strokeWidth={6} />
            <path d={`M ${x + w * 0.5} -40 Q ${x + w * 0.5 + 80 + Math.sin(t / 40 + i) * 14} 300 ${x + w * 0.4} ${380 + rnd(10, i) * 300}`} stroke={C.mid2} strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      {Array.from({ length: 5 }).map((_, i) => {
        const cx = ((i * 560 + t * (i % 2 ? 0.7 : -0.5)) % 2800 + 2800) % 2800 - 400;
        return <ellipse key={i} cx={cx} cy={740 + (i % 3) * 70} rx={560} ry={90} fill={`url(#${id}mi)`} opacity={0.34 * mist} />;
      })}
      <path d="M -400 1500 L -400 890 Q 300 840 700 880 T 1500 870 T 2320 890 L 2320 1500 Z" fill={C.ground} stroke={C.ink} strokeWidth={7} />
      {Array.from({ length: 26 }).map((_, i) => {
        const x = -300 + i * 105 + rnd(11, i) * 50;
        const y = 920 + rnd(12, i) * 130;
        return <path key={i} d={`M ${x} ${y} q -10 -60 ${(rnd(13, i) - 0.5) * 70} -${70 + rnd(14, i) * 40} q 16 40 12 ${70 + rnd(14, i) * 40}`} fill={C.mid2} opacity={0.85} />;
      })}
      {children}
      {fronds ? (
        <g>
          <Frond x={-60} y={1120} rot={-52} len={760} fill={C.leaf} ink={C.ink} t={t} i={0} />
          <Frond x={-80} y={1200} rot={-18} len={620} fill={C.leaf2} ink={C.ink} t={t} i={1} />
          <Frond x={1990} y={1130} rot={-128} len={780} fill={C.leaf} ink={C.ink} t={t} i={2} />
          <Frond x={2000} y={1210} rot={-164} len={600} fill={C.leaf2} ink={C.ink} t={t} i={3} />
          <Frond x={420} y={-80} rot={64} len={560} fill={C.leaf} ink={C.ink} t={t} i={4} />
          <Frond x={1560} y={-90} rot={118} len={600} fill={C.leaf2} ink={C.ink} t={t} i={5} />
        </g>
      ) : null}
      {dim > 0 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#03060A" opacity={dim} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- animals

const Eye: React.FC<{ x: number; y: number; r: number; c?: string; slit?: boolean }> = ({ x, y, r, c = '#FFE27A', slit = true }) => (
  <g>
    <circle cx={x} cy={y} r={r * 2.4} fill={c} opacity={0.25} style={{ mixBlendMode: 'screen' }} />
    <circle cx={x} cy={y} r={r} fill={c} stroke={INK} strokeWidth={r * 0.28} />
    {slit ? <ellipse cx={x} cy={y} rx={r * 0.2} ry={r * 0.8} fill={INK} /> : <circle cx={x} cy={y} r={r * 0.45} fill={INK} />}
  </g>
);

/** A pair of eyes glowing in the dark foliage. */
export const Eyes: React.FC<{ x: number; y: number; s?: number; c?: string; t?: number }> = ({ x, y, s = 1, c = '#FFE27A', t = 0 }) => {
  const blink = Math.sin(t / 9) > 0.96 ? 0.15 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${s * blink})`}>
      <Eye x={-34} y={0} r={14} c={c} />
      <Eye x={34} y={0} r={14} c={c} />
    </g>
  );
};

/** Leopard crouched on a branch, facing right (flip to face left). Origin = middle of the body, the branch is at y = +60. */
export const Leopard: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t?: number; dim?: number }> = ({ x, y, s = 1, flip, t = 0, dim = 0 }) => {
  const body = '#D69A3A';
  const spots = [[-120, -20], [-70, -50], [-20, -30], [30, -55], [80, -30], [-90, 20], [-30, 25], [40, 20], [100, 10], [130, -35]];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -520 80 Q -100 40 520 70" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M -520 80 Q -100 40 520 70" stroke="#4A3320" strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d={`M -150 -10 C -260 -30 -310 -100 ${-260 + Math.sin(t / 20) * 10} -175`} stroke={INK} strokeWidth={44} fill="none" strokeLinecap="round" />
      <path d={`M -150 -10 C -260 -30 -310 -100 ${-260 + Math.sin(t / 20) * 10} -175`} stroke={body} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M -170 0 C -170 -72 -60 -92 40 -82 C 120 -76 165 -52 172 0 C 160 52 60 62 -40 56 C -120 56 -170 52 -170 0 Z" fill={body} stroke={INK} strokeWidth={8} />
      {spots.map(([px, py], i) => <circle key={i} cx={px} cy={py} r={11 + (i % 3) * 3} fill="none" stroke="#3A2410" strokeWidth={7} />)}
      <path d="M -60 40 L -60 78 M -150 36 L -150 76" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M -60 40 L -60 78 M -150 36 L -150 76" stroke={body} strokeWidth={22} strokeLinecap="round" />
      <path d="M 120 30 L 128 78 M 70 36 L 74 78" stroke={INK} strokeWidth={34} strokeLinecap="round" />
      <path d="M 120 30 L 128 78 M 70 36 L 74 78" stroke={body} strokeWidth={22} strokeLinecap="round" />
      <path d="M 162 -62 L 170 -112 L 205 -74 Z M 215 -72 L 240 -112 L 252 -62 Z" fill={body} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <ellipse cx={212} cy={-34} rx={62} ry={48} fill={body} stroke={INK} strokeWidth={8} />
      <ellipse cx={262} cy={-16} rx={34} ry={26} fill="#EBC27A" stroke={INK} strokeWidth={7} />
      <ellipse cx={288} cy={-24} rx={10} ry={7} fill={INK} />
      <path d="M 250 4 Q 268 14 286 2" stroke={INK} strokeWidth={5} fill="none" />
      <Eye x={226} y={-46} r={12} />
      <Eye x={256} y={-48} r={10} />
      {dim > 0 ? <rect x={-540} y={-220} width={1100} height={320} fill="#03060A" opacity={dim} /> : null}
    </g>
  );
};

/** Hippo head and back above the waterline. Origin = centre of the head at the water surface. */
export const Hippo: React.FC<{ x: number; y: number; s?: number; t?: number; water?: string }> = ({ x, y, s = 1, t = 0, water = '#3F8E8A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={80} rx={330} ry={130} fill="#85809A" stroke={INK} strokeWidth={9} />
    <path d="M -180 30 C -200 -80 -110 -130 0 -130 C 110 -130 200 -80 180 30 C 175 110 -175 110 -180 30 Z" fill="#8E889F" stroke={INK} strokeWidth={9} />
    <path d="M -200 20 Q 0 -30 200 20 Q 215 100 120 112 L -120 112 Q -215 100 -200 20 Z" fill="#A89FB4" stroke={INK} strokeWidth={9} />
    <ellipse cx={-80} cy={20} rx={20} ry={13} fill={INK} /><ellipse cx={80} cy={20} rx={20} ry={13} fill={INK} />
    {[-118, 118].map((ex, i) => (
      <g key={i}>
        <ellipse cx={ex * 1.25} cy={-112} rx={26} ry={20} fill="#85809A" stroke={INK} strokeWidth={7} />
        <circle cx={ex} cy={-102} r={27} fill="#8E889F" stroke={INK} strokeWidth={8} />
        <circle cx={ex} cy={-100} r={12} fill="#FFFFFF" stroke={INK} strokeWidth={4} /><circle cx={ex + (i ? -3 : 3)} cy={-100} r={6} fill={INK} />
      </g>
    ))}
    <rect x={-52} y={92} width={34} height={36} rx={6} fill="#F6EFE3" stroke={INK} strokeWidth={6} /><rect x={18} y={92} width={34} height={36} rx={6} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
    <path d={`M -520 118 Q -420 ${96 + Math.sin(t / 18) * 6} -320 118 T -120 118 T 80 118 T 280 118 T 520 118 L 520 400 L -520 400 Z`} fill={water} opacity={0.92} stroke={INK} strokeWidth={6} />
    <path d="M -330 150 q 80 -14 160 0 M 120 160 q 90 -14 180 0" stroke="#FFFFFF" strokeWidth={5} opacity={0.5} fill="none" strokeLinecap="round" />
  </g>
);

/** Silverback gorilla, front view, standing on its knuckles. Origin = between the feet. */
export const Gorilla: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => {
  const f = '#2D2C38';
  const br = Math.sin(t / 14) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={-70} cy={-20} rx={62} ry={44} fill={f} stroke={INK} strokeWidth={8} /><ellipse cx={70} cy={-20} rx={62} ry={44} fill={f} stroke={INK} strokeWidth={8} />
      <path d={`M -190 -60 C -250 -250 -170 -${330 + br} 0 -${330 + br} C 170 -${330 + br} 250 -250 190 -60 C 140 20 -140 20 -190 -60 Z`} fill={f} stroke={INK} strokeWidth={9} />
      <path d={`M -150 -250 C -90 -${300 + br} 90 -${300 + br} 150 -250 C 90 -210 -90 -210 -150 -250 Z`} fill="#B5BAC9" opacity={0.9} />
      <path d="M -180 -250 C -300 -190 -300 -60 -268 40" stroke={INK} strokeWidth={104} fill="none" strokeLinecap="round" /><path d="M -180 -250 C -300 -190 -300 -60 -268 40" stroke={f} strokeWidth={88} fill="none" strokeLinecap="round" />
      <path d="M 180 -250 C 300 -190 300 -60 268 40" stroke={INK} strokeWidth={104} fill="none" strokeLinecap="round" /><path d="M 180 -250 C 300 -190 300 -60 268 40" stroke={f} strokeWidth={88} fill="none" strokeLinecap="round" />
      <ellipse cx={-268} cy={52} rx={56} ry={40} fill={f} stroke={INK} strokeWidth={8} /><ellipse cx={268} cy={52} rx={56} ry={40} fill={f} stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={-352 - br} rx={76} ry={80} fill="#242330" stroke={INK} strokeWidth={9} />
      <ellipse cx={0} cy={-412 - br} rx={52} ry={42} fill="#242330" stroke={INK} strokeWidth={7} />
      <ellipse cx={0} cy={-338 - br} rx={50} ry={54} fill="#3D3C4A" />
      <path d={`M -48 -362 Q 0 -${384 + br} 48 -362`} stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
      <circle cx={-22} cy={-350 - br} r={7} fill="#FFFFFF" /><circle cx={22} cy={-350 - br} r={7} fill="#FFFFFF" />
      <ellipse cx={-10} cy={-326 - br} rx={5} ry={7} fill={INK} /><ellipse cx={10} cy={-326 - br} rx={5} ry={7} fill={INK} />
      <path d={`M -22 -300 Q 0 -${290 + br} 22 -300`} stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** A small monkey hanging from a vine by one hand. Origin = the hand on the vine. */
export const Monkey: React.FC<{ x: number; y: number; s?: number; t?: number; swing?: number }> = ({ x, y, s = 1, t = 0, swing = 1 }) => {
  const a = Math.sin(t / 16) * 6 * swing;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${a})`}>
      <path d="M 0 -520 L 0 0" stroke={INK} strokeWidth={14} /><path d="M 0 -520 L 0 0" stroke="#3F7A3C" strokeWidth={8} />
      <path d={`M -10 150 C 60 210 -50 ${250 + Math.sin(t / 12) * 10} 40 330`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={`M -10 150 C 60 210 -50 ${250 + Math.sin(t / 12) * 10} 40 330`} stroke="#8A5A32" strokeWidth={14} fill="none" strokeLinecap="round" />
      <path d="M 0 0 L -4 70" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 0 0 L -4 70" stroke="#8A5A32" strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={0} cy={120} rx={44} ry={60} fill="#8A5A32" stroke={INK} strokeWidth={8} />
      <path d="M -30 160 L -60 215 M 30 160 L 64 212" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M -30 160 L -60 215 M 30 160 L 64 212" stroke="#8A5A32" strokeWidth={14} strokeLinecap="round" />
      <circle cx={0} cy={50} r={38} fill="#8A5A32" stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={60} rx={26} ry={22} fill="#DDB98F" />
      <circle cx={-12} cy={50} r={5} fill={INK} /><circle cx={12} cy={50} r={5} fill={INK} />
      <circle cx={-38} cy={44} r={13} fill="#8A5A32" stroke={INK} strokeWidth={6} /><circle cx={38} cy={44} r={13} fill="#8A5A32" stroke={INK} strokeWidth={6} />
    </g>
  );
};

/** Round "head" icons for lists and crossed-out rows. */
export type IconKind = 'leopard' | 'lion' | 'gorilla' | 'hippo' | 'monkey';
export const AnimalIcon: React.FC<{ kind: IconKind; x: number; y: number; r?: number }> = ({ kind, x, y, r = 100 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle cx={0} cy={0} r={118} fill="#0B1620" opacity={0.7} stroke="#F6EFE3" strokeWidth={5} />
    {kind === 'leopard' && <g><circle cx={-62} cy={-58} r={26} fill="#D69A3A" stroke={INK} strokeWidth={7} /><circle cx={62} cy={-58} r={26} fill="#D69A3A" stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={4} rx={84} ry={74} fill="#D69A3A" stroke={INK} strokeWidth={8} />{[[-40, -30], [44, -34], [-56, 24], [54, 28], [0, -52]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={9} fill="none" stroke="#3A2410" strokeWidth={6} />)}<ellipse cx={0} cy={36} rx={34} ry={24} fill="#EBC27A" stroke={INK} strokeWidth={6} /><ellipse cx={0} cy={26} rx={11} ry={8} fill={INK} /><circle cx={-30} cy={-6} r={9} fill={INK} /><circle cx={30} cy={-6} r={9} fill={INK} /></g>}
    {kind === 'lion' && <g><circle cx={0} cy={0} r={100} fill="#B8702A" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={10} rx={64} ry={66} fill="#E4AE55" stroke={INK} strokeWidth={7} /><ellipse cx={0} cy={36} rx={28} ry={20} fill="#F2D9A0" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={22} rx={10} ry={7} fill={INK} /><circle cx={-26} cy={-8} r={8} fill={INK} /><circle cx={26} cy={-8} r={8} fill={INK} /></g>}
    {kind === 'gorilla' && <g><ellipse cx={0} cy={-10} rx={82} ry={88} fill="#2D2C38" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={20} rx={54} ry={54} fill="#434254" /><path d="M -50 -20 Q 0 -44 50 -20" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" /><circle cx={-24} cy={-4} r={7} fill="#fff" /><circle cx={24} cy={-4} r={7} fill="#fff" /><ellipse cx={-9} cy={26} rx={5} ry={7} fill={INK} /><ellipse cx={9} cy={26} rx={5} ry={7} fill={INK} /></g>}
    {kind === 'hippo' && <g><ellipse cx={0} cy={0} rx={96} ry={84} fill="#8E889F" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={36} rx={88} ry={44} fill="#A89FB4" stroke={INK} strokeWidth={7} /><ellipse cx={-28} cy={30} rx={11} ry={8} fill={INK} /><ellipse cx={28} cy={30} rx={11} ry={8} fill={INK} /><circle cx={-48} cy={-56} r={17} fill="#8E889F" stroke={INK} strokeWidth={6} /><circle cx={48} cy={-56} r={17} fill="#8E889F" stroke={INK} strokeWidth={6} /><circle cx={-48} cy={-56} r={6} fill={INK} /><circle cx={48} cy={-56} r={6} fill={INK} /></g>}
    {kind === 'monkey' && <g><circle cx={-82} cy={-4} r={26} fill="#8A5A32" stroke={INK} strokeWidth={7} /><circle cx={82} cy={-4} r={26} fill="#8A5A32" stroke={INK} strokeWidth={7} /><circle cx={0} cy={0} r={76} fill="#8A5A32" stroke={INK} strokeWidth={8} /><ellipse cx={0} cy={18} rx={50} ry={44} fill="#DDB98F" /><circle cx={-22} cy={-4} r={8} fill={INK} /><circle cx={22} cy={-4} r={8} fill={INK} /><ellipse cx={0} cy={26} rx={10} ry={6} fill={INK} /></g>}
  </g>
);

/** A red hand-drawn cross that draws itself from time `t0`. */
export const Cross: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const a = clamp(t / 4), b = clamp((t - 3) / 4);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} style={{ filter: 'drop-shadow(0 4px 6px #0008)' }}>
      <path d="M -90 -90 L 90 90" stroke={INK} strokeWidth={42} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - a)} />
      <path d="M 90 -90 L -90 90" stroke={INK} strokeWidth={42} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - b)} />
      <path d="M -90 -90 L 90 90" stroke="#FF3B30" strokeWidth={26} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - a)} />
      <path d="M 90 -90 L -90 90" stroke="#FF3B30" strokeWidth={26} strokeLinecap="round" strokeDasharray={260} strokeDashoffset={260 * (1 - b)} />
    </g>
  );
};

// ---------------------------------------------------------------- people

/** A small explorer (hat, backpack). front=false shows the back; scared=1 widens the eyes. Origin = feet. */
export const Explorer: React.FC<{ x: number; y: number; s?: number; front?: boolean; scared?: number; t?: number; look?: number }> = ({ x, y, s = 1, front, scared = 0, t = 0, look = 0 }) => {
  const sway = Math.sin(t / 18) * 1.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${sway})`}>
      <ellipse cx={0} cy={4} rx={90} ry={16} fill="#000" opacity={0.3} />
      <path d="M -26 -190 L -30 0 M 26 -190 L 30 0" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M -26 -190 L -30 0 M 26 -190 L 30 0" stroke="#5A6B4A" strokeWidth={32} strokeLinecap="round" />
      <ellipse cx={-34} cy={2} rx={36} ry={14} fill="#3A2A1E" stroke={INK} strokeWidth={6} /><ellipse cx={34} cy={2} rx={36} ry={14} fill="#3A2A1E" stroke={INK} strokeWidth={6} />
      {!front ? <rect x={-62} y={-380} width={124} height={170} rx={30} fill="#6A4A2A" stroke={INK} strokeWidth={8} /> : null}
      <path d="M -62 -380 C -76 -300 -70 -240 -52 -190 L 52 -190 C 70 -240 76 -300 62 -380 C 40 -400 -40 -400 -62 -380 Z" fill="#B8A06A" stroke={INK} strokeWidth={8} />
      {!front ? <path d="M -66 -396 q 66 -40 132 0 l 0 28 q -66 -30 -132 0 Z" fill="#8A6A3A" stroke={INK} strokeWidth={7} /> : null}
      <path d="M -60 -360 C -108 -300 -98 -250 -90 -216" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M -60 -360 C -108 -300 -98 -250 -90 -216" stroke="#B8A06A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M 60 -360 C 108 -300 98 -250 90 -216" stroke={INK} strokeWidth={34} fill="none" strokeLinecap="round" /><path d="M 60 -360 C 108 -300 98 -250 90 -216" stroke="#B8A06A" strokeWidth={22} fill="none" strokeLinecap="round" />
      <circle cx={-90} cy={-208} r={16} fill="#C98E68" stroke={INK} strokeWidth={6} /><circle cx={90} cy={-208} r={16} fill="#C98E68" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-440} r={52} fill="#C98E68" stroke={INK} strokeWidth={8} />
      {front ? (
        <g>
          <circle cx={-18 + look * 5} cy={-446} r={7 + scared * 6} fill="#fff" stroke={INK} strokeWidth={3} /><circle cx={18 + look * 5} cy={-446} r={7 + scared * 6} fill="#fff" stroke={INK} strokeWidth={3} />
          <circle cx={-18 + look * 9} cy={-446} r={3 + scared} fill={INK} /><circle cx={18 + look * 9} cy={-446} r={3 + scared} fill={INK} />
          <ellipse cx={0} cy={-414} rx={9} ry={5 + scared * 9} fill={INK} />
        </g>
      ) : <path d="M -46 -452 Q 0 -486 46 -452 L 46 -470 Q 0 -500 -46 -470 Z" fill="#3A2A1E" />}
      <ellipse cx={0} cy={-474} rx={92} ry={14} fill="#7A5A34" stroke={INK} strokeWidth={7} />
      <path d="M -48 -476 C -48 -540 48 -540 48 -476 Z" fill="#8A6A3A" stroke={INK} strokeWidth={7} />
    </g>
  );
};

// ---------------------------------------------------------------- map

const LAND: [number, number][][] = [
  [[-17, 21], [-5, 36], [10, 37], [32, 31], [43, 12], [51, 12], [40, -5], [40, -15], [35, -25], [20, -35], [12, -18], [9, -1], [8, 5], [-8, 4], [-17, 14]],
  [[-80, 9], [-60, 11], [-35, -6], [-40, -22], [-58, -38], [-68, -55], [-75, -45], [-71, -18], [-81, -5]],
  [[-168, 66], [-140, 70], [-95, 72], [-60, 60], [-55, 47], [-80, 25], [-97, 17], [-83, 9], [-105, 20], [-125, 40], [-125, 50], [-150, 60]],
  [[-10, 36], [0, 50], [10, 60], [30, 70], [100, 77], [180, 68], [160, 55], [140, 45], [122, 30], [110, 20], [100, 5], [78, 8], [60, 25], [45, 13], [35, 35], [25, 38]],
  [[113, -22], [130, -12], [145, -15], [153, -28], [140, -38], [115, -34]],
];
export const MAP = { x: 160, y: 190, w: 1600, h: 700 };
export const mapPt = (lon: number, lat: number) => ({ x: MAP.x + ((lon + 180) / 360) * MAP.w, y: MAP.y + ((82 - lat) / 142) * MAP.h });

/** Flat world map. `dot` pulses on Congo; `arc` 0..1 draws a dashed line to the far side; `q` shows a "?" there. */
export const WorldMap: React.FC<{ t: number; arc?: number; q?: number; congoT?: number; red?: number }> = ({ t, arc = 0, q = 0, congoT = 0, red = 0 }) => {
  const c = mapPt(23, -1);
  const far = mapPt(-150, 4);
  const pulse = 1 + 0.25 * Math.sin(t / 5);
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#0B1E2D" />
      {Array.from({ length: 11 }).map((_, i) => <path key={`v${i}`} d={`M ${MAP.x + (i * MAP.w) / 10} ${MAP.y} L ${MAP.x + (i * MAP.w) / 10} ${MAP.y + MAP.h}`} stroke="#1B3A52" strokeWidth={2} />)}
      {Array.from({ length: 6 }).map((_, i) => <path key={`h${i}`} d={`M ${MAP.x} ${MAP.y + (i * MAP.h) / 5} L ${MAP.x + MAP.w} ${MAP.y + (i * MAP.h) / 5}`} stroke="#1B3A52" strokeWidth={2} />)}
      {LAND.map((poly, i) => (
        <path key={i} d={'M ' + poly.map(([lo, la]) => { const p = mapPt(lo, la); return `${p.x} ${p.y}`; }).join(' L ') + ' Z'} fill={i === 0 ? '#3E8C5A' : '#2A5E52'} stroke="#0A0812" strokeWidth={6} strokeLinejoin="round" />
      ))}
      {red > 0 ? <ellipse cx={c.x} cy={c.y} rx={150} ry={120} fill="#FF3B30" opacity={0.3 * red} style={{ mixBlendMode: 'screen' }} /> : null}
      {arc > 0 ? (() => {
        const u = clamp(arc);
        const P1 = { x: (c.x + far.x) / 2, y: c.y - 330 };
        const q1 = { x: c.x + (P1.x - c.x) * u, y: c.y + (P1.y - c.y) * u };
        const bx = (1 - u) * (1 - u) * c.x + 2 * (1 - u) * u * P1.x + u * u * far.x;
        const by = (1 - u) * (1 - u) * c.y + 2 * (1 - u) * u * P1.y + u * u * far.y;
        return <path d={`M ${c.x} ${c.y} Q ${q1.x} ${q1.y} ${bx} ${by}`} stroke="#F6EFE3" strokeWidth={9} strokeDasharray="22 18" fill="none" strokeLinecap="round" />;
      })() : null}
      {congoT > 0 ? (
        <g>
          <circle cx={c.x} cy={c.y} r={34 * pulse} fill="#FF3B30" opacity={0.35} />
          <circle cx={c.x} cy={c.y} r={16} fill="#FF3B30" stroke="#0A0812" strokeWidth={5} />
        </g>
      ) : null}
      {q > 0 ? (
        <g transform={`translate(${far.x} ${far.y}) scale(${backOut(clamp(q))})`}>
          <circle r={64 * pulse} fill="none" stroke="#FFE27A" strokeWidth={8} opacity={0.8} />
          <text y={34} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill="#FFE27A" stroke="#0A0812" strokeWidth={12} paintOrder="stroke">?</text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- captions

/** Documentary caption: small, tracked-out, with a line. `big` = a hero word. */
export const Caption: React.FC<{ x: number; y: number; t: number; text: string; sub?: string; big?: boolean; anchor?: 'start' | 'middle' | 'end'; color?: string; size?: number }> = ({ x, y, t, text, sub, big, anchor = 'middle', color = '#F6EFE3', size }) => {
  if (t < 0) return null;
  const a = easeOut(clamp(t / 8));
  const sz = size ?? (big ? 110 : 46);
  return (
    <g transform={`translate(${x} ${y + (1 - a) * 24})`} opacity={a}>
      <text textAnchor={anchor} fontFamily={FONT.title} fontWeight={800} fontSize={sz} letterSpacing={big ? 3 : 7} fill={color} stroke="#0A0812" strokeWidth={sz * 0.14} strokeLinejoin="round" paintOrder="stroke">{text}</text>
      {sub ? <text y={sz * 0.85} textAnchor={anchor} fontFamily={FONT.title} fontWeight={700} fontSize={sz * 0.42} letterSpacing={5} fill={color} opacity={0.85} stroke="#0A0812" strokeWidth={5} paintOrder="stroke">{sub}</text> : null}
    </g>
  );
};

export { Glow as JungleGlow };
