import React from 'react';
import { Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT } from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, StoreWide, Shadow, Chip, BigWord,
  Dunkley, DUNKLEY, INK, GOLD, RED, CREAM, handOf, headOf,
} from '../grocery-common';
import { DayCard, Item, Puff, Sign } from '../grocery-common/extra';

// Grocery full video, part 12: the pet aisle, "Every item", Mr. Dunkley's rule loophole (dog biscuits are technically edible, legally),
// one biscuit, then all of them, Day 29, the candy aisle, one tiny lemon candy, the promise, the empty store, half the lights off.
// Belly k = 1.04 (a touch bigger than p11).

const K = 1.04;
const BISC = '#D9A55F';
const BISC_D = '#A8743A';

// ---------- local props ----------

const Bone: React.FC<{ x: number; y: number; s?: number; rot?: number; c?: string }> = ({ x, y, s = 1, rot = 0, c = BISC }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -70 -14 Q -92 -40 -66 -50 Q -42 -56 -40 -30 L 40 -30 Q 42 -56 66 -50 Q 92 -40 70 -14 Q 92 12 66 22 Q 42 28 40 2 L -40 2 Q -42 28 -66 22 Q -92 12 -70 -14 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -50 -22 Q -60 -38 -50 -42 M 50 -22 Q 60 -38 50 -42" stroke="#FFFFFF" strokeWidth={5} fill="none" opacity={0.35} strokeLinecap="round" />
    <path d="M -36 -4 H 36" stroke={BISC_D} strokeWidth={4} opacity={0.55} strokeLinecap="round" />
  </g>
);

const DogFace: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -50 Q -110 -40 -96 20 Q -76 30 -64 4 Z" fill="#8A5A34" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 70 -50 Q 110 -40 96 20 Q 76 30 64 4 Z" fill="#8A5A34" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <ellipse cx={0} cy={0} rx={74} ry={68} fill="#E3B885" stroke={INK} strokeWidth={7} />
    <ellipse cx={0} cy={26} rx={36} ry={26} fill="#F6E3C8" stroke={INK} strokeWidth={5} />
    <ellipse cx={0} cy={12} rx={14} ry={10} fill={INK} />
    <circle cx={-28} cy={-14} r={8} fill={INK} /><circle cx={28} cy={-14} r={8} fill={INK} />
    <path d="M 0 22 V 36 M -16 40 Q 0 54 16 40" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    <path d="M -12 44 Q 0 76 12 44 Z" fill="#E86A7C" stroke={INK} strokeWidth={4} />
  </g>
);

const BiscuitBox: React.FC<{ x: number; y: number; s?: number; rot?: number; open?: number; empty?: boolean }> = ({ x, y, s = 1, rot = 0, open = 0, empty = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={250} ry={20} fill="#000" opacity={0.34} />
    <path d="M -230 0 L -210 -380 L 210 -380 L 230 0 Z" fill="#3E7CB8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 120 -380 L 210 -380 L 230 0 L 140 0 Z" fill="#000" opacity={0.16} />
    <path d="M -210 -380 L -190 -420 L 190 -420 L 210 -380 Z" fill="#6AA4D6" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-196} y={-350} width={392} height={70} rx={14} fill="#F2C230" stroke={INK} strokeWidth={6} />
    <text y={-303} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fontWeight={800} letterSpacing={1} fill={INK}>DOG BISCUITS</text>
    <DogFace x={0} y={-168} s={1.15} />
    <Bone x={-120} y={-52} s={0.5} rot={-12} /><Bone x={120} y={-52} s={0.5} rot={12} />
    <path d="M -190 -300 Q -200 -160 -190 -20" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.3} />
    {open > 0 ? <path d={`M -210 -380 L ${-250 - 30 * open} ${-440 - 40 * open} L ${-60 - 30 * open} ${-480 - 30 * open} L -20 -420 Z`} fill="#6AA4D6" stroke={INK} strokeWidth={7} strokeLinejoin="round" /> : null}
    {empty ? <ellipse cx={0} cy={-415} rx={150} ry={14} fill="#12202E" /> : null}
  </g>
);

const Rack: React.FC<{ x: number; w: number; top?: number; items?: 'food' | 'toy' | 'bag'; seed?: number; stock?: number[] }> = ({ x, w, top = 150, items = 'bag', seed = 3, stock = [0, 1, 2, 3] }) => (
  <g>
    <rect x={x} y={top} width={w} height={860 - top + 90} fill="#2A323A" stroke={INK} strokeWidth={7} />
    {[top + 150, top + 330, top + 510, top + 690].map((yy, r) => (
      <g key={yy}>
        <rect x={x - 6} y={yy} width={w + 12} height={16} fill="#8E98A0" stroke={INK} strokeWidth={4} />
        {(stock.includes(r) ? Array.from({ length: Math.max(2, Math.floor(w / 100)) }) : []).map((_, i) => {
          const px = x + 18 + i * ((w - 36) / Math.max(2, Math.floor(w / 100)));
          const c = ['#C9473F', '#3E7CB8', '#E9C46A', '#6BAA75'][(i + r + seed) % 4];
          return items === 'toy'
            ? <circle key={i} cx={px + 36} cy={yy - 36} r={32} fill={c} stroke={INK} strokeWidth={5} />
            : <rect key={i} x={px} y={yy - 100 + rnd(seed, i + r) * 24} width={74} height={100 - rnd(seed, i + r) * 24} rx={9} fill={c} stroke={INK} strokeWidth={5} />;
        })}
      </g>
    ))}
    <rect x={x - 8} y={top} width={16} height={860 - top + 90} fill="#8E98A0" stroke={INK} strokeWidth={4} />
    <rect x={x + w - 8} y={top} width={16} height={860 - top + 90} fill="#8E98A0" stroke={INK} strokeWidth={4} />
  </g>
);

