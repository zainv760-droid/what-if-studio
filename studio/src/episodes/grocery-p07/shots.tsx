import React from 'react';
import {
  Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, StoreWide, InsertStage, Chip,
  ChapterCard, Pharmacy, SCALE, HERO, INK, GOLD, RED, CREAM, headOf,
} from '../grocery-common';
import { LEMON, Heart, Star4 } from '../grocery-p05/shots';

// Grocery full video, part 7: thirsty (two jugs, human sponge), Day nine fat math (3,500 cal per pound, 10,000 cal a day),
// 183 lb, thirty percent done, chapter Six (the kiss): day ten, teeth x3, cologne, two shirts that do not button, the coat in
// summer, Emma arrives, looks him up and down, "You've changed", the cheek kiss, one second, fireworks.
// Belly k: 0.82 (p06 ended at 0.78). Emma wears the pale lemon jacket (LEMON).

const K = 0.82;
const EM_ARMS = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };
const fmt = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------- props ----------

const Jug: React.FC<{ x: number; y: number; s?: number; lvl?: number; rot?: number; t?: number; bubbles?: boolean }> = ({ x, y, s = 1, lvl = 1, rot = 0, t = 0, bubbles = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={104} ry={13} fill="#000" opacity={0.32} />
    <path d="M 72 -140 Q 128 -140 128 -96 L 128 -64 Q 128 -26 72 -26" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M 72 -140 Q 128 -140 128 -96 L 128 -64 Q 128 -26 72 -26" fill="none" stroke="#C7E2F2" strokeWidth={9} strokeLinecap="round" />
    <path d="M -72 -150 Q -72 -184 -26 -190 L -26 -214 L 26 -214 L 26 -190 Q 72 -184 72 -150 L 72 -18 Q 72 0 54 0 L -54 0 Q -72 0 -72 -18 Z" fill="#DCEEF8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {lvl > 0.02 ? <path d={`M -64 -${10 + 150 * lvl} L 64 -${10 + 150 * lvl} L 64 -18 Q 64 -6 52 -6 L -52 -6 Q -64 -6 -64 -18 Z`} fill="#6FBBEA" opacity={0.92} /> : null}
    {lvl > 0.02 ? <path d={`M -64 -${10 + 150 * lvl} Q -32 ${-16 - 150 * lvl + Math.sin(t * 0.5) * 4} 0 -${10 + 150 * lvl} T 64 -${10 + 150 * lvl}`} fill="none" stroke="#FFFFFF" strokeWidth={4} opacity={0.6} /> : null}
    {bubbles ? [0, 1, 2, 3].map((i) => <circle key={i} cx={-30 + i * 22} cy={-30 - ((t * 3 + i * 37) % 120)} r={5 + (i % 2) * 3} fill="#FFFFFF" opacity={0.6} />) : null}
    <rect x={-34} y={-236} width={68} height={28} rx={8} fill="#3E78C2" stroke={INK} strokeWidth={6} />
    <rect x={-48} y={-130} width={96} height={64} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} opacity={0.95} />
    <text y={-88} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fontWeight={800} letterSpacing={2} fill="#2A5E96">WATER</text>
    <path d="M -56 -160 L -56 -40" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
  </g>
);

const Sponge: React.FC<{ x: number; y: number; s?: number; swell?: number }> = ({ x, y, s = 1, swell = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.16 * swell)} ${s * (1 + 0.22 * swell)})`}>
    <ellipse cx={0} cy={6} rx={250} ry={20} fill="#000" opacity={0.34} />
    <rect x={-210} y={-190} width={420} height={190} rx={34} fill="#F2D14B" stroke={INK} strokeWidth={9} />
    <rect x={-210} y={-190} width={420} height={56} rx={28} fill="#6AA454" stroke={INK} strokeWidth={9} />
    {[[-140, -90, 24], [-40, -60, 18], [70, -100, 26], [150, -50, 20], [-90, -20, 14], [20, -22, 16], [120, -140, 12]].map(([a, b, r], i) => (
      <ellipse key={i} cx={a} cy={b} rx={r} ry={r * 0.8} fill="#C79E2A" stroke={INK} strokeWidth={4} />
    ))}
    <path d="M -180 -112 L -120 -112" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
  </g>
);

const Puddle: React.FC<{ x: number; y: number; rx: number }> = ({ x, y, rx }) => (
  <g>
    <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.16} fill="#5FA8DA" stroke={INK} strokeWidth={5} opacity={0.95} />
    <ellipse cx={x - rx * 0.3} cy={y - 4} rx={rx * 0.3} ry={rx * 0.04} fill="#FFFFFF" opacity={0.5} />
  </g>
);

const Tongue: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={230} rx={260} ry={20} fill="#000" opacity={0.3} />
    <path d="M -190 -140 Q -200 120 0 240 Q 200 120 190 -140 Q 0 -190 -190 -140 Z" fill="#E98AA0" stroke={INK} strokeWidth={9} />
    <path d="M 0 -150 L 0 150" stroke="#B8546E" strokeWidth={8} strokeLinecap="round" />
    {Array.from({ length: 70 }).map((_, i) => (
      <circle key={i} cx={-150 + rnd(31, i) * 300} cy={-120 + rnd(32, i) * 320} r={3 + rnd(33, i) * 4} fill="#C9667E" opacity={0.8} />
    ))}
    <path d="M -130 -110 Q -80 -140 -20 -136" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.35} strokeLinecap="round" />
  </g>
);

const Sandpaper: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={230} rx={260} ry={20} fill="#000" opacity={0.3} />
    <rect x={-190} y={-170} width={380} height={400} rx={14} fill="#C9A06A" stroke={INK} strokeWidth={9} />
    {Array.from({ length: 150 }).map((_, i) => (
      <circle key={i} cx={-176 + rnd(41, i) * 352} cy={-156 + rnd(42, i) * 372} r={2.5 + rnd(43, i) * 3.5} fill={['#8A6A3A', '#E0BE86', '#6E5230'][i % 3]} />
    ))}
    <rect x={-190} y={150} width={380} height={80} rx={14} fill="#F6EFE3" stroke={INK} strokeWidth={9} />
    <text y={206} textAnchor="middle" fontFamily={FONT.ui} fontSize={46} fontWeight={800} letterSpacing={4} fill={INK}>GRIT 60</text>
  </g>
);

const Pad: React.FC<{ x: number; y: number; s?: number; rot?: number; lines?: number; t?: number }> = ({ x, y, s = 1, rot = 0, lines = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-100} y={-130} width={200} height={260} rx={10} fill="#FFF6C8" stroke={INK} strokeWidth={7} />
    <rect x={-100} y={-130} width={200} height={34} rx={8} fill="#D9534F" stroke={INK} strokeWidth={7} />
    {Array.from({ length: Math.min(5, Math.ceil(lines)) }).map((_, i) => {
      const w = i === Math.floor(lines) && lines % 1 ? 150 * (lines % 1) : 150;
      return <path key={i} d={`M -75 ${-50 + i * 40} q 20 -16 40 0 t 40 0 t ${Math.max(0, w - 80)} 0`} stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />;
    })}
    <circle cx={60} cy={90 + Math.sin(t * 0.5) * 3} r={7} fill={INK} opacity={0.4} />
  </g>
);

const FatBlock: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={150} ry={14} fill="#000" opacity={0.3} />
    <path d="M -130 0 L -130 -90 L -90 -130 L 130 -130 L 130 -40 L 90 0 Z" fill="#F4E7A8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -130 -90 L 90 -90 L 90 0 M 90 -90 L 130 -130" stroke={INK} strokeWidth={6} fill="none" strokeLinejoin="round" />
    <path d="M 90 -90 L 130 -130 L 130 -40 L 90 0 Z" fill="#D8C676" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <text x={-20} y={-34} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={3} fill="#8A7A30">1 LB</text>
  </g>
);

const Brush: React.FC<{ x: number; y: number; s?: number; rot?: number; foam?: number }> = ({ x, y, s = 1, rot = 0, foam = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={50} rx={300} ry={18} fill="#000" opacity={0.3} />
    <path d="M -300 0 L 170 0" stroke={INK} strokeWidth={46} strokeLinecap="round" />
    <path d="M -300 0 L 170 0" stroke="#3E8C86" strokeWidth={30} strokeLinecap="round" />
    <rect x={150} y={-40} width={130} height={54} rx={14} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${160 + i * 14} -40 l 0 -34`} stroke={['#E8E8F0', '#8FC3E8'][i % 2]} strokeWidth={9} strokeLinecap="round" />)}
    {Array.from({ length: Math.round(foam * 8) }).map((_, i) => <circle key={i} cx={170 + rnd(51, i) * 120} cy={-80 - rnd(52, i) * 50} r={12 + rnd(53, i) * 14} fill="#FFFFFF" stroke={INK} strokeWidth={3} />)}
  </g>
);

