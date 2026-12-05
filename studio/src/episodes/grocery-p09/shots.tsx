import React from 'react';
import {
  Hero, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, StoreSoft, StoreWide, Shadow, Chip,
  ChapterCard, Dunkley, DOCTOR, KID, DUNKLEY, INK, GOLD, RED, CREAM, headOf,
} from '../grocery-common';
import { DayCard, Can, Item, Puff, Sign, Arrow } from '../grocery-common/extra';
import { Heart, STOCK } from '../grocery-p05/shots';
import { Courtyard } from '../grocery-p01/shots';

// Grocery full video, part 9: life changes (the chair breaks at school, the bus driver, stuck in the Fairmart door,
// the cork, Mr. Dunkley's sign), the doctor's checkup (blood pressure, salt, 2,300 mg sodium, forty cans), "I'm in love",
// the pamphlet napkin, chapter Eight (the viral store guy). Belly k 0.92 -> 0.97.

const K = 0.96;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const DOC = { ...DOCTOR, jacket: '#F4F7F9', jacketShade: '#CBD5DC', accent: '#6FB6C8', hair: '#4A3426' };
const DRIVER = { ...DUNKLEY, jacket: '#3E6FA3', jacketShade: '#2F5580', accent: GOLD, hair: '#3A3A44' };
const SHOPPER = { ...DOCTOR, jacket: '#C4542E', jacketShade: '#9A3E20', accent: CREAM, hair: '#2E2E36' };
const WOOD = '#B08556';
const sat = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };

// ---------- backdrops ----------

const Classroom: React.FC<{ id: string; blur?: number }> = ({ id, blur = 0 }) => (
  <g style={blur ? { filter: `blur(${blur}px)` } : undefined}>
    <defs>
      <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D9D6B4" /><stop offset="1" stopColor="#B7BC96" /></linearGradient>
      <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9A7648" /><stop offset="1" stopColor="#6E4F2E" /></linearGradient>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9FC8E0" /><stop offset="1" stopColor="#D8EAF0" /></linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={860} fill={`url(#${id}w)`} />
    <rect x={-100} y={520} width={2120} height={240} fill="#8FA07A" />
    <rect x={-100} y={516} width={2120} height={12} fill="#6E7E5C" />
    <rect x={-100} y={740} width={2120} height={400} fill={`url(#${id}f)`} />
    {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M -100 ${770 + i * 56} H 2020`} stroke="#000" strokeWidth={3} opacity={0.18} />)}
    <rect x={380} y={120} width={820} height={380} rx={10} fill="#8A6040" stroke={INK} strokeWidth={8} />
    <rect x={404} y={144} width={772} height={332} rx={6} fill="#2F4A44" />
    <path d="M 470 230 q 60 -30 120 0 t 120 0 M 470 300 h 360 M 470 360 h 250 M 880 250 l 60 60 M 940 250 l -60 60" stroke="#E6EEE8" strokeWidth={6} fill="none" opacity={0.6} strokeLinecap="round" />
    <rect x={390} y={494} width={800} height={18} fill="#6E4A30" stroke={INK} strokeWidth={5} />
    <rect x={1320} y={130} width={440} height={360} rx={10} fill="#6E5A44" stroke={INK} strokeWidth={8} />
    <rect x={1342} y={152} width={396} height={316} fill={`url(#${id}s)`} />
    <path d="M 1540 152 V 468 M 1342 310 H 1738" stroke="#6E5A44" strokeWidth={10} />
    <path d="M 1400 470 L 1180 760 L 1520 760 L 1700 470 Z" fill="#FFF4CC" opacity={0.1} />
    <circle cx={1010} cy={76} r={42} fill={CREAM} stroke={INK} strokeWidth={6} /><path d="M 1010 76 V 48 M 1010 76 l 20 12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <rect x={150} y={170} width={150} height={190} fill="#E9C46A" stroke={INK} strokeWidth={5} /><rect x={1830} y={200} width={120} height={160} fill="#9AC0E0" stroke={INK} strokeWidth={5} />
    {[0, 1, 2].map((r) => [0, 1, 2, 3, 4].map((c) => (
      <g key={`${r}${c}`} transform={`translate(${220 + c * 330 + r * 60} ${690 + r * 28})`}>
        <rect x={0} y={0} width={150} height={12} fill="#9A7A52" stroke={INK} strokeWidth={4} /><rect x={12} y={12} width={8} height={42} fill="#5A4636" /><rect x={130} y={12} width={8} height={42} fill="#5A4636" />
        <Shadow x={75} y={58} rx={90} o={0.25} />
      </g>
    )))}
  </g>
);

const Desk: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={190} ry={18} o={0.34} />
    {[-150, 150].map((d) => <rect key={d} x={d - 9} y={-130} width={18} height={130} fill="#6A5A4A" stroke={INK} strokeWidth={5} />)}
    <rect x={-210} y={-160} width={420} height={36} rx={8} fill="#C9A06A" stroke={INK} strokeWidth={6} />
    <rect x={-190} y={-154} width={380} height={8} fill="#FFFFFF" opacity={0.22} />
  </g>
);

const SchoolChair: React.FC<{ x: number; y: number; s?: number; broke?: number }> = ({ x, y, s = 1, broke = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Shadow x={0} y={4} rx={110 + 70 * broke} ry={14} o={0.34} />
    <g transform={`rotate(${-14 * broke} 70 -86)`}>
      <rect x={-90} y={-96} width={190} height={26} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
      <rect x={-96} y={-230} width={26} height={140} rx={8} fill={WOOD} stroke={INK} strokeWidth={6} />
      <rect x={-84} y={-100} width={170} height={8} fill="#FFFFFF" opacity={0.22} />
    </g>
    <rect x={-74} y={-70} width={16} height={70} fill="#6A5A4A" stroke={INK} strokeWidth={5} />
    <rect x={64} y={-70} width={16} height={70} fill="#6A5A4A" stroke={INK} strokeWidth={5} transform={`rotate(${broke * 70} 72 -70)`} />
  </g>
);

const BusInside: React.FC<{ id: string; t: number; blur?: number }> = ({ id, t, blur = 0 }) => (
  <g style={blur ? { filter: `blur(${blur}px)` } : undefined}>
    <defs>
      <linearGradient id={`${id}c`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8A929C" /><stop offset="1" stopColor="#B7BEC6" /></linearGradient>
      <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4E4E58" /><stop offset="1" stopColor="#2C2C36" /></linearGradient>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8EC3E0" /><stop offset="1" stopColor="#D8E6D0" /></linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={420} fill={`url(#${id}c)`} />
    <rect x={-100} y={300} width={2120} height={470} fill="#CFD6DC" />
    <rect x={-100} y={760} width={2120} height={400} fill={`url(#${id}f)`} />
    <rect x={-100} y={330} width={2120} height={280} fill={`url(#${id}s)`} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 9 }).map((_, i) => {
      const bx = mod(i * 280 - t * 9, 2520) - 300;
      const h = 80 + rnd(31, i) * 130;
      return <g key={i}><rect x={bx} y={610 - h} width={150 + rnd(32, i) * 60} height={h} fill={['#8E9AA8', '#A89888', '#7E8E7A'][i % 3]} opacity={0.8} /><circle cx={bx + 220} cy={540} r={60} fill="#4E7A52" opacity={0.7} /></g>;
    })}
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={i * 380 - 40} y={330} width={16} height={280} fill="#9AA2AC" stroke={INK} strokeWidth={4} />)}
    <rect x={-100} y={600} width={2120} height={30} fill="#6A727C" stroke={INK} strokeWidth={5} />
    {[120, 560].map((a) => (
      <g key={a}>
        <rect x={a} y={470} width={300} height={290} rx={26} fill="#2F7E86" stroke={INK} strokeWidth={7} />
        <rect x={a + 30} y={440} width={240} height={52} rx={16} fill="#38919A" stroke={INK} strokeWidth={6} />
        <rect x={a + 214} y={470} width={70} height={290} rx={20} fill="#000" opacity={0.14} />
        <Shadow x={a + 150} y={766} rx={170} o={0.3} />
      </g>
    ))}
    <path d="M 480 160 V 780 M 1060 160 V 780" stroke="#C9D0D6" strokeWidth={14} /><path d="M 480 160 V 780 M 1060 160 V 780" stroke={INK} strokeWidth={4} opacity={0.5} />
  </g>
);

