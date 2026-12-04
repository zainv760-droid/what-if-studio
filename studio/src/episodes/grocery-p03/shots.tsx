import React from 'react';
import {
  Hero, poseAt, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, SchLabel, DrawOn,
  LightVeil, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, headOf, handOf, Cam, Pip, Dunkley, Vignette, StoreSoft, StoreWide, InsertStage,
  Shadow, Chip, BigWord, ChapterCard, Apple, Banana, Grapes, Carrot, Watermelon, SaladBag, Cart, Pharmacy, SCALE,
  Produce, HERO, EMMA, DOCTOR, INK, GOLD, RED, CREAM,
} from '../grocery-common';

// Grocery full video, part 3: the guitar, Mr. Dunkley and the shoebox, the scale (160 lb), the first apple,
// chapter Two (the healthy start): produce, the watermelon, the cashier, the haunted-house stomach.

const K = 0; // belly: none yet at 160 lb; it starts to show after the healthy start
const CASHIER = { ...DOCTOR, jacket: '#2E7A5E', jacketShade: '#24604A', accent: CREAM, hair: '#8A8A92' };

// ---------- local sets and props ----------

const MyRoom: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="mrWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#39415A" />
        <stop offset="1" stopColor="#59607A" />
      </linearGradient>
      <linearGradient id="mrFloor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#7A5A46" />
        <stop offset="1" stopColor="#43322A" />
      </linearGradient>
      <linearGradient id="mrSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6A5A8A" />
        <stop offset="1" stopColor="#E9A56A" />
      </linearGradient>
    </defs>
    <rect width={1920} height={800} fill="url(#mrWall)" />
    <g transform="translate(1260 150)">
      <rect width={420} height={330} fill="url(#mrSky)" stroke={INK} strokeWidth={6} />
      <circle cx={290} cy={236} r={44} fill="#F2D27A" />
      <path d="M 0 330 L 0 262 L 80 262 L 80 220 L 160 220 L 160 280 L 250 280 L 250 246 L 330 246 L 330 290 L 420 290 L 420 330 Z" fill="#3A3050" />
      <path d="M 210 0 L 210 330 M 0 165 L 420 165" stroke={INK} strokeWidth={9} />
      <rect x={-24} y={330} width={468} height={26} rx={6} fill="#8A6A56" stroke={INK} strokeWidth={5} />
      <path d={`M -30 -20 Q ${30 + Math.sin(t / 14) * 8} 160 -20 356 L -70 356 L -70 -20 Z M 450 -20 Q ${392 + Math.sin(t / 15) * 8} 160 440 356 L 490 356 L 490 -20 Z`} fill="#8A4A5A" stroke={INK} strokeWidth={5} />
    </g>
    {[[220, 160, '#E9C46A'], [430, 220, '#8FA6B9'], [250, 420, '#B9705A']].map(([x, y, c], i) => (
      <g key={i} transform={`rotate(${i * 4 - 4} ${Number(x) + 75} ${Number(y) + 100})`}>
        <rect x={Number(x)} y={Number(y)} width={150} height={200} fill={String(c)} stroke={INK} strokeWidth={5} />
        <circle cx={Number(x) + 75} cy={Number(y) + 80} r={38} fill={CREAM} stroke={INK} strokeWidth={4} />
        <path d={`M ${Number(x) + 24} ${Number(y) + 150} h 102 M ${Number(x) + 38} ${Number(y) + 172} h 74`} stroke={INK} strokeWidth={6} strokeLinecap="round" />
      </g>
    ))}
    <g transform="translate(640 260)">
      <rect width={420} height={20} fill="#8A6A56" stroke={INK} strokeWidth={4} />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={20 + i * 30} y={-80 - rnd(2, i) * 30} width={24} height={80 + rnd(2, i) * 30} fill={['#D9534F', '#9FB49A', '#E9C46A', '#8FA6B9'][i % 4]} stroke={INK} strokeWidth={3} />)}
      <circle cx={350} cy={-40} r={40} fill="#4A9A7A" stroke={INK} strokeWidth={4} />
    </g>
    <rect y={780} width={1920} height={300} fill="url(#mrFloor)" />
    <rect y={766} width={1920} height={22} fill="#2A2E40" />
    {[840, 920, 1010].map((y) => <path key={y} d={`M 0 ${y} H 1920`} stroke="#2E221C" strokeWidth={4} opacity={0.6} />)}
    {/* bed, amp, rug, laundry */}
    <g>
      <Shadow x={290} y={892} rx={310} />
      <rect x={-20} y={690} width={590} height={110} rx={26} fill="#8FA6B9" stroke={INK} strokeWidth={6} />
      <rect x={-20} y={780} width={590} height={70} fill="#6A4E40" stroke={INK} strokeWidth={6} />
      <ellipse cx={110} cy={690} rx={110} ry={42} fill={CREAM} stroke={INK} strokeWidth={5} />
      <path d="M 40 850 v 40 M 520 850 v 40" stroke={INK} strokeWidth={16} />
    </g>
    <g transform="translate(1560 760)">
      <Shadow x={90} y={160} rx={140} />
      <rect width={180} height={155} rx={14} fill="#2A2A32" stroke={INK} strokeWidth={6} />
      <circle cx={90} cy={92} r={46} fill="#4A4A56" stroke={INK} strokeWidth={5} />
      <path d="M 26 24 h 128" stroke={GOLD} strokeWidth={8} strokeLinecap="round" />
    </g>
    <ellipse cx={980} cy={940} rx={380} ry={64} fill="#A9544A" stroke={INK} strokeWidth={5} />
    <ellipse cx={980} cy={940} rx={270} ry={42} fill="none" stroke={GOLD} strokeWidth={6} />
    <LightVeil id="mrveil" lights={[[1470, 330, 480], [940, 720, 520]]} o={0.3} />
    <Vignette id="mr" />
  </g>
);

