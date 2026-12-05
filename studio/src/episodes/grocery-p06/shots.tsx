import React from 'react';
import {
  Hero, poseAt, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, Grocery, GroceryAisle, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, StoreWide, InsertStage, Shadow, Chip,
  ChapterCard, Pharmacy, SCALE, Dunkley, HERO, handOf, INK, GOLD, RED, CREAM,
} from '../grocery-common';
import { Courtyard, Storefront } from '../grocery-p01/shots';
import { LEMON, Stopwatch, FreezerWide, FreezerSoft, IceSandwich, Star4, Heart } from '../grocery-p05/shots';

// Grocery full video, part 6: the hour ends, Emma at the door ("I'm counting on you"), 25 days left, 171 lb,
// chapter Five (the frozen aisle: nuggets, pizza, waffles, fish sticks, every ice cream flavor, pickle ice cream),
// the cookie dough tub, brain freeze, white vision, the stool, "My wedding", Mr. Dunkley and the blanket, day eight
// (the chips aisle, salt, burning lips). Belly k: 0.72 -> 0.78. Emma wears the pale lemon jacket (LEMON) in this part.

const K = 0.74;
const EM_ARMS = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };

// ---------- props ----------

const Tub: React.FC<{ x: number; y: number; s?: number; c?: string; lid?: string; label?: string; rot?: number; empty?: boolean }> = ({ x, y, s = 1, c = '#F2C94A', lid = '#F6EFE3', label = '', rot = 0, empty = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={96} ry={12} fill="#000" opacity={0.32} />
    <path d="M -84 -150 L 84 -150 L 70 0 L -70 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 30 -150 L 84 -150 L 70 0 L 30 0 Z" fill="#000" opacity={0.16} />
    <ellipse cx={0} cy={-150} rx={86} ry={16} fill={empty ? '#3A2A1E' : lid} stroke={INK} strokeWidth={6} />
    {empty ? <ellipse cx={0} cy={-150} rx={60} ry={9} fill="#F6EFE3" opacity={0.7} /> : null}
    <rect x={-56} y={-110} width={112} height={56} rx={8} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
    <text y={-72} textAnchor="middle" fontFamily={FONT.ui} fontSize={label.length > 7 ? 18 : 22} fontWeight={800} letterSpacing={1} fill={INK}>{label}</text>
    <path d="M -64 -136 L -56 -20" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
  </g>
);

const Nuggets: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={20} rx={260} ry={22} fill="#000" opacity={0.34} />
    <path d="M -230 -10 L 230 -10 L 200 30 L -200 30 Z" fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[[-130, -70, 0], [-30, -90, 1], [80, -66, 2], [160, -96, 3], [-80, -150, 4], [30, -170, 5], [120, -170, 6]].map(([a, b, i], k) => (
      <g key={k} transform={`translate(${a} ${b}) rotate(${(i as number) * 23 - 40})`}>
        <path d="M -62 -10 Q -64 -52 -10 -54 Q 56 -60 66 -8 Q 62 40 4 44 Q -58 46 -62 -10 Z" fill="#D9A04E" stroke={INK} strokeWidth={6} />
        <path d="M -30 -34 Q 0 -44 30 -32" stroke="#F2C27A" strokeWidth={7} fill="none" strokeLinecap="round" />
        <circle cx={22} cy={10} r={6} fill="#B07A34" /><circle cx={-24} cy={18} r={5} fill="#B07A34" />
      </g>
    ))}
    <rect x={150} y={-34} width={90} height={40} rx={12} fill="#D9534F" stroke={INK} strokeWidth={5} />
  </g>
);

const PizzaBox: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={14} rx={280} ry={20} fill="#000" opacity={0.34} />
    <path d="M -250 -10 L 250 -10 L 220 24 L -220 24 Z" fill="#B88A56" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -250 -10 L -200 -140 L 200 -140 L 250 -10 Z" fill="#C99A62" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={-80} r={112} fill="#F2C27A" stroke={INK} strokeWidth={7} transform="scale(1 0.36) translate(0 -140)" />
    <ellipse cx={0} cy={-70} rx={106} ry={38} fill="#D9534F" opacity={0.9} />
    <ellipse cx={0} cy={-70} rx={96} ry={32} fill="#F2C94A" opacity={0.9} />
    {[[-50, -72], [10, -60], [50, -82], [-10, -86]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill="#B8352F" stroke={INK} strokeWidth={3} />)}
    <path d="M -230 -4 H 230" stroke="#FFFFFF" strokeWidth={5} opacity={0.2} />
  </g>
);

const Waffles: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={30} rx={260} ry={22} fill="#000" opacity={0.34} />
    {[[-90, -4, -6], [60, -64, 5]].map(([a, b, r], k) => (
      <g key={k} transform={`translate(${a} ${b}) rotate(${r})`}>
        <rect x={-130} y={-30} width={260} height={90} rx={22} fill="#D9A04E" stroke={INK} strokeWidth={7} />
        {[-80, -30, 20, 70].map((xx) => <path key={xx} d={`M ${xx} -26 V 56`} stroke="#A8702E" strokeWidth={5} />)}
        {[-4, 28].map((yy) => <path key={yy} d={`M -126 ${yy} H 126`} stroke="#A8702E" strokeWidth={5} />)}
        <path d="M -110 -16 H -40" stroke="#FFFFFF" strokeWidth={6} opacity={0.3} strokeLinecap="round" />
      </g>
    ))}
    <rect x={-40} y={-108} width={80} height={36} rx={8} fill="#F2C94A" stroke={INK} strokeWidth={5} />
  </g>
);

