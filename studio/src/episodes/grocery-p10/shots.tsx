import React from 'react';
import { Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, ShotProps, FONT, Schematic, SCH } from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, Chip, Dunkley, Cart,
  DOCTOR, KID, DUNKLEY, DYLAN, INK, GOLD, RED, CREAM, handOf,
} from '../grocery-common';
import { DayCard, Item, Sign, Puff } from '../grocery-common/extra';
import { Heart, LEMON } from '../grocery-p05/shots';
import { Entrance } from '../grocery-p09/shots';

// Grocery full video, part 10: Dylan posts the video (days 21-26), it explodes, strangers with signs at Fairmart, the
// tinfoil medal, the hero can't walk, Mr. Dunkley's dinner cart, the standing ovation, the news reporter and "Emma",
// the girl in the yellow jacket typing, Dylan at night: "Dude, please stop". Belly k 0.97 -> 1.0.

const K = 1.0;
const GRD = 915;
const mk = (b: any, j: string, js: string, h: string, acc: string = CREAM) => ({ ...b, jacket: j, jacketShade: js, hair: h, accent: acc });
const REPORTER = mk(DOCTOR, '#C4423A', '#9A2E2C', '#3A2A22', '#FFFFFF');
const CR = [
  mk(DOCTOR, '#C4542E', '#9A3E20', '#2E2E36'), mk(DUNKLEY, '#3E6FA3', '#2F5580', '#3A3A44', GOLD), mk(KID, '#7A9A52', '#5C7A3C', '#3A2620'),
  mk(DOCTOR, '#2F8E86', '#206A64', '#5A3A28'), mk(DUNKLEY, '#8E7AB5', '#6E5A95', '#1A1A22'), mk(KID, '#B8403C', '#8A2E2C', '#4A3426'),
  mk(DOCTOR, '#7A6A5A', '#5A4A3C', '#2A2A32'),
];
const SIGNS = ['EAT IT FOR LOVE!', "DON'T GIVE UP!", 'WE BELIEVE', 'GO GO GO', 'YOU CAN DO IT', 'FAIRMART FANS'];

// ---------- backdrops ----------

const Front: React.FC<{ id: string; blur?: number; dim?: number }> = ({ id, blur = 0, dim = 0 }) => (
  <g>
    <Entrance id={id} blur={blur} />
    {dim ? <rect x={-100} y={-100} width={2120} height={1280} fill="#14101E" opacity={dim} /> : null}
  </g>
);

const Night: React.FC<{ id: string; blur?: number }> = ({ id, blur = 0 }) => (
  <g>
    <Entrance id={id} blur={blur} />
    <rect x={-100} y={-100} width={2120} height={1280} fill="#0E1436" opacity={0.56} />
    <g opacity={0.9}>
      {Array.from({ length: 26 }).map((_, i) => <circle key={i} cx={rnd(81, i) * 1920} cy={rnd(82, i) * 150 + 10} r={2 + rnd(83, i) * 2.5} fill="#FFFFFF" opacity={0.5 + rnd(84, i) * 0.5} />)}
      <circle cx={1640} cy={70} r={42} fill="#EEE9D4" stroke={INK} strokeWidth={5} /><circle cx={1656} cy={58} r={36} fill="#0E1436" opacity={0.5} />
    </g>
    <path d="M 700 120 L 560 860 L 1360 860 L 1220 120 Z" fill="#FFF4CC" opacity={0.05} />
  </g>
);

const Tv: React.FC<{ t: number; live?: boolean }> = ({ t, live = true }) => (
  <g>
    {[[40, 40, 1, 1], [1880, 40, -1, 1], [40, 1040, 1, -1], [1880, 1040, -1, -1]].map(([x, y, a, b], i) => (
      <path key={i} d={`M ${x} ${(y as number) + (b as number) * 70} V ${y} H ${(x as number) + (a as number) * 70}`} stroke="#FFFFFF" strokeWidth={7} fill="none" opacity={0.8} strokeLinecap="round" />
    ))}
    {live ? (
      <g>
        <circle cx={104} cy={110} r={16} fill={RED} opacity={Math.floor(t / 12) % 2 ? 0.35 : 1} />
        <text x={136} y={124} fontFamily={FONT.ui} fontSize={42} fontWeight={800} letterSpacing={6} fill="#FFFFFF">LIVE</text>
      </g>
    ) : null}
    <rect x={0} y={950} width={1180} height={86} fill="#14233E" opacity={0.92} /><rect x={0} y={950} width={16} height={86} fill={RED} />
    <text x={44} y={1008} fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={5} fill="#FFFFFF">FAIRMART LIVE</text>
  </g>
);

// ---------- props ----------

const PhoneFrame: React.FC<{ x: number; y: number; s?: number; rot?: number; screen?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, screen = '#1E2A40', children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={366} rx={200} ry={16} fill="#000" opacity={0.3} />
    <rect x={-190} y={-350} width={380} height={700} rx={52} fill="#22262E" stroke={INK} strokeWidth={9} />
    <rect x={-166} y={-322} width={332} height={644} rx={34} fill={screen} />
    {children}
  </g>
);

const MiniPhone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <PhoneFrame x={x} y={y} s={s * 0.2} rot={rot}><rect x={-166} y={-322} width={332} height={644} rx={34} fill="#3E6FA3" /><path d="M -50 -60 L 70 0 L -50 60 Z" fill={CREAM} /></PhoneFrame>
);

