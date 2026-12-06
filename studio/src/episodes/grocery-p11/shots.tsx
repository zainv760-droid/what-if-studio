import React from 'react';
import { Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT } from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, StoreWide, Shadow, Chip, BigWord,
  ChapterCard, Pharmacy, SCALE, DUNKLEY, DOCTOR, INK, GOLD, RED, CREAM, handOf, headOf,
} from '../grocery-common';
import { DayCard, Item, Puff, Sign } from '../grocery-common/extra';
import { Entrance } from '../grocery-p09/shots';

// Grocery full video, part 11: "But why?", rice again, the hot-dog fact (76 in 10 minutes, 2021), "you live in aisle nine",
// 26 days, three aisles to go, the scale goes 194 -> 220 -> 240 -> Error, chapter Nine (the last aisles, days 27-29),
// spices / oil / pickles / hot sauce / baby food, forty jars of mashed carrots, "a hug from a ghost". Belly k = 1.0.

const K = 1.0;
const EATER = { ...DUNKLEY, jacket: '#3E6FA3', jacketShade: '#2F5580', accent: GOLD, hair: '#3A3A44' };

// ---------- local props ----------

const Think: React.FC<{ x: number; y: number; t: number; at?: number; text?: string; s?: number }> = ({ x, y, t, at = 0, text = '?', s = 1 }) => {
  const k = pop(t, at, 8);
  if (t < at) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.5 + 0.5 * k)})`} opacity={k}>
      <circle cx={-70} cy={120} r={14} fill={CREAM} stroke={INK} strokeWidth={5} />
      <circle cx={-46} cy={74} r={22} fill={CREAM} stroke={INK} strokeWidth={5} />
      <ellipse cx={0} cy={-20} rx={110} ry={84} fill={CREAM} stroke={INK} strokeWidth={7} />
      <text y={36} textAnchor="middle" fontFamily={FONT.ui} fontSize={text.length > 1 ? 70 : 130} fontWeight={800} fill={INK}>{text}</text>
    </g>
  );
};

const RiceBag: React.FC<{ x: number; y: number; s?: number; tilt?: number; t?: number }> = ({ x, y, s = 1, tilt = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={20} fill="#000" opacity={0.34} />
    <path d="M -190 0 Q -210 -200 -170 -380 Q 0 -420 170 -380 Q 210 -200 190 0 Z" fill="#E8DCC0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 60 -400 Q 170 -380 190 0 L 70 0 Q 110 -200 60 -400 Z" fill="#000" opacity={0.12} />
    <path d="M -170 -380 L -150 -420 L -90 -392 L -40 -428 L 20 -394 L 80 -426 L 130 -396 L 170 -380" fill="#F2EBD8" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-120} y={-290} width={240} height={150} rx={14} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
    <text y={-216} textAnchor="middle" fontFamily={FONT.ui} fontSize={78} fontWeight={800} letterSpacing={5} fill="#2E5A34">RICE</text>
    <text y={-158} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fontWeight={800} letterSpacing={4} fill={INK}>50 LB</text>
  </g>
);

const Bowl: React.FC<{ x: number; y: number; s?: number; fill?: number }> = ({ x, y, s = 1, fill = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={8} rx={190} ry={16} fill="#000" opacity={0.32} />
    <path d="M -180 -90 Q -170 10 0 14 Q 170 10 180 -90 Z" fill="#DCE4EA" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={0} cy={-90} rx={180} ry={26} fill="#C9D3DA" stroke={INK} strokeWidth={7} />
    <path d={`M -160 -90 Q 0 ${-90 - 120 * fill} 160 -90 Z`} fill="#F6F0E0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {Array.from({ length: 22 }).map((_, i) => <ellipse key={i} cx={-130 + rnd(31, i) * 260} cy={-92 - rnd(32, i) * 90 * fill} rx={8} ry={4} transform={`rotate(${rnd(33, i) * 100 - 50} 0 0)`} fill="#FFFFFF" stroke="#CFC6AE" strokeWidth={1.5} />)}
    <path d="M -150 -70 Q -140 -20 -70 -4" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.6} />
  </g>
);

const HotDog: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-84} y={-14} width={168} height={46} rx={23} fill="#E0A862" stroke={INK} strokeWidth={5} />
    <rect x={-92} y={-30} width={184} height={30} rx={15} fill="#C0452E" stroke={INK} strokeWidth={5} />
    <path d="M -66 -17 q 14 -14 28 0 t 28 0 t 28 0 t 28 0 t 28 0" stroke="#F2C230" strokeWidth={7} fill="none" strokeLinecap="round" />
    <rect x={-80} y={4} width={160} height={12} rx={6} fill="#F2CD8E" opacity={0.7} />
    <rect x={-84} y={-14} width={168} height={46} rx={23} fill="none" stroke={INK} strokeWidth={5} />
  </g>
);

const Clock: React.FC<{ x: number; y: number; s?: number; text: string; sweep?: number; label?: string }> = ({ x, y, s = 1, text, sweep = 0, label = 'TEN MINUTES' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={250} ry={20} fill="#000" opacity={0.34} />
    <rect x={-26} y={-250} width={52} height={50} rx={8} fill="#8A929C" stroke={INK} strokeWidth={7} />
    <rect x={-52} y={-272} width={104} height={30} rx={10} fill="#B8C0CA" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={0} r={230} fill="#C9D0D6" stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={0} r={190} fill="#1E2430" stroke={INK} strokeWidth={8} />
    <text y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={4} fill="#8FF0B0">{text}</text>
    <text y={-76} textAnchor="middle" fontFamily={FONT.ui} fontSize={32} fontWeight={800} letterSpacing={6} fill={GOLD}>{label}</text>
    <path d={`M 0 -190 A 190 190 0 ${sweep > 0.5 ? 1 : 0} 1 ${Math.sin(sweep * Math.PI * 2) * 190} ${-Math.cos(sweep * Math.PI * 2) * 190}`} stroke={RED} strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M -130 -110 A 170 170 0 0 1 -40 -176" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.3} />
    <circle cx={150} cy={-160} r={26} fill={RED} stroke={INK} strokeWidth={6} />
  </g>
);

const Jar: React.FC<{ x: number; y: number; s?: number; c: string; lid?: string; label?: string; fg?: string; tall?: number }> = ({ x, y, s = 1, c, lid = '#C9D0D6', label = '', fg = INK, tall = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={96} ry={11} fill="#000" opacity={0.3} />
    <path d={`M -80 ${-210 * tall} L -80 -8 Q 0 14 80 -8 L 80 ${-210 * tall} Z`} fill={c} fillOpacity={0.92} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d={`M 34 ${-196 * tall} L 80 ${-210 * tall} L 80 -8 L 34 0 Z`} fill="#000" opacity={0.16} />
    <rect x={-88} y={-248 * tall} width={176} height={44 * tall + 8} rx={10} fill={lid} stroke={INK} strokeWidth={7} />
    <rect x={-62} y={-150 * tall} width={124} height={76} rx={8} fill={CREAM} stroke={INK} strokeWidth={4.5} />
    <text y={-98 * tall + (tall - 1) * 40} textAnchor="middle" fontFamily={FONT.ui} fontSize={Math.min(34, 166 / Math.max(1, label.length))} fontWeight={800} letterSpacing={1} fill={fg}>{label}</text>
    <path d={`M -64 ${-190 * tall} L -64 -30`} stroke="#FFFFFF" strokeWidth={7} opacity={0.4} strokeLinecap="round" />
  </g>
);

const OilBottle: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={13} fill="#000" opacity={0.32} />
    <path d="M -52 -370 L -52 -300 Q -112 -270 -112 -200 L -112 -10 Q 0 14 112 -10 L 112 -200 Q 112 -270 52 -300 L 52 -370 Z" fill="#E8C23A" fillOpacity={0.95} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 56 -210 L 112 -200 L 112 -10 L 56 0 Z" fill="#000" opacity={0.14} />
    <rect x={-60} y={-410} width={120} height={50} rx={10} fill="#D9534F" stroke={INK} strokeWidth={7} />
    <rect x={-84} y={-210} width={168} height={110} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />
    <text y={-142} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={1} fill="#8A5A10">COOKING</text>
    <text y={-104} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={3} fill="#8A5A10">OIL</text>
    <path d="M -90 -250 Q -100 -150 -88 -50" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.45} />
  </g>
);

const HotSauce: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={96} ry={11} fill="#000" opacity={0.32} />
    <path d="M -22 -340 L -22 -270 Q -86 -240 -86 -170 L -86 -10 Q 0 12 86 -10 L 86 -170 Q 86 -240 22 -270 L 22 -340 Z" fill="#C3302A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 44 -190 L 86 -170 L 86 -10 L 44 0 Z" fill="#000" opacity={0.2} />
    <rect x={-30} y={-382} width={60} height={50} rx={8} fill="#F2C230" stroke={INK} strokeWidth={7} />
    <rect x={-66} y={-190} width={132} height={110} rx={10} fill="#F2C230" stroke={INK} strokeWidth={5} />
    <text y={-144} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fontWeight={800} letterSpacing={2} fill={INK}>HOT</text>
    <g transform="translate(0 -92) scale(0.5)"><path d="M 0 0 C -30 -36 -6 -60 0 -88 C 18 -60 36 -36 0 0 Z" fill={RED} stroke={INK} strokeWidth={5} /></g>
    <path d="M -66 -250 Q -72 -150 -62 -50" stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.4} />
    {[0, 1, 2].map((i) => {
      const u = ((t * 0.9 + i * 14) % 40) / 40;
      return <path key={i} d={`M ${-30 + i * 30} ${-400 - u * 110} q 10 -22 0 -44`} stroke="#FF7A3A" strokeWidth={7} fill="none" strokeLinecap="round" opacity={t > 0 ? 1 - u : 0} />;
    })}
  </g>
);

const BabyJar: React.FC<{ x: number; y: number; s?: number; c?: string; spoon?: boolean }> = ({ x, y, s = 1, c = '#E98A3C', spoon = false }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={56} ry={7} fill="#000" opacity={0.3} />
    <path d="M -46 -112 L -46 -6 Q 0 10 46 -6 L 46 -112 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-52} y={-140} width={104} height={32} rx={8} fill="#6AAFD6" stroke={INK} strokeWidth={5} />
    <rect x={-36} y={-92} width={72} height={64} rx={8} fill={CREAM} stroke={INK} strokeWidth={3.5} />
    <circle cy={-66} r={18} fill="#FBE3C8" stroke={INK} strokeWidth={3} />
    <circle cx={-6} cy={-70} r={2.4} fill={INK} /><circle cx={6} cy={-70} r={2.4} fill={INK} />
    <path d="M -5 -60 q 5 4 10 0" stroke={INK} strokeWidth={2.4} fill="none" strokeLinecap="round" />
    <path d="M 0 -84 q 6 -8 0 -12" stroke={INK} strokeWidth={2.4} fill="none" />
    <path d="M -36 -100 L -36 -16" stroke="#FFFFFF" strokeWidth={5} opacity={0.4} strokeLinecap="round" />
    {spoon ? <g><path d="M 60 -150 L 120 -300" stroke={INK} strokeWidth={14} strokeLinecap="round" /><path d="M 60 -150 L 120 -300" stroke="#E8EEF2" strokeWidth={7} strokeLinecap="round" /><ellipse cx={46} cy={-132} rx={26} ry={16} transform="rotate(-28 46 -132)" fill="#E8EEF2" stroke={INK} strokeWidth={5} /></g> : null}
  </g>
);

const Flag: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 0 -150" stroke={INK} strokeWidth={9} strokeLinecap="round" />
    <path d={`M 4 -146 Q ${40 + Math.sin(t * 0.3) * 8} ${-170 + Math.sin(t * 0.3) * 6} 84 ${-150 + Math.sin(t * 0.3 + 1) * 5} L 78 -100 Q 40 ${-82 + Math.sin(t * 0.3 + 2) * 6} 4 -100 Z`} fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

const Ghost: React.FC<{ x: number; y: number; s?: number; t: number; hug?: number }> = ({ x, y, s = 1, t, hug = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t * 0.12) * 10}) scale(${s})`} opacity={0.94}>
    <path d="M -110 60 Q -126 -150 0 -170 Q 126 -150 110 60 Q 90 30 74 70 Q 56 34 36 74 Q 18 38 0 76 Q -18 38 -36 74 Q -56 34 -74 70 Q -90 30 -110 60 Z" fill="#F4F7FA" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 56 -120 Q 110 -80 104 20" stroke="#C9D3DA" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.7} />
    <circle cx={-34} cy={-70} r={14} fill={INK} /><circle cx={34} cy={-70} r={14} fill={INK} />
    <ellipse cx={0} cy={-26} rx={14} ry={20} fill={INK} />
    <path d={`M -104 -10 Q ${-170 - 20 * hug} ${40 - 10 * hug} ${-200 + 20 * hug} 150`} stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" />
    <path d={`M -104 -10 Q ${-170 - 20 * hug} ${40 - 10 * hug} ${-200 + 20 * hug} 150`} stroke="#F4F7FA" strokeWidth={24} fill="none" strokeLinecap="round" />
    <path d={`M 104 -10 Q ${170 + 20 * hug} ${40 - 10 * hug} ${200 - 20 * hug} 150`} stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" />
    <path d={`M 104 -10 Q ${170 + 20 * hug} ${40 - 10 * hug} ${200 - 20 * hug} 150`} stroke="#F4F7FA" strokeWidth={24} fill="none" strokeLinecap="round" />
  </g>
);