const Guitar: React.FC<{ x: number; y: number; s?: number; rot?: number; dust?: boolean }> = ({ x, y, s = 1, rot = 0, dust = false }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-14} y={-250} width={28} height={200} rx={6} fill="#6A4430" stroke={INK} strokeWidth={5} />
    <path d="M -22 -250 L -28 -304 Q 0 -318 28 -304 L 22 -250 Z" fill="#3A2A22" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-294, -274].map((yy) => <path key={yy} d={`M -40 ${yy} h 14 M 26 ${yy} h 14`} stroke="#C9D0D6" strokeWidth={9} strokeLinecap="round" />)}
    <path d="M 0 -76 C 58 -86 86 -46 62 -4 C 54 14 60 28 78 42 C 124 90 82 170 0 170 C -82 170 -124 90 -78 42 C -60 28 -54 14 -62 -4 C -86 -46 -58 -86 0 -76 Z" fill="#C9743C" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M 0 -76 C 58 -86 86 -46 62 -4 C 54 14 60 28 78 42 C 124 90 82 170 0 170 C 56 150 84 100 48 50 C 24 22 30 -40 0 -76 Z" fill="#000" opacity={0.16} />
    <circle cy={36} r={30} fill="#2A1A14" stroke={GOLD} strokeWidth={7} />
    <rect x={-40} y={102} width={80} height={16} rx={5} fill="#2A1A14" />
    {[-8, 0, 8].map((a) => <path key={a} d={`M ${a} -250 L ${a} 108`} stroke="#E8EEF2" strokeWidth={2} />)}
    <path d="M -64 78 Q -56 124 -20 146" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.3} strokeLinecap="round" />
    {dust ? (
      <g stroke={CREAM} strokeWidth={2.5} fill="none" opacity={0.8}>
        <path d="M 14 -230 L 108 -150 M 14 -190 L 108 -150 M 14 -140 L 108 -150 M 108 -150 L 66 -62" />
        <path d="M 34 -214 Q 40 -180 34 -154 M 62 -190 Q 70 -168 60 -148" />
      </g>
    ) : null}
  </g>
);

const Shoebox: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {open > 0 ? Array.from({ length: 9 }).map((_, i) => (
      <g key={i} transform={`translate(${-120 + i * 30} ${-44 - open * (26 + rnd(4, i) * 40)}) rotate(${(rnd(8, i) - 0.5) * 40})`}>
        <rect x={-46} y={-24} width={92} height={52} rx={5} fill={i % 2 ? '#8FB48A' : '#A9C9A0'} stroke={INK} strokeWidth={4} />
        <circle r={13} fill="none" stroke="#3E6A44" strokeWidth={4} />
      </g>
    )) : null}
    <path d="M -160 -40 L 160 -40 L 146 80 L -146 80 Z" fill="#B98A5A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-168} y={-52} width={336} height={26} rx={6} fill="#C99E6E" stroke={INK} strokeWidth={6} />
    <path d="M 50 -26 L 146 -26 L 134 76 L 50 76 Z" fill="#000" opacity={0.14} />
    <rect x={-70} y={4} width={140} height={44} rx={6} fill={CREAM} stroke={INK} strokeWidth={4} />
    <text y={36} textAnchor="middle" fontFamily={FONT.ui} fontSize={28} fontWeight={800} fill={INK}>SHOES</text>
  </g>
);

const Hand: React.FC<{ x: number; y: number; rot?: number; s?: number; children?: React.ReactNode }> = ({ x, y, rot = 0, s = 1, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -700 -60 L -90 -52 L -90 56 L -700 80 Z" fill={HERO.jacket} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -700 38 L -90 24 L -90 56 L -700 80 Z" fill={HERO.jacketShade} opacity={0.6} />
    <path d="M -420 -56 q 40 40 6 74 M -300 -54 q 30 30 10 52" stroke={HERO.jacketShade} strokeWidth={8} fill="none" strokeLinecap="round" />
    <rect x={-136} y={-66} width={56} height={136} rx={20} fill={HERO.jacket} stroke={INK} strokeWidth={9} />
    {children}
    <ellipse cx={-42} cy={4} rx={72} ry={58} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
    <ellipse cx={-14} cy={-48} rx={44} ry={22} transform="rotate(-22 -14 -48)" fill="#FFFFFF" stroke={INK} strokeWidth={9} />
    <path d="M -6 10 h 28 M -12 34 h 24" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.45} />
  </g>
);

const NightWindow: React.FC = () => (
  <g>
    <circle cx={640} cy={450} r={34} fill="#EDE6C8" />
    <circle cx={626} cy={440} r={30} fill="#1E2748" />
    {[[500, 420], [560, 480], [720, 430], [760, 500], [520, 530]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={3} fill={CREAM} />)}
  </g>
);