const Steering: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 0 L 90 150" stroke="#3A3A44" strokeWidth={26} strokeLinecap="round" />
    <ellipse cx={0} cy={0} rx={120} ry={46} fill="none" stroke="#2A2A32" strokeWidth={22} transform="rotate(-24)" />
    <ellipse cx={0} cy={0} rx={120} ry={46} fill="none" stroke={INK} strokeWidth={4} transform="rotate(-24)" />
    <circle r={20} fill="#C9D0D6" stroke={INK} strokeWidth={5} />
  </g>
);

const BusSide: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <defs>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#9DC3D8" /><stop offset="1" stopColor="#DCE8E2" /></linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={760} fill={`url(#${id}s)`} />
    {Array.from({ length: 6 }).map((_, i) => <g key={i}><rect x={i * 340 - 60} y={140 + rnd(41, i) * 120} width={260} height={460} fill={['#9AA6B2', '#B0A39A', '#8E9C92'][i % 3]} stroke={INK} strokeWidth={5} opacity={0.75} />{[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={i * 340 - 20 + c * 110} y={190 + rnd(41, i) * 120 + r * 110} width={70} height={64} fill="#F2D27A" opacity={0.55} stroke={INK} strokeWidth={3} />))}</g>)}
    <rect x={-100} y={620} width={2120} height={80} fill="#B9B2A6" stroke={INK} strokeWidth={5} />
    <rect x={-100} y={700} width={2120} height={400} fill="#4E4E58" />
    <path d="M -100 880 H 2020" stroke="#E8E2D0" strokeWidth={10} strokeDasharray="80 70" opacity={0.6} />
    <g transform="translate(360 0)">
      <rect x={0} y={260} width={14} height={370} fill="#7A828C" stroke={INK} strokeWidth={4} /><rect x={-60} y={200} width={134} height={84} rx={10} fill="#3E6FA3" stroke={INK} strokeWidth={5} />
      <text x={7} y={258} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} fill={CREAM}>BUS</text>
    </g>
    <g transform={`translate(${1160} 0)`}>
      <Shadow x={0} y={880} rx={560} ry={34} o={0.4} />
      <rect x={-520} y={310} width={1040} height={510} rx={44} fill="#D2603A" stroke={INK} strokeWidth={9} />
      <rect x={-520} y={620} width={1040} height={70} fill="#F2E8D2" stroke={INK} strokeWidth={6} />
      <rect x={-520} y={740} width={1040} height={60} fill="#000" opacity={0.18} />
      {[-380, -240, -100, 280, 400].map((a) => <rect key={a} x={a} y={360} width={110} height={170} rx={12} fill="#BFE0F0" stroke={INK} strokeWidth={6} />)}
      <rect x={-20} y={360} width={250} height={440} rx={10} fill="#2E3A44" stroke={INK} strokeWidth={7} />
      <rect x={-6} y={376} width={106} height={410} fill="#BFE0F0" fillOpacity={0.4} stroke={INK} strokeWidth={4} /><rect x={110} y={376} width={106} height={410} fill="#BFE0F0" fillOpacity={0.4} stroke={INK} strokeWidth={4} />
      <rect x={-20} y={800} width={250} height={14} fill="#8A8F98" stroke={INK} strokeWidth={4} />
      {[-360, 330].map((a) => <g key={a}><circle cx={a} cy={820} r={78} fill="#22222A" stroke={INK} strokeWidth={8} /><circle cx={a} cy={820} r={34} fill="#9AA2AC" stroke={INK} strokeWidth={5} /></g>)}
      <rect x={-300} y={246} width={420} height={52} rx={10} fill="#22222A" stroke={INK} strokeWidth={5} /><text x={-90} y={284} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={6} fill={GOLD}>SCHOOL LINE 9</text>
    </g>
    <Vignette id={`${id}v`} o={0.32} />
  </g>
);

const Entrance: React.FC<{ id: string; gap?: number; blur?: number }> = ({ id, gap = 300, blur = 0 }) => (
  <g style={blur ? { filter: `blur(${blur}px)` } : undefined}>
    <defs>
      <linearGradient id={`${id}s`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8AA8C4" /><stop offset="1" stopColor="#D9DCD0" /></linearGradient>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#6E4A3C" /><stop offset="1" stopColor="#8A5E4A" /></linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={700} fill={`url(#${id}s)`} />
    <rect x={-100} y={640} width={2120} height={500} fill="#8E8A82" />
    <path d="M -100 800 H 2020 M -100 920 H 2020" stroke="#000" strokeWidth={3} opacity={0.16} />
    <rect x={160} y={150} width={1600} height={700} fill={`url(#${id}g)`} stroke={INK} strokeWidth={8} />
    {Array.from({ length: 12 }).map((_, r) => <path key={r} d={`M 160 ${190 + r * 54} H 1760`} stroke="#000" strokeWidth={3} opacity={0.18} />)}
    <rect x={560} y={168} width={800} height={96} rx={14} fill={GOLD} stroke={INK} strokeWidth={7} />
    <text x={960} y={238} textAnchor="middle" fontFamily={FONT.ui} fontSize={74} fontWeight={800} letterSpacing={10} fill={INK}>FAIRMART</text>
    <rect x={960 - gap / 2 - 30} y={300} width={gap + 60} height={560} fill="#3A404C" stroke={INK} strokeWidth={8} />
    <rect x={960 - gap / 2} y={316} width={gap} height={544} fill="#FFE9B8" />
    <rect x={960 - gap / 2} y={316} width={gap} height={544} fill="#FFF4CC" opacity={0.4} />
    {[0, 1, 2].map((i) => <rect key={i} x={960 - gap / 2 + 20} y={560 + i * 90} width={gap - 40} height={70} fill="#D9534F" opacity={0.5} />)}
    <rect x={160} y={846} width={1600} height={14} fill="#000" opacity={0.3} />
    <rect x={-100} y={856} width={2120} height={30} fill="#B9B2A6" stroke={INK} strokeWidth={5} />
    {[260, 1560].map((a) => <g key={a}><rect x={a} y={700} width={110} height={156} rx={10} fill="#4E7A52" stroke={INK} strokeWidth={6} /><circle cx={a + 55} cy={680} r={76} fill="#5E9A5E" stroke={INK} strokeWidth={6} /></g>)}
  </g>
);

const Clinic: React.FC<{ id: string; blur?: number }> = ({ id, blur = 0 }) => (
  <g style={blur ? { filter: `blur(${blur}px)` } : undefined}>
    <defs>
      <linearGradient id={`${id}w`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#B4D6D2" /><stop offset="1" stopColor="#8FBAB8" /></linearGradient>
      <linearGradient id={`${id}f`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#D6DADC" /><stop offset="1" stopColor="#8E969C" /></linearGradient>
    </defs>
    <rect x={-100} y={-100} width={2120} height={860} fill={`url(#${id}w)`} />
    <rect x={-100} y={560} width={2120} height={200} fill="#7FA9A8" /><rect x={-100} y={554} width={2120} height={12} fill="#5E8886" />
    <rect x={-100} y={740} width={2120} height={400} fill={`url(#${id}f)`} />
    {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${-100 + i * 260} 740 L ${-300 + i * 340} 1100`} stroke="#000" strokeWidth={3} opacity={0.12} />)}
    <rect x={1360} y={140} width={380} height={300} fill="#DFF0F4" stroke={INK} strokeWidth={8} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1368} y={150 + i * 46} width={364} height={28} fill="#F2F6F8" stroke={INK} strokeWidth={3} />)}
    <rect x={160} y={170} width={300} height={360} rx={8} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={200} y={210 + i * 54} width={220 - i * 34} height={24} rx={4} fill={INK} opacity={0.75} />)}
    <rect x={640} y={110} width={420} height={420} rx={14} fill="#F6EFE3" stroke={INK} strokeWidth={8} />
    <g transform="translate(850 340)">
      <rect x={-46} y={-70} width={92} height={150} rx={14} fill="#E4E9EE" stroke={INK} strokeWidth={6} /><rect x={-34} y={-104} width={68} height={40} rx={10} fill="#C9D0D6" stroke={INK} strokeWidth={6} />
      {[-18, 0, 18].map((a) => <circle key={a} cx={a} cy={-86} r={4} fill={INK} />)}
      <rect x={-38} y={-34} width={76} height={50} rx={6} fill="#D9534F" stroke={INK} strokeWidth={4} /><text y={2} textAnchor="middle" fontFamily={FONT.ui} fontSize={24} fontWeight={800} fill={CREAM}>SALT</text>
    </g>
    <text x={850} y={190} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={6} fill="#3E6FA3">SODIUM</text>
    <path d="M 700 210 H 1000" stroke="#3E6FA3" strokeWidth={6} />
    <g transform="translate(1430 640)">
      <rect x={0} y={0} width={420} height={30} rx={8} fill="#8FA0A8" stroke={INK} strokeWidth={6} /><rect x={20} y={30} width={380} height={110} fill="#5E6E78" stroke={INK} strokeWidth={5} />
      <rect x={10} y={-26} width={400} height={28} rx={12} fill="#F4F7F9" stroke={INK} strokeWidth={6} />
      <Shadow x={210} y={146} rx={250} ry={20} o={0.34} />
    </g>
    <g transform="translate(80 600)">
      <rect x={0} y={0} width={340} height={26} rx={8} fill="#B08556" stroke={INK} strokeWidth={6} /><rect x={20} y={26} width={30} height={130} fill="#8A6A44" stroke={INK} strokeWidth={5} /><rect x={290} y={26} width={30} height={130} fill="#8A6A44" stroke={INK} strokeWidth={5} />
      <rect x={200} y={-90} width={120} height={90} rx={8} fill="#2E3A44" stroke={INK} strokeWidth={6} /><rect x={210} y={-80} width={100} height={70} fill="#6FB6C8" opacity={0.7} />
      <Shadow x={170} y={160} rx={220} ry={18} o={0.3} />
    </g>
    <g transform="translate(1790 700)"><rect x={-30} y={-10} width={60} height={70} rx={10} fill="#B9705A" stroke={INK} strokeWidth={5} />{[-30, 0, 30].map((a, i) => <path key={a} d={`M 0 -10 Q ${a * 2} -90 ${a} -${130 + i * 12}`} stroke="#4E8A52" strokeWidth={16} fill="none" strokeLinecap="round" />)}</g>
  </g>
);

const ClinicStage: React.FC<{ t: number; len: number; id: string; children: React.ReactNode }> = ({ t, len, id, children }) => (
  <g>
    <Clinic id={id} blur={12} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.28} />
    <defs><linearGradient id={`${id}t`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#E4E9EE" /><stop offset="1" stopColor="#9AA6AE" /></linearGradient></defs>
    <rect x={-40} y={760} width={2000} height={360} fill={`url(#${id}t)`} /><rect x={-40} y={760} width={2000} height={14} fill="#FFFFFF" opacity={0.5} /><path d="M -40 760 H 1960" stroke={INK} strokeWidth={6} />
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>{children}</Cam>
    <Vignette id={`${id}b`} o={0.35} />
  </g>
);

// ---------- props ----------

const sit = (x: number, ground: number, sc: number, extra: Record<string, unknown> = {}) =>
  P(x, ground - 150 * sc, sc, { yaw: 0.9, look: 0.5, legL: { a: 84, b: -86 }, legR: { a: 78, b: -80 }, ...sat, ...extra } as any);

const Bang: React.FC<{ x: number; y: number; t: number; at?: number; s?: number }> = ({ x, y, t, at = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.5 + 0.5 * pop(t, at, 6))})`} opacity={pop(t, at, 4)}>
    <path d="M -8 -62 L 8 -62 L 5 -16 L -5 -16 Z" fill={RED} stroke={INK} strokeWidth={5} strokeLinejoin="round" /><circle cy={2} r={9} fill={RED} stroke={INK} strokeWidth={4} />
  </g>
);

const Clip: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-96} width={140} height={190} rx={10} fill="#B08556" stroke={INK} strokeWidth={6} />
    <rect x={-56} y={-80} width={112} height={160} fill="#FFFFFF" stroke={INK} strokeWidth={3} />
    <rect x={-26} y={-110} width={52} height={26} rx={8} fill="#8E98A0" stroke={INK} strokeWidth={5} />
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M -40 ${-50 + i * 28} H ${30 - (i % 2) * 22}`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.7} />)}
  </g>
);