/** A near rack of nearly empty metal shelves (side foreground). */
const BareRack: React.FC<{ x: number; w?: number; jars?: number; seed?: number }> = ({ x, w = 420, jars = 3, seed = 1 }) => (
  <g>
    <rect x={x} y={150} width={w} height={800} fill="#2A323A" stroke={INK} strokeWidth={7} />
    {[300, 470, 640, 810].map((yy, r) => (
      <g key={yy}>
        <rect x={x - 6} y={yy} width={w + 12} height={16} fill="#8E98A0" stroke={INK} strokeWidth={4} />
        <rect x={x + 10} y={yy - 70} width={w - 20} height={68} fill="#1A2026" opacity={0.7} />
        {r < jars ? <g><rect x={x + 60 + rnd(seed, r) * (w - 190)} y={yy - 62} width={46} height={62} rx={7} fill={['#C9473F', '#8FA6B9', '#E9C46A'][r % 3]} stroke={INK} strokeWidth={4} /></g> : null}
      </g>
    ))}
    <rect x={x - 8} y={150} width={16} height={800} fill="#8E98A0" stroke={INK} strokeWidth={4} />
    <rect x={x + w - 8} y={150} width={16} height={800} fill="#8E98A0" stroke={INK} strokeWidth={4} />
    <ellipse cx={x + w / 2} cy={956} rx={w * 0.6} ry={20} fill="#000" opacity={0.36} />
  </g>
);