const Medal: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -64 -250 L -10 -60 L 30 -60 L -20 -250 Z" fill="#C4423A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 64 -250 L 10 -60 L -30 -60 L 20 -250 Z" fill="#3E6FA3" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cy={40} r={110} fill="#D5DBE0" stroke={INK} strokeWidth={9} />
    <circle cy={40} r={84} fill="#EEF2F5" stroke="#9AA6AE" strokeWidth={5} />
    {[[-60, 0, -20, 30], [10, -30, 50, 10], [-40, 70, 0, 52], [20, 60, 60, 84], [-20, -20, 0, -50]].map(([a, b, c, d], i) => <path key={i} d={`M ${a} ${b} L ${c} ${d}`} stroke="#9AA6AE" strokeWidth={4} strokeLinecap="round" opacity={0.8} />)}
    <path d="M 0 -8 l 14 32 l 34 4 l -26 22 l 8 34 l -30 -18 l -30 18 l 8 -34 l -26 -22 l 34 -4 Z" fill="#FFFFFF" stroke="#9AA6AE" strokeWidth={4} strokeLinejoin="round" />
    <path d="M -80 -10 Q -90 40 -60 80" stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7} />
  </g>
);

const Mic: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-16} y={0} width={32} height={120} rx={14} fill="#2A2A32" stroke={INK} strokeWidth={5} />
    <circle cy={-28} r={34} fill="#3A3A44" stroke={INK} strokeWidth={6} />
    <path d="M -20 -40 Q 0 -60 20 -40" stroke="#8E98A0" strokeWidth={5} fill="none" strokeLinecap="round" />
    <rect x={-30} y={-6} width={60} height={26} rx={6} fill={RED} stroke={INK} strokeWidth={4} /><text y={14} textAnchor="middle" fontFamily={FONT.ui} fontSize={18} fontWeight={800} fill="#FFFFFF">7</text>
  </g>
);

/** A mic gripped at its handle: (h) is the hand, the handle is held 60 units below the mic head, along the mic's tilt. */
const HeldMic: React.FC<{ h: { x: number; y: number }; s?: number; rot?: number }> = ({ h, s = 1, rot = 0 }) => {
  const r = (rot * Math.PI) / 180;
  return <Mic x={h.x + 62 * s * Math.sin(r)} y={h.y - 62 * s * Math.cos(r)} s={s} rot={rot} />;
};

/** A reporter's arm reaching in from off-screen to a hand at (hx, hy): sleeve + white mitten. */
const MicArm: React.FC<{ fromX: number; fromY: number; hx: number; hy: number; w?: number }> = ({ fromX, fromY, hx, hy, w = 64 }) => (
  <g>
    <path d={`M ${fromX} ${fromY} Q ${(fromX + hx) / 2} ${fromY + 40} ${hx} ${hy}`} stroke={INK} strokeWidth={w + 12} strokeLinecap="round" fill="none" />
    <path d={`M ${fromX} ${fromY} Q ${(fromX + hx) / 2} ${fromY + 40} ${hx} ${hy}`} stroke="#C4423A" strokeWidth={w} strokeLinecap="round" fill="none" />
    <circle cx={hx} cy={hy} r={w * 0.56} fill="#FFFFFF" stroke={INK} strokeWidth={6} />
  </g>
);

const Chair: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow2 x={0} y={4} rx={170} />
    <path d="M -90 -60 L -120 0 M 90 -60 L 120 0 M -90 -60 L -60 0 M 90 -60 L 60 0" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M -90 -60 L -120 0 M 90 -60 L 120 0" stroke="#8E98A0" strokeWidth={7} strokeLinecap="round" />
    <rect x={-120} y={-86} width={240} height={34} rx={10} fill="#5E7A9A" stroke={INK} strokeWidth={7} />
    <rect x={-112} y={-82} width={224} height={8} fill="#FFFFFF" opacity={0.2} />
    <rect x={-124} y={-250} width={30} height={170} rx={10} fill="#8E98A0" stroke={INK} strokeWidth={6} />
  </g>
);

const Shadow2: React.FC<{ x: number; y: number; rx: number; o?: number }> = ({ x, y, rx, o = 0.34 }) => <ellipse cx={x} cy={y} rx={rx} ry={rx * 0.12} fill="#000" opacity={o} />;

const Cloche: React.FC<{ x: number; y: number; s?: number; lift?: number }> = ({ x, y, s = 1, lift = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={170} ry={16} fill="#000" opacity={0.3} />
    <ellipse cx={0} cy={-10} rx={160} ry={20} fill="#E4E9EE" stroke={INK} strokeWidth={7} />
    <g transform={`translate(0 ${-lift})`}>
      <path d="M -140 -14 Q -140 -170 0 -170 Q 140 -170 140 -14 Z" fill="#CFD6DC" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -112 -40 Q -110 -130 -40 -148" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.7} />
      <circle cy={-184} r={18} fill="#CFD6DC" stroke={INK} strokeWidth={6} />
    </g>
  </g>
);

const Sweat: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => (
  <g transform={`translate(${x} ${y + ((t * 2) % 40)}) scale(${s})`} opacity={0.9}>
    <path d="M 0 -26 Q 16 0 0 14 Q -16 0 0 -26 Z" fill="#9FD4F0" stroke={INK} strokeWidth={4} />
  </g>
);

const Dots: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g transform={`translate(${x} ${y})`}>
    {[0, 1, 2].map((i) => <circle key={i} cx={i * 34} cy={-Math.max(0, Math.sin(t * 0.4 - i * 0.9)) * 12} r={9} fill={INK} />)}
  </g>
);