const Candy: React.FC<{ x: number; y: number; s?: number; rot?: number; glow?: number; wrapped?: boolean }> = ({ x, y, s = 1, rot = 0, glow = 0, wrapped = true }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 ? <circle r={150} fill="#FFE27A" opacity={0.1 * glow} /> : null}
    {wrapped ? <path d="M -62 -8 L -112 -42 L -112 42 Z M 62 -8 L 112 -42 L 112 42 Z" fill="#F6E27A" stroke={INK} strokeWidth={6} strokeLinejoin="round" /> : null}
    <circle r={64} fill="#F4D33C" stroke={INK} strokeWidth={8} />
    <path d="M -42 -6 A 42 42 0 0 1 22 -42" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
    <path d="M 0 -64 V 64 M -64 0 H 64 M -45 -45 L 45 45 M 45 -45 L -45 45" stroke="#D9B21C" strokeWidth={4} opacity={0.5} />
    <ellipse cx={26} cy={30} rx={28} ry={18} fill="#000" opacity={0.1} />
  </g>
);

const Trophy: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 0.4 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -70 -200 H 70 Q 70 -110 0 -90 Q -70 -110 -70 -200 Z" fill="#F4D33C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -70 -180 Q -120 -180 -110 -140 Q -100 -110 -62 -112 M 70 -180 Q 120 -180 110 -140 Q 100 -110 62 -112" stroke={INK} strokeWidth={8} fill="none" />
    <rect x={-14} y={-92} width={28} height={40} fill="#E9C46A" stroke={INK} strokeWidth={6} />
    <rect x={-56} y={-54} width={112} height={26} rx={6} fill="#C99A2E" stroke={INK} strokeWidth={6} />
  </g>
);

const Sparkles: React.FC<{ x: number; y: number; t: number; n?: number; r?: number; c?: string }> = ({ x, y, t, n = 6, r = 180, c = '#FFF6BE' }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2 + 0.4;
      const k = 0.55 + 0.45 * Math.sin(t * 0.22 + i * 1.7);
      return <path key={i} transform={`translate(${x + Math.cos(a) * r * (0.8 + rnd(41, i) * 0.4)} ${y + Math.sin(a) * r * 0.8}) scale(${0.5 + k})`} d="M 0 -22 Q 3 -3 22 0 Q 3 3 0 22 Q -3 3 -22 0 Q -3 -3 0 -22 Z" fill={c} stroke={INK} strokeWidth={2.5} opacity={0.7 + 0.3 * k} />;
    })}
  </g>
);

const Bubble: React.FC<{ x: number; y: number; t: number; at?: number; text: string[]; size?: number; w?: number; tail?: 'l' | 'r'; s?: number }> = ({ x, y, t, at = 0, text, size = 54, w = 520, tail = 'l', s = 1 }) => {
  const k = pop(t, at, 8);
  if (t < at) return null;
  const h = text.length * size * 1.2 + 46;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.6 + 0.4 * k)})`} opacity={k}>
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={34} fill="#000" opacity={0.25} />
      <path d={tail === 'l' ? `M ${-w / 2 + 70} ${h / 2 - 4} L ${-w / 2 + 20} ${h / 2 + 64} L ${-w / 2 + 130} ${h / 2 - 4} Z` : `M ${w / 2 - 70} ${h / 2 - 4} L ${w / 2 - 20} ${h / 2 + 64} L ${w / 2 - 130} ${h / 2 - 4} Z`} fill={CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={34} fill={CREAM} stroke={INK} strokeWidth={7} />
      <rect x={tail === 'l' ? -w / 2 + 74 : w / 2 - 126} y={h / 2 - 8} width={50} height={14} fill={CREAM} />
      {text.map((l, i) => <text key={i} y={-h / 2 + 24 + size * 1.2 * (i + 0.85)} textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} fill={INK}>{l}</text>)}
    </g>
  );
};

const ThinkRule: React.FC<{ x: number; y: number; t: number; at?: number; s?: number }> = ({ x, y, t, at = 0, s = 1 }) => {
  const k = pop(t, at, 8);
  if (t < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.5 + 0.5 * k)})`} opacity={k}>
      <circle cx={-80} cy={130} r={14} fill={CREAM} stroke={INK} strokeWidth={5} />
      <circle cx={-50} cy={84} r={24} fill={CREAM} stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={-20} rx={170} ry={96} fill={CREAM} stroke={INK} strokeWidth={7} />
      <text y={-14} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={2} fill={RED}>EVERY</text>
      <text y={42} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={2} fill={RED}>ITEM</text>
    </g>
  );
};

const Soul: React.FC<{ x: number; y: number; t: number; at?: number }> = ({ x, y, t, at = 0 }) => {
  const u = seg(t, at, at + 36);
  if (t < at) return null;
  return (
    <g transform={`translate(${x + Math.sin(u * 7) * 22} ${y - u * 260})`} opacity={1 - 0.7 * u}>
      <path d="M -50 40 Q -64 -80 0 -96 Q 64 -80 50 40 Q 38 18 28 46 Q 14 20 0 48 Q -14 20 -28 46 Q -38 18 -50 40 Z" fill="#F4F7FA" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <circle cx={-18} cy={-34} r={7} fill={INK} /><circle cx={18} cy={-34} r={7} fill={INK} />
      <ellipse cx={0} cy={-6} rx={7} ry={10} fill={INK} />
    </g>
  );
};