const Gauge: React.FC<{ x: number; y: number; s?: number; v: number; shake?: number }> = ({ x, y, s = 1, v, shake = 0 }) => {
  const ang = -125 + 250 * v;
  return (
    <g transform={`translate(${x + shake} ${y}) scale(${s})`}>
      <Shadow x={0} y={200} rx={190} ry={20} o={0.34} />
      <rect x={-52} y={150} width={104} height={50} rx={10} fill="#8E98A0" stroke={INK} strokeWidth={6} />
      <circle r={190} fill="#E4E9EE" stroke={INK} strokeWidth={10} />
      <circle r={158} fill="#FFFFFF" stroke={INK} strokeWidth={5} />
      <path d="M -112 112 A 158 158 0 0 1 -112 -112" stroke="#6AA454" strokeWidth={26} fill="none" />
      <path d="M -112 -112 A 158 158 0 0 1 112 -112" stroke="#E9C46A" strokeWidth={26} fill="none" />
      <path d="M 112 -112 A 158 158 0 0 1 112 112" stroke={RED} strokeWidth={26} fill="none" />
      {Array.from({ length: 11 }).map((_, i) => { const a = ((-125 + i * 25) * Math.PI) / 180; return <path key={i} d={`M ${Math.sin(a) * 124} ${-Math.cos(a) * 124} L ${Math.sin(a) * 146} ${-Math.cos(a) * 146}`} stroke={INK} strokeWidth={6} strokeLinecap="round" />; })}
      <g transform={`rotate(${ang})`}><path d="M -9 20 L 0 -140 L 9 20 Z" fill={RED} stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g>
      <circle r={22} fill="#2A2A32" stroke={INK} strokeWidth={5} />
      <text y={96} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={800} letterSpacing={4} fill={INK}>BP</text>
    </g>
  );
};

const Shaker: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-170} width={140} height={190} rx={24} fill="#E9EEF2" fillOpacity={0.94} stroke={INK} strokeWidth={8} />
    <path d="M -58 -150 V 0" stroke="#FFFFFF" strokeWidth={10} opacity={0.6} strokeLinecap="round" />
    <path d="M -64 -100 H 64 L 56 -4 H -56 Z" fill="#F6F8FA" opacity={0.9} />
    <path d="M -76 -172 Q 0 -236 76 -172 Z" fill="#C9D0D6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-30, 0, 30].map((a) => <circle key={a} cx={a} cy={-190} r={6} fill={INK} />)}
    <rect x={-48} y={-80} width={96} height={50} rx={6} fill="#D9534F" stroke={INK} strokeWidth={4} />
    <text y={-44} textAnchor="middle" fontFamily={FONT.ui} fontSize={32} fontWeight={800} letterSpacing={3} fill={CREAM}>SALT</text>
  </g>
);

const ChipsBag: React.FC<{ x: number; y: number; s?: number; rot?: number; t?: number }> = ({ x, y, s = 1, rot = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={250} ry={20} fill="#000" opacity={0.34} />
    <path d="M -210 0 Q -250 -220 -190 -440 L 190 -440 Q 250 -220 210 0 Q 0 30 -210 0 Z" fill="#D9534F" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 70 -430 Q 210 -240 200 0 L 90 8 Q 150 -220 70 -430 Z" fill="#000" opacity={0.16} />
    <path d={`M -200 -440 ${Array.from({ length: 12 }).map((_, i) => `l 34 ${i % 2 ? 22 : -22}`).join(' ')} Z`} fill="#B8403C" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <ellipse cx={0} cy={-230} rx={140} ry={116} fill="#F2C94A" stroke={INK} strokeWidth={7} />
    <text y={-216} textAnchor="middle" fontFamily={FONT.ui} fontSize={86} fontWeight={800} letterSpacing={4} fill={INK}>CHIPS</text>
    <path d="M -150 -380 Q -176 -240 -150 -90" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.3} strokeLinecap="round" />
    {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={-230 + rnd(61, i) * 460} cy={-120 - ((t * 2 + i * 31) % 260)} r={5} fill="#FFFFFF" opacity={0.6} />)}
  </g>
);

