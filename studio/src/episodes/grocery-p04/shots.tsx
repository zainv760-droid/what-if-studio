import React from 'react';
import {
  Hero, HEAD, poseAt, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, SchLabel, DrawOn,
  LightVeil, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, headOf, handOf, Cam, Pip, Vignette, StoreSoft, StoreWide,
  Shadow, Chip, BigWord, ChapterCard, Pharmacy, SCALE, HERO, KID, DOCTOR, INK, GOLD, RED, CREAM,
} from '../grocery-common';

// Grocery full video, part 4: the spinach is gone, the scale says 163, the security camera that does not wink back,
// chapter Three (the dairy wall: milk, yogurt, butter, cheese, the pig cheese), the bakery and the cake, the stomach
// fact (fist-sized, stretches to several liters), aisle six, "Mommy, is he dead?".
// Belly k: 0.14 at 163 lb, 0.3 to 0.4 in the dairy wall, 0.5 in the bakery, 0.62 at the end.

const MOM = { ...DOCTOR, jacket: '#8E7AB5', jacketShade: '#6E5C95', accent: CREAM, hair: '#4A3426' };

// ---------- food and props ----------

const Crate: React.FC<{ x: number; y: number; s?: number; leaves?: number; rot?: number }> = ({ x, y, s = 1, leaves = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.34} />
    <path d="M -140 -120 L 140 -120 L 128 0 L -128 0 Z" fill="#8A6A44" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-86, -46, -6].map((yy) => <path key={yy} d={`M -134 ${yy} L 134 ${yy}`} stroke="#4A3422" strokeWidth={5} />)}
    <path d="M 70 -118 L 140 -118 L 128 -2 L 70 -2 Z" fill="#000" opacity={0.16} />
    <rect x={-150} y={-136} width={300} height={22} rx={6} fill="#A9865A" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-140} rx={120} ry={10} fill="#3A2A1E" opacity={0.7} />
    {Array.from({ length: Math.round(leaves) }).map((_, i) => (
      <path key={i} d={`M ${-100 + i * 36} -138 q 14 -50 44 -40 q 12 28 -20 44 Z`} fill={i % 2 ? '#4E8A44' : '#6AA454'} stroke="#2E5A2E" strokeWidth={3} />
    ))}
    <rect x={-70} y={-102} width={140} height={46} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />
    <text y={-69} textAnchor="middle" fontFamily={FONT.ui} fontSize={23} fontWeight={800} letterSpacing={2} fill="#2E5A34">SPINACH</text>
  </g>
);

const SecCam: React.FC<{ x: number; y: number; s?: number; t: number; rate?: number; aim?: number }> = ({ x, y, s = 1, t, rate = 20, aim = 0 }) => {
  const on = Math.floor(t / rate) % 2 === 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M -30 -190 L 30 -190 L 22 -120 L -22 -120 Z" fill="#4A4F5C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-80} y={-206} width={160} height={22} rx={8} fill="#5A606C" stroke={INK} strokeWidth={6} />
      <g transform={`rotate(${aim} 0 -110)`}>
        <path d="M -100 -110 A 100 100 0 0 1 100 -110 L 100 -60 Q 0 -30 -100 -60 Z" fill="#2A2E38" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -84 -118 A 84 84 0 0 1 -20 -184" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.22} />
        <ellipse cx={0} cy={-84} rx={52} ry={40} fill="#0E1018" stroke={INK} strokeWidth={6} />
        <circle cx={0} cy={-84} r={26} fill="#1A2A4A" stroke="#6A7A9A" strokeWidth={4} />
        <circle cx={-8} cy={-92} r={7} fill="#FFFFFF" opacity={0.55} />
        <circle cx={70} cy={-96} r={9} fill={on ? '#FF3B30' : '#4A1010'} stroke={INK} strokeWidth={3} />
        {on ? <circle cx={70} cy={-96} r={20} fill="#FF3B30" opacity={0.08} /> : null}
      </g>
    </g>
  );
};

const Milk: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -50 0 L -50 -168 L 0 -206 L 50 -168 L 50 0 Z" fill="#F2F4F6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -50 -168 L 0 -150 L 50 -168 M 0 -150 L 0 0" stroke={INK} strokeWidth={3} opacity={0.4} fill="none" />
    <path d="M 0 -150 L 50 -168 L 50 0 L 0 0 Z" fill="#B8C6D2" opacity={0.7} />
    <rect x={-50} y={-120} width={100} height={52} fill="#5B86B8" />
    <ellipse cx={-14} cy={-94} rx={16} ry={10} fill="#F2F4F6" />
    <ellipse cx={20} cy={-90} rx={12} ry={8} fill="#F2F4F6" />
    <text y={-28} textAnchor="middle" fontFamily={FONT.ui} fontSize={22} fontWeight={800} letterSpacing={2} fill="#2A4A78">MILK</text>
  </g>
);

const Yogurt: React.FC<{ x: number; y: number; s?: number; spoon?: boolean }> = ({ x, y, s = 1, spoon = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -44 -92 L 44 -92 L 34 0 L -34 0 Z" fill="#F2F4F6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -41 -66 L 41 -66 L 37 -34 L -37 -34 Z" fill="#E98AA8" />
    <circle cx={0} cy={-50} r={9} fill="#FFFFFF" opacity={0.85} />
    <ellipse cx={0} cy={-92} rx={46} ry={9} fill="#C9D0D6" stroke={INK} strokeWidth={4} />
    <path d="M -34 -86 Q -26 -70 -30 -52" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.5} strokeLinecap="round" />
    {spoon ? <path d="M 10 -100 L 52 -176 M 52 -176 q 18 -12 26 6 q -6 20 -24 14 Z" stroke={INK} strokeWidth={5} fill="#C9D0D6" strokeLinecap="round" strokeLinejoin="round" /> : null}
  </g>
);

const Butter: React.FC<{ x: number; y: number; s?: number; cut?: number }> = ({ x, y, s = 1, cut = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -100 -54 L -70 -84 L 130 -84 L 100 -54 Z" fill="#F7E3A0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 100 -54 L 130 -84 L 130 -30 L 100 0 Z" fill="#D9B85A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-100} y={-54} width={200} height={54} fill="#F2D27A" stroke={INK} strokeWidth={5} />
    <rect x={-100} y={-34} width={200} height={14} fill="#D9534F" />
    <text x={0} y={-8} textAnchor="middle" fontFamily={FONT.ui} fontSize={18} fontWeight={800} letterSpacing={3} fill={INK} opacity={0}>.</text>
    <path d="M -80 -50 H -20" stroke="#FFFFFF" strokeWidth={6} opacity={0.5} strokeLinecap="round" />
    {cut > 0 ? <path d={`M ${-30 + cut * 60} -130 L ${-30 + cut * 60} -40`} stroke="#C9D0D6" strokeWidth={8} strokeLinecap="round" /> : null}
  </g>
);

const CheeseWheel: React.FC<{ x: number; y: number; s?: number; rot?: number; wedge?: boolean }> = ({ x, y, s = 1, rot = 0, wedge = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={66} rx={152} ry={18} fill="#000" opacity={0.3} />
    <path d="M -150 0 L -150 62 Q 0 120 150 62 L 150 0 Z" fill="#D9A93A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 40 40 Q 120 40 150 0 L 150 62 Q 100 96 40 100 Z" fill="#000" opacity={0.14} />
    <ellipse cx={0} cy={0} rx={150} ry={52} fill="#F2C94A" stroke={INK} strokeWidth={6} />
    {[[-70, -6, 16, 8], [-14, 14, 22, 10], [54, -10, 18, 9], [86, 12, 12, 6], [-100, 16, 10, 5]].map(([a, b, rx, ry], i) => (
      <ellipse key={i} cx={a} cy={b} rx={rx} ry={ry} fill="#C9962E" stroke={INK} strokeWidth={3} />
    ))}
    <path d="M -110 -20 Q -60 -40 -10 -42" stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.35} strokeLinecap="round" />
    {wedge ? <path d="M 0 0 L 150 -20 L 150 60 Z" fill="#14101E" opacity={0.6} /> : null}
  </g>
);

const CheeseBrick: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={10} cy={4} rx={130} ry={12} fill="#000" opacity={0.3} />
    <path d="M -110 -90 L -76 -124 L 134 -124 L 100 -90 Z" fill="#F7DC7A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 100 -90 L 134 -124 L 134 -36 L 100 0 Z" fill="#C99A30" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-110} y={-90} width={210} height={90} fill="#EDB93C" stroke={INK} strokeWidth={5} />
    {[[-70, -58, 12], [-16, -34, 16], [44, -62, 11], [70, -26, 9]].map(([a, b, r], i) => <circle key={i} cx={a} cy={b} r={r} fill="#B88A28" stroke={INK} strokeWidth={3} />)}
    <path d="M -96 -80 H -30" stroke="#FFFFFF" strokeWidth={6} opacity={0.4} strokeLinecap="round" />
  </g>
);