const FishSticks: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={260} ry={22} fill="#000" opacity={0.34} />
    {[[-110, -40, -6], [10, -20, 4], [120, -50, -3], [-30, -100, 8], [90, -110, -9]].map(([a, b, r], k) => (
      <g key={k} transform={`translate(${a} ${b}) rotate(${r})`}>
        <rect x={-72} y={-24} width={144} height={48} rx={14} fill="#D9A04E" stroke={INK} strokeWidth={6} />
        <path d="M -56 -12 H 20" stroke="#F2C27A" strokeWidth={6} strokeLinecap="round" />
        <circle cx={34} cy={6} r={5} fill="#B07A34" />
      </g>
    ))}
    <g transform="translate(200 -10)">
      <path d="M -40 0 Q -10 -40 30 -10 L 52 -34 L 52 34 L 30 10 Q -10 40 -40 0 Z" fill="#8FC3E8" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <circle cx={-18} cy={-4} r={4} fill={INK} />
    </g>
  </g>
);

const PickleScoop: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={110} rx={200} ry={20} fill="#000" opacity={0.34} />
    <path d="M -120 20 L -80 110 L 80 110 L 120 20 Z" fill="#E8C98A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {[-70, -20, 30, 80].map((a) => <path key={a} d={`M ${a} 24 L ${a * 0.72 + 4} 106`} stroke="#B8924A" strokeWidth={5} />)}
    <circle cx={0} cy={-30} r={128} fill="#9ACD6A" stroke={INK} strokeWidth={8} />
    <path d="M -90 -70 Q -40 -120 20 -112" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />
    {[[-40, -20], [30, -60], [50, 10], [-10, 40]].map(([a, b], i) => <ellipse key={i} cx={a} cy={b} rx={26} ry={12} fill="#5E9A3C" stroke={INK} strokeWidth={3} transform={`rotate(${i * 30} ${a} ${b})`} />)}
    <path d="M -60 40 q -10 30 -2 50 M 70 30 q 12 28 4 52" stroke="#7DB84E" strokeWidth={12} fill="none" strokeLinecap="round" />
  </g>
);

const Stool: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="#000" opacity={0.36} />
    <path d="M -70 -150 L -96 0 M 70 -150 L 96 0 M 0 -150 L 0 0" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M -70 -150 L -96 0 M 70 -150 L 96 0" stroke="#9AA2AC" strokeWidth={7} strokeLinecap="round" />
    <path d="M -84 -66 H 84" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <ellipse cx={0} cy={-156} rx={104} ry={22} fill="#D9534F" stroke={INK} strokeWidth={8} />
    <path d="M -92 -154 Q 0 -134 92 -154" stroke="#000" strokeWidth={5} fill="none" opacity={0.25} />
  </g>
);

const Blanket: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -300 -70 Q 0 -110 300 -70 L 330 70 Q 0 120 -330 70 Z" fill="#7AA3C9" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {[-200, -80, 40, 160, 260].map((a) => <path key={a} d={`M ${a} -84 Q ${a + 10} 0 ${a + 18} 92`} stroke="#4E78A0" strokeWidth={9} fill="none" />)}
    {[-70, 0, 70].map((b) => <path key={b} d={`M -310 ${b} Q 0 ${b + 30} 310 ${b}`} stroke="#F6EFE3" strokeWidth={7} fill="none" opacity={0.7} />)}
    <path d="M -250 -70 L -230 -20" stroke="#FFFFFF" strokeWidth={8} opacity={0.3} strokeLinecap="round" />
  </g>
);

