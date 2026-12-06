import React from 'react';
import { Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT } from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreWide, Shadow, Chip, BigWord, Dunkley,
  DYLAN, EMMA, HERO, INK, GOLD, RED, CREAM,
} from '../grocery-common';
import { DayCard, Item, Puff } from '../grocery-common/extra';

// Grocery full video, part 15: the porch after "No", the price lesson (30 days, 30,000 items), what he lost, who his friends are
// (Dylan + wheelchair, Mr. Dunkley's gift basket, kind comments), the sky, the laugh, the comment CTA, subscribe, the empty store,
// the viral face, the Big Bite Foods email ("eat our entire warehouse?"), and the last "So what would you say?".
// Belly k = 1.06 (the heaviest, bigger than p12's 1.04).

const K = 1.06;
const GRD = 900;

const standing = (x: number, s: number, ground: number, extra: Record<string, unknown> = {}) =>
  P(x, groundY(s, ground), s, { yaw: 0.3, look: 0.4, ...ARMS, ...extra } as any);

// ---------- local props ----------

export const Flowers: React.FC<{ x: number; y: number; s?: number; t: number; droop?: number }> = ({ x, y, s = 1, t, droop = 0 }) => {
  const blooms: [number, number, string][] = [[-34, -52, '#D9534F'], [-8, -66, '#E9C46A'], [20, -56, '#F2C9D8'], [-22, -34, '#F6EFE3'], [8, -38, '#D9534F'], [30, -30, '#E9C46A']];
  return (
    <g transform={`translate(${x + Math.sin(t / 2) * 2} ${y}) rotate(${droop * 26}) scale(${s})`}>
      <path d="M -18 54 L -30 -34 M 0 56 L -4 -48 M 18 54 L 24 -36" stroke="#4E7A4F" strokeWidth={6} strokeLinecap="round" />
      <path d="M -26 44 L 26 44 L 12 74 L -12 74 Z" fill="#E8D9A8" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
      {blooms.map(([cx, cy, c], i) => (
        <g key={i} transform={`translate(0 ${droop * 12 * (i % 3)})`}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={cx + Math.cos((a * Math.PI) / 180) * 11} cy={cy + Math.sin((a * Math.PI) / 180) * 11} r={10} fill={c} stroke={INK} strokeWidth={2.5} />
          ))}
          <circle cx={cx} cy={cy} r={7} fill="#E8862A" stroke={INK} strokeWidth={2.5} />
        </g>
      ))}
    </g>
  );
};