const RainCloud: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 30 Q -150 30 -140 -10 Q -136 -50 -90 -44 Q -80 -96 -20 -90 Q 30 -120 66 -76 Q 130 -86 134 -28 Q 164 -20 146 30 Z" fill="#8F9CB0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -100 6 Q -60 18 -20 6" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.3} strokeLinecap="round" />
    {Array.from({ length: 7 }).map((_, i) => {
      const u = ((t * 1.4 + i * 9) % 30) / 30;
      return <path key={i} d={`M ${-100 + i * 34} ${50 + u * 150} l -6 22`} stroke="#6AA4D6" strokeWidth={6} strokeLinecap="round" opacity={1 - u * 0.7} />;
    })}
  </g>
);

const Heart: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#E8506A' }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 40 C -90 -20 -50 -90 0 -44 C 50 -90 90 -20 0 40 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);

const Bolt: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 10 -70 L -40 8 L -4 8 L -22 70 L 44 -14 L 6 -14 Z" fill="#6A6FD6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);

const Hand: React.FC<{ x: number; y: number; s?: number; rot?: number; pinch?: number }> = ({ x, y, s = 1, rot = 0, pinch = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-60} y={60} width={120} height={300} rx={40} fill="#E0A82A" stroke={INK} strokeWidth={8} />
    <rect x={-66} y={50} width={132} height={44} rx={14} fill="#C48C1E" stroke={INK} strokeWidth={7} />
    <ellipse cx={0} cy={20} rx={64} ry={58} fill="#FFF3E4" stroke={INK} strokeWidth={8} />
    <path d={`M -40 -20 Q -52 -90 ${-24 + pinch * 16} -${110 - pinch * 14}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M -40 -20 Q -52 -90 ${-24 + pinch * 16} -${110 - pinch * 14}`} stroke="#FFF3E4" strokeWidth={20} fill="none" strokeLinecap="round" />
    <path d={`M 30 -16 Q 54 -80 ${24 - pinch * 16} -${96 - pinch * 14}`} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" />
    <path d={`M 30 -16 Q 54 -80 ${24 - pinch * 16} -${96 - pinch * 14}`} stroke="#FFF3E4" strokeWidth={20} fill="none" strokeLinecap="round" />
  </g>
);

const NoFood: React.FC<{ x: number; y: number; t: number; at: number; icon: 'apple' | 'burger' | 'pizza' | 'fries' }> = ({ x, y, t, at, icon }) => {
  const k = pop(t, at, 8);
  const cross = pop(t, at + 8, 6);
  if (t < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <circle r={140} fill={CREAM} stroke={INK} strokeWidth={8} />
      {icon === 'apple' ? (
        <g><circle cx={0} cy={10} r={70} fill="#C9473F" stroke={INK} strokeWidth={7} /><path d="M 0 -60 Q 6 -96 36 -104" stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" /><ellipse cx={34} cy={-84} rx={26} ry={13} transform="rotate(-24 34 -84)" fill="#6BAA75" stroke={INK} strokeWidth={5} /></g>
      ) : icon === 'burger' ? (
        <g><path d="M -80 -10 Q -80 -80 0 -80 Q 80 -80 80 -10 Z" fill="#D9A55F" stroke={INK} strokeWidth={7} /><rect x={-86} y={-6} width={172} height={22} rx={10} fill="#6BAA75" stroke={INK} strokeWidth={6} /><rect x={-80} y={14} width={160} height={30} rx={12} fill="#7A3E2A" stroke={INK} strokeWidth={6} /><path d="M -80 46 H 80 Q 78 80 0 80 Q -78 80 -80 46 Z" fill="#D9A55F" stroke={INK} strokeWidth={7} /></g>
      ) : icon === 'pizza' ? (
        <g><path d="M -90 -50 Q 0 -100 90 -50 L 0 90 Z" fill="#F2C230" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M -90 -50 Q 0 -100 90 -50" stroke="#D9A55F" strokeWidth={18} fill="none" /><circle cx={-20} cy={-20} r={13} fill="#C0452E" stroke={INK} strokeWidth={4} /><circle cx={26} cy={-6} r={13} fill="#C0452E" stroke={INK} strokeWidth={4} /><circle cx={0} cy={36} r={11} fill="#C0452E" stroke={INK} strokeWidth={4} /></g>
      ) : (
        <g><path d="M -70 -10 L -56 100 H 56 L 70 -10 Z" fill="#C0452E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />{[-44, -18, 8, 34].map((fx, i) => <rect key={i} x={fx} y={-80 + (i % 2) * 14} width={20} height={90} rx={5} fill="#F2C230" stroke={INK} strokeWidth={5} />)}</g>
      )}
      <g opacity={cross}>
        <circle r={140} fill="none" stroke={RED} strokeWidth={22} />
        <path d="M -100 -100 L 100 100" stroke={RED} strokeWidth={22} strokeLinecap="round" />
      </g>
    </g>
  );
};