const MiniBelly: React.FC<{ pose: { x: number; y: number; scale: number }; c: string; k?: number }> = ({ pose, c, k = 1 }) => (
  <g>
    <ellipse cx={pose.x + 16 * pose.scale} cy={pose.y - 22 * pose.scale} rx={52 * pose.scale * k} ry={40 * pose.scale * k} fill={c} stroke={INK} strokeWidth={5} />
    <path d={`M ${pose.x + 6 * pose.scale} ${pose.y - 8 * pose.scale} q 24 18 48 0`} stroke={INK} strokeWidth={3} fill="none" opacity={0.4} />
  </g>
);

const Faint: React.FC<{ id: string; o?: number }> = ({ id, o = 0.3 }) => <Vignette id={id} o={o} />;

const Grains: React.FC<{ x: number; y: number; n?: number; r?: number; seed?: number }> = ({ x, y, n = 8, r = 90, seed = 5 }) => (
  <g>{Array.from({ length: n }).map((_, i) => <ellipse key={i} cx={x + (rnd(seed, i) - 0.5) * r} cy={y + (rnd(seed + 1, i) - 0.5) * r * 0.8} rx={9} ry={5} transform={`rotate(${rnd(seed + 2, i) * 160} ${x} ${y})`} fill="#FFFFFF" stroke={INK} strokeWidth={2} />)}</g>
);

