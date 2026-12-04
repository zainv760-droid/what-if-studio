import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, FurPerson, IceIcon, BigWord, IceBoard, Shade, NAMap, naPt, Pin, SpearPoint, BonePoint, Helix, Mammoth, IceLion, BearWalk, Campfire, Thermo, Globe, Bison, Sloth, Dart, Mastodon, FONT } from '../../engine';

const INK = '#0A0812';
const Cam: React.FC<{ t: number; len: number; cx?: number; cy?: number; z: [number, number]; children: React.ReactNode }> = ({ t, len, cx = 960, cy = 600, z, children }) => (
  <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>{children}</g>
);
const Title: React.FC<{ t: number; text: string; sub?: string; y?: number; size?: number; color?: string }> = ({ t, text, sub, y = 140, size = 86, color }) => (
  <g>
    {t >= 0 ? <Shade y={sub ? y + 15 : y - 25} h={sub ? 240 : 190} o={0.7} /> : null}
    <Caption x={960} y={y} t={t} text={text} sub={sub} size={size} color={color} />
  </g>
);
const COATS = ['#8A5E3C', '#5E7A8A', '#9A6A50', '#6E6A4A'];

const Lens: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M 120 120 L 300 300" stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d="M 120 120 L 300 300" stroke="#8A5E3C" strokeWidth={46} strokeLinecap="round" />
    <circle cx={0} cy={0} r={150} fill="#CFE8F4" opacity={0.35} stroke={INK} strokeWidth={34} /><circle cx={0} cy={0} r={150} fill="none" stroke="#F6EFE3" strokeWidth={16} />
  </g>
);
const Germ: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = '#8FD16A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 12 + x) * 8})`}>
    {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <g key={i}><path d={`M ${Math.cos(a) * 42} ${Math.sin(a) * 42} L ${Math.cos(a) * 66} ${Math.sin(a) * 66}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={Math.cos(a) * 70} cy={Math.sin(a) * 70} r={9} fill={c} stroke={INK} strokeWidth={4} /></g>; })}
    <circle r={48} fill={c} stroke={INK} strokeWidth={9} /><circle cx={-15} cy={-8} r={7} fill={INK} /><circle cx={15} cy={-8} r={7} fill={INK} /><path d="M -14 14 q 14 10 28 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
const Bone: React.FC<{ x: number; y: number; s?: number; broke?: number; rot?: number }> = ({ x, y, s = 1, broke = 0, rot = 0 }) => {
  const b = clamp(broke);
  const half = (sgn: number) => (
    <g transform={`translate(${sgn * b * 40} ${b * 16 * sgn}) rotate(${sgn * b * 10})`}>
      <path d={`M ${sgn * 14} -50 L ${sgn * 360} -50 C ${sgn * 400} -120 ${sgn * 480} -80 ${sgn * 450} -22 C ${sgn * 500} 10 ${sgn * 420} 90 ${sgn * 360} 50 L ${sgn * 14} 50 L ${sgn * (14 + b * 24)} 20 L ${sgn * 14} 0 Z`} fill="#F4EAD2" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
    </g>
  );
  return <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>{half(-1)}{half(1)}</g>;
};
const Check: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 1 }) => {
  const u = clamp(a);
  return <g transform={`translate(${x} ${y}) scale(${s * backOut(u)})`} opacity={u > 0 ? 1 : 0}><circle r={170} fill="#173F60" stroke="#F6EFE3" strokeWidth={10} /><path d="M -90 10 L -30 80 L 100 -80" stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M -90 10 L -30 80 L 100 -80" stroke="#7BE08A" strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
/** A swaddled baby bundle lying on the ground (origin = bottom centre). `red` 0..1 covers it in ochre. */
const Baby: React.FC<{ x: number; y: number; s?: number; red?: number }> = ({ x, y, s = 1, red = 0 }) => {
  const r = clamp(red);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={6} rx={230} ry={24} fill="#000" opacity={0.28} />
      <path d="M -210 0 C -230 -110 -120 -150 -20 -140 C 90 -135 190 -100 200 0 Z" fill="#C9B48E" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -210 0 C -230 -110 -120 -150 -20 -140 C 90 -135 190 -100 200 0 Z" fill="#C0392B" opacity={0.85 * r} />
      <circle cx={-150} cy={-120} r={62} fill="#C98E68" stroke={INK} strokeWidth={9} />
      <circle cx={-150} cy={-120} r={62} fill="#C0392B" opacity={0.85 * r} />
      <path d="M -165 -126 q 8 -8 16 0 M -135 -126 q 8 -8 16 0" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
      <path d="M -60 -100 L 120 -80 M -50 -50 L 130 -40" stroke="#8A7556" strokeWidth={8} opacity={0.7} />
    </g>
  );
};
const Antler: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    {['M -180 80 C -120 0 -60 -60 40 -120 L 150 -140', 'M -60 -30 L -40 -140', 'M 30 -100 L 80 -190'].map((d, i) => <g key={i}><path d={d} stroke={INK} strokeWidth={46} strokeLinecap="round" fill="none" /><path d={d} stroke="#E8DCC0" strokeWidth={28} strokeLinecap="round" fill="none" /></g>)}
  </g>
);
const Ochre: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={190} ry={22} fill="#000" opacity={0.28} />
    <path d="M -170 0 L -130 -110 L -20 -170 L 110 -130 L 170 -30 L 120 0 Z" fill="#B5402B" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -130 -110 L -20 -60 L 110 -130 M -20 -60 L -40 0" stroke="#7E2A1B" strokeWidth={7} fill="none" strokeLinejoin="round" />
    <path d="M -80 -100 L -20 -140" stroke="#E9806A" strokeWidth={9} strokeLinecap="round" />
  </g>
);
const Chart: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <path d="M 480 880 L 480 300 M 480 880 L 1440 880" stroke="#F6EFE3" strokeWidth={10} strokeLinecap="round" />
    {[0.8, 0.55, 0.7, 0.35, 0.6].map((h, i) => {
      const u = easeOut(clamp((t - 4 - i * 3) / 14));
      return <rect key={i} x={540 + i * 170} y={880 - 520 * h * u} width={120} height={520 * h * u} fill="#6FA8D8" stroke={INK} strokeWidth={8} />;
    })}
  </g>
);
const Grave: React.FC<{ t: number; red?: number; baby?: boolean; tools?: number }> = ({ t, red = 0, baby = true, tools = 0 }) => (
  <g>
    {baby ? <Baby x={900} y={790} s={0.85} red={red} /> : null}
    {tools > 0 ? <g opacity={clamp(tools)}>
      <SpearPoint x={1120} y={700} s={0.3} rot={80} /><SpearPoint x={1230} y={720} s={0.26} rot={95} /><Antler x={1340} y={730} s={0.5} rot={-8} /><BonePoint x={1160} y={780} s={0.45} rot={-8} />
    </g> : null}
  </g>
);


const Modern: React.FC<{ x: number; y: number; s?: number; c?: string; skin?: string }> = ({ x, y, s = 1, c = '#4F8FD8', skin = '#B67A52' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={70} ry={12} fill="#000" opacity={0.25} />
    <rect x={-50} y={-250} width={100} height={170} rx={34} fill={c} stroke={INK} strokeWidth={8} />
    <rect x={-40} y={-90} width={34} height={90} rx={12} fill="#2E3A55" stroke={INK} strokeWidth={7} /><rect x={6} y={-90} width={34} height={90} rx={12} fill="#2E3A55" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={-300} r={50} fill={skin} stroke={INK} strokeWidth={8} /><path d="M -50 -310 C -40 -370 40 -370 50 -310 C 20 -334 -20 -334 -50 -310 Z" fill="#2A1A12" stroke={INK} strokeWidth={6} />
  </g>
);
const Heart: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <path transform={`translate(${x} ${y}) scale(${s * (1 + Math.sin(t / 5) * 0.06)})`} d="M 0 60 C -110 -10 -90 -90 -40 -90 C -15 -90 0 -70 0 -55 C 0 -70 15 -90 40 -90 C 90 -90 110 -10 0 60 Z" fill="#E0382E" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
);
const Skull: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M -110 10 C -130 -110 -40 -150 20 -150 C 100 -150 140 -80 120 10 C 110 40 90 50 80 80 L -60 80 C -70 50 -100 40 -110 10 Z" fill="#F4EAD2" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <ellipse cx={-35} cy={-20} rx={32} ry={38} fill={INK} /><ellipse cx={55} cy={-20} rx={32} ry={38} fill={INK} /><path d="M 10 20 L -4 56 L 24 56 Z" fill={INK} />
    <path d="M -40 80 L -40 56 M -10 80 L -10 60 M 20 80 L 20 60 M 50 80 L 50 56" stroke={INK} strokeWidth={8} />
  </g>
);
/** A dark cave interior. `wet` 0..1 fills the floor with water. Floor line y = 800. */
const Cave: React.FC<{ t: number; wet?: number; pit?: boolean; children?: React.ReactNode }> = ({ t, wet = 0, pit = false, children }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1900} fill="#0B0A12" />
    <path d="M -400 -400 L 2320 -400 L 2320 160 C 2000 300 1800 140 1500 260 C 1200 360 1000 200 700 300 C 400 380 200 220 -400 300 Z" fill="#2A2530" stroke={INK} strokeWidth={10} />
    <path d="M 300 150 L 330 330 L 370 160 M 900 230 L 940 400 L 990 240 M 1500 200 L 1530 360 L 1580 210" fill="#3A3342" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-400} y={800} width={2720} height={700} fill="#3A3140" stroke={INK} strokeWidth={10} />
    {[[200, 900, 90], [700, 960, 70], [1500, 920, 100], [1100, 1040, 60]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.3} fill="#2A2330" />)}
    {pit ? <ellipse cx={1300} cy={830} rx={230} ry={52} fill="#000" stroke={INK} strokeWidth={10} /> : null}
    {wet > 0 ? <g opacity={clamp(wet)}><rect x={-400} y={790} width={2720} height={700} fill="#1E5F86" opacity={0.85} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${100 + i * 400} ${860 + (i % 2) * 70} q 60 -16 120 0`} stroke="#8FD0F0" strokeWidth={6} fill="none" opacity={0.7} />)}</g> : null}
    {children}
    <radialGradient id="cvig"><stop offset="0.45" stopColor="#000" stopOpacity={0} /><stop offset="1" stopColor="#000" stopOpacity={0.7} /></radialGradient>
    <rect x={-400} y={-400} width={2720} height={1900} fill="url(#cvig)" />
  </g>
);

