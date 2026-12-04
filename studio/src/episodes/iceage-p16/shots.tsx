import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, FurPerson, IceIcon, BigWord, IceBoard, Shade, NAMap, naPt, Pin, SpearPoint, BonePoint, Trowel, DigPit, Globe, Hand, Campfire, Rabbit } from '../../engine';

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

// S1 (0.2): we can't know exact numbers
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.07]}><IceBoard t={t} />
      <BigWord x={960} y={720} text="?" size={520 * backOut(clamp(t / 10))} color="#FFE27A" />
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="NO EXACT NUMBERS" size={110} />
  </g>
);
// S2 (2.1): scientists who study ancient skeletons
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.1} />
      <Bone x={880} y={640} s={1.15} rot={-8} />
      <Lens x={lerp(640, 1000, easeOut(clamp(t / 50)))} y={560} s={1.0} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="ANCIENT SKELETONS" size={100} />
  </g>
);
// S3 (4.4): around the world
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.1} />
      <Globe x={960} y={600} r={340} t={t} />
      {[[-120, -120], [140, -60], [30, 140], [-170, 90]].map(([px, py], i) => <Pin key={i} x={960 + px} y={600 + py} t={t + i * 6} s={0.45 * backOut(clamp((t - 8 - i * 4) / 8))} />)}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="AROUND THE WORLD" size={100} />
  </g>
);
// S4 (5.4): the same pattern
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      {[0, 1, 2, 3].map((i) => {
        const u = backOut(clamp((t - 4 - i * 6) / 10));
        return <g key={i} transform={`translate(${440 + i * 350} 600) scale(${u})`}><circle r={150} fill="#173F60" stroke="#F6EFE3" strokeWidth={8} /><Bone x={0} y={0} s={0.28} rot={-20} /></g>;
      })}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="THE SAME PATTERN" size={100} />
  </g>
);
// S5 (7.6): in hunter-gatherer societies like these
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="p16a" tone="dusk" snow={0.25} wallTop={430} trees>
      <Campfire x={960} y={960} s={0.8} t={t} id="p16cf" />
      {[0, 1, 2, 3].map((i) => <FurPerson key={i} x={520 + i * 300 + (i > 1 ? 280 : 0)} y={1010 + (i % 2) * 20} s={0.5 * (i === 2 ? 0.75 : 1)} t={t + i * 7} coat={COATS[i]} flip={i > 1} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="HUNTER-GATHERERS" size={100} />
  </g>
);
// S6 (10.4): many babies and children didn't live to adulthood
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} snow={0.1} />
      {Array.from({ length: 10 }).map((_, i) => {
        const gone = i % 3 === 1 || i === 8;
        const fade = gone ? clamp((t - 18 - i * 2) / 14) : 0;
        return <g key={i} opacity={1 - 0.75 * fade}><FurPerson x={240 + i * 160} y={900} s={0.62} t={t + i * 5} sil={fade > 0.5 ? '#44607A' : undefined} coat={COATS[i % 4]} /></g>;
      })}
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="MANY NEVER GREW UP" size={96} color="#FF8A6A" />
  </g>
);
// S7 (13.6): most deaths probably came from
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={560} text="MOST DEATHS" size={190 * backOut(clamp(t / 10))} color="#F6EFE3" />
      <BigWord x={960} y={760} text="CAME FROM…" size={120} color="#FFE27A" />
    </Cam>
  </g>
);
// S8 (15.3): infection
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <Germ x={960} y={620} s={2.6 * backOut(clamp(t / 8))} t={t} />
      <Germ x={560} y={760} s={1.0} t={t + 5} c="#B6E36A" /><Germ x={1380} y={470} s={0.9} t={t + 9} c="#9AD65A" />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="INFECTION" size={140} color="#9AE06A" />
  </g>
);
// S9 (16.2): injury
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <Bone x={960} y={620} s={1.3} broke={(t - 6) / 6} />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="INJURY" size={150} color="#FF8A6A" />
  </g>
);
// S10 (16.9): hunger
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <ellipse cx={960} cy={760} rx={400} ry={70} fill="#6A4A32" stroke={INK} strokeWidth={14} />
      <ellipse cx={960} cy={740} rx={340} ry={46} fill="#2A1C12" stroke={INK} strokeWidth={8} />
      <Rabbit x={1480} y={820} s={0.8} t={t} />
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="HUNGER" size={150} color="#FFC93C" />
  </g>
);
// S11 (17.6): and illness
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.05} />
      <g transform="translate(960 880) scale(1.1)"><Hand x={0} y={0} s={1} cold={clamp((t - 4) / 20)} shake={1} t={t} /></g>
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="ILLNESS" size={150} color="#8FC4F0" />
  </g>
);
// S12 (18.7): that's an educated guess
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Lens x={780} y={520} s={1.2} rot={-6} />
      <BigWord x={1300} y={640} text="GUESS" size={200 * backOut(clamp((t - 4) / 10))} color="#FFE27A" />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="AN EDUCATED GUESS" size={100} />
  </g>
);
// S13 (20.3): not a hard number
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <BigWord x={960} y={720} text="#" size={460} color="#6FA8D8" />
      <Cross x={960} y={600} t={t - 8} s={2.6} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="NOT A HARD NUMBER" size={100} />
  </g>
);
// S14 (21.5): but it fits the evidence
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Bone x={700} y={620} s={0.8} rot={-12} />
      <Check x={1350} y={600} s={1.0} a={(t - 6) / 10} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="FITS THE EVIDENCE" size={100} color="#7BE08A" />
  </g>
);
// S15 (23.1): and there's a grave
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.0, 1.1]}><IceScene t={t} id="p16b" tone="dusk" snow={0.2} wallTop={470} trees wall={false}>
      <path d="M 640 1010 C 760 900 1000 880 1220 1010 Z" fill="#8A6A4C" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M 960 940 L 960 800" stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d="M 960 940 L 960 800" stroke="#8A6A44" strokeWidth={10} strokeLinecap="round" />
    </IceScene></Cam>
    <Title t={t - 2} text="A GRAVE" size={130} />
  </g>
);
// S16 (24.9): a way no statistic can
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Chart t={t} />
      <Cross x={960} y={600} t={t - 22} s={3.0} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="NO STATISTIC CAN" size={100} />
  </g>
);
// S17 (27.0): in Montana
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const p = naPt(-110.5, 46.5);
  return (
    <g>
      <Cam t={t} len={len} cx={p.x} cy={p.y} z={[1.0, 1.5]}><NAMap t={t} id="p16m" ice={1}>
        <Pin x={p.x} y={p.y} t={t} s={0.9 * backOut(clamp((t - 6) / 8))} />
      </NAMap></Cam>
      <Caption x={960} y={150} t={t - 2} text="MONTANA" size={130} />
    </g>
  );
};
// S18 (28.4): a place called Anzick (photo slot)
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p16" id="anzick-site" kind="image" want="Photo of the Anzick site in Montana (the sandstone rock shelter / bluff near Wilsall where the Clovis burial was found), or the monument/marker" search="Anzick site Wilsall Montana Clovis burial" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.1]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 2} text="ANZICK" size={120} color="#FFE27A" />
  </g>
);
// S19 (29.6): construction workers found the grave
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.08]}><DigPit t={t} id="p16d">
      <Trowel x={lerp(1500, 1150, easeOut(clamp(t / 20)))} y={700} s={0.8} rot={-10 + Math.sin(t / 5) * 4} />
      <SpearPoint x={820} y={790} s={0.2} rot={80} />
      <FurPerson x={300} y={470} s={0.55} t={t} coat="#C9A23A" />
    </DigPit></Cam>
    <Caption x={960} y={150} t={t - 2} text="WORKERS FOUND IT" size={96} />
  </g>
);
// S20 (31.4): of a baby boy
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.12]}><DigPit t={t} id="p16e">
      <Baby x={960} y={790} s={0.95 * backOut(clamp(t / 12))} />
    </DigPit></Cam>
    <Caption x={960} y={150} t={t - 2} text="A BABY BOY" size={120} />
  </g>
);
// S21 (33.3): died about 12,600 years ago
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.25} />
      <BigWord x={960} y={600} text="12,600" size={300 * backOut(clamp(t / 10))} color="#FFE27A" />
      <BigWord x={960} y={800} text="YEARS AGO" size={140} color="#F6EFE3" />
    </Cam>
  </g>
);
// S22 (36.5): he was around a year old
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <Baby x={620} y={820} s={0.9} />
      <BigWord x={1300} y={600} text="~1" size={360 * backOut(clamp((t - 4) / 10))} color="#FFE27A" />
      <BigWord x={1300} y={780} text="YEAR OLD" size={120} />
    </Cam>
  </g>
);
// S23 (38.1): buried with more than a hundred tools
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      {Array.from({ length: 24 }).map((_, i) => {
        const u = backOut(clamp((t - 4 - i * 1.2) / 8));
        return <SpearPoint key={i} x={260 + (i % 8) * 200} y={400 + Math.floor(i / 8) * 190} s={0.2 * u} rot={(i * 37) % 40 - 20} />;
      })}
      <BigWord x={960} y={900} text="100+ TOOLS" size={170} color="#FFE27A" />
    </Cam>
  </g>
);
// S24 (41.1): made of stone and antler
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.1} />
      <SpearPoint x={560} y={560} s={0.9 * backOut(clamp(t / 10))} rot={-10} />
      <Antler x={1330} y={620} s={1.4 * backOut(clamp((t - 18) / 10))} rot={-6} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="STONE AND ANTLER" size={100} />
  </g>
);
// S25 (42.7): his bones were covered in red ochre
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.1]}><DigPit t={t} id="p16f">
      <Baby x={960} y={790} s={0.95} red={(t - 8) / 30} />
    </DigPit></Cam>
    <Caption x={960} y={150} t={t - 2} text="RED OCHRE" size={140} color="#FF6A4A" />
  </g>
);
// S26 (45.1): a natural red mineral used for paint
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.1} />
      <Ochre x={760} y={720} s={1.5 * backOut(clamp(t / 10))} />
      <path d={`M 1180 540 L ${1180 + 380 * easeOut(clamp((t - 22) / 20))} 540`} stroke="#B5402B" strokeWidth={70} strokeLinecap="round" />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="A NATURAL RED PAINT" size={96} color="#FF8A6A" />
  </g>
);
// S27 (47.7): someone stood there
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.0, 1.1]}><IceScene t={t} id="p16g" tone="dusk" snow={0.2} wallTop={470} trees wall={false} dim={0.15}>
      <FurPerson x={760} y={1020} s={0.95} t={t} flip={false} />
      <path d="M 1000 1010 C 1120 940 1300 940 1420 1010 Z" fill="#8A6A4C" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    </IceScene></Cam>
    <Caption x={960} y={150} t={t - 2} text="SOMEONE STOOD THERE" size={96} />
  </g>
);
// S28 (49.5): and covered a baby in red
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.12]}><DigPit t={t} id="p16h">
      <Baby x={960} y={790} s={0.95} red={(t - 6) / 26} />
      {Array.from({ length: 14 }).map((_, i) => {
        const k = ((t * 1.4 + i * 9) % 50) / 50;
        return <circle key={i} cx={900 + (i % 7) * 30 + Math.sin(i) * 20} cy={380 + k * 380} r={8} fill="#C0392B" opacity={(1 - k) * 0.9} />;
      })}
    </DigPit></Cam>
    <Caption x={960} y={150} t={t - 2} text="COVERED IN RED" size={120} color="#FF6A4A" />
  </g>
);
// S29 (51.0): and laid the best tools they owned beside him
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.15]}><DigPit t={t} id="p16i">
      <Grave t={t} red={1} tools={(t - 10) / 30} />
    </DigPit></Cam>
    <Caption x={960} y={150} t={t - 2} text="THE BEST TOOLS THEY OWNED" size={86} color="#FFE27A" />
    <rect x={0} y={0} width={1920} height={1080} fill="#050812" opacity={clamp((t - (len - 30)) / 30) * 0.55} />
  </g>
);