const Salt: React.FC<{ x: number; y: number; s?: number; rot?: number; pour?: number }> = ({ x, y, s = 1, rot = 0, pour = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={120} ry={14} fill="#000" opacity={0.3} />
    <path d="M -80 0 L -90 -160 Q -90 -200 0 -200 Q 90 -200 90 -160 L 80 0 Z" fill="#E8F0F6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 20 -196 Q 90 -196 90 -160 L 80 0 L 30 0 Z" fill="#B8C6D2" opacity={0.7} />
    <ellipse cx={0} cy={-206} rx={62} ry={22} fill="#C9D0D6" stroke={INK} strokeWidth={7} />
    {[-24, 0, 24].map((a) => <circle key={a} cx={a} cy={-208} r={5} fill={INK} />)}
    <rect x={-64} y={-136} width={128} height={60} rx={8} fill="#2E6AA8" stroke={INK} strokeWidth={5} />
    <text y={-92} textAnchor="middle" fontFamily={FONT.ui} fontSize={42} fontWeight={800} letterSpacing={4} fill={CREAM}>SALT</text>
    {pour > 0 ? Array.from({ length: 16 }).map((_, i) => <circle key={i} cx={-30 + rnd(51, i) * 60} cy={-230 - ((pour * 400 + i * 24) % 380)} r={4} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />) : null}
  </g>
);

const ChipsBag: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number }> = ({ x, y, s = 1, c = '#E9C46A', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={100} ry={12} fill="#000" opacity={0.3} />
    <path d="M -84 0 L -92 -250 L -70 -266 L -50 -250 L -30 -266 L -10 -250 L 10 -266 L 30 -250 L 50 -266 L 70 -250 L 92 -250 L 84 0 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 30 -250 L 92 -250 L 84 0 L 30 0 Z" fill="#000" opacity={0.15} />
    <ellipse cx={0} cy={-130} rx={52} ry={44} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
    <text y={-122} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={800} letterSpacing={1} fill="#D9534F">SALTY</text>
    <path d="M -64 -220 L -60 -30" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
  </g>
);

/** Pip lying flat on the floor, spun -86, like p04. */
const lying = (x: number, y: number, sc: number, extra: Record<string, unknown> = {}) =>
  P(x, y, sc, { yaw: 0, look: 0, spin: -86, armL: { a: 30, b: 0 }, armR: { a: 30, b: 0 }, ...extra } as any);

const DoorWide: React.FC<{ t: number; open?: number; children?: React.ReactNode }> = ({ t, open = 1, children }) => (
  <g>
    <Courtyard t={t} dim={0.08} />
    <Storefront x={1300} y={430} s={0.92} t={t} />
    <rect x={1198} y={476} width={204} height={148} fill="#0E1018" stroke={INK} strokeWidth={5} />
    <rect x={1198} y={476} width={102 - 94 * open} height={148} fill="#9FC2D6" fillOpacity={0.55} stroke={INK} strokeWidth={5} />
    <rect x={1300 + 94 * open} y={476} width={102 - 94 * open} height={148} fill="#9FC2D6" fillOpacity={0.55} stroke={INK} strokeWidth={5} />
    {children}
  </g>
);

/** The Fairmart exit seen from inside: a frame with sliding glass doors onto the dusk car park. open 0..1. */
export const ExitDoor: React.FC<{ t: number; id: string; label?: string; open?: number; z?: number; x?: number; y?: number; children?: React.ReactNode }> = ({ t, id, label = 'EXIT', open = 0, z = 1, x = 960, y = 540, children }) => (
  <Cam x={x} y={y} z={z}>
    <Grocery t={t + 40} id={id} />
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#4A4A7A" />
        <stop offset="0.65" stopColor="#B9788A" />
        <stop offset="1" stopColor="#E0A070" />
      </linearGradient>
    </defs>
    <Shadow x={1300} y={918} rx={380} ry={24} o={0.4} />
    <rect x={990} y={250} width={620} height={665} rx={12} fill="#3A404C" stroke={INK} strokeWidth={8} />
    <rect x={1030} y={350} width={540} height={560} fill={`url(#${id}sky)`} stroke={INK} strokeWidth={5} />
    <path d="M 1030 700 h 70 v -50 h 90 v 34 h 80 v -74 h 100 v 56 h 90 v -36 h 110 v 70 L 1570 760 L 1030 760 Z" fill="#4A3E5A" />
    <rect x={1030} y={752} width={540} height={158} fill="#4C4652" />
    {[1090, 1230, 1370, 1510].map((a) => <path key={a} d={`M ${a} 790 l ${(a - 1300) * 0.28} 110`} stroke="#D9D2C0" strokeWidth={6} opacity={0.5} />)}
    <g transform="translate(1160 790)">
      <path d="M -90 0 L -80 -32 L -50 -34 L -30 -60 L 40 -60 L 62 -34 L 92 -28 L 94 0 Z" fill="#6A7FA6" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[-54, 56].map((a) => <circle key={a} cx={a} cy={2} r={17} fill="#22222A" stroke={INK} strokeWidth={4} />)}
    </g>
    <path d="M 1500 760 V 520 h -40" stroke={INK} strokeWidth={10} fill="none" />
    <ellipse cx={1452} cy={526} rx={20} ry={9} fill="#F2D9A0" />
    {[0, 1].map((side) => {
      const gx = side ? 1300 + 232 * open : 1030 - 0;
      const w = 270 - 232 * open;
      return (
        <g key={side}>
          <rect x={gx} y={350} width={w} height={560} fill="#BFE0F0" fillOpacity={0.2} stroke={INK} strokeWidth={7} />
          <path d={`M ${gx + w * 0.2} 380 l ${w * 0.35} 0 l ${-w * 0.35} 170 Z`} fill="#FFFFFF" opacity={0.18} />
          <rect x={side ? gx + 14 : gx + w - 24} y={600} width={10} height={90} rx={5} fill="#C9D0D6" stroke={INK} strokeWidth={3} />
        </g>
      );
    })}
    <rect x={1180} y={268} width={240} height={66} rx={10} fill="#2E7A5E" stroke={INK} strokeWidth={5} />
    <text x={1300} y={316} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={8} fill={CREAM}>{label}</text>
    <rect x={1050} y={908} width={500} height={34} rx={8} fill="#5A3A3A" stroke={INK} strokeWidth={4} />
    {children}
    <Vignette id={`${id}ex`} o={0.35} />
  </Cam>
);

/** Mr. Dunkley down on one knee, facing left. hip sits low: ground - 86 * scale. */
const kneel = (x: number, ground: number, sc: number, extra: Record<string, unknown> = {}) =>
  P(x, ground - 96 * sc, sc, { yaw: -0.35, look: -0.7, facing: -1, legL: { a: 86, b: -86 }, legR: { a: -4, b: -86 }, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, ...extra } as any);

// ---------- shots ----------

// "She smiles."
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s1" x={960} z={1.5} dim={0.24} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(960, groundY(1.9, 1020), 1.9, { yaw: 0.05, look: 0.1, ...EM_ARMS, headTilt: kf(t, [[0, 0], [20, 3]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
  </g>
);

// "Sure it is." : knowing look, sunglasses pushed up
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s2" x={1000} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(960, 470, 3.2, { yaw: -0.12, look: -0.4, ...EM_ARMS, headTilt: kf(t, [[0, 2], [16, -3]]), glasses: 1 - seg(t, 6, 14) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
  </g>
);