const standing = (x: number, s: number, ground: number, extra: Record<string, unknown> = {}) =>
  P(x, groundY(s, ground), s, { yaw: 0.3, look: 0.4, ...ARMS, ...extra } as any);

// ---------- shots ----------

// "But why?"
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p11a" dim={0.28} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.3, { yaw: 0.08, look: -0.2, ...ARMS }), ...faceAt(t, [[0, 'tired'], [14, 'worried']]) }} k={K} shadow={0} />
    </Cam>
    <Faint id="p11s1" o={0.5} />
  </g>
);

// "You think about it."
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 20} id="p11b" dim={0.22} />
    <Cam z={1.2 + 0.04 * clamp(t / len)} x={1000} y={560}>
      <Pip pose={{ ...standing(900, 1.9, 1010, { yaw: 0.45, look: 0.8, headTilt: -6 }), ...faceAt(t, [[0, 'tired'], [20, 'suspicious']]) }} k={K} wob={Math.sin(t * 0.2) * 0.02} />
      <Think x={1150} y={360} t={t} at={10} s={1.4} />
    </Cam>
    <Faint id="p11s2" o={0.4} />
  </g>
);

// "You eat another bag of rice."
const S3: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p11i3" top="#7A6A5A" edge="#4A3E34">
    <RiceBag x={760} y={880} s={1.4} tilt={-14 - 5 * Math.sin(t * 0.2)} />
    <Bowl x={1270} y={880} s={1.15} fill={0.15 + 0.7 * easeOut(seg(t, 4, 40))} />
    {Array.from({ length: 22 }).map((_, i) => {
      const u = ((t * 1.1 + i * 7) % 44) / 44;
      return <ellipse key={i} cx={830 + 440 * u + (rnd(21, i) - 0.5) * 26} cy={300 + 520 * u * u + (rnd(23, i) - 0.5) * 20} rx={9} ry={5} transform={`rotate(${rnd(22, i) * 120} 960 600)`} fill="#FFFFFF" stroke={INK} strokeWidth={2.5} />;
    })}
  </Item>
);

// "You hate rice now" setup: the face
const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 40} id="p11c" dim={0.3} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.5, { yaw: -0.1, look: 0.3, ...ARMS }), ...faceAt(t, [[0, 'tired'], [20, 'suspicious']]) }} k={K} shadow={0} />
      <Grains x={900} y={640} n={6} r={80} seed={7} /><Grains x={1040} y={600} n={4} r={60} seed={9} />
    </Cam>
    <Faint id="p11s4" o={0.5} />
  </g>
);

// "You're not sure of anything except that you hate rice now."
const S5: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p11i5" top="#7A6A5A" edge="#4A3E34">
    <RiceBag x={960} y={890} s={1.5} tilt={Math.sin(t * 0.4) * 2} />
    <g opacity={pop(t, 6, 6)} transform={`translate(960 600) scale(${0.7 + 0.3 * pop(t, 6, 8)})`}>
      <path d="M -190 -190 L 190 190 M 190 -190 L -190 190" stroke={RED} strokeWidth={46} strokeLinecap="round" />
      <path d="M -190 -190 L 190 190 M 190 -190 L -190 190" stroke="#FF8A7A" strokeWidth={18} strokeLinecap="round" opacity={0.6} />
    </g>
  </Item>
);