const Counter: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Shadow x={960} y={1000} rx={760} ry={30} />
    <rect x={330} y={760} width={1280} height={250} fill="#4E6670" stroke={INK} strokeWidth={7} />
    <rect x={300} y={718} width={1340} height={52} rx={10} fill="#B9AE9C" stroke={INK} strokeWidth={7} />
    <rect x={360} y={724} width={540} height={22} rx={6} fill="#2A2A32" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M ${370 + ((i * 70 + t * 4) % 520)} 726 v 18`} stroke="#4A4A56" strokeWidth={5} />)}
    <g transform="translate(1340 718)">
      <rect x={-100} y={-90} width={200} height={90} rx={12} fill="#3A3E48" stroke={INK} strokeWidth={6} />
      <rect x={-72} y={-182} width={150} height={74} rx={8} fill="#14241E" stroke={INK} strokeWidth={6} />
      <path d="M 0 -108 v 18" stroke={INK} strokeWidth={16} />
      <text x={3} y={-132} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} fill="#8FF0B0">$ 4.99</text>
      {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-70 + (i % 3) * 50} y={-70 + Math.floor(i / 3) * 30} width={36} height={20} rx={4} fill={CREAM} />)}
    </g>
    <rect x={640} y={810} width={420} height={90} rx={10} fill="#2E5A4A" stroke={INK} strokeWidth={5} />
    <text x={850} y={870} textAnchor="middle" fontFamily={FONT.ui} fontSize={46} fontWeight={800} letterSpacing={6} fill={CREAM}>REGISTER 1</text>
  </g>
);

const Confetti: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {Array.from({ length: 40 }).map((_, i) => {
      const y = ((rnd(1, i) * 1000 + t * (6 + rnd(2, i) * 6)) % 1100) - 60;
      return <rect key={i} x={rnd(3, i) * 1900} y={y} width={16} height={28} rx={3} fill={['#D9534F', GOLD, '#4A9A7A', '#8FA6B9'][i % 4]} transform={`rotate(${t * 9 + i * 37} ${rnd(3, i) * 1900 + 8} ${y + 14})`} />;
    })}
  </g>
);

// ---------- shots ----------

const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pip = P(880, groundY(1.4, 930), 1.4, { yaw: 0.35, look: 0.5, armR: { a: 84, b: 26 }, armL: { a: 20, b: -8 } });
  const h = handOf(pip);
  return (
    <Cam z={1.04 + 0.08 * clamp(t / len)} y={560}>
      <MyRoom t={t} />
      <Pip pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [18, 'worried']]) }} k={K} />
      <Guitar x={h.x + 26} y={h.y + 10} s={0.78} rot={14 + Math.sin(t / 8) * 3} />
      <Chip x={1330} y={640} t={t - 14} text="FOR SALE" rot={-6} bg={GOLD} />
    </Cam>
  );
};

const S2: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1 + 0.08 * clamp(t / len)}>
    <MyRoom t={t + 40} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.42} />
    <Shadow x={900} y={960} rx={250} />
    <Guitar x={880} y={620} s={1.9} rot={-9} dust />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={640 + rnd(6, i) * 520} cy={300 + ((rnd(7, i) * 600 + t * 1.2) % 600)} r={4 + rnd(8, i) * 4} fill={CREAM} opacity={0.35} />)}
    <Chip x={1380} y={440} t={t - 8} text="NEVER PLAYED" rot={5} />
    <BigWord x={1360} y={720} t={t - 44} text="SOLD" color={RED} size={190} rot={-10} />
  </Cam>
);

const S3: React.FC<ShotProps> = ({ t, len }) => {
  const x = 380 + easeOut(seg(t, 2, 38)) * 420;
  const pip = walkPose(x, t / 4, 975, 1.12, { look: 0.8 }, 1);
  const held = { ...pip, armR: { a: 66, b: 40 }, armL: { a: 58, b: 52 } };
  const h = handOf(held);
  return (
    <StoreWide t={t} id="p3s3" z={1.04 + 0.05 * clamp(t / len)} y={560}>
      <Dunkley pose={{ ...P(1290, groundY(1.18, 975), 1.18, { yaw: -0.55, look: -0.6, ...ARMS }), ...faceAt(t, [[0, 'neutral']]) }} />
      <Pip pose={{ ...held, ...faceAt(t, [[0, 'neutral']]) }} k={K} />
      <Shoebox x={h.x + 26} y={h.y - 6} s={0.5} open={0.2} />
    </StoreWide>
  );
};

const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p3s4" x={1050} z={1.5} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Dunkley pose={{ ...poseAt(t, [{ f: 0, p: close(1080, 470, 2.7, { yaw: 0.35, look: 0.4, ...ARMS }) }, { f: 10, p: { yaw: -0.3, look: -0.4 }, ease: easeOut }]), ...faceAt(t, [[0, 'neutral']]) }} shadow={0} />
    </Cam>
    <Chip x={480} y={800} t={t - 8} text="MR. DUNKLEY" size={62} />
    <Chip x={480} y={920} t={t - 14} text="MANAGER" size={40} bg={GOLD} />
  </g>
);

const S5: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p3s5">
    <Cam z={1 + 0.09 * clamp(t / len)} y={600}>
      <Shadow x={960} y={870} rx={420} ry={44} />
      <Shoebox x={960} y={700} s={2.1} open={easeOut(seg(t, 4, 22))} />
      <g transform={`translate(1450 ${470 - pop(t, 4, 16) * 150}) rotate(${-18 - pop(t, 4, 16) * 20})`}>
        <path d="M -178 -44 L 178 -44 L 178 30 L 150 30 L 150 -2 L -150 -2 L -150 30 L -178 30 Z" fill="#C99E6E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -160 -28 L 160 -28" stroke="#FFFFFF" strokeWidth={6} opacity={0.3} />
      </g>
    </Cam>
  </InsertStage>
);

const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p3s6" x={760} z={1.7} />
    <Cam z={1 + 0.07 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 470, 3.0, { yaw: 0.2, look: 0.35, ...ARMS, headTilt: kf(t, [[0, 3], [12, -2]]) }), ...faceAt(t, [[0, 'neutral']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

const S7: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(seg(t, 2, 14));
  return (
    <StoreWide t={t} id="p3s7" z={1.12 - 0.12 * clamp(t / len)} y={540}>
      <Pip pose={{ ...P(960, groundY(1.3, 985), 1.3, { yaw: 0, armL: { a: 14 + 118 * up, b: 6 }, armR: { a: 14 + 118 * up, b: 6 } }), ...faceAt(t, [[0, 'happy']]) }} k={K} />
      <BigWord x={960} y={250} t={t - 8} text="EVERYTHING" size={170} rot={-3} />
    </StoreWide>
  );
};

const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p3s8" x={900} z={1.45} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...poseAt(t, [{ f: 0, p: P(920, 830, 2.0, { yaw: 0.3, look: 0.4, ...ARMS }) }, { f: 9, p: { armL: { a: 58, b: 70 }, armR: { a: 58, b: 70 }, headTilt: 6 }, ease: easeOut }]), ...faceAt(t, [[0, 'happy'], [10, 'worried']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

const S9: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p3map" />
    <rect x={330} y={190} width={1260} height={700} rx={18} fill="none" stroke={SCH.line} strokeWidth={6} />
    {Array.from({ length: 8 }).map((_, i) => {
      const x = 410 + i * 142;
      const on = i === 0 ? pop(t, 14, 8) : 0;
      return (
        <g key={i} opacity={pop(t, i * 1.5, 8)}>
          <rect x={x} y={290} width={92} height={480} rx={10} fill={on > 0.2 ? SCH.live : 'none'} fillOpacity={on} stroke={on > 0.2 ? SCH.live : SCH.line} strokeWidth={5} />
          {[360, 440, 520, 600, 680].map((y) => <path key={y} d={`M ${x + 16} ${y} h 60`} stroke={on > 0.2 ? INK : SCH.dim} strokeWidth={5} strokeLinecap="round" />)}
          <text x={x + 46} y={838} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={800} fill={i === 0 ? SCH.live : SCH.dim}>{i + 1}</text>
        </g>
      );
    })}
    <SchLabel x={960} y={150} t={t - 6} text="ONE AISLE AT A TIME" size={60} />
    <DrawOn d="M 456 960 L 1460 960 M 1426 938 L 1462 960 L 1426 982" t={t - 20} dur={20} color={SCH.live} width={8} />
  </g>
);

const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p3s10" x={1150} z={1.8} dim={0.3} />
    <Cam z={1 + 0.1 * clamp(t / len)} y={520}>
      <Dunkley pose={{ ...close(960, 500, 3.6, { yaw: -0.1, look: -0.2, ...ARMS }), ...faceAt(t, [[0, 'suspicious']]) }} shadow={0} />
    </Cam>
  </g>
);

const S11: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p3s11" z={1.28 + 0.06 * clamp(t / len)} y={640}>
    <Pip pose={{ ...P(650, groundY(1.18, 975), 1.18, { yaw: 0.65, look: 0.9, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [28, 'worried']]) }} k={K} />
    <Shoebox x={780} y={940} s={0.55} open={0.2} />
    <Dunkley pose={{ ...P(1260, groundY(1.25, 975), 1.25, { yaw: -0.65, look: -0.9, ...ARMS }), ...faceAt(t, [[0, 'neutral']]) }} />
    <g transform="translate(960 440)">
      <circle r={86} fill={CREAM} stroke={INK} strokeWidth={8} />
      {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -72 v 12" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
      <path d="M 0 0 v -58" stroke={RED} strokeWidth={7} strokeLinecap="round" transform={`rotate(${t * 17})`} />
      <path d="M 0 0 v -40" stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${t * 1.6})`} />
    </g>
  </StoreWide>
);

