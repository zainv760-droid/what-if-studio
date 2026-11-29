import React from 'react';
import {
  Hero, Pose, LEG_LEN, poseAt, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS,
  Basement, BASEMENT, BasementStage, Can, CrankRadio, BananaLight, stand, Glow, Tag, Schematic, SCH, SchLabel, FONT, ShotProps, Expr,
} from '../../engine';
import { shk, headOf, ChapterCard } from '../wake-p01/shots';
import { Stamp, full } from '../wake-p02/shots';
import { YOU, MOM, STAGE, SPOT, standAt } from '../bunker-p01/shots';

// "bunker" part 03: "Two: the snack wall". Day 3: the shopping trip, rice / beans / pasta / peanut butter / corn,
// the rice bag that beats Lily, the snack wall floor to ceiling ("Sealed"). Day 4: the hand-crank radio (static x3),
// Max, "maybe the world is just quiet", the flashlights and the banana one, Mom and the receipt.
// Cast: YOU = pip, MAX = mo, MOM = mom, LILY = sis, cashier = pipHood.

const MAX = LOOKS.mo;
const LILY = LOOKS.sis;
const CASHIER = LOOKS.pipHood;
const R = BASEMENT;

type Who = { look: typeof YOU; pose: Partial<Pose>; face: [number, Expr][] };
const Room: React.FC<{ t: number; len: number; id: string; stage: BasementStage; cx: number; cy: number; z: [number, number]; who?: Who[]; stampT?: number; children?: React.ReactNode; over?: React.ReactNode }> = ({ t, len, id, stage, cx, cy, z, who = [], stampT = 999, children, over }) => (
  <g transform={shk(t, stampT, 6, 6)}>
    <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>
      <Basement t={t + 1200} id={id} stage={stage} />
      {who.map((w, i) => <Hero key={i} look={w.look} pose={{ ...full(t, w.pose), ...faceAt(t, w.face) } as Pose} rimId="rimR" shadow={1} />)}
      {children}
    </g>
    {over}
    <Stamp x={960} y={540} t={t - stampT} text="SEALED" size={100} />
  </g>
);

const CLUB = STAGE.club;
const FULL = { ...STAGE.club, snacks: 1 };

