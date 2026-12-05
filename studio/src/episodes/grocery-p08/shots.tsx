import React from 'react';
import {
  Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, StoreWide, InsertStage, Shadow, Chip,
  ChapterCard, Pharmacy, SCALE, HERO, INK, GOLD, RED, CREAM, headOf, handOf,
} from '../grocery-common';
import { DayCard, Can, Item, Puff, Arrow } from '../grocery-common/extra';
import { LEMON, Heart, Star4, CerealBox } from '../grocery-p05/shots';
import { ExitDoor } from '../grocery-p06/shots';
import { Courtyard } from '../grocery-p01/shots';

// Grocery full video, part 8: knees buckle, the can of beans, angels (the store radio), "Twenty more days", a button
// cracks the security camera, 194 lb, chapter Seven (the pantry grind, days 11-20): rice, pasta, flour, sugar, oil,
// cans, the eating schedule, and the loop: open, eat, home, sleep, repeat. Belly k 0.86 -> 0.92.

const K = 0.88;
const EM_ARMS = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };

// ---------- props ----------

const Note: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = GOLD }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 14 14 L 14 -66 Q 44 -58 46 -32" stroke={c} strokeWidth={11} fill="none" strokeLinecap="round" />
    <ellipse cx={-2} cy={16} rx={20} ry={15} fill={c} stroke={INK} strokeWidth={4} />
  </g>
);

const Angel: React.FC<{ x: number; y: number; s?: number; t: number; flip?: 1 | -1 }> = ({ x, y, s = 1, t, flip = 1 }) => {
  const f = Math.sin(t * 0.8) * 14;
  return (
    <g transform={`translate(${x} ${y + Math.sin(t * 0.25 + flip) * 16}) scale(${s * flip} ${s})`}>
      {[-1, 1].map((d) => (
        <path key={d} transform={`rotate(${d * f} ${d * 30} 40)`} d={`M ${d * 34} 30 Q ${d * 150} -70 ${d * 170} 10 Q ${d * 140} 4 ${d * 138} 40 Q ${d * 108} 28 ${d * 100} 62 Q ${d * 70} 46 ${d * 34} 70 Z`} fill="#F6F8FB" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      ))}
      <path d="M -46 30 L 46 30 L 70 160 Q 0 184 -70 160 Z" fill="#C7DDF0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <circle cx={0} cy={-28} r={62} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
      <path d="M -34 -34 q 12 -14 24 0 M 10 -34 q 12 -14 24 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
      <ellipse cx={0} cy={4} rx={14} ry={18} fill="#6A2E34" stroke={INK} strokeWidth={4} />
      <ellipse cx={0} cy={-122} rx={52} ry={13} fill="none" stroke={GOLD} strokeWidth={10} />
    </g>
  );
};

const Radio: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(t * 1.4) * 0.012)} ${s})`}>
    <ellipse cx={0} cy={6} rx={270} ry={20} fill="#000" opacity={0.32} />
    <path d="M 160 -270 L 260 -420" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <circle cx={262} cy={-424} r={12} fill="#C9D0D6" stroke={INK} strokeWidth={5} />
    <rect x={-250} y={-270} width={500} height={270} rx={30} fill="#B9705A" stroke={INK} strokeWidth={9} />
    <rect x={-250} y={-60} width={500} height={60} rx={24} fill="#000" opacity={0.16} />
    <circle cx={-110} cy={-135} r={96} fill="#3A2E2A" stroke={INK} strokeWidth={7} />
    {[-48, -24, 0, 24, 48].map((a) => <path key={a} d={`M -180 ${-135 + a} H -40`} stroke="#C9A26A" strokeWidth={6} strokeLinecap="round" />)}
    <rect x={30} y={-220} width={190} height={74} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />
    <text x={125} y={-170} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={3} fill={INK}>STORE FM</text>
    {[70, 180].map((a) => <circle key={a} cx={a} cy={-86} r={30} fill="#C9D0D6" stroke={INK} strokeWidth={6} />)}
  </g>
);

const SecCam: React.FC<{ x: number; y: number; s?: number; crack?: number; jolt?: number }> = ({ x, y, s = 1, crack = 0, jolt = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${jolt})`}>
    <rect x={150} y={-130} width={46} height={150} rx={10} fill="#8E98A0" stroke={INK} strokeWidth={7} />
    <path d="M 160 -40 L 90 -10" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M 160 -40 L 90 -10" stroke="#B8C0CA" strokeWidth={16} strokeLinecap="round" />
    <rect x={-150} y={-70} width={260} height={140} rx={34} fill="#E4E9EE" stroke={INK} strokeWidth={8} />
    <rect x={-190} y={-84} width={150} height={36} rx={12} fill="#C9D0D6" stroke={INK} strokeWidth={7} />
    <circle cx={-110} cy={8} r={62} fill="#22262E" stroke={INK} strokeWidth={8} />
    <circle cx={-110} cy={8} r={38} fill="#3A5A8A" stroke={INK} strokeWidth={4} />
    <circle cx={-126} cy={-8} r={11} fill="#FFFFFF" opacity={0.7} />
    <circle cx={62} cy={-36} r={12} fill={RED} stroke={INK} strokeWidth={4} />
    {crack > 0 ? (
      <g opacity={crack} stroke="#FFFFFF" strokeWidth={5} fill="none" strokeLinecap="round">
        <path d="M -104 4 L -160 -30 M -104 4 L -86 -52 M -104 4 L -56 24 M -104 4 L -126 62 M -104 4 L -170 30" />
        <path d="M -134 -14 L -110 -30 L -90 -20 L -80 6 L -90 30 L -116 36 L -140 22" strokeWidth={3} />
      </g>
    ) : null}
  </g>
);