const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p3s12" x={1100} z={1.5} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Dunkley pose={{ ...poseAt(t, [{ f: 0, p: close(1320, 500, 2.6, { yaw: -0.5, look: -0.7, ...ARMS }) }, { f: 12, p: { tilt: -7, x: 1270 }, ease: easeOut }]), ...faceAt(t, [[0, 'suspicious']]) }} shadow={0} />
    </Cam>
    <g transform={`translate(560 430) scale(${pop(t, 12, 12)})`}>
      <circle cx={330} cy={150} r={20} fill={CREAM} stroke={INK} strokeWidth={5} />
      <circle cx={270} cy={110} r={34} fill={CREAM} stroke={INK} strokeWidth={5} />
      <ellipse rx={270} ry={220} fill={CREAM} stroke={INK} strokeWidth={7} />
      <clipPath id="p3think"><ellipse rx={258} ry={208} /></clipPath>
      <g clipPath="url(#p3think)">
        <Hero look={EMMA} pose={{ ...close(0, 0, 1.75, { yaw: 0.1, ...ARMS }), expr: 'smug' }} rimId="rimSoft" shadow={0} />
      </g>
      <text x={168} y={-150} fontFamily={FONT.ui} fontSize={130} fontWeight={800} fill={RED} stroke={INK} strokeWidth={8} paintOrder="stroke">?</text>
    </g>
  </g>
);

const S13: React.FC<ShotProps> = ({ t }) => (
  <g>
    <StoreSoft t={t} id="p3s13" x={780} z={1.9} dim={0.26} />
    <Pip pose={{ ...close(960, 500, 3.7, { yaw: 0.15, look: 0.2, ...ARMS, headTilt: kf(t, [[0, -2], [8, 6], [14, 2]]) }), ...faceAt(t, [[0, 'worried']]) }} k={K} shadow={0} />
  </g>
);

const S14: React.FC<ShotProps> = ({ t, len }) => {
  const nod = Math.sin(clamp((t - 6) / 30) * Math.PI * 3) * 9;
  return (
    <g>
      <StoreSoft t={t} id="p3s14" x={1060} z={1.45} />
      <Cam z={1.08 - 0.06 * clamp(t / len)}>
        <Dunkley pose={{ ...P(1000, 850, 2.1, { yaw: -0.25, look: -0.3, armL: { a: 20, b: -8 }, armR: { a: 20, b: -8 }, headTilt: nod }), ...faceAt(t, [[0, 'neutral'], [24, 'happy']]) }} shadow={0} />
      </Cam>
    </g>
  );
};

const S15: React.FC<ShotProps> = ({ t }) => {
  const x = 1750 - easeOut(seg(t, 0, 20)) * 800;
  return (
    <StoreWide t={t} id="p3s15" z={1.65} y={790} x={960}>
      <Dunkley pose={{ ...walkPose(x + 250, t / 4, 975, 1.1, { look: -0.7 }, -1), armL: { a: -74, b: -6 }, armR: { a: -70, b: -8 } }} />
      <Cart x={x} y={975} s={1.05} spin={-t * 22} />
    </StoreWide>
  );
};

const S16: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 330], [30, SCALE.x]]);
  const lift = Math.sin(clamp((t - 22) / 12) * Math.PI) * 50;
  const pip = t < 34 ? walkPose(x, t / 4, kf(t, [[0, 930], [24, 930], [34, SCALE.y + 8]]) - lift, 1.15, { look: 0.7 }, 1)
    : P(SCALE.x, groundY(1.15, SCALE.y + 8), 1.15, { yaw: 0.25, look: 0.5, ...ARMS, squash: Math.max(0, 0.08 - (t - 34) * 0.012) });
  return (
    <Cam z={1 + 0.07 * clamp(t / len)} y={560} x={900}>
      <Pharmacy t={t} id="p3s16" read={t > 40 ? '...' : ''}>
        <Pip pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [46, 'worried']]) }} k={K} />
      </Pharmacy>
    </Cam>
  );
};

const S17: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.round(easeOut(seg(t, 4, 34)) * 160);
  return (
    <Cam z={2.35 + 0.2 * clamp(t / len)} x={928} y={420}>
      <Pharmacy t={t} id="p3s17" read={n >= 160 ? '160 LB' : `${n}`} />
    </Cam>
  );
};

const S18: React.FC<ShotProps> = ({ t, len }) => {
  const puff = easeOut(seg(t, 6, 24));
  return (
    <g>
      <g style={{ filter: 'blur(7px)' }}><Cam z={1.7} x={760} y={540}><Pharmacy t={t} id="p3s18" /></Cam></g>
      <Cam z={1 + 0.06 * clamp(t / len)}>
        <Pip pose={{ ...close(900, 470 - puff * 26, 2.9, { yaw: 0.2, look: 0.2, ...ARMS, headTilt: -5 * puff }), ...faceAt(t, [[0, 'worried'], [18, 'neutral']]), blink: t > 12 && t < 30 ? 1 : 0 }} k={K} shadow={0} />
      </Cam>
      {[0, 1, 2].map((i) => (
        <path key={i} d={`M ${1330 + i * 14} ${520 + i * 62} q 80 -34 160 0 t 160 0`} stroke={CREAM} strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.75 * seg(t, 8 + i * 4, 16 + i * 4) * (1 - seg(t, 30, 42))} transform={`translate(${t * 3} 0)`} />
      ))}
    </g>
  );
};

const S19: React.FC<ShotProps> = ({ t }) => {
  const reach = easeOut(seg(t, 0, 12));
  const lift = easeOut(seg(t, 18, 34));
  const ax = 1050;
  const ay = 650 - lift * 220;
  return (
    <InsertStage t={t} id="p3s19" y={790}>
      <rect x={560} y={760} width={1100} height={80} rx={10} fill="#8A6A44" stroke={INK} strokeWidth={7} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <Apple key={i} x={640 + i * 156} y={720 + (i % 2) * 12} s={1.5} rot={i * 9 - 20} c={i % 3 === 2 ? '#8FB454' : '#C9473F'} />)}
      <Apple x={ax} y={ay} s={2} rot={-lift * 10} />
      <Hand x={-60 + reach * (ax + 40)} y={ay + 36} rot={-8 + lift * -6} s={1.15} />
    </InsertStage>
  );
};