/** Emma's porch: sky, far houses, hedge, house wall with siding, shut door, window, lamp, steps, path. */
export const Porch: React.FC<{ t: number; id: string; dim?: number; night?: boolean; doorX?: number; open?: number }> = ({ t, id, dim = 0, doorX = 560, open = 0 }) => (
  <g>
    <defs>
      <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9DB6C8" /><stop offset="1" stopColor="#E4D8BC" /></linearGradient>
      <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#C9B79A" /><stop offset="1" stopColor="#A89878" /></linearGradient>
      <linearGradient id={`${id}gr`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#7C8A62" /><stop offset="1" stopColor="#566244" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}sky)`} />
    {[[260, 150, 1], [980, 110, 0.8], [1560, 190, 1.2]].map(([cx, cy, s], i) => (
      <g key={i} transform={`translate(${(cx as number) + ((t * 0.12 + i * 300) % 2200) - 200 - 300} ${cy})`} opacity={0.75}>
        <ellipse cx={0} cy={0} rx={120 * (s as number)} ry={34 * (s as number)} fill="#FFFFFF" /><ellipse cx={70 * (s as number)} cy={-16} rx={80 * (s as number)} ry={30 * (s as number)} fill="#FFFFFF" />
      </g>
    ))}
    <path d="M 0 520 L 0 440 L 160 440 L 200 380 L 360 380 L 400 440 L 520 440 L 520 520 Z" fill="#8A9AA6" opacity={0.6} />
    <path d="M 1300 520 L 1300 420 L 1440 420 L 1480 350 L 1640 350 L 1680 420 L 1920 420 L 1920 520 Z" fill="#8A9AA6" opacity={0.6} />
    <rect x={0} y={500} width={1920} height={420} fill={`url(#${id}gr)`} />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={60 + i * 140} cy={520 + (i % 3) * 8} r={52 + (i % 4) * 8} fill="#5E7A4C" stroke={INK} strokeWidth={4} opacity={0.9} />)}
    <rect x={0} y={170} width={1220} height={730} fill={`url(#${id}wall)`} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M 0 ${230 + i * 38} H 1220`} stroke="#8E7E62" strokeWidth={3} opacity={0.5} />)}
    <path d="M -20 170 L 610 40 L 1240 170 Z" fill="#6E4A3E" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={doorX - 30} y={410} width={300} height={500} rx={10} fill="#E8D9A8" stroke={INK} strokeWidth={8} />
    <rect x={doorX} y={440} width={240} height={470} fill="#2A2230" stroke={INK} strokeWidth={8} />
    {open > 0 ? <path d={`M ${doorX} 440 H ${doorX + 240} V 910 H ${doorX} Z`} fill="#4A3A34" opacity={0.9} /> : null}
    {open > 0 ? <rect x={doorX + 30} y={640} width={180} height={270} fill="#F2D9A0" opacity={0.18 * open} /> : null}
    <g transform={`translate(${doorX + 240} 0) scale(${Math.max(0.12, 1 - open * 0.88)} 1) translate(${-(doorX + 240)} 0)`}>
    <rect x={doorX} y={440} width={240} height={470} fill="#B5463C" stroke={INK} strokeWidth={8} />
    <rect x={doorX + 30} y={470} width={80} height={150} rx={8} fill="#9A362F" stroke={INK} strokeWidth={5} /><rect x={doorX + 130} y={470} width={80} height={150} rx={8} fill="#9A362F" stroke={INK} strokeWidth={5} />
    <rect x={doorX + 30} y={650} width={180} height={220} rx={8} fill="#9A362F" stroke={INK} strokeWidth={5} />
    <circle cx={doorX + 210} cy={690} r={14} fill={GOLD} stroke={INK} strokeWidth={4} />
    </g>
    <rect x={820} y={380} width={260} height={300} rx={8} fill="#2A3A4A" stroke={INK} strokeWidth={8} />
    <path d="M 950 380 V 680 M 820 530 H 1080" stroke={INK} strokeWidth={6} /><path d="M 830 390 L 940 390 L 830 500 Z" fill="#FFFFFF" opacity={0.14} />
    <rect x={doorX + 275} y={510} width={22} height={54} rx={6} fill={GOLD} stroke={INK} strokeWidth={4} /><circle cx={doorX + 286} cy={526} r={9} fill="#FFF4CC" opacity={0.8} />
    <rect x={-20} y={896} width={1260} height={34} fill="#8E8A80" stroke={INK} strokeWidth={6} />
    <rect x={doorX - 40} y={880} width={320} height={22} fill="#A6A298" stroke={INK} strokeWidth={5} />
    <rect x={doorX + 20} y={900} width={200} height={26} rx={8} fill="#6E4A3E" stroke={INK} strokeWidth={4} /><text x={doorX + 120} y={920} textAnchor="middle" fontFamily={FONT.ui} fontSize={20} fontWeight={800} fill={CREAM} letterSpacing={4}>NO</text>
    <rect x={0} y={930} width={1920} height={150} fill="#7A7468" /><rect x={0} y={930} width={1920} height={14} fill="#9A9488" />
    <path d="M 1100 930 Q 1500 960 1920 1010" fill="none" stroke="#8E8878" strokeWidth={60} opacity={0.35} />
    {[1300, 1620, 1800].map((x, i) => <g key={i}><rect x={x} y={560 + i * 10} width={14} height={380 - i * 10} fill="#5E5A52" stroke={INK} strokeWidth={4} /><circle cx={x + 7} cy={552 + i * 10} r={22} fill="#E9C46A" stroke={INK} strokeWidth={4} opacity={0.6} /></g>)}
    {dim ? <rect width={1920} height={1080} fill="#14101E" opacity={dim} /> : null}
    <Vignette id={id} o={0.4} />
  </g>
);

const PriceTag: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const prices = ['$1', '$10', '$99', '$999'];
  const idx = Math.min(3, Math.floor(t / 14));
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(t / 7) * 3}) scale(${s})`}>
      <path d="M 0 -380 L 0 -240" stroke={INK} strokeWidth={8} />
      <path d="M -200 -240 L 200 -240 L 240 -150 L 200 -40 L -200 -40 Z" fill="#F2E6C8" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={-170} cy={-140} r={16} fill="#8A8F98" stroke={INK} strokeWidth={5} />
      <path transform="translate(60 -150) scale(0.9)" d="M 0 40 C -90 -20 -50 -90 0 -44 C 50 -90 90 -20 0 40 Z" fill="#E8506A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <text x={-120} y={-100} fontFamily={FONT.ui} fontSize={92} fontWeight={800} fill={INK}>{prices[idx]}</text>
      {idx > 0 ? <path d="M -130 -118 H -10" stroke={RED} strokeWidth={9} opacity={0.0} /> : null}
      <text x={20} y={-262} fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={6} fill={INK} opacity={0.6}>LOVE</text>
    </g>
  );
};

const Guitar: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={200} ry={20} fill="#000" opacity={0.3} />
    <rect x={-26} y={-640} width={52} height={360} rx={12} fill="#6E4A3E" stroke={INK} strokeWidth={8} />
    <path d="M -34 -660 L 34 -660 L 40 -700 L -40 -700 Z" fill="#4A3228" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -150 -80 Q -170 -180 -90 -250 Q -40 -280 -40 -330 L 40 -330 Q 40 -280 90 -250 Q 170 -180 150 -80 Q 150 0 0 0 Q -150 0 -150 -80 Z" fill="#C98A3E" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <circle cx={0} cy={-130} r={46} fill="#2A1A14" stroke={INK} strokeWidth={7} />
    <rect x={-70} y={-48} width={140} height={20} rx={8} fill="#4A3228" stroke={INK} strokeWidth={5} />
    <path d="M -10 -640 V -60 M 0 -640 V -60 M 10 -640 V -60" stroke="#F6EFE3" strokeWidth={2.5} opacity={0.85} />
    <path d="M -120 -190 Q -130 -120 -110 -70" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.3} strokeLinecap="round" />
    <path d="M -90 -150 Q -60 -170 -40 -140 M 40 -90 Q 80 -110 100 -70" stroke="#B8B2A6" strokeWidth={12} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
);