// "The hour ends." : stopwatch at zero
const S3: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p6s3" top="#6A5A66" edge="#463A46">
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      <Stopwatch x={960} y={660} s={1.1} text={t < 10 ? '00:03' : t < 18 ? '00:01' : '00:00'} run={1} />
      <g transform={`translate(${(t > 20 ? Math.sin(t * 2.6) * 4 : 0) + 960} 280)`} opacity={seg(t, 20, 24)}>
        <path d="M -200 0 L -150 -30 M 200 0 L 150 -30 M -230 50 L -170 40 M 230 50 L 170 40" stroke={RED} strokeWidth={9} strokeLinecap="round" />
      </g>
    </Cam>
  </InsertStage>
);

// "She leaves." : Emma walks off down the aisle
const S4: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p6s4" z={1.15 + 0.03 * clamp(t / len)} y={620}>
    <Hero look={LEMON} pose={{ ...walkPose(kf(t, [[0, 900], [40, 1500]]), t / 3.4, 940, 1.2 - 0.003 * t, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.7} />
    <Pip pose={{ ...P(560, groundY(1.35, 960), 1.35, { yaw: 0.28, look: 0.7, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [16, 'happy']]) }} k={K} />
  </StoreWide>
);

// "At the door," : Fairmart doors, Emma stops
const S5: React.FC<ShotProps> = ({ t, len }) => (
  <ExitDoor t={t} id="p6s5" open={easeOut(seg(t, 8, 24))} z={1.12 + 0.04 * clamp(t / len)} x={1080} y={620}>
    <Hero look={LEMON} pose={{ ...walkPose(kf(t, [[0, 760], [30, 1180]]), t / 3.2, 950, 1.5, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.7} />
  </ExitDoor>
);

// "she turns." : over the shoulder, she turns back
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s6" x={1000} z={1.6} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(1040, groundY(1.9, 1020), 1.9, { yaw: kf(t, [[0, 0.8], [14, -0.35]]), look: kf(t, [[0, 0.7], [14, -0.7]]), ...EM_ARMS, headTilt: kf(t, [[0, 4], [20, -2]]) }), ...faceAt(t, [[0, 'neutral'], [14, 'suspicious']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
    <g style={{ filter: 'blur(6px)' }}>
      <Pip pose={{ ...close(300, 640, 3.4, { yaw: 0, look: 0, back: true, ...ARMS }) }} k={0} shadow={0} />
    </g>
    <Vignette id="p6s6v" o={0.45} />
  </g>
);

// "Don't stop." : finger pointed straight at us
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s7" x={960} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(960, 470, 3.2, { yaw: 0, look: 0, armR: { a: 70, b: 4 }, armL: { a: 14, b: -6 }, handR: 'point', headTilt: kf(t, [[0, 0], [8, -3]]) }), ...faceAt(t, [[0, 'suspicious']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
  </g>
);

// "I'm counting on you." : softer, a small smile, one heart
const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s8" x={960} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(900, 470, 3.2, { yaw: 0.1, look: 0.2, ...EM_ARMS, headTilt: kf(t, [[0, -3], [18, 2]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) }} rimId="rimSoft" shadow={0} />
      <g opacity={seg(t, 8, 16)} transform={`translate(0 ${-seg(t, 8, 28) * 40})`}><Heart x={1340} y={380} s={0.9} /></g>
    </Cam>
  </g>
);

// "You smile like an idiot." : the dopey grin, the crow unimpressed
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s9" x={900} z={1.8} dim={0.28} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 480, 3.3, { yaw: 0.1, look: 0.3, ...ARMS, headTilt: Math.sin(t * 0.3) * 5 }), ...faceAt(t, [[0, 'happy'], [14, 'happy']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "Twenty-five days left." : calendar, five days crossed
const S10: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p6cal" />
    <g transform="translate(960 560)">
      <rect x={-430} y={-300} width={860} height={600} rx={24} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
      <rect x={-430} y={-300} width={860} height={92} rx={24} fill="#D9534F" stroke={INK} strokeWidth={6} />
      <text x={0} y={-238} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={4} fill={CREAM}>30 DAYS</text>
      {Array.from({ length: 30 }).map((_, i) => {
        const c = i % 6;
        const r = Math.floor(i / 6);
        const done = i < 5;
        return (
          <g key={i}>
            <rect x={-360 + c * 122} y={-160 + r * 82} width={96} height={62} rx={10} fill={done ? '#C9CDD4' : '#FFFFFF'} stroke={INK} strokeWidth={4} />
            <text x={-312 + c * 122} y={-118 + r * 82} textAnchor="middle" fontFamily={FONT.ui} fontSize={28} fontWeight={700} fill={INK} opacity={done ? 0.4 : 1}>{i + 1}</text>
            {done ? <path d={`M ${-346 + c * 122} ${-150 + r * 82} L ${-278 + c * 122} ${-98 + r * 82} M ${-278 + c * 122} ${-150 + r * 82} L ${-346 + c * 122} ${-98 + r * 82}`} stroke={RED} strokeWidth={7} strokeLinecap="round" opacity={pop(t, 4 + i * 2, 6)} /> : null}
          </g>
        );
      })}
    </g>
    <Chip x={960} y={160} t={t - 30} text="25 DAYS LEFT" size={64} bg={GOLD} />
  </g>
);