const Jar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={200} ry={18} fill="#000" opacity={0.34} />
    <path d="M -150 -380 Q -170 -300 -170 -240 L -170 -30 Q -170 0 -140 0 L 140 0 Q 170 0 170 -30 L 170 -240 Q 170 -300 150 -380 Z" fill="#BFE6B0" fillOpacity={0.55} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-80 + (i % 2) * 100} ${-300 + i * 70}) rotate(${i % 2 ? 12 : -12})`}><rect x={-34} y={-14} width={150} height={52} rx={26} fill="#6E9A3E" stroke={INK} strokeWidth={5} />{[0, 1, 2].map((d) => <circle key={d} cx={0 + d * 44} cy={12} r={5} fill="#4E7A2A" />)}</g>)}
    <rect x={-160} y={-410} width={320} height={44} rx={10} fill={GOLD} stroke={INK} strokeWidth={8} />
    <rect x={-120} y={-220} width={240} height={110} rx={12} fill={CREAM} stroke={INK} strokeWidth={5} /><text y={-146} textAnchor="middle" fontFamily={FONT.ui} fontSize={48} fontWeight={800} letterSpacing={3} fill="#3E6A2A">PICKLES</text>
    <path d="M -140 -340 Q -156 -200 -140 -60" stroke="#FFFFFF" strokeWidth={9} fill="none" opacity={0.45} strokeLinecap="round" />
  </g>
);

const Crackers: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={240} ry={18} fill="#000" opacity={0.34} />
    <rect x={-190} y={-420} width={380} height={420} rx={14} fill="#3E6FA3" stroke={INK} strokeWidth={9} />
    <rect x={110} y={-420} width={80} height={420} fill="#000" opacity={0.16} />
    <rect x={-150} y={-390} width={300} height={130} rx={12} fill={CREAM} stroke={INK} strokeWidth={6} />
    <text y={-300} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={3} fill={INK}>SALTY</text><text y={-262} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={4} fill="#3E6FA3">CRACKERS</text>
    {[0, 1, 2].map((i) => <g key={i} transform={`translate(${-60 + i * 56} ${-150 + i * 4}) rotate(${i * 7 - 8})`}><rect x={-60} y={-60} width={120} height={120} rx={12} fill="#E8C98A" stroke={INK} strokeWidth={6} />{[[-30, -26], [20, -30], [-8, 8], [34, 26], [-34, 32]].map(([a, b], k) => <rect key={k} x={a} y={b} width={10} height={10} fill="#FFFFFF" stroke={INK} strokeWidth={1.5} />)}</g>)}
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-220 + rnd(63, i) * 440} y={-90 - ((t * 1.6 + i * 40) % 240)} width={9} height={9} fill="#FFFFFF" opacity={0.8} />)}
  </g>
);

const Phone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-190} y={-350} width={380} height={700} rx={52} fill="#22262E" stroke={INK} strokeWidth={9} />
    <rect x={-166} y={-322} width={332} height={644} rx={34} fill="#2E4A6A" />
    <circle cy={-120} r={90} fill="#F4F7F9" stroke={INK} strokeWidth={6} /><path d="M -34 -120 q 0 -50 34 -50 t 34 50 M -50 -90 h 100" stroke="#6FB6C8" strokeWidth={12} fill="none" strokeLinecap="round" />
    <text y={40} textAnchor="middle" fontFamily={FONT.ui} fontSize={58} fontWeight={800} letterSpacing={4} fill={CREAM}>DOCTOR</text>
    <text y={96} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={5} fill="#9FB8D0">CALLING...</text>
    <circle cx={-80} cy={230} r={52} fill="#D9534F" stroke={INK} strokeWidth={6} /><circle cx={80} cy={230} r={52} fill="#4EA862" stroke={INK} strokeWidth={6} />
  </g>
);

const Pamphlet: React.FC<{ x: number; y: number; s?: number; rot?: number; stain?: number }> = ({ x, y, s = 1, rot = 0, stain = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-6} y={-196} width={12} height={400} fill="#000" opacity={0.2} transform="translate(10 10)" />
    {[-1, 0, 1].map((p) => <path key={p} d={`M ${p * 150 - 74} ${-200 + (p === 0 ? 0 : 8)} L ${p * 150 + 74} ${-200 + (p === 0 ? 0 : 8)} L ${p * 150 + 74} 200 L ${p * 150 - 74} 200 Z`} fill={p === 0 ? '#F4F7F9' : '#E4EEF4'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />)}
    <rect x={-60} y={-170} width={120} height={60} rx={8} fill="#3E6FA3" /><text y={-128} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={800} letterSpacing={2} fill={CREAM}>SALT</text>
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M -52 ${-70 + i * 34} H ${44 - (i % 2) * 24}`} stroke={INK} strokeWidth={5} opacity={0.5} strokeLinecap="round" />)}
    <Shaker x={0} y={170} s={0.34} />
    {stain > 0 ? <g opacity={stain}><ellipse cx={-120} cy={40} rx={46} ry={34} fill="#E86A2E" opacity={0.75} /><ellipse cx={110} cy={-60} rx={38} ry={26} fill="#E9C46A" opacity={0.8} /><ellipse cx={20} cy={110} rx={30} ry={22} fill="#C9473F" opacity={0.7} /></g> : null}
  </g>
);

const Cloud: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle cx={-50} cy={420} r={16} fill="#FFFFFF" stroke={INK} strokeWidth={5} /><circle cx={-110} cy={480} r={9} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
    <path d="M -240 280 Q -300 160 -190 140 Q -170 20 -40 50 Q 60 -50 150 40 Q 300 20 290 150 Q 360 260 240 290 Q 190 380 70 330 Q -50 400 -140 330 Q -220 360 -240 280 Z" fill="#FFFFFF" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  </g>
);

const Heart2: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <Heart x={x} y={y} s={s} />;

// ---------- shots ----------

// "Your life changes." : Survivron waddles into school, belly in front
const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pose = walkPose(kf(t, [[0, 640], [len, 980]]), t / 3.8, 975, 1.5, { look: 0.6 }, 1);
  return (
    <g>
      <Courtyard t={t} dim={0.1} />
      <Cam z={1.05 + 0.04 * clamp(t / len)} y={600}>
        <Pip pose={{ ...pose, ...faceAt(t, [[0, 'tired'], [16, 'worried']]) }} k={K} wob={Math.sin(t * 0.8) * 0.03} />
      </Cam>
      <Vignette id="p9s1" o={0.3} />
    </g>
  );
};