const Basket: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={240} ry={22} fill="#000" opacity={0.3} />
    <path d="M -210 -240 Q 0 -520 210 -240" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M -210 -240 Q 0 -520 210 -240" fill="none" stroke="#C99A58" strokeWidth={18} strokeLinecap="round" />
    <circle cx={-80} cy={-290} r={46} fill="#C9473F" stroke={INK} strokeWidth={6} /><circle cx={30} cy={-310} r={50} fill="#E8A83A" stroke={INK} strokeWidth={6} /><circle cx={120} cy={-280} r={44} fill="#6BAA75" stroke={INK} strokeWidth={6} />
    <rect x={-40} y={-380} width={80} height={140} rx={12} fill="#F2C230" stroke={INK} strokeWidth={6} transform="rotate(8 0 -310)" />
    <path d="M -250 -250 L 250 -250 L 210 0 L -210 0 Z" fill="#D9A55F" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-150, -75, 0, 75, 150].map((xx) => <path key={xx} d={`M ${xx} -250 L ${xx * 0.86} 0`} stroke="#A8743A" strokeWidth={5} opacity={0.7} />)}
    {[-70, -140].map((yy) => <path key={yy} d={`M -240 ${yy} H 240`} stroke="#A8743A" strokeWidth={5} opacity={0.7} />)}
    <g transform={`translate(0 -250) rotate(${Math.sin(t / 9) * 2})`}>
      <path d="M 0 0 L -70 -50 L -70 40 Z M 0 0 L 70 -50 L 70 40 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><circle r={18} fill="#B03A36" stroke={INK} strokeWidth={5} />
    </g>
  </g>
);

const Wheelchair: React.FC<{ x: number; y: number; s?: number; roll?: number }> = ({ x, y, s = 1, roll = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={190} ry={16} fill="#000" opacity={0.3} />
    <path d="M -110 -250 L -110 -420 M -110 -420 L -170 -430" stroke={INK} strokeWidth={22} strokeLinecap="round" fill="none" />
    <path d="M -110 -250 L -110 -420 M -110 -420 L -170 -430" stroke="#6A727C" strokeWidth={11} strokeLinecap="round" fill="none" />
    <rect x={-120} y={-420} width={22} height={170} rx={8} fill="#3E7CB8" stroke={INK} strokeWidth={7} />
    <rect x={-120} y={-262} width={190} height={26} rx={10} fill="#3E7CB8" stroke={INK} strokeWidth={7} />
    <path d="M 70 -250 L 120 -110 L 150 -110" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
    <g transform="translate(-50 -110)"><circle r={110} fill="none" stroke={INK} strokeWidth={18} /><circle r={110} fill="none" stroke="#9AA3AD" strokeWidth={8} /><circle r={100} fill="none" stroke="#FFFFFF" strokeWidth={2} opacity={0.4} />
      {[0, 45, 90, 135].map((a) => <path key={a} d={`M -100 0 H 100`} transform={`rotate(${a + roll})`} stroke="#6A727C" strokeWidth={3} />)}<circle r={14} fill={INK} /></g>
    <g transform="translate(150 -40)"><circle r={36} fill="none" stroke={INK} strokeWidth={12} /><circle r={4} fill={INK} /></g>
  </g>
);

const PhoneFrame: React.FC<{ x: number; y: number; s?: number; rot?: number; screen?: string; children?: React.ReactNode }> = ({ x, y, s = 1, rot = 0, screen = '#1E2A40', children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={366} rx={200} ry={16} fill="#000" opacity={0.3} />
    <rect x={-190} y={-350} width={380} height={700} rx={52} fill="#22262E" stroke={INK} strokeWidth={9} />
    <rect x={-166} y={-322} width={332} height={644} rx={34} fill={screen} />
    <rect x={-40} y={-312} width={80} height={14} rx={7} fill="#0B0D12" />
    {children}
  </g>
);

const Heart: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#E8506A' }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 40 C -90 -20 -50 -90 0 -44 C 50 -90 90 -20 0 40 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);

const HeartCrack: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const k = easeOut(seg(t, 6, 24));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(t / 3) * 0.03 * (1 - k))})`}>
      <path d="M 0 92 C -118 8 -104 -78 -52 -92 C -24 -100 -6 -82 0 -58 C 6 -82 24 -100 52 -92 C 104 -78 118 8 0 92 Z" fill="#D9534F" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M -58 -70 C -78 -48 -76 -18 -58 4" fill="none" stroke={CREAM} strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      <path d="M 0 -56 L -10 -24 L 8 2 L -8 30 L 4 58 L 0 92" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeDasharray={200} strokeDashoffset={200 * (1 - k)} />
    </g>
  );
};

const Calendar: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const k = seg(t, 4, 26);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={4} rx={250} ry={18} fill="#000" opacity={0.3} />
      <rect x={-230} y={-440} width={460} height={430} rx={22} fill={CREAM} stroke={INK} strokeWidth={9} />
      <rect x={-230} y={-440} width={460} height={90} rx={22} fill={RED} stroke={INK} strokeWidth={9} />
      {Array.from({ length: 30 }).map((_, i) => {
        const cx = -190 + (i % 6) * 76, cy = -320 + Math.floor(i / 6) * 62;
        const done = k * 30 > i;
        return (
          <g key={i}>
            <rect x={cx - 28} y={cy - 24} width={56} height={46} rx={8} fill={done ? '#E7DCC4' : '#FFFFFF'} stroke={INK} strokeWidth={3} />
            {done ? <path d={`M ${cx - 20} ${cy - 16} L ${cx + 20} ${cy + 14} M ${cx + 20} ${cy - 16} L ${cx - 20} ${cy + 14}`} stroke={RED} strokeWidth={6} strokeLinecap="round" /> : null}
          </g>
        );
      })}
    </g>
  );
};

const Comment: React.FC<{ y: number; t: number; at: number; hue: string; w: number }> = ({ y, t, at, hue, w }) => {
  const k = pop(t, at, 8);
  if (t < at) return null;
  return (
    <g transform={`translate(0 ${y + (1 - k) * 30})`} opacity={k}>
      <circle cx={-120} cy={0} r={26} fill={hue} stroke={INK} strokeWidth={4} />
      <rect x={-84} y={-28} width={w} height={56} rx={20} fill="#FFFFFF" opacity={0.95} />
      <rect x={-68} y={-12} width={w - 70} height={10} rx={5} fill="#B4BAC4" /><rect x={-68} y={6} width={(w - 70) * 0.6} height={10} rx={5} fill="#D2D6DD" />
      <Heart x={-84 + w - 22} y={0} s={0.3} />
    </g>
  );
};

const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={190} ry={54} fill="#FFFFFF" /><ellipse cx={-80} cy={-34} rx={90} ry={52} fill="#FFFFFF" /><ellipse cx={70} cy={-50} rx={110} ry={62} fill="#FFFFFF" />
    <ellipse cx={20} cy={30} rx={170} ry={26} fill="#C8D6E4" opacity={0.7} />
  </g>
);

const Cursor: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 0 L 0 84 L 22 64 L 38 100 L 56 92 L 40 58 L 70 56 Z" fill="#FFFFFF" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);

const Bell: React.FC<{ x: number; y: number; s?: number; ring?: number }> = ({ x, y, s = 1, ring = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${Math.sin(ring) * 14 * Math.min(1, ring / 3)}) scale(${s})`}>
    <path d="M -60 40 Q -60 -60 0 -80 Q 60 -60 60 40 L 80 60 H -80 Z" fill={GOLD} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={80} r={14} fill={GOLD} stroke={INK} strokeWidth={6} /><circle cx={0} cy={-90} r={10} fill={GOLD} stroke={INK} strokeWidth={5} />
  </g>
);