const Tally: React.FC<{ x: number; y: number; n: number; t: number }> = ({ x, y, n, t }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${i * 70} -70 L ${i * 70} 70`} stroke={RED} strokeWidth={16} strokeLinecap="round" opacity={i < n ? pop(t, 4 + i * 8, 5) : 0} />
    ))}
  </g>
);

const Cologne: React.FC<{ x: number; y: number; s?: number; spray?: number; t?: number }> = ({ x, y, s = 1, spray = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={170} ry={16} fill="#000" opacity={0.32} />
    <rect x={-120} y={-250} width={240} height={250} rx={26} fill="#7DB8E0" stroke={INK} strokeWidth={9} opacity={0.96} />
    <rect x={-96} y={-150} width={192} height={96} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} />
    <text y={-88} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fontWeight={800} letterSpacing={6} fill={INK}>MUSK</text>
    <rect x={-60} y={-340} width={120} height={90} rx={12} fill={GOLD} stroke={INK} strokeWidth={8} />
    <rect x={-20} y={-376} width={40} height={40} rx={8} fill="#8A929C" stroke={INK} strokeWidth={7} />
    <path d="M -96 -230 L -96 -60" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.45} />
    {spray > 0 ? (
      <g opacity={spray}>
        {Array.from({ length: 9 }).map((_, i) => (
          <circle key={i} cx={-60 - i * 40 - ((t * 4 + i * 20) % 40)} cy={-380 - i * 6 + Math.sin(t * 0.4 + i) * 14} r={22 + i * 8} fill="#E8D8FF" opacity={0.7 - i * 0.06} />
        ))}
      </g>
    ) : null}
  </g>
);

const ShirtFront: React.FC<{ x: number; y: number; s?: number; c?: string; shade?: string; gap?: number; popped?: number; strain?: number; t?: number }> = ({ x, y, s = 1, c = '#F4F4F8', shade = '#C9CDD8', gap = 0, popped = 0, strain = 0, t = 0 }) => {
  const g = gap * 70;
  const tw = Math.sin(t * 2.4) * strain * 3;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={240} rx={250} ry={16} fill="#000" opacity={0.28} />
      {g > 4 ? <rect x={-g} y={-150} width={g * 2} height={380} rx={20} fill={HERO.jacket} stroke={INK} strokeWidth={7} /> : null}
      <path d={`M ${-g} -170 L -110 -190 L -200 -140 L -290 -40 L -230 20 L -190 -20 L -190 230 L ${-g} 230 Z`} fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" transform={`translate(${-tw} 0)`} />
      <path d={`M ${g} -170 L 110 -190 L 200 -140 L 290 -40 L 230 20 L 190 -20 L 190 230 L ${g} 230 Z`} fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" transform={`translate(${tw} 0)`} />
      <path d={`M -190 -20 L -190 230 M 190 -20 L 190 230`} stroke={shade} strokeWidth={14} opacity={0.5} />
      <path d={`M ${-g} -170 L -110 -190 L -70 -120 L ${-g} -90 Z M ${g} -170 L 110 -190 L 70 -120 L ${g} -90 Z`} fill={shade} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {[-40, 30, 100, 170].map((yy, i) => {
        const gone = i < popped;
        return gone ? null : <g key={i}><circle cx={-g + 6} cy={yy} r={13} fill="#F6EFE3" stroke={INK} strokeWidth={5} /><circle cx={g - 6} cy={yy} r={5} fill={INK} opacity={0.5} /></g>;
      })}
      {strain > 0 ? <path d={`M ${-g - 30} -30 l -50 -8 M ${g + 30} -30 l 50 -8 M ${-g - 30} 60 l -50 0 M ${g + 30} 60 l 50 0`} stroke={RED} strokeWidth={8} strokeLinecap="round" opacity={0.7} /> : null}
    </g>
  );
};

const FlyButton: React.FC<{ x: number; y: number; t: number; at: number; dx?: number }> = ({ x, y, t, at, dx = 520 }) => {
  if (t < at) return null;
  const u = (t - at) / 22;
  return (
    <g transform={`translate(${x + dx * u} ${y - 330 * u + 560 * u * u}) rotate(${u * 900})`} opacity={clamp(1.4 - u)}>
      <circle r={16} fill="#F6EFE3" stroke={INK} strokeWidth={5} />
      <circle cx={-4} cy={-4} r={3} fill={INK} /><circle cx={5} cy={4} r={3} fill={INK} />
    </g>
  );
};

const Thermo: React.FC<{ x: number; y: number; s?: number; lvl: number }> = ({ x, y, s = 1, lvl }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={120} ry={14} fill="#000" opacity={0.3} />
    <rect x={-44} y={-520} width={88} height={460} rx={44} fill={CREAM} stroke={INK} strokeWidth={9} />
    <circle cx={0} cy={-18} r={80} fill={CREAM} stroke={INK} strokeWidth={9} />
    <rect x={-22} y={-60 - 420 * lvl} width={44} height={420 * lvl + 40} rx={22} fill={RED} />
    <circle cx={0} cy={-18} r={58} fill={RED} />
    {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M 44 ${-100 - i * 66} l 26 0`} stroke={INK} strokeWidth={6} strokeLinecap="round" />)}
    <path d="M -24 -460 L -24 -120" stroke="#FFFFFF" strokeWidth={8} opacity={0.5} strokeLinecap="round" />
  </g>
);