const S20: React.FC<ShotProps> = ({ t, len }) => {
  const pip = poseAt(t, [{ f: 0, p: P(880, 840, 2.0, { yaw: 0.35, look: 0.5, armL: ARMS.armL, armR: { a: 40, b: 40 } }) }, { f: 14, p: { armR: { a: 100, b: 66 } }, ease: easeOut }]);
  const h = handOf(pip);
  return (
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <StoreSoft t={t} id="p3s20" x={800} z={1.5} />
      <Pip pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [16, 'happy']]) }} k={K} shadow={0} />
      <Apple x={h.x + 20} y={h.y - 12} s={0.95} bite={t > 16} />
      <Chip x={1420} y={360} t={t - 6} text="AISLE 1" rot={5} bg={GOLD} />
    </Cam>
  );
};

const S21: React.FC<ShotProps> = ({ t }) => {
  const done = t > 20;
  return (
    <g>
      <Schematic t={t} id="p3count" />
      <SchLabel x={960} y={280} t={t - 2} text="ITEMS TO GO" size={64} />
      <g transform={`translate(960 ${620 + (done ? 0 : 0)}) scale(${1 + (done ? 0.12 * (1 - easeOut(seg(t, 21, 32))) : 0)})`}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={280} fontWeight={800} letterSpacing={8} fill={done ? SCH.live : SCH.line}>{done ? '29,999' : '30,000'}</text>
      </g>
      <g transform={`translate(1500 ${760 + easeOut(seg(t, 20, 44)) * 220}) rotate(${seg(t, 20, 44) * 120})`} opacity={1 - seg(t, 34, 46)}>
        <Apple x={0} y={0} s={1.1} bite />
      </g>
      <DrawOn d="M 480 720 L 1440 720" t={t - 6} dur={12} color={SCH.dim} width={6} />
    </g>
  );
};

const S22: React.FC<ShotProps> = ({ t, len }) => {
  const shelf = (y: number, s: number, o: number, seed: number) => (
    <g opacity={o}>
      <rect x={-20} y={y} width={1960} height={14 * s} fill="#8A6A56" stroke={INK} strokeWidth={3} />
      {Array.from({ length: Math.round(48 / s) }).map((_, i) => {
        const h = (34 + rnd(seed, i) * 30) * s;
        return <rect key={i} x={i * 40 * s + 6} y={y - h} width={28 * s} height={h} rx={5 * s} fill={['#C98E58', '#9FB49A', '#D9C69A', '#B9705A', '#8FA6B9', '#D9534F', '#E9C46A'][Math.floor(rnd(seed + 1, i) * 7)]} stroke={INK} strokeWidth={2.5} />;
      })}
    </g>
  );
  return (
    <Cam z={1.28 - 0.26 * easeOut(clamp(t / len))} y={560}>
      <rect x={-300} y={-300} width={2520} height={1700} fill="#252832" />
      {[110, 200, 300, 412, 540].map((y, i) => <g key={y}>{shelf(y, 0.6 + i * 0.17, 0.55 + i * 0.11, 40 + i)}</g>)}
      <polygon points="-300,570 2220,570 2220,1300 -300,1300" fill="#4A4C56" />
      {[-5, -3, -1, 1, 3, 5].map((i) => <path key={i} d={`M ${960 + i * 130} 570 L ${960 + i * 400} 1200`} stroke="#33353E" strokeWidth={4} />)}
      {[660, 790, 960].map((y) => <path key={y} d={`M -300 ${y} H 2220`} stroke="#33353E" strokeWidth={4} />)}
      <ellipse cx={960} cy={830} rx={300} ry={70} fill="#EAF2F4" opacity={0.08} />
      <Pip pose={{ ...P(960, groundY(0.62, 850), 0.62, { yaw: 0.1, ...ARMS }), ...faceAt(t, [[0, 'worried']]) }} k={K} />
      <Cart x={1120} y={850} s={0.55} />
      <LightVeil id="p3high" lights={[[960, 800, 520], [960, 260, 600]]} o={0.3} />
      <Vignette id="p3highv" />
    </Cam>
  );
};

const S23: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} id="p3ch2" n="TWO" title="THE HEALTHY START" icons={<g><Apple x={-260} y={0} s={1.1} /><Banana x={0} y={0} s={1.1} /><Carrot x={290} y={0} s={0.95} rot={-14} /></g>} />
);

const S24: React.FC<ShotProps> = ({ t }) => (
  <InsertStage t={t} id="p3s24" y={880}>
    {[1, 2].map((d, i) => {
      const k = pop(t, 2 + i * 22, 10);
      return (
        <g key={d} transform={`translate(${650 + i * 620} ${500 + (1 - k) * 80}) rotate(${i ? 4 : -4}) scale(${0.8 + 0.2 * k})`} opacity={k}>
          <rect x={-224} y={-244} width={470} height={520} rx={28} fill="#000" opacity={0.28} />
          <rect x={-235} y={-260} width={470} height={520} rx={28} fill={CREAM} stroke={INK} strokeWidth={8} />
          <rect x={-235} y={-260} width={470} height={130} rx={28} fill="#4A9A6A" stroke={INK} strokeWidth={8} />
          <text y={-168} textAnchor="middle" fontFamily={FONT.ui} fontSize={74} fontWeight={800} letterSpacing={8} fill={CREAM}>DAY</text>
          <text y={180} textAnchor="middle" fontFamily={FONT.ui} fontSize={300} fontWeight={800} fill={INK}>{d}</text>
        </g>
      );
    })}
  </InsertStage>
);

const S25: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1 + 0.06 * clamp(t / len)}>
    <g style={{ filter: 'blur(5px)' }}><Cam z={1.4} y={560}><Produce t={t} id="p3s25" near={false} /></Cam></g>
    <Pip pose={{ ...poseAt(t, [{ f: 0, p: P(900, 840, 2.0, { yaw: 0.25, look: 0.4, ...ARMS }) }, { f: 10, p: { armR: { a: 146, b: 16 }, handR: 'point' }, ease: easeOut }]), ...faceAt(t, [[0, 'neutral'], [9, 'suspicious'], [28, 'happy']]) }} k={K} shadow={0} />
    <g transform={`translate(1450 330) scale(${pop(t, 10, 8)})`}>
      {[0, 45, 90, 135, 180].map((a) => <path key={a} d="M -150 0 h -46" stroke={GOLD} strokeWidth={10} strokeLinecap="round" transform={`rotate(${a})`} />)}
      <path d="M -74 -20 C -74 -118 74 -118 74 -20 C 74 20 40 34 36 70 L -36 70 C -40 34 -74 20 -74 -20 Z" fill="#F6E7A0" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-34} y={72} width={68} height={50} rx={10} fill="#8E98A0" stroke={INK} strokeWidth={7} />
      <path d="M -24 20 L -8 -26 L 8 20 L 24 -26" stroke={INK} strokeWidth={5} fill="none" strokeLinejoin="round" />
    </g>
  </Cam>
);