const PigCheese: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={130} ry={14} fill="#000" opacity={0.3} />
    <path d="M -104 -56 Q -150 -56 -140 -90 Q -128 -78 -112 -84" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M -80 -20 L -80 0 L -50 0 L -50 -20 Z M 40 -20 L 40 0 L 70 0 L 70 -20 Z" fill="#E6B33A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={-10} cy={-70} rx={110} ry={64} fill="#F2C94A" stroke={INK} strokeWidth={6} />
    <path d="M -40 -20 Q 20 10 96 -30 Q 90 -6 40 6 Q -10 12 -40 -20 Z" fill="#000" opacity={0.13} />
    {[[-52, -90, 10, 5], [-8, -50, 13, 6], [30, -96, 9, 5]].map(([a, b, rx, ry], i) => <ellipse key={i} cx={a} cy={b} rx={rx} ry={ry} fill="#C9962E" stroke={INK} strokeWidth={3} />)}
    <path d="M 58 -118 L 70 -150 L 92 -112 Z M 8 -126 L 8 -158 L 40 -122 Z" fill="#E98AA8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <ellipse cx={104} cy={-62} rx={36} ry={28} fill="#F0A0B8" stroke={INK} strokeWidth={5} />
    <ellipse cx={96} cy={-62} rx={6} ry={9} fill={INK} />
    <ellipse cx={116} cy={-62} rx={6} ry={9} fill={INK} />
    <circle cx={62} cy={-84} r={7} fill={INK} />
    <circle cx={64} cy={-86} r={2.5} fill="#FFFFFF" />
    <path d="M -76 -108 Q -40 -128 0 -124" stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.4} strokeLinecap="round" />
  </g>
);

const Bagel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={34} rx={66} ry={10} fill="#000" opacity={0.25} />
    <ellipse cx={0} cy={0} rx={62} ry={50} fill="#C98E58" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={22} ry={16} fill="#2A1E1A" stroke={INK} strokeWidth={4} />
    <path d="M -50 -20 Q -20 -44 20 -42" stroke="#E8B98A" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7} />
    {[[-36, 14], [-18, 30], [26, 28], [44, 8], [-44, -8], [36, -30]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={4} ry={2.4} fill={CREAM} transform={`rotate(${i * 40} ${a} ${b})`} />)}
  </g>
);

const Donut: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = '#E98AA8' }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={36} rx={68} ry={10} fill="#000" opacity={0.25} />
    <ellipse cx={0} cy={6} rx={64} ry={50} fill="#C98E58" stroke={INK} strokeWidth={5} />
    <path d="M -62 0 Q -64 -44 -18 -48 Q 0 -54 22 -48 Q 64 -44 62 2 Q 56 30 30 26 Q 22 14 0 14 Q -22 14 -30 26 Q -58 30 -62 0 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={0} cy={-2} rx={20} ry={13} fill="#2A1E1A" stroke={INK} strokeWidth={4} />
    {[[-44, -16, 20], [-24, -34, 80], [30, -32, 150], [46, -8, 10], [-46, 10, 60], [14, 20, 110], [36, 14, 40]].map(([a, b, r], i) => (
      <rect key={i} x={a - 6} y={b - 2} width={12} height={4.5} rx={2} fill={['#FFFFFF', '#F2D27A', '#7AB4E0', '#8FD6A0'][i % 4]} transform={`rotate(${r} ${a} ${b})`} />
    ))}
  </g>
);

const Cake: React.FC<{ x: number; y: number; s?: number; bites?: number; text?: boolean }> = ({ x, y, s = 1, bites = 0, text = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={260} ry={26} fill="#000" opacity={0.3} />
    <ellipse cx={0} cy={-8} rx={250} ry={30} fill="#E8EEF2" stroke={INK} strokeWidth={6} />
    <path d="M -200 -20 L -200 -150 Q 0 -120 200 -150 L 200 -20 Q 0 20 -200 -20 Z" fill="#8A5A3E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -200 -86 Q 0 -56 200 -86 L 200 -76 Q 0 -46 -200 -76 Z" fill="#F6D8B8" />
    <ellipse cx={0} cy={-150} rx={200} ry={44} fill="#F0A0B8" stroke={INK} strokeWidth={6} />
    {[-160, -110, -60, 0, 60, 110, 160].map((a, i) => <path key={a} d={`M ${a} -126 q 8 ${22 + (i % 3) * 14} 18 0`} stroke={INK} strokeWidth={4} fill="#F0A0B8" strokeLinecap="round" />)}
    {text ? <text y={-140} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={8} fill="#FFFFFF" stroke="#B8506E" strokeWidth={3} paintOrder="stroke">PIP</text> : null}
    <circle cx={-140} cy={-170} r={14} fill="#D9534F" stroke={INK} strokeWidth={4} />
    <circle cx={140} cy={-168} r={14} fill="#D9534F" stroke={INK} strokeWidth={4} />
    <path d="M -90 -182 q 90 -34 180 0" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.35} strokeLinecap="round" />
    {bites > 0 ? <path d={`M ${200 - bites * 260} -190 L ${200 - bites * 260} -10 L 260 -10 L 260 -190 Z`} fill="#14101E" opacity={0.0} /> : null}
  </g>
);

// ---------- the dairy wall set ----------