/** A flat coloured insert: an item pops in with a label. */
export const ItemPop: React.FC<{ t: number; len: number; bg: string; label: string; children: React.ReactNode }> = ({ t, len, bg, label, children }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill={bg} />
    <circle cx={960} cy={520} r={420} fill="#FFFFFF" opacity={0.08} />
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 6))}) rotate(${Math.sin(t / 4) * 3})`}>{children}</g>
    <text x={960} y={960} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill="#F6EFE3" stroke="#1A1230" strokeWidth={10} paintOrder="stroke" opacity={clamp((t - 2) / 3)}>{label}</text>
  </g>
);
const Sack: React.FC<{ s?: number; text?: string }> = ({ s = 1, text = 'RICE' }) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 180 Q -170 -40 -120 -170 L -90 -200 L 90 -200 L 120 -170 Q 170 -40 150 180 Z" fill="#EDE6D6" stroke="#1A1622" strokeWidth={8} />
    <path d="M -100 -200 Q 0 -230 100 -200" stroke="#1A1622" strokeWidth={8} fill="none" />
    <text y={40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill="#C0392B">{text}</text>
  </g>
);
const Flashlight: React.FC<{ s?: number; on?: number }> = ({ s = 1, on = 0 }) => (
  <g transform={`scale(${s})`}>
    {on > 0 ? <path d="M 120 -40 L 520 -160 L 520 160 L 120 40 Z" fill="#FFF2B0" opacity={0.3 * on} /> : null}
    <rect x={-160} y={-30} width={220} height={60} rx={14} fill="#2A2632" stroke="#1A1622" strokeWidth={6} />
    <path d="M 60 -30 L 120 -50 L 120 50 L 60 30 Z" fill="#3A3644" stroke="#1A1622" strokeWidth={6} />
    <ellipse cx={120} cy={0} rx={10} ry={46} fill="#D9D2B0" />
    <rect x={-60} y={-40} width={30} height={14} rx={4} fill="#C0392B" />
  </g>
);
/** Radio static: jagged lines and KSSHH. `k` 1..3 how wild. */
const Static: React.FC<{ t: number; len: number; k: number; label: string }> = ({ t, len, k, label }) => (
  <g transform={`${shk(t, 0, len, 3 * k)} ${camT(960, 540, kf(t, [[0, 1.0], [len, 1.0 + 0.04 * k]]))}`}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2632" />
    <CrankRadio x={960} y={600} s={4.5} crank={t * 20 * k} />
    {Array.from({ length: 5 + k * 3 }).map((_, i) => {
      const y = 200 + i * (700 / (5 + k * 3));
      let d = `M ${200 + ((t * 13 + i * 37) % 60)} ${y}`;
      for (let j = 0; j < 14; j++) d += ` L ${260 + j * 110} ${y + ((Math.floor(t / 2) + i * 7 + j * 3) % 5 - 2) * 14 * k}`;
      return <path key={i} d={d} stroke="#CFC8DA" strokeWidth={3} fill="none" opacity={0.25} />;
    })}
    <text x={960} y={240} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90 + k * 26} fill="#F6EFE3" stroke="#1A1230" strokeWidth={10} paintOrder="stroke" transform={`rotate(${(Math.floor(t / 2) % 3 - 1) * 2 * k} 960 240)`}>{label}</text>
  </g>
);

// ---------- S1: chapter card ----------
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="2" name="THE SNACK WALL" bg={<g transform={camT(960, 560, 1.3)}><Basement t={t + 1200} id="d1" stage={FULL} /></g>} />
);

// ---------- S2: DAY 3: the checkout; OPENING A STORE? ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const youP = { x: 560, y: 640, scale: 0.85 };
  const cashP = { x: 1460, y: 610, scale: 0.8 };
  const items = Math.floor(clamp(t / 90) * 18);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#5A6A7A" />
      {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-300 + i * 420} y={120} width={360} height={360} fill="#4A5A6A" />)}
      {Array.from({ length: 6 }).map((_, i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={-280 + i * 420} y={150 + j * 110} width={320} height={70} fill={['#C2563E', '#E9C46A', '#5E8C4E'][(i + j) % 3]} opacity={0.5} />))}
      <rect x={-400} y={820} width={2720} height={600} fill="#8A8E96" />
      <Hero look={CASHIER} pose={{ ...full(t, { ...cashP, yaw: -0.6, look: -0.6, armL: { a: 30, b: 40 } }), ...faceAt(t, [[0, 'neutral'], [60, 'shock']]) } as Pose} rimId="rimR" shadow={0} />
      <rect x={760} y={760} width={1100} height={80} fill="#3A3E46" />
      <rect x={760} y={840} width={1100} height={200} fill="#2A2C34" />
      {/* the pile on the belt */}
      {Array.from({ length: items }).map((_, i) => {
        const x = 820 + (i % 9) * 60;
        const y = 760 - Math.floor(i / 9) * 70;
        return i % 4 === 0
          ? <rect key={i} x={x - 26} y={y - 70} width={52} height={70} rx={8} fill="#EDE6D6" stroke="#1A1622" strokeWidth={3} />
          : <Can key={i} x={x} y={y} s={1} label={['#C2563E', '#E9C46A', '#5E8C4E', '#B5642E'][i % 4]} />;
      })}
      <Hero look={YOU} pose={{ ...full(t, { ...youP, yaw: 0.6, look: 0.5, armR: { a: 70, b: 30 } }), ...faceAt(t, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={1} />
      {/* the cart */}
      <g transform="translate(280 640)">
        <path d="M -150 -40 L 150 -40 L 120 140 L -120 140 Z" fill="none" stroke="#C9CCD2" strokeWidth={8} />
        {Array.from({ length: 14 }).map((_, i) => <Can key={i} x={-120 + (i % 7) * 40} y={-40 - Math.floor(i / 7) * 60} s={0.9} label={['#C2563E', '#E9C46A', '#5E8C4E'][i % 3]} />)}
        <circle cx={-100} cy={170} r={22} fill="#2A2C34" /><circle cx={100} cy={170} r={22} fill="#2A2C34" />
      </g>
      <Tag x={300} y={170} t={t - 2} text="DAY 3" w={220} />
      <Tag x={1460} y={260} t={t - 64} text="OPENING A STORE?" w={480} />
    </g>
  );
};

// ---------- S3-S6: RICE, BEANS, PASTA, PEANUT BUTTER ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => <ItemPop t={t} len={len} bg="#C2563E" label="RICE"><Sack s={1.1} /></ItemPop>;
export const S4: React.FC<ShotProps> = ({ t, len }) => <ItemPop t={t} len={len} bg="#B5642E" label="BEANS"><Can x={0} y={200} s={6} label="#7A3E1E" /></ItemPop>;
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#3E6E9C" label="PASTA">
    <rect x={-170} y={-230} width={340} height={440} rx={10} fill="#F2D24A" stroke="#1A1622" strokeWidth={8} />
    <rect x={-110} y={-120} width={220} height={180} rx={20} fill="#FFF6D0" stroke="#1A1622" strokeWidth={6} />
    {Array.from({ length: 8 }).map((_, i) => <rect key={i} x={-90 + (i % 4) * 46} y={-100 + Math.floor(i / 4) * 80} width={30} height={60} rx={6} fill="#E9A94A" transform={`rotate(${(i % 2 ? 1 : -1) * 25} ${-75 + (i % 4) * 46} ${-70 + Math.floor(i / 4) * 80})`} />)}
  </ItemPop>
);
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#7A5A44" label="PEANUT BUTTER">
    <rect x={-160} y={-170} width={320} height={380} rx={50} fill="#B07A44" stroke="#1A1622" strokeWidth={8} />
    <rect x={-170} y={-250} width={340} height={90} rx={16} fill="#C0392B" stroke="#1A1622" strokeWidth={8} />
    <rect x={-130} y={-60} width={260} height={150} rx={12} fill="#F6EFE3" />
    <text y={40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill="#7A4A22">PB</text>
  </ItemPop>
);

// ---------- S7: a mountain of canned corn ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const rows = 7;
  const shown = Math.floor(clamp(t / 30) * 28);
  let k = 0;
  const cans: React.ReactNode[] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < rows - r; c++) {
    if (k++ >= shown) break;
    cans.push(<Can key={`${r}-${c}`} x={960 + (c - (rows - r - 1) / 2) * 110} y={940 - r * 125} s={2} label="#E9C46A" />);
  }
  return (
    <g transform={camT(960, kf(t, [[0, 700], [len, 520]]), kf(t, [[0, 1.0], [len, 1.04]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#5E8C4E" />
      <rect x={-400} y={940} width={2720} height={600} fill="#3E6A34" />
      {cans}
      <Tag x={960} y={120} t={t - 20} text="CANNED CORN" w={400} />
    </g>
  );
};

// ---------- S8 / S9 / S10: the rice bag vs Lily ----------
const LILYSPOT = stand(R, 0.42, 0.55, 0.45);
const FEET = LILYSPOT.y + LEG_LEN * LILYSPOT.scale;
const SACK_S = ((LEG_LEN + 250) * LILYSPOT.scale * 1.15) / 380;
const sackAt = { x: LILYSPOT.x + 230 * SACK_S, y: FEET };
const SackAt: React.FC<{ rot?: number; dx?: number; dy?: number }> = ({ rot = 0, dx = 0, dy = 0 }) => (
  <g transform={`translate(${sackAt.x + dx} ${sackAt.y + dy}) rotate(${rot}) translate(0 ${-180 * SACK_S})`}><Sack s={SACK_S} /></g>
);
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="d8" stage={CLUB} cx={LILYSPOT.x + 120} cy={LILYSPOT.y - 120} z={[2.0, 2.1]} over={<Tag x={1240} y={150} t={t - 24} text="TALLER THAN LILY" w={620} />}
    who={[{ look: LILY, pose: standAt(LILYSPOT, { yaw: 0.6, look: 0.7, headTilt: -16 }), face: [[0, 'shock']] }]}>
    <SackAt />
    {/* the height line */}
    <path d={`M ${LILYSPOT.x - 80} ${LILYSPOT.y - 200 * LILYSPOT.scale} L ${sackAt.x + 200} ${LILYSPOT.y - 200 * LILYSPOT.scale}`} stroke="#FFE27A" strokeWidth={4} strokeDasharray="14 10" opacity={clamp((t - 14) / 6)} />
  </Room>
);
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const tilt = Math.sin(t / 2.2) * 10;
  return (
    <Room t={t} len={len} id="d9" stage={CLUB} cx={LILYSPOT.x + 150} cy={LILYSPOT.y - 100} z={[2.2, 2.3]}
      who={[{ look: LILY, pose: standAt(LILYSPOT, { x: LILYSPOT.x + 70, yaw: 0.8, look: 0.8, tilt: 18 + tilt * 0.6, armL: { a: 100, b: 40 }, armR: { a: 95, b: 40 } }), face: [[0, 'tired']] }]}>
      <SackAt rot={tilt} />
    </Room>
  );
};
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const fall = easeOut(clamp(t / 8));
  return (
    <Room t={t} len={len} id="d10" stage={CLUB} cx={sackAt.x - 180 * SACK_S} cy={FEET - 160 * SACK_S} z={[2.0, 2.1]} over={<Tag x={960} y={150} t={t - 12} text="RICE WINS" w={380} />}>
      <g transform={`${shk(t, 8, 5, 6)}`}>
        <g transform={`translate(${sackAt.x - 200 * SACK_S} ${FEET - 60 * SACK_S}) scale(${SACK_S})`}>
          {/* Lily's legs and arm poking out */}
          <path d="M -150 20 L -230 30 M -150 0 L -230 -10" stroke={LILY.limb} strokeWidth={14} strokeLinecap="round" opacity={fall >= 1 ? 1 : 0} />
          <path d="M 190 -10 L 250 -50" stroke={LILY.limb} strokeWidth={14} strokeLinecap="round" opacity={fall >= 1 ? 1 : 0} />
          <circle cx={258} cy={-56} r={12} fill={LILY.hand} opacity={fall >= 1 ? 1 : 0} />
        </g>
        <SackAt rot={-90 * fall} dx={-60 * SACK_S * fall} dy={-150 * SACK_S * fall} />
      </g>
    </Room>
  );
};

// ---------- S11: you stack the snack wall ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.84, 0.32);
  const reach = Math.sin(t / 2.5);
  return (
    <Room t={t} len={len} id="d11" stage={{ ...CLUB, snacks: clamp(t / (len - 8)) }} cx={1200} cy={540} z={[1.35, 1.45]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.8, look: 0.8, armR: { a: 100 + reach * 40, b: 30 }, armL: { a: 80 - reach * 30, b: 40 } }), face: [[0, 'happy']] }]}
    />
  );
};

// ---------- S12: tilt up the wall: FLOOR TO CEILING ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const a = R.P(0.97, 1, 0.3);
  const b = R.P(0.97, 0.1, 0.3);
  return (
    <Room t={t} len={len} id="d12" stage={FULL} cx={a.x - 80} cy={kf(t, [[0, a.y - 60], [len, b.y + 60]], easeOut)} z={[2.0, 2.0]}
      over={<Tag x={960} y={180} t={t - 8} text="FLOOR TO CEILING" w={480} />}
    />
  );
};

// ---------- S13: the snack wall: SEALED ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const c = R.P(0.97, 0.55, 0.28);
  return <Room t={t} len={len} id="d13" stage={FULL} cx={c.x - 60} cy={c.y} z={[1.9, 1.95]} stampT={4} />;
};

// ---------- S14: DAY 4: you hold up the radio ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const pose = poseAt(t, [{ f: 0, p: standAt(sp, { yaw: 0, look: 0 }) }, { f: 10, p: { armR: { a: 160, b: 10 }, armL: { a: 150, b: 10 }, squash: -0.04 }, ease: backOut }, { f: 16, p: { squash: 0 } }]);
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="d14" stage={FULL} cx={h.x} cy={h.y + 40 * sp.scale} z={[2.2, 2.35]} who={[{ look: YOU, pose, face: [[0, 'neutral'], [10, 'happy']] }]}
      over={<Tag x={300} y={170} t={t - 2} text="DAY 4" w={220} />}>
      <CrankRadio x={h.x} y={h.y - 105 * sp.scale * Math.min(1, t / 10)} s={0.6 * sp.scale} crank={0} />
    </Room>
  );
};

// ---------- S15 / S17: macro crank, slow then faster ----------
const Crank: React.FC<{ t: number; len: number; speed: number }> = ({ t, len, speed }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#4A4E58" />
    <CrankRadio x={860} y={600} s={5} crank={t * speed} />
    {speed > 30 ? [0, 1, 2].map((i) => <path key={i} d={`M ${1250 + i * 30} ${380 + i * 40} q 60 120 0 240`} stroke="#F6EFE3" strokeWidth={6} fill="none" opacity={0.5} />) : null}
  </g>
);
export const S15: React.FC<ShotProps> = ({ t, len }) => <Crank t={t} len={len} speed={14} />;
export const S17: React.FC<ShotProps> = ({ t, len }) => <Crank t={t} len={len} speed={40} />;

// ---------- S16 / S18 / S20: STATIC ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => <Static t={t} len={len} k={1} label="KSSHHH" />;
export const S18: React.FC<ShotProps> = ({ t, len }) => <Static t={t} len={len} k={2} label="KSSHHHHH" />;
export const S20: React.FC<ShotProps> = ({ t, len }) => <Static t={t} len={len} k={3} label="KSSSHHHHHH!" />;

// ---------- S19: you spin harder, sweating ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const spin = Math.sin(t * 1.8);
  const pose = full(t, standAt(sp, { yaw: 0.3, look: 0.3, headTilt: 6, armR: { a: 80 + spin * 30, b: 60 }, armL: { a: 60, b: 70 } }));
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="d19" stage={FULL} cx={h.x + 40} cy={h.y + 60 * sp.scale} z={[2.8, 2.95]} who={[{ look: YOU, pose: standAt(sp, { yaw: 0.3, look: 0.3, headTilt: 6, armR: { a: 80 + spin * 30, b: 60 }, armL: { a: 60, b: 70 } }), face: [[0, 'tired']] }]}>
      <CrankRadio x={h.x + 70 * sp.scale} y={h.y + 170 * sp.scale} s={0.5 * sp.scale} crank={t * 60} />
      {[0, 1].map((i) => <path key={i} d={`M ${h.x - 50 + i * 100} ${h.y - 40 + ((t * 3 + i * 10) % 30)} q 6 10 0 14 q -6 -4 0 -14`} fill="#7FD4FF" />)}
    </Room>
  );
};

// ---------- S21: Max: maybe it's broken ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const m = stand(R, 0.4, 0.42);
  const y = stand(R, 0.6, 0.45);
  return (
    <Room t={t} len={len} id="d21" stage={FULL} cx={(m.x + y.x) / 2} cy={m.y - 140 * m.scale} z={[1.8, 1.9]}
      who={[
        { look: MAX, pose: standAt(m, { yaw: 0.6, look: 0.6, armR: { a: 60, b: 70 }, headTilt: 8 }), face: [[0, 'oops']] },
        { look: YOU, pose: standAt(y, { yaw: -0.5, look: -0.3, armL: { a: 60, b: 70 } }), face: [[0, 'neutral']] },
      ]}>
      <CrankRadio x={y.x - 60 * y.scale} y={y.y - 40 * y.scale} s={0.3 * y.scale} />
      <g transform={`translate(${m.x} ${m.y}) scale(${1 / 1.85})`}><Tag x={0} y={-640} t={t - 8} text="MAYBE IT'S BROKEN" w={480} /></g>
    </Room>
  );
};

// ---------- S22: you: maybe the world is just quiet ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.6, 0.45);
  const pose = full(t, standAt(sp, { yaw: 0, look: 0.2, headTilt: -6, armL: { a: 60, b: 70 } }));
  const h = headOf(pose);
  const dark = kf(t, [[0, 0], [len, 0.4]]);
  return (
    <Room t={t} len={len} id="d22" stage={FULL} cx={h.x} cy={h.y + 20} z={[3.4, 3.8]} who={[{ look: YOU, pose: standAt(sp, { yaw: 0, look: 0.2, headTilt: -6, armL: { a: 60, b: 70 } }), face: [[0, 'neutral'], [30, 'worried']] }]}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={dark} />
    </Room>
  );
};

// ---------- S23-S25: flashlight, another, the banana ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => <ItemPop t={t} len={len} bg="#2A3A5A" label="FLASHLIGHT"><Flashlight s={1.8} /></ItemPop>;
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#2A3A5A" label="ANOTHER ONE">
    <g transform="translate(0 -110)"><Flashlight s={1.4} /></g>
    <g transform="translate(40 110)"><Flashlight s={1.4} /></g>
  </ItemPop>
);
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#3A2A5A" label="BANANA FLASHLIGHT">
    <BananaLight x={-60} y={0} s={4} rot={-8} on={clamp((t - 12) / 4)} />
  </ItemPop>
);

// ---------- S26 / S27 / S30 / S31: Mom and the receipt ----------
const MOMSPOT = stand(R, 0.36, 0.45);
const MomR: React.FC<{ t: number; len: number; id: string; z: [number, number]; face: [number, Expr][]; pose?: Partial<Pose>; tagText?: string; receipt?: number; close?: boolean }> = ({ t, len, id, z, face, pose = {}, tagText, receipt = 1, close }) => {
  const p = full(t, standAt(MOMSPOT, { yaw: 0.2, look: 0.3, armR: { a: 110, b: 20 }, armL: { a: 90, b: 40 }, ...pose }));
  const h = headOf(p);
  const hand = { x: h.x + 120 * MOMSPOT.scale, y: h.y + 40 * MOMSPOT.scale };
  const floor = MOMSPOT.y + 200 * MOMSPOT.scale;
  const end = lerp(hand.y + 20, floor, receipt);
  return (
    <Room t={t} len={len} id={id} stage={FULL} cx={close ? h.x : h.x + 60} cy={close ? h.y + 20 : h.y + 120 * MOMSPOT.scale} z={z}
      who={[{ look: MOM, pose: standAt(MOMSPOT, { yaw: 0.2, look: 0.3, armR: { a: 110, b: 20 }, armL: { a: 90, b: 40 }, ...pose }), face }]}>
      <path d={`M ${hand.x - 12} ${hand.y} L ${hand.x + 12} ${hand.y} L ${hand.x + 16} ${end} L ${hand.x - 8} ${end} Z`} fill="#F6EFE3" stroke="#B8B0A0" strokeWidth={2} />
      {Array.from({ length: Math.floor((end - hand.y) / 18) }).map((_, i) => <path key={i} d={`M ${hand.x - 6} ${hand.y + 10 + i * 18} L ${hand.x + 8} ${hand.y + 10 + i * 18}`} stroke="#8A8270" strokeWidth={2} />)}
      {tagText ? <g transform={`translate(${h.x} ${h.y}) scale(${1 / z[0]})`}><Tag x={-360} y={-220} t={t - 6} text={tagText} w={260} /></g> : null}
    </Room>
  );
};
export const S26: React.FC<ShotProps> = ({ t, len }) => <MomR t={t} len={len} id="d26" z={[1.9, 2.0]} face={[[0, 'neutral'], [10, 'shock']]} receipt={easeOut(clamp(t / 20))} />;
export const S27: React.FC<ShotProps> = ({ t, len }) => <MomR t={t} len={len} id="d27" z={[3.2, 3.4]} face={[[0, 'worried']]} tagText="WHY?" close />;
export const S30: React.FC<ShotProps> = ({ t, len }) => <MomR t={t} len={len} id="d30" z={[3.2, 3.3]} face={[[0, 'tired']]} pose={{ yaw: 0.25 * Math.sin(t / 2.2), look: 0.3 * Math.sin(t / 2.2) }} close />;
export const S31: React.FC<ShotProps> = ({ t, len }) => <MomR t={t} len={len} id="d31" z={[3.5, 3.7]} face={[[0, 'happy']]} pose={{ headTilt: 6 }} close />;

// ---------- S28 / S29: you, the banana light: SAFETY, BANANA SAFETY ----------
const YOUSPOT = stand(R, 0.6, 0.45);
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(YOUSPOT, { yaw: -0.4, look: -0.5, armR: { a: 120, b: 60 } }));
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="d28" stage={FULL} cx={h.x} cy={h.y + 40} z={[3.1, 3.2]} who={[{ look: YOU, pose: standAt(YOUSPOT, { yaw: -0.4, look: -0.5, armR: { a: 120, b: 60 } }), face: [[0, 'cool']] }]}>
      <BananaLight x={h.x + 70 * YOUSPOT.scale} y={h.y + 40 * YOUSPOT.scale} s={0.6 * YOUSPOT.scale} rot={-30} />
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 3.1})`}><Tag x={340} y={-220} t={t - 6} text="SAFETY" w={240} /></g>
    </Room>
  );
};
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(YOUSPOT, { yaw: 0, look: 0, armR: { a: 130, b: 90 } }));
  const h = headOf(pose);
  const on = t > 8 ? 1 : 0;
  return (
    <g>
      <Room t={t} len={len} id="d29" stage={FULL} cx={h.x} cy={h.y + 20} z={[3.6, 3.7]} who={[{ look: YOU, pose: standAt(YOUSPOT, { yaw: 0, look: 0, armR: { a: 130, b: 90 } }), face: [[0, 'smug'], [8, 'dizzy']] }]}>
        <BananaLight x={h.x + 60 * YOUSPOT.scale} y={h.y + 30 * YOUSPOT.scale} s={0.6 * YOUSPOT.scale} rot={200} on={0} />
        {on ? <Glow x={h.x} y={h.y} r={260} o={0.8} /> : null}
      </Room>
      <rect x={0} y={0} width={1920} height={1080} fill="#FFF6D0" opacity={on * 0.35} />
      <Tag x={960} y={150} t={t - 10} text="BANANA SAFETY" w={420} />
    </g>
  );
};