const Button: React.FC<{ x: number; y: number; r?: number; rot?: number }> = ({ x, y, r = 40, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle r={r} fill="#E8B84A" stroke={INK} strokeWidth={r * 0.18} />
    <circle r={r * 0.62} fill="none" stroke={INK} strokeWidth={r * 0.08} opacity={0.5} />
    {[-1, 1].map((d) => <circle key={d} cx={d * r * 0.22} cy={0} r={r * 0.11} fill={INK} />)}
  </g>
);

const Pants: React.FC<{ x: number; y: number; s?: number; rip: number }> = ({ x, y, s = 1, rip }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={300} ry={26} fill="#000" opacity={0.34} />
    <path d="M -230 -150 L 230 -150 L 250 230 L 80 240 L 0 20 L -80 240 L -250 230 Z" fill="#3E5F94" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 0 20 L 80 240 L 250 230 L 230 -150 L 40 -150 Z" fill="#000" opacity={0.14} />
    <rect x={-236} y={-176} width={472} height={46} rx={8} fill="#4A70A8" stroke={INK} strokeWidth={8} />
    {rip > 0 ? (
      <path d={`M 0 -130 L ${-26 * rip} -80 L ${18 * rip} -40 L ${-44 * rip} 0 L 0 ${20 + 40 * rip} L ${44 * rip} 0 L ${-8 * rip} -40 L ${34 * rip} -86 Z`} fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    ) : null}
    <path d="M -190 -100 L -170 190" stroke="#FFFFFF" strokeWidth={8} opacity={0.14} strokeLinecap="round" />
  </g>
);

const Sack: React.FC<{ x: number; y: number; s?: number; label: string; c?: string; fg?: string; sub?: string }> = ({ x, y, s = 1, label, c = '#E8DCC0', fg = '#2E5A34', sub = '' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={20} fill="#000" opacity={0.34} />
    <path d="M -190 0 Q -210 -200 -170 -380 Q 0 -420 170 -380 Q 210 -200 190 0 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 60 -400 Q 170 -380 190 0 L 70 0 Q 110 -200 60 -400 Z" fill="#000" opacity={0.12} />
    <path d="M -150 -360 Q 0 -330 150 -360 L 150 -340 Q 0 -310 -150 -340 Z" fill="#C9B890" stroke={INK} strokeWidth={5} />
    <rect x={-135} y={-290} width={270} height={150} rx={14} fill={CREAM} stroke={INK} strokeWidth={6} />
    <text y={sub ? -214 : -190} textAnchor="middle" fontFamily={FONT.ui} fontSize={66} fontWeight={800} letterSpacing={3} fill={fg}>{label}</text>
    {sub ? <text y={-160} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={800} letterSpacing={4} fill={INK}>{sub}</text> : null}
    <path d="M -150 -100 Q -130 -60 -140 -20" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.3} strokeLinecap="round" />
  </g>
);

const PastaPack: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={160} ry={16} fill="#000" opacity={0.32} />
    <rect x={-130} y={-400} width={260} height={400} rx={14} fill="#3E6FA3" stroke={INK} strokeWidth={8} />
    <rect x={-96} y={-230} width={192} height={190} rx={20} fill="#1E3A5A" stroke={INK} strokeWidth={5} />
    {Array.from({ length: 11 }).map((_, i) => <path key={i} d={`M ${-80 + i * 16} -218 q ${(i % 3) * 4 - 4} 90 ${(i % 2) * 8 - 4} 166`} stroke="#F2D46A" strokeWidth={9} fill="none" strokeLinecap="round" />)}
    <rect x={-104} y={-360} width={208} height={90} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} />
    <text y={-298} textAnchor="middle" fontFamily={FONT.ui} fontSize={50} fontWeight={800} letterSpacing={3} fill={INK}>PASTA</text>
    <path d="M -110 -380 V -30" stroke="#FFFFFF" strokeWidth={7} opacity={0.28} />
  </g>
);

const OilBottle: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={150} ry={16} fill="#000" opacity={0.32} />
    <path d="M -100 -250 Q -100 -310 -40 -330 L -40 -380 L 40 -380 L 40 -330 Q 100 -310 100 -250 L 100 -20 Q 100 0 76 0 L -76 0 Q -100 0 -100 -20 Z" fill="#E9C84A" fillOpacity={0.92} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-48} y={-412} width={96} height={36} rx={9} fill={RED} stroke={INK} strokeWidth={6} />
    <rect x={-84} y={-200} width={168} height={110} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />
    <text y={-128} textAnchor="middle" fontFamily={FONT.ui} fontSize={60} fontWeight={800} letterSpacing={4} fill="#6A7A20">OIL</text>
    <path d="M -76 -250 V -40" stroke="#FFFFFF" strokeWidth={12} opacity={0.4} strokeLinecap="round" />
    <circle cx={40} cy={-50 - ((t * 4) % 170)} r={9} fill="#FFFFFF" opacity={0.45} />
  </g>
);

const CAN_C = ['#D9534F', '#5B86B8', '#E9C46A', '#6AA454', '#F29A4A', '#9A7AC8'];
const CanPyramid: React.FC<{ x: number; y: number; rows: number; s?: number; k?: number; seed?: number }> = ({ x, y, rows, s = 0.5, k = 1, seed = 3 }) => (
  <g>
    {Array.from({ length: rows }).map((_, r) => Array.from({ length: rows - r }).map((__, i) => {
      const idx = r * 20 + i;
      const on = r / rows <= k;
      return on ? <Can key={idx} x={x + (i - (rows - r - 1) / 2) * 132 * s} y={y - r * 152 * s} s={s} c={CAN_C[Math.floor(rnd(seed, idx) * 6)]} /> : null;
    }))}
  </g>
);

const BigCan: React.FC<{ t: number; len: number; id: string; c: string; label: string; rot?: number; extra?: React.ReactNode }> = ({ t, len, id, c, label, rot = 0, extra }) => (
  <Item t={t} len={len} id={id}>
    <CanPyramid x={420} y={870} rows={3} s={0.62} seed={5} />
    <CanPyramid x={1500} y={870} rows={3} s={0.62} seed={9} />
    <Can x={960} y={880} s={2.8} c={c} label={label} rot={rot} />
    {extra}
  </Item>
);