const Warehouse: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <defs>
      <linearGradient id="p15whsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#1B2446" /><stop offset="1" stopColor="#6B6A86" /></linearGradient>
    </defs>
    <rect width={1920} height={1080} fill="url(#p15whsky)" />
    {Array.from({ length: 30 }).map((_, i) => <circle key={i} cx={rnd(71, i) * 1920} cy={rnd(72, i) * 380} r={1.5 + rnd(73, i) * 2} fill="#FFFFFF" opacity={0.4 + rnd(74, i) * 0.5} />)}
    <rect x={0} y={800} width={1920} height={280} fill="#3A3A44" /><rect x={0} y={800} width={1920} height={10} fill="#5A5A66" />
    <path d="M 160 800 V 400 L 960 300 L 1760 400 V 800 Z" fill="#8A8F98" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 160 400 L 960 300 L 1760 400" fill="none" stroke="#5A5F68" strokeWidth={14} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${200 + i * 130} 400 V 800`} stroke="#6F747D" strokeWidth={4} opacity={0.6} />)}
    {[0, 1, 2, 3].map((i) => (
      <g key={i}><rect x={300 + i * 330} y={540} width={220} height={260} fill="#2A2A32" stroke={INK} strokeWidth={8} />{Array.from({ length: 6 }).map((_, j) => <path key={j} d={`M ${300 + i * 330} ${560 + j * 40} H ${520 + i * 330}`} stroke="#4A4A56" strokeWidth={5} />)}</g>
    ))}
    <rect x={640} y={330} width={640} height={110} rx={12} fill={RED} stroke={INK} strokeWidth={8} />
    <text x={960} y={410} textAnchor="middle" fontFamily={FONT.ui} fontSize={78} fontWeight={800} letterSpacing={6} fill="#FFFFFF">BIG BITE FOODS</text>
    {[[300, 780], [1620, 790]].map(([x, y], i) => <g key={i}><rect x={(x as number) - 90} y={(y as number) - 120} width={180} height={120} fill="#C99A58" stroke={INK} strokeWidth={6} /><rect x={(x as number) - 90} y={(y as number) - 120} width={180} height={30} fill="#A8743A" stroke={INK} strokeWidth={5} /></g>)}
    <path d="M 700 250 L 560 800 L 1360 800 L 1220 250 Z" fill="#FFF4CC" opacity={0.05 + 0.02 * Math.sin(t / 6)} />
    <Vignette id="p15wh" o={0.5} />
  </g>
);

const NightStore: React.FC<{ t: number; id: string; z?: number; children?: React.ReactNode }> = ({ t, id, z = 1.0, children }) => (
  <StoreWide t={t + 60} id={id} z={z} y={580} night>{children}</StoreWide>
);

// ---------- shots ----------