const Banner: React.FC<{ x: number; y: number; t: number; at?: number; text: string; rot?: number; size?: number; bg?: string; fg?: string }> = ({ x, y, t, at = 0, text, rot = -6, size = 92, bg = RED, fg = '#FFFFFF' }) => {
  const k = pop(t, at, 7);
  if (t < at) return null;
  const w = text.length * size * 0.66 + 80;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.5 - 0.5 * k})`} opacity={k}>
      <rect x={-w / 2 + 8} y={-size * 0.8 + 10} width={w} height={size * 1.5} rx={14} fill="#000" opacity={0.28} />
      <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.5} rx={14} fill={bg} stroke={INK} strokeWidth={8} />
      <text y={size * 0.25} textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} letterSpacing={4} fill={fg}>{text}</text>
    </g>
  );
};

const Zipper: React.FC<{ x: number; y: number; t: number; at?: number; s?: number }> = ({ x, y, t, at = 0, s = 1 }) => {
  const k = pop(t, at, 14);
  if (t < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={Math.min(1, k * 1.4)}>
      <rect x={-130} y={-24} width={260 * k} height={48} rx={24} fill="#8A929C" stroke={INK} strokeWidth={7} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${-120 + i * 20} -20 v 40`} stroke={INK} strokeWidth={4} opacity={i * 20 < 250 * k ? 1 : 0} />)}
      <rect x={-130 + 240 * k} y={-30} width={34} height={60} rx={10} fill={GOLD} stroke={INK} strokeWidth={6} />
    </g>
  );
};

const standing = (x: number, s: number, ground: number, extra: Record<string, unknown> = {}) =>
  P(x, groundY(s, ground), s, { yaw: 0.3, look: 0.4, ...ARMS, ...extra } as any);

const Faint: React.FC<{ id: string; o?: number }> = ({ id, o = 0.3 }) => <Vignette id={id} o={o} />;

/** A pet-aisle backdrop on top of the store: soft store + two side racks of pet stuff, hanging sign. */
const PetBack: React.FC<{ t: number; id: string; dim?: number; z?: number; x?: number; y?: number; blur?: number; sign?: boolean }> = ({ t, id, dim = 0.2, z = 1.6, x = 960, y = 540, blur = 7, sign = false }) => (
  <g>
    <StoreSoft t={t} id={id} dim={dim} z={z} x={x} y={y} blur={blur} />
    {sign ? <Sign x={960} y={120} lines={['PET AISLE']} size={64} w={420} bg="#F6E7B0" /> : null}
  </g>
);

// ---------- shots ----------

// "Then you get to the pet aisle."
const S1: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 360], [len, 800]]);
  return (
    <StoreWide t={t} id="p12s1" z={1.0 + 0.04 * clamp(t / len)} y={580}>
      <path d="M 760 -60 L 760 120 M 1160 -60 L 1160 120" stroke="#8A8F98" strokeWidth={6} />
      <Sign x={960} y={190} lines={['PET AISLE']} size={96} w={620} bg="#F6E7B0" rot={Math.sin(t * 0.1) * 1.2} />
      <Rack x={-60} w={420} items="bag" seed={2} />
      <Rack x={1560} w={420} items="toy" seed={5} />
      <BiscuitBox x={1260} y={1004} s={0.44} />
      <Pip pose={{ ...walkPose(x, t / 3.4, 960, 1.45, { look: 0.5 }, 1), ...faceAt(t, [[0, 'tired'], [30, 'suspicious']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
    </StoreWide>
  );
};

// "You stare at the dog biscuits."
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 10} id="p12b" dim={0.28} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 540, 3.3, { yaw: 0.3, look: 0.9, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [14, 'suspicious']]) }} k={K} shadow={0} />
    </Cam>
    <Faint id="p12s2" o={0.5} />
  </g>
);

// the dog biscuit box on the shelf
const S3: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i3" top="#7A6A5A" edge="#4A3E34">
    <BiscuitBox x={960} y={910} s={1.55} rot={Math.sin(t * 0.15) * 1.2} />
    <Sparkles x={960} y={420} t={t} n={5} r={330} />
  </Item>
);