const Egg: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={27} ry={34} fill="#F6E8D4" stroke={INK} strokeWidth={5} />
    <ellipse cx={-8} cy={-12} rx={6} ry={10} fill="#FFFFFF" opacity={0.8} />
  </g>
);

const Pancakes: React.FC<{ x: number; y: number; n: number }> = ({ x, y, n }) => (
  <g>
    <ellipse cx={x} cy={y + 14} rx={230} ry={26} fill="#E4E9EE" stroke={INK} strokeWidth={7} />
    {Array.from({ length: n }).map((_, i) => (
      <g key={i} transform={`translate(${x + (rnd(81, i) - 0.5) * 24} ${y - i * 36})`}>
        <path d="M -160 -22 Q -170 20 0 24 Q 170 20 160 -22 Z" fill="#C98A3E" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <ellipse cx={0} cy={-22} rx={160} ry={20} fill="#E8B86A" stroke={INK} strokeWidth={5} />
      </g>
    ))}
    <rect x={x - 38} y={y - n * 36 - 18} width={76} height={32} rx={8} fill="#F2D14B" stroke={INK} strokeWidth={5} />
  </g>
);

const PastaBowl: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={330} ry={26} fill="#000" opacity={0.32} />
    <path d="M -280 -170 Q -270 -430 0 -430 Q 270 -430 280 -170 Z" fill="#F2D46A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 34 }).map((_, i) => {
      const a = -230 + rnd(91, i) * 440;
      const b = -190 - rnd(92, i) * 180 * (1 - Math.abs(a) / 320);
      return <path key={i} d={`M ${a - 40} ${b} q 24 -34 46 -4 t 46 2`} stroke={i % 3 ? '#C9A23A' : '#FFF0B0'} strokeWidth={8} fill="none" strokeLinecap="round" />;
    })}
    {[[-90, -330], [70, -370], [130, -260], [-30, -250]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={36} fill="#C4423A" stroke={INK} strokeWidth={6} />)}
    <path d="M -330 -180 L 330 -180 Q 300 0 0 0 Q -300 0 -330 -180 Z" fill="#7AA3C9" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -270 -150 Q -230 -60 -130 -30" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
    {[-120, 0, 120].map((a, i) => <path key={a} d={`M ${a} ${-460 - ((t * 2 + i * 20) % 50)} q 24 -30 0 -60 t 0 -60`} stroke="#FFFFFF" strokeWidth={9} fill="none" opacity={0.35} strokeLinecap="round" />)}
  </g>
);

const Table: React.FC<{ x: number; y: number; w: number }> = ({ x, y, w }) => (
  <g>
    <Shadow x={x} y={y + 190} rx={w * 0.6} ry={22} o={0.4} />
    {[-1, 1].map((d) => <rect key={d} x={x + d * (w / 2 - 50) - 14} y={y} width={28} height={190} fill="#5E4634" stroke={INK} strokeWidth={5} />)}
    <rect x={x - w / 2} y={y - 16} width={w} height={44} rx={10} fill="#8A6A4E" stroke={INK} strokeWidth={7} />
    <path d={`M ${x - w / 2 + 14} ${y - 6} H ${x + w / 2 - 14}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.2} />
  </g>
);

// ---------- shots ----------

// "Your knees buckle."
const S1: React.FC<ShotProps> = ({ t, len }) => {
  const b = easeOut(seg(t, 6, 18));
  const w = Math.sin(t * 1.5) * 5 * b;
  return (
    <StoreWide t={t} id="p8s1" z={1.45 + 0.05 * clamp(t / len)} y={720} x={960}>
      <Shadow x={960} y={1022} rx={180} ry={18} o={0.4} />
      <Pip pose={{ ...P(960 + w, groundY(1.45, 1015) + 46 * b, 1.45, { yaw: 0.05, look: 0, legL: { a: 26 * b + w, b: -52 * b }, legR: { a: -26 * b + w, b: 52 * b }, armL: { a: 14 + 40 * b, b: 20 }, armR: { a: 14 + 40 * b, b: 20 }, headTilt: 5 * b }), ...faceAt(t, [[0, 'happy'], [14, 'tired']]) }} k={K} shadow={0} />
      {[[-1, 0], [1, 1]].map(([d, i]) => <path key={i} d={`M ${960 + d * 120} 930 q ${d * 26} 16 0 36 q ${d * 26} 16 0 36`} stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.7 * b} strokeLinecap="round" />)}
      {[0, 1, 2].map((i) => <g key={i} opacity={pop(t, 4 + i * 6, 6) * 0.9}><Heart x={1150 + i * 60} y={600 - i * 44 - t} s={0.42} /></g>)}
    </StoreWide>
  );
};

// "A can of beans falls off the shelf" : the can tips over the edge
const S2: React.FC<ShotProps> = ({ t, len }) => {
  const tip = seg(t, 8, 22);
  const fall = Math.max(0, t - 22);
  return (
    <g>
      <StoreSoft t={t} id="p8s2" x={600} z={2.1} dim={0.36} />
      <Cam z={1 + 0.06 * clamp(t / len)}>
        <rect x={-40} y={640} width={1180} height={56} fill="#6A4E40" stroke={INK} strokeWidth={8} />
        <rect x={-40} y={696} width={1180} height={22} fill="#000" opacity={0.3} />
        {[200, 400, 600, 800].map((x, i) => <Can key={x} x={x} y={640} s={1.15} c={CAN_C[(i + 1) % 6]} />)}
        <g transform={`translate(${1100 + tip * 90 + fall * 6} ${640 + fall * fall * 0.7}) rotate(${tip * 58 + fall * 8})`}>
          <Can x={-60} y={0} s={1.35} c="#9A4A3A" label="BEANS" />
        </g>
        {t < 24 ? [0, 1, 2].map((i) => <Arrow key={i} d={`M ${1130 + i * 30} ${390 + i * 24} q 24 12 30 34`} c="#FFFFFF" w={8} o={0.7 * tip} />) : null}
      </Cam>
    </g>
  );
};

// "behind you." : wide, the can drops behind him
const S3: React.FC<ShotProps> = ({ t, len }) => {
  const f = clamp(t / 24);
  const y = 470 + f * f * 430;
  return (
    <StoreWide t={t} id="p8s3" z={1.2 + 0.04 * clamp(t / len)} y={660} x={960}>
      <Can x={1250 + f * 40} y={t < 24 ? y : 900 - Math.abs(Math.sin((t - 24) * 0.35)) * 40 * Math.max(0, 1 - (t - 24) / 20)} s={0.75} c="#9A4A3A" label="BEANS" rot={t < 24 ? f * 300 : 90} />
      <Puff x={1290} y={900} t={t} at={24} c="#B8B0A8" r={120} />
      <Pip pose={{ ...P(860, groundY(1.35, 975), 1.35, { yaw: -0.1, look: -0.2, ...ARMS, squash: 0.03 }), ...faceAt(t, [[0, 'happy']]) }} k={K} />
    </StoreWide>
  );
};

// "Angels sing."
const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s4" x={960} z={1.3} dim={0.34} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M 960 -60 L ${240 + i * 180 - 60} 1100 L ${240 + i * 180 + 30} 1100 Z`} fill="#FFF4CC" opacity={0.05} />)}
      <Angel x={620} y={440} s={1.35} t={t} />
      <Angel x={1300} y={500} s={1.35} t={t + 8} flip={-1} />
      {[0, 1, 2, 3].map((i) => <g key={i} opacity={pop(t, 2 + i * 3, 5)}><Note x={800 + i * 120} y={260 + (i % 2) * 80 - t * 1.5} s={1.1} /></g>)}
    </Cam>
  </g>
);