// "Here's a fun fact to keep you company."
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 60} id="p11d" dim={0.2} />
    <Cam z={1.1 + 0.04 * clamp(t / len)} y={620}>
      <Pip pose={{ ...standing(860, 1.9, 1010, { yaw: 0.35, look: 0.5 }), ...faceAt(t, [[0, 'tired'], [14, 'smug']]) }} k={K} />
      <g opacity={pop(t, 12, 6)} transform={`translate(1180 360) scale(${0.6 + 0.4 * pop(t, 12, 8)})`}>
        <circle r={70} fill="#FFE27A" stroke={INK} strokeWidth={7} /><path d="M -26 56 H 26 M -20 72 H 20 M -30 24 Q -50 -20 -30 -40 Q 0 -70 30 -40 Q 50 -20 30 24 Z" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
        <path d="M -90 -90 L -130 -120 M 90 -90 L 130 -120 M 0 -100 L 0 -150" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
      </g>
      <Chip x={1180} y={520} t={t - 18} text="FUN FACT" size={52} bg={GOLD} rot={-3} />
    </Cam>
    <Faint id="p11s6" o={0.35} />
  </g>
);

// "In twenty twenty-one"
const S7: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p11d7" word="IN" n="2021" size={420} />;

// "a competitive eater ate seventy-six hot dogs in" : the hot dogs pile up
const S8: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.min(76, Math.floor(76 * easeOut(seg(t, 3, len - 8))));
  return (
    <Item t={t} len={len} id="p11i8" top="#8A6A4E" edge="#5E4634">
      {Array.from({ length: n }).map((_, i) => {
        const c = i % 8, r = Math.floor(i / 8);
        return <HotDog key={i} x={290 + c * 190} y={330 + r * 56} s={0.95} rot={(rnd(41, i) - 0.5) * 6} />;
      })}
      <g transform="translate(1660 220)">
        <rect x={-150} y={-90} width={300} height={170} rx={24} fill="#14101E" stroke={INK} strokeWidth={8} opacity={0.92} />
        <text y={44} textAnchor="middle" fontFamily={FONT.ui} fontSize={140} fontWeight={800} fill={GOLD}>{n}</text>
      </g>
    </Item>
  );
};

// "ten minutes."
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p11i9" top="#6E5E52" edge="#463A32">
    <Clock x={960} y={600} s={1.25} text="10:00" sweep={clamp(t / 20) * 0.1} />
  </Item>
);

// "That's real."
const S10: React.FC<ShotProps> = ({ t }) => {
  const u = easeOut(seg(t, 2, 14));
  return (
    <g>
      <Schematic t={t} id="p11sc10" />
      <path d={`M 640 560 L 860 760 L 1300 300`} stroke="#8FF0B0" strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1200" strokeDashoffset={1200 * (1 - u)} />
      <text x={960} y={940} textAnchor="middle" fontFamily={FONT.ui} fontSize={90} fontWeight={800} letterSpacing={14} fill={SCH.line} opacity={pop(t, 10, 6)}>REAL</text>
    </g>
  );
};

// "Seventy-six."
const S11: React.FC<ShotProps> = ({ t }) => {
  const k = pop(t, 0, 8);
  return (
    <g>
      <Schematic t={t} id="p11sc11" />
      <g transform={`translate(960 ${620}) scale(${1.4 - 0.4 * k})`} opacity={k}>
        <text y={-60} textAnchor="middle" fontFamily={FONT.ui} fontSize={560} fontWeight={800} fill={SCH.live}>76</text>
      </g>
      <g transform="translate(960 840)" opacity={pop(t, 8, 6)}><HotDog x={0} y={0} s={2.4} /></g>
    </g>
  );
};

// "In ten minutes."
const S12: React.FC<ShotProps> = ({ t, len }) => {
  const sec = Math.round(600 * (1 - easeOut(seg(t, 4, len - 4))));
  const mm = String(Math.floor(sec / 60)).padStart(2, '0');
  const ss = String(sec % 60).padStart(2, '0');
  return (
    <Item t={t} len={len} id="p11i12" top="#6E5E52" edge="#463A32">
      <Clock x={960} y={600} s={1.25} text={`${mm}:${ss}`} sweep={easeOut(seg(t, 4, len - 4))} />
    </Item>
  );
};