const Sun: React.FC<{ x: number; y: number; r?: number; t: number }> = ({ x, y, r = 120, t }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 12 }).map((_, i) => (
      <path key={i} d={`M ${Math.cos((i * Math.PI) / 6 + t * 0.02) * (r + 20)} ${Math.sin((i * Math.PI) / 6 + t * 0.02) * (r + 20)} L ${Math.cos((i * Math.PI) / 6 + t * 0.02) * (r + 70)} ${Math.sin((i * Math.PI) / 6 + t * 0.02) * (r + 70)}`} stroke="#F2A33D" strokeWidth={14} strokeLinecap="round" />
    ))}
    <circle r={r} fill="#F6D45A" stroke={INK} strokeWidth={9} />
    <path d={`M ${-r * 0.5} ${-r * 0.35} Q ${-r * 0.2} ${-r * 0.7} ${r * 0.2} ${-r * 0.6}`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
    <circle cx={-r * 0.3} cy={-r * 0.05} r={9} fill={INK} /><circle cx={r * 0.3} cy={-r * 0.05} r={9} fill={INK} />
    <path d={`M ${-r * 0.3} ${r * 0.3} Q 0 ${r * 0.1} ${r * 0.3} ${r * 0.3}`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" />
  </g>
);

const Sweat: React.FC<{ x: number; y: number; t: number; n?: number; s?: number }> = ({ x, y, t, n = 5, s = 1 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const u = ((t * 0.045 + i * 0.37) % 1);
      return (
        <path key={i} transform={`translate(${x + (i - n / 2) * 46 * s} ${y + u * 120 * s - 10}) scale(${s})`} d="M 0 -18 Q 12 0 0 12 Q -12 0 0 -18 Z" fill="#9AD6F5" stroke={INK} strokeWidth={3} opacity={1 - u * 0.6} />
      );
    })}
  </g>
);

const Timer: React.FC<{ x: number; y: number; s?: number; text: string }> = ({ x, y, s = 1, text }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={250} ry={20} fill="#000" opacity={0.34} />
    <rect x={-26} y={-250} width={52} height={50} rx={8} fill="#8A929C" stroke={INK} strokeWidth={7} />
    <rect x={-52} y={-272} width={104} height={30} rx={10} fill="#B8C0CA" stroke={INK} strokeWidth={7} />
    <circle r={230} fill="#C9D0D6" stroke={INK} strokeWidth={10} />
    <circle r={190} fill="#1E2430" stroke={INK} strokeWidth={8} />
    <text y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={116} fontWeight={800} letterSpacing={4} fill="#8FF0B0">{text}</text>
    <text y={-76} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={6} fill={GOLD}>ONE KISS</text>
    <path d="M -130 -110 A 170 170 0 0 1 -40 -176" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.3} />
    <circle cx={150} cy={-160} r={26} fill={RED} stroke={INK} strokeWidth={6} />
  </g>
);

const Burst: React.FC<{ x: number; y: number; t: number; at: number; c: string; r?: number }> = ({ x, y, t, at, c, r = 260 }) => {
  const u = (t - at) / 26;
  if (u < 0 || u > 1.3) return null;
  const k = easeOut(clamp(u));
  return (
    <g transform={`translate(${x} ${y})`} opacity={clamp(1.3 - u)}>
      {Array.from({ length: 16 }).map((_, i) => {
        const a = (i / 16) * Math.PI * 2;
        return (
          <g key={i}>
            <path d={`M ${Math.cos(a) * r * k * 0.55} ${Math.sin(a) * r * k * 0.55} L ${Math.cos(a) * r * k} ${Math.sin(a) * r * k}`} stroke={c} strokeWidth={10} strokeLinecap="round" />
            <circle cx={Math.cos(a) * r * k * 1.08} cy={Math.sin(a) * r * k * 1.08 + u * 40} r={8} fill={i % 2 ? '#FFFFFF' : c} />
          </g>
        );
      })}
      <circle r={30 * (1 - k) + 6} fill="#FFFFFF" />
    </g>
  );
};

const Expert: React.FC<{ x: number; y: number; t: number; i: number }> = ({ x, y, t, i }) => {
  const k = pop(t, 4 + i * 6, 8);
  const nod = Math.sin(t * 0.5 + i) * 6;
  return (
    <g transform={`translate(${x} ${y + (1 - k) * 40}) scale(${0.8 + 0.2 * k})`} opacity={k}>
      <ellipse cx={0} cy={260} rx={140} ry={14} fill="#000" opacity={0.3} />
      <path d="M -120 250 L -110 40 Q 0 0 110 40 L 120 250 Z" fill="#F6F8FB" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -30 28 L 0 120 L 30 28" fill="#6FA8D9" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <g transform={`translate(0 ${nod})`}>
        <circle cx={0} cy={-60} r={78} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <path d="M -78 -76 Q 0 -150 78 -76 Q 40 -112 0 -108 Q -40 -112 -78 -76 Z" fill="#8A8A94" stroke={INK} strokeWidth={5} />
        <circle cx={-28} cy={-58} r={22} fill="none" stroke={INK} strokeWidth={6} /><circle cx={28} cy={-58} r={22} fill="none" stroke={INK} strokeWidth={6} />
        <path d="M -6 -58 L 6 -58" stroke={INK} strokeWidth={5} />
        <circle cx={-28} cy={-58} r={6} fill={INK} /><circle cx={28} cy={-58} r={6} fill={INK} />
        <path d="M -20 -20 Q 0 -6 20 -20" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      </g>
      <g transform={`translate(0 -190) scale(${pop(t, 14 + i * 6, 6)})`}>
        <path d="M -34 0 L -10 26 L 40 -30" stroke="#6AC48A" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </g>
  );
};