// "One hundred seventy-one pounds."
const S11: React.FC<ShotProps> = ({ t, len }) => {
  const n = 168 + Math.round(easeOut(seg(t, 4, 36)) * 3);
  return (
    <Cam z={2.35 + 0.2 * clamp(t / len)} x={928} y={420}>
      <Pharmacy t={t} id="p6s11" read={`${n} LB`} />
    </Cam>
  );
};

// "Five: the frozen aisle."
const S12: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p6c"
    n="5"
    title="THE FROZEN AISLE"
    icons={(
      <g transform="scale(1.8) translate(0 -20)">
        <Tub x={-150} y={50} s={0.4} c="#E98AA8" label="BERRY" />
        <Tub x={-50} y={50} s={0.4} c="#8FC3E8" label="MINT" />
        <Tub x={50} y={50} s={0.4} c="#F2C94A" label="VANILLA" />
        <IceSandwich x={170} y={30} s={0.4} />
      </g>
    )}
  />
);

// "Days six and seven."
const S13: React.FC<ShotProps> = ({ t }) => {
  const k = pop(t, 0, 10);
  return (
    <g>
      <Schematic t={t} id="p6d" />
      <g transform={`translate(960 ${300 + (1 - k) * 30})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={100} fontWeight={800} letterSpacing={14} fill={SCH.line}>DAYS</text>
      </g>
      <g transform={`translate(${620 - (1 - pop(t, 6, 8)) * 200} 720)`} opacity={pop(t, 6, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={360} fontWeight={800} fill={SCH.live}>6</text>
      </g>
      <g transform={`translate(960 720)`} opacity={pop(t, 12, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={120} fontWeight={800} fill={SCH.line}>&</text>
      </g>
      <g transform={`translate(${1300 + (1 - pop(t, 16, 8)) * 200} 720)`} opacity={pop(t, 16, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={360} fontWeight={800} fill={SCH.live}>7</text>
      </g>
    </g>
  );
};

const FoodInsert: React.FC<{ t: number; len: number; id: string; children: React.ReactNode }> = ({ t, len, id, children }) => (
  <g>
    <FreezerSoft t={t} id={id} z={1.9} dim={0.34} />
    <rect x={-40} y={820} width={2000} height={300} fill="#CFE0EA" opacity={0.92} />
    <rect x={-40} y={820} width={2000} height={12} fill="#FFFFFF" opacity={0.5} />
    <path d="M -40 820 L 1960 820" stroke={INK} strokeWidth={6} />
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>{children}</Cam>
    <Vignette id={`${id}b`} o={0.38} />
  </g>
);

// "Nuggets." / "Pizza." / "Waffles." / "Fish sticks."
const S14: React.FC<ShotProps> = ({ t, len }) => <FoodInsert t={t} len={len} id="p6s14"><Nuggets x={960} y={820} s={2.1} /></FoodInsert>;
const S15: React.FC<ShotProps> = ({ t, len }) => <FoodInsert t={t} len={len} id="p6s15"><PizzaBox x={960} y={820} s={2.1} rot={Math.sin(t * 0.2) * 1.5} /></FoodInsert>;
const S16: React.FC<ShotProps> = ({ t, len }) => <FoodInsert t={t} len={len} id="p6s16"><Waffles x={960} y={830} s={2.1} /></FoodInsert>;
const S17: React.FC<ShotProps> = ({ t, len }) => <FoodInsert t={t} len={len} id="p6s17"><FishSticks x={900} y={840} s={2.0} /></FoodInsert>;

// "Ice cream in every flavor ever invented." : the freezer aisle, tubs on the floor display, Survivron walks
const FLAVORS: [string, string][] = [['#F2C94A', 'VANILLA'], ['#6A4A3A', 'CHOC'], ['#E98AA8', 'BERRY'], ['#8FC3E8', 'MINT'], ['#F29A4A', 'MANGO'], ['#9A7AC8', 'GRAPE'], ['#6AA454', 'PISTA'], ['#D9534F', 'CHERRY']];
const S18: React.FC<ShotProps> = ({ t, len }) => (
  <FreezerWide t={t} id="p6s18" z={1.1 + 0.07 * clamp(t / len)} y={600}>
    {FLAVORS.map(([c, l], i) => <Tub key={i} x={380 + i * 165} y={930 - (i % 2) * 22} s={0.85} c={c} label={l} />)}
    <Pip pose={{ ...walkPose(kf(t, [[0, 500], [50, 1100]]), t / 3.4, 1040, 1.45, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral'], [20, 'happy']]) }} k={K} />
  </FreezerWide>
);

// "And some flavors that should never have been invented." : weird flavors
const WEIRD: [string, string][] = [['#C9B890', 'ANCHOVY'], ['#7A6A5A', 'GRAVY'], ['#9ACD6A', 'PICKLE'], ['#E9A8A0', 'BACON'], ['#8A8A5A', 'MEATLOAF']];
const S19: React.FC<ShotProps> = ({ t, len }) => (
  <FoodInsert t={t} len={len} id="p6s19">
    {WEIRD.map(([c, l], i) => <Tub key={i} x={380 + i * 290} y={840 - (i % 2) * 14} s={1.7} c={c} label={l} rot={(i - 2) * 3} />)}
  </FoodInsert>
);

// "that should never have been invented." : he reads a tub, the crow recoils
const S20: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...P(840, groundY(1.9, 1020), 1.9, { yaw: 0.22, look: 0.6, armL: { a: 20, b: 30 }, armR: { a: 62, b: 50 }, headTilt: kf(t, [[0, 0], [14, 5]]) }), ...faceAt(t, [[0, 'neutral'], [10, 'suspicious'], [22, 'scared']]) };
  const h = handOf(pose, 'R');
  return (
    <g>
      <FreezerSoft t={t} id="p6s20" x={900} z={1.5} dim={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
        <Pip pose={pose} k={K} />
        <Tub x={h.x + 60} y={h.y + 80} s={0.95} c="#C9B890" label="ANCHOVY" rot={-6} />
        <circle cx={h.x + 2} cy={h.y} r={24} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
      </Cam>
    </g>
  );
};

// "Pickle ice cream." : the green scoop
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <FoodInsert t={t} len={len} id="p6s21"><PickleScoop x={960} y={700} s={2.0} /></FoodInsert>
);

// "You regret it instantly." : green around the gills
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s22" x={960} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960 + Math.sin(t * 1.3) * 3, 480, 3.3, { yaw: 0, look: 0, ...ARMS, headTilt: kf(t, [[0, 0], [12, -5]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'scared'], [20, 'shocked']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "You eat a full tub of cookie dough ice cream" : on a stool with the tub
const S23: React.FC<ShotProps> = ({ t, len }) => (
  <FreezerWide t={t} id="p6s23" z={1.5 + 0.05 * clamp(t / len)} y={680} x={960}>
    <Stool x={960} y={1010} s={1.4} />
    <Pip pose={{ ...P(960, 1010 - 240 * 1.0, 1.1, { yaw: 0.2, look: 0.5, legL: { a: 80, b: -80 }, legR: { a: 84, b: -84 }, armL: { a: 70, b: 70 }, armR: { a: 60 + 14 * Math.sin(t * 0.4), b: 80 } }), ...faceAt(t, [[0, 'happy']]) }} k={K} />
    <Tub x={1130} y={870} s={0.9} c="#C99A6A" label="COOKIE DOUGH" />
  </FreezerWide>
);

// "cookie dough ice cream" : the tub and a spoon, huge
const S24: React.FC<ShotProps> = ({ t, len }) => (
  <FoodInsert t={t} len={len} id="p6s24">
    <Tub x={960} y={840} s={3.2} c="#C99A6A" lid="#F6EFE3" label="COOKIE DOUGH" />
    <g transform={`translate(1220 ${420 + Math.sin(t * 0.4) * 10}) rotate(24)`}>
      <path d="M 0 0 L 0 -200" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M 0 0 L 0 -200" stroke="#C9D0D6" strokeWidth={11} strokeLinecap="round" />
      <ellipse cx={0} cy={26} rx={44} ry={56} fill="#C9D0D6" stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={24} rx={30} ry={38} fill="#F6EFE3" />
    </g>
  </FoodInsert>
);

// "in one sitting." : the pile of empty tubs around the stool
const S25: React.FC<ShotProps> = ({ t, len }) => (
  <FreezerWide t={t} id="p6s25" z={1.2 + 0.05 * clamp(t / len)} y={660} x={960}>
    {[[560, 1040, -8], [700, 1010, 6], [1240, 1020, 10], [1380, 1050, -12], [820, 1060, 3], [1110, 1070, -5]].map(([x, y, r], i) => (
      <Tub key={i} x={x} y={y} s={1.0} c={['#C99A6A', '#E98AA8', '#8FC3E8'][i % 3]} label="COOKIE" rot={r} empty />
    ))}
    <Stool x={960} y={1010} s={1.4} />
    <Pip pose={{ ...P(960, 1010 - 240, 1.1, { yaw: 0.2, look: 0.5, legL: { a: 80, b: -80 }, legR: { a: 84, b: -84 }, armL: { a: 30, b: 30 }, armR: { a: 30, b: 30 } }), ...faceAt(t, [[0, 'happy'], [26, 'neutral']]) }} k={K + 0.04} wob={Math.sin(t * 0.3) * 0.02} />
  </FreezerWide>
);

// "Your brain freezes." : the headache, ice stars
const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s26" x={960} z={1.9} dim={0.3} />
    <rect width={1920} height={1080} fill="#6AA4D8" opacity={0.22} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960 + Math.sin(t * 2.1) * 5, 480, 3.3, { yaw: 0, look: 0, ...ARMS, headTilt: kf(t, [[0, 0], [8, 6], [16, -6], [24, 4]]) }), ...faceAt(t, [[0, 'shocked'], [18, 'scared']]) }} k={K} shadow={0} />
      {[[640, 250, 36], [1300, 230, 44], [760, 160, 26], [1190, 120, 30], [980, 90, 24]].map(([x, y, r], i) => <Star4 key={i} x={x} y={y + Math.sin(t * 0.5 + i) * 10} r={r} c="#CFE8F6" o={pop(t, 4 + i * 3, 6)} />)}
    </Cam>
  </g>
);

// "Your vision goes white." : the frame whites out
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s27" x={960} z={1.9} dim={0.3} />
    <Cam z={1.05 + 0.1 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 480, 3.3, { yaw: 0, look: 0, ...ARMS, headTilt: kf(t, [[0, 0], [20, 4]]) }), ...faceAt(t, [[0, 'shocked'], [24, 'tired']]) }} k={K} shadow={0} />
    </Cam>
    <rect width={1920} height={1080} fill="#FFFFFF" opacity={0.12 + 0.8 * easeOut(seg(t, 8, 44))} />
  </g>
);

// "You fall off the stool." : topple
const S28: React.FC<ShotProps> = ({ t, len }) => {
  const f = easeOut(seg(t, 4, 18));
  return (
    <FreezerWide t={t} id="p6s28" z={1.25 + 0.04 * clamp(t / len)} y={680} x={960}>
      <g transform={`rotate(${f * 40} 1000 1010)`}><Stool x={960} y={1010} s={1.4} /></g>
      <Shadow x={940} y={1030} rx={260} ry={22} o={0.4 * f} />
      <Pip pose={{ ...P(kf(t, [[0, 960], [8, 920], [20, 780]]), kf(t, [[0, 770], [10, 800], [20, 968]]), 1.1, { yaw: 0.2, look: 0, spin: kf(t, [[0, 0], [8, 10], [20, -86]]), legL: { a: 60, b: -60 }, legR: { a: 80, b: -80 }, armL: { a: 120, b: 20 }, armR: { a: 120, b: 20 } }), ...faceAt(t, [[0, 'shocked'], [20, 'tired']]) }} k={K + 0.04} shadow={0} />
    </FreezerWide>
  );
};

// "You lie there whispering," : flat on the floor, ceiling lights
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <FreezerWide t={t} id="p6s29" z={1.4 + 0.05 * clamp(t / len)} y={780} x={900}>
    <Shadow x={860} y={1030} rx={300} ry={24} o={0.45} />
    <Pip pose={{ ...lying(860, 968, 1.3), ...faceAt(t, [[0, 'tired']]) }} k={K + 0.04} shadow={0} />
    {[0, 1, 2].map((i) => <Tub key={i} x={1280 + i * 90} y={1040 + (i % 2) * 14} s={0.8} c="#C99A6A" label="COOKIE" rot={i * 12 - 10} empty />)}
  </FreezerWide>
);

// "My wedding." : close, whispering, eyes to the ceiling
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s30" x={900} z={2.1} dim={0.36} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.2, { yaw: 0.05, look: -0.2, ...ARMS, spin: -14, headTilt: kf(t, [[0, 0], [10, 3]]) }), ...faceAt(t, [[0, 'tired'], [8, 'worried']]) }} k={K} shadow={0} />
      <g opacity={seg(t, 6, 14)}><Heart x={1380} y={300} s={0.8} /><Heart x={1480} y={400} s={0.5} /></g>
    </Cam>
  </g>
);

// "My wedding." (again) : the crow, deadpan
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s31" x={1000} z={2.1} dim={0.36} />
    <Cam z={1.05 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 540, 3.5, { yaw: 0.35, look: 0.5, ...ARMS, spin: -10, headTilt: 3 }), ...faceAt(t, [[0, 'worried'], [12, 'tired']]) }} k={K} shadow={0} />
      <g opacity={seg(t, 10, 16)}><Heart x={1400} y={280} s={0.8} /></g>
    </Cam>
  </g>
);

// "Mr. Dunkley kneels down beside you." : wide
const S32: React.FC<ShotProps> = ({ t, len }) => {
  const kn = easeOut(seg(t, 18, 34));
  const x = kf(t, [[0, 1520], [18, 1220]]);
  const pose = kn > 0.5 ? kneel(1200, 1030, 1.45, { headTilt: -6 }) : walkPose(x, t / 2.6, 1020, 1.45, { look: -0.7, yaw: -1 }, -1);
  return (
    <FreezerWide t={t} id="p6s32" z={1.25 + 0.04 * clamp(t / len)} y={700} x={1000}>
      <Shadow x={780} y={1030} rx={300} ry={24} o={0.45} />
      <Pip pose={{ ...lying(780, 968, 1.3), ...faceAt(t, [[0, 'tired']]) }} k={K + 0.04} shadow={0} />
      <Shadow x={1180} y={1032} rx={150} ry={16} o={0.4} />
      <Dunkley pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [24, 'worried']]) }} shadow={0} />
    </FreezerWide>
  );
};

// "Son, do you want me to call someone?" : Dunkley, concerned
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s33" x={1000} z={1.7} dim={0.28} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Dunkley pose={{ ...close(1020, 430, 2.7, { yaw: -0.3, look: -0.7, armR: { a: 80, b: 90 }, handR: 'open', armL: { a: 14, b: -6 }, headTilt: kf(t, [[0, 8], [20, -2]]) }), ...faceAt(t, [[0, 'worried']]) }} shadow={0} />
    </Cam>
  </g>
);

// "Call Emma," : whispered, from the floor
const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s34" x={900} z={2.1} dim={0.36} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.2, { yaw: -0.1, look: -0.3, ...ARMS, spin: -14, headTilt: kf(t, [[0, 0], [12, 4]]) }), ...faceAt(t, [[0, 'worried']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "Tell her I'm still alive." : a tiny thumbs up from the floor
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s35" x={900} z={2.1} dim={0.36} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 520, 3.2, { yaw: 0.05, look: 0, armR: { a: 150, b: 10 }, armL: { a: 14, b: -6 }, handR: 'point', spin: -10, headTilt: 2 }), ...faceAt(t, [[0, 'tired'], [20, 'happy']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "He does not call Emma." : Dunkley, phone away, a small shake of the head
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s36" x={1000} z={1.7} dim={0.28} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Dunkley pose={{ ...close(880, 430, 2.7, { yaw: -0.15, look: -0.5, armL: { a: 14, b: -6 }, armR: { a: 40, b: 60 }, headTilt: Math.sin(t * 0.7) * 7 }), ...faceAt(t, [[0, 'neutral'], [12, 'smug']]) }} shadow={0} />
      <g transform={`translate(1330 ${700 + easeOut(seg(t, 10, 30)) * 220}) rotate(${12 + seg(t, 10, 30) * 30})`} opacity={1 - seg(t, 34, 44)}>
        <rect x={-62} y={-104} width={124} height={208} rx={20} fill="#2A2A32" stroke={INK} strokeWidth={8} />
        <rect x={-46} y={-84} width={92} height={150} rx={8} fill="#4A6A9A" />
        <text y={4} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fontWeight={800} fill={CREAM}>EMMA</text>
        <path d="M -26 34 L 26 86 M 26 34 L -26 86" stroke={RED} strokeWidth={12} strokeLinecap="round" opacity={seg(t, 12, 16)} />
      </g>
    </Cam>
  </g>
);

// "He brings you a blanket." : the blanket over the belly
const S37: React.FC<ShotProps> = ({ t, len }) => {
  const f = easeOut(seg(t, 3, 20));
  return (
    <FreezerWide t={t} id="p6s37" z={1.6 + 0.06 * clamp(t / len)} y={800} x={960}>
      <Shadow x={780} y={1030} rx={300} ry={24} o={0.45} />
      <Pip pose={{ ...lying(780, 968, 1.3), ...faceAt(t, [[0, 'tired'], [24, 'happy']]) }} k={K + 0.04} shadow={0} />
      <g transform={`translate(0 ${-230 * (1 - f)})`}><Blanket x={915} y={955} s={0.68} rot={-3} /></g>
      <Shadow x={1250} y={1032} rx={150} ry={16} o={0.4} />
      <Dunkley pose={{ ...kneel(1270, 1030, 1.45, { armL: { a: 40 + 30 * f, b: 20 }, armR: { a: 40 + 30 * f, b: 20 }, headTilt: -6 }), ...faceAt(t, [[0, 'neutral'], [20, 'happy']]) }} shadow={0} />
    </FreezerWide>
  );
};

// "A very kind man." : Dunkley, gentle
const S38: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p6s38" x={1000} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Dunkley pose={{ ...close(960, 470, 3.2, { yaw: -0.1, look: -0.3, ...ARMS, headTilt: kf(t, [[0, 0], [14, 3]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) }} shadow={0} />
    </Cam>
  </g>
);

// "Day eight."
const S39: React.FC<ShotProps> = ({ t }) => {
  const k = pop(t, 0, 10);
  return (
    <g>
      <Schematic t={t} id="p6e" />
      <g transform={`translate(960 ${360 + (1 - k) * 30})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={14} fill={SCH.line}>DAY</text>
      </g>
      <g transform={`translate(960 ${760}) scale(${1.4 - 0.4 * pop(t, 6, 10)})`} opacity={pop(t, 6, 10)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={420} fontWeight={800} fill={SCH.live}>8</text>
      </g>
    </g>
  );
};

// "The chips aisle." : a wall of chips bags
const CHIPC = ['#E9C46A', '#D9534F', '#5B86B8', '#6AA454', '#F29A4A'];
const S40: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p6s40" z={1.1 + 0.05 * clamp(t / len)} y={640}>
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <ChipsBag key={i} x={300 + i * 150} y={935 - (i % 3) * 16} s={0.8} c={CHIPC[i % 5]} rot={(i % 4) * 3 - 5} />)}
    <Pip pose={{ ...walkPose(kf(t, [[0, 600], [30, 900]]), t / 3.4, 1050, 1.45, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral'], [20, 'worried']]) }} k={K + 0.04} />
  </StoreWide>
);

// "Salt." : the shaker
const S41: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p6s41" top="#7A6A5A" edge="#4A3E34">
    <Cam z={1 + 0.06 * clamp(t / len)} y={640}>
      <Salt x={960} y={860} s={2.4} />
    </Cam>
  </InsertStage>
);

// "So much salt." : the pour, a heap
const S42: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p6s42" top="#7A6A5A" edge="#4A3E34">
    <Cam z={1 + 0.05 * clamp(t / len)} y={620}>
      <path d={`M 360 880 Q 960 ${880 - 360 * easeOut(seg(t, 4, 40))} 1560 880 Z`} fill="#F4F6F8" stroke={INK} strokeWidth={8} />
      <Salt x={960} y={420} s={2.2} rot={-130} pour={seg(t, 2, 40)} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={560 + rnd(61, i) * 800} cy={560 + ((t * 9 + i * 80) % 300)} r={4} fill="#FFFFFF" opacity={0.7} />)}
    </Cam>
  </InsertStage>
);

// "Your lips burn." : red, swollen, flames licking
const S43: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p6s43" x={900} z={1.8} dim={0.3} />
    <rect width={1920} height={1080} fill="#8A1E10" opacity={0.18 * pop(t, 6, 10)} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960 + Math.sin(t * 1.8) * 4, 480, 3.3, { yaw: 0, look: 0, ...ARMS, headTilt: Math.sin(t * 0.8) * 4 }), ...faceAt(t, [[0, 'worried'], [10, 'shocked']]) }} k={K + 0.04} shadow={0} />
      {[[880, 640], [1000, 650]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y} q ${-10 + i * 20} -40 0 -70 q 26 20 20 50 q 14 -8 10 -22 q 20 30 -10 60 Z`} fill={i ? '#F29A4A' : '#D9534F'} stroke={INK} strokeWidth={3} opacity={pop(t, 8 + i * 3, 6) * (0.75 + 0.25 * Math.sin(t * 0.9 + i))} />
      ))}
    </Cam>
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26,
  S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43,
};