const DairyWall: React.FC<{ t: number; id: string; children?: React.ReactNode }> = ({ t, id, children }) => (
  <g>
    <defs>
      <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#26343F" />
        <stop offset="1" stopColor="#3E5260" />
      </linearGradient>
      <linearGradient id={`${id}glass`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#BFE0F0" stopOpacity={0.3} />
        <stop offset="0.5" stopColor="#8FC0DA" stopOpacity={0.1} />
        <stop offset="1" stopColor="#BFE0F0" stopOpacity={0.24} />
      </linearGradient>
      <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5C6670" />
        <stop offset="1" stopColor="#2E333C" />
      </linearGradient>
    </defs>
    <rect width={1920} height={800} fill={`url(#${id}wall)`} />
    {/* ceiling strip lights */}
    <rect width={1920} height={110} fill="#1E2832" />
    {[220, 700, 1180, 1660].map((x) => (
      <g key={x}>
        <rect x={x - 150} y={44} width={300} height={26} rx={8} fill="#EEF8FC" stroke={INK} strokeWidth={4} />
        <polygon points={`${x - 150},70 ${x + 150},70 ${x + 250},760 ${x - 250},760`} fill="#DFF2FA" opacity={0.045} />
      </g>
    ))}
    {/* hanging sign */}
    <g transform="translate(960 150)">
      <path d="M -220 -60 L -220 -16 M 220 -60 L 220 -16" stroke="#8A8F98" strokeWidth={5} />
      <rect x={-300} y={-20} width={600} height={96} rx={14} fill="#2E6AA8" stroke={INK} strokeWidth={6} />
      <text y={52} textAnchor="middle" fontFamily={FONT.ui} fontSize={62} fontWeight={800} letterSpacing={10} fill={CREAM}>DAIRY</text>
    </g>
    {/* the fridge wall: nine doors, four shelves of product each */}
    {Array.from({ length: 9 }).map((_, d) => {
      const x = 22 + d * 211;
      return (
        <g key={d}>
          <rect x={x} y={260} width={196} height={500} rx={10} fill="#E8F2F8" stroke={INK} strokeWidth={6} />
          {[0, 1, 2, 3].map((r) => {
            const y = 340 + r * 112;
            return (
              <g key={r}>
                {Array.from({ length: 4 }).map((__, i) => {
                  const px = x + 36 + i * 42;
                  const k = Math.floor(rnd(d * 7 + r, i) * 3);
                  if (r === 0) return <Milk key={i} x={px} y={y} s={0.3 + (d % 2) * 0.02} />;
                  if (r === 1) return <Yogurt key={i} x={px} y={y} s={0.4} />;
                  if (r === 2) return k === 0 ? <Butter key={i} x={px - 10} y={y} s={0.22} /> : <CheeseBrick key={i} x={px} y={y} s={0.24} />;
                  return <Yogurt key={i} x={px} y={y} s={0.4} />;
                })}
                <rect x={x + 6} y={y} width={184} height={8} fill="#C9D0D6" stroke={INK} strokeWidth={2} />
                <rect x={x + 14 + (r * 37) % 120} y={y + 2} width={34} height={5} fill={r % 2 ? GOLD : '#FFFFFF'} />
              </g>
            );
          })}
          <rect x={x + 6} y={266} width={184} height={488} fill={`url(#${id}glass)`} />
          <path d={`M ${x + 20} 276 L ${x + 80} 276 L ${x + 20} 400 Z`} fill="#FFFFFF" opacity={0.1} />
          <rect x={x + 168} y={470} width={10} height={120} rx={5} fill="#8E98A0" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    <rect x={0} y={750} width={1920} height={22} fill="#1E2832" />
    {/* floor, tile lines, reflections of the lit doors */}
    <rect y={772} width={1920} height={308} fill={`url(#${id}floor)`} />
    {[810, 870, 950, 1050].map((y) => <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#23262E" strokeWidth={3} opacity={0.55} />)}
    {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${960 + i * 190} 772 L ${960 + i * 400} 1080`} stroke="#23262E" strokeWidth={3} opacity={0.5} />)}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((d) => <rect key={d} x={22 + d * 211} y={776} width={196} height={46} fill="#DFF2FA" opacity={0.06} />)}
    {[420, 1500].map((x) => <ellipse key={x} cx={x} cy={950} rx={200} ry={28} fill="#DFF2FA" opacity={0.07} />)}
    {/* wet floor sign */}
    <g transform="translate(1700 985)">
      <Shadow x={0} y={4} rx={70} />
      <path d="M -50 0 L -24 -120 L 24 -120 L 50 0 Z" fill="#E9C46A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -6 -92 L 6 -92 L 4 -46 L -4 -46 Z" fill={INK} /><circle cy={-30} r={5} fill={INK} />
    </g>
    {children}
    <LightVeil id={`${id}veil`} lights={[[220, 520, 520], [700, 520, 520], [1180, 520, 520], [1660, 520, 520]]} o={0.26} />
    <Vignette id={id} />
  </g>
);

// ---------- the bakery set ----------

const Bakery: React.FC<{ t: number; id: string; children?: React.ReactNode }> = ({ t, id, children }) => (
  <g>
    <defs>
      <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#5A3E30" />
        <stop offset="1" stopColor="#8A664E" />
      </linearGradient>
      <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7A5A46" />
        <stop offset="1" stopColor="#3E2E26" />
      </linearGradient>
    </defs>
    <rect width={1920} height={800} fill={`url(#${id}wall)`} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${i * 170} 120 L ${i * 170} 760`} stroke="#4A3226" strokeWidth={4} opacity={0.5} />)}
    {/* awning sign */}
    <g>
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M ${i * 120} 40 L ${(i + 1) * 120} 40 L ${(i + 1) * 120} 130 Q ${i * 120 + 60} 168 ${i * 120} 130 Z`} fill={i % 2 ? CREAM : '#C4423A'} stroke={INK} strokeWidth={4} />
      ))}
    </g>
    <g transform="translate(960 250)">
      <rect x={-250} y={-48} width={500} height={96} rx={14} fill="#3A2A22" stroke={GOLD} strokeWidth={5} />
      <text y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={60} fontWeight={800} letterSpacing={10} fill={CREAM}>BAKERY</text>
    </g>
    {/* wall racks of bread and bagel baskets */}
    {[0, 1].map((side) => (
      <g key={side} transform={`translate(${side ? 1240 : 80} 330)`}>
        <rect width={600} height={400} fill="#3A2A22" stroke={INK} strokeWidth={5} />
        {[100, 200, 300, 400].map((yy, r) => (
          <g key={r}>
            {Array.from({ length: 5 }).map((_, i) => (
              r % 2 === 0
                ? <path key={i} d={`M ${30 + i * 112} ${yy} q 8 -60 52 -70 q 40 8 44 70 Z`} fill={['#C98E58', '#B9763E', '#D9A56A'][i % 3]} stroke={INK} strokeWidth={3} />
                : <Bagel key={i} x={64 + i * 112} y={yy - 36} s={0.5} />
            ))}
            <rect x={0} y={yy} width={600} height={10} fill="#8A6A44" stroke={INK} strokeWidth={3} />
          </g>
        ))}
      </g>
    ))}
    {[[960, 470, 80], [960, 560, 60]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#EDE6C8" stroke={INK} strokeWidth={5} opacity={i ? 0 : 1} />)}
    {[...Array(12)].map((_, i) => <path key={i} d="M 0 -62 v 10" stroke={INK} strokeWidth={4} transform={`translate(960 470) rotate(${i * 30})`} />)}
    <path d="M 960 470 v -50" stroke={INK} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 0.5} 960 470)`} />
    <path d="M 960 470 v -34" stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 0.04 + 120} 960 470)`} />
    {/* hanging lamps (warm, soft) */}
    {[480, 1440].map((x, k) => (
      <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(t / 28 + k) * 1.1} 0 170)`}>
        <path d="M 0 130 L 0 300" stroke={INK} strokeWidth={5} />
        <path d="M -66 372 Q -56 300 0 300 Q 56 300 66 372 Z" fill="#3A2A22" stroke={INK} strokeWidth={5} />
        <ellipse cx={0} cy={374} rx={50} ry={9} fill="#FFE2A8" />
        <polygon points="-48,378 48,378 200,780 -200,780" fill="#FFE2A8" opacity={0.06} />
      </g>
    ))}
    {/* floor */}
    <rect y={760} width={1920} height={320} fill={`url(#${id}floor)`} />
    <rect y={748} width={1920} height={16} fill="#2E2018" />
    {[800, 860, 940, 1040].map((y) => <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#2A1E18" strokeWidth={3} opacity={0.6} />)}
    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${960 + i * 220} 760 L ${960 + i * 420} 1080`} stroke="#2A1E18" strokeWidth={3} opacity={0.5} />)}
    {[480, 1440].map((x) => <ellipse key={x} cx={x} cy={930} rx={190} ry={28} fill="#FFE2A8" opacity={0.08} />)}
    {/* glass counter */}
    <g transform="translate(980 806)">
      <Shadow x={0} y={118} rx={460} ry={22} />
      <rect x={-430} y={0} width={860} height={112} fill="#6A4A38" stroke={INK} strokeWidth={6} />
      <rect x={-430} y={-120} width={860} height={120} fill="#E8D8C0" fillOpacity={0.4} stroke={INK} strokeWidth={6} />
      {Array.from({ length: 6 }).map((_, i) => <Donut key={i} x={-340 + i * 136} y={-50} s={0.5} c={['#E98AA8', '#F2D27A', '#8E5AA0', '#E98AA8', '#7AB4E0', '#F2D27A'][i]} />)}
      <path d="M -410 -110 L -230 -110" stroke="#FFFFFF" strokeWidth={8} opacity={0.4} strokeLinecap="round" />
      <rect x={-430} y={-130} width={860} height={14} fill="#8A6A44" stroke={INK} strokeWidth={5} />
    </g>
    {children}
    <LightVeil id={`${id}veil`} lights={[[480, 520, 520], [1440, 520, 520], [980, 780, 560]]} o={0.26} />
    <Vignette id={id} />
  </g>
);

/** An insert: a blurred set behind and a counter top in front. */
const Ins: React.FC<{ t: number; id: string; bg?: 'dairy' | 'bakery' | 'store'; top?: string; edge?: string; y?: number; children?: React.ReactNode }> = ({ t, id, bg = 'dairy', top = '#A9B4BC', edge = '#6A747C', y = 770, children }) => (
  <g>
    <g style={{ filter: 'blur(11px)' }}>
      <Cam z={1.8} x={960} y={520}>
        {bg === 'dairy' ? <DairyWall t={t} id={`${id}b`} /> : bg === 'bakery' ? <Bakery t={t} id={`${id}b`} /> : <StoreSoftBase t={t} id={`${id}b`} />}
      </Cam>
    </g>
    <rect width={1920} height={1080} fill="#14101E" opacity={0.34} />
    <defs>
      <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={edge} />
      </linearGradient>
    </defs>
    <rect x={-40} y={y} width={2000} height={1080 - y + 40} fill={`url(#${id}top)`} />
    <rect x={-40} y={y} width={2000} height={14} fill="#FFFFFF" opacity={0.2} />
    <path d={`M -40 ${y} L 1960 ${y}`} stroke={INK} strokeWidth={6} />
    {[0, 1].map((i) => <path key={i} d={`M ${-40 + i * 120} ${y + 100 + i * 80} q 480 ${i % 2 ? 18 : -14} 960 0 t 1100 0`} stroke="#000" strokeWidth={3} opacity={0.14} fill="none" />)}
    {children}
    <Vignette id={`${id}c`} o={0.38} />
  </g>
);
const StoreSoftBase: React.FC<{ t: number; id: string }> = ({ t, id }) => <StoreSoft t={t} id={id} z={1.2} blur={0} dim={0.1} />;

// ---------- the stomach (schematic) ----------

const Stomach: React.FC<{ x: number; y: number; s?: number; fill?: string; face?: 'none' | 'angry' | 'smile'; wob?: number }> = ({ x, y, s = 1, fill = '#E98A8A', face = 'none', wob = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + wob)} ${s * (1 - wob * 0.6)})`}>
    <path d="M -34 -150 L -34 -96 M 6 -150 L 6 -108" stroke={INK} strokeWidth={26} strokeLinecap="round" />
    <path d="M -34 -150 L -34 -96 M 6 -150 L 6 -108" stroke="#C9625E" strokeWidth={14} strokeLinecap="round" />
    <path d="M -30 -104 C 70 -126 150 -70 140 20 C 130 100 50 150 -30 126 C -100 106 -120 40 -100 -10 C -90 -40 -76 -60 -60 -76 C -52 -92 -44 -100 -30 -104 Z" fill={fill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -50 -20 C -20 -34 20 -30 70 -10 M -60 40 C -10 20 40 30 96 50" stroke="#B85A5A" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.6} />
    <path d="M 100 -54 C 120 -30 124 0 118 34" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.32} />
    {face === 'angry' ? (
      <g>
        <ellipse cx={-6} cy={22} rx={11} ry={14} fill={INK} /><ellipse cx={52} cy={22} rx={11} ry={14} fill={INK} />
        <path d="M -30 -2 L 14 12 M 80 -2 L 38 12" stroke={INK} strokeWidth={9} strokeLinecap="round" />
        <path d="M -10 78 Q 22 56 58 78" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ) : face === 'smile' ? (
      <g>
        <ellipse cx={-6} cy={20} rx={9} ry={12} fill={INK} /><ellipse cx={52} cy={20} rx={9} ry={12} fill={INK} />
        <path d="M -8 58 Q 22 84 54 58" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

const Fist: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 60 L -64 -10 Q -76 -50 -40 -64 Q -10 -80 30 -66 Q 70 -60 74 -20 L 70 60 Q 0 96 -70 60 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -34 -64 L -34 -16 M 0 -70 L 0 -18 M 34 -66 L 34 -18" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M -64 -10 Q -30 -4 74 -20" stroke={INK} strokeWidth={6} fill="none" opacity={0.5} />
    <path d="M -70 60 L 70 60 L 66 120 L -66 120 Z" fill={HERO.jacket} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  </g>
);

const Jug: React.FC<{ x: number; y: number; s?: number; fill?: number }> = ({ x, y, s = 1, fill = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-40} y={-120} width={80} height={120} rx={14} fill="#CFE6F2" fillOpacity={0.25} stroke={SCH.line} strokeWidth={6} />
    <rect x={-34} y={-6 - 108 * fill} width={68} height={108 * fill} rx={8} fill="#F2F4F6" />
    <rect x={-16} y={-142} width={32} height={26} rx={6} fill="none" stroke={SCH.line} strokeWidth={6} />
  </g>
);

// ---------- shared backgrounds ----------

const PharmSoft: React.FC<{ t: number; id: string; x?: number; z?: number; dim?: number }> = ({ t, id, x = 760, z = 1.7, dim = 0.2 }) => (
  <g>
    <g style={{ filter: 'blur(8px)' }}><Cam z={z} x={x} y={540}><Pharmacy t={t} id={id} /></Cam></g>
    <rect width={1920} height={1080} fill="#14101E" opacity={dim} />
    <Vignette id={`${id}v`} />
  </g>
);
const DairySoft: React.FC<{ t: number; id: string; x?: number; z?: number; dim?: number }> = ({ t, id, x = 960, z = 1.6, dim = 0.2 }) => (
  <g>
    <g style={{ filter: 'blur(8px)' }}><Cam z={z} x={x} y={560}><DairyWall t={t} id={id} /></Cam></g>
    <rect width={1920} height={1080} fill="#14101E" opacity={dim} />
    <Vignette id={`${id}v`} />
  </g>
);
const BakerySoft: React.FC<{ t: number; id: string; x?: number; z?: number; dim?: number }> = ({ t, id, x = 960, z = 1.6, dim = 0.2 }) => (
  <g>
    <g style={{ filter: 'blur(8px)' }}><Cam z={z} x={x} y={560}><Bakery t={t} id={id} /></Cam></g>
    <rect width={1920} height={1080} fill="#14101E" opacity={dim} />
    <Vignette id={`${id}v`} />
  </g>
);

const Frost: React.FC<{ hx: number; hy: number; s: number; amt?: number }> = ({ hx, hy, s, amt = 1 }) => (
  <g opacity={amt}>
    <path d={`M ${hx - 30 * s} ${hy + 50 * s} Q ${hx} ${hy + 40 * s} ${hx + 34 * s} ${hy + 52 * s} Q ${hx + 40 * s} ${hy + 72 * s} ${hx + 10 * s} ${hy + 74 * s} Q ${hx - 4 * s} ${hy + 88 * s} ${hx - 14 * s} ${hy + 72 * s} Q ${hx - 40 * s} ${hy + 70 * s} ${hx - 30 * s} ${hy + 50 * s} Z`} fill="#FBE3EA" stroke={INK} strokeWidth={2.5} strokeLinejoin="round" />
    <ellipse cx={hx - 8 * s} cy={hy + 54 * s} rx={7 * s} ry={3.4 * s} fill="#FFFFFF" opacity={0.8} />
  </g>
);

// ---------- shots ----------

const K1 = 0.14;

// "Day two, you eat every" : empty spinach crates, Survivron in the aisle
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p4s1" z={1.3 + 0.05 * clamp(t / len)} y={640}>
    <Crate x={500} y={985} s={1.1} rot={-3} />
    <Crate x={380} y={880} s={0.9} rot={4} />
    <Crate x={1480} y={990} s={1.15} rot={3} leaves={1} />
    <Pip pose={{ ...P(960, groundY(1.45, 985), 1.45, { yaw: 0.15, look: 0.2, ...ARMS }), ...faceAt(t, [[0, 'happy'], [34, 'tired']]) }} k={K1} />
  </StoreWide>
);

// "bag of spinach in the store" : the empty crates, one lone leaf
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <Ins t={t} id="p4s2" bg="store">
    <Cam z={1 + 0.08 * clamp(t / len)} y={700}>
      <Crate x={600} y={930} s={1.9} />
      <Crate x={1280} y={930} s={1.9} leaves={1} />
      <Crate x={940} y={760} s={1.5} rot={-2} />
      <path d="M 1010 986 q 24 -34 64 -18 q 6 28 -26 40 Z" fill="#5E9A4C" stroke="#2E5A2E" strokeWidth={4} transform={`rotate(${Math.sin(t / 9) * 4} 1040 986)`} />
    </Cam>
  </Ins>
);

// "You don't want to talk about it" : deadpan close-up
const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p4s3" x={1000} z={1.8} dim={0.3} />
    <Cam z={1 + 0.07 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 480, 3.4, { yaw: 0.35, look: -0.5, ...ARMS, headTilt: 3 }), ...faceAt(t, [[0, 'tired'], [20, 'suspicious']]) }} k={K1} shadow={0} />
    </Cam>
  </g>
);

// "You step on the" : walking to the scale
const S4: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 400], [24, SCALE.x - 40]]);
  return (
    <Cam z={1 + 0.06 * clamp(t / len)} y={560} x={900}>
      <Pharmacy t={t} id="p4s4">
        <Pip pose={{ ...walkPose(x, t / 3.4, 930, 1.15, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral']]) }} k={K1} />
      </Pharmacy>
    </Cam>
  );
};

// "scale." : boots on the platform, the readout wakes up
const S5: React.FC<ShotProps> = ({ t }) => {
  const sq = Math.max(0, 0.08 - t * 0.012);
  return (
    <Cam z={2.3} x={790} y={760}>
      <Pharmacy t={t} id="p4s5" read={t > 8 ? '...' : ''}>
        <Pip pose={{ ...P(SCALE.x, groundY(1.15, SCALE.y + 8), 1.15, { yaw: 0.25, look: 0.5, ...ARMS, squash: sq }), ...faceAt(t, [[0, 'neutral']]) }} k={K1} />
      </Pharmacy>
    </Cam>
  );
};

// "One hundred sixty-three": the readout counts up
const S6: React.FC<ShotProps> = ({ t, len }) => {
  const n = 160 + Math.round(easeOut(seg(t, 4, 34)) * 3);
  return (
    <Cam z={2.35 + 0.2 * clamp(t / len)} x={928} y={420}>
      <Pharmacy t={t} id="p4s6" read={`${n} LB`} />
    </Cam>
  );
};

// "pounds." : the reaction
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PharmSoft t={t} id="p4s7" x={900} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 470, 2.9, { yaw: 0.2, look: 0.3, ...ARMS, headTilt: kf(t, [[0, 4], [8, -3]]) }), ...faceAt(t, [[0, 'shocked'], [8, 'neutral']]) }} k={K1} shadow={0} />
    </Cam>
  </g>
);

// "Three pounds in two days." : 160 to 163 on the schematic
const S8: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p4w" />
    <g opacity={pop(t, 0, 8)}>
      <text x={620} y={600} textAnchor="middle" fontFamily={FONT.ui} fontSize={210} fontWeight={800} fill={SCH.dim}>160</text>
      <path d="M 460 520 L 780 520" stroke={SCH.dim} strokeWidth={10} strokeLinecap="round" opacity={pop(t, 18, 6)} />
    </g>
    <DrawOn d="M 830 560 L 1020 560 M 982 530 L 1022 560 L 982 590" t={t - 10} dur={14} color={SCH.line} width={9} />
    <g opacity={pop(t, 16, 8)} transform={`translate(1300 ${600 - 14 * (1 - easeOut(seg(t, 16, 26)))})`}>
      <text textAnchor="middle" fontFamily={FONT.ui} fontSize={240} fontWeight={800} fill={SCH.live}>163</text>
    </g>
    <SchLabel x={960} y={250} t={t - 6} text="LB" size={64} />
    <Chip x={960} y={850} t={t - 46} text="+3 LB IN 2 DAYS" size={58} bg={GOLD} />
  </g>
);

// "You laugh." : happy close-up
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PharmSoft t={t} id="p4s9" x={1000} z={1.9} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 480, 3.3, { yaw: 0.1, look: 0.1, ...ARMS, headTilt: Math.sin(t * 1.4) * 5 }), ...faceAt(t, [[0, 'happy']]) }} k={K1} shadow={0} />
    </Cam>
  </g>
);

// "This is easy." : the shrug, arms out
const S10: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(seg(t, 2, 12));
  return (
    <StoreWide t={t} id="p4s10" z={1.4 - 0.1 * clamp(t / len)} y={660}>
      <Pip pose={{ ...P(960, groundY(1.5, 985), 1.5, { yaw: 0, armL: { a: 14 + 58 * up, b: 34 * up }, armR: { a: 14 + 58 * up, b: 34 * up }, headTilt: 4 * up }), ...faceAt(t, [[0, 'happy'], [14, 'smug']]) }} k={K1} />
    </StoreWide>
  );
};

// "You even wink at the" : the camera up in the ceiling, Survivron small below
const S11: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p4s11" z={1.0 + 0.1 * clamp(t / len)} y={560}>
    <SecCam x={960} y={300} s={0.9} t={t} aim={Math.sin(t / 12) * 3} />
    <Pip pose={{ ...P(960, groundY(0.95, 985), 0.95, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'happy']]) }} k={K1} />
  </StoreWide>
);

// "security" : the camera huge
const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p4s12" x={960} y={300} z={1.7} dim={0.42} />
    <Cam z={1 + 0.1 * clamp(t / len)} y={400}>
      <SecCam x={960} y={640} s={2.6} t={t} />
    </Cam>
  </g>
);

// "camera." : the wink close-up, crow suspicious
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p4s13" x={1100} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(920, 480, 3.5, { yaw: 0.25, look: 0.4, ...ARMS, headTilt: 5 }), ...faceAt(t, [[0, 'smug'], [6, 'happy']]), blink: t > 4 && t < 12 ? 1 : 0 }} k={K1} shadow={0} />
    </Cam>
    <g transform={`translate(1040 330) scale(${pop(t, 6, 6)}) rotate(${t * 4})`} opacity={1 - seg(t, 12, 18)}>
      <path d="M 0 -46 L 10 -10 L 46 0 L 10 10 L 0 46 L -10 10 L -46 0 L -10 -10 Z" fill="#FFFFFF" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    </g>
  </g>
);

// "The security camera" : the lens does not blink back
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p4s14" x={960} y={300} z={1.7} dim={0.44} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={420}>
      <SecCam x={960} y={640} s={2.6} t={t} rate={28} />
    </Cam>
    {/* a single fly crosses the lens */}
    <g transform={`translate(${1500 - t * 20} ${340 + Math.sin(t / 3) * 40})`}>
      <ellipse rx={7} ry={5} fill={INK} /><ellipse cx={-4} cy={-6} rx={7} ry={3} fill="#FFFFFF" opacity={0.6} />
    </g>
  </g>
);

// "does not wink back." : the face falls
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p4s15" z={1.35 + 0.05 * clamp(t / len)} y={640}>
    <SecCam x={1260} y={300} s={0.7} t={t} rate={26} />
    <Pip pose={{ ...P(900, groundY(1.45, 985), 1.45, { yaw: 0.3, look: 0.8, ...ARMS, headTilt: kf(t, [[0, 0], [18, -6]]) }), ...faceAt(t, [[0, 'smug'], [10, 'neutral'], [24, 'worried']]) }} k={K1} />
  </StoreWide>
);

// "Three: the dairy wall." : chapter card
const S16: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p4c"
    n="3"
    title="THE DAIRY WALL"
    icons={(
      <g transform="scale(1.8) translate(0 -20)">
        <Milk x={-210} y={50} s={0.62} rot={-6} />
        <Yogurt x={-96} y={50} s={0.9} />
        <Butter x={30} y={50} s={0.6} />
        <CheeseBrick x={180} y={50} s={0.62} />
      </g>
    )}
  />
);

// "Days three and four." : the whole wall
const S17: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 520], [40, 760]]);
  return (
    <Cam z={1.04 + 0.06 * clamp(t / len)} y={580}>
      <DairyWall t={t} id="p4s17">
        <Pip pose={{ ...walkPose(x, t / 3.6, 975, 1.1, { look: 0.8 }, 1), ...faceAt(t, [[0, 'happy']]) }} k={0.3} />
      </DairyWall>
    </Cam>
  );
};

// "Milk."
const S18: React.FC<ShotProps> = ({ t }) => (
  <Ins t={t} id="p4s18">
    <Shadow x={960} y={880} rx={300} ry={30} />
    <Milk x={960} y={880} s={2.7} rot={Math.sin(t / 5) * 1.5} />
    <Milk x={540} y={860} s={2.2} rot={-4} />
    <Milk x={1400} y={860} s={2.2} rot={4} />
  </Ins>
);

// "Yogurt. Butter." : two quick inserts in one shot
const S19: React.FC<ShotProps> = ({ t }) => {
  const sw = t < 8;
  return (
    <Ins t={t} id="p4s19">
      {sw ? (
        <g>
          <Shadow x={760} y={880} rx={260} ry={26} />
          <Yogurt x={760} y={880} s={3.3} spoon />
          <Yogurt x={1240} y={880} s={2.7} />
        </g>
      ) : (
        <g>
          <Shadow x={960} y={880} rx={380} ry={30} />
          <Butter x={900} y={880} s={3.2} cut={easeOut(seg(t, 12, 26))} />
        </g>
      )}
    </Ins>
  );
};

// "Cheese." : arms full
const S21: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...P(960, groundY(1.5, 985), 1.5, { yaw: 0, armL: { a: 58, b: 74 }, armR: { a: 58, b: 74 } }), ...faceAt(t, [[0, 'happy']]) };
  const h = handOf(pose, 'R');
  return (
    <g>
      <DairySoft t={t} id="p4s21" z={1.6} />
      <Cam z={1.1 + 0.05 * clamp(t / len)} y={620}>
        <Pip pose={pose} k={0.32} />
        <CheeseBrick x={h.x - 10} y={h.y + 10} s={0.5} rot={-6} />
        <CheeseBrick x={h.x - 20} y={h.y - 30} s={0.46} rot={4} />
        <CheeseWheel x={h.x - 120} y={h.y - 30} s={0.28} rot={-8} />
      </Cam>
    </g>
  );
};

// "So much cheese." : the pile
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.05 - 0.03 * clamp(t / len)} y={600}>
    <DairyWall t={t} id="p4s22">
      <CheeseWheel x={420} y={900} s={0.85} />
      <CheeseWheel x={470} y={830} s={0.75} rot={4} />
      <CheeseBrick x={1300} y={970} s={1.0} />
      <CheeseBrick x={1380} y={900} s={0.9} rot={-3} />
      <CheeseBrick x={1220} y={920} s={0.8} rot={5} />
      <CheeseWheel x={1620} y={950} s={0.7} rot={3} />
      <Pip pose={{ ...P(900, groundY(1.1, 985), 1.1, { yaw: 0.1, look: 0.2, armL: { a: 70, b: 30 }, armR: { a: 70, b: 30 } }), ...faceAt(t, [[0, 'shocked'], [18, 'happy']]) }} k={0.34} />
    </DairyWall>
  </Cam>
);

// "Wheels of cheese." : a rolling wheel
const S23: React.FC<ShotProps> = ({ t }) => {
  const x = 500 + t * 24;
  return (
    <Ins t={t} id="p4s23">
      <Shadow x={x} y={940} rx={300} ry={26} />
      <CheeseWheel x={x} y={840} s={2.2} rot={t * 5} />
    </Ins>
  );
};

// "Bricks of cheese." : stacked bricks
const S24: React.FC<ShotProps> = ({ t }) => (
  <Ins t={t} id="p4s24">
    <Shadow x={960} y={960} rx={440} ry={30} />
    <CheeseBrick x={820} y={950} s={2.3} />
    <CheeseBrick x={820} y={720 + (1 - pop(t, 0, 10)) * -30} s={2.1} rot={-2} />
    <CheeseBrick x={1250} y={950} s={2.0} rot={3} />
  </Ins>
);

// "A cheese shaped like a little pig." : the pig, close
const S25: React.FC<ShotProps> = ({ t, len }) => (
  <Ins t={t} id="p4s25">
    <Cam z={1 + 0.1 * clamp(t / len)} y={760}>
      <Shadow x={960} y={920} rx={420} ry={30} />
      <PigCheese x={960} y={900} s={3.1} rot={Math.sin(t / 8) * 1.4} />
    </Cam>
  </Ins>
);

// "like a little pig" : Survivron stares at it
const S26: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...P(940, groundY(1.5, 985), 1.5, { yaw: 0.35, look: 0.7, armL: { a: 14, b: -6 }, armR: { a: 58, b: 70 } }), ...faceAt(t, [[0, 'suspicious'], [20, 'happy']]) };
  const h = handOf(pose, 'R');
  return (
    <g>
      <DairySoft t={t} id="p4s26" x={900} z={1.7} />
      <Cam z={1.1 + 0.05 * clamp(t / len)} y={640}>
        <Pip pose={pose} k={0.36} />
        <PigCheese x={h.x + 40} y={h.y + 20} s={0.52} rot={-4} />
      </Cam>
    </g>
  );
};

// "Then the bakery." : the bakery wide
const S27: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 360], [40, 700]]);
  return (
    <Cam z={1.04 + 0.06 * clamp(t / len)} y={580}>
      <Bakery t={t} id="p4s27">
        <Pip pose={{ ...walkPose(x, t / 3.6, 975, 1.1, { look: 0.8 }, 1), ...faceAt(t, [[0, 'happy']]) }} k={0.45} />
      </Bakery>
    </Cam>
  );
};

// "Bagels."
const S28: React.FC<ShotProps> = ({ t }) => (
  <Ins t={t} id="p4s28" bg="bakery" top="#B98A5A" edge="#7A5A3E">
    <Shadow x={960} y={920} rx={460} ry={30} />
    <Bagel x={700} y={870} s={2.2} rot={-8} />
    <Bagel x={1000} y={830} s={2.5} rot={6} />
    <Bagel x={1290} y={880} s={2.1} rot={14} />
  </Ins>
);

// "Donuts."
const S29: React.FC<ShotProps> = ({ t }) => (
  <Ins t={t} id="p4s29" bg="bakery" top="#B98A5A" edge="#7A5A3E">
    <Shadow x={960} y={920} rx={460} ry={30} />
    <Donut x={680} y={870} s={2.2} rot={-6} c="#E98AA8" />
    <Donut x={980} y={840} s={2.5} rot={5} c="#F2D27A" />
    <Donut x={1280} y={880} s={2.1} rot={10} c="#8E5AA0" />
  </Ins>
);

// "A cake with your" : the cake with the name
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <Ins t={t} id="p4s30" bg="bakery" top="#E8D8C0" edge="#A9987E">
    <Cam z={1 + 0.1 * clamp(t / len)} y={760}>
      <Cake x={960} y={930} s={2.0} />
    </Cam>
  </Ins>
);

// "name on it." : face in the cake
const S31: React.FC<ShotProps> = ({ t, len }) => {
  const dip = easeOut(seg(t, 20, 30));
  return (
    <g>
      <BakerySoft t={t} id="p4s31" x={960} z={1.7} />
      <Cam z={1 + 0.05 * clamp(t / len)}>
        <Pip pose={{ ...close(960, 410 + dip * 150, 3.0, { yaw: 0, look: 0, ...ARMS, headTilt: 8 * dip }), ...faceAt(t, [[0, 'happy']]) }} k={0.5} shadow={0} />
        <Cake x={960} y={1000} s={1.5} />
        <Frost hx={960} hy={410 + dip * 150} s={3.0} amt={dip} />
      </Cam>
    </g>
  );
};

// "Well, not really." : deadpan to camera with frosting
const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <BakerySoft t={t} id="p4s32" x={940} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 470, 3.4, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'neutral']]) }} k={0.5} shadow={0} />
      <Frost hx={960} hy={470} s={3.4} />
    </Cam>
  </g>
);

// "But you ate it like it did." : the fork, the empty plate
const S33: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...P(960, groundY(1.5, 985), 1.5, { yaw: 0.2, look: 0.4, armL: { a: 14, b: -6 }, armR: { a: 60 + Math.sin(t / 5) * 8, b: 80 } }), ...faceAt(t, [[0, 'happy'], [30, 'neutral']]) };
  const h = handOf(pose, 'R');
  return (
    <StoreWide t={t} id="p4s33" z={1.3 + 0.04 * clamp(t / len)} y={660}>
      <Pip pose={pose} k={0.5} />
      <path d={`M ${h.x} ${h.y} l 22 -50`} stroke="#C9D0D6" strokeWidth={6} strokeLinecap="round" />
      <ellipse cx={1420} cy={985} rx={170} ry={22} fill="#E8EEF2" stroke={INK} strokeWidth={5} />
      <path d="M 1300 980 q 120 24 240 0" stroke="#F0A0B8" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
    </StoreWide>
  );
};

// "Here's something strange." : a question over the stomach icon
const S34: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p4q" />
    <g opacity={pop(t, 0, 8)} transform={`translate(960 ${590 + (1 - pop(t, 0, 10)) * 40}) scale(${0.9 + 0.1 * pop(t, 0, 10)})`}>
      <Stomach x={0} y={20} s={1.5} fill="#C86A6A" face="smile" wob={Math.sin(t / 5) * 0.03} />
    </g>
    <BigWord x={1360} y={420} t={t - 10} text="?" size={260} color={SCH.live} rot={8} />
  </g>
);

// "An empty stomach is about the size" : the small empty stomach
const S35: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p4e" />
    <g transform={`translate(960 ${600})`}>
      <Stomach x={0} y={0} s={0.9 + 0.03 * pop(t, 0, 14)} fill="#E98A8A" />
    </g>
    <SchLabel x={960} y={200} t={t - 8} text="AN EMPTY STOMACH" size={66} />
    <DrawOn d="M 560 860 L 1360 860 M 592 838 L 560 860 L 592 882 M 1328 838 L 1360 860 L 1328 882" t={t - 24} dur={22} color={SCH.live} width={7} />
  </g>
);

// "of your fist." : fist next to the stomach
const S36: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p4f" />
    <g transform={`translate(${520 + (1 - pop(t, 0, 10)) * -80} 580) scale(1.3)`}><Fist x={0} y={0} /></g>
    <g transform="translate(1260 600)"><Stomach x={0} y={0} s={0.9} /></g>
    <text x={890} y={590} textAnchor="middle" fontFamily={FONT.ui} fontSize={120} fontWeight={800} fill={SCH.line} opacity={pop(t, 10, 8)}>=</text>
    <SchLabel x={960} y={200} t={t - 6} text="SIZE OF YOUR FIST" size={64} />
  </g>
);

// "But it can stretch." : the stomach inflates, arrows
const S37: React.FC<ShotProps> = ({ t }) => {
  const g = easeOut(seg(t, 4, 34));
  return (
    <g>
      <Schematic t={t} id="p4g" />
      <g transform={`translate(960 640)`}>
        <Stomach x={0} y={0} s={0.9 + 0.9 * g} fill="#E98A8A" />
      </g>
      {[[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b], i) => (
        <path key={i} d={`M ${960 + a * (170 + 150 * g)} ${600 + b * (90 + 100 * g)} l ${a * 70} ${b * 44} m ${-a * 26} ${b * 2} l ${a * 26} ${-b * 2} l ${-a * 6} ${b * 26}`} stroke={SCH.live} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={pop(t, 6, 8)} />
      ))}
    </g>
  );
};

// "Some estimates say it can hold several liters when pushed." : jugs fill
const S38: React.FC<ShotProps> = ({ t }) => {
  const fill = easeOut(seg(t, 10, 80));
  return (
    <g>
      <Schematic t={t} id="p4j" />
      <g transform="translate(700 600)"><Stomach x={0} y={0} s={1.7} fill="#E98A8A" wob={Math.sin(t / 3) * 0.015 * seg(t, 50, 90)} /></g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={pop(t, 22 + i * 14, 8)}>
          <Jug x={1260 + (i % 2) * 130} y={560 + Math.floor(i / 2) * 210} s={1.2} fill={clamp((fill * 4 - i) * 1)} />
        </g>
      ))}
      <SchLabel x={960} y={170} t={t - 4} text="SEVERAL LITERS" size={72} />
    </g>
  );
};

// "That's real." : the nod
const S39: React.FC<ShotProps> = ({ t, len }) => {
  const nod = Math.sin(clamp((t - 2) / 20) * Math.PI * 2) * 8;
  return (
    <g>
      <StoreSoft t={t} id="p4s39" x={900} z={1.8} dim={0.3} />
      <Cam z={1 + 0.05 * clamp(t / len)}>
        <Pip pose={{ ...close(960, 480 + Math.abs(nod) * 0.6, 3.2, { yaw: 0.2, look: 0.2, ...ARMS, headTilt: nod }), ...faceAt(t, [[0, 'neutral']]) }} k={0.55} shadow={0} />
      </Cam>
    </g>
  );
};

// "Your stomach is basically a balloon with feelings." : a balloon with a face
const S40: React.FC<ShotProps> = ({ t, len }) => {
  const bob = Math.sin(t / 10) * 18;
  return (
    <g>
      <Schematic t={t} id="p4b" />
      <g transform={`translate(960 ${520 + bob}) scale(${1 + 0.04 * clamp(t / len)})`}>
        <path d="M 0 250 C -30 300 20 330 -10 400" stroke={SCH.line} strokeWidth={6} fill="none" strokeLinecap="round" />
        <path d="M 0 250 L -16 276 L 16 276 Z" fill="#E98A8A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <Stomach x={0} y={80} s={1.9} fill="#E98A8A" face="smile" wob={Math.sin(t / 6) * 0.02} />
      </g>
      {[[-1, 0], [1, 1], [-1, 2]].map(([a, i], k) => (
        <g key={k} transform={`translate(${960 + a * 520} ${420 + k * 150 + Math.sin(t / 7 + k) * 10}) scale(${pop(t, 28 + k * 10, 10)})`}>
          <path d="M 0 -30 C 30 -70 80 -40 60 0 C 50 24 20 46 0 66 C -20 46 -50 24 -60 0 C -80 -40 -30 -70 0 -30 Z" fill="#E98AA8" stroke={INK} strokeWidth={5} strokeLinejoin="round" transform="scale(0.9)" />
        </g>
      ))}
    </g>
  );
};

// "And right now," : clutching the belly
const S41: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...close(960, 400, 2.4, { yaw: 0, look: 0, ...ARMS, headTilt: kf(t, [[0, 0], [20, -5]]) }), ...faceAt(t, [[0, 'worried'], [14, 'scared']]) };
  const by = pose.y - 20 * 2.4 + 10;
  return (
    <g>
      <StoreSoft t={t} id="p4s41" x={960} z={1.7} dim={0.36} />
      <Cam z={1 + 0.06 * clamp(t / len)} y={560}>
        <Pip pose={pose} k={0.62} shadow={0} wob={Math.sin(t * 1.6) * 0.05} />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${960 + d * 86} ${by}) rotate(${d * 22})`}>
            <ellipse rx={30} ry={26} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
            <path d={`M ${d * -4} -12 v 22 M ${d * -16} -8 v 18`} stroke={INK} strokeWidth={4} strokeLinecap="round" opacity={0.5} />
          </g>
        ))}
      </Cam>
    </g>
  );
};