// "You read the rule again in your head."
const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 30} id="p12c" dim={0.24} />
    <Cam z={1.14 + 0.04 * clamp(t / len)} x={1000} y={560}>
      <Pip pose={{ ...standing(880, 1.9, 1010, { yaw: 0.4, look: 0.5, headTilt: -5 }), ...faceAt(t, [[0, 'neutral'], [16, 'worried']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
      <ThinkRule x={1330} y={330} t={t} at={8} s={1.25} />
    </Cam>
    <Faint id="p12s4" o={0.4} />
  </g>
);

// "Every item."
const S5: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i5" top="#6C5E50" edge="#3E342C">
    <g transform={`translate(960 640) rotate(${-3 + Math.sin(t * 0.1)})`}>
      <rect x={-330} y={-330} width={660} height={640} rx={26} fill="#000" opacity={0.28} transform="translate(14 16)" />
      <rect x={-330} y={-330} width={660} height={640} rx={26} fill={CREAM} stroke={INK} strokeWidth={9} />
      <text y={-230} textAnchor="middle" fontFamily={FONT.ui} fontSize={70} fontWeight={800} letterSpacing={8} fill={INK}>THE RULE</text>
      <path d="M -250 -190 H 250" stroke={INK} strokeWidth={6} />
      <text y={-90} textAnchor="middle" fontFamily={FONT.ui} fontSize={92} fontWeight={800} fill={RED} opacity={pop(t, 2, 8)}>EVERY</text>
      <text y={30} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} fill={RED} opacity={pop(t, 6, 8)}>ITEM</text>
      <path d="M -230 150 H 230" stroke={INK} strokeWidth={5} opacity={0.5} />
      <text y={230} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={4} fill={INK} opacity={pop(t, 12, 8)}>NO EXCEPTIONS</text>
    </g>
  </Item>
);

// "You look at Mr. Dunkley."
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 50} id="p12d" dim={0.22} />
    <Cam z={1.08 + 0.04 * clamp(t / len)} y={600}>
      <Pip pose={{ ...standing(640, 1.9, 1010, { yaw: kf(t, [[0, 0.1], [14, 0.6]]), look: 0.8 }), ...faceAt(t, [[0, 'neutral'], [14, 'suspicious']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
      <Dunkley pose={{ ...standing(1340, 1.9, 1010, { yaw: -0.5, look: -0.7, armR: { a: 20, b: -6 } }), ...faceAt(t, [[0, 'neutral']]) } as any} />
    </Cam>
    <Faint id="p12s6" o={0.35} />
  </g>
);

// "He shakes his head."
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 70} id="p12e" dim={0.3} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Dunkley pose={{ ...close(960, 520, 3.2, { yaw: Math.sin(t * 0.55) * 0.35, look: Math.sin(t * 0.55) * -0.4, ...ARMS, headTilt: Math.sin(t * 0.55) * 4 }), ...faceAt(t, [[0, 'neutral'], [10, 'suspicious']]) } as any} shadow={0} />
    </Cam>
    <Faint id="p12s7" o={0.5} />
  </g>
);

// "Son, we agreed on food only."
const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 90} id="p12f" dim={0.22} />
    <Cam z={1.08 + 0.03 * clamp(t / len)} y={600}>
      <Pip pose={{ ...standing(600, 1.9, 1010, { yaw: 0.5, look: 0.8 }), ...faceAt(t, [[0, 'worried']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
      <Dunkley pose={{ ...standing(1300, 1.9, 1010, { yaw: -0.5, look: -0.6, armR: { a: 70, b: 40 } }), ...faceAt(t, [[0, 'neutral'], [8, 'smug']]) } as any} />
      <Bubble x={1060} y={250} t={t} at={4} text={['SON, WE AGREED:', 'FOOD ONLY.']} size={50} w={560} tail="r" />
    </Cam>
    <Faint id="p12s8" o={0.35} />
  </g>
);

// "You nod."
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 110} id="p12g" dim={0.3} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 560 + Math.sin(t * 0.6) * 22, 3.3, { yaw: 0.05, look: 0, ...ARMS, headTilt: Math.sin(t * 0.6) * 4 }), ...faceAt(t, [[0, 'tired'], [10, 'neutral']]) } as any} k={K} shadow={0} />
    </Cam>
    <Faint id="p12s9" o={0.5} />
  </g>
);

// "Relief floods your body."
const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 130} id="p12h" dim={0.14} />
    <Cam z={1.1 + 0.04 * clamp(t / len)} y={600}>
      <Pip pose={{ ...standing(960, 2.0, 1010, { yaw: 0.1, look: 0, armL: { a: kf(t, [[0, 14], [20, 38]]), b: -6 }, armR: { a: kf(t, [[0, 14], [20, 38]]), b: -6 } }), ...faceAt(t, [[0, 'worried'], [8, 'happy']]) } as any} k={K} wob={Math.sin(t * 0.3) * 0.03} />
      <Sparkles x={960} y={420} t={t} n={8} r={380} c="#BFF2FF" />
      <Puff x={800} y={760} t={t} at={10} c="#FFFFFF" r={120} />
    </Cam>
    <Faint id="p12s10" o={0.3} />
  </g>
);

// "Then he adds,"
const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 150} id="p12j" dim={0.22} />
    <Cam z={1.1 + 0.04 * clamp(t / len)} y={600}>
      <Pip pose={{ ...standing(600, 1.9, 1010, { yaw: 0.5, look: 0.8 }), ...faceAt(t, [[0, 'happy'], [14, 'suspicious']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
      <Dunkley pose={{ ...standing(1300, 1.9, 1010, { yaw: -0.5, look: -0.6, armR: { a: kf(t, [[0, 40], [10, 150]]), b: -20 } }), ...faceAt(t, [[0, 'smug']]) } as any} />
    </Cam>
    <Faint id="p12s11" o={0.35} />
  </g>
);

// "Except the dog biscuits."
const S12: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i12" top="#7A6A5A" edge="#4A3E34">
    <BiscuitBox x={960} y={910} s={1.5} rot={Math.sin(t * 0.2) * 1.2} />
    <Banner x={960} y={420} t={t} at={6} text="EXCEPT" rot={-6} size={104} />
  </Item>
);

// "Those are technically edible."
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 170} id="p12k" dim={0.3} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Dunkley pose={{ ...close(780, 540, 3.1, { yaw: -0.2, look: -0.2, ...ARMS, headTilt: kf(t, [[0, 0], [16, 6]]) }), ...faceAt(t, [[0, 'smug']]) } as any} shadow={0} />
      <Chip x={1330} y={380} t={t - 8} text="TECHNICALLY" size={70} bg={GOLD} rot={-4} />
      <Chip x={1380} y={520} t={t - 16} text="EDIBLE" size={92} bg={CREAM} rot={3} />
    </Cam>
    <Faint id="p12s13" o={0.5} />
  </g>
);

// "For humans, I mean."
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 190} id="p12l" dim={0.3} />
    <Cam z={1.04 + 0.04 * clamp(t / len)}>
      <Dunkley pose={{ ...close(780, 540, 3.1, { yaw: -0.3, look: -0.4, ...ARMS }), ...faceAt(t, [[0, 'smug'], [12, 'oops']]) } as any} shadow={0} />
      <Chip x={1350} y={430} t={t - 6} text="FOR HUMANS," size={66} bg={CREAM} rot={-3} />
      <Chip x={1380} y={560} t={t - 14} text="I MEAN." size={80} bg={GOLD} rot={3} />
    </Cam>
    <Faint id="p12s14" o={0.5} />
  </g>
);