// "You sit on a chair at school."
const S2: React.FC<ShotProps> = ({ t, len }) => {
  const down = easeOut(seg(t, 6, 20));
  const creak = t > 20 ? Math.sin(t * 1.6) * 0.8 : 0;
  return (
    <g>
      <Classroom id="p9c2" />
      <Cam z={1.1 + 0.04 * clamp(t / len)} y={620}>
        <Desk x={1280} y={900} s={1.5} />
        <g transform={`rotate(${creak} 800 900)`}>
          <SchoolChair x={800} y={900} s={1.5} />
          <Pip pose={{ ...sit(840, 900 - (1 - down) * 90, 1.35, { tilt: -3 }), ...faceAt(t, [[0, 'neutral'], [18, 'worried']]) }} k={K} wob={creak * 0.02} />
        </g>
        <Hero look={KID} pose={{ ...P(1620, groundY(1.1, 800), 1.1, { yaw: -0.3, look: -0.6, ...sat }), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" />
      </Cam>
      <Vignette id="p9s2" o={0.32} />
    </g>
  );
};

// "The chair breaks." : the leg snaps
const S3: React.FC<ShotProps> = ({ t, len }) => {
  const snap = easeOut(seg(t, 10, 22));
  const dx = (i: number) => (rnd(77, i) - 0.5) * 420 * snap;
  return (
    <g>
      <Classroom id="p9c3" blur={10} />
      <rect width={1920} height={1080} fill="#14101E" opacity={0.3} />
      <Cam z={1 + 0.06 * clamp(t / len)} y={560}>
        <rect x={-100} y={820} width={2120} height={400} fill="#6E4F2E" opacity={0.9} />
        <Shadow x={960} y={846} rx={300} ry={26} o={0.4} />
        <rect x={720} y={330} width={480} height={120} rx={20} fill={WOOD} stroke={INK} strokeWidth={8} transform={`rotate(${snap * 6} 960 390)`} />
        <rect x={900} y={430} width={120} height={160} fill={WOOD} stroke={INK} strokeWidth={8} />
        <g transform={`translate(${snap * 10} 0)`}>
          <path d={`M 900 580 L 1020 580 L 1020 ${600 + snap * 0} L 990 620 L 960 600 L 930 630 L 900 600 Z`} fill="#E8CFA0" />
        </g>
        <g transform={`translate(${960 + snap * 150} ${820}) rotate(${snap * 64} -60 0)`}>
          <path d="M -60 -230 L 60 -230 L 60 0 L -60 0 Z" fill="#6A5A4A" stroke={INK} strokeWidth={8} />
          <path d="M -60 -230 L -20 -250 L 10 -226 L 40 -256 L 60 -230" fill="#E8CFA0" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        </g>
        {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${960 + dx(i) * 0.4} ${590 + snap * -dx(i + 3) * 0.2 + snap * snap * 90} l 28 -10 l -8 24 Z`} fill="#E8CFA0" stroke={INK} strokeWidth={3} opacity={snap} />)}
        <Puff x={960} y={780} t={t} at={14} c="#D8CFC0" r={160} />
        <g opacity={pop(t, 10, 5)} transform={`rotate(-6 1380 300)`}><Chip x={1380} y={300} t={t - 10} text="CRACK!" size={96} bg={GOLD} /></g>
      </Cam>
      <Vignette id="p9s3" o={0.35} />
    </g>
  );
};

// the class stares as he lies flat
const S4: React.FC<ShotProps> = ({ t, len }) => {
  const spin = kf(t, [[0, -20], [8, -86]]);
  const b = Math.sin(Math.max(0, t - 8) * 1.1) * Math.max(0, 1 - (t - 8) / 20) * 6;
  return (
    <g>
      <Classroom id="p9c4" />
      <Cam z={1.08 + 0.04 * clamp(t / len)} y={640}>
        <SchoolChair x={1220} y={930} s={1.5} broke={1} />
        <rect x={1040} y={930} width={110} height={26} rx={6} fill="#6A5A4A" stroke={INK} strokeWidth={6} transform="rotate(14 1100 940)" />
        <Pip pose={{ ...P(900, 960 + b, 1.4, { yaw: 0, look: 0, spin, armL: { a: 30, b: 0 }, armR: { a: 30, b: 0 } }), ...faceAt(t, [[0, 'shocked'], [14, 'tired']]) }} k={K} shadow={0} />
        <Puff x={900} y={930} t={t} at={7} c="#D8CFC0" r={170} />
        {[[330, 1.25], [1590, 1.2]].map(([x, sc], i) => (
          <g key={i}>
            <Hero look={i ? { ...KID, jacket: '#C4542E', jacketShade: '#9A3E20' } : KID} pose={{ ...P(x, groundY(sc, 910), sc, { yaw: i ? -0.3 : 0.3, look: i ? -0.5 : 0.5, ...sat }), ...faceAt(t, [[0, 'shocked']]) }} rimId="rimSoft" />
            <Bang x={x + (i ? -10 : 10)} y={groundY(sc, 910) - 330} t={t} at={4 + i * 3} s={1.1} />
          </g>
        ))}
      </Cam>
      <Vignette id="p9s4" o={0.34} />
    </g>
  );
};

// "You step on the bus."
const S5: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 220], [26, 1090]]);
  const up = easeOut(seg(t, 24, 34)) * 60;
  return (
    <g>
      <BusSide id="p9b5" t={t} />
      <Cam z={1.04 + 0.04 * clamp(t / len)} y={620}>
        <Pip pose={{ ...walkPose(x, t / 3.4, 880 - up, 1.3, { look: 0.6 }, 1), ...faceAt(t, [[0, 'tired']]) }} k={K} wob={Math.sin(t * 0.9) * 0.03} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${1060 + i * 28} ${840 - i * 4} q 14 -10 30 0`} stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.5 * pop(t, 24, 6)} strokeLinecap="round" />)}
      </Cam>
    </g>
  );
};

// the bus tilts as he steps in
const S6: React.FC<ShotProps> = ({ t, len }) => {
  const tilt = Math.sin(seg(t, 8, 30) * Math.PI) * 1.6;
  return (
    <g>
      <BusInside id="p9i6" t={t} />
      <g transform={`rotate(${tilt} 960 900)`}>
        <Cam z={1.05 + 0.04 * clamp(t / len)} y={640}>
          <rect x={1370} y={430} width={200} height={340} rx={30} fill="#2F7E86" stroke={INK} strokeWidth={7} /><rect x={1320} y={620} width={300} height={120} rx={20} fill="#2F7E86" stroke={INK} strokeWidth={7} />
          <Steering x={1230} y={620} s={1.4} />
          <Hero look={DRIVER} pose={{ ...sit(1470, 960, 1.35, { yaw: -0.9, facing: -1, look: -0.8, armL: { a: 70, b: 30 }, armR: { a: 70, b: 30 } }), ...faceAt(t, [[0, 'neutral'], [18, 'suspicious']]) }} rimId="rimSoft" />
          <Pip pose={{ ...walkPose(kf(t, [[0, 120], [30, 600]]), t / 3.6, 960, 1.55, { look: 0.5, yaw: 0.5 }, 1), ...faceAt(t, [[0, 'tired']]) }} k={K} />
        </Cam>
      </g>
      <Vignette id="p9s6" o={0.34} />
    </g>
  );
};

// "The driver says, Maybe wait for the next one." : driver close-up
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <BusInside id="p9i7" t={t} blur={9} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.26} />
    <g transform={`rotate(${Math.sin(t * 0.3) * 0.4} 960 540)`}>
      <Cam z={1 + 0.06 * clamp(t / len)}>
        <Steering x={1500} y={960} s={1.9} />
        <Hero look={DRIVER} pose={{ ...close(900, 500, 3.3, { yaw: -0.2, look: -0.5, ...sat, headTilt: kf(t, [[0, 3], [20, -4]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'smug']]) }} rimId="rimSoft" shadow={0} />
      </Cam>
    </g>
    <Vignette id="p9s7" o={0.4} />
  </g>
);

// "You try to squeeze through the store door sideways."
const S8: React.FC<ShotProps> = ({ t, len }) => {
  const turn = easeOut(seg(t, 0, 16));
  const x = kf(t, [[0, 640], [16, 760], [len, 880]]);
  return (
    <g>
      <Entrance id="p9e8" />
      <Cam z={1.04 + 0.04 * clamp(t / len)} y={620}>
        <Pip pose={{ ...P(x, groundY(1.5, 905), 1.5, { yaw: 0.9 * turn, look: 0.7, ...ARMS, tilt: 2, legL: { a: 14 * Math.sin(t * 0.6), b: -10 }, legR: { a: -14 * Math.sin(t * 0.6), b: -10 } }), ...faceAt(t, [[0, 'neutral'], [18, 'worried']]) }} k={K} />
      </Cam>
      <Vignette id="p9s8" o={0.3} />
    </g>
  );
};