const S26: React.FC<ShotProps> = ({ t, len }) => {
  const x = 330 + easeOut(seg(t, 0, 44)) * 560;
  const pip = walkPose(x, t / 3.8, 940, 1.18, { look: 0.8 }, 1);
  return (
    <Cam z={1.02 + 0.07 * clamp(t / len)} y={570}>
      <Produce t={t} id="p3s26">
        <Cart x={x + 270} y={940} s={1.05} spin={t * 20} load={2} />
        <Pip pose={{ ...pip, armL: { a: 70, b: 8 }, armR: { a: 76, b: 6 }, ...faceAt(t, [[0, 'happy']]) }} k={K} />
      </Produce>
    </Cam>
  );
};

const fruitInsert = (id: string, label: string, art: (t: number) => React.ReactNode): React.FC<ShotProps> => ({ t, len }) => (
  <InsertStage t={t} id={id} y={780} top="#7A8A5A" edge="#44503A">
    <Cam z={1 + 0.12 * clamp(t / len)} y={560}>
      <Shadow x={960} y={800} rx={430} ry={46} />
      <g transform={`translate(960 600) scale(${0.9 + 0.1 * pop(t, 0, 6)}) translate(-960 -600)`}>{art(t)}</g>
      <Chip x={960} y={230} t={t} text={label} size={76} />
    </Cam>
  </InsertStage>
);

const S27 = fruitInsert('p3s27', 'APPLES', () => <g>{[[760, 660, 2.2, -12], [1170, 660, 2.2, 14], [965, 580, 2.8, 0]].map(([x, y, s, r], i) => <Apple key={i} x={x} y={y} s={s} rot={r} c={i === 0 ? '#8FB454' : '#C9473F'} />)}</g>);
const S28 = fruitInsert('p3s28', 'BANANAS', () => <g>{[-22, -6, 12].map((r, i) => <Banana key={r} x={940 + i * 36} y={520 + i * 92} s={2.7} rot={r} />)}</g>);
const S29 = fruitInsert('p3s29', 'GRAPES', () => <g><Grapes x={800} y={640} s={2.1} /><Grapes x={1110} y={610} s={2.6} /></g>);
const S30 = fruitInsert('p3s30', 'CARROTS', () => <g>{[-20, -4, 14].map((r, i) => <Carrot key={r} x={980} y={500 + i * 110} s={2.5} rot={r} />)}</g>);

const S31: React.FC<ShotProps> = ({ t, len }) => {
  const sway = Math.sin(t / 7) * 4;
  const pip = P(940, groundY(1.45, 960), 1.45, { yaw: 0.2, look: 0.2, armL: { a: 78, b: 26 }, armR: { a: 78, b: 26 }, tilt: sway });
  const l = handOf(pip, 'L');
  const r = handOf(pip, 'R');
  return (
    <Cam z={1.06 + 0.1 * clamp(t / len)} y={580}>
      <Produce t={t + 40} id="p3s31" near={false}>
        <Pip pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [30, 'worried'], [56, 'happy']]) }} k={K} />
        <SaladBag x={l.x - 40} y={l.y + 44} s={1.05} rot={-8 - sway} />
        <SaladBag x={r.x + 44} y={r.y + 44} s={1.05} rot={9 - sway} />
      </Produce>
    </Cam>
  );
};

const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g style={{ filter: 'blur(8px)' }}><Cam z={1.7} y={600}><Produce t={t} id="p3s32" near={false} /></Cam></g>
    <Cam z={1 + 0.09 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 480, 3.1, { yaw: kf(t, [[0, 0.25], [34, 0.25], [44, -0.2]]), look: kf(t, [[0, 0.5], [34, 0.5], [44, -0.4]]), ...ARMS, headTilt: kf(t, [[0, 0], [30, 5], [60, -3]]) }), ...faceAt(t, [[0, 'suspicious'], [34, 'happy']]) }} k={K} shadow={0} />
    </Cam>
    <Vignette id="p3s32v" />
  </g>
);

const S33: React.FC<ShotProps> = ({ t, len }) => {
  const breathe = Math.sin(t / 8) * 6;
  const pip = P(960, 690 + breathe, 1.4, { yaw: 0, armL: { a: 52, b: 56 }, armR: { a: 52, b: 56 }, legL: { a: 74, b: -140 }, legR: { a: 74, b: -140 } });
  return (
    <Cam z={1.04 + 0.08 * clamp(t / len)} y={580}>
      <Produce t={t + 70} id="p3s33">
        <circle cx={960} cy={500} r={260} fill="#F2D27A" opacity={0.2} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -300 v -70" transform={`translate(960 500) rotate(${i * 30 + t * 0.4})`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" opacity={0.6} />)}
        <Shadow x={960} y={950} rx={260} />
        <rect x={760} y={760} width={400} height={180} rx={10} fill="#8A6A44" stroke={INK} strokeWidth={7} />
        <path d="M 760 820 h 400 M 760 880 h 400" stroke="#4A3422" strokeWidth={5} />
        <Pip pose={{ ...pip, expr: 'happy' }} k={K} shadow={0} />
        <Banana x={660 + Math.sin(t / 10) * 12} y={470} s={0.9} rot={-30} />
        <Apple x={1270} y={440 + Math.cos(t / 9) * 14} s={1} />
      </Produce>
      <Chip x={960} y={170} t={t - 12} text="A LIFESTYLE" size={62} bg={GOLD} />
    </Cam>
  );
};

const S34: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(seg(t, 4, 16));
  const pip = P(960, groundY(1.5, 975), 1.5, { yaw: 0, armL: { a: 40 + 112 * up, b: 24 }, armR: { a: 40 + 112 * up, b: 24 }, squash: 0.05 * Math.sin(clamp((t - 14) / 10) * Math.PI) });
  const l = handOf(pip, 'L');
  const r = handOf(pip, 'R');
  return (
    <Cam z={1.04 + 0.1 * clamp(t / len)} y={510}>
      <Produce t={t + 20} id="p3s34" near={false}>
        <Pip pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) }} k={K + 0.06} />
        <Watermelon x={(l.x + r.x) / 2} y={Math.min(l.y, r.y) - 30 - 70 * up} s={1.05} />
      </Produce>
    </Cam>
  );
};