const DayCard: React.FC<{ t: number; id: string; n: string }> = ({ t, id, n }) => {
  const k = pop(t, 0, 10);
  return (
    <g>
      <Schematic t={t} id={id} />
      <g transform={`translate(960 ${360 + (1 - k) * 30})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={14} fill={SCH.line}>DAY</text>
      </g>
      <g transform={`translate(960 760) scale(${1.4 - 0.4 * pop(t, 6, 10)})`} opacity={pop(t, 6, 10)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={n.length > 1 ? 340 : 420} fontWeight={800} fill={SCH.live}>{n}</text>
      </g>
    </g>
  );
};

// ---------- shots ----------

// "Your tongue feels like": dry, sand blowing past
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s1" x={960} z={1.8} dim={0.26} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 470, 3.3, { yaw: 0.12, look: 0.2, ...ARMS, headTilt: kf(t, [[0, 0], [30, -4]]) }), ...faceAt(t, [[0, 'worried'], [14, 'scared']]) }} k={K} shadow={0} />
    </Cam>
    {Array.from({ length: 26 }).map((_, i) => (
      <circle key={i} cx={((t * (9 + rnd(61, i) * 10) + rnd(62, i) * 2200) % 2300) - 200} cy={140 + rnd(63, i) * 800 + Math.sin(t * 0.3 + i) * 20} r={3 + rnd(64, i) * 4} fill="#D9B77A" opacity={0.7} />
    ))}
    <Vignette id="p7s1v" o={0.4} />
  </g>
);

// "sandpaper.": the tongue next to a sheet of grit
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s2" top="#6E5A4E" edge="#483A32">
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      <g transform={`translate(0 ${(1 - pop(t, 0, 8)) * 60})`}>
        <Tongue x={620} y={640} s={1.3} />
        <Sandpaper x={1300} y={640} s={1.3} />
      </g>
      <g transform="translate(960 640)" opacity={pop(t, 10, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={200} fontWeight={800} fill={GOLD} stroke={INK} strokeWidth={12} paintOrder="stroke">=</text>
      </g>
    </Cam>
  </InsertStage>
);

// "You drink a gallon": chugging from the jug
const S3: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(960, groundY(1.9, 1020), 1.9, { yaw: -0.4, look: -0.5, ...EM_ARMS, armL: { a: kf(t, [[0, 14], [8, 78]]), b: kf(t, [[0, -6], [8, -30]]) }, headTilt: kf(t, [[0, 0], [10, -9]]) });
  const h = headOf(pose);
  return (
    <g>
      <StoreSoft t={t} id="p7s3" x={960} z={1.5} dim={0.24} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [8, 'tired']]) }} k={K} shadow={0.6} />
        <Jug x={h.x - 215} y={h.y - 4 + Math.sin(t * 0.5) * 4} s={0.95} lvl={kf(t, [[0, 1], [26, 0.7]])} rot={kf(t, [[0, 40], [10, 104]])} t={t} bubbles />
      </Cam>
      <Vignette id="p7s3v" o={0.4} />
    </g>
  );
};

// "of water.": the level drops, bubbles glug
const S4: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s4" top="#6A7A86" edge="#46525C">
    <Cam z={1 + 0.07 * clamp(t / len)} y={620}>
      <Jug x={960} y={850} s={2.5} lvl={kf(t, [[0, 0.9], [len, 0.22]])} t={t} bubbles />
      <Puddle x={960} y={860} rx={kf(t, [[0, 80], [len, 300]])} />
    </Cam>
  </InsertStage>
);

// "Then another.": two empty jugs at his feet, a third one up
const S5: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(1060, groundY(1.5, 960), 1.5, { yaw: -0.4, look: -0.5, ...EM_ARMS, armL: { a: 76, b: -30 }, headTilt: kf(t, [[0, -4], [28, -9]]) });
  const h = headOf(pose);
  return (
    <StoreWide t={t} id="p7s5" z={1.15 + 0.04 * clamp(t / len)} y={620}>
      <Jug x={470} y={960} s={0.85} lvl={0} rot={-8} />
      <Jug x={640} y={985} s={0.85} lvl={0} rot={84} />
      <Pip pose={{ ...pose, ...faceAt(t, [[0, 'tired'], [20, 'tired']]) }} k={K} />
      <Jug x={h.x - 172} y={h.y + 2} s={0.78} lvl={kf(t, [[0, 1], [len, 0.55]])} rot={kf(t, [[0, 60], [8, 104]])} t={t} bubbles />
    </StoreWide>
  );
};

// "You're basically a": side view, the belly sloshes
const S6: React.FC<ShotProps> = ({ t, len }) => {
  const wob = Math.sin(t * 0.7) * 0.07 * (1 - seg(t, 0, 40));
  return (
    <g>
      <StoreSoft t={t} id="p7s6" x={900} z={1.5} dim={0.26} />
      <Cam z={1.05 + 0.04 * clamp(t / len)} y={600}>
        <Pip pose={{ ...P(960, groundY(1.9, 1020), 1.9, { yaw: 0.9, look: 0.8, ...ARMS, tilt: Math.sin(t * 0.7) * 2 }), ...faceAt(t, [[0, 'worried'], [14, 'neutral']]) }} k={K} wob={wob + 0.04} shadow={0.6} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${1130 + i * 40} ${660 - i * 34} q 24 -16 6 -40`} stroke="#6FBBEA" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7 * pop(t, 4 + i * 5, 4)} />)}
      </Cam>
      <Vignette id="p7s6v" o={0.4} />
    </g>
  );
};

