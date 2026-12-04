import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Caption, Cross,
  IceScene, FurPerson, IceIcon, BigWord, IceBoard, Shade, Pin, SpearPoint, BonePoint, Helix, Mammoth, IceLion, BearUp, BearWalk, Campfire, Thermo, Bison, Sloth, Mastodon, Smilodon, Wolf, Hand, Plant, BeringMap, berPt, FONT } from '../../engine';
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
const Calendar: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-240} y={-230} width={480} height={460} rx={34} fill="#F6EFE3" stroke={INK} strokeWidth={12} />
    <rect x={-240} y={-230} width={480} height={110} rx={34} fill="#D8362B" stroke={INK} strokeWidth={12} />
    {Array.from({ length: 20 }).map((_, i) => <rect key={i} x={-200 + (i % 5) * 80} y={-90 + Math.floor(i / 5) * 76} width={56} height={46} rx={8} fill="#C9D8E4" />)}
  </g>
);
const Crack: React.FC<{ x: number; y: number; a: number; s?: number }> = ({ x, y, a, s = 1 }) => {
  const pts = [[-260, 0], [-170, 24], [-90, -10], [-10, 30], [80, -8], [170, 26], [260, 0]];
  const n = Math.floor(clamp(a) * (pts.length - 1)), part = pts.slice(0, n + 1).map((p) => p.join(' ')).join(' L ');
  return <g transform={`translate(${x} ${y}) scale(${s})`} opacity={a > 0 ? 1 : 0}><path d={`M ${part}`} stroke={INK} strokeWidth={16} fill="none" strokeLinejoin="round" strokeLinecap="round" /><path d={`M ${part}`} stroke="#EAF6FF" strokeWidth={6} fill="none" strokeLinejoin="round" strokeLinecap="round" /></g>;
};
const Q: React.FC<{ x: number; y: number; t: number; size?: number; color?: string }> = ({ x, y, t, size = 150, color = '#FFE27A' }) => (
  <BigWord x={x} y={y + Math.sin(t / 8 + x) * 8} text="?" size={size * backOut(clamp(t / 8))} color={color} />
);
const Family: React.FC<{ t: number; x?: number; s?: number }> = ({ t, x = 960, s = 1 }) => (
  <g>
    <FurPerson x={x - 330 * s} y={1020} s={0.8 * s} t={t} coat="#8A5E3C" /><FurPerson x={x - 150 * s} y={1030} s={0.42 * s} t={t + 6} coat="#5E7A8A" />
    <FurPerson x={x + 190 * s} y={1030} s={0.46 * s} t={t + 10} coat="#9A6A50" flip /><FurPerson x={x + 360 * s} y={1020} s={0.78 * s} t={t + 4} coat="#6E6A4A" flip />
  </g>
);

