import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, FurPerson, IceIcon, BigWord, IceBoard, Shade, NAMap, naPt, Pin, SpearPoint, BonePoint, Helix, Mammoth, IceLion, BearWalk, Campfire, Thermo, Globe, Bison, Sloth, Dart } from '../../engine';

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
// S1 (0.3): so let's answer the question
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={640} text="THE ANSWER" size={230 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S2 (2.1): what was the worst part of being human
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p18a" tone="storm" snow={0.5} wallTop={430} trees>
      <FurPerson x={960} y={1030} s={0.9} t={t} coat="#9A6A50" />
    </IceScene></Cam>
    <Title t={t - 2} text="THE WORST PART OF BEING HUMAN?" size={80} />
  </g>
);
// S3 (4.1): in Ice Age America
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><NAMap t={t} id="p18m" ice={1} /></Cam>
    <Caption x={960} y={140} t={t - 2} text="ICE AGE AMERICA" size={110} />
  </g>
);
// S4 (5.9): I'll give you the answer
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={640} text="ANSWER" size={260 * backOut(clamp(t / 10))} color="#7BE08A" />
    </Cam>
  </g>
);
// S5 (7.1): in three parts
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${560 + i * 400} 600) scale(${backOut(clamp((t - 2 - i * 5) / 10))})`}><circle r={150} fill="#173F60" stroke="#F6EFE3" strokeWidth={10} /><BigWord x={0} y={70} text={String(i + 1)} size={210} color="#FFE27A" /></g>)}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="IN THREE PARTS" size={110} />
  </g>
);
// S6 (8.1): what we know
export const S6: React.FC<ShotProps> = ({ t, len }) => (<g><Cam t={t} len={len} z={[1.0, 1.04]}><IceBoard t={t} snow={0.1} /><Cards t={t} hi={0} /></Cam></g>);
// S7 (8.9): what scientists think
export const S7: React.FC<ShotProps> = ({ t, len }) => (<g><Cam t={t} len={len} z={[1.0, 1.04]}><IceBoard t={t} snow={0.1} /><Cards t={t + 30} hi={1} /></Cam></g>);
// S8 (10.4): and what they still argue about
export const S8: React.FC<ShotProps> = ({ t, len }) => (<g><Cam t={t} len={len} z={[1.0, 1.04]}><IceBoard t={t} snow={0.1} /><Cards t={t + 30} hi={2} /></Cam></g>);
// S9 (12.3): what we know
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Check x={960} y={560} s={1.2} a={t / 10} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="WHAT WE KNOW" size={120} color="#7BE08A" />
  </g>
);
// S10 (13.3): it was cold
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.5} />
      <Thermo x={960} y={800} s={0.85} level={lerp(0.7, 0.12, easeOut(clamp(t / 20)))} color="#6FA8D8" />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="IT WAS COLD" size={130} color="#8FC4F0" />
  </g>
);
// S11 (14.5): the land was full of giant animals
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.08]}><IceScene t={t} id="p18b" tone="day" snow={0.2} wallTop={430} trees>
      <Mammoth x={560} y={1010} s={0.7} t={t} walk={0.3} />
      <Bison x={1200} y={1030} s={0.62} t={t} walk={0.3} flip />
      <Sloth x={1560} y={1030} s={0.6} t={t} flip />
    </IceScene></Cam>
    <Title t={t - 2} text="FULL OF GIANT ANIMALS" size={100} />
  </g>
);
// S12 (17.0): some of them dangerous
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p18c" tone="dusk" snow={0.2} wallTop={430} trees>
      <IceLion x={lerp(500, 700, easeOut(clamp(t / 40)))} y={1030} s={0.8} t={t} walk={0.6} />
      <BearWalk x={1300} y={1040} s={0.8} t={t} walk={0.6} flip hump legs={1.4} />
    </IceScene></Cam>
    <Title t={t - 2} text="SOME DANGEROUS" size={120} color="#FF8A6A" />
  </g>
);
// S13 (18.5): and people were here
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p18d" tone="dusk" snow={0.2} wallTop={430} trees>
      <Campfire x={960} y={970} s={0.75} t={t} id="p18cf" />
      {[0, 1, 2, 3].map((i) => <FurPerson key={i} x={[520, 720, 1220, 1420][i]} y={1020 + (i % 2) * 20} s={0.62} t={t + i * 6} coat={COATS[i]} flip={i > 1} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="PEOPLE WERE HERE" size={110} />
  </g>
);
// S14 (19.8): making tools
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <SpearPoint x={640} y={560} s={0.8 * backOut(clamp(t / 10))} rot={-8} />
      <BonePoint x={1320} y={600} s={1.4 * backOut(clamp((t - 6) / 10))} rot={-12} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="MAKING TOOLS" size={120} />
  </g>
);
// S15 (20.9): caring for their children
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p18e" tone="dusk" snow={0.2} wallTop={430} trees>
      <FurPerson x={760} y={1020} s={0.95} t={t} coat="#8A5E3C" />
      <FurPerson x={1010} y={1030} s={0.5} t={t + 8} coat="#5E7A8A" flip />
      <Heart x={900} y={lerp(640, 600, easeOut(clamp(t / 30)))} s={1.2 * backOut(clamp((t - 6) / 10))} t={t} />
    </IceScene></Cam>
    <Title t={t - 2} text="CARING FOR CHILDREN" size={100} />
  </g>
);
// S16 (22.3): and hunting big animals
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p18f" tone="day" snow={0.2} wallTop={430} trees>
      <FurPerson x={420} y={1030} s={0.8} t={t} spear coat="#8A5E3C" />
      <Mammoth x={1350} y={1020} s={0.8} t={t} flip walk={0.2} />
    </IceScene></Cam>
    <Title t={t - 2} text="HUNTING BIG ANIMALS" size={100} />
  </g>
);
// S17 (24.0): what scientists think
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Lens x={780} y={500} s={1.3} rot={-6} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="WHAT SCIENTISTS THINK" size={100} color="#FFE27A" />
  </g>
);
// S18 (25.6): the biggest killers were ordinary ones
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={560} text="BIGGEST KILLERS" size={170} />
      <BigWord x={960} y={780} text="ORDINARY ONES" size={170 * backOut(clamp((t - 12) / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S19 (28.3): infection
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <Germ x={960} y={620} s={2.6 * backOut(clamp(t / 8))} t={t} />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="INFECTION" size={140} color="#9AE06A" />
  </g>
);
// S20 (29.3): injury
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <Bone x={960} y={620} s={1.3} broke={(t - 5) / 6} />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="INJURY" size={150} color="#FF8A6A" />
  </g>
);
// S21 (30.1): hunger
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} /><Bowl x={960} y={720} /></Cam>
    <Caption x={960} y={150} t={t - 1} text="HUNGER" size={150} color="#FFC93C" />
  </g>
);
// S22 (30.8): and that there was one stretch
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} /><Timeline t={t} hot={(t - 14) / 16} /></Cam>
    <Caption x={960} y={150} t={t - 2} text="ONE STRETCH" size={130} />
  </g>
);
// S23 (32.9): that may have been the hardest of all
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.2} />
      <BigWord x={960} y={560} text="HARDEST" size={260 * backOut(clamp(t / 10))} color="#FF6A4A" />
      <BigWord x={960} y={780} text="OF ALL" size={170} />
    </Cam>
  </g>
);
// S24 (35.0): around twelve thousand nine hundred years ago
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.25} />
      <BigWord x={960} y={560} text="12,900" size={320 * backOut(clamp(t / 10))} color="#FFE27A" />
      <BigWord x={960} y={780} text="YEARS AGO" size={150} />
    </Cam>
  </g>
);
// S25 (37.7): after the world had started to warm
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.05} />
      <Thermo x={620} y={800} s={0.8} level={lerp(0.2, 0.7, easeOut(clamp(t / 40)))} color="#FF8A3D" />
      <Globe x={1300} y={560} r={300} t={t} cold={lerp(0.8, 0.1, easeOut(clamp(t / 40)))} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="THE WORLD WARMS" size={110} color="#FF9A5A" />
  </g>
);
// S26 (39.8): the climate suddenly slammed back
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.3} />
      <Thermo x={960} y={800} s={0.85} level={lerp(0.7, 0.08, easeOut(clamp((t - 4) / 14)))} color={t > 10 ? '#6FA8D8' : '#FF8A3D'} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="SLAMMED BACK" size={130} color="#8FC4F0" />
  </g>
);
// S27 (41.8): into deep cold
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.4} />
      <Globe x={960} y={600} r={330} t={t} cold={clamp(0.3 + t / 25)} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="DEEP COLD" size={140} color="#8FC4F0" />
  </g>
);
// S28 (43.4): for more than a thousand years
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.4} />
      <BigWord x={960} y={560} text="1,000+" size={320 * backOut(clamp(t / 10))} color="#FFE27A" />
      <BigWord x={960} y={780} text="YEARS" size={170} />
    </Cam>
  </g>
);
// S29 (45.2): scientists call this
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.2} />
      <BigWord x={960} y={720} text="?" size={480 * backOut(clamp(t / 10))} color="#8FC4F0" />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="SCIENTISTS CALL THIS" size={100} />
  </g>
);
// S30 (46.4): the Younger Dryas
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.3} />
      <BigWord x={960} y={540} text="THE YOUNGER" size={200 * backOut(clamp(t / 10))} />
      <BigWord x={960} y={780} text="DRYAS" size={260} color="#8FE0F0" />
    </Cam>
  </g>
);
// S31 (48.2): named after a small arctic flower
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.1]}><IceBoard t={t} snow={0.3} />
      <Flower x={960} y={520} s={1.3 * backOut(clamp(t / 12))} t={t} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="A SMALL ARCTIC FLOWER" size={100} />
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={clamp((t - (len - 30)) / 30) * 0.5} />
  </g>
);