// ---------- S32: wide: the stocked basement, you proud ----------
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="d32" stage={FULL} cx={960} cy={560} z={[1.2, 1.15]}
    who={[{ look: YOU, pose: standAt(SPOT.mid, { yaw: 0, look: 0, armL: { a: 40, b: 120 }, armR: { a: 40, b: 120 } }), face: [[0, 'happy']] }]}>
    <BananaLight x={R.P(0.6, 0.86, 0.45).x} y={R.P(0.6, 0.86, 0.45).y} s={0.4} />
  </Room>
);

// ---------- S33: schematic: the bunker progress bar: IT'S WORKING ----------
export const S33: React.FC<ShotProps> = ({ t, len }) => {
  const p = lerp(0, 0.4, easeOut(clamp((t - 4) / 24)));
  const items = ['TAPE', 'SNACKS', 'RADIO', 'LIGHTS'];
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.04]]))}>
      <Schematic t={t + 300} id="d33" />
      <SchLabel x={960} y={250} t={t} text="BUNKER" size={64} color={SCH.live} />
      <rect x={360} y={420} width={1200} height={110} rx={20} fill="none" stroke={SCH.line} strokeWidth={8} />
      <rect x={376} y={436} width={1168 * p} height={78} rx={12} fill={SCH.live} />
      <text x={960} y={500} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#F6EFE3">{`${Math.round(p * 100)}%`}</text>
      {items.map((s, i) => (
        <g key={s} opacity={clamp((t - 6 - i * 5) / 4)}>
          <text x={460 + i * 330} y={700} fontFamily={FONT.ui} fontSize={44} fill={SCH.line}>{s}</text>
          <path d={`M ${400 + i * 330} 685 l 14 14 l 26 -30`} stroke="#4CC774" strokeWidth={8} fill="none" strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};