// "Legally."
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i15" top="#6C5E50" edge="#3E342C">
    <g transform={`translate(960 640) rotate(-2)`}>
      <rect x={-340} y={-300} width={680} height={560} rx={22} fill="#000" opacity={0.26} transform="translate(12 14)" />
      <rect x={-340} y={-300} width={680} height={560} rx={22} fill="#F4EEDC" stroke={INK} strokeWidth={8} />
      <text y={-210} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={6} fill={INK}>STORE RULES</text>
      {[-130, -60, 10].map((yy, i) => <path key={i} d={`M -260 ${yy} H ${i === 2 ? 120 : 260}`} stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.28} />)}
      <Banner x={20} y={110} t={t} at={4} text="LEGALLY" rot={-8} size={110} bg="#2E5A9A" />
    </g>
  </Item>
);

// "Your soul leaves your body."
const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 210} id="p12m" dim={0.3} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 640, 3.1, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [6, 'shocked'], [16, 'tired']]) } as any} k={K} shadow={0} />
      <g transform="translate(640 560) scale(2) translate(-640 -560)"><Soul x={640} y={560} t={t} at={6} /></g>
    </Cam>
    <Faint id="p12s16" o={0.5} />
  </g>
);

// "You eat one dog biscuit."
const S17: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i17" top="#7A6A5A" edge="#4A3E34">
    <Hand x={kf(t, [[0, 900], [18, 960]])} y={kf(t, [[0, 420], [18, 360]])} s={1.0} rot={-4} pinch={1} />
    <Bone x={kf(t, [[0, 905], [18, 965]])} y={kf(t, [[0, 360], [18, 300]])} s={1.6} rot={-10} />
    <BiscuitBox x={1520} y={920} s={0.8} open={0.6} rot={4} />
  </Item>
);

// "It tastes like sadness"
const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 230} id="p12n" dim={0.38} />
    <Cam z={1.05 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 600, 3.3, { yaw: 0.05, look: 0, ...ARMS, headTilt: Math.sin(t * 0.9) * 2 }), ...faceAt(t, [[0, 'neutral'], [12, 'worried'], [24, 'tired']]) } as any} k={K} shadow={0} />
      <RainCloud x={960} y={190} t={t} s={1.25} />
      <g opacity={1 - seg(t, 10, 18)}><Bone x={1230} y={760} s={0.9} rot={20} /></g>
    </Cam>
    <Faint id="p12s18" o={0.55} />
  </g>
);

// "and crunchy cardboard."
const S19: React.FC<ShotProps> = ({ t, len }) => {
  const u = seg(t, 4, 28);
  return (
    <Item t={t} len={len} id="p12i19" top="#7A6A5A" edge="#4A3E34">
      <g transform={`translate(960 700)`}>
        <ellipse cx={0} cy={140} rx={280} ry={22} fill="#000" opacity={0.3} />
        <g transform={`translate(${-30 * u} 0) rotate(${-8 * u})`}>
          <Bone x={-80} y={0} s={3.6} />
        </g>
        <g transform={`translate(${30 * u} 0) rotate(${8 * u})`} opacity={u}>
          <g transform="translate(150 0) scale(1.6)"><path d="M -80 -100 L 100 -100 L 120 80 L -70 100 Z" fill="#C9A06A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {[-60, -20, 20, 60].map((cx, i) => <path key={i} d={`M ${cx} -90 Q ${cx + 20} -20 ${cx} 80`} stroke="#A67E48" strokeWidth={7} fill="none" />)}</g>
        </g>
        {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={-150 + rnd(81, i) * 330} cy={-130 + rnd(82, i) * 40 + u * 30} r={7 + rnd(83, i) * 6} fill={i % 2 ? BISC : '#C9A06A'} stroke={INK} strokeWidth={3} opacity={u} />)}
      </g>
      <Chip x={960} y={250} t={t - 10} text="CARDBOARD" size={86} bg={CREAM} rot={-3} />
    </Item>
  );
};

// "You eat all of them."
const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 250} id="p12o" dim={0.28} />
    <Cam z={1.08 + 0.03 * clamp(t / len)} y={620}>
      {[[360, 1000, 0.6, -10], [560, 1030, 0.7, 6], [1400, 1010, 0.62, 12], [1590, 1030, 0.7, -6], [1000, 1040, 0.5, 90]].map(([x, y, s, r], i) => <BiscuitBox key={i} x={x} y={y} s={s} rot={r} open={0.8} empty />)}
      <Pip pose={{ ...standing(960, 1.9, 1010, { yaw: 0.1, look: 0, armR: { a: 70, b: 40 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.5) * 0.03} />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={780 + rnd(91, i) * 360} cy={900 + rnd(92, i) * 100} r={9} fill={BISC} stroke={INK} strokeWidth={3} />)}
    </Cam>
    <Faint id="p12s20" o={0.35} />
  </g>
);

// "You decide never to speak of this again."
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 270} id="p12p" dim={0.3} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 540, 3.3, { yaw: 0.35, look: 0.8, ...ARMS }), ...faceAt(t, [[0, 'tired'], [12, 'suspicious']]) } as any} k={K} shadow={0} />
      <Zipper x={940} y={636} t={t} at={14} s={0.55} />
    </Cam>
    <Faint id="p12s21" o={0.5} />
  </g>
);

// "Day twenty-nine."
const S22: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p12d22" word="DAY" n="29" size={520} />;