const Person: React.FC<{ i: number; x: number; s: number; t: number; mode: 'sign' | 'clap' | 'cheer'; sign?: string; ground?: number; yaw?: number }> = ({ i, x, s, t, mode, sign, ground = GRD, yaw = 0.2 }) => {
  const sw = Math.sin(t * 0.35 + i * 1.7);
  const arm = mode === 'clap' ? { a: 62 + sw * 12, b: 96 } : mode === 'sign' ? { a: 150, b: 20 } : { a: 140 + sw * 10, b: 10 };
  const pose = P(x, groundY(s, ground), s, { yaw, look: 0.2, armL: arm, armR: arm, tilt: sw * 2, ...faceAt(t + i * 5, [[0, i % 2 ? 'happy' : 'smug']]) } as any);
  const hy = pose.y - 150 * s;
  return (
    <g>
      <Hero look={CR[i % CR.length]} pose={pose} rimId="rimSoft" />
      {mode === 'sign' && sign ? <Sign x={x} y={hy - 90 * s} lines={[sign]} size={Math.round(34 * s)} w={Math.max(220, sign.length * 24 * s)} rot={sw * 4} bg={i % 2 ? '#F6EFE3' : '#F6E7B0'} /> : null}
    </g>
  );
};

const ClapLines: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g opacity={0.5 + 0.5 * Math.sin(t * 0.8)}>
    {[-1, 0, 1].map((k) => <path key={k} d={`M ${x + k * 28} ${y - 12} l ${k * 10} -26`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" />)}
  </g>
);

// ---------- shots ----------

// "Days twenty-one to twenty-six."
const S1: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p10d" word="DAYS" n="21-26" size={330} />;

// "Your friend Dylan finds out."
const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(900, groundY(1.7, 930), 1.7, { yaw: 0.45, look: 0.5, armL: { a: 14, b: -6 }, armR: { a: 74, b: 70 }, ...faceAt(t, [[0, 'neutral'], [16, 'shocked']]) } as any);
  const h = handOf(pose, 'R');
  return (
    <g>
      <StoreSoft t={t} id="p10a" />
      <Cam z={1.03 + 0.04 * clamp(t / len)} y={600}>
        <Hero look={DYLAN} pose={pose} rimId="rimSoft" />
        <MiniPhone x={h.x + 14} y={h.y - 24} s={1.4} rot={-8} />
        <g opacity={pop(t, 18, 5)}><Chip x={1180} y={400} t={t - 18} text="!" size={110} bg={GOLD} rot={6} /></g>
      </Cam>
      <Vignette id="p10s2" o={0.4} />
    </g>
  );
};

// "He posts a video."
const S3: React.FC<ShotProps> = ({ t }) => {
  const press = pop(t, 16, 4);
  return (
    <g>
      <StoreSoft t={t} id="p10b" dim={0.3} />
      <PhoneFrame x={960} y={560} s={1.35} rot={-3}>
        <rect x={-166} y={-322} width={332} height={90} fill="#2A3A58" /><text x={0} y={-262} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={4} fill={CREAM}>NEW VIDEO</text>
        <rect x={-140} y={-200} width={280} height={190} rx={14} fill="#C99A2E" stroke={INK} strokeWidth={5} /><path d="M -24 -140 L 40 -104 L -24 -68 Z" fill={CREAM} />
        <rect x={-140} y={10} width={200} height={20} rx={10} fill="#6A7890" /><rect x={-140} y={46} width={140} height={20} rx={10} fill="#4A5870" />
        <g transform={`translate(0 200) scale(${1 - 0.1 * press})`}><rect x={-110} y={-44} width={220} height={88} rx={44} fill="#3E7ED9" stroke={INK} strokeWidth={6} /><text y={18} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={5} fill="#FFFFFF">POST</text></g>
        {t > 16 ? <circle cx={30} cy={230} r={20 + (t - 16) * 5} fill="none" stroke="#FFFFFF" strokeWidth={6} opacity={clamp(1 - (t - 16) / 16)} /> : null}
      </PhoneFrame>
      <Vignette id="p10s3" o={0.4} />
    </g>
  );
};

// "The video explodes."
const S4: React.FC<ShotProps> = ({ t }) => {
  const v = easeOut(seg(t, 4, 50));
  const n = Math.round(1200 + v * v * 4200000);
  return (
    <g>
      <StoreSoft t={t} id="p10c" dim={0.3} />
      {Array.from({ length: 12 }).map((_, i) => {
        const u = seg(t, 6 + i * 3, 34 + i * 3);
        return <g key={i} opacity={u > 0 ? 1 - u : 0}><Heart x={560 + rnd(91, i) * 800} y={760 - u * 420} s={0.5 + rnd(92, i) * 0.5} /></g>;
      })}
      <PhoneFrame x={960} y={560} s={1.3} rot={2 * Math.sin(t * 0.5)}>
        <rect x={-140} y={-280} width={280} height={170} rx={14} fill="#C99A2E" stroke={INK} strokeWidth={5} /><path d="M -22 -220 L 38 -188 L -22 -156 Z" fill={CREAM} />
        <text y={20} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={800} letterSpacing={6} fill="#9FB8D0">VIEWS</text>
        <text y={110} textAnchor="middle" fontFamily={FONT.ui} fontSize={n > 999999 ? 54 : 70} fontWeight={800} fill="#FF9A4A">{n.toLocaleString('en-US')}</text>
        <rect x={-130} y={170} width={260} height={30} rx={15} fill="#3A4A68" /><rect x={-130} y={170} width={260 * v} height={30} rx={15} fill="#FF9A4A" />
      </PhoneFrame>
      <Vignette id="p10s4" o={0.4} />
    </g>
  );
};

// "Guy eating entire grocery store for a girl."
const S5: React.FC<ShotProps> = ({ t, len }) => {
  const z = 1 + 0.05 * clamp(t / len);
  return (
    <g>
      <rect width={1920} height={1080} fill="#10131C" />
      <clipPath id="p10c5"><rect x={260} y={90} width={1400} height={790} rx={18} /></clipPath>
      <g clipPath="url(#p10c5)">
        <Cam z={z}><Front id="p10f5" blur={5} dim={0.1} /><Pip pose={{ ...close(1180, 520, 2.6, { yaw: -0.3, ...ARMS }), ...faceAt(t, [[0, 'neutral']]) }} k={K} shadow={0} /></Cam>
      </g>
      <rect x={260} y={90} width={1400} height={790} rx={18} fill="none" stroke={INK} strokeWidth={10} />
      <circle cx={420} cy={250} r={64} fill="#000" opacity={0.5} /><path d="M 400 218 L 456 250 L 400 282 Z" fill="#FFFFFF" />
      <rect x={260} y={850} width={1400 * easeOut(seg(t, 0, 60))} height={10} fill={RED} />
      <g opacity={pop(t, 10, 8)}>
        <text x={260} y={950} fontFamily={FONT.ui} fontSize={56} fontWeight={800} fill="#FFFFFF">Guy eating entire grocery store for a girl</text>
        <text x={260} y={1020} fontFamily={FONT.ui} fontSize={36} fontWeight={700} fill="#9FB8D0">4.2M views</text>
      </g>
      <Vignette id="p10s5" o={0.3} />
    </g>
  );
};

// "Millions of views."
const S6: React.FC<ShotProps> = ({ t }) => {
  const v = easeOut(seg(t, 0, 36));
  const n = Math.round(v * 4200000);
  return (
    <g>
      <Schematic t={t} id="p10sch6" />
      <g transform={`translate(960 ${520 + (1 - pop(t, 0, 8)) * 30})`} opacity={pop(t, 0, 8)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={250} fontWeight={800} fill={SCH.live}>{n.toLocaleString('en-US')}</text>
        <text y={130} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={12} fill={SCH.line}>VIEWS</text>
      </g>
    </g>
  );
};

// "Strangers show up at Fairmart with signs."
const S7: React.FC<ShotProps> = ({ t, len }) => {
  const xs = [250, 430, 620, 800, 1120, 1300, 1500, 1680];
  return (
    <g>
      <Front id="p10f7" />
      <Cam z={1.02 + 0.04 * clamp(t / len)} y={600}>
        {xs.map((x, i) => {
          const arrive = easeOut(seg(t, i * 2, 24 + i * 2));
          return <Person key={i} i={i} x={x + (i < 4 ? -160 : 160) * (1 - arrive)} s={1.15 + (i % 3) * 0.12} t={t} mode="sign" sign={SIGNS[i % SIGNS.length]} yaw={i < 4 ? 0.3 : -0.3} />;
        })}
      </Cam>
      <Vignette id="p10s7" o={0.32} />
    </g>
  );
};

// "Eat it for love!"
const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f8" blur={12} dim={0.2} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Sign x={960} y={470} lines={['EAT IT', 'FOR LOVE!']} size={130} w={800} bg="#F6EFE3" rot={Math.sin(t * 0.3) * 3} post={420} />
      {[0, 1, 2].map((i) => <Heart key={i} x={560 + i * 400} y={300 + (i % 2) * 120 - ((t * 2 + i * 14) % 30)} s={0.8 + i * 0.1} />)}
    </Cam>
    <Vignette id="p10s8" o={0.38} />
  </g>
);

// "Don't give up!"
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f9" blur={10} dim={0.2} />
    <g style={{ filter: 'blur(5px)' }}><Cam z={1.1}>{[300, 520, 1400, 1620].map((x, i) => <Person key={i} i={i + 2} x={x} s={1.5} t={t} mode="cheer" />)}</Cam></g>
    <Cam z={1 + 0.04 * clamp(t / len)} y={560}>
      <Person i={0} x={960} s={2.1} t={t} mode="sign" sign="DON'T GIVE UP!" ground={1000} yaw={0} />
    </Cam>
    <Vignette id="p10s9" o={0.36} />
  </g>
);