// "A person who sets a price on loving you will always raise it." -- the porch, door shut, flowers drooping
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.05 * clamp(t / len)} x={960 - 30 * clamp(t / len)} y={560}>
    <Porch t={t} id="p15a" />
    <Pip pose={{ ...standing(940, 1.34, GRD, { yaw: -0.7, look: -0.9, armR: { a: 26, b: -6 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    <Flowers x={846} y={780} s={1.1} t={t} droop={0.9} />
    <rect x={0} y={0} width={1920} height={1080} fill="#14101E" opacity={0.12} />
  </Cam>
);

// "sets a price on loving you" -- a price tag with a heart, the number climbing
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p15s2" top="#8A7A66" edge="#4E4236">
    <PriceTag x={960} y={820} s={1.2} t={t} />
  </Item>
);

// "Thirty days."
const S3: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p15s3" word="" n="30" size={520} sub="DAYS" />;

// "Thirty thousand items."
const S4: React.FC<ShotProps> = ({ t }) => <DayCard t={t} id="p15s4" word="" n="30,000" size={300} sub="ITEMS" />;

// "And the price still wasn't enough."
const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p15b" dim={0.16} />
    <Cam z={1.0} x={960} y={540}>
      <Pip pose={{ ...close(960, 520, 3.0, { yaw: 0.1, look: 0 }), ...faceAt(t, [[0, 'tired'], [34, 'worried']]) } as any} k={K * 0.4} />
    </Cam>
    <Flowers x={1480} y={1000} s={1.8} t={t} droop={1} />
    <Vignette id="p15s5" o={0.5} />
  </g>
);

// "You didn't lose a bet."
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p15c" dim={0.12} />
    <Pip pose={{ ...standing(700, 1.5, GRD, { yaw: 0.3, look: 0.4, armR: { a: 40, b: 8 } }), ...faceAt(t, [[0, 'worried'], [18, 'neutral']]) } as any} k={K} />
    <g transform={`translate(1240 470) rotate(-5)`}>
      <Chip x={0} y={0} t={t - 2} text="THE BET" size={96} bg={CREAM} />
      <path d={`M -260 0 H ${-260 + 520 * easeOut(seg(t, 10, 20))}`} stroke={RED} strokeWidth={18} strokeLinecap="round" />
    </g>
    <Vignette id="p15s6" o={0.4} />
  </g>
);

// "You lost thirty days"
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p15s7" top="#8A7A66" edge="#4E4236">
    <Calendar x={960} y={890} s={1.4} t={t} />
  </Item>
);

// "your health"
const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p15s8" />
    <HeartCrack x={960} y={520} s={3.2} t={t} />
    <path d={`M 160 900 H 560 L 620 800 L 700 980 L 780 760 L 860 900 H ${860 + 900 * easeOut(seg(t, 6, 26))}`} fill="none" stroke={SCH.line} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={0.7} />
  </g>
);

// "and your guitar."
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p15s9" top="#7A6A5A" edge="#4A3E34">
    <Guitar x={960} y={900} s={1.0} rot={-8} />
    <Puff x={1120} y={780} t={t} at={4} />
  </Item>
);

// "You found out something important though."
const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p15d" dim={0.18} />
    <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={540}>
      <Pip pose={{ ...close(920, 540, 3.0, { yaw: -0.2, look: -0.4 }), ...faceAt(t, [[0, 'neutral'], [26, 'suspicious']]) } as any} k={K * 0.4} />
    </Cam>
    <Vignette id="p15s10" o={0.5} />
  </g>
);

// "You found out who your friends are."
const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p15e" dim={0.06} />
    <Pip pose={{ ...standing(860, 1.5, GRD, { yaw: 0.4, look: 0.6, armR: { a: 70, b: 10 } }), ...faceAt(t, [[0, 'neutral'], [30, 'happy']]) } as any} k={K} />
    <Chip x={1440} y={400} t={t - 3} text="FRIENDS" size={110} bg={GOLD} rot={-4} />
    <Vignette id="p15s11" o={0.35} />
  </g>
);

// "Dylan is already walking up the street with a wheelchair."
const S12: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 1900], [len, 1180]]);
  const ph = t / 3.4;
  return (
    <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
      <Porch t={t} id="p15f" />
      <Pip pose={{ ...standing(640, 1.2, GRD, { yaw: 0.4, look: 0.7 }), ...faceAt(t, [[0, 'neutral'], [40, 'happy']]) } as any} k={K} />
      <Hero look={DYLAN} pose={{ ...walkPose(x, ph, 1010, 1.15, { look: -0.6 }, -1), ...faceAt(t, [[0, 'happy']]) } as any} rimId="rimSoft" shadow={0.7} />
      <Wheelchair x={x - 220} y={1010} s={0.5} roll={t * 8} />
    </Cam>
  );
};

// "...with a wheelchair."
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p15g" dim={0.3} />
    <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={620}>
      <Wheelchair x={kf(t, [[0, 600], [len, 1100]])} y={960} s={1.6} roll={t * 10} />
    </Cam>
    <Vignette id="p15s13" o={0.5} />
  </g>
);

// "Mr. Dunkley is sending a gift basket."
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreWide t={t + 20} id="p15s14" z={1.1} y={580}>
      <Basket x={1230} y={1010} s={0.95} t={t} />
      <Dunkley pose={{ ...standing(760, 1.5, 1010, { yaw: 0.5, look: 0.5, armR: { a: 70, b: 20 }, armL: { a: 40, b: 10 } }), ...faceAt(t, [[0, 'neutral'], [30, 'happy']]) } as any} />
    </StoreWide>
  </g>
);