// "human sponge.": a sponge drinks a puddle
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s7" top="#6A7A86" edge="#46525C">
    <Cam z={1 + 0.06 * clamp(t / len)} y={640}>
      <Puddle x={960} y={880} rx={kf(t, [[0, 430], [len - 4, 90]])} />
      <Sponge x={960} y={870} s={1.5} swell={easeOut(seg(t, 0, len - 4))} />
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(${1230 + i * 40} ${760 + ((t * 5 + i * 30) % 90)})`} d="M 0 -18 Q 12 0 0 12 Q -12 0 0 -18 Z" fill="#6FBBEA" stroke={INK} strokeWidth={3} opacity={seg(t, 14, 18)} />)}
    </Cam>
  </InsertStage>
);

// "Day nine,"
const S8: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p7d9" n="9" />;

// "do some math.": scribbling on a pad
const S9: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(900, groundY(1.9, 1020), 1.9, { yaw: 0.35, look: 0.6, armL: { a: 14, b: -6 }, armR: { a: 60 + Math.sin(t * 1.1) * 8, b: -50 }, headTilt: Math.sin(t * 0.3) * 3 });
  return (
    <g>
      <StoreSoft t={t} id="p7s9" x={960} z={1.5} dim={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [14, 'suspicious']]) }} k={K} shadow={0.6} />
        <Pad x={1180} y={660} s={1.2} rot={-8} lines={seg(t, 2, 30) * 5} t={t} />
        <g opacity={pop(t, 10, 8)} transform={`translate(1470 ${430 - seg(t, 10, 40) * 30})`}>
          <text fontFamily={FONT.ui} fontSize={120} fontWeight={800} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke">+ − × ÷</text>
        </g>
      </Cam>
      <Vignette id="p7s9v" o={0.4} />
    </g>
  );
};

// "One pound of body fat is about thirty-five hundred calories."
const S10: React.FC<ShotProps> = ({ t }) => {
  const n = easeOut(seg(t, 40, 82)) * 3500;
  return (
    <g>
      <Schematic t={t} id="p7fat" />
      <g transform={`translate(${620} ${600}) scale(${pop(t, 0, 10) * 1.9})`}>
        <FatBlock x={0} y={60} />
      </g>
      <g transform={`translate(960 ${520})`} opacity={pop(t, 14, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={200} fontWeight={800} fill={SCH.line}>=</text>
      </g>
      <g transform={`translate(1370 ${600})`} opacity={pop(t, 26, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={210} fontWeight={800} fill={SCH.live}>{fmt(n)}</text>
        <text y={90} textAnchor="middle" fontFamily={FONT.ui} fontSize={80} fontWeight={800} letterSpacing={10} fill={SCH.line}>CALORIES</text>
      </g>
      <Chip x={960} y={170} t={t - 4} text="1 POUND OF BODY FAT" size={56} bg={GOLD} />
    </g>
  );
};

// "That's the number most experts use."
const S11: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p7exp" />
    <Expert x={560} y={500} t={t} i={0} />
    <Expert x={960} y={520} t={t} i={1} />
    <Expert x={1360} y={500} t={t} i={2} />
    <Chip x={960} y={170} t={t - 2} text="MOST EXPERTS USE 3,500" size={56} bg={GOLD} />
  </g>
);

// "If you eat an extra ten thousand calories a day,"
const S12: React.FC<ShotProps> = ({ t }) => {
  const n = easeOut(seg(t, 8, 52)) * 10000;
  return (
    <g>
      <Schematic t={t} id="p7ten" />
      <g transform="translate(960 540)">
        <text y={-120} textAnchor="middle" fontFamily={FONT.ui} fontSize={90} fontWeight={800} letterSpacing={10} fill={SCH.line} opacity={pop(t, 0, 8)}>EXTRA</text>
        <text y={110} textAnchor="middle" fontFamily={FONT.ui} fontSize={300} fontWeight={800} fill={SCH.live}>+{fmt(n)}</text>
        <text y={230} textAnchor="middle" fontFamily={FONT.ui} fontSize={90} fontWeight={800} letterSpacing={10} fill={SCH.line} opacity={pop(t, 30, 8)}>CALORIES A DAY</text>
      </g>
    </g>
  );
};

// "that's almost three pounds a day.": three fat blocks stack
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s13" top="#6A5A66" edge="#463A46">
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      {[0, 1, 2].map((i) => {
        const k = pop(t, 4 + i * 8, 8);
        return <g key={i} opacity={k}><FatBlock x={960 + (i - 1) * 40} y={800 - i * 130 - (1 - k) * 120} s={1.5} rot={(i - 1) * 3} /></g>;
      })}
      <Chip x={1450} y={560} t={t - 28} text="2.9 LB / DAY" size={60} bg={GOLD} rot={4} />
    </Cam>
  </InsertStage>
);

// "In theory.": one raised brow
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s14" x={980} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(920, 470, 3.3, { yaw: -0.15, look: -0.5, ...ARMS, headTilt: kf(t, [[0, 0], [12, 4]]) }), ...faceAt(t, [[0, 'neutral'], [6, 'suspicious']]) }} k={K} shadow={0} />
    </Cam>
    <Chip x={1440} y={250} t={t - 6} text="IN THEORY" size={64} bg={CREAM} rot={4} />
    <Vignette id="p7s14v" o={0.4} />
  </g>
);

// "Real bodies are messier.": the neat line vs the messy one
const S15: React.FC<ShotProps> = ({ t }) => {
  const u = seg(t, 4, 34);
  const wig = (x: number) => 860 - (x - 240) * 0.34 - Math.sin((x - 240) * 0.02) * 80 - Math.sin((x - 240) * 0.07) * 46 + (x > 1000 ? Math.sin(x * 0.11) * 30 : 0);
  const pts = Array.from({ length: 60 }).map((_, i) => 240 + (i / 59) * 1440).filter((x) => x <= 240 + 1440 * u);
  return (
    <g>
      <Schematic t={t} id="p7gr" />
      <path d="M 240 180 L 240 900 L 1700 900" stroke={SCH.line} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M 240 840 L ${240 + 1440 * u} ${840 - 560 * u}`} stroke={SCH.line} strokeWidth={9} strokeDasharray="26 18" fill="none" strokeLinecap="round" />
      {pts.length > 1 ? <path d={`M ${pts.map((x) => `${x} ${wig(x) - 20 * ((x - 240) / 1440) * 6 + 40}`).join(' L ')}`} stroke={RED} strokeWidth={11} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : null}
      <Chip x={620} y={250} t={t - 10} text="THEORY" size={50} bg={CREAM} />
      <Chip x={1380} y={760} t={t - 24} text="REAL BODY" size={50} bg={GOLD} rot={-3} />
    </g>
  );
};

// "But the scale doesn't care.": the scale, flat and unbothered
const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={2.35 + 0.15 * clamp(t / len)} x={928} y={420}>
    <Pharmacy t={t} id="p7s16" read={t < 14 ? '...' : '- _ -'} />
  </Cam>
);

// "One hundred eighty-three pounds."
const S17: React.FC<ShotProps> = ({ t, len }) => {
  const n = 171 + Math.round(easeOut(seg(t, 4, 40)) * 12);
  return (
    <Cam z={2.35 + 0.2 * clamp(t / len)} x={928} y={420}>
      <Pharmacy t={t} id="p7s17" read={`${n} LB`} />
    </Cam>
  );
};

