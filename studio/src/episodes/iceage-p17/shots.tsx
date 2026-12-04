import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, FurPerson, IceIcon, BigWord, IceBoard, Shade, NAMap, naPt, Pin, SpearPoint, BonePoint, Helix, Mammoth, IceLion, BearWalk, Campfire } from '../../engine';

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
// S1 (0.2): his DNA shows
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.1} />
      <Helix x={960} y={600} w={1300} a={150} t={t} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="HIS DNA" size={130} color="#8FE0F0" />
  </g>
);
// S2 (1.0): he is related to
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Baby x={600} y={780} s={0.8} />
      <path d={`M 800 560 L ${800 + 320 * easeOut(clamp((t - 4) / 20))} 560`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M 800 560 L ${800 + 320 * easeOut(clamp((t - 4) / 20))} 560`} stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" strokeDasharray="4 26" />
      <Modern x={1400} y={820} s={1.4} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="RELATED TO" size={120} />
  </g>
);
// S3 (2.6): many Native Americans
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><NAMap t={t} id="p17a" ice={0}>
      {[[-120, 55], [-105, 40], [-98, 48], [-84, 36], [-72, 44], [-110, 34], [-100, 25]].map(([lo, la], i) => { const p = naPt(lo, la); return <Pin key={i} x={p.x} y={p.y} t={t + i * 5} s={0.4 * backOut(clamp((t - 4 - i * 3) / 8))} />; })}
    </NAMap></Cam>
    <Caption x={960} y={140} t={t - 2} text="MANY NATIVE AMERICANS" size={90} />
  </g>
);
// S4 (4.1): alive today
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.05} />
      {['#4F8FD8', '#D8704F', '#6FBF73', '#C9A23A', '#9A6AC8'].map((c, i) => <Modern key={i} x={300 + i * 330} y={880} s={1.15 * backOut(clamp((t - 3 - i * 3) / 10))} c={c} skin={['#B67A52', '#9A6A48', '#C48A60', '#A87050', '#B07A58'][i]} />)}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="ALIVE TODAY" size={130} color="#7BE08A" />
  </g>
);
// S5 (5.2): that grave tells you more about this era
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.0, 1.1]}><IceScene t={t} id="p17b" tone="dusk" snow={0.2} wallTop={470} trees wall={false}>
      <path d="M 700 1010 C 820 900 1060 900 1220 1010 Z" fill="#8A6A4C" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    </IceScene></Cam>
    <Title t={t - 2} text="THAT GRAVE" sub="tells you more about this era" size={110} />
  </g>
);
// S6 (6.5): than any list of monsters
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      {(['lion', 'bear', 'mammoth'] as const).map((k, i) => <IceIcon key={k} kind={k} x={540 + i * 420} y={600} r={150 * backOut(clamp((t - 2 - i * 5) / 10))} />)}
      <Cross x={960} y={600} t={t - 16} s={3.2} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="ANY LIST OF MONSTERS" size={96} />
  </g>
);
// S7 (7.6): these people weren't brutes
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p17c" tone="day" snow={0.2} wallTop={430} trees>
      {[0, 1, 2].map((i) => <FurPerson key={i} x={620 + i * 340} y={1010 + (i % 2) * 20} s={0.7} t={t + i * 7} coat={COATS[i]} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="NOT BRUTES" size={130} color="#FFE27A" />
  </g>
);
// S8 (9.4): they loved their children
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p17d" tone="dusk" snow={0.2} wallTop={430} trees>
      <FurPerson x={760} y={1020} s={0.95} t={t} coat="#8A5E3C" />
      <FurPerson x={1010} y={1030} s={0.5} t={t + 8} coat="#5E7A8A" flip />
      <Heart x={900} y={lerp(640, 600, easeOut(clamp(t / 30)))} s={1.2 * backOut(clamp((t - 8) / 10))} t={t} />
    </IceScene></Cam>
    <Title t={t - 2} text="THEY LOVED THEIR CHILDREN" size={86} />
  </g>
);
// S9 (11.1): they held funerals
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.0, 1.1]}><IceScene t={t} id="p17e" tone="dusk" snow={0.2} wallTop={470} trees wall={false} dim={0.1}>
      <path d="M 760 1010 C 880 930 1060 930 1180 1010 Z" fill="#8A6A4C" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => <FurPerson key={i} x={[420, 600, 1380, 1560][i]} y={1020 + (i % 2) * 20} s={0.7} t={t + i * 6} coat={COATS[i]} flip={i < 2} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="THEY HELD FUNERALS" size={110} />
  </g>
);
// S10 (12.6): and the grave of a one-year-old
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.1} />
      <Baby x={960} y={780} s={1.15} red={1} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="A ONE-YEAR-OLD" size={110} color="#FF8A6A" />
  </g>
);
// S11 (14.6): tells us what
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={720} text="?" size={520 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="TELLS US WHAT" size={110} />
  </g>
);
// S12 (16.0): the real danger of the time was
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={560} text="THE REAL" size={170} color="#F6EFE3" />
      <BigWord x={960} y={780} text="DANGER" size={230 * backOut(clamp((t - 6) / 10))} color="#FF6A4A" />
    </Cam>
  </g>
);
// S13 (18.5): small
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <BigWord x={960} y={640} text="SMALL" size={300 * backOut(clamp(t / 8))} color="#8FC4F0" />
    </Cam>
  </g>
);
// S14 (19.3): ordinary
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <BigWord x={960} y={640} text="ORDINARY" size={250 * backOut(clamp(t / 8))} color="#F6EFE3" />
    </Cam>
  </g>
);
// S15 (20.1): loss
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <BigWord x={960} y={640} text="LOSS" size={340 * backOut(clamp(t / 8))} color="#FF8A6A" />
    </Cam>
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={clamp((t - (len - 14)) / 14) * 0.6} />
  </g>
);
// S16 (20.7): here's another one
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={640} text="ANOTHER ONE" size={190 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S17 (21.9): in Mexico
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const p = naPt(-87.5, 20.5);
  return (
    <g>
      <Cam t={t} len={len} cx={p.x} cy={p.y - 60} z={[1.0, 1.5]}><NAMap t={t} id="p17m" ice={1}>
        <Pin x={p.x} y={p.y} t={t} s={0.9 * backOut(clamp((t - 6) / 8))} />
      </NAMap></Cam>
      <Caption x={960} y={150} t={t - 2} text="MEXICO" size={140} />
    </g>
  );
};
// S18 (23.1): in a flooded cave
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><Cave t={t} wet={1} /></Cam>
    <Caption x={960} y={150} t={t - 2} text="A FLOODED CAVE" size={120} color="#8FD0F0" />
  </g>
);
// S19 (24.1): called Hoyo Negro (photo slot)
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p17" id="hoyo-negro" kind="image" want="Photo of the Hoyo Negro pit in the Sac Actun cave system, Mexico (divers with lights over the dark pit, or the Naia skeleton in the cave)" search="Hoyo Negro Naia skeleton cave Mexico divers" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.1]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 2} text="HOYO NEGRO" size={120} color="#FFE27A" />
  </g>
);
// S20 (25.3): which means Black Hole
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <circle cx={960} cy={620} r={260 * backOut(clamp(t / 12))} fill="#000" stroke="#F6EFE3" strokeWidth={10} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="BLACK HOLE" size={140} />
  </g>
);
// S21 (26.7): scientists found the skeleton
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.1]}><Cave t={t} pit>
      <Skull x={900} y={900} s={0.9} rot={-10} /><Bone x={1250} y={1000} s={0.6} rot={-14} /><Bone x={620} y={1010} s={0.5} rot={12} />
    </Cave></Cam>
    <Caption x={960} y={150} t={t - 2} text="THEY FOUND A SKELETON" size={96} />
  </g>
);
// S22 (28.5): of a teenage girl
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p17f" tone="day" snow={0.1} wallTop={430} trees>
      <FurPerson x={960} y={1030} s={0.82} t={t} coat="#9A6A50" />
    </IceScene></Cam>
    <Title t={t - 2} text="A TEENAGE GIRL" size={120} />
  </g>
);
// S23 (29.4): they named Naia
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={640} text="NAIA" size={380 * backOut(clamp(t / 10))} color="#F6EFE3" />
    </Cam>
  </g>
);
// S24 (30.6): she lived around twelve to thirteen thousand years ago
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.25} />
      <BigWord x={960} y={560} text="12–13,000" size={260 * backOut(clamp(t / 10))} color="#FFE27A" />
      <BigWord x={960} y={780} text="YEARS AGO" size={140} />
    </Cam>
  </g>
);
// S25 (34.6): back then the cave was dry
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><Cave t={t} wet={1 - clamp((t - 6) / 24)} /></Cam>
    <Caption x={960} y={150} t={t - 2} text="THE CAVE WAS DRY" size={110} color="#FFC93C" />
  </g>
);
// S26 (36.7): looking for water
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.08]}><Cave t={t} pit>
      <FurPerson x={lerp(300, 760, easeOut(clamp(t / 60)))} y={930} s={0.8} t={t} walk={1} coat="#9A6A50" />
      <path transform={`translate(1500 ${520 + Math.sin(t / 8) * 10}) scale(2)`} d="M 0 -30 C 20 0 26 18 0 24 C -26 18 -20 0 0 -30 Z" fill="#8FD0F0" stroke={INK} strokeWidth={6} />
    </Cave></Cam>
    <Caption x={960} y={150} t={t - 2} text="LOOKING FOR WATER" size={100} color="#8FD0F0" />
  </g>
);
// S27 (39.3): and fell into a deep pit
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const f = clamp((t - 14) / 22);
  return (
    <g>
      <Cam t={t} len={len} cy={700} z={[1.0, 1.1]}><Cave t={t} pit>
        <g opacity={1 - f}><FurPerson x={lerp(1000, 1300, easeOut(clamp(t / 16)))} y={930 + f * f * 330} s={0.8 * (1 - f * 0.5)} t={t} coat="#9A6A50" scared={f} /></g>
      </Cave></Cam>
      <Caption x={960} y={150} t={t - 2} text="A DEEP PIT" size={140} color="#FF8A6A" />
    </g>
  );
};
// S28 (41.6): that's it
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" />
    <BigWord x={960} y={600} text="THAT'S IT." size={230 * backOut(clamp(t / 8))} color="#F6EFE3" />
  </g>
);
// S29 (42.4): no bear
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.05} />
      <IceIcon kind="bear" x={960} y={600} r={230} />
      <Cross x={1180} y={760} t={t - 6} s={1.6} />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="NO BEAR" size={140} />
  </g>
);
// S30 (43.3): no lion
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.05} />
      <IceIcon kind="lion" x={960} y={600} r={230} />
      <Cross x={1180} y={760} t={t - 6} s={1.6} />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="NO LION" size={140} />
  </g>
);
// S31 (44.3): just one wrong step in the dark
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.12]}><Cave t={t} pit>
      <FurPerson x={lerp(760, 960, easeOut(clamp(t / 40)))} y={930} s={0.8} t={t} walk={0.6} coat="#9A6A50" />
    </Cave></Cam>
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={0.25} />
    <Caption x={960} y={150} t={t - 2} text="ONE WRONG STEP" size={120} color="#FF8A6A" />
  </g>
);
// S32 (46.5): that's the quiet truth about this era
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.0, 1.1]}><IceScene t={t} id="p17g" tone="night" snow={0.3} wallTop={470} trees wall={false}>
      <Campfire x={960} y={1000} s={0.7} t={t} id="p17cf" />
    </IceScene></Cam>
    <Title t={t - 2} text="THE QUIET TRUTH" size={120} />
  </g>
);
// S33 (48.8): the danger wasn't one giant monster
export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.08]}><IceScene t={t} id="p17h" tone="day" snow={0.2} wallTop={430} trees>
      <Mammoth x={960} y={1030} s={0.8} t={t} walk={0.3} />
    </IceScene></Cam>
    <Cross x={960} y={300} t={t - 18} s={1.8} />
    <Title t={t - 2} text="NOT ONE GIANT MONSTER" size={90} />
  </g>
);
// S34 (51.6): a world where every small mistake
export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.1} />
      <path d="M 200 560 L 1720 560" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M 200 560 L 1720 560" stroke="#C9A870" strokeWidth={12} strokeLinecap="round" />
      <FurPerson x={lerp(500, 1000, easeOut(clamp(t / 40)))} y={560} s={0.6} t={t} walk={0.7} coat="#9A6A50" />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="EVERY SMALL MISTAKE" size={110} />
  </g>
);
// S35 (54.0): had no safety net
export const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={560} text="NO" size={260 * backOut(clamp(t / 8))} color="#FF6A4A" />
      <BigWord x={960} y={800} text="SAFETY NET" size={200} />
    </Cam>
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={clamp((t - (len - 36)) / 36) * 0.5} />
  </g>
);