// "Strangers are leaving kind comments online."
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p15s15" />
    <PhoneFrame x={960} y={560} s={1.45} rot={Math.sin(t / 22) * 1.5}>
      <rect x={-166} y={-322} width={332} height={60} fill="#2B3A58" />
      <text x={-146} y={-282} fontFamily={FONT.ui} fontSize={26} fontWeight={800} fill="#FFFFFF">Comments</text>
      <g transform="translate(40 0)">
        <Comment y={-190} t={t} at={4} hue="#E9C46A" w={250} />
        <Comment y={-100} t={t} at={22} hue="#6BAA75" w={240} />
        <Comment y={-10} t={t} at={40} hue="#8E7AB5" w={250} />
        <Comment y={80} t={t} at={58} hue="#C4542E" w={235} />
        <Comment y={170} t={t} at={76} hue="#3E7CB8" w={250} />
      </g>
    </PhoneFrame>
    {[[500, 380, 0.9], [1400, 300, 0.7], [1500, 760, 1.0], [420, 800, 0.8]].map(([x, y, s], i) => {
      const u = (t * 0.9 + i * 22) % 90;
      return <Heart key={i} x={x as number} y={(y as number) - u * 2.2} s={s as number} c="#E8506A" />;
    })}
  </g>
);

// "You stare at the sky."
const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <defs><linearGradient id="p15sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E9CCB" /><stop offset="1" stopColor="#CFE0EE" /></linearGradient></defs>
    <rect width={1920} height={1080} fill="url(#p15sky)" />
    <Cloud x={((t * 0.7) % 2400) - 300} y={300} s={1.4} /><Cloud x={((t * 0.4 + 900) % 2400) - 300} y={160} s={1.0} o={0.9} /><Cloud x={((t * 0.5 + 400) % 2400) - 300} y={470} s={1.8} o={0.85} />
    <Pip pose={{ ...close(960, 700, 3.4, { yaw: 0.0, look: 0, headTilt: -6 }), ...faceAt(t, [[0, 'tired'], [30, 'neutral']]) } as any} k={K * 0.3} />
    <Vignette id="p15s16" o={0.4} />
  </g>
);

// "And you start to laugh."
const S17: React.FC<ShotProps> = ({ t, len }) => {
  const sh = Math.sin(t * 1.3) * 6 * easeOut(seg(t, 4, 16));
  return (
    <g>
      <Porch t={t} id="p15h" dim={0.04} />
      <Cam z={1.0 + 0.06 * clamp(t / len)} x={960} y={540}>
        <g transform={`translate(0 ${sh})`}>
          <Pip pose={{ ...close(960, 540, 3.2, { yaw: 0.05, look: 0, headTilt: Math.sin(t * 0.9) * 3 }), ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) } as any} k={K * 0.4} />
        </g>
      </Cam>
      <Vignette id="p15s17" o={0.4} />
    </g>
  );
};

// "Because it's finally over."
const S18: React.FC<ShotProps> = ({ t, len }) => {
  const sh = Math.sin(t * 1.2) * 5;
  return (
    <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
      <Porch t={t} id="p15i" />
      <g transform={`translate(0 ${sh})`}>
        <Pip pose={{ ...standing(960, 1.45, GRD, { yaw: 0.0, look: 0, armL: { a: -70, b: -20 }, armR: { a: 70, b: 20 } }), ...faceAt(t, [[0, 'happy']]) } as any} k={K} wob={Math.sin(t * 0.5) * 0.03} />
      </g>
      <Flowers x={1380 + t * 0.8} y={920 - Math.max(0, 40 - t) * 3} s={0.9} t={t} droop={1} />
    </Cam>
  );
};

// "So tell me in the comments."
const S19: React.FC<ShotProps> = ({ t, len }) => {
  const dots = Math.floor(t / 6) % 4;
  return (
    <g>
      <Schematic t={t} id="p15s19" />
      <g transform={`translate(960 540) scale(${0.92 + 0.08 * pop(t, 0, 10)})`}>
        <rect x={-640} y={-210} width={1280} height={420} rx={32} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <text x={-590} y={-130} fontFamily={FONT.ui} fontSize={64} fontWeight={800} fill={INK}>COMMENTS</text>
        <circle cx={-570} cy={0} r={46} fill={GOLD} stroke={INK} strokeWidth={6} />
        <rect x={-500} y={-48} width={1080} height={96} rx={24} fill="#EEF0F4" stroke="#B4BAC4" strokeWidth={4} />
        <text x={-470} y={22} fontFamily={FONT.ui} fontSize={52} fill="#2A2F3A">{'Would I? '}{'.'.repeat(dots)}{Math.floor(t / 7) % 2 ? '|' : ''}</text>
      </g>
    </g>
  );
};

// "Would you have taken Emma's challenge?"
const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p15s20" />
    <g transform={`translate(1650 760) scale(${0.95 + 0.05 * pop(t, 0, 12)})`}>
      <Hero look={EMMA} pose={{ ...close(0, 0, 2.3, { yaw: -0.2, look: -0.4 }), ...faceAt(t, [[0, 'neutral'], [40, 'smug']]) } as any} rimId="rimSoft" shadow={0} />
    </g>
    <BigWord x={760} y={330} t={t - 2} text="WOULD YOU" size={170} color={CREAM} rot={-3} />
    <BigWord x={820} y={540} t={t - 10} text="HAVE TAKEN" size={170} color={CREAM} rot={-3} />
    <BigWord x={760} y={760} t={t - 18} text="EMMA'S" size={200} color={GOLD} rot={-3} />
    <BigWord x={900} y={960} t={t - 26} text="CHALLENGE?" size={170} color={GOLD} rot={-3} />
  </g>
);