// "You're not worried.": steps off the scale, thumbs up
const S18: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, SCALE.x], [10, SCALE.x], [26, SCALE.x + 190]]);
  const pose = P(x, groundY(1.15, kf(t, [[0, SCALE.y + 8], [10, SCALE.y + 8], [26, 930]])), 1.15, { yaw: 0.3, look: 0.6, armL: { a: 14, b: -6 }, armR: { a: kf(t, [[0, 14], [12, 125]]), b: -8 }, handR: 'open', squash: Math.max(0, 0.06 - t * 0.01) });
  return (
    <Cam z={1.7 + 0.05 * clamp(t / len)} y={700} x={900}>
      <Pharmacy t={t} id="p7s18" read="183 LB">
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [10, 'happy']]) }} k={K} />
      </Pharmacy>
    </Cam>
  );
};

// "You're thirty percent done.": progress bar
const S19: React.FC<ShotProps> = ({ t }) => {
  const u = easeOut(seg(t, 2, 34));
  return (
    <g>
      <Schematic t={t} id="p7pr" />
      <g transform="translate(960 440)">
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={380} fontWeight={800} fill={SCH.live}>{Math.round(30 * u)}%</text>
      </g>
      <rect x={260} y={640} width={1400} height={120} rx={60} fill="#1E2430" stroke={INK} strokeWidth={8} />
      <rect x={272} y={652} width={Math.max(0, 1376 * 0.3 * u)} height={96} rx={48} fill={GOLD} />
      {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <path key={i} d={`M ${260 + i * 140} 650 L ${260 + i * 140} 750`} stroke={SCH.line} strokeWidth={4} opacity={0.35} />)}
      <Chip x={960} y={880} t={t - 22} text="DONE" size={56} bg={GOLD} />
    </g>
  );
};

// "Six: the kiss."
const S20: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p7c"
    n="6"
    title="THE KISS"
    icons={(
      <g transform="scale(1.8) translate(0 -10)">
        <Heart x={-120} y={30} s={0.5} />
        <Heart x={0} y={20} s={0.7} c="#D9534F" />
        <Heart x={120} y={30} s={0.5} />
      </g>
    )}
  />
);

// "Day ten."
const S21: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p7d10" n="10" />;

// "The second reward.": a golden ticket
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s22" top="#5A4A5E" edge="#3A2E40">
    <Cam z={1 + 0.06 * clamp(t / len)} y={600}>
      <g transform={`translate(960 600) rotate(${-6 + Math.sin(t * 0.2) * 2}) scale(${0.7 + 0.3 * pop(t, 0, 10)})`}>
        <ellipse cx={0} cy={250} rx={420} ry={22} fill="#000" opacity={0.34} />
        <path d="M -400 -200 L 400 -200 Q 360 -90 400 0 Q 360 110 400 200 L -400 200 Q -360 110 -400 0 Q -360 -90 -400 -200 Z" fill={GOLD} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M -340 -150 L 340 -150 M -340 150 L 340 150" stroke="#B88A2A" strokeWidth={6} strokeDasharray="14 12" />
        <text y={-60} textAnchor="middle" fontFamily={FONT.ui} fontSize={90} fontWeight={800} letterSpacing={8} fill={INK}>REWARD</text>
        <text y={80} textAnchor="middle" fontFamily={FONT.ui} fontSize={170} fontWeight={800} fill="#B8352F" stroke={INK} strokeWidth={6} paintOrder="stroke">#2</text>
        <Heart x={290} y={120} s={0.9} c="#D9534F" />
      </g>
      <Star4 x={640} y={300} r={34 * pop(t, 8, 6)} o={0.9} />
      <Star4 x={1340} y={820} r={26 * pop(t, 16, 6)} o={0.9} />
    </Cam>
  </InsertStage>
);

// "You've been thinking about it": daydream, hearts
const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s23" x={960} z={1.5} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Pip pose={{ ...P(900, groundY(1.9, 1020), 1.9, { yaw: 0.15, look: 0.4, ...ARMS, headTilt: Math.sin(t * 0.12) * 5 }), ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0.6} />
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={clamp(seg(t, 4 + i * 8, 14 + i * 8))} transform={`translate(0 ${-((t - i * 8) * 2.2) % 220})`}>
          <Heart x={1180 + i * 70 + Math.sin(t * 0.2 + i) * 20} y={380 + i * 20} s={0.5 + i * 0.12} />
        </g>
      ))}
    </Cam>
    <Vignette id="p7s23v" o={0.4} />
  </g>
);

// "for five days.": days 5 to 9 crossed off, day ten waiting
const S24: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p7cal" />
    <g transform="translate(960 560)">
      <rect x={-430} y={-300} width={860} height={600} rx={24} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
      <rect x={-430} y={-300} width={860} height={92} rx={24} fill="#D9534F" stroke={INK} strokeWidth={6} />
      <text x={0} y={-238} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={4} fill={CREAM}>30 DAYS</text>
      {Array.from({ length: 30 }).map((_, i) => {
        const c = i % 6;
        const r = Math.floor(i / 6);
        const old = i < 4;
        const now = i >= 4 && i < 9;
        const ten = i === 9;
        return (
          <g key={i}>
            <rect x={-360 + c * 122} y={-160 + r * 82} width={96} height={62} rx={10} fill={old || now ? '#C9CDD4' : ten ? GOLD : '#FFFFFF'} stroke={INK} strokeWidth={ten ? 7 : 4} />
            <text x={-312 + c * 122} y={-118 + r * 82} textAnchor="middle" fontFamily={FONT.ui} fontSize={28} fontWeight={700} fill={INK} opacity={old || now ? 0.4 : 1}>{i + 1}</text>
            {old || now ? <path d={`M ${-346 + c * 122} ${-150 + r * 82} L ${-278 + c * 122} ${-98 + r * 82} M ${-278 + c * 122} ${-150 + r * 82} L ${-346 + c * 122} ${-98 + r * 82}`} stroke={RED} strokeWidth={7} strokeLinecap="round" opacity={old ? 1 : pop(t, 1 + (i - 4) * 3, 4)} /> : null}
            {ten ? <g opacity={pop(t, 18, 6)}><Heart x={-312 + c * 122 + 30} y={-130 + r * 82} s={0.2} c="#D9534F" /></g> : null}
          </g>
        );
      })}
    </g>
  </g>
);

// "You brushed your teeth": foam, the first tally
const S25: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s25" top="#7A8C98" edge="#4E5E68">
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      <Brush x={880} y={760} s={1.5} rot={Math.sin(t * 0.8) * 3} foam={0.4 + 0.6 * seg(t, 0, 30)} />
      <Tally x={1480} y={420} n={1} t={t} />
    </Cam>
  </InsertStage>
);