// "Okay, maybe it was the store radio."
const S5: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p8s5" top="#6A4E40" edge="#46342A">
    <Radio x={960} y={860} s={1.5} t={t} />
    {[0, 1, 2, 3, 4].map((i) => {
      const u = ((t * 0.018 + i * 0.2) % 1);
      return <g key={i} opacity={(1 - u) * 0.95}><Note x={520 - u * 220 + (i % 2) * 60} y={640 - u * 360} s={1.1} c={i % 2 ? '#8FC3E8' : GOLD} /></g>;
    })}
  </Item>
);

// "But still." : dreamy
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s6" x={900} z={1.8} dim={0.28} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(930, 480, 3.3, { yaw: -0.08, look: -0.2, ...ARMS, headTilt: kf(t, [[0, 0], [16, -6]]) }), ...faceAt(t, [[0, 'neutral'], [6, 'happy']]) }} k={K} shadow={0} />
      <g opacity={pop(t, 8, 8)} transform={`translate(0 ${-t})`}><Heart x={520} y={420} s={0.8} /><Heart x={430} y={320} s={0.5} /></g>
    </Cam>
  </g>
);

// "Twenty more days," : Emma
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s7" x={1000} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(960, 470, 3.2, { yaw: -0.1, look: -0.35, ...EM_ARMS, headTilt: kf(t, [[0, 0], [14, -3]]) }), ...faceAt(t, [[0, 'neutral'], [10, 'happy']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
  </g>
);