const Cards: React.FC<{ t: number; hi?: number }> = ({ t, hi = -1 }) => (
  <g>
    {[['KNOW', '#7BE08A'], ['THINK', '#FFE27A'], ['ARGUE', '#FF8A6A']].map(([w, c], i) => {
      const u = backOut(clamp((t - 2 - i * 5) / 10));
      const on = hi < 0 || hi === i;
      return (
        <g key={i} transform={`translate(${380 + i * 580} 620) scale(${u * (hi === i ? 1.12 : 1)})`} opacity={on ? 1 : 0.35}>
          <rect x={-240} y={-250} width={480} height={500} rx={44} fill="#173F60" stroke={c} strokeWidth={14} />
          <BigWord x={0} y={-80} text={String(i + 1)} size={230} color={c} />
          <BigWord x={0} y={150} text={w} size={110} color="#F6EFE3" />
        </g>
      );
    })}
  </g>
);
const Flower: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 20) * 3})`}>
    <path d="M 0 0 C 10 120 -10 220 0 330" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 0 0 C 10 120 -10 220 0 330" stroke="#4E8F4A" strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M 0 200 C 70 160 120 170 150 200 C 110 240 50 240 0 200 Z" fill="#4E8F4A" stroke={INK} strokeWidth={8} />
    {Array.from({ length: 8 }).map((_, i) => <ellipse key={i} cx={0} cy={-88} rx={36} ry={88} transform={`rotate(${i * 45})`} fill="#F6F2E8" stroke={INK} strokeWidth={8} />)}
    <circle r={50} fill="#F0C230" stroke={INK} strokeWidth={9} />
  </g>
);
const Bowl: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g><ellipse cx={x} cy={y} rx={400} ry={70} fill="#6A4A32" stroke={INK} strokeWidth={14} /><ellipse cx={x} cy={y - 20} rx={340} ry={46} fill="#2A1C12" stroke={INK} strokeWidth={8} /></g>
);
const Timeline: React.FC<{ t: number; hot?: number }> = ({ t, hot = 0 }) => (
  <g>
    <path d="M 200 600 L 1720 600" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M 200 600 L 1720 600" stroke="#F6EFE3" strokeWidth={22} strokeLinecap="round" />
    <rect x={1180} y={560} width={clamp(hot) * 400} height={80} rx={20} fill="#6FA8D8" stroke={INK} strokeWidth={10} />
    {[200, 700, 1200, 1720].map((x, i) => <path key={i} d={`M ${x} 570 L ${x} 630`} stroke={INK} strokeWidth={10} />)}
  </g>
);
/** The time machine: a brass box with a dial and a year window. Origin = centre. */
const Machine: React.FC<{ x: number; y: number; s?: number; t: number; year: string; red?: boolean }> = ({ x, y, s = 1, t, year, red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={520} ry={330} fill={red ? '#FF3B30' : '#8DF5E4'} opacity={0.16 + 0.05 * Math.sin(t / 6)} />
    <rect x={-360} y={-220} width={720} height={440} rx={54} fill="#B8863E" stroke={INK} strokeWidth={12} />
    <rect x={-310} y={-172} width={620} height={190} rx={24} fill="#0E2438" stroke={INK} strokeWidth={10} />
    <text y={-45} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={red ? '#FF6A5E' : '#8DF5E4'}>{year}</text>
    {[-200, 0, 200].map((dx, i) => (
      <g key={i} transform={`translate(${dx} 112) rotate(${t * (i + 2) * 3})`}>
        <circle r={62} fill="#E0B55C" stroke={INK} strokeWidth={10} />
        <path d="M 0 0 L 0 -48" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      </g>
    ))}
    <path d="M -250 -220 L -250 -300 M 250 -220 L 250 -300" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <circle cx={-250} cy={-312} r={24} fill="#FF6A3D" stroke={INK} strokeWidth={8} /><circle cx={250} cy={-312} r={24} fill="#8DF5E4" stroke={INK} strokeWidth={8} />
  </g>
);

const Calendar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-240} y={-230} width={480} height={460} rx={34} fill="#F6EFE3" stroke={INK} strokeWidth={12} />
    <rect x={-240} y={-230} width={480} height={110} rx={34} fill="#D8362B" stroke={INK} strokeWidth={12} />
    {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-200 + (i % 5) * 80} y={-90 + Math.floor(i / 5) * 76} width={56} height={46} rx={8} fill="#C9D8E4" />)}
  </g>
);
const Paper: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 10) * 3})`}>
    <path d="M -200 -140 L 200 -150 L 210 150 L -190 160 Z" fill="#E9DDBE" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <BigWord x={0} y={50} text="?" size={240} color="#B5402B" />
  </g>
);
const Crack: React.FC<{ a: number }> = ({ a }) => {
  const pts = [[960, 0], [900, 160], [1010, 300], [880, 470], [1000, 640], [900, 820], [980, 1080]];
  const n = Math.floor(clamp(a) * (pts.length - 1)), part = pts.slice(0, n + 1).map((p) => p.join(' ')).join(' L ');
  return <g opacity={a > 0 ? 1 : 0}><path d={`M ${part}`} stroke={INK} strokeWidth={30} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M ${part}`} stroke="#F6EFE3" strokeWidth={12} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>;
};
const Venn: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <circle cx={lerp(620, 780, easeOut(clamp(t / 24)))} cy={600} r={260} fill="#D8704F" opacity={0.75} stroke={INK} strokeWidth={10} />
    <circle cx={lerp(1300, 1140, easeOut(clamp(t / 24)))} cy={600} r={260} fill="#6FA8D8" opacity={0.75} stroke={INK} strokeWidth={10} />
    <FurPerson x={lerp(620, 780, easeOut(clamp(t / 24)))} y={760} s={0.5} t={t} spear />
    <Thermo x={lerp(1300, 1140, easeOut(clamp(t / 24)))} y={760} s={0.5} level={0.2} color="#6FA8D8" />
  </g>
);
// S1 (0.3): it happened within decades
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={640} text="WITHIN DECADES" size={190 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S2 (2.1): fast enough for someone's grandchildren
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19a" tone="dusk" snow={0.2} wallTop={430} trees>
      <FurPerson x={620} y={1020} s={0.85} t={t} coat="#8A6A50" /><FurPerson x={960} y={1030} s={0.7} t={t + 6} coat="#5E7A8A" /><FurPerson x={1260} y={1040} s={0.45} t={t + 12} coat="#9A6A50" flip />
    </IceScene></Cam>
    <Title t={t - 2} text="THEIR GRANDCHILDREN" size={110} />
  </g>
);
// S3 (4.0): to see a different world
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19b" tone="day" snow={0} wall={false} trees>
      <FurPerson x={960} y={1030} s={0.8} t={t} coat="#9A6A50" />
    </IceScene></Cam>
    <Title t={t - 2} text="A DIFFERENT WORLD" size={110} />
  </g>
);
// S4 (5.8): and around the same time
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={640} text="AT THE SAME TIME" size={150 * backOut(clamp(t / 10))} />
    </Cam>
  </g>
);
// S5 (7.4): many of the giant animals
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.08]}><IceScene t={t} id="p19c" tone="day" snow={0.15} wall={false} trees>
      <Mammoth x={520} y={1010} s={0.7} t={t} walk={0.3} /><Bison x={1130} y={1030} s={0.6} t={t} walk={0.3} flip /><Sloth x={1560} y={1030} s={0.6} t={t} flip />
    </IceScene></Cam>
    <Title t={t - 2} text="THE GIANT ANIMALS" size={110} />
  </g>
);
// S6 (9.0): disappeared
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const f = 1 - clamp((t - 4) / 20);
  return (
    <g>
      <Cam t={t} len={len} cy={700} z={[1.0, 1.08]}><IceScene t={t} id="p19d" tone="day" snow={0.15} wall={false} trees>
        <g opacity={f}><Mammoth x={520} y={1010} s={0.7} t={t} /><Bison x={1130} y={1030} s={0.6} t={t} flip /><Sloth x={1560} y={1030} s={0.6} t={t} flip /></g>
      </IceScene></Cam>
      <Title t={t - 1} text="DISAPPEARED" size={150} color="#FF8A6A" />
    </g>
  );
};
// S7 (9.9): if your family had spent generations around those animals
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19e" tone="dusk" snow={0.15} wallTop={430} trees>
      <Mammoth x={1380} y={1000} s={0.55} t={t} flip walk={0.2} />
      {[0, 1, 2].map((i) => <FurPerson key={i} x={460 + i * 240} y={1020 + (i % 2) * 20} s={[0.8, 0.6, 0.45][i]} t={t + i * 7} coat={COATS[i]} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="GENERATIONS WITH THEM" size={100} />
  </g>
);
// S8 (13.7): imagine what that meant
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="p19f" tone="dusk" snow={0.15} wall={false} trees>
      <FurPerson x={960} y={1030} s={0.8} t={t} coat="#9A6A50" />
    </IceScene></Cam>
    <Title t={t - 2} text="IMAGINE" size={150} />
  </g>
);
// S9 (15.3): and what they still argue about
export const S9: React.FC<ShotProps> = ({ t, len }) => (<g><Cam t={t} len={len} z={[1.0, 1.04]}><IceBoard t={t} snow={0.1} /><Cards t={t + 30} hi={2} /></Cam></g>);
// S10 (17.2): almost everything else
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={560} text="ALMOST" size={230 * backOut(clamp(t / 10))} color="#FF8A6A" />
      <BigWord x={960} y={800} text="EVERYTHING ELSE" size={150} />
    </Cam>
  </g>
);
// S11 (18.9): when the first people arrived
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19g" tone="storm" snow={0.6} wallTop={430} trees>
      {[0, 1, 2].map((i) => <FurPerson key={i} x={lerp(160, 560, easeOut(clamp(t / 40))) + i * 260} y={1020 + (i % 2) * 20} s={0.6} t={t + i * 7} walk={1} spear={i === 0} coat={COATS[i]} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="THE FIRST PEOPLE ARRIVED" size={90} />
  </g>
);
// S12 (20.7): which route they took
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const P = (lo: number, la: number) => naPt(lo, la);
  const coast = [P(-150, 62), P(-138, 56), P(-128, 50), P(-123, 43)], corr = [P(-140, 64), P(-122, 58), P(-112, 50), P(-108, 43)];
  const line = (pts: { x: number; y: number }[], c: string, a: number) => {
    const n = clamp(a) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(n)), f = n - i;
    const seg = pts.slice(0, i + 1).concat([{ x: lerp(pts[i].x, pts[i + 1].x, f), y: lerp(pts[i].y, pts[i + 1].y, f) }]);
    const d = 'M ' + seg.map((p) => `${p.x} ${p.y}`).join(' L ');
    return <g><path d={d} stroke={INK} strokeWidth={30} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke={c} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="4 30" /></g>;
  };
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><NAMap t={t} id="p19m" ice={1}>{line(coast, '#7BE08A', (t - 4) / 24)}{line(corr, '#FFE27A', (t - 10) / 24)}</NAMap></Cam>
      <Caption x={960} y={140} t={t - 2} text="WHICH ROUTE?" size={120} />
    </g>
  );
};
// S13 (22.2): whether people hunted the giants to extinction
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19h" tone="day" snow={0.1} wall={false} trees>
      <FurPerson x={420} y={1030} s={0.8} t={t} spear coat="#8A5E3C" /><Mammoth x={1330} y={1020} s={0.8} t={t} flip walk={0.2} />
    </IceScene></Cam>
    <Title t={t - 2} text="HUNTED TO EXTINCTION?" size={100} />
  </g>
);
// S14 (24.9): or the climate did it
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.4} />
      <Globe x={960} y={600} r={300} t={t} cold={clamp(t / 25)} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="OR THE CLIMATE?" size={110} color="#8FC4F0" />
  </g>
);
// S15 (26.2): or both
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={640} text="OR BOTH?" size={260 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S16 (27.1): most researchers lean toward some mix
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.1} /><Venn t={t} /></Cam>
    <Caption x={960} y={140} t={t - 2} text="MOST LEAN TOWARD A MIX" size={96} />
  </g>
);
// S17 (29.8): but nobody has a final answer
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={560} text="NO FINAL" size={230 * backOut(clamp(t / 10))} color="#FF8A6A" />
      <BigWord x={960} y={800} text="ANSWER" size={230} />
    </Cam>
  </g>
);
// S18 (31.8): so here's my answer
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={640} text="MY ANSWER" size={230 * backOut(clamp(t / 10))} color="#7BE08A" />
    </Cam>
  </g>
);
// S19 (33.3): the worst time to be human in Ice Age America
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><NAMap t={t} id="p19n" ice={1} /></Cam>
    <Title t={t - 2} text="THE WORST TIME TO BE HUMAN" sub="in Ice Age America" size={86} />
  </g>
);
// S20 (36.6): wasn't a date
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Calendar x={960} y={600} s={1.4 * backOut(clamp(t / 10))} />
      <Cross x={960} y={600} t={t - 8} s={3.4} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="NOT A DATE" size={120} />
  </g>
);
// S21 (37.6): it was two moments
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      {[0, 1].map((i) => <g key={i} transform={`translate(${720 + i * 480} 600) scale(${backOut(clamp((t - 4 - i * 8) / 10))})`}><circle r={200} fill="#173F60" stroke="#FFE27A" strokeWidth={12} /><BigWord x={0} y={90} text={String(i + 1)} size={260} color="#FFE27A" /></g>)}
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="TWO MOMENTS" size={120} />
  </g>
);
// S22 (39.0): the beginning
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.3} />
      <BigWord x={960} y={640} text="THE BEGINNING" size={200 * backOut(clamp(t / 10))} color="#7BE08A" />
    </Cam>
  </g>
);
// S23 (39.9): when the first people walked in with no map
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19i" tone="storm" snow={0.6} wallTop={430} trees>
      <FurPerson x={lerp(200, 800, easeOut(clamp(t / 60)))} y={1030} s={0.8} t={t} walk={1} spear coat="#8A5E3C" />
      <Paper x={1350} y={560} s={1.2} t={t} />
    </IceScene></Cam>
    <Title t={t - 2} text="NO MAP" size={150} color="#FFE27A" />
  </g>
);
// S24 (42.5): and the end
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.3} />
      <BigWord x={960} y={640} text="THE END" size={260 * backOut(clamp(t / 10))} color="#FF8A6A" />
    </Cam>
  </g>
);
// S25 (43.5): when the world they had learned to live in
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p19j" tone="dusk" snow={0.2} wallTop={430} trees>
      <Campfire x={960} y={970} s={0.75} t={t} id="p19cf" />
      {[0, 1, 2, 3].map((i) => <FurPerson key={i} x={[520, 720, 1220, 1420][i]} y={1020 + (i % 2) * 20} s={0.62} t={t + i * 6} coat={COATS[i]} flip={i > 1} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="THE WORLD THEY KNEW" size={100} />
  </g>
);
// S26 (45.5): began to fall apart
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={`translate(${Math.sin(t * 1.7) * 6 * clamp((t - 4) / 6)} 0)`}>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p19k" tone="storm" snow={0.5} wallTop={430} trees dim={clamp(t / 40) * 0.35}>
        {[0, 1].map((i) => <FurPerson key={i} x={760 + i * 300} y={1030} s={0.6} t={t + i * 5} scared={0.8} coat={COATS[i]} />)}
      </IceScene></Cam>
    </g>
    <Crack a={(t - 4) / 16} />
    <Title t={t - 2} text="FALLING APART" size={130} color="#FF8A6A" />
  </g>
);
// S27 (46.8): in between
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <path d="M 260 600 L 1660 600" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M 260 600 L 1660 600" stroke="#F6EFE3" strokeWidth={22} strokeLinecap="round" />
      <circle cx={260} cy={600} r={46} fill="#7BE08A" stroke={INK} strokeWidth={10} /><circle cx={1660} cy={600} r={46} fill="#FF8A6A" stroke={INK} strokeWidth={10} />
      <rect x={340} y={560} width={clamp((t - 4) / 16) * 1240} height={80} rx={20} fill="#FFE27A" stroke={INK} strokeWidth={10} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="IN BETWEEN" size={130} />
  </g>
);
// S28 (47.8): they weren't just suffering
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.3} />
      <BigWord x={960} y={640} text="SUFFERING" size={220} color="#8FC4F0" />
      <Cross x={960} y={650} t={t - 10} s={1.5} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="NOT JUST" size={110} />
  </g>
);
// S29 (49.3): they were living
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p19l" tone="dusk" snow={0.15} wallTop={430} trees>
      <Campfire x={960} y={970} s={0.8} t={t} id="p19cg" />
      <FurPerson x={640} y={1020} s={0.75} t={t} coat="#8A5E3C" /><FurPerson x={820} y={1030} s={0.45} t={t + 8} coat="#5E7A8A" /><FurPerson x={1300} y={1020} s={0.7} t={t + 4} flip coat="#9A6A50" />
      <Heart x={960} y={520} s={1.1 * backOut(clamp((t - 6) / 10))} t={t} />
    </IceScene></Cam>
    <Title t={t - 2} text="THEY WERE LIVING" size={110} color="#7BE08A" />
  </g>
);
// S30 (50.4): now let's go back to that time machine
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.2} />
      <Machine x={960} y={600} s={1.0} t={t} year="????" />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="BACK TO THE TIME MACHINE" size={90} />
  </g>
);
// S31 (52.6): you wouldn't choose this time
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.06, 1.14]}><IceScene t={t} id="p19m2" tone="night" snow={0.6} dim={0.5} />
      <Machine x={960} y={560} s={1.05} t={0} year="20,000 BP" red />
    </Cam>
    <Cross x={960} y={680} t={t - 8} s={1.5} />
    <Caption x={960} y={975} t={t - 4} text="YOU WOULDN'T CHOOSE THIS" size={80} color="#FFE27A" />
  </g>
);
// S32 (54.3): I wouldn't either
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.14, 1.2]}><IceScene t={t} id="p19n2" tone="night" snow={0.6} dim={0.55} />
      <Machine x={960} y={560} s={1.05} t={0} year="20,000 BP" red />
    </Cam>
    <Caption x={960} y={975} t={t - 2} text="NEITHER WOULD I" size={90} color="#FFE27A" />
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={clamp((t - (len - 30)) / 30) * 0.7} />
  </g>
);