// "A kid brings you a handmade medal."
const S10: React.FC<ShotProps> = ({ t, len }) => {
  const reach = easeOut(seg(t, 6, 28));
  const kidPose = P(1240 - 80 * reach, groundY(1.6, 960), 1.6, { yaw: -0.8, look: -0.8, armL: { a: 70 + 20 * reach, b: 40 }, armR: { a: 20, b: -6 } });
  const kh = handOf(kidPose, 'L');
  return (
    <g>
      <Front id="p10f10" blur={3} dim={0.08} />
      <Cam z={1.06 + 0.03 * clamp(t / len)} y={640}>
        <Pip pose={{ ...P(660, groundY(1.8, 960), 1.8, { yaw: 0.8, look: 0.8, armL: ARMS.armL, armR: ARMS.armR }), ...faceAt(t, [[0, 'neutral'], [30, 'happy']]) }} k={K} />
        <Hero look={KID} pose={{ ...kidPose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" />
        <Medal x={kh.x} y={kh.y + 112} s={0.46} rot={Math.sin(t * 0.2) * 5} />
      </Cam>
      <Vignette id="p10s10" o={0.3} />
    </g>
  );
};

// "It's made of tinfoil."
const S11: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p10i11" top="#8A6A4E" edge="#5E4634">
    <Medal x={960} y={760} s={1.5} rot={Math.sin(t * 0.18) * 5} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${760 + i * 130} ${420 - (i % 2) * 40} l 22 -26 m -22 26 l -26 -14`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 0.5 + i)} />)}
  </Item>
);

const Tears: React.FC<{ hx: number; hy: number; t: number; s: number; at?: number }> = ({ hx, hy, t, s, at = 0 }) => (
  <g opacity={pop(t, at, 6)}>
    {[-1, 1].map((d) => [0, 1, 2].map((i) => {
      const u = ((t * 2.2 + i * 17) % 50) / 50;
      return <path key={`${d}${i}`} d="M 0 -18 Q 12 0 0 10 Q -12 0 0 -18 Z" transform={`translate(${hx + d * 20 * s} ${hy + 20 * s + u * 70 * s}) scale(${0.8 * s / 3})`} fill="#9FD4F0" stroke={INK} strokeWidth={4} opacity={1 - u} />;
    }))}
  </g>
);

// "You cry a little."
const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f12" blur={10} dim={0.2} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 500, 3.3, { yaw: 0.05, look: 0, ...ARMS, headTilt: kf(t, [[0, 0], [30, -6]]) }), ...faceAt(t, [[0, 'worried'], [10, 'tired']]) }} k={K} shadow={0} />
      <Tears hx={940} hy={500} t={t} s={3.3} at={8} />
    </Cam>
    <Vignette id="p10s12" o={0.4} />
  </g>
);

// "Not because of the medal."
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f13" blur={10} dim={0.22} />
    <Cam z={1 + 0.04 * clamp(t / len)} y={600}>
      <Pip pose={{ ...close(940, 330, 3.0, { yaw: 0.1, look: 0.2, ...ARMS }), ...faceAt(t, [[0, 'tired']]) }} k={K} shadow={0} />
      <Medal x={900} y={690} s={0.46} rot={Math.sin(t * 0.2) * 3} />
    </Cam>
    <Vignette id="p10s13" o={0.4} />
  </g>
);

// "Because your stomach is begging you to stop."
const S14: React.FC<ShotProps> = ({ t, len }) => {
  const w = Math.sin(t * 0.5) * 0.02;
  return (
    <g>
      <Front id="p10f14" blur={14} dim={0.3} />
      <Cam z={1 + 0.04 * clamp(t / len)}>
        <g transform={`translate(960 ${520}) scale(${0.8 * (1 + w)} ${0.8 * (1 - w)}) translate(-960 -520)`}>
          <ellipse cx={960} cy={900} rx={560} ry={28} fill="#000" opacity={0.3} />
          <ellipse cx={960} cy={640} rx={560} ry={380} fill="#C99A2E" stroke={INK} strokeWidth={12} />
          <path d="M 480 740 Q 960 1020 1440 740" stroke="#A97E1F" strokeWidth={32} fill="none" strokeLinecap="round" opacity={0.7} />
          <ellipse cx={740} cy={470} rx={150} ry={80} fill="#FFFFFF" opacity={0.12} />
          <path d="M 960 560 l 0 34" stroke={INK} strokeWidth={9} strokeLinecap="round" opacity={0.55} />
        </g>
        {[-1, 1].map((d) => [0, 1, 2].map((i) => <path key={`${d}${i}`} d={`M ${960 + d * (560 + i * 40)} ${400 + i * 120} q ${d * 34} 20 0 46`} stroke={INK} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t * 0.7 + i)} />))}
        <g opacity={pop(t, 14, 8)}><Chip x={960} y={250} t={t - 14} text="PLEASE STOP..." size={70} bg={CREAM} rot={-3} /></g>
        <Sweat x={1420} y={330} t={t} s={1.6} />
      </Cam>
      <Vignette id="p10s14" o={0.4} />
    </g>
  );
};

// "You can't walk anymore."
const S15: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 520], [20, 760], [len, 800]]);
  const sw = Math.sin(t * 0.45) * 4 * seg(t, 16, 30);
  return (
    <g>
      <Front id="p10f15" />
      <Cam z={1.04 + 0.03 * clamp(t / len)} y={640}>
        <Pip pose={{ ...walkPose(x, t / 3.4, 940, 1.6, { look: 0.6, tilt: sw }, 1), ...faceAt(t, [[0, 'worried'], [22, 'scared']]) } as any} k={K} wob={Math.sin(t * 0.4) * 0.03} />
        <Sweat x={x + 70} y={420} t={t} s={1.6} />
        <Puff x={x} y={940} t={t} at={24} c="#D8CFC0" r={110} />
      </Cam>
      <Vignette id="p10s15" o={0.3} />
    </g>
  );
};

// "Not really."
const S16: React.FC<ShotProps> = ({ t, len }) => {
  const sw = Math.sin(t * 0.8) * 10;
  return (
    <g>
      <Front id="p10f16" blur={12} dim={0.28} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={700}>
        <Pip pose={{ ...P(960, groundY(3.4, 1000), 3.4, { yaw: 0.1, look: 0, tilt: sw * 0.4, legL: { a: 8 + sw, b: -6 }, legR: { a: -8 - sw, b: 4 }, ...ARMS }), ...faceAt(t, [[0, 'worried']]) }} k={K} wob={Math.sin(t * 0.7) * 0.03} />
        {[0, 1].map((i) => <path key={i} d={`M ${760 + i * 400} 940 l ${i ? 40 : -40} 14`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.6} />)}
      </Cam>
      <Vignette id="p10s16" o={0.4} />
    </g>
  );
};

// "Mr. Dunkley rolls a cart over"
const S17: React.FC<ShotProps> = ({ t, len }) => {
  const cx = kf(t, [[0, 120], [len, 1040]]);
  return (
    <g>
      <Front id="p10f17" />
      <Cam z={1.02} y={620}>
        <Chair x={1420} y={950} s={1.3} />
        <Pip pose={{ ...P(1420, 800, 1.5, { yaw: -0.8, look: -0.6, ...ARMS, legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 } } as any), ...faceAt(t, [[0, 'tired'], [30, 'happy']]) }} k={K} shadow={0} wob={Math.sin(t * 0.3) * 0.02} />
        <Dunkley pose={{ ...walkPose(cx - 230, t / 3.2, GRD, 1.5, { look: 0.5, armL: { a: 70, b: 30 }, armR: { a: 70, b: 30 } }, 1), ...faceAt(t, [[0, 'smug']]) } as any} />
        <Cart x={cx} y={GRD + 4} s={1.4} spin={t * 14} load={6} />
        <Cloche x={cx + 10} y={GRD - 300} s={0.55} />
      </Cam>
      <Vignette id="p10s17" o={0.3} />
    </g>
  );
};

// "Sir, your dinner has arrived."
const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f18" blur={9} dim={0.22} />
    <Cam z={1 + 0.04 * clamp(t / len)} y={600}>
      <Dunkley pose={{ ...close(760, 470, 3.0, { yaw: 0.35, look: 0.5, armL: { a: 20, b: -6 }, armR: { a: 70, b: 80 }, headTilt: kf(t, [[0, 0], [20, 8]]) }), ...faceAt(t, [[0, 'smug']]) } as any} shadow={0} />
      <Cart x={1400} y={GRD + 6} s={2.0} spin={0} load={6} />
      <Cloche x={1410} y={GRD + 6 - 214 * 2.0} s={0.78} lift={easeOut(seg(t, 22, 36)) * 70} />
      {t > 24 ? <Puff x={1410} y={GRD - 440} t={t} at={24} c="#FFF4CC" r={110} /> : null}
    </Cam>
    <Vignette id="p10s18" o={0.38} />
  </g>
);

// "You get a standing ovation."
const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f19" />
    <Cam z={1.02 + 0.03 * clamp(t / len)} y={620}>
      {[220, 420, 620, 1220, 1420, 1640].map((x, i) => <g key={i}><Person i={i} x={x} s={1.3 + (i % 2) * 0.1} t={t} mode="clap" yaw={x < 960 ? 0.5 : -0.5} /><ClapLines x={x + (x < 960 ? 40 : -40)} y={600} t={t + i * 3} /></g>)}
      <Chair x={960} y={960} s={1.2} />
      <Pip pose={{ ...P(960, 810, 1.4, { yaw: 0, look: 0, ...ARMS, legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 } } as any), ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0} />
    </Cam>
    <Vignette id="p10s19" o={0.32} />
  </g>
);

// "You can't stand up to thank them."
const S20: React.FC<ShotProps> = ({ t, len }) => {
  const up = Math.sin(t * 0.22) * 0.5 + 0.5;
  return (
    <g>
      <Front id="p10f20" blur={9} dim={0.24} />
      <Cam z={1.04 + 0.03 * clamp(t / len)} y={600}>
        <Chair x={960} y={960} s={1.5} />
        <Pip pose={{ ...P(960, 780 - 16 * up, 1.7, { yaw: 0.2, look: 0.2, tilt: -6 * up, armL: { a: 40, b: 70 }, armR: { a: 40, b: 70 }, legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 } } as any), ...faceAt(t, [[0, 'worried'], [26, 'oops']]) }} k={K} shadow={0} wob={0.02 * up} />
        <Sweat x={1040} y={420} t={t} s={1.5} />
      </Cam>
      <Vignette id="p10s20" o={0.36} />
    </g>
  );
};

// "A news reporter asks"
const S21: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(760, groundY(1.9, 960), 1.9, { yaw: 0.5, look: 0.6, armL: { a: 20, b: -6 }, armR: { a: 80, b: 70 }, ...faceAt(t, [[0, 'neutral']]) } as any);
  const h = handOf(pose, 'R');
  return (
    <g>
      <Front id="p10f21" blur={8} dim={0.18} />
      <Cam z={1 + 0.04 * clamp(t / len)} y={600}>
        <Hero look={REPORTER} pose={pose} rimId="rimSoft" />
        <Mic x={h.x + 24} y={h.y - 36} s={0.9} rot={60} />
        <Pip pose={{ ...P(1380, groundY(1.7, 960), 1.7, { yaw: -0.7, look: -0.6, ...ARMS }), ...faceAt(t, [[0, 'tired']]) }} k={K} />
      </Cam>
      <Tv t={t} />
      <Vignette id="p10s21" o={0.34} />
    </g>
  );
};

// "Why are you doing this?"
const S22: React.FC<ShotProps> = ({ t, len }) => {
  const pose = close(780, 500, 3.3, { yaw: 0.25, look: 0.5, ...ARMS, armR: { a: 76, b: 74 }, headTilt: kf(t, [[0, 0], [20, -5]]) } as any);
  const h = handOf(pose, 'R');
  return (
    <g>
      <Front id="p10f22" blur={12} dim={0.24} />
      <Cam z={1 + 0.05 * clamp(t / len)}>
        <Hero look={REPORTER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [18, 'suspicious']]) } as any} rimId="rimSoft" shadow={0} />
        <HeldMic h={h} s={1.5} rot={78 - 6 * easeOut(seg(t, 0, 12))} />
      </Cam>
      <Tv t={t} />
      <Vignette id="p10s22" o={0.4} />
    </g>
  );
};

// "You look into the camera."
const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f23" blur={12} dim={0.26} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 500, 3.3, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [34, 'tired']]) }} k={K} shadow={0} />
    </Cam>
    <Tv t={t} />
    <Vignette id="p10s23" o={0.42} />
  </g>
);

// "Because she said I could marry her."
const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f24" blur={12} dim={0.26} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 500, 3.3, { yaw: -0.15, look: -0.4, ...ARMS, headTilt: kf(t, [[0, 0], [30, 5], [54, -3]]) }), ...faceAt(t, [[0, 'neutral'], [16, 'happy'], [48, 'tired']]) }} k={K} shadow={0} />
      <MicArm fromX={2120} fromY={960} hx={1470} hy={800} />
      <HeldMic h={{ x: 1470, y: 800 }} s={1.5} rot={-78} />
      {[0, 1].map((i) => <Heart key={i} x={1180 + i * 150} y={340 - ((t * 1.4 + i * 22) % 60)} s={0.6} />)}
    </Cam>
    <Tv t={t} />
    <Vignette id="p10s24" o={0.4} />
  </g>
);

// "The reporter pauses."
const S25: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(960, groundY(2.1, 1000), 2.1, { yaw: 0.1, look: 0, armL: { a: 20, b: -6 }, armR: { a: 26, b: 8 } });
  const h = handOf(pose, 'R');
  return (
  <g>
    <Front id="p10f25" blur={10} dim={0.22} />
    <Cam z={1 + 0.04 * clamp(t / len)} y={600}>
      <Hero look={REPORTER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [14, 'oops']]) } as any} rimId="rimSoft" />
      <HeldMic h={h} s={1.1} rot={-6} />
      <g opacity={pop(t, 8, 6)}><Dots x={1060} y={380} t={t} /></g>
      <Sweat x={800} y={380} t={t} s={1.5} />
    </Cam>
    <Tv t={t} />
    <Vignette id="p10s25" o={0.36} />
  </g>
  );
};

// "Who's the lucky girl?"
const S26: React.FC<ShotProps> = ({ t, len }) => {
  const pose = close(780, 500, 3.3, { yaw: 0.25, look: 0.5, ...ARMS, armR: { a: 76, b: 74 }, headTilt: kf(t, [[0, 0], [20, -5]]) } as any);
  const h = handOf(pose, 'R');
  return (
    <g>
      <Front id="p10f26" blur={12} dim={0.24} />
      <Cam z={1 + 0.05 * clamp(t / len)}>
        <Hero look={REPORTER} pose={{ ...pose, ...faceAt(t, [[0, 'smug'], [20, 'happy']]) } as any} rimId="rimSoft" shadow={0} />
        <HeldMic h={h} s={1.5} rot={78} />
      </Cam>
      <Tv t={t} />
      <Vignette id="p10s26" o={0.4} />
    </g>
  );
};

// "Emma."
const S27: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Front id="p10f27" blur={12} dim={0.24} />
    <Cam z={1 + 0.05 * pop(t, 0, 20)}>
      <Pip pose={{ ...close(940, 500, 3.4, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0} />
      <Heart x={1330} y={330} s={0.9 * pop(t, 3, 6)} /><Heart x={560} y={380} s={0.6 * pop(t, 6, 6)} />
    </Cam>
    <Tv t={t} />
    <Vignette id="p10s27" o={0.4} />
  </g>
);

const Crowd: React.FC<{ t: number; ids?: number[]; xs: number[]; s: number; ground?: number; mode?: 'clap' | 'cheer' }> = ({ t, xs, s, ground = GRD, mode = 'cheer' }) => (
  <g>{xs.map((x, i) => <Person key={i} i={i + 1} x={x} s={s - (i % 3) * 0.08} t={t} mode={mode} ground={ground} yaw={x < 960 ? 0.3 : -0.3} />)}</g>
);

// "In the crowd, you spot a girl in a yellow jacket."
const S28: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(seg(t, 0, len));
  const ex = 1480;
  return (
    <g>
      <Front id="p10f28" />
      <Cam x={960 + (ex - 960) * u * 0.6} y={600} z={1.02 + 0.5 * u}>
        <Crowd t={t} xs={[200, 360, 560, 760, 1160, 1260, 1700]} s={1.35} />
        <Hero look={LEMON} pose={{ ...P(ex, groundY(1.15, 900), 1.15, { yaw: -0.2, look: -0.2, armL: { a: 20, b: -6 }, armR: { a: 40, b: 90 } }), ...faceAt(t, [[0, 'neutral']]) } as any} rimId="rimSoft" />
        <circle cx={ex} cy={groundY(1.15, 900) - 150 * 1.15 + 40} r={150 + 8 * Math.sin(t * 0.3)} fill="none" stroke={RED} strokeWidth={9} strokeDasharray="30 18" opacity={pop(t, 36, 10)} />
      </Cam>
      <Vignette id="p10s28" o={0.34} />
    </g>
  );
};

// "She's watching from the back."
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f29" blur={10} dim={0.2} />
    <g style={{ filter: 'blur(6px)' }}><Cam z={1.1}><Crowd t={t} xs={[240, 480, 1500, 1720]} s={1.8} ground={1000} /></Cam></g>
    <Cam z={1 + 0.04 * clamp(t / len)} y={600}>
      <Hero look={LEMON} pose={{ ...P(960, groundY(2.0, 1000), 2.0, { yaw: 0.1, look: 0.4, armL: { a: 20, b: -6 }, armR: { a: 20, b: -6 } }), ...faceAt(t, [[0, 'neutral']]) } as any} rimId="rimSoft" />
    </Cam>
    <Vignette id="p10s29" o={0.4} />
  </g>
);

// "She isn't smiling."
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Front id="p10f30" blur={12} dim={0.26} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(940, 500, 3.3, { yaw: 0, look: 0.1, ...ARMS }), ...faceAt(t, [[0, 'neutral']]) } as any} rimId="rimSoft" shadow={0} />
    </Cam>
    <Vignette id="p10s30" o={0.44} />
  </g>
);

// "She's typing something on her phone."
const S31: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Front id="p10f31" blur={14} dim={0.34} />
    <PhoneFrame x={960} y={560} s={1.35} rot={2}>
      <rect x={-166} y={-322} width={332} height={80} fill="#2A3A58" /><circle cx={-120} cy={-282} r={24} fill="#F4EBA4" stroke={INK} strokeWidth={4} />
      <rect x={-130} y={-200} width={170} height={60} rx={22} fill="#4A5870" /><rect x={-20} y={-110} width={150} height={60} rx={22} fill="#3E7ED9" />
      <rect x={-130} y={-20} width={200} height={60} rx={22} fill="#4A5870" />
      <rect x={-140} y={230} width={280} height={64} rx={32} fill="#FFFFFF" />
      <Dots x={-30} y={268} t={t} />
    </PhoneFrame>
    <Vignette id="p10s31" o={0.4} />
  </g>
);

// "Dylan sits beside you at night."
const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Night id="p10n32" />
    <Cam z={1.02 + 0.04 * clamp(t / len)} y={620}>
      <Chair x={1180} y={950} s={1.3} />
      <Pip pose={{ ...P(1180, 800, 1.5, { yaw: -0.8, look: -0.6, ...ARMS, legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 } } as any), ...faceAt(t, [[0, 'tired']]) }} k={K} shadow={0} wob={Math.sin(t * 0.25) * 0.03} />
      <Chair x={760} y={950} s={1.3} />
      <Hero look={DYLAN} pose={{ ...P(760, 800, 1.5, { yaw: 0.8, look: 0.6, ...ARMS, legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 } } as any), ...faceAt(t, [[0, 'worried']]) } as any} rimId="rimSoft" shadow={0} />
    </Cam>
    <Vignette id="p10s32" o={0.46} />
  </g>
);

// "Dude, please stop," he says.
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Night id="p10n33" blur={12} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Hero look={DYLAN} pose={{ ...close(940, 500, 3.3, { yaw: -0.2, look: -0.3, ...ARMS, headTilt: kf(t, [[0, 0], [30, -5]]) }), ...faceAt(t, [[0, 'worried'], [30, 'scared']]) } as any} rimId="rimSoft" shadow={0} />
    </Cam>
    <Vignette id="p10s33" o={0.48} />
  </g>
);

// "You can barely breathe."
const S34: React.FC<ShotProps> = ({ t, len }) => {
  const b = Math.sin(t * 0.55);
  const SIT = { legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 } };
  return (
    <g>
      <Night id="p10n34" blur={6} />
      <Cam x={1020} y={620} z={1.3 + 0.04 * clamp(t / len)}>
        <Chair x={760} y={950} s={1.3} />
        <Hero look={DYLAN} pose={{ ...P(760, 800, 1.5, { yaw: 0.8, look: 0.6, ...ARMS, ...SIT } as any), ...faceAt(t, [[0, 'worried']]) } as any} rimId="rimSoft" shadow={0} />
        <Chair x={1180} y={950} s={1.3} />
        <Pip pose={{ ...P(1180, 800, 1.5, { yaw: -0.8, look: -0.6, ...ARMS, ...SIT, tilt: b * 1.5 } as any), ...faceAt(t, [[0, 'tired'], [20, 'scared']]) }} k={K} shadow={0} wob={0.045 * b} />
        <Puff x={1030} y={585} t={t} at={6} c="#DDE6F0" r={55} /><Puff x={1030} y={585} t={t} at={30} c="#DDE6F0" r={55} />
        <Sweat x={1250} y={470} t={t} s={1.5} />
      </Cam>
      <Vignette id="p10s34" o={0.46} />
    </g>
  );
};

// "I'm almost there," you say.
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Night id="p10n35" blur={12} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 500, 3.4, { yaw: 0.05, look: 0, ...ARMS }), ...faceAt(t, [[0, 'tired'], [16, 'neutral']]) }} k={K} shadow={0} />
    </Cam>
    <Vignette id="p10s35" o={0.5} />
    <rect width={1920} height={1080} fill="#000" opacity={0.4 * seg(t, 26, 44)} />
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
  S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35,
};