// "You get stuck." : close, the belly pinned between the jambs
const S9: React.FC<ShotProps> = ({ t, len }) => {
  const sh = Math.sin(t * 2.1) * 4 * seg(t, 6, 12);
  return (
    <g>
      <Entrance id="p9e9" blur={10} />
      <rect width={1920} height={1080} fill="#14101E" opacity={0.28} />
      <Cam z={1 + 0.05 * clamp(t / len)}>
        <rect x={560} y={-100} width={90} height={1400} fill="#3A404C" stroke={INK} strokeWidth={8} />
        <Pip pose={{ ...close(900 + sh, 470, 3.1, { yaw: 0.9, look: 0.8, ...ARMS, headTilt: sh * 0.5 }), ...faceAt(t, [[0, 'worried'], [8, 'shocked']]) }} k={K} shadow={0} />
        <rect x={1180} y={-100} width={90} height={1400} fill="#3A404C" stroke={INK} strokeWidth={8} />
        <rect x={1196} y={-100} width={14} height={1400} fill="#FFFFFF" opacity={0.2} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${1130 + i * 30} ${640 - i * 40} l 36 -10`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.7 * pop(t, 8, 4)} />)}
      </Cam>
      <Vignette id="p9s9" o={0.4} />
    </g>
  );
};

// "Three people have to pull you out."
const S10: React.FC<ShotProps> = ({ t, len }) => {
  const strain = Math.sin(t * 1.4) * 5 * (t < 40 ? 1 : 0);
  const out = easeOut(seg(t, 40, 46));
  const hx = 960 - 190 * out;
  const fall = easeOut(seg(t, 40, 52));
  const lineup: [any, number, string][] = [[DUNKLEY, 700, 'D'], [STOCK, 520, 'S'], [SHOPPER, 340, 'P']];
  return (
    <g>
      <Entrance id="p9e10" />
      <Cam z={1.04 + 0.03 * clamp(t / len)} y={640}>
        {lineup.map(([lk, x0], i) => {
          const px = x0 - 190 * out - fall * 40 * (i + 1) + strain * -0.4;
          const pose = P(px, groundY(1.35, 915), 1.35, { yaw: 0.8, look: 0.6, tilt: -16 - fall * 50, armL: { a: 96, b: 6 }, armR: { a: 96, b: 6 }, legL: { a: 14, b: -8 }, legR: { a: -24, b: -4 }, squash: fall * 0.05 });
          const f = faceAt(t, [[0, 'angry'], [40, 'shocked']]);
          return i === 0 ? <Dunkley key={i} pose={{ ...pose, ...f }} /> : <Hero key={i} look={lk} pose={{ ...pose, ...f }} rimId="rimSoft" />;
        })}
        <Pip pose={{ ...P(hx + strain * 0.5, groundY(1.5, 905), 1.5, { yaw: 0.9, look: 0.9, tilt: -4 - fall * 6, armL: { a: 100, b: 4 }, armR: { a: 100, b: 4 } }), ...faceAt(t, [[0, 'shocked'], [40, 'oops']]) }} k={K} />
        {t < 40 ? [0, 1, 2].map((i) => <path key={i} d={`M ${830 - i * 30} ${620 + i * 36} h -60`} stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.6} />) : null}
        <g opacity={pop(t, 42, 4)}><Chip x={1300} y={420} t={t - 42} text="POP!" size={96} bg={GOLD} rot={-6} /></g>
        <Puff x={hx + 40} y={900} t={t} at={40} c="#D8CFC0" r={150} />
      </Cam>
      <Vignette id="p9s10" o={0.3} />
    </g>
  );
};

// "It sounds like a cork leaving a bottle." : insert
const S11: React.FC<ShotProps> = ({ t, len }) => {
  const f = seg(t, 16, 28);
  const cy = t < 16 ? 330 + Math.sin(t * 1.2) * 2 : 330 - f * 520;
  return (
    <Item t={t} len={len} id="p9s11" top="#6A4E40" edge="#46342A">
      <g>
        <Shadow x={960} y={880} rx={190} ry={20} o={0.4} />
        <path d="M 900 330 L 1020 330 L 1020 520 Q 1020 580 1110 640 L 1160 880 L 760 880 L 810 640 Q 900 580 900 520 Z" fill="#3E7A4A" fillOpacity={0.94} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M 920 380 V 520 Q 920 590 840 650 L 800 840" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.3} strokeLinecap="round" />
        <rect x={888} y={320} width={144} height={30} rx={8} fill="#2E5A38" stroke={INK} strokeWidth={7} />
        <rect x={860} y={700} width={200} height={130} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} />
        <g transform={`translate(${t < 16 ? 0 : (f * 90)} ${cy - 330}) rotate(${f * 420} 960 330)`}>
          <path d="M 920 290 L 1000 290 L 1010 340 L 910 340 Z" fill="#C9A06A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
        {t >= 16 ? <g><Puff x={960} y={300} t={t} at={16} c="#F6F2EA" r={170} />{[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${960 + (i - 2.5) * 22} 300 l ${(i - 2.5) * 30} ${-90 - rnd(8, i) * 140 * f}`} stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={(1 - f) * 0.9} />)}</g> : null}
        <g opacity={pop(t, 17, 4)}><Chip x={1330} y={380} t={t - 17} text="POP!" size={110} bg={GOLD} rot={6} /></g>
      </g>
    </Item>
  );
};

// "Mr. Dunkley puts up a new sign" : he writes
const S12: React.FC<ShotProps> = ({ t, len }) => {
  const word = 'DOOR WIDENING';
  const n = Math.floor(word.length * seg(t, 6, 26));
  return (
    <g>
      <StoreSoft t={t} id="p9s12" x={1000} z={1.5} dim={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={600}>
        <Shadow x={640} y={980} rx={240} ry={20} o={0.4} />
        <path d="M 480 980 L 560 480 M 800 980 L 720 480" stroke="#6A5A4A" strokeWidth={16} strokeLinecap="round" />
        <rect x={420} y={300} width={440} height={300} rx={14} fill="#F4F7F9" stroke={INK} strokeWidth={8} />
        <text x={640} y={470} textAnchor="middle" fontFamily={FONT.ui} fontSize={58} fontWeight={800} letterSpacing={4} fill="#3E6FA3">{word.slice(0, n)}</text>
        <Dunkley pose={{ ...P(1180, groundY(1.85, 1010), 1.85, { yaw: -0.5, look: -0.7, facing: -1, armL: { a: -74 + Math.sin(t * 1.3) * 6, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'smug']]) }} />
      </Cam>
      <Vignette id="p9s12v" o={0.3} />
    </g>
  );
};

// the sign
const S13: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p9s13" top="#7A6A5A" edge="#4A3E34">
    <g>
      <Sign x={960} y={520} lines={['DOOR WIDENING', 'IN PROGRESS']} size={78} w={1020} bg="#F6E7B0" post={300} />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${470 + i * 98} 676 l 50 0 l -34 52 l -50 0 Z`} fill={i % 2 ? '#E9C46A' : INK} />)}
      <g transform="translate(1500 880)"><path d="M -60 0 L -34 -190 L 34 -190 L 60 0 Z" fill="#F29A4A" stroke={INK} strokeWidth={7} strokeLinejoin="round" /><rect x={-26} y={-128} width={52} height={26} fill="#FFFFFF" /><rect x={-80} y={-6} width={160} height={24} rx={8} fill="#F29A4A" stroke={INK} strokeWidth={7} /></g>
      <Sign x={420} y={760} lines={['SORRY']} size={46} w={200} bg="#FFFFFF" rot={-8} />
    </g>
  </Item>
);

// "Then your doctor calls." : the phone buzzes
const S14: React.FC<ShotProps> = ({ t, len }) => {
  const buzz = Math.sin(t * 2.4) * 4 * (mod(t, 14) < 9 ? 1 : 0.2);
  return (
    <Item t={t} len={len} id="p9s14" top="#6A4E40" edge="#46342A">
      <g>
        <Shadow x={960} y={880} rx={280} ry={22} o={0.4} />
        <Phone x={960 + buzz * 3} y={560} s={1} rot={buzz} />
        {[0, 1, 2].map((i) => <path key={i} d={`M ${1230 + i * 44} ${420 - i * 40} q 40 ${100 + i * 40} 0 ${200 + i * 80}`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7 - i * 0.18} />)}
        {[0, 1, 2].map((i) => <path key={i} d={`M ${690 - i * 44} ${420 - i * 40} q -40 ${100 + i * 40} 0 ${200 + i * 80}`} stroke="#FFFFFF" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.7 - i * 0.18} />)}
      </g>
    </Item>
  );
};

// "You go in for a checkup." : into the clinic
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k15" />
    <Cam z={1.05 + 0.03 * clamp(t / len)} y={620}>
      <Pip pose={{ ...walkPose(kf(t, [[0, 240], [len, 760]]), t / 3.8, 975, 1.5, { look: 0.5 }, 1), ...faceAt(t, [[0, 'worried']]) }} k={K} wob={Math.sin(t * 0.8) * 0.03} />
    </Cam>
    <Vignette id="p9s15" o={0.32} />
  </g>
);

// "She reads the numbers."
const S16: React.FC<ShotProps> = ({ t, len }) => {
  const pose = P(1000, groundY(1.5, 990), 1.5, { yaw: 0.35, look: 0.5, glasses: 1, armL: { a: 40, b: 80 }, armR: { a: 40, b: 80 }, headTilt: kf(t, [[0, -4], [20, 2]]) });
  return (
    <g>
      <Clinic id="p9k16" />
      <Cam z={1.06 + 0.03 * clamp(t / len)} y={640}>
        <Hero look={DOC} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [16, 'suspicious']]) }} rimId="rimSoft" />
        <Clip x={1090} y={760} s={1.05} rot={-8} />
        <Pip pose={{ ...sit(1560, 626 + 150 * 1.35 - 150 * 1.35 + 20, 1.35, { yaw: -0.9, facing: -1, look: -0.6 }), ...faceAt(t, [[0, 'worried']]) }} k={K} />
      </Cam>
      <Vignette id="p9s16" o={0.32} />
    </g>
  );
};

// "She looks at you over her glasses."
const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k17" blur={9} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.26} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={DOC} pose={{ ...close(940, 490, 3.3, { yaw: 0.1, look: kf(t, [[0, -0.4], [14, 0.1]]), ...sat, glasses: 1, headTilt: kf(t, [[0, -2], [14, -9]]) }), ...faceAt(t, [[0, 'neutral'], [12, 'suspicious']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
    <Vignette id="p9s17" o={0.4} />
  </g>
);

// "Your blood pressure ..." : the cuff on his arm
const S18: React.FC<ShotProps> = ({ t, len }) => {
  const infl = easeOut(seg(t, 4, 22));
  return (
    <ClinicStage t={t} len={len} id="p9k18">
      <g>
        <rect x={-120} y={560} width={980} height={170} rx={80} fill="#C99A2E" stroke={INK} strokeWidth={8} />
        <path d="M -120 580 H 800" stroke="#FFFFFF" strokeWidth={8} opacity={0.2} strokeLinecap="round" />
        <circle cx={880} cy={646} r={92} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <rect x={380} y={530 - infl * 18} width={240} height={230 + infl * 36} rx={26} fill="#3E6FA3" stroke={INK} strokeWidth={8} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${410 + i * 60} ${548 - infl * 18} V ${742 + infl * 18}`} stroke="#FFFFFF" strokeWidth={5} opacity={0.4} />)}
        <path d="M 620 700 Q 760 860 1000 800 T 1240 640" stroke="#2A2A32" strokeWidth={16} fill="none" strokeLinecap="round" />
        <Gauge x={1420} y={600} s={1.05} v={0.25 + 0.5 * infl} />
      </g>
    </ClinicStage>
  );
};