// "three times.": the mirror, third round
const S26: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(900, groundY(1.9, 1020), 1.9, { yaw: 0.55, look: 0.7, ...ARMS, armR: { a: 62 + Math.sin(t * 1.3) * 6, b: -70 }, headTilt: Math.sin(t * 0.8) * 2 });
  const h = headOf(pose);
  return (
    <g>
      <StoreSoft t={t} id="p7s26" x={960} z={1.5} dim={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <ellipse cx={1300} cy={400} rx={150} ry={200} fill="#DCE8EF" stroke={INK} strokeWidth={10} opacity={0.9} />
        <ellipse cx={1300} cy={400} rx={118} ry={168} fill="#B9D0E0" opacity={0.7} />
        <path d="M 1240 300 L 1280 250 M 1260 340 L 1330 260" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [12, 'happy']]) }} k={K} shadow={0.6} />
        <g transform={`translate(${h.x + 62 + Math.sin(t * 1.3) * 10} ${h.y + 46}) rotate(-20) scale(0.28)`}>
          <Brush x={0} y={0} foam={1} />
        </g>
      </Cam>
      <Chip x={1500} y={850} t={t - 6} text="x3" size={64} bg={GOLD} rot={4} />
      <Vignette id="p7s26v" o={0.4} />
    </g>
  );
};

// "You put on cologne.": the cloud
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s27" top="#6A5A66" edge="#463A46">
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      <Cologne x={1100} y={860} s={1.7} spray={pop(t, 6, 6)} t={t} />
      <Star4 x={520} y={380} r={30 * pop(t, 14, 6)} o={0.9} />
      <Star4 x={640} y={520} r={20 * pop(t, 20, 6)} o={0.9} />
    </Cam>
  </InsertStage>
);

// "You put on your best shirt.": holding up the white shirt
const S28: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(960, groundY(1.9, 1020), 1.9, { yaw: 0, look: 0, armL: { a: 56, b: -70 }, armR: { a: 56, b: -70 }, headTilt: kf(t, [[0, -3], [30, 3]]) });
  return (
    <g>
      <StoreSoft t={t} id="p7s28" x={960} z={1.5} dim={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0.6} />
        <ShirtFront x={960} y={640} s={0.62} t={t} />
      </Cam>
      <Vignette id="p7s28v" o={0.4} />
    </g>
  );
};

// "It does not button.": the gap, a button flies
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s29" top="#6A5A66" edge="#463A46">
    <Cam z={1 + 0.05 * clamp(t / len)} y={620}>
      <ShirtFront x={960} y={700} s={1.9} gap={kf(t, [[0, 0.1], [20, 0.5], [30, 0.9]])} strain={seg(t, 4, 18)} popped={t >= 24 ? 1 : 0} t={t} />
      <FlyButton x={900} y={560} t={t} at={24} dx={-480} />
    </Cam>
  </InsertStage>
);

// "You put on your second-best shirt.": the blue one
const S30: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(960, groundY(1.9, 1020), 1.9, { yaw: 0, look: 0, armL: { a: 56, b: -70 }, armR: { a: 56, b: -70 }, headTilt: kf(t, [[0, 3], [40, -3]]) });
  return (
    <g>
      <StoreSoft t={t} id="p7s30" x={960} z={1.5} dim={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [26, 'worried']]) }} k={K} shadow={0.6} />
        <ShirtFront x={960} y={640} s={0.62} c="#7FB0E0" shade="#4E80B4" t={t} />
      </Cam>
      <Vignette id="p7s30v" o={0.4} />
    </g>
  );
};

// "It does not button either.": two buttons give up
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s31" top="#6A5A66" edge="#463A46">
    <Cam z={1 + 0.05 * clamp(t / len)} y={620}>
      <ShirtFront x={960} y={700} s={1.9} c="#7FB0E0" shade="#4E80B4" gap={kf(t, [[0, 0.1], [22, 0.6], [34, 1]])} strain={seg(t, 4, 22)} popped={t >= 28 ? 2 : t >= 22 ? 1 : 0} t={t} />
      <FlyButton x={880} y={540} t={t} at={22} dx={-520} />
      <FlyButton x={1040} y={620} t={t} at={28} dx={480} />
    </Cam>
  </InsertStage>
);

// "You wear a jacket in the middle": the coat, sweating
const S32: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(960, groundY(1.9, 1020), 1.9, { yaw: 0.1, look: 0.2, ...ARMS, headTilt: Math.sin(t * 0.2) * 3 });
  const h = headOf(pose);
  return (
    <g>
      <StoreSoft t={t} id="p7s32" x={960} z={1.5} dim={0.18} />
      <rect width={1920} height={1080} fill="#F29A4A" opacity={0.12} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [16, 'tired']]) }} k={K} shadow={0.6} />
        <Sweat x={h.x} y={h.y - 20} t={t} n={6} s={1.3} />
      </Cam>
      <Vignette id="p7s32v" o={0.45} />
    </g>
  );
};

// "of summer.": thermometer and a grinning sun
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s33" x={960} z={1.6} dim={0.3} />
    <rect width={1920} height={1080} fill="#F29A4A" opacity={0.14} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={560}>
      <Sun x={1320} y={330} r={130} t={t} />
      <Thermo x={640} y={960} s={1.5} lvl={kf(t, [[0, 0.4], [18, 0.98]])} />
      <Chip x={1320} y={650} t={t - 8} text="SUMMER" size={72} bg={GOLD} rot={-4} />
    </Cam>
    <Vignette id="p7s33v" o={0.4} />
  </g>
);