// "Or would you have walked away on day one?"
const S21: React.FC<ShotProps> = ({ t, len }) => {
  const a = Math.floor(t / 22) % 2;
  return (
    <g>
      <Schematic t={t} id="p15s21" />
      {[[500, 'TAKE IT', '#6BAA75'], [1420, 'WALK AWAY', '#C4542E']].map(([x, label, c], i) => (
        <g key={i} transform={`translate(${x} 540) scale(${(0.9 + 0.1 * pop(t, i * 12, 10)) * (a === i ? 1.05 : 1)})`} opacity={pop(t, i * 12, 10)}>
          <rect x={-320} y={-190} width={640} height={380} rx={40} fill={c as string} stroke={INK} strokeWidth={10} />
          <text y={30} textAnchor="middle" fontFamily={FONT.ui} fontSize={label === 'WALK AWAY' ? 108 : 130} fontWeight={800} fill="#FFFFFF" stroke={INK} strokeWidth={6} paintOrder="stroke">{label as string}</text>
        </g>
      ))}
      <Chip x={1420} y={800} t={t - 40} text="DAY ONE" size={64} bg={GOLD} rot={3} />
      <text x={960} y={560} textAnchor="middle" fontFamily={FONT.ui} fontSize={96} fontWeight={800} fill={SCH.line}>OR</text>
      <Cursor x={a ? 1420 : 500} y={640} s={1.6} />
    </g>
  );
};

// "Tell me why."
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p15s22" />
    <g transform={`translate(960 540) scale(${0.92 + 0.08 * pop(t, 0, 8)})`}>
      <rect x={-640} y={-180} width={1280} height={360} rx={32} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <rect x={-580} y={-60} width={1160} height={120} rx={28} fill="#EEF0F4" stroke="#B4BAC4" strokeWidth={4} />
      <text x={-540} y={26} fontFamily={FONT.ui} fontSize={66} fontWeight={800} fill="#2A2F3A">WHY?</text>
      <text x={-540} y={-100} fontFamily={FONT.ui} fontSize={44} fontWeight={800} fill="#6A727C">Reply</text>
    </g>
  </g>
);

// "And subscribe, so you find out what happens next."
const S23: React.FC<ShotProps> = ({ t, len }) => {
  const press = pop(t, 28, 6);
  return (
    <g>
      <Schematic t={t} id="p15s23" />
      <g transform={`translate(860 540) scale(${1 + 0.06 * Math.sin(t / 7)})`}>
        <rect x={-380} y={-110} width={760} height={220} rx={110} fill={press > 0.5 ? '#7A7F88' : '#E23B3B'} stroke={INK} strokeWidth={10} />
        <text y={36} textAnchor="middle" fontFamily={FONT.ui} fontSize={100} fontWeight={800} letterSpacing={8} fill="#FFFFFF">{press > 0.5 ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
      </g>
      <Bell x={1500} y={520} s={2.0} ring={Math.max(0, t - 34) * 0.8} />
      <Cursor x={kf(t, [[0, 1500], [26, 900]])} y={kf(t, [[0, 760], [26, 600]])} s={1.8} />
    </g>
  );
};

// "Because the store is empty."
const S24: React.FC<ShotProps> = ({ t, len }) => (
  <NightStore t={t} id="p15s24" z={1.0 + 0.04 * clamp(t / len)}>
    <Pip pose={{ ...standing(960, 1.5, 1010, { yaw: 0.1, look: 0 }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={200 + rnd(61, i) * 1500} cy={300 + rnd(62, i) * 500 + ((t * 0.6 + i * 40) % 60)} r={3} fill="#FFFFFF" opacity={0.12} />)}
  </NightStore>
);

// "The internet knows your face."
const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <rect width={1920} height={1080} fill="#14182A" />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const cx = 380 + (i % 3) * 580, cy = 330 + Math.floor(i / 3) * 440;
      const k = pop(t, i * 3, 8);
      return (
        <g key={i} opacity={k} transform={`translate(${cx} ${cy}) scale(${0.85 + 0.15 * k})`}>
          <clipPath id={`p15vt${i}`}><rect x={-260} y={-190} width={520} height={380} rx={22} /></clipPath>
          <rect x={-260} y={-190} width={520} height={380} rx={22} fill={['#3E6FA3', '#8E7AB5', '#2F8E86', '#C4542E', '#6BAA75', '#B8403C'][i]} stroke={INK} strokeWidth={8} />
          <g clipPath={`url(#p15vt${i})`}>
            <Hero look={HERO} pose={{ ...close(0, 40, 1.7, { yaw: (i - 2.5) * 0.12, look: 0 }), ...faceAt(t, [[0, i % 2 ? 'shocked' : 'happy']]) } as any} rimId="rimSoft" shadow={0} />
          </g>
          <path d="M 190 150 L 240 170 L 190 190 Z" fill="#FFFFFF" opacity={0.9} />
        </g>
      );
    })}
    <Chip x={960} y={120} t={t - 14} text="VIRAL" size={110} bg={RED} fg="#FFFFFF" rot={-3} />
    <Vignette id="p15s25" o={0.5} />
  </g>
);