// "she says." : calendar, twenty left
const S8: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p8cal" />
    <g transform="translate(960 600)">
      <rect x={-430} y={-300} width={860} height={600} rx={24} fill={CREAM} stroke={INK} strokeWidth={6} />
      <rect x={-430} y={-300} width={860} height={92} rx={24} fill={RED} stroke={INK} strokeWidth={6} />
      <text y={-238} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={4} fill={CREAM}>30 DAYS</text>
      {Array.from({ length: 30 }).map((_, i) => {
        const x = -360 + (i % 6) * 122;
        const y = -160 + Math.floor(i / 6) * 82;
        const done = i < 10;
        return (
          <g key={i}>
            <rect x={x} y={y} width={96} height={62} rx={10} fill={done ? '#C9CDD4' : pop(t, 6 + (i - 10) * 0.5, 5) > 0.5 ? '#F6E7B0' : '#FFFFFF'} stroke={INK} strokeWidth={4} />
            <text x={x + 48} y={y + 42} textAnchor="middle" fontFamily={FONT.ui} fontSize={28} fontWeight={700} fill={INK} opacity={done ? 0.4 : 1}>{i + 1}</text>
            {done ? <path d={`M ${x + 14} ${y + 10} l 68 42 M ${x + 82} ${y + 10} l -68 42`} stroke={RED} strokeWidth={7} strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </g>
    <Chip x={960} y={170} t={t - 4} text="20 MORE DAYS" size={66} bg={GOLD} />
  </g>
);

// "I believe in you."
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s9" x={1000} z={1.6} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(960, groundY(1.9, 1020), 1.9, { yaw: -0.15, look: -0.35, armL: { a: 14, b: -6 }, armR: { a: 42, b: 118 * easeOut(seg(t, 2, 14)) }, headTilt: -3 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
      <g opacity={pop(t, 14, 8)}><Star4 x={1230} y={420} r={42} c={GOLD} /><Star4 x={1320} y={520} r={24} c={GOLD} /></g>
    </Cam>
  </g>
);

// "Then she walks out."
const S10: React.FC<ShotProps> = ({ t, len }) => (
  <ExitDoor t={t} id="p8s10" open={easeOut(seg(t, 6, 22))} z={1.12 + 0.04 * clamp(t / len)} x={1080} y={620}>
    <Hero look={LEMON} pose={{ ...walkPose(kf(t, [[0, 820], [len, 1320]]), t / 3.2, 950 - seg(t, 20, len) * 44, 1.5 - seg(t, 20, len) * 0.25, { look: 0.7 }, 1) }} rimId="rimSoft" shadow={0.7} />
  </ExitDoor>
);

// "You stand there."
const S11: React.FC<ShotProps> = ({ t, len }) => (
  <ExitDoor t={t} id="p8s11" open={1 - easeOut(seg(t, 0, 16))} z={1.0 + 0.07 * clamp(t / len)} y={580}>
    <Pip pose={{ ...P(620, groundY(1.4, 990), 1.4, { yaw: 0.25, look: 0.8, ...ARMS }), ...faceAt(t, [[0, 'happy']]) }} k={K} />
  </ExitDoor>
);

// "Frozen." : not even a blink, frost creeping in
const S12: React.FC<ShotProps> = ({ t }) => (
  <g>
    <StoreSoft t={0} id="p8s12" x={900} z={1.8} dim={0.26} />
    <rect width={1920} height={1080} fill="#6AA4D8" opacity={0.2} />
    <Pip pose={{ ...close(960, 480, 3.3, { yaw: 0, look: 0, ...ARMS }), ...faceAt(0, [[0, 'neutral']]) }} k={K} shadow={0} />
    <g opacity={pop(t, 0, 10)}>
      {[[0, 0, 1, 1], [1920, 0, -1, 1], [0, 1080, 1, -1], [1920, 1080, -1, -1]].map(([x, y, a, b], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${a} ${b})`}>
          <path d="M 0 0 L 420 0 Q 300 60 220 70 Q 190 150 120 170 Q 70 260 0 330 Z" fill="#DDF0FA" opacity={0.8} />
          <path d="M 60 60 L 250 150 M 130 94 L 140 170 M 180 118 L 250 90" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" />
        </g>
      ))}
    </g>
  </g>
);

// "Smiling."
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s13" x={900} z={2.2} dim={0.3} />
    <Cam z={1 + 0.08 * clamp(t / len)}>
      <Pip pose={{ ...close(920, 540, 4.3, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

const CoatBig: React.FC<{ strain: number; gone: boolean }> = ({ strain, gone }) => (
  <g>
    <ellipse cx={960} cy={780} rx={640} ry={460} fill={HERO.jacket} stroke={INK} strokeWidth={12} />
    <path d="M 440 900 Q 960 1160 1480 900" stroke={HERO.jacketShade} strokeWidth={34} fill="none" opacity={0.7} />
    <path d={`M 960 340 Q ${960 - 30 * strain} 780 960 1180`} stroke={INK} strokeWidth={9} fill="none" />
    {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M ${960 + d * 60} ${650 + i * 40} q ${d * 120} ${(i - 1) * 24} ${d * 240} ${(i - 1) * 54}`} stroke={INK} strokeWidth={7} fill="none" opacity={0.45 * strain} strokeLinecap="round" />))}
    {!gone ? <Button x={960 + Math.sin(strain * 60) * 6 * strain} y={690} r={52 + 6 * strain} /> : <g stroke={INK} strokeWidth={7} strokeLinecap="round" fill="none"><path d="M 940 680 q 20 -20 8 -44 M 980 690 q -6 26 18 36" /></g>}
    <ellipse cx={700} cy={560} rx={170} ry={90} fill="#FFFFFF" opacity={0.12} />
  </g>
);

// "A button flies off your jacket,"
const S14: React.FC<ShotProps> = ({ t, len }) => {
  const at = 24;
  const u = Math.max(0, t - at) / 14;
  return (
    <g>
      <StoreSoft t={t} id="p8s14" x={960} z={1.8} dim={0.32} />
      <Cam z={1 + 0.06 * clamp(t / len)} y={600}>
        <CoatBig strain={seg(t, 0, at)} gone={t >= at} />
        {t >= at ? <Button x={960 + u * 420} y={690 - u * 360 + u * u * 60} r={52} rot={t * 40} /> : null}
        {t >= at && t < at + 12 ? <Arrow d="M 870 600 l -50 -50 M 960 580 l 0 -70 M 1050 600 l 50 -50" c="#FFFFFF" w={12} /> : null}
      </Cam>
    </g>
  );
};

// "hits the security camera,"
const S15: React.FC<ShotProps> = ({ t, len }) => {
  const u = clamp(t / 30);
  const hit = t >= 30;
  return (
    <StoreWide t={t} id="p8s15" z={1.05 + 0.05 * clamp(t / len)} y={540}>
      <SecCam x={1380} y={250} s={0.9} crack={hit ? 1 : 0} jolt={hit ? Math.sin((t - 30) * 1.4) * 12 * Math.max(0, 1 - (t - 30) / 20) : 0} />
      <Pip pose={{ ...P(640, groundY(1.35, 975), 1.35, { yaw: 0.28, look: 0.8, armL: { a: 40, b: 10 }, armR: { a: 40, b: 10 }, headTilt: -5 }), ...faceAt(t, [[0, 'shocked']]) }} k={K} />
      {!hit ? <g><path d={`M ${690} ${740} Q ${900} ${180} ${690 + u * 590} ${740 - u * 480}`} stroke="none" fill="none" /><Button x={690 + u * 590} y={740 - u * 480 - Math.sin(u * Math.PI) * 90} r={22} rot={t * 50} /></g> : null}
      {hit && t < 46 ? <g transform="translate(1280 258)">{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <path key={i} d={`M ${Math.cos(i * 0.785) * 60} ${Math.sin(i * 0.785) * 60} L ${Math.cos(i * 0.785) * 110} ${Math.sin(i * 0.785) * 110}`} stroke={GOLD} strokeWidth={9} strokeLinecap="round" />)}</g> : null}
    </StoreWide>
  );
};