// "You've got one shelf left."
const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 290} id="p12q" dim={0.3} />
    <Cam z={1.08 + 0.03 * clamp(t / len)} y={600}>
      <Rack x={1150} w={560} top={220} items="bag" seed={9} stock={[1]} />
      <Pip pose={{ ...standing(640, 1.9, 1010, { yaw: 0.4, look: 0.6, armR: { a: 50, b: 20 } }), ...faceAt(t, [[0, 'tired'], [14, 'worried']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
      <Chip x={1430} y={150} t={t - 8} text="ONE SHELF LEFT" size={56} bg={GOLD} rot={-3} />
    </Cam>
    <Faint id="p12s23" o={0.4} />
  </g>
);

// "The candy aisle."
const S24: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t + 20} id="p12s24" z={1.0 + 0.05 * clamp(t / len)} y={580}>
    <path d="M 760 -60 L 760 120 M 1160 -60 L 1160 120" stroke="#8A8F98" strokeWidth={6} />
    <Sign x={960} y={190} lines={['CANDY AISLE']} size={86} w={680} bg="#F8B6C8" rot={Math.sin(t * 0.1) * 1.2} />
    <Rack x={-60} w={420} items="bag" seed={4} />
    <Rack x={1560} w={420} items="toy" seed={7} />
    <Pip pose={{ ...standing(900, 1.5, 1010, { yaw: 0.2, look: 0.4 }), ...faceAt(t, [[0, 'tired'], [20, 'suspicious']]) } as any} k={K} />
  </StoreWide>
);

// "You look at it with love and hate at the same time."
const S25: React.FC<ShotProps> = ({ t, len }) => {
  const sw = Math.sin(t * 0.18) > 0;
  return (
    <g>
      <PetBack t={t + 310} id="p12r" dim={0.34} />
      <Cam z={1.04 + 0.04 * clamp(t / len)}>
        <Pip pose={{ ...close(960, 560, 3.2, { yaw: 0.05, look: 0.2, ...ARMS }), ...faceAt(t, [[0, 'happy'], [14, 'angry'], [28, 'happy'], [42, 'angry']]) } as any} k={K} shadow={0} />
        <g opacity={pop(t, 2, 8)}><Heart x={520} y={300 + Math.sin(t * 0.2) * 12} s={1.5 + (sw ? 0.2 : 0)} /></g>
        <g opacity={pop(t, 8, 8)}><Bolt x={1400} y={300 + Math.sin(t * 0.2 + 1) * 12} s={1.7 + (sw ? 0 : 0.2)} /></g>
      </Cam>
      <Faint id="p12s25" o={0.5} />
    </g>
  );
};

// "All that's left"
const S26: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i26" top="#7A6A5A" edge="#4A3E34">
    <g>
      <rect x={160} y={300} width={1600} height={330} fill="#2A323A" stroke={INK} strokeWidth={7} />
      <rect x={176} y={316} width={1568} height={286} fill="#12171C" opacity={0.85} />
      <rect x={140} y={610} width={1640} height={30} fill="#8E98A0" stroke={INK} strokeWidth={6} />
      {[0, 1, 2, 3, 4, 5].map((i) => <g key={i}><rect x={250 + i * 250} y={648} width={120} height={46} rx={5} fill={CREAM} stroke={INK} strokeWidth={4} /><path d={`M ${270 + i * 250} 672 H ${350 + i * 250}`} stroke={INK} strokeWidth={5} opacity={0.4} /></g>)}
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${320 + i * 300} 600 q 24 -12 48 0`} stroke="#4B535B" strokeWidth={6} fill="none" opacity={0.8} />)}
      <g opacity={pop(t, 6, 10)}><Chip x={960} y={250} t={t - 6} text="ALL THAT'S LEFT..." size={72} bg={CREAM} rot={-2} /></g>
    </g>
  </Item>
);

// "one tiny lemon candy."
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i27" top="#7A6A5A" edge="#4A3E34">
    <g>
      <rect x={160} y={800} width={1600} height={26} fill="#8E98A0" stroke={INK} strokeWidth={6} />
      <Candy x={960} y={kf(t, [[0, 700], [14, 756]])} s={kf(t, [[0, 0.5], [16, 1.0]])} glow={pop(t, 14, 10)} />
      <Sparkles x={960} y={720} t={t} n={6} r={230} />
      <Chip x={960} y={300} t={t - 8} text="LEMON" size={92} bg="#F4D33C" rot={-3} />
    </g>
  </Item>
);

// "One."
const S28: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p12sc28" />
    <g transform={`translate(960 ${620 + (1 - pop(t, 0, 10)) * 40}) scale(${1.3 - 0.3 * pop(t, 0, 10)})`} opacity={pop(t, 0, 10)}>
      <text textAnchor="middle" fontFamily={FONT.ui} fontSize={620} fontWeight={800} fill={SCH.live}>1</text>
    </g>
    <g opacity={pop(t, 8, 8)}><Candy x={1420} y={300} s={0.9} wrapped /></g>
  </g>
);

// "It sits there all alone, shining like a little yellow trophy."
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i29" top="#5A4E46" edge="#2E2824">
    <g>
      <rect x={160} y={800} width={1600} height={26} fill="#8E98A0" stroke={INK} strokeWidth={6} />
      <Trophy x={960} y={780} s={2.4} o={0.28 + 0.12 * Math.sin(t * 0.12)} />
      <Candy x={960} y={730} s={1.15} glow={0.9 + 0.1 * Math.sin(t * 0.2)} />
      <Sparkles x={960} y={620} t={t} n={9} r={300} />
    </g>
  </Item>
);

// "You pick it up."
const S30: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(seg(t, 2, 16));
  return (
    <g>
      <PetBack t={t + 330} id="p12t" dim={0.34} />
      <Cam z={1.04 + 0.03 * clamp(t / len)}>
        <Pip pose={{ ...close(780, 520, 3.0, { yaw: 0.4, look: 0.9, ...ARMS }), ...faceAt(t, [[0, 'suspicious'], [16, 'worried']]) } as any} k={K} shadow={0} />
        <g transform={`translate(${kf(t, [[0, 1500], [16, 1180]])} ${kf(t, [[0, 880], [16, 640]])}) rotate(${-24 + 10 * u})`}>
          <Hand x={0} y={0} s={0.9} pinch={u} />
        </g>
        <Candy x={kf(t, [[0, 1480], [16, 1160]])} y={kf(t, [[0, 720], [16, 470 + 30 * u]])} s={0.8} glow={0.5} />
      </Cam>
      <Faint id="p12s30" o={0.5} />
    </g>
  );
};

// "You hold it in your fingers."
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p12i31" top="#5A4E46" edge="#2E2824">
    <g>
      <Hand x={960} y={560} s={1.5} rot={0} pinch={1} />
      <Candy x={960} y={380 + Math.sin(t * 0.15) * 4} s={0.95} glow={0.6} />
      <Sparkles x={960} y={380} t={t} n={6} r={230} />
    </g>
  </Item>
);

// "You promise yourself that"
const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 350} id="p12u" dim={0.4} />
    <Cam z={1.02 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 540, 3.4, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [10, 'angry']]) } as any} k={K} shadow={0} />
    </Cam>
    <Faint id="p12s32" o={0.6} />
  </g>
);

// "this is the last time you'll ever"
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p12sc33" />
    <NoFood x={560} y={520} t={t} at={2} icon="apple" />
    <NoFood x={960} y={520} t={t} at={10} icon="burger" />
    <NoFood x={1360} y={520} t={t} at={18} icon="pizza" />
    <text x={960} y={850} textAnchor="middle" fontFamily={FONT.ui} fontSize={78} fontWeight={800} letterSpacing={6} fill={SCH.line} opacity={pop(t, 24, 8)}>LAST TIME. EVER.</text>
  </g>
);

// "look at food again."
const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <PetBack t={t + 370} id="p12v" dim={0.4} />
    <Cam z={1.06 + 0.04 * clamp(t / len)}>
      <Pip pose={{ ...close(780, 560, 3.1, { yaw: 0.25, look: 0.7, ...ARMS }), ...faceAt(t, [[0, 'tired'], [20, 'worried']]) } as any} k={K} shadow={0} />
      <Candy x={1320} y={620} s={0.8} glow={0.5} />
    </Cam>
    <Faint id="p12s34" o={0.55} />
  </g>
);

// "The store is quiet."
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p12s35" z={1.0 + 0.04 * clamp(t / len)} y={580} night>
    <Pip pose={{ ...standing(960, 1.5, 1010, { yaw: 0.1, look: 0 }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={200 + rnd(61, i) * 1500} cy={300 + rnd(62, i) * 500 + ((t * 0.6 + i * 40) % 60)} r={3} fill="#FFFFFF" opacity={0.12} />)}
  </StoreWide>
);

// "The crowd is gone."
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t + 40} id="p12s36" z={1.02 + 0.04 * clamp(t / len)} y={580} night>
    {[300, 640, 1340, 1640].map((x, i) => (
      <g key={i} transform={`translate(${x} ${1000 + (i % 2) * 20}) rotate(${i % 2 ? 8 : -6})`}>
        <ellipse cx={0} cy={4} rx={50} ry={9} fill="#000" opacity={0.3} />
        <rect x={-36} y={-18} width={72} height={20} rx={7} fill="#2A323A" stroke={INK} strokeWidth={4} />
      </g>
    ))}
    {[[480, 1010], [1180, 1020], [1520, 1000]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y}) rotate(${i * 30 - 20})`}><rect x={-22} y={-8} width={44} height={14} rx={4} fill="#E9C46A" stroke={INK} strokeWidth={3} /></g>
    ))}
    <Pip pose={{ ...standing(960, 1.4, 1010, { yaw: -0.2, look: -0.3 }), ...faceAt(t, [[0, 'tired'], [20, 'worried']]) } as any} k={K} />
  </StoreWide>
);

// "Mr. Dunkley turns off half the lights."
const S37: React.FC<ShotProps> = ({ t, len }) => {
  const off = easeOut(seg(t, 32, 52));
  return (
    <g>
      <StoreWide t={t + 60} id="p12s37" z={1.0 + 0.03 * clamp(t / len)} y={580} night>
        <Pip pose={{ ...standing(1060, 1.4, 1010, { yaw: -0.1, look: 0 }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} />
        <Dunkley pose={{ ...standing(420, 1.5, 1010, { yaw: 0.5, look: 0.5, armR: { a: 150, b: -10 } }), ...faceAt(t, [[0, 'neutral']]) } as any} />
      </StoreWide>
      <rect x={960} y={0} width={960} height={1080} fill="#06070E" opacity={0.7 * off} />
      <rect x={0} y={0} width={1920} height={1080} fill="#06070E" opacity={0.2 * off} />
      <Vignette id="p12s37" o={0.5} />
      <rect width={1920} height={1080} fill="#000" opacity={0.4 * seg(t, len - 14, len)} />
    </g>
  );
};

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25,
  S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37,
};