// the needle swings high
const S19: React.FC<ShotProps> = ({ t, len }) => {
  const v = kf(t, [[0, 0.5], [14, 0.97], [18, 0.9], [24, 0.97]]);
  return (
    <ClinicStage t={t} len={len} id="p9k19">
      <g>
        <Gauge x={960 + Math.sin(t * 2) * 3 * seg(t, 14, 40)} y={560} s={2.1} v={v} />
        <g opacity={pop(t, 14, 6)}><Chip x={1420} y={300} t={t - 14} text="HIGH" size={108} bg={RED} fg={CREAM} rot={6} /></g>
      </g>
    </ClinicStage>
  );
};

// "How much salt are you eating?"
const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k20" />
    <Cam z={1.1 + 0.04 * clamp(t / len)} y={620}>
      <Hero look={DOC} pose={{ ...P(780, groundY(1.8, 1010), 1.8, { yaw: 0.3, look: 0.4, glasses: 1, armL: { a: 40, b: 80 }, armR: { a: 40, b: 80 }, headTilt: kf(t, [[0, -4], [20, 3]]) }), ...faceAt(t, [[0, 'neutral'], [12, 'suspicious']]) }} rimId="rimSoft" />
      <Clip x={920} y={800} s={1.2} rot={-8} />
      <Shaker x={1260} y={780} s={1.5} rot={kf(t, [[0, 0], [24, 8]])} />
      <g opacity={pop(t, 6, 6)}><Chip x={1160} y={330} t={t - 6} text="SALT?" size={112} bg={CREAM} rot={-5} /></g>
    </Cam>
    <Vignette id="p9s20" o={0.3} />
  </g>
);

// "You think about the chips." : thought bubble
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k21" blur={9} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.28} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(620, 540, 3.1, { yaw: 0.25, look: 0.6, ...ARMS, headTilt: kf(t, [[0, 0], [20, 5]]) }), ...faceAt(t, [[0, 'neutral'], [10, 'worried']]) }} k={K} shadow={0} />
      <g opacity={pop(t, 6, 8)}>
        <Cloud x={1280} y={110} s={1.25} />
        <ChipsBag x={1210} y={520} s={0.42} t={t} />
        <Shaker x={1420} y={500} s={0.8} />
      </g>
    </Cam>
    <Vignette id="p9s21" o={0.4} />
  </g>
);

// "The chips." "The soup." "The pickles." "The salty crackers."
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p9s22" top="#7A6A5A" edge="#4A3E34">
    <g><ChipsBag x={960} y={880} s={1.7} t={t} /><Shaker x={430} y={870} s={0.9} rot={-8} /></g>
  </Item>
);
const S23: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p9s23" top="#7A6A5A" edge="#4A3E34">
    <g>
      <Can x={960} y={880} s={3.2} c="#D9534F" label="SOUP" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${900 + i * 60} ${290 - ((t * 2 + i * 14) % 90)} q 24 -34 0 -68 t 0 -68`} stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.4} strokeLinecap="round" />)}
    </g>
  </Item>
);
const S24: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p9s24" top="#7A6A5A" edge="#4A3E34"><g><Jar x={960} y={880} s={1.85} /></g></Item>
);
const S25: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p9s25" top="#7A6A5A" edge="#4A3E34"><g><Crackers x={960} y={880} s={1.7} t={t} /></g></Item>
);

// "Experts say ..." : the doctor at the sodium poster
const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k26" />
    <Cam x={900} z={1.14 + 0.04 * clamp(t / len)} y={620}>
      <Hero look={DOC} pose={{ ...P(1230, groundY(1.8, 1010), 1.8, { yaw: -0.4, facing: -1, look: -0.8, glasses: 1, armL: { a: -100, b: -10 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [16, -3]]) }), ...faceAt(t, [[0, 'neutral'], [10, 'happy']]) }} rimId="rimSoft" />
      <g opacity={pop(t, 4, 8)} transform="rotate(-4 850 120)"><Chip x={850} y={92} t={t - 4} text="EXPERTS SAY" size={46} bg={GOLD} /></g>
    </Cam>
    <Vignette id="p9s26" o={0.32} />
  </g>
);

// "twenty-three hundred milligrams of sodium a day."
const S27: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 0, 16));
  const fill = easeOut(seg(t, 8, 34));
  return (
    <g>
      <Schematic t={t} id="p9sch27" />
      <g transform={`translate(960 ${380 + (1 - k) * 30})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={300} fontWeight={800} fill={SCH.live}>2,300</text>
        <text y={110} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={10} fill={SCH.line}>MG SODIUM</text>
      </g>
      <g transform="translate(960 800)">
        <rect x={-640} y={-46} width={1280} height={92} rx={46} fill="none" stroke={SCH.line} strokeWidth={8} />
        <rect x={-628} y={-34} width={1256 * fill} height={68} rx={34} fill={SCH.live} />
        <path d="M 640 -90 V 90" stroke={RED} strokeWidth={10} strokeLinecap="round" />
        <text x={640} y={150} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={6} fill={SCH.line}>ONE DAY</text>
      </g>
    </g>
  );
};