// "those feelings are angry." : the angry stomach and a storm cloud
const S42: React.FC<ShotProps> = ({ t }) => {
  const sh = Math.sin(t * 2.6) * 6 * seg(t, 2, 8);
  return (
    <g>
      <Schematic t={t} id="p4a" />
      <rect width={1920} height={1080} fill="#4A1414" opacity={0.28} />
      <g transform={`translate(${sh} 0)`}>
        <Stomach x={960} y={600} s={1.8} fill="#D9534F" face="angry" />
      </g>
      <g transform={`translate(960 ${240})`} opacity={pop(t, 4, 8)}>
        <path d="M -190 40 C -240 40 -250 -30 -190 -34 C -190 -90 -110 -100 -90 -56 C -64 -108 20 -100 30 -44 C 90 -70 150 -30 132 14 C 180 16 190 60 140 64 L -150 64 Z" fill="#3A3646" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        <path d="M 10 64 L -20 130 L 14 126 L -14 196 L 50 110 L 16 114 L 40 64 Z" fill={GOLD} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      </g>
    </g>
  );
};

// "You lie on the floor of aisle six." : flat on the floor, the sign above
const S43: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p4s43" z={1.18 + 0.06 * clamp(t / len)} y={700}>
    <g transform="translate(960 250) scale(0.8)">
      <path d="M -150 -130 L -150 -40 M 150 -130 L 150 -40" stroke="#8A8F98" strokeWidth={5} />
      <rect x={-200} y={-44} width={400} height={170} rx={16} fill="#2E6AA8" stroke={INK} strokeWidth={6} />
      <text x={-70} y={86} textAnchor="middle" fontFamily={FONT.ui} fontSize={54} fontWeight={800} letterSpacing={4} fill={CREAM}>AISLE</text>
      <text x={110} y={92} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} fill={GOLD}>6</text>
    </g>
    <Shadow x={940} y={1010} rx={330} ry={26} o={0.45} />
    <Pip pose={{ ...P(940, 968, 1.4, { yaw: 0, look: 0, spin: -86, armL: { a: 30, b: 0 }, armR: { a: 30, b: 0 } }), ...faceAt(t, [[0, 'tired']]) }} k={0.62} shadow={0} />
  </StoreWide>
);