// "Emma arrives.": through the store, lemon jacket
const S34: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p7s34" z={1.1 + 0.03 * clamp(t / len)} y={620}>
    <Pip pose={{ ...P(1380, groundY(1.35, 960), 1.35, { yaw: -0.5, look: -0.7, ...ARMS }), ...faceAt(t, [[0, 'happy'], [20, 'suspicious']]) }} k={K} />
    <Hero look={LEMON} pose={{ ...walkPose(kf(t, [[0, 240], [37, 820]]), t / 3.3, 940, 1.3, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral'], [20, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
  </StoreWide>
);

// "She stops.": over his shoulder, she halts
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s35" x={1000} z={1.6} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(1080, groundY(1.9, 1020), 1.9, { yaw: -0.3, look: -0.6, ...EM_ARMS, squash: Math.max(0, 0.07 - t * 0.012) }), ...faceAt(t, [[0, 'neutral'], [10, 'suspicious']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
    <g style={{ filter: 'blur(6px)' }}>
      <Pip pose={{ ...close(300, 660, 3.4, { yaw: 0, look: 0, back: true, ...ARMS }) }} k={0} shadow={0} />
    </g>
    <Vignette id="p7s35v" o={0.45} />
  </g>
);

// "She looks you up and": the eyes go up
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s36" x={960} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)} y={kf(t, [[0, 600], [len, 480]])}>
      <Hero look={LEMON} pose={{ ...close(960, 520, 3.2, { yaw: 0.05, look: 0, ...EM_ARMS, headTilt: kf(t, [[0, 6], [len, -6]]) }), ...faceAt(t, [[0, 'suspicious']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
    <Vignette id="p7s36v" o={0.4} />
  </g>
);

// "down.": a scan line sweeps up and down his body
const S37: React.FC<ShotProps> = ({ t, len }) => {
  const sy = kf(t, [[0, 960], [9, 330], [len, 980]]);
  return (
    <g>
      <StoreSoft t={t} id="p7s37" x={960} z={1.5} dim={0.26} />
      <Cam z={1 + 0.04 * clamp(t / len)} y={580}>
        <Pip pose={{ ...P(960, groundY(1.9, 1020), 1.9, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'worried']]) }} k={K} shadow={0.6} />
        <rect x={560} y={sy - 6} width={800} height={12} rx={6} fill="#8FF0B0" opacity={0.75} />
        <rect x={560} y={sy - 40} width={800} height={34} fill="#8FF0B0" opacity={0.12} />
        <Sweat x={960} y={330} t={t} n={4} s={1.1} />
      </Cam>
      <Vignette id="p7s37v" o={0.4} />
    </g>
  );
};

// "You've changed, she says.": Emma, one brow, half a smile
const S38: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s38" x={960} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(940, 470, 3.2, { yaw: 0.1, look: 0.3, ...EM_ARMS, headTilt: kf(t, [[0, -4], [30, 2], [len, -2]]) }), ...faceAt(t, [[0, 'suspicious'], [30, 'smug']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
    <Vignette id="p7s38v" o={0.4} />
  </g>
);

// "Love does that,": smug
const S39: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s39" x={900} z={1.8} dim={0.28} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 480, 3.3, { yaw: 0.1, look: 0.3, ...ARMS, headTilt: kf(t, [[0, -3], [40, 3]]) }), ...faceAt(t, [[0, 'smug'], [34, 'suspicious']]) }} k={K} shadow={0} />
    </Cam>
    <Vignette id="p7s39v" o={0.4} />
  </g>
);

// "wheezing slightly.": puffs of breath, tired eyes
const S40: React.FC<ShotProps> = ({ t, len }) => {
  const sq = Math.sin(t * 0.9) * 0.03;
  return (
    <g>
      <StoreSoft t={t} id="p7s40" x={900} z={1.8} dim={0.28} />
      <Cam z={1 + 0.06 * clamp(t / len)}>
        <Pip pose={{ ...close(880, 480, 3.3, { yaw: 0.2, look: 0.4, ...ARMS, squash: sq }), ...faceAt(t, [[0, 'tired']]) }} k={K} shadow={0} />
        {[0, 1, 2].map((i) => {
          const u = ((t * 0.05 + i * 0.33) % 1);
          return <circle key={i} cx={1040 + u * 160} cy={640 - u * 50 + i * 12} r={22 + u * 34} fill="#FFFFFF" opacity={0.7 * (1 - u)} />;
        })}
      </Cam>
      <Chip x={1450} y={300} t={t - 4} text="hff... hff..." size={44} bg={CREAM} rot={4} />
      <Vignette id="p7s40v" o={0.4} />
    </g>
  );
};

// "She leans in.": side view, two figures
const S41: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p7s41" z={1.55 + 0.05 * clamp(t / len)} x={1000} y={640}>
    <Pip pose={{ ...P(1120, groundY(1.45, 960), 1.45, { yaw: -0.85, look: -0.9, ...ARMS }), ...faceAt(t, [[0, 'worried'], [14, 'happy']]) }} k={K} />
    <Hero look={LEMON} pose={{ ...P(kf(t, [[0, 640], [len, 760]]), groundY(1.45, 960), 1.45, { yaw: 0.85, look: 0.9, ...EM_ARMS, tilt: kf(t, [[0, 0], [len, 12]]) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
  </StoreWide>
);

// "She kisses you on the cheek.": hearts
const S42: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p7s42" x={960} z={1.9} dim={0.3} />
    <Cam z={1.05 + 0.04 * clamp(t / len)}>
      <Pip pose={{ ...close(1010, 480, 3.3, { yaw: -0.3, look: -0.5, ...ARMS, headTilt: kf(t, [[0, 0], [14, 5]]) }), ...faceAt(t, [[0, 'neutral'], [16, 'happy']]) }} k={K} shadow={0} />
      <Hero look={LEMON} pose={{ ...close(kf(t, [[0, 400], [14, 640]]), 500, 3.0, { yaw: 0.55, look: 0.7, ...EM_ARMS, headTilt: -6 }), ...faceAt(t, [[0, 'neutral'], [14, 'happy']]) }} rimId="rimSoft" shadow={0} />
      <g opacity={seg(t, 16, 22)}>
        <circle cx={800} cy={620} r={26} fill="#E98AA8" opacity={0.7} />
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-seg(t, 16 + i * 4, 40) * 80})`}><Heart x={820 + i * 70} y={440 - i * 20} s={0.5 + i * 0.1} /></g>)}
      </g>
    </Cam>
    <Vignette id="p7s42v" o={0.4} />
  </g>
);

// "It lasts one second.": the timer
const S43: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p7s43" top="#6A5A66" edge="#463A46">
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      <Timer x={960} y={660} s={1.1} text={t < 16 ? '00:00' : t < 34 ? '00:01' : '00:01'} />
      <g opacity={seg(t, 34, 38)}>
        <Chip x={1450} y={330} t={t - 34} text="THAT'S IT" size={56} bg={GOLD} rot={5} />
      </g>
    </Cam>
  </InsertStage>
);

// "It feels like fireworks.": the aisle lights up
const S44: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p7s44" z={1.05 + 0.05 * clamp(t / len)} y={600}>
    <rect x={-200} y={-200} width={2320} height={1480} fill="#0E1436" opacity={0.5} />
    <Burst x={620} y={300} t={t} at={2} c="#E9C46A" />
    <Burst x={1320} y={260} t={t} at={10} c="#E98AA8" r={300} />
    <Burst x={960} y={420} t={t} at={18} c="#8FC3E8" r={340} />
    <Burst x={1560} y={440} t={t} at={28} c="#8FF0B0" r={240} />
    <Burst x={380} y={500} t={t} at={34} c="#F29A4A" r={240} />
    <Pip pose={{ ...P(960, groundY(1.5, 960), 1.5, { yaw: 0.05, look: 0, ...ARMS, squash: Math.sin(t * 0.4) * 0.02 }), ...faceAt(t, [[0, 'shocked'], [10, 'happy']]) }} k={K} />
  </StoreWide>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22,
  S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44,
};