// "And now there's a new message on your phone."
const S26: React.FC<ShotProps> = ({ t, len }) => {
  const buzz = Math.sin(t * 2.4) * 4 * (Math.floor(t / 14) % 2 ? 0.2 : 1);
  return (
    <g>
      <Porch t={t} id="p15j" dim={0.3} />
      <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={540}>
        <Pip pose={{ ...standing(820, 1.6, GRD, { yaw: 0.3, look: 0.6, armR: { a: 60, b: 50 } }), ...faceAt(t, [[0, 'neutral'], [26, 'suspicious']]) } as any} k={K} />
        <PhoneFrame x={1090 + buzz} y={640} s={0.55} rot={Math.sin(t * 2.4) * 2}>
          <rect x={-150} y={-120} width={300} height={110} rx={22} fill="#FFFFFF" /><circle cx={-110} cy={-65} r={26} fill={RED} /><rect x={-70} y={-90} width={180} height={16} rx={8} fill="#B4BAC4" /><rect x={-70} y={-60} width={130} height={14} rx={7} fill="#D2D6DD" />
        </PhoneFrame>
      </Cam>
      <Vignette id="p15s26" o={0.5} />
    </g>
  );
};

// "It's from a company called Big Bite Foods."
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p15s27" />
    <PhoneFrame x={960} y={540} s={1.45} screen="#F2F4F8">
      <rect x={-150} y={-280} width={300} height={90} rx={18} fill="#FFFFFF" stroke="#D2D6DD" strokeWidth={3} />
      <g transform="translate(0 40)">
        <g transform={`scale(${0.7 + 0.3 * pop(t, 4, 10)})`} opacity={pop(t, 4, 10)}>
          <circle cx={0} cy={-40} r={110} fill={RED} stroke={INK} strokeWidth={8} />
          <path d="M -70 -50 Q -70 -110 0 -110 Q 70 -110 70 -50 L 70 -30 H -70 Z" fill="#D9A55F" stroke={INK} strokeWidth={6} />
          <path d="M -80 -20 H 80 Q 78 30 0 30 Q -78 30 -80 -20 Z" fill="#D9A55F" stroke={INK} strokeWidth={6} />
          <path d="M 74 -110 Q 110 -80 80 -50 Q 60 -80 74 -110 Z" fill="#F2F4F8" />
        </g>
        <text y={170} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} fill={INK} opacity={pop(t, 14, 8)}>Big Bite Foods</text>
      </g>
    </PhoneFrame>
  </g>
);

// "Their subject line says"
const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Schematic t={t} id="p15s28" />
    <g transform={`translate(960 540) scale(${0.94 + 0.06 * pop(t, 0, 8)})`}>
      <rect x={-760} y={-230} width={1520} height={460} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
      <rect x={-760} y={-230} width={1520} height={96} rx={26} fill="#E9ECF2" stroke={INK} strokeWidth={8} />
      <circle cx={-690} cy={-182} r={30} fill={RED} stroke={INK} strokeWidth={4} />
      <text x={-640} y={-168} fontFamily={FONT.ui} fontSize={44} fontWeight={800} fill={INK}>Big Bite Foods</text>
      <text x={-710} y={-50} fontFamily={FONT.ui} fontSize={52} fontWeight={800} fill="#6A727C">Subject:</text>
      <rect x={-710} y={0} width={1420} height={14} rx={7} fill="#D2D6DD" /><rect x={-710} y={50} width={1000} height={14} rx={7} fill="#E1E4EA" />
    </g>
  </g>
);

// "We saw the video. How would you like to eat our entire warehouse?"
const S29: React.FC<ShotProps> = ({ t, len }) => {
  const L1 = 'We saw the video.';
  const L2 = 'How would you like to eat our entire warehouse?';
  const n1 = Math.min(L1.length, Math.floor(t * 0.7));
  const n2 = Math.max(0, Math.min(L2.length, Math.floor((t - 22) * 1.1)));
  return (
    <g>
      <Schematic t={t} id="p15s29" />
      <g transform="translate(960 540)">
        <rect x={-760} y={-230} width={1520} height={460} rx={26} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <rect x={-760} y={-230} width={1520} height={96} rx={26} fill="#E9ECF2" stroke={INK} strokeWidth={8} />
        <circle cx={-690} cy={-182} r={30} fill={RED} stroke={INK} strokeWidth={4} />
        <text x={-640} y={-168} fontFamily={FONT.ui} fontSize={44} fontWeight={800} fill={INK}>Big Bite Foods</text>
        <text x={-710} y={-40} fontFamily={FONT.ui} fontSize={66} fontWeight={800} fill={INK}>{L1.slice(0, n1)}</text>
        <text x={-710} y={70} fontFamily={FONT.ui} fontSize={58} fontWeight={800} fill={RED}>{L2.slice(0, Math.min(n2, 30))}</text>
        <text x={-710} y={160} fontFamily={FONT.ui} fontSize={58} fontWeight={800} fill={RED}>{L2.slice(30, n2)}</text>
      </g>
    </g>
  );
};

// "...our entire warehouse?"
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.1 * clamp(t / len)} x={960} y={620}>
    <Warehouse t={t} />
  </Cam>
);

// "So what would you say?"
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p15k" dim={0.34} />
    <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={540}>
      <Pip pose={{ ...close(960, 540, 3.2, { yaw: 0.0, look: 0 }), ...faceAt(t, [[0, 'shocked'], [34, 'suspicious']]) } as any} k={K * 0.4} />
    </Cam>
    <Vignette id="p15s31" o={0.55} />
    <rect width={1920} height={1080} fill="#000" opacity={0.5 * seg(t, len - 16, len)} />
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25,
  S26, S27, S28, S29, S30, S31,
};