// "A kid points at you." : the kid and her mother at the end of the aisle
const S44: React.FC<ShotProps> = ({ t, len }) => {
  const pt = easeOut(seg(t, 4, 12));
  return (
    <StoreWide t={t} id="p4s44" z={1.4 + 0.05 * clamp(t / len)} y={700} x={1000}>
      <Hero look={MOM} pose={{ ...P(1480, groundY(1.35, 975), 1.35, { yaw: -0.4, look: -0.5, ...ARMS }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.7} />
      <Hero look={KID} pose={{ ...P(1240, groundY(1.1, 985), 1.1, { yaw: -0.6, look: -0.8, armL: { a: 14, b: -6 }, armR: { a: 14 + 76 * pt, b: -4 } }), ...faceAt(t, [[0, 'shocked']]) }} rimId="rimSoft" shadow={0.7} />
      <Shadow x={760} y={1010} rx={300} ry={24} o={0.45} />
      <Pip pose={{ ...P(780, 968, 1.2, { yaw: 0, look: 0, spin: -86, armL: { a: 30, b: 0 }, armR: { a: 30, b: 0 } }), ...faceAt(t, [[0, 'tired']]) }} k={0.62} shadow={0} />
    </StoreWide>
  );
};

// "Mommy, is he dead?" : the kid close, Survivron's eye cracks open behind
const S45: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p4s45" x={1100} z={1.9} dim={0.34} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={KID} pose={{ ...close(1180, 470, 3.2, { yaw: -0.25, look: -0.4, ...ARMS, headTilt: 4 }), ...faceAt(t, [[0, 'shocked'], [26, 'worried']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
    <g style={{ filter: 'blur(3px)' }} opacity={0.95}>
      <Pip pose={{ ...close(420, 830, 1.5, { yaw: 0.3, look: 0.3, spin: -10, ...ARMS }), ...faceAt(t, [[0, 'tired'], [20, 'suspicious']]) }} k={0.62} shadow={0} />
    </g>
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S21, S22, S23, S24, S25, S26,
  S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45,
};