// "and cracks the lens."
const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s16" x={1300} y={300} z={2} dim={0.38} />
    <Cam z={1 + 0.07 * clamp(t / len)}>
      <SecCam x={1190} y={540} s={3} crack={pop(t, 4, 5)} jolt={t > 4 ? Math.sin(t * 1.6) * 3 * Math.max(0, 1 - t / 24) : 0} />
      {t > 4 ? [0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${760 + i * 70} ${640 + (t - 4) * (5 + i * 2)}) rotate(${t * 12 + i * 50})`} d="M 0 -18 L 16 12 L -14 8 Z" fill="#CFE8F6" stroke={INK} strokeWidth={4} />) : null}
    </Cam>
  </g>
);

// "You look at the scale."
const S17: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.06 + 0.06 * clamp(t / len)} y={580} x={900}>
    <Pharmacy t={t} id="p8s17">
      <Pip pose={{ ...walkPose(kf(t, [[0, 330], [len, 640]]), t / 3.4, 930, 1.15, { look: 0.7 }, 1), ...faceAt(t, [[0, 'worried']]) }} k={K} />
    </Pharmacy>
  </Cam>
);

// "One hundred ninety-four pounds."
const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={2.35 + 0.2 * clamp(t / len)} x={928} y={420}>
    <Pharmacy t={t} id="p8s18" read={`${183 + Math.round(easeOut(seg(t, 4, 44)) * 11)} LB`} />
  </Cam>
);

// "You made it halfway to the finish."
const S19: React.FC<ShotProps> = ({ t }) => {
  const u = easeOut(seg(t, 4, 34));
  const x = 360 + 600 * u;
  return (
    <g>
      <Schematic t={t} id="p8half" />
      <path d="M 360 700 L 1560 700" stroke={SCH.line} strokeWidth={14} strokeLinecap="round" opacity={0.4} />
      <path d={`M 360 700 L ${x} 700`} stroke={SCH.live} strokeWidth={22} strokeLinecap="round" />
      <g transform="translate(1560 700)">
        <path d="M 0 0 V -250" stroke={SCH.line} strokeWidth={12} strokeLinecap="round" />
        {Array.from({ length: 12 }).map((_, i) => <rect key={i} x={(i % 4) * 42} y={-250 + Math.floor(i / 4) * 36} width={42} height={36} fill={(i + Math.floor(i / 4)) % 2 ? INK : CREAM} />)}
        <rect x={0} y={-250} width={168} height={108} fill="none" stroke={SCH.line} strokeWidth={5} />
      </g>
      <g transform={`translate(${x} 700) scale(0.9)`}>
        <Pip pose={{ ...walkPose(0, t / 3, -12, 1.05, { look: 0.7 }, 1), ...faceAt(t, [[0, 'tired']]) }} k={K} shadow={0} />
      </g>
      <Chip x={960} y={850} t={t - 30} text="HALFWAY" size={70} bg={GOLD} />
    </g>
  );
};

// "You're also halfway to needing new pants."
const S20: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p8s20" top="#6A5A66" edge="#463A46">
    <g transform={`translate(${t > 34 ? Math.sin(t * 2.6) * 3 : 0} 0)`}>
      <Pants x={960} y={720} s={1.45} rip={kf(t, [[0, 0], [24, 0.1], [40, 0.55], [len, 0.62]])} />
    </g>
    <g opacity={pop(t, 36, 6)}><Arrow d="M 700 330 l -70 -50 M 960 300 l 0 -80 M 1220 330 l 70 -50" w={11} /></g>
  </Item>
);

// "Again."
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p8s21" x={980} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 480, 3.3, { yaw: -0.1, look: -0.4, ...ARMS, headTilt: 3 }), ...faceAt(t, [[0, 'tired'], [6, 'suspicious']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "Seven: the pantry grind."
const S22: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p8c"
    n="7"
    title="THE PANTRY GRIND"
    icons={(
      <g>
        <Can x={-220} y={80} s={0.75} c="#D9534F" />
        <Can x={-74} y={80} s={0.75} c="#6AA454" />
        <Can x={74} y={80} s={0.75} c="#E9C46A" />
        <Can x={220} y={80} s={0.75} c="#5B86B8" />
      </g>
    )}
  />
);

// "Days eleven to twenty."
const S23: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p8d" word="DAYS" n="11-20" size={310} />;

// "This is where it gets serious." : sweatband on
const S24: React.FC<ShotProps> = ({ t, len }) => {
  const pose = close(950, 480, 3.3, { yaw: 0, look: 0, ...ARMS, headTilt: kf(t, [[0, 6], [14, 0]]) });
  const h = headOf(pose);
  const drop = (1 - easeOut(seg(t, 6, 18))) * -220;
  return (
    <g>
      <StoreSoft t={t} id="p8s24" x={960} z={1.9} dim={0.36} />
      <Cam z={1 + 0.1 * clamp(t / len)}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [16, 'suspicious']]) }} k={K} shadow={0} />
        <g transform={`translate(${h.x} ${h.y - 92 + drop})`}>
          <path d="M -150 -6 Q 0 -44 150 -6 L 146 34 Q 0 -2 -146 34 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <path d="M -150 6 l -70 -10 M -148 20 l -58 40" stroke={RED} strokeWidth={18} strokeLinecap="round" />
        </g>
      </Cam>
    </g>
  );
};

// "Rice." "Pasta." "Flour." "Sugar." "Oil."
const S25: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p8s25"><Sack x={960} y={870} s={1.55} label="RICE" sub="50 LB" /></Item>;
const S26: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p8s26"><PastaPack x={700} y={860} s={1.35} rot={-9} /><PastaPack x={960} y={870} s={1.55} /><PastaPack x={1230} y={860} s={1.35} rot={9} /></Item>;
const S27: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p8s27"><Sack x={960} y={870} s={1.5} label="FLOUR" c="#F4F0E6" fg="#6A5A44" /><Puff x={960} y={330} t={t} r={300} /></Item>;
const S28: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p8s28"><Sack x={960} y={870} s={1.5} label="SUGAR" c="#F2C8D4" fg="#8A2E4A" />{[0, 1, 2, 3, 4].map((i) => <Star4 key={i} x={560 + i * 200} y={340 + (i % 2) * 120} r={26} o={0.9} />)}</Item>;
const S29: React.FC<ShotProps> = ({ t, len }) => <Item t={t} len={len} id="p8s29"><OilBottle x={960} y={880} s={1.6} t={t} /></Item>;

// "Hundreds of cans." : the mountain
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p8s30" z={1.12 - 0.1 * clamp(t / len)} y={600}>
    <Shadow x={1150} y={1030} rx={620} ry={30} o={0.45} />
    <CanPyramid x={1160} y={1030} rows={11} s={0.62} k={0.25 + easeOut(seg(t, 0, 28)) * 0.75} />
    <Pip pose={{ ...P(360, groundY(1.15, 1025), 1.15, { yaw: 0.28, look: 0.8, ...ARMS, headTilt: -8 }), ...faceAt(t, [[0, 'shocked']]) }} k={K} />
  </StoreWide>
);

// "Soup." "Beans." "Corn." "Tuna."
const S31: React.FC<ShotProps> = ({ t, len }) => <BigCan t={t} len={len} id="p8s31" c="#D9534F" label="SOUP" rot={-4} />;
const S32: React.FC<ShotProps> = ({ t, len }) => <BigCan t={t} len={len} id="p8s32" c="#9A4A3A" label="BEANS" rot={4} />;
const S33: React.FC<ShotProps> = ({ t, len }) => <BigCan t={t} len={len} id="p8s33" c="#6AA454" label="CORN" rot={-4} />;
const S34: React.FC<ShotProps> = ({ t, len }) => <BigCan t={t} len={len} id="p8s34" c="#5B86B8" label="TUNA" rot={4} />;

// "Things you didn't know came in cans."
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p8s35">
    {([['BREAD', '#C98E58'], ['CHICKEN', '#E9C46A'], ['BURGER', '#B9705A'], ['PANCAKE', '#7A6AA0']] as const).map(([l, c], i) => (
      <g key={l} opacity={pop(t, 2 + i * 12, 6)}>
        <Can x={480 + i * 320} y={870 - (1 - pop(t, 2 + i * 12, 8)) * 160} s={1.8} c={c} label={l} rot={(i - 1.5) * 3} />
        <text x={480 + i * 320} y={500} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} fill={GOLD} stroke={INK} strokeWidth={8} paintOrder="stroke" opacity={pop(t, 10 + i * 12, 6)}>?</text>
      </g>
    ))}
  </Item>
);

// "Your schedule is now simple."
const S36: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p8sch" />
    <g transform={`translate(960 570) scale(${0.9 + 0.1 * pop(t, 0, 8)})`}>
      <rect x={-460} y={-380} width={920} height={760} rx={30} fill="#8A6A4E" stroke={INK} strokeWidth={8} />
      <rect x={-420} y={-330} width={840} height={670} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} />
      <rect x={-130} y={-416} width={260} height={80} rx={18} fill="#C9D0D6" stroke={INK} strokeWidth={7} />
      <text y={-220} textAnchor="middle" fontFamily={FONT.ui} fontSize={68} fontWeight={800} letterSpacing={8} fill={INK}>SCHEDULE</text>
      <path d="M -340 -180 H 340" stroke={INK} strokeWidth={5} />
      {['BREAKFAST', 'LUNCH', 'DINNER'].map((l, i) => (
        <g key={l} opacity={pop(t, 8 + i * 8, 6)}>
          <rect x={-330} y={-100 + i * 140} width={74} height={74} rx={12} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
          <text x={-210} y={-42 + i * 140} fontFamily={FONT.ui} fontSize={62} fontWeight={800} letterSpacing={4} fill={INK}>{l}</text>
          <path d={`M -318 ${-64 + i * 140} l 20 22 l 44 -52`} stroke="#3E8C5E" strokeWidth={12} fill="none" strokeLinecap="round" opacity={pop(t, 18 + i * 8, 5)} />
        </g>
      ))}
    </g>
  </g>
);

// "Breakfast: thirty eggs and ten pancakes." : 30 eggs (6 x 5) and 10 pancakes
const S37: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p8s37" top="#8A6A4E" edge="#5E4634">
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <rect x={200} y={420} width={720} height={500} rx={30} fill="#B9AE9C" stroke={INK} strokeWidth={8} />
      {Array.from({ length: 30 }).map((_, i) => (
        <g key={i} opacity={pop(t, 4 + i * 0.9, 4)}><Egg x={270 + (i % 6) * 116} y={480 + Math.floor(i / 6) * 92} s={1.15} /></g>
      ))}
      <Pancakes x={1390} y={880} n={Math.min(10, Math.max(0, Math.floor((t - 42) / 3) + 1))} />
      <Chip x={560} y={330} t={t - 22} text="30 EGGS" size={54} bg={GOLD} />
      <Chip x={1390} y={330} t={t - 56} text="10 PANCAKES" size={54} bg={GOLD} />
    </Cam>
  </InsertStage>
);

// "Lunch: five pounds of pasta."
const S38: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p8s38" top="#6A5A66" edge="#463A46">
    <PastaBowl x={960} y={890} s={1.35} t={t} />
    <Chip x={1520} y={420} t={t - 20} text="5 LB" size={80} bg={GOLD} rot={5} />
  </Item>
);

// "Dinner: whatever is left."
const S39: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p8s39" z={1.35 + 0.05 * clamp(t / len)} y={700}>
    <Pip pose={{ ...P(960, groundY(1.5, 990), 1.5, { yaw: 0, look: 0, armL: { a: 52 + Math.sin(t * 0.7) * 12, b: 60 }, armR: { a: 52 - Math.sin(t * 0.7) * 12, b: 60 } }), ...faceAt(t, [[0, 'tired'], [28, 'neutral']]) }} k={K + 0.02} />
    <Table x={960} y={850} w={900} />
    <Can x={600} y={836} s={0.55} c="#9A4A3A" label="BEANS" />
    <Can x={700} y={836} s={0.55} c="#6AA454" rot={86} />
    <CerealBox x={1300} y={836} s={0.7} />
    <Can x={1170} y={836} s={0.55} c="#E9C46A" label="???" />
    <g transform="translate(920 826)"><ellipse rx={96} ry={18} fill="#E4E9EE" stroke={INK} strokeWidth={5} /><circle cx={-26} cy={-12} r={18} fill="#6AA454" stroke={INK} strokeWidth={4} /><rect x={8} y={-30} width={50} height={26} rx={8} fill="#B9705A" stroke={INK} strokeWidth={4} /></g>
  </StoreWide>
);

// "Every day you open the store,"
const S40: React.FC<ShotProps> = ({ t, len }) => (
  <ExitDoor t={t} id="p8s40" label="OPEN" open={easeOut(seg(t, 4, 22))} z={1.1 + 0.05 * clamp(t / len)} x={1080} y={620}>
    <Pip pose={{ ...walkPose(kf(t, [[0, 1330], [len, 880]]), t / 3.2, 960, 1.35, { look: -0.7 }, -1), ...faceAt(t, [[0, 'tired']]) }} k={K + 0.02} />
  </ExitDoor>
);

// "you eat,"
const S41: React.FC<ShotProps> = ({ t, len }) => {
  const chew = Math.abs(Math.sin(t * 0.9)) * 0.025;
  const pose = close(900, 470, 3.2, { yaw: 0.05, look: 0, ...ARMS, headTilt: Math.sin(t * 0.9) * 3, squash: chew });
  return (
    <g>
      <StoreSoft t={t} id="p8s41" x={960} z={1.9} dim={0.3} />
      <Cam z={1 + 0.06 * clamp(t / len)}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} k={K + 0.02} shadow={0} />
        <Can x={1350} y={900} s={1.4} c="#D9534F" label="SOUP" rot={-12} />
        {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={760 + i * 70} cy={640 + ((t * 7 + i * 31) % 200)} r={7} fill="#E8B86A" stroke={INK} strokeWidth={3} />)}
      </Cam>
    </g>
  );
};

// "you go home,"
const S42: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Courtyard t={t} dim={0.1} />
    <rect width={1920} height={1080} fill="#101A40" opacity={0.42} />
    <circle cx={1580} cy={150} r={62} fill="#EDE6C8" />
    <circle cx={1606} cy={136} r={54} fill="#4A5274" />
    <Pip pose={{ ...walkPose(kf(t, [[0, 520], [len, 760]]), t / 4, 940, 1.25, { look: 0.7 }, 1), ...faceAt(t, [[0, 'tired']]) }} k={K + 0.02} />
  </g>
);

// "you sleep," : head on the pillow, belly under the blanket
const S43: React.FC<ShotProps> = ({ t, len }) => {
  const br = Math.sin(t * 0.18);
  const pose = P(880, 975, 2.5, { yaw: 0, look: 0, spin: -76, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } as any);
  return (
    <g>
      <rect width={1920} height={1080} fill="#1C2144" />
      <rect x={1330} y={80} width={420} height={330} rx={14} fill="#2C3668" stroke={INK} strokeWidth={9} />
      <path d="M 1540 80 V 410 M 1330 245 H 1750" stroke={INK} strokeWidth={8} />
      <circle cx={1650} cy={160} r={46} fill="#EDE6C8" />
      <Cam z={1 + 0.07 * clamp(t / len)} y={640}>
        <rect x={60} y={360} width={180} height={640} rx={44} fill="#4E3A34" stroke={INK} strokeWidth={9} />
        <rect x={170} y={720} width={1900} height={420} fill="#C9C4D8" stroke={INK} strokeWidth={9} />
        <path d="M 230 780 Q 210 560 460 560 Q 780 540 790 700 Q 800 800 540 800 Q 250 810 230 780 Z" fill="#F2EEF8" stroke={INK} strokeWidth={9} />
        <Hero look={HERO} pose={{ ...pose, ...faceAt(0, [[0, 'happy']]) }} rimId="rimSoft" shadow={0} />
        <path d={`M 850 700 Q 960 650 1060 640 Q 1240 ${430 - br * 22} 1460 640 Q 1700 670 2000 650 L 2000 1120 L 800 1120 Z`} fill="#55689E" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <path d="M 850 700 Q 960 650 1060 640 L 1050 700 Q 960 710 862 760 Z" fill="#E4E0F0" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M 900 880 Q 1300 800 1900 860 M 960 1000 Q 1400 940 1900 990" stroke="#000" strokeWidth={8} opacity={0.2} fill="none" />
      </Cam>
      {[0, 1, 2].map((i) => <text key={i} x={880 + i * 90} y={380 - i * 100 - t} fontFamily={FONT.ui} fontSize={60 + i * 24} fontWeight={800} fill={CREAM} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={pop(t, i * 4, 4)}>Z</text>)}
      <Vignette id="p8s43v" o={0.6} />
    </g>
  );
};

// "and you repeat." : the loop
const S44: React.FC<ShotProps> = ({ t }) => {
  const rot = easeOut(seg(t, 0, 34)) * 360;
  return (
    <g>
      <Schematic t={t} id="p8loop" />
      <g transform="translate(960 540)">
        <g transform={`rotate(${rot})`}>
          <path d="M 0 -330 A 330 330 0 1 1 -330 0" stroke={SCH.live} strokeWidth={26} fill="none" strokeLinecap="round" />
          <path d="M -380 14 L -330 -62 L -282 18 Z" fill={SCH.live} />
        </g>
        {([['OPEN', 0, -330], ['EAT', 330, 0], ['HOME', 0, 330], ['SLEEP', -330, 0]] as const).map(([l, x, y], i) => (
          <Chip key={l} x={x} y={y} t={t - i * 3} text={l} size={52} bg={CREAM} />
        ))}
        <text y={46} textAnchor="middle" fontFamily={FONT.ui} fontSize={130} fontWeight={800} fill={SCH.line}>x10</text>
      </g>
    </g>
  );
};

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26,
  S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44,
};