const S35: React.FC<ShotProps> = ({ t, len }) => {
  const chomp = Math.abs(Math.sin(t / 2.2));
  const sw = Math.sin(t / 2.2) * 70;
  return (
    <g>
      <g style={{ filter: 'blur(8px)' }}><Cam z={1.7} y={600}><Produce t={t} id="p3s35" near={false} /></Cam></g>
      <Cam z={1 + 0.08 * clamp(t / len)}>
        <Pip pose={{ ...close(960, 400 + chomp * 20, 3.0, { yaw: 0, ...ARMS, headTilt: sw / 14 }), expr: 'happy' }} k={K + 0.1} shadow={0} />
        <Watermelon x={960 + sw} y={660 + chomp * 14} s={1.75} eaten={clamp(t / len)} rot={sw / 22} />
        {[-1, 1].map((sd) => <ellipse key={sd} cx={960 + sw + sd * 268} cy={640} rx={52} ry={66} fill="#FFFFFF" stroke={INK} strokeWidth={9} />)}
      </Cam>
      {Array.from({ length: 22 }).map((_, i) => {
        const k = ((t + i * 3) % 24) / 24;
        const sd = i % 2 ? 1 : -1;
        return <ellipse key={i} cx={960 + sd * (140 + k * (520 + rnd(3, i) * 260))} cy={640 - Math.sin(k * Math.PI) * (200 + rnd(4, i) * 220) + k * 180} rx={9} ry={15} fill={i % 3 ? INK : RED} stroke={CREAM} strokeWidth={2} transform={`rotate(${k * 400} ${960 + sd * (140 + k * 600)} 560)`} opacity={1 - k * 0.6} />;
      })}
    </g>
  );
};

const S36: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.04 + 0.07 * clamp(t / len)} y={580}>
    <StoreSoft t={t} id="p3s36" x={960} z={1.25} blur={4} />
    <Hero look={CASHIER} pose={{ ...P(1180, 770, 1.6, { yaw: -0.5, look: -0.8, armL: { a: 30, b: 60 }, armR: { a: 30, b: 60 }, glasses: 0 }), ...faceAt(t, [[0, 'neutral'], [14, 'shock']]) }} rimId="rimSoft" shadow={0} />
    <Counter t={t} />
    <Watermelon x={620} y={690} s={0.55} eaten={1} />
    <Chip x={1180} y={230} t={t - 6} text="CASHIER" size={44} bg={GOLD} />
  </Cam>
);

const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p3s37" x={1100} z={1.8} dim={0.24} />
    <Cam z={1 + 0.1 * clamp(t / len)}>
      <Hero look={CASHIER} pose={{ ...close(960, 500, 3.3, { yaw: -0.15, look: -0.2, armL: { a: 12, b: -6 }, armR: { a: 12, b: -6 }, headTilt: kf(t, [[0, 0], [30, 7]]) }), ...faceAt(t, [[0, 'shock'], [10, 'happy']]) }} rimId="rimSoft" shadow={0} />
      <path d={`M 1110 ${480 + seg(t, 14, 40) * 130} q -22 36 0 48 q 22 -12 0 -48 Z`} fill="#9FD0F0" stroke={INK} strokeWidth={5} opacity={seg(t, 12, 18)} />
    </Cam>
    {[[480, 340], [1470, 300], [1530, 700], [420, 720]].map(([x, y], i) => (
      <path key={i} d="M 0 -42 Q 6 -6 42 0 Q 6 6 0 42 Q -6 6 -42 0 Q -6 -6 0 -42 Z" fill={GOLD} stroke={INK} strokeWidth={4} transform={`translate(${x} ${y}) scale(${pop(t, 8 + i * 4) * (0.9 + 0.2 * Math.sin(t / 3 + i))})`} />
    ))}
  </g>
);

const S38: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(seg(t, 2, 14));
  const pip = P(960, groundY(1.6, 800), 1.6, { yaw: 0.1, look: -0.1, armL: { a: 20, b: -8 }, armR: { a: 20 + 130 * up, b: 10 } });
  const h = handOf(pip);
  return (
    <Cam z={1.02 + 0.08 * clamp(t / len)} y={520}>
      <g transform="translate(960 700) scale(1.18) translate(-960 -780)"><Produce t={t + 90} id="p3s38" near={false} /></g>
      <Shadow x={960} y={1010} rx={420} ry={36} />
      <rect x={720} y={800} width={480} height={220} rx={12} fill="#8A6A44" stroke={INK} strokeWidth={8} />
      <path d="M 720 876 h 480 M 720 950 h 480" stroke="#4A3422" strokeWidth={6} />
      <Chip x={960} y={912} t={t} text="CHAMPION" size={52} bg={GOLD} />
      <Pip pose={{ ...pip, ...faceAt(t, [[0, 'happy']]) }} k={0.3} />
      <Banana x={h.x + 10} y={h.y - 40} s={1} rot={-70} />
      <Confetti t={t} />
    </Cam>
  );
};

const S39: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p3s39" z={1.16 + 0.1 * clamp(t / len)} y={620} night>
    <NightWindow />
    <Pip pose={{ ...P(860, 940, 1.2, { yaw: 0.35, look: 0.3, tilt: -9, legL: { a: 84, b: -6 }, legR: { a: 74, b: 4 }, armL: { a: 34, b: 20 }, armR: { a: 40, b: 30 }, headTilt: kf(t, [[0, 0], [30, -7]]) }), ...faceAt(t, [[0, 'tired']]) }} k={0.55} />
    <Cart x={640} y={975} s={0.9} />
    {[[1130, 950, 0], [1220, 975, 40], [1060, 990, -30]].map(([x, y, r], i) => <Apple key={i} x={x} y={y} s={0.55} bite rot={r} />)}
    <Watermelon x={1360} y={950} s={0.55} eaten={1} rot={14} />
  </StoreWide>
);

const S40: React.FC<ShotProps> = ({ t, len }) => {
  const grow = easeOut(seg(t, 14, 24));
  return (
    <g>
      <StoreSoft t={t} id="p3s40" x={800} z={1.7} dim={0.46} />
      <Cam z={1.04 + 0.1 * clamp(t / len)} y={600}>
        <Pip pose={{ ...P(960, 800, 2.6, { yaw: 0.2, look: 0.1, armL: { a: 46, b: -70 }, armR: { a: 46, b: -70 } }), ...faceAt(t, [[0, 'tired']]) }} k={0.5 + 0.22 * grow} shadow={0} wob={Math.sin(t / 3) * 0.02} />
      </Cam>
      <BigWord x={1520} y={420} t={t - 15} text="FULL" size={170} rot={8} />
    </g>
  );
};