// "And then he went home."
const S13: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 980], [len, 1560]]);
  const pose = walkPose(x, t / 3.6, 930, 1.35, { look: 0.7 }, 1);
  return (
    <g>
      <Entrance id="p11e13" />
      <Cam z={1.04 + 0.03 * clamp(t / len)} y={620}>
        <Hero look={EATER} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) } as any} rimId="rimSoft" />
        <MiniBelly pose={pose as any} c="#E8EEF2" />
        <g opacity={pop(t, 4, 6)}><HotDog x={handOf(pose as any, 'R').x + 14} y={handOf(pose as any, 'R').y + 6} s={0.4} rot={-14} /></g>
      </Cam>
      <Vignette id="p11s13" o={0.3} />
    </g>
  );
};

// "You don't get to go home."
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Entrance id="p11e14" blur={5} />
    <rect x={-100} y={-100} width={2120} height={1280} fill="#14101E" opacity={0.28} />
    <Cam z={1.08 + 0.05 * clamp(t / len)} y={620}>
      <Pip pose={{ ...P(840, groundY(2.0, 1050), 2.0, { yaw: 0, back: true, look: 0, ...ARMS } as any), ...faceAt(t, [[0, 'tired']]) }} k={K} wob={Math.sin(t * 0.2) * 0.015} />
    </Cam>
    <Vignette id="p11s14" o={0.5} />
  </g>
);

// "You live in aisle nine."
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p11s15" z={1.0 + 0.05 * clamp(t / len)} y={580}>
    <path d="M 760 -60 L 760 150 M 1160 -60 L 1160 150" stroke="#8A8F98" strokeWidth={6} />
    <Sign x={960} y={200} lines={['AISLE 9']} size={96} w={560} bg="#F6E7B0" rot={Math.sin(t * 0.1) * 1.2} />
    <g transform="translate(1260 1000)">
      <Shadow x={0} y={4} rx={230} ry={26} />
      <path d="M -210 0 Q -150 -80 0 -84 Q 150 -80 210 0 Z" fill="#7A3E3A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -160 -20 H 170" stroke="#9A5A52" strokeWidth={6} />
      <ellipse cx={-120} cy={-52} rx={70} ry={34} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
      <g transform="translate(150 -60)"><rect x={-26} y={-74} width={52} height={74} rx={10} fill="#C9D0D6" stroke={INK} strokeWidth={5} /><path d="M -18 -74 Q 0 -110 18 -74" fill="none" stroke={INK} strokeWidth={5} /><rect x={-16} y={-62} width={32} height={42} rx={8} fill="#FFE27A" opacity={0.85} /></g>
    </g>
    <Pip pose={{ ...standing(700, 1.5, 1010, { yaw: 0.5, look: 0.6 }), ...faceAt(t, [[0, 'tired']]) }} k={K} />
  </StoreWide>
);