// S1 (0.3): you'd last about a week
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.15} />
      <g transform="translate(960 650) scale(1.5)">
        <Calendar x={0} y={0} s={1} />
        {Array.from({ length: 7 }).map((_, i) => <Cross key={i} x={-160 + (i % 5) * 80} y={-67 + Math.floor(i / 5) * 76} t={t - 4 - i * 3.5} s={0.3} />)}
      </g>
    </Cam>
    <Caption x={960} y={140} t={t - 1} text="ABOUT A WEEK" size={120} color="#FFE27A" />
  </g>
);
// S2 (1.9): you wouldn't know which plants to eat
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.06]}><IceScene t={t} id="p20a" tone="day" snow={0.1} wall={false} trees={false}>
      <Plant kind="cattail" x={480} y={980} s={0.9} t={t} /><Plant kind="berries" x={960} y={990} s={0.9} t={t} /><Plant kind="root" x={1440} y={990} s={0.9} t={t} />
      <Q x={480} y={470} t={t - 6} /><Q x={960} y={470} t={t - 12} /><Q x={1440} y={470} t={t - 18} />
    </IceScene></Cam>
    <Title t={t - 1} text="WHICH PLANTS?" size={110} />
  </g>
);
// S3 (3.7): which animals to avoid
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20b" tone="day" snow={0.1} wall={false} trees>
      <BearUp x={380} y={1000} s={0.75} t={t} /><IceLion x={900} y={1020} s={0.65} t={t} walk={0.2} /><Mammoth x={1600} y={1010} s={0.55} t={t} flip walk={0.2} />
    </IceScene></Cam>
    <Title t={t - 1} text="WHICH ANIMALS TO AVOID?" size={96} />
  </g>
);
// S4 (5.3): where the safe ground was
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.08]}><IceScene t={t} id="p20c" tone="day" snow={0.1} wall={false} trees>
      {[520, 1400].map((x, i) => <g key={i}><ellipse cx={x} cy={990} rx={250} ry={38} fill="#CFE8F4" stroke={INK} strokeWidth={8} /><Crack x={x} y={990} a={(t - 4 - i * 6) / 14} s={0.9} /></g>)}
      <FurPerson x={960} y={1030} s={0.8} t={t} coat="#9A6A50" />
      <Q x={960} y={470} t={t - 6} color="#FF8A6A" />
    </IceScene></Cam>
    <Title t={t - 1} text="WHERE IS SAFE GROUND?" size={96} />
  </g>
);
// S5 (7.0): or how to keep a fire alive in the wind
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="p20d" tone="storm" snow={0.7} wind={1} wallTop={430} trees>
      <Campfire x={960} y={980} s={lerp(0.85, 0.4, clamp(t / len))} t={t} id="p20cf" />
      <FurPerson x={640} y={1030} s={0.75} t={t} scared={0.4} coat="#8A5E3C" />
    </IceScene></Cam>
    <Title t={t - 1} text="KEEP THE FIRE ALIVE" size={110} color="#FFB36A" />
  </g>
);
// S6 (9.5): the cold would find you
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.5} />
      <Hand x={1100} y={640} s={1.6} cold={clamp(t / 30)} shake={1} t={t} />
      <Thermo x={520} y={760} s={0.85} level={lerp(0.6, 0.08, clamp(t / 30))} color="#6FA8D8" />
    </Cam>
    <Caption x={960} y={140} t={t - 1} text="THE COLD" size={130} color="#8FC4F0" />
  </g>
);
// S7 (11.0): or an infection
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Germ x={960} y={620} s={3.2 * backOut(clamp(t / 8))} t={t} />
      {[[400, 420, 1.1], [1500, 780, 1.3], [440, 840, 0.9], [1500, 400, 0.9]].map(([x, y, s], i) => <Germ key={i} x={x} y={y} s={s * backOut(clamp((t - 4 - i * 3) / 8))} t={t + i * 5} />)}
    </Cam>
    <Caption x={960} y={140} t={t - 1} text="AN INFECTION" size={120} color="#8FD16A" />
  </g>
);
// S8 (12.3): or just one wrong step
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="p20e" tone="storm" snow={0.4} wallTop={430} trees>
      <ellipse cx={1010} cy={1005} rx={260} ry={38} fill="#CFE8F4" stroke={INK} strokeWidth={8} /><Crack x={1010} y={1005} a={(t - 8) / 10} s={0.9} />
      <FurPerson x={920} y={1010} s={0.8} t={t} walk={clamp(1 - t / 10)} scared={0.7} coat="#8A5E3C" />
    </IceScene></Cam>
    <Title t={t - 1} text="ONE WRONG STEP" size={120} color="#FF8A6A" />
  </g>
);
// S9 (14.0): but here's what I want you to remember
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={640} text="REMEMBER" size={230 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S10 (15.9): the people who lived here
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20f" tone="dusk" snow={0.15} wallTop={430} trees>
      <Campfire x={960} y={975} s={0.75} t={t} id="p20cg" /><Family t={t} />
    </IceScene></Cam>
    <Title t={t - 1} text="THE PEOPLE WHO LIVED HERE" size={90} />
  </g>
);
// S11 (17.4): didn't choose this time either
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20g" tone="storm" snow={0.6} wallTop={430} trees>
      {[0, 1, 2].map((i) => <FurPerson key={i} x={700 + i * 260} y={1020 + (i % 2) * 20} s={[0.8, 0.55, 0.7][i]} t={t + i * 6} coat={COATS[i]} />)}
    </IceScene></Cam>
    <Title t={t - 1} text="THEY DIDN'T CHOOSE THIS" size={96} />
  </g>
);
// S12 (19.0): they were born into it
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="p20h" tone="dusk" snow={0.2} wallTop={430} trees>
      <Campfire x={1400} y={960} s={0.6} t={t} id="p20ch" />
      <Baby x={860} y={930} s={1.0} />
      <Heart x={860} y={660} s={0.7 * backOut(clamp((t - 6) / 10))} t={t} />
    </IceScene></Cam>
    <Title t={t - 1} text="BORN INTO IT" size={130} />
  </g>
);
// S13 (20.5): and they didn't just survive it
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.2} />
      <Check x={960} y={450} s={1.0} a={(t - 3) / 10} />
      <BigWord x={960} y={800} text="NOT JUST" size={130} color="#FFE27A" />
      <BigWord x={960} y={960} text="SURVIVING" size={150 * backOut(clamp((t - 10) / 10))} />
    </Cam>
  </g>
);
// S14 (22.4): they raised children
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p20i" tone="dusk" snow={0.15} wallTop={430} trees>
      <Campfire x={960} y={975} s={0.7} t={t} id="p20ci" />
      <FurPerson x={600} y={1020} s={0.85} t={t} coat="#8A5E3C" /><FurPerson x={780} y={1035} s={0.42} t={t + 8} coat="#5E7A8A" />
      <FurPerson x={1160} y={1035} s={0.38} t={t + 3} coat="#9A6A50" flip /><FurPerson x={1320} y={1025} s={0.8} t={t + 5} coat="#6E6A4A" flip />
    </IceScene></Cam>
    <Title t={t - 1} text="THEY RAISED CHILDREN" size={100} />
  </g>
);
// S15 (23.7): buried their dead with care
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.08]}><IceScene t={t} id="p20j" tone="dusk" snow={0.15} wallTop={430} trees>
      <Baby x={900} y={930} s={0.9} red={clamp((t - 4) / 16)} />
      <g opacity={clamp((t - 10) / 10)}><SpearPoint x={1330} y={800} s={0.3} rot={80} /><Antler x={1520} y={870} s={0.45} rot={-8} /><BonePoint x={1260} y={920} s={0.4} rot={-8} /></g>
      <FurPerson x={420} y={1030} s={0.75} t={t} scared={0.3} coat="#8A5E3C" />
    </IceScene></Cam>
    <Title t={t - 1} text="BURIED WITH CARE" size={110} />
  </g>
);
// S16 (25.4): followed the herds
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20k" tone="day" snow={0.1} wall={false} trees>
      <Mammoth x={lerp(950, 1030, clamp(t / 40))} y={1000} s={0.55} t={t} walk={1} /><Mammoth x={lerp(1560, 1640, clamp(t / 40))} y={1030} s={0.45} t={t + 6} walk={1} />
      {[0, 1].map((i) => <FurPerson key={i} x={lerp(220, 320, clamp(t / 40)) + i * 230} y={1030 + i * 10} s={0.62} t={t + i * 7} walk={1} spear={i === 0} coat={COATS[i]} />)}
    </IceScene></Cam>
    <Title t={t - 1} text="FOLLOWED THE HERDS" size={100} />
  </g>
);
// S17 (26.7): and passed everything they knew to the next generation
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p20l" tone="dusk" snow={0.15} wallTop={430} trees>
      <Campfire x={1330} y={975} s={0.65} t={t} id="p20cj" />
      <FurPerson x={560} y={1020} s={0.85} t={t} coat="#8A5E3C" /><FurPerson x={900} y={1035} s={0.45} t={t + 7} flip coat="#5E7A8A" />
      <SpearPoint x={740} y={590 + Math.sin(t / 10) * 8} s={0.4} rot={80} />
    </IceScene></Cam>
    <Title t={t - 1} text={t < 56 ? 'PASSED EVERYTHING DOWN' : 'TO THE NEXT GENERATION'} size={90} />
  </g>
);
// S18 (29.9): some of their descendants are alive today
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.1} />
      <Helix x={960} y={880} w={1500} a={80} t={t} />
      <Modern x={560} y={790} s={1.0 * backOut(clamp((t - 4) / 8))} c="#4F8FD8" skin="#B67A52" /><Modern x={960} y={790} s={0.9 * backOut(clamp((t - 8) / 8))} c="#D8704F" skin="#8A5A3C" /><Modern x={1360} y={790} s={1.0 * backOut(clamp((t - 12) / 8))} c="#7BB86A" skin="#C98E68" />
    </Cam>
    <Caption x={960} y={140} t={t - 1} text="DESCENDANTS ALIVE TODAY" size={96} color="#7BE08A" />
  </g>
);
// S19 (32.4): what looks like the worst time to us
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.08]}><IceScene t={t} id="p20m" tone="storm" snow={0.8} wind={1} wallTop={430} trees dim={0.2}>
      <FurPerson x={lerp(700, 960, clamp(t / 60))} y={1030} s={0.6} t={t} walk={1} spear coat="#8A5E3C" />
    </IceScene></Cam>
    <Title t={t - 1} text="THE WORST TIME?" size={120} color="#8FC4F0" />
  </g>
);
// S20 (34.8): was simply home to them
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.12]}><IceScene t={t} id="p20n" tone="dusk" snow={0.1} wallTop={430} trees>
      <Campfire x={960} y={975} s={0.85} t={t} id="p20ck" /><Family t={t} />
      <Heart x={960} y={520} s={1.0 * backOut(clamp((t - 6) / 10))} t={t} />
    </IceScene></Cam>
    <Title t={t - 1} text="SIMPLY HOME" size={130} color="#7BE08A" />
  </g>
);
// S21 (36.5): so, was it the worst time to be human
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={520} text="WORST TIME" size={210 * backOut(clamp(t / 10))} color="#FF8A6A" />
      <BigWord x={960} y={780} text="TO BE HUMAN?" size={170 * backOut(clamp((t - 8) / 10))} />
    </Cam>
  </g>
);
// S22 (39.1): for a visitor, maybe
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="p20o" tone="storm" snow={0.6} wallTop={430} trees>
      <g transform={`translate(${Math.sin(t * 2.2) * 4} 0)`}><Modern x={960} y={1030} s={1.2} c="#4F8FD8" /></g>
    </IceScene></Cam>
    <Title t={t - 1} text="A VISITOR: MAYBE" size={110} />
  </g>
);
// S23 (40.5): for a stranger with no knowledge, definitely
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.08]}><IceScene t={t} id="p20p" tone="day" snow={0.1} wall={false} trees>
      <Plant kind="berries" x={1380} y={1000} s={0.7} t={t} />
      <Modern x={760} y={1030} s={1.2} c="#4F8FD8" />
      <Q x={560} y={640} t={t - 6} size={130} /><Q x={960} y={620} t={t - 10} size={130} /><Q x={1380} y={660} t={t - 14} size={130} />
    </IceScene></Cam>
    <Title t={t - 1} text="NO KNOWLEDGE" size={110} />
    <Caption x={960} y={975} t={t - 50} text="DEFINITELY" size={120} color="#FF8A6A" />
  </g>
);
// S24 (43.4): but I think the real answer is this
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={520} text="THE REAL" size={200 * backOut(clamp(t / 10))} color="#7BE08A" />
      <BigWord x={960} y={780} text="ANSWER" size={230 * backOut(clamp((t - 6) / 10))} color="#7BE08A" />
    </Cam>
  </g>
);
// S25 (45.4): the worst time to be human is
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={450} text="THE WORST TIME" size={150} />
      <BigWord x={960} y={640} text="TO BE HUMAN" size={150} />
      <BigWord x={960} y={880} text="IS..." size={210 * backOut(clamp((t - 40) / 10))} color="#FFE27A" />
    </Cam>
  </g>
);
// S26 (47.5): whenever you're the first
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p20q" tone="storm" snow={0.5} wallTop={430} trees>
      <FurPerson x={lerp(700, 960, clamp(t / 40))} y={1030} s={0.85} t={t} walk={1} spear coat="#8A5E3C" />
    </IceScene></Cam>
    <Title t={t - 1} text="WHENEVER YOU'RE FIRST" size={100} color="#FFE27A" />
  </g>
);
// S27 (48.9): the first to cross the ice
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const pts = [berPt(172, 66), berPt(180, 66.5), berPt(188, 65.5), berPt(196, 64.8), berPt(204, 64)];
  const n = clamp((t - 2) / 36) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(n)), f = n - i;
  const head = { x: lerp(pts[i].x, pts[i + 1].x, f), y: lerp(pts[i].y, pts[i + 1].y, f) };
  const d = 'M ' + pts.slice(0, i + 1).concat([head]).map((p) => `${p.x} ${p.y}`).join(' L ');
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.08]}><BeringMap t={t} land={1}>
        <path d={d} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={d} stroke="#FFE27A" strokeWidth={12} fill="none" strokeLinecap="round" strokeDasharray="4 28" />
        <Pin x={head.x} y={head.y} t={t} s={0.9} />
      </BeringMap></Cam>
      <Title t={t - 1} text="THE FIRST TO CROSS THE ICE" size={90} />
    </g>
  );
};
// S28 (50.7): the first to meet the bear
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20r" tone="dusk" snow={0.3} wallTop={430} trees>
      <BearUp x={1330} y={1010} s={0.8} t={t} /><FurPerson x={620} y={1030} s={0.75} t={t} spear scared={0.7} coat="#8A5E3C" />
    </IceScene></Cam>
    <Title t={t - 1} text="THE FIRST TO MEET THE BEAR" size={90} color="#FF8A6A" />
  </g>
);
// S29 (52.3): the first to find out what the land can take from you
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.3} />
      <Bone x={960} y={640} s={1.3} broke={clamp((t - 14) / 8)} />
    </Cam>
    <Caption x={960} y={130} t={t - 1} text="WHAT THE LAND CAN TAKE FROM YOU" size={72} color="#FF8A6A" />
  </g>
);
// S30 (55.7): every danger in this video
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.15} />
      {(['lion', 'bear', 'mammoth', 'person'] as const).map((k, i) => <g key={k} transform={`translate(${360 + i * 400} 620) scale(${backOut(clamp((t - 3 - i * 4) / 8))})`}><IceIcon kind={k} x={0} y={0} r={175} /></g>)}
    </Cam>
    <Caption x={960} y={140} t={t - 1} text="EVERY DANGER IN THIS VIDEO" size={84} />
  </g>
);
// S31 (57.6): was a lesson that someone paid for
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.15} />
      <BigWord x={960} y={560} text="A LESSON" size={220 * backOut(clamp(t / 10))} color="#FFE27A" />
      <BigWord x={960} y={800} text="PAID FOR" size={190 * backOut(clamp((t - 14) / 10))} color="#FF8A6A" />
    </Cam>
  </g>
);
// S32 (59.4): so that someone else wouldn't have to
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p20s" tone="dusk" snow={0.15} wallTop={430} trees>
      <Campfire x={1330} y={975} s={0.65} t={t} id="p20cl" />
      <FurPerson x={560} y={1020} s={0.85} t={t} coat="#8A5E3C" /><FurPerson x={900} y={1035} s={0.5} t={t + 7} flip coat="#5E7A8A" />
      <Heart x={730} y={520} s={0.8 * backOut(clamp((t - 8) / 10))} t={t} />
    </IceScene></Cam>
    <Title t={t - 1} text="SO OTHERS WOULDN'T HAVE TO" size={80} />
  </g>
);
// S33 (61.7): and the giants they met are only part of the story
export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20t" tone="day" snow={0.1} wall={false} trees>
      <Mammoth x={300} y={1010} s={0.5} t={t} walk={0.2} /><Mastodon x={780} y={1020} s={0.46} t={t} walk={0.2} /><Sloth x={1230} y={1030} s={0.5} t={t} flip /><Bison x={1650} y={1030} s={0.5} t={t} flip walk={0.2} />
    </IceScene></Cam>
    <Title t={t - 1} text={t < 40 ? 'THE GIANTS THEY MET' : 'ONLY PART OF THE STORY'} size={100} />
  </g>
);
// S34 (65.0): if you want to see what else lived in this world
export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p20u" tone="dusk" snow={0.2} wall={false} trees>
      <Smilodon x={440} y={1020} s={0.6} t={t} walk={0.3} /><Wolf x={1000} y={1030} s={0.55} t={t} walk={0.3} flip /><BearWalk x={1520} y={1020} s={0.6} t={t} walk={0.3} flip />
    </IceScene></Cam>
    <Title t={t - 1} text="WHAT ELSE LIVED HERE?" size={100} />
  </g>
);
// S35 (67.4): there's a video on screen right now
export const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.03]}><IceBoard t={t} snow={0.15} />
      {[0, 1].map((i) => {
        const a = backOut(clamp((t - 3 - i * 5) / 10)), x = 280 + i * 760;
        return <g key={i} transform={`translate(${x + 300} 600) scale(${a})`}>
          <rect x={-300} y={-170} width={600} height={340} rx={26} fill="#173F60" stroke="#F6EFE3" strokeWidth={10} strokeDasharray="30 18" />
          <path d="M -40 -60 L 70 0 L -40 60 Z" fill="#F6EFE3" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        </g>;
      })}
    </Cam>
    <Caption x={960} y={140} t={t - 1} text="WATCH NEXT" size={120} color="#FFE27A" />
  </g>
);
// S36 (69.6): thanks for watching
export const S36: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="p20v" tone="dusk" snow={0.15} wallTop={430} trees>
      <Campfire x={960} y={975} s={0.8} t={t} id="p20cm" /><Family t={t} />
    </IceScene></Cam>
    <Title t={t - 1} text="THANKS FOR WATCHING" size={110} />
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={clamp((t - (len - 30)) / 30) * 0.8} />
  </g>
);