const Stomach: React.FC<{ t: number }> = ({ t }) => {
  const fill = easeOut(seg(t, 4, 40));
  return (
    <g>
      <clipPath id="p3stom">
        <path d="M 860 230 C 860 330 900 340 1010 330 C 1230 320 1290 520 1200 690 C 1110 860 860 900 700 820 C 620 780 620 690 690 680 C 760 670 800 720 880 710 C 960 696 960 590 880 520 C 800 450 780 350 780 230 Z" />
      </clipPath>
      <g clipPath="url(#p3stom)">
        <rect x={600} y={200} width={720} height={720} fill="#3A2A3A" />
        {Array.from({ length: 46 }).map((_, i) => {
          const y = 840 - Math.floor(i / 7) * 74 - rnd(3, i) * 30;
          const x = 660 + (i % 7) * 90 + rnd(4, i) * 40;
          if (i / 46 > fill) return null;
          const k = i % 4;
          return k === 0 ? <Apple key={i} x={x} y={y} s={0.7} rot={i * 31} /> : k === 1 ? <Banana key={i} x={x} y={y} s={0.6} rot={i * 47} /> : k === 2 ? <Carrot key={i} x={x} y={y} s={0.5} rot={i * 53} /> : <Grapes key={i} x={x} y={y} s={0.55} />;
        })}
      </g>
      <path d="M 860 230 C 860 330 900 340 1010 330 C 1230 320 1290 520 1200 690 C 1110 860 860 900 700 820 C 620 780 620 690 690 680 C 760 670 800 720 880 710 C 960 696 960 590 880 520 C 800 450 780 350 780 230" fill="none" stroke={SCH.line} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

const S41: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p3fib" />
    <Cam z={1 + 0.07 * clamp(t / len)}>
      <Stomach t={t} />
    </Cam>
    <SchLabel x={1520} y={430} t={t - 8} text="FIBER" size={92} color={SCH.live} />
    <DrawOn d="M 1440 500 Q 1360 560 1250 570 M 1280 546 L 1246 570 L 1282 590" t={t - 14} dur={12} color={SCH.live} width={7} />
  </g>
);

const Rumble: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = ((t + i * 5) % 15) / 15;
      return <path key={i} d={`M ${x - 150 - k * 130} ${y - 80} q -34 80 0 160 M ${x + 150 + k * 130} ${y - 80} q 34 80 0 160`} stroke={CREAM} strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);

const S42: React.FC<ShotProps> = ({ t }) => {
  const sh = Math.sin(t * 2.4) * 5 * seg(t, 4, 10);
  return (
    <g>
      <StoreSoft t={t} id="p3s42" x={820} z={1.8} dim={0.52} />
      <g transform={`translate(${sh} 0)`}>
        <Pip pose={{ ...close(940, 430, 2.8, { yaw: 0.15, look: 0.2, ...ARMS, headTilt: 6 }), ...faceAt(t, [[0, 'tired'], [5, 'shocked']]) }} k={0.75} shadow={0} wob={Math.sin(t * 1.8) * 0.05} />
      </g>
      <Rumble x={950} y={860} t={t} />
    </g>
  );
};

const S43: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <rect width={1920} height={1080} fill="#171428" />
    <Cam z={1 + 0.14 * clamp(t / len)} y={600}>
      <ellipse cx={960} cy={720} rx={780} ry={520} fill={HERO.jacket} stroke={INK} strokeWidth={12} />
      <ellipse cx={960} cy={720} rx={700} ry={450} fill="#241E40" stroke={INK} strokeWidth={8} />
      <circle cx={1330} cy={430} r={70} fill="#EDE6C8" />
      <circle cx={1302} cy={410} r={62} fill="#241E40" />
      <path d="M 300 940 Q 960 780 1620 940 L 1620 1200 L 300 1200 Z" fill="#14101E" />
      <g fill="#0E0B18" stroke="#6A5A9A" strokeWidth={5} strokeLinejoin="round">
        <path d="M 700 900 L 700 600 L 660 600 L 790 460 L 920 600 L 880 600 L 880 900 Z" />
        <path d="M 860 900 L 860 520 L 830 520 L 960 330 L 1090 520 L 1060 520 L 1060 900 Z" />
        <path d="M 1040 900 L 1040 650 L 1000 650 L 1140 540 L 1270 650 L 1230 650 L 1230 900 Z" />
      </g>
      {[[750, 660], [750, 760], [930, 560], [930, 680], [1110, 700], [1110, 790]].map(([x, y], i) => (
        <rect key={i} x={x} y={y} width={56} height={62} rx={20} fill={(Math.floor(t / 5) + i) % 3 ? '#F2D27A' : '#5A4A30'} stroke={INK} strokeWidth={4} />
      ))}
      <path d="M 920 900 v -90 q 40 -50 80 0 v 90 Z" fill="#8FF0B0" opacity={0.65} />
      {[[560, 560, 0], [1360, 660, 2], [640, 380, 4]].map(([x, y, p], i) => (
        <g key={i} transform={`translate(${x + Math.sin(t / 5 + p) * 30} ${y + Math.cos(t / 4 + p) * 24}) scale(${pop(t, 4 + i * 4)})`}>
          <path d="M -54 60 L -54 -10 C -54 -80 54 -80 54 -10 L 54 60 L 32 40 L 12 62 L -10 40 L -32 62 Z" fill={CREAM} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <ellipse cx={-18} cy={-14} rx={8} ry={13} fill={INK} />
          <ellipse cx={20} cy={-14} rx={8} ry={13} fill={INK} />
          <ellipse cx={2} cy={18} rx={11} ry={14} fill={INK} />
        </g>
      ))}
      {[[820, 280], [1180, 300], [480, 720]].map(([x, y], i) => (
        <path key={i} d="M -50 0 Q -30 -28 -8 -6 Q 0 -18 8 -6 Q 30 -28 50 0 Q 28 -4 18 12 Q 0 -2 -18 12 Q -28 -4 -50 0 Z" fill="#0E0B18" stroke="#8A7ABA" strokeWidth={3} transform={`translate(${x + Math.sin(t / 3 + i) * 40} ${y + Math.sin(t / 2 + i) * 14})`} />
      ))}
    </Cam>
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22,
  S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43,
};