// "You've been eating for twenty-six days."
const S16: React.FC<ShotProps> = ({ t }) => {
  const n = Math.min(26, Math.floor(seg(t, 4, 52) * 26.99));
  return (
    <g>
      <Schematic t={t} id="p11sc16" />
      <text x={960} y={230} textAnchor="middle" fontFamily={FONT.ui} fontSize={150} fontWeight={800} letterSpacing={10} fill={SCH.live}>{n} DAYS</text>
      {Array.from({ length: 26 }).map((_, i) => {
        const c = i % 13, r = Math.floor(i / 13);
        const x = 140 + c * 130, y = 420 + r * 190;
        return (
          <g key={i}>
            <rect x={x} y={y} width={112} height={112} rx={12} fill="#1E2430" stroke={SCH.line} strokeWidth={5} />
            <text x={x + 56} y={y + 78} textAnchor="middle" fontFamily={FONT.ui} fontSize={46} fontWeight={800} fill={SCH.line} opacity={0.6}>{i + 1}</text>
            {i < n ? <path d={`M ${x + 14} ${y + 14} L ${x + 98} ${y + 98} M ${x + 98} ${y + 14} L ${x + 14} ${y + 98}`} stroke={RED} strokeWidth={13} strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </g>
  );
};

// "And you've still got three aisles to go."
const S17: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p11sc17" />
    <text x={960} y={190} textAnchor="middle" fontFamily={FONT.ui} fontSize={96} fontWeight={800} letterSpacing={12} fill={SCH.line}>FAIRMART AISLES</text>
    {Array.from({ length: 11 }).map((_, i) => {
      const x = 150 + i * 150;
      const left = i >= 8;
      const lit = left ? pop(t, 8 + (i - 8) * 5, 8) : 0;
      return (
        <g key={i}>
          <rect x={x} y={330} width={104} height={500} rx={12} fill={left ? '#3A3220' : '#1E2430'} stroke={left ? GOLD : SCH.line} strokeWidth={left ? 8 : 4} opacity={left ? 1 : 0.7} />
          {left ? <rect x={x + 8} y={338} width={88} height={484} rx={8} fill={GOLD} opacity={0.2 + 0.35 * lit} /> : null}
          <text x={x + 52} y={920} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} fill={left ? GOLD : SCH.line} opacity={left ? 1 : 0.5}>{i + 1}</text>
          {!left ? <path d={`M ${x + 14} 400 L ${x + 90} 760 M ${x + 90} 400 L ${x + 14} 760`} stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={0.7} /> : null}
        </g>
      );
    })}
    <g opacity={pop(t, 22, 8)} transform="translate(1440 250)"><Chip x={0} y={0} t={t - 22} text="3 TO GO" size={54} bg={GOLD} /></g>
  </g>
);

// scale helpers
const OnScale: React.FC<{ t: number; id: string; read: string; color?: string; face?: string; z?: number; x?: number; y?: number; dy?: number }> = ({ t, id, read, color, face = 'tired', z = 1.7, x = 900, y = 700, dy = 0 }) => (
  <Cam z={z} x={x} y={y}>
    <Pharmacy t={t} id={id} read={read} readColor={color}>
      <Pip pose={{ ...P(SCALE.x, groundY(1.15, SCALE.y + 8) + dy, 1.15, { yaw: 0.3, look: 0.6, ...ARMS } as any), ...faceAt(t, [[0, face as any]]) }} k={K} wob={Math.sin(t * 0.7) * 0.02} />
    </Pharmacy>
  </Cam>
);

// "One hundred ninety-four pounds"
const S18: React.FC<ShotProps> = ({ t, len }) => <OnScale t={t} id="p11s18" read="194 LB" z={1.6 + 0.05 * clamp(t / len)} y={600} />;

// "becomes two hundred twenty."
const S19: React.FC<ShotProps> = ({ t, len }) => {
  const n = 194 + Math.round(easeOut(seg(t, 6, 36)) * 26);
  return <Cam z={2.35 + 0.12 * clamp(t / len)} x={928} y={420}><Pharmacy t={t} id="p11s19" read={`${n} LB`} /></Cam>;
};

// "Then two hundred forty."
const S20: React.FC<ShotProps> = ({ t, len }) => {
  const n = 220 + Math.round(easeOut(seg(t, 4, 28)) * 20);
  return <Cam z={2.4 + 0.12 * clamp(t / len)} x={928} y={420}><Pharmacy t={t} id="p11s20" read={`${n} LB`} /></Cam>;
};

// "The scale stops counting."
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <OnScale t={t} id="p11s21" read={Math.floor(t / 5) % 2 ? '240 LB' : '24- LB'} face={t > 18 ? 'scared' : 'tired'} z={1.6 + 0.05 * clamp(t / len)} y={600} dy={Math.sin(t * 1.4) * 2} />
);

// "It just says, Error."
const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sh = t > 8 ? Math.sin(t * 1.9) * 6 * clamp(1 - (t - 8) / 30) : 0;
  return (
    <g transform={`translate(${sh} 0)`}>
      <Cam z={2.4 + 0.1 * clamp(t / len)} x={928} y={420}><Pharmacy t={t} id="p11s22" read={t < 8 ? '240 LB' : 'ERROR'} readColor={t < 8 ? '#8FF0B0' : '#FF6A5A'} /></Cam>
    </g>
  );
};

// "Even the scale gives up on you."
const S23: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, SCALE.x], [10, SCALE.x], [28, SCALE.x - 210]]);
  const pose = P(x, groundY(1.15, kf(t, [[0, SCALE.y + 8], [10, SCALE.y + 8], [28, 930]])), 1.15, { yaw: -0.3, look: -0.6, ...ARMS } as any);
  return (
    <Cam z={1.3 + 0.04 * clamp(t / len)} y={500} x={900}>
      <Pharmacy t={t} id="p11s23" read="ERROR" readColor="#FF6A5A">
        <Flag x={SCALE.x + 170} y={SCALE.y - 535} t={t} s={1.2} />
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [24, 'tired']]) }} k={K} />
      </Pharmacy>
    </Cam>
  );
};

// "Even the scale."
const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 90} id="p11f" dim={0.3} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.4, { yaw: 0.35, look: 0.9, ...ARMS }), ...faceAt(t, [[0, 'suspicious']]) }} k={K} shadow={0} />
    </Cam>
    <Faint id="p11s24" o={0.5} />
  </g>
);

// "Nine: the last aisles."
const S25: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p11ch"
    n="9"
    title="THE LAST AISLES"
    icons={<g>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <rect key={i} x={i * 120 - 40} y={-70} width={80} height={140} rx={10} fill="none" stroke={SCH.line} strokeWidth={6} opacity={0.4 + (i === 0 ? 0.6 : 0)} />)}</g>}
  />
);

// "Days twenty-seven to twenty-nine."
const S26: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p11d26" word="DAYS" n="27-29" size={330} />;

// "Only a few shelves left."
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p11s27" z={1.02 + 0.05 * clamp(t / len)} y={560} night>
    <BareRack x={110} seed={3} jars={2} />
    <BareRack x={1390} seed={5} jars={3} />
    <Pip pose={{ ...walkPose(kf(t, [[0, 800], [len, 1080]]), t / 3.6, 1010, 1.3, { look: 0.6 }, 1), ...faceAt(t, [[0, 'tired'], [18, 'worried']]) }} k={K} wob={Math.sin(t * 0.8) * 0.03} />
  </StoreWide>
);