// "...sodium a day." : the shaker pours a salt pile
const S28: React.FC<ShotProps> = ({ t, len }) => {
  const pile = easeOut(seg(t, 4, len));
  return (
    <Item t={t} len={len} id="p9s28" top="#7A6A5A" edge="#4A3E34">
      <g>
        <Shaker x={820} y={470} s={1.5} rot={118} />
        <path d={`M 940 600 Q 960 ${700 + 20 * Math.sin(t)} 1040 ${860 - 90 * pile}`} stroke="#FFFFFF" strokeWidth={14} fill="none" opacity={0.7} strokeLinecap="round" strokeDasharray="6 14" />
        <path d={`M 800 880 Q 960 ${880 - 250 * pile} 1280 880 Z`} fill="#F4F7F9" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M 960 ${880 - 200 * pile} Q 1040 ${880 - 150 * pile} 1200 870`} stroke="#C9D3DA" strokeWidth={8} fill="none" opacity={0.7} />
      </g>
    </Item>
  );
};

// "That's real." : the doctor nods
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k29" blur={6} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.2} />
    <Cam z={1.06 + 0.04 * clamp(t / len)} y={620}>
      <Hero look={DOC} pose={{ ...P(960, groundY(1.9, 1040), 1.9, { yaw: 0.1, look: 0.2, glasses: 1, ...sat, headTilt: Math.sin(t * 0.45) * 4, tilt: 1 }), ...faceAt(t, [[0, 'neutral'], [8, 'smug']]) }} rimId="rimSoft" />
      <g opacity={pop(t, 8, 6)}><Chip x={1390} y={330} t={t - 8} text="REAL" size={104} bg="#6AA454" fg={CREAM} rot={5} /></g>
    </Cam>
    <Vignette id="p9s29" o={0.3} />
  </g>
);

// "One can of soup" : a can, a bar fills up beside it
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <Item t={t} len={len} id="p9s30" top="#7A6A5A" edge="#4A3E34">
    <g>
      <Can x={700} y={880} s={2.9} c="#D9534F" label="SOUP" />
      <g transform="translate(1230 640)">
        <rect x={-130} y={-150} width={260} height={400} rx={30} fill="#F4F7F9" stroke={INK} strokeWidth={8} />
        <rect x={-110} y={230 - 360 * 0.92 * easeOut(seg(t, 4, 40))} width={220} height={360 * 0.92 * easeOut(seg(t, 4, 40))} rx={20} fill={RED} />
        <text y={-176} textAnchor="middle" fontFamily={FONT.ui} fontSize={46} fontWeight={800} letterSpacing={4} fill={CREAM}>DAY</text>
      </g>
    </g>
  </Item>
);

// "close to a whole day's worth."
const S31: React.FC<ShotProps> = ({ t }) => {
  const fill = easeOut(seg(t, 2, 26)) * 0.92;
  return (
    <g>
      <Schematic t={t} id="p9sch31" />
      <g transform="translate(960 540)">
        <Can x={-640} y={-60} s={1.4} c="#D9534F" label="SOUP" />
        <text x={-640} y={140} textAnchor="middle" fontFamily={FONT.ui} fontSize={64} fontWeight={800} letterSpacing={4} fill={SCH.line}>1 CAN</text>
        <rect x={-400} y={-90} width={1060} height={150} rx={30} fill="none" stroke={SCH.line} strokeWidth={8} />
        <rect x={-388} y={-78} width={1036 * fill} height={126} rx={20} fill={SCH.live} />
        <text x={130} y={140} textAnchor="middle" fontFamily={FONT.ui} fontSize={64} fontWeight={800} letterSpacing={4} fill={SCH.line}>A WHOLE DAY</text>
      </g>
    </g>
  );
};

// "You've eaten forty cans this week."
const S32: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.floor(40 * easeOut(seg(t, 4, 50)));
  return (
    <g>
      <StoreSoft t={t} id="p9s32" x={900} z={1.35} dim={0.3} />
      <Cam z={1 + 0.03 * clamp(t / len)} y={620}>
        <Shadow x={560} y={960} rx={420} ry={26} o={0.4} />
        {Array.from({ length: n }).map((_, i) => {
          const c = i % 8; const r = Math.floor(i / 8);
          return <Can key={i} x={250 + c * 82} y={950 - r * 98} s={0.62} c={['#D9534F', '#5B86B8', '#E9C46A', '#6AA454'][(c + r) % 4]} label={i === n - 1 ? '' : 'SOUP'} />;
        })}
        <Pip pose={{ ...P(1330, groundY(1.5, 970), 1.5, { yaw: -0.3, look: -0.5, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [40, 'shocked']]) }} k={K} />
        <g opacity={pop(t, 36, 6)}><Chip x={1330} y={300} t={t - 36} text="40 CANS" size={100} bg={GOLD} rot={-4} /></g>
      </Cam>
      <Vignette id="p9s32v" o={0.3} />
    </g>
  );
};

// "I'm fine," you say.
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k33" blur={9} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 500, 3.2, { yaw: -0.1, look: -0.3, ...ARMS, headTilt: kf(t, [[0, 0], [14, -3]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'smug']]) }} k={K} shadow={0} />
      <path d="M 1150 330 q 24 30 0 60" stroke="#8FD0E8" strokeWidth={10} fill="none" strokeLinecap="round" opacity={pop(t, 10, 6)} />
    </Cam>
    <Vignette id="p9s33" o={0.4} />
  </g>
);

// "I'm in love."
const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k34" blur={9} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.24} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 500, 3.2, { yaw: 0.1, look: 0.2, ...ARMS, headTilt: kf(t, [[0, 0], [18, -6]]) }), ...faceAt(t, [[0, 'neutral'], [4, 'happy']]) }} k={K} shadow={0} />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={pop(t, 4 + i * 3, 6) * 0.95} transform={`translate(0 ${-t * 2})`}><Heart2 x={560 + i * 170} y={300 + (i % 2) * 90} s={0.5 + (i % 3) * 0.12} /></g>)}
    </Cam>
    <Vignette id="p9s34" o={0.4} />
  </g>
);

// "She sighs."
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k35" />
    <Cam z={1.08 + 0.03 * clamp(t / len)} y={640}>
      <Hero look={DOC} pose={{ ...P(960, groundY(1.9, 1040), 1.9, { yaw: -0.05, look: 0, glasses: 1, ...sat, headTilt: kf(t, [[0, 0], [14, 7]]), tilt: kf(t, [[0, 0], [14, -2]]), squash: Math.sin(seg(t, 4, 18) * Math.PI) * 0.025 }), ...faceAt(t, [[0, 'neutral'], [6, 'tired']]) }} rimId="rimSoft" />
      <Puff x={1080} y={560} t={t} at={6} c="#F4F7F9" r={110} />
    </Cam>
    <Vignette id="p9s35" o={0.3} />
  </g>
);

// "Love isn't a medical condition." : heart is not a medical cross
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Clinic id="p9k36" blur={8} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.22} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Hero look={DOC} pose={{ ...close(700, 500, 3.2, { yaw: 0.2, look: 0.4, glasses: 1, ...sat, headTilt: Math.sin(t * 0.5) * 6 }), ...faceAt(t, [[0, 'tired'], [10, 'neutral']]) }} rimId="rimSoft" shadow={0} />
      <g opacity={pop(t, 10, 8)} transform="translate(1400 460)">
        <circle r={190} fill={CREAM} stroke={INK} strokeWidth={9} />
        <path d="M -40 -110 H 40 V -40 H 110 V 40 H 40 V 110 H -40 V 40 H -110 V -40 H -40 Z" fill="#D9534F" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <Heart x={0} y={-6} s={0.9} c="#F6B6C6" />
        <path d="M -150 -150 L 150 150" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M -150 -150 L 150 150" stroke="#D9534F" strokeWidth={10} strokeLinecap="round" />
      </g>
    </Cam>
    <Vignette id="p9s36" o={0.38} />
  </g>
);

// "Tell that to my heart," you say.
const S37: React.FC<ShotProps> = ({ t, len }) => {
  const b = 1 + Math.sin(t * 0.55) * 0.05;
  return (
    <g>
      <Clinic id="p9k37" />
      <Cam z={1.1 + 0.04 * clamp(t / len)} y={620}>
        <Pip pose={{ ...P(960, groundY(1.8, 1030), 1.8, { yaw: 0.05, look: 0.2, armL: { a: 14, b: -6 }, armR: { a: 60, b: 115 }, headTilt: kf(t, [[0, 0], [20, -5]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) }} k={K} wob={Math.sin(t * 0.55) * 0.03} />
        {[0, 1, 2].map((i) => <g key={i} opacity={pop(t, 6 + i * 6, 6) * 0.95} transform={`translate(0 ${-((t + i * 6) % 30) * 2})`}><Heart2 x={1260 + i * 80} y={620 - i * 80} s={0.46 * b} /></g>)}
      </Cam>
      <Vignette id="p9s37" o={0.3} />
    </g>
  );
};

// "She hands you a pamphlet."
const S38: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 2200], [14, 1100]], easeOut);
  return (
    <ClinicStage t={t} len={len} id="p9k38">
      <g>
        <rect x={x + 160} y={520} width={1100} height={230} rx={110} fill={DOC.jacket} stroke={INK} strokeWidth={8} />
        <circle cx={x + 120} cy={640} r={96} fill="#FFFFFF" stroke={INK} strokeWidth={8} />
        <Pamphlet x={x} y={600} s={1.25} rot={-8} />
      </g>
    </ClinicStage>
  );
};

// "You use it as a napkin."
const S39: React.FC<ShotProps> = ({ t, len }) => {
  const wipe = Math.sin(t * 0.9) * 28;
  return (
    <g>
      <Clinic id="p9k39" blur={9} />
      <rect width={1920} height={1080} fill="#14101E" opacity={0.26} />
      <Cam z={1 + 0.05 * clamp(t / len)}>
        <Pip pose={{ ...close(940, 470, 3.2, { yaw: 0, look: 0, ...ARMS, headTilt: 3 }), ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0} />
        <rect x={1080 + wipe} y={720} width={900} height={170} rx={80} fill="#C99A2E" stroke={INK} strokeWidth={8} transform={`rotate(-34 1500 800)`} />
        <Pamphlet x={960 + wipe} y={590} s={0.5} rot={-12 + wipe * 0.3} stain={seg(t, 4, 20)} />
        <circle cx={1010 + wipe} cy={640} r={50} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={700 + i * 150} cy={880 + (i % 2) * 40} r={7} fill="#E86A2E" opacity={0.7} />)}
      </Cam>
      <Vignette id="p9s39" o={0.4} />
    </g>
  );
};

// "Eight: the viral store guy."
const S40: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p9c"
    n="8"
    title="THE VIRAL STORE GUY"
    icons={(
      <g>
        <rect x={-70} y={-110} width={140} height={230} rx={22} fill="#22262E" stroke={INK} strokeWidth={7} />
        <rect x={-56} y={-92} width={112} height={190} rx={12} fill="#2E4A6A" />
        <path d="M -16 -34 L 28 -4 L -16 28 Z" fill={CREAM} />
        <Heart x={-170} y={20} s={0.55} /><Heart x={170} y={-20} s={0.55} /><Heart x={210} y={60} s={0.38} />
      </g>
    )}
  />
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20,
  S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40,
};