// "But they're the worst ones."
const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 120} id="p11g" dim={0.5} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.4, { yaw: -0.05, look: 0, ...ARMS }), ...faceAt(t, [[0, 'worried'], [16, 'scared']]) }} k={K} shadow={0} />
    </Cam>
    <Vignette id="p11s28" o={0.6} />
  </g>
);

// "Spices."
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p11i29">
    <Jar x={640} y={880} s={1.5} c="#C9473F" lid="#E8EEF2" label="PAPRIKA" />
    <Jar x={960} y={880} s={1.5} c="#E0A83A" lid="#E8EEF2" label="CURRY" />
    <Jar x={1280} y={880} s={1.5} c="#8A5A3A" lid="#E8EEF2" label="CUMIN" />
  </Item>
);

// "Cooking oil."
const S30: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p11i30"><OilBottle x={960} y={890} s={1.65} /></Item>;

// "Pickles."
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p11i31">
    <Jar x={960} y={890} s={1.7} c="#8FB454" lid="#B7C24A" label="PICKLES" tall={1.25} />
    {[0, 1, 2].map((i) => <path key={i} d={`M ${900 + i * 50} ${700 + i * 14} q 8 -60 0 -120`} stroke="#4E7A2F" strokeWidth={22} strokeLinecap="round" opacity={0.7} />)}
  </Item>
);

// "Hot sauce."
const S32: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p11i32"><HotSauce x={960} y={890} s={1.65} t={t} /></Item>;

// "Baby food."
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p11i33">
    {[0, 1, 2, 3].map((i) => <BabyJar key={i} x={560 + i * 270} y={890 - (1 - pop(t, i * 3, 6)) * 120} s={1.8} c={['#E98A3C', '#8FB454', '#E8C84A', '#C9673F'][i]} />)}
  </Item>
);

// "Yes, baby food."
const S34: React.FC<ShotProps> = ({ t, len }) => {
  const pose = standing(900, 1.9, 1010, { yaw: 0.5, look: 0.2, armR: { a: 82, b: 64 }, handR: 'open' });
  const h = handOf(pose as any, 'R');
  return (
    <g>
      <StoreSoft t={t + 150} id="p11h" dim={0.22} />
      <Cam z={1.3 + 0.04 * clamp(t / len)} x={1010} y={660}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'suspicious'], [26, 'tired']]) } as any} k={K} />
        <BabyJar x={h.x + 26} y={h.y + 48} s={0.62} spoon />
      </Cam>
      <Faint id="p11s34" o={0.35} />
    </g>
  );
};

// "You eat forty jars of mashed carrots."
const S35: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.min(40, Math.floor(40 * easeOut(seg(t, 2, len - 6))));
  return (
    <Item t={t} len={len} id="p11i35" top="#8A6A4E" edge="#5E4634">
      {Array.from({ length: n }).map((_, i) => {
        const c = i % 10, r = Math.floor(i / 10);
        return <BabyJar key={i} x={340 + c * 140} y={450 + r * 100} s={0.82} c="#E98A3C" />;
      })}
      <g transform="translate(1700 190)">
        <rect x={-130} y={-80} width={260} height={150} rx={22} fill="#14101E" stroke={INK} strokeWidth={8} opacity={0.92} />
        <text y={40} textAnchor="middle" fontFamily={FONT.ui} fontSize={120} fontWeight={800} fill={GOLD}>{n}</text>
      </g>
    </Item>
  );
};

// "...mashed carrots." the empty jars pile around him
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 170} id="p11i" dim={0.25} />
    <Cam z={1.1 + 0.03 * clamp(t / len)} y={640}>
      {[[380, 1010, 0], [520, 1020, 1], [1380, 1012, 2], [1530, 1020, 3], [450, 940, 4], [1450, 944, 5]].map(([x, y, i], k) => <BabyJar key={k} x={x} y={y} s={1.1} c={['#E98A3C', '#C9673F'][i % 2]} />)}
      <Pip pose={{ ...standing(960, 1.9, 1010, { yaw: 0.1, look: 0, armR: { a: 40, b: 80 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.3) * 0.02} />
    </Cam>
    <Faint id="p11s36" o={0.35} />
  </g>
);

// "They taste like a hug from a ghost."
const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t + 190} id="p11j" dim={0.42} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Ghost x={960} y={400} s={2.0} t={t} hug={0.5 + 0.5 * Math.sin(t * 0.15)} />
      <Pip pose={{ ...close(960, 640, 2.4, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [20, 'scared']]) }} k={K} shadow={0} />
    </Cam>
    <Vignette id="p11s37" o={0.55} />
    <rect width={1920} height={1080} fill="#000" opacity={0.5 * seg(t, len - 22, len)} />
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25,
  S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37,
};
