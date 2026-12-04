import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, Mammoth, Mastodon, Bison, IceLion, BearUp, BearWalk, Smilodon, Wolf, Sloth, CatSkull, FurPerson, Campfire, IceIcon, BigWord, IceBoard, Hand, Shade, Eyes, Measure, Thermo, NAMap, naPt, Pin, SpearPoint, Atlatl, Duck, Plant, Fish, Rabbit, Fuel, MammothBones, SchoolBus, Bird, Needle, Coat } from '../../engine';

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
const Band: React.FC<{ t: number; x: number; y: number; s?: number; walk?: number; spears?: boolean }> = ({ t, x, y, s = 0.5, walk = 0, spears = true }) => (
  <g>{[0, 1, 2, 3].map((i) => <FurPerson key={i} x={x + (i - 1.5) * 250 * s} y={y + (i % 2) * 14} s={s * (i === 2 ? 0.7 : 1)} t={t + i * 9} walk={walk} spear={spears && (i === 0 || i === 3)} coat={COATS[i]} />)}</g>
);
const Meat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={60} fill="#B4483A" stroke={INK} strokeWidth={9} />
    <path d="M -70 -10 Q 0 -45 75 -8 M -50 24 Q 10 6 60 26" stroke="#F0C8B8" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M 95 -10 L 175 -45" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M 95 -10 L 175 -45" stroke="#F4EAD2" strokeWidth={28} strokeLinecap="round" />
    <circle cx={182} cy={-62} r={19} fill="#F4EAD2" stroke={INK} strokeWidth={7} /><circle cx={194} cy={-36} r={19} fill="#F4EAD2" stroke={INK} strokeWidth={7} />
  </g>
);
const Q: React.FC<{ x: number; y: number; t: number; at: number; size?: number; color?: string }> = ({ x, y, t, at, size = 230, color = '#FFE27A' }) => (
  <g transform={`translate(${x} ${y}) scale(${backOut(clamp((t - at) / 9))})`}><BigWord x={0} y={60} text="?" size={size} color={color} /></g>
);
const Card: React.FC<{ x: number; y: number; t: number; r?: number; children: React.ReactNode }> = ({ x, y, t, r = 230, children }) => (
  <g transform={`translate(${x} ${y}) scale(${backOut(clamp(t / 10))})`}><circle r={r} fill="#173F60" stroke="#F6EFE3" strokeWidth={9} />{children}</g>
);
const Bone: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M -120 0 L 120 0" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M -120 0 L 120 0" stroke="#F0E4C8" strokeWidth={30} strokeLinecap="round" />
    {[[-135, -26], [-135, 26], [135, -26], [135, 26]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={27} fill="#F0E4C8" stroke={INK} strokeWidth={8} />)}
  </g>
);
const Bulb: React.FC<{ x: number; y: number; s?: number; on?: number }> = ({ x, y, s = 1, on = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={150} fill="#FFE27A" opacity={0.35 * on} style={{ mixBlendMode: 'screen' }} />
    <path d="M -50 40 C -110 -20 -90 -120 0 -130 C 90 -120 110 -20 50 40 Z" fill={on > 0.5 ? '#FFE27A' : '#B8C4D0'} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-40} y={40} width={80} height={46} rx={10} fill="#8C96A4" stroke={INK} strokeWidth={8} />
    <path d="M -22 -10 L 0 30 L 22 -10" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
  </g>
);

// "iceage" part 11: no clear case of a predator killing a human; why danger may be smaller than the movies.
const Pit: React.FC<{ bones?: number; t?: number }> = ({ bones = 8, t = 0 }) => (
  <g>
    <path d="M -100 760 Q 960 700 2020 760 L 2020 1200 L -100 1200 Z" fill="#7A5A3A" stroke={INK} strokeWidth={9} />
    <path d="M 260 800 Q 960 760 1660 800 L 1620 1010 Q 960 1050 300 1010 Z" fill="#4E3622" stroke={INK} strokeWidth={9} />
    {Array.from({ length: bones }).map((_, i) => <Bone key={i} x={440 + (i % 4) * 330 + rnd2(i) * 40} y={860 + Math.floor(i / 4) * 100} s={0.42} rot={-30 + i * 37} />)}
    {bones > 3 ? <CatSkull x={960} y={905} s={0.34} open={0.2} /> : null}
  </g>
);
const rnd2 = (i: number) => Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
const Torch: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (1 + 0.1 * Math.sin(t / 3 + x))})`}>
    <circle r={80} fill="#FF9A2A" opacity={0.4} style={{ mixBlendMode: 'screen' }} />
    <path d="M -22 20 C -40 -30 -5 -50 0 -90 C 22 -60 40 -30 22 20 Z" fill="#FF7A1F" stroke={INK} strokeWidth={5} strokeLinejoin="round" /><path d="M -10 16 C -16 -10 0 -20 2 -45 C 12 -28 18 -8 10 16 Z" fill="#FFE27A" />
  </g>
);
const Lens: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 120 120 L 260 260" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M 120 120 L 260 260" stroke="#8A5E3C" strokeWidth={36} strokeLinecap="round" />
    <circle r={150} fill="#BEE6FF" opacity={0.25} /><circle r={150} fill="none" stroke={INK} strokeWidth={34} /><circle r={150} fill="none" stroke="#E8C86A" strokeWidth={18} />
  </g>
);

// S1 (0.0): they must have been dinner
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.1, 1.22]}><IceScene t={t} id="ib1" tone="night" snow={0.5} wallTop={470}>
      <FurPerson x={960} y={985} s={0.75} t={t} scared={1} />
      {[[420, 800, 1.0, 3], [1500, 790, 0.9, 8], [700, 700, 0.8, 14], [1260, 730, 0.9, 18], [290, 880, 0.8, 22]].map(([x, y, s, at], i) => (t > at ? <Eyes key={i} x={x} y={y} s={s} t={t + i * 9} /> : null))}
    </IceScene></Cam>
    <Title t={t - 6} text="DINNER?" size={120} color="#FF8A6A" />
  </g>
);
// S2 (1.6): you'd think the fossils would be full of
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0} /><Pit bones={8} t={t} /></Cam>
    <Title t={t - 4} text="THE FOSSILS" size={110} />
  </g>
);
// S3 (4.0): people killed by lions and bears
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${300 + i * 250} 640) scale(${backOut(clamp((t - i * 4) / 9))})`}><IceIcon kind="person" x={0} y={0} r={105} />{t > 14 + i * 4 ? <Cross x={0} y={0} t={t - 14 - i * 4} s={0.9} /> : null}</g>)}
      <path d="M 1010 640 L 1090 640 M 1060 600 L 1100 640 L 1060 680" stroke="#F6EFE3" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <g transform={`translate(1300 640) scale(${backOut(clamp((t - 6) / 9))})`}><IceIcon kind="lion" x={0} y={0} r={125} /></g>
      <g transform={`translate(1600 640) scale(${backOut(clamp((t - 10) / 9))})`}><IceIcon kind="bear" x={0} y={0} r={125} /></g>
    </Cam>
    <Caption x={960} y={200} t={t - 6} text="KILLED BY LIONS AND BEARS" size={76} />
  </g>
);
// S4 (6.0): but here's the strange part
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><Bone x={960} y={800} s={0.9} rot={-12} /></Cam>
    <Q x={960} y={520} t={t} at={4} size={380} />
    <Caption x={960} y={150} t={t - 2} text="THE STRANGE PART" size={90} />
  </g>
);
// S5 (7.7): they aren't
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0} /><Pit bones={0} t={t} /></Cam>
    <Cross x={960} y={880} t={t - 2} s={2.0} />
    <Title t={t} text="THEY AREN'T" size={110} color="#FF8A6A" />
  </g>
);
// S6 (8.6): as far as I know
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 800], [len, 1080]])} cy={650} z={[1.1, 1.1]}><IceScene t={t} id="ib6" tone="day" snow={0.2} wallTop={420}><FurPerson x={1000 + t * 1.5} y={910} s={0.34} t={t} walk={1} /></IceScene></Cam>
    <Title t={t - 4} text="AS FAR AS I KNOW" size={92} />
  </g>
);
// S7 (9.8): a clear case of any of
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Bone x={900} y={650} s={1.1} rot={-8} /><Lens x={kf(t, [[0, 700], [len, 1010]])} y={640} s={1.2} /></Cam>
    <Caption x={960} y={170} t={t - 4} text="A CLEAR CASE?" size={100} />
  </g>
);
// S8 (11.7): these animals killing a human
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {(['bear', 'lion'] as const).map((k, i) => <g key={k} transform={`translate(${330 + i * 450} 620) scale(${backOut(clamp((t - i * 4) / 9))})`}><IceIcon kind={k} x={0} y={0} r={160} /></g>)}
      {[0, 1].map((i) => <g key={i} transform={`translate(${1230 + i * 450} 620) scale(${backOut(clamp((t - 8 - i * 4) / 9))})`}><circle r={189} fill="#0E2438" opacity={0.9} stroke="#F6EFE3" strokeWidth={8} />{i === 0 ? <Smilodon x={-22} y={105} s={0.4} /> : <Wolf x={-20} y={105} s={0.43} />}</g>)}
    </Cam>
    <Caption x={960} y={190} t={t - 8} text="KILLING A HUMAN?" size={90} color="#FF8A6A" />
  </g>
);
// S9 (13.1): in Ice Age America
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><NAMap t={t} id="ib9" ice={1} /></Cam>
    <Title t={t - 2} text="ICE AGE AMERICA" size={92} />
  </g>
);
// S10 (14.5): not one
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceBoard t={t} /><g transform={`translate(960 640) scale(${backOut(clamp(t / 8))})`}><IceIcon kind="person" x={0} y={0} r={190} /></g></Cam>
    <Cross x={960} y={640} t={t - 4} s={2.6} />
    <Caption x={960} y={190} t={t} text="NOT ONE" size={150} color="#FF8A6A" />
  </g>
);
// S11 (15.6): that doesn't prove it never happened
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={690} z={[1.12, 1.22]}><IceScene t={t} id="ib11" tone="dusk" snow={0.3} wallTop={430} trees={false}>
      <FurPerson x={640} y={960} s={0.55} t={t} walk={0.6} /><BearWalk x={lerp(1750, 1450, easeOut(clamp(t / 50)))} y={965} s={0.5} t={t} walk={0.8} legs={1.4} flip />
    </IceScene></Cam>
    <Title t={t - 4} text="NO PROOF EITHER WAY" size={78} />
    <Q x={1480} y={560} t={t} at={16} size={190} />
  </g>
);
// S12 (17.5): fossils are rare
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceBoard t={t} snow={0} /><Bone x={960} y={650} s={1.35} rot={-14} /></Cam>
    <Caption x={960} y={190} t={t - 2} text="FOSSILS ARE RARE" size={94} />
  </g>
);
// S13 (18.9): early people were few
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><NAMap t={t} id="ib13" ice={1} />
      {[[-100, 40, 0], [-84, 35, 8], [-112, 36, 16]].map(([lo, la, at], i) => { const p = naPt(lo, la); return <g key={i} transform={`translate(${p.x} ${p.y}) scale(${backOut(clamp((t - at) / 8))})`}><IceIcon kind="person" x={0} y={0} r={62} /></g>; })}
    </Cam>
    <Title t={t - 2} text="EARLY PEOPLE WERE FEW" size={82} />
  </g>
);
// S14 (20.6): the danger may have been
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <Thermo x={960} y={800} s={1.0} level={kf(t, [[0, 0.85], [20, 0.85], [60, 0.3]])} />
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="THE DANGER" size={100} color="#FF8A6A" />
  </g>
);
// S15 (22.7): smaller than the movies make it seem
const MovieScreen: React.FC<{ t: number }> = ({ t }) => {
  const k = 1 - 0.5 * easeOut(clamp((t - 26) / 22));
  return (
    <g>
      <rect x={-100} y={-100} width={2120} height={1280} fill="#1A0C14" />
      <path d="M 0 0 L 300 0 Q 220 400 300 900 L 0 900 Z M 1920 0 L 1620 0 Q 1700 400 1620 900 L 1920 900 Z" fill="#8A1F2E" stroke={INK} strokeWidth={8} />
      <defs><clipPath id="mscr"><rect x={360} y={200} width={1200} height={560} /></clipPath></defs>
      <rect x={360} y={200} width={1200} height={560} fill="#FFD9A0" /><rect x={360} y={560} width={1200} height={200} fill="#B59A62" />
      <g clipPath="url(#mscr)"><g transform={`translate(960 ${740}) scale(${k}) translate(-960 -740)`}><IceLion x={900} y={745} s={1.05} t={t} /></g></g>
      <rect x={360} y={200} width={1200} height={560} fill="none" stroke="#F6EFE3" strokeWidth={14} />
      {[0, 1, 2, 3, 4, 5, 6].map((i) => <ellipse key={i} cx={260 + i * 230} cy={1010} rx={70} ry={80} fill="#0A0812" />)}
    </g>
  );
};
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <MovieScreen t={t} />
    <Caption x={960} y={130} t={t - 2} text="THE MOVIES" size={84} />
    <Caption x={960} y={880} t={t - 30} text="REAL LIFE: SMALLER" size={66} color="#FFE27A" />
  </g>
);
// S16 (24.8): why?
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 540) scale(${backOut(clamp(t / 8))})`}><BigWord x={0} y={110} text="WHY?" size={340} color="#FFE27A" /></g>
  </g>
);
// S17 (25.7): there are a few ideas
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {[0, 1, 2].map((i) => <g key={i} transform={`translate(${480 + i * 480} 600) scale(${backOut(clamp((t - 4 - i * 9) / 9))})`}><Bulb x={0} y={0} s={1.5} on={t > 8 + i * 9 ? 1 : 0} /></g>)}
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="A FEW IDEAS" size={100} />
  </g>
);
// S18 (27.4): most predators avoid groups of people
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={690} z={[1.15, 1.1]}><IceScene t={t} id="ib18" tone="day" snow={0.2} wallTop={430}>
      <Band t={t} x={640} y={960} s={0.6} />
      <IceLion x={lerp(1100, 1380, easeOut(clamp(t / 70)))} y={940} s={0.8} t={t} walk={1} />
    </IceScene></Cam>
    <Title t={t - 4} text="PREDATORS AVOID GROUPS" size={80} />
  </g>
);
// S19 (29.8): especially people with fire and spears
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.2, 1.35]}><IceScene t={t} id="ib19" tone="night" snow={0.4} wallTop={480}>
      <Campfire x={880} y={1000} s={0.7} t={t} id="ib19f" />
      <FurPerson x={560} y={985} s={0.6} t={t} spear coat={COATS[0]} /><FurPerson x={1230} y={990} s={0.6} t={t + 7} spear flip coat={COATS[1]} />
      <Wolf x={lerp(1330, 1470, easeOut(clamp(t / 60)))} y={870} s={0.42} t={t} walk={1} />
    </IceScene></Cam>
    <Title t={t - 6} text="FIRE AND SPEARS" size={96} color="#FFE27A" />
  </g>
);
// S20 (32.5): an easy meal
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.2, 1.32]}><IceScene t={t} id="ib20" tone="dusk" snow={0.2} wallTop={440} trees={false}>
      <Meat x={960} y={955} s={0.8} />
      <BearWalk x={lerp(380, 520, easeOut(clamp(t / 50)))} y={975} s={0.7} t={t} walk={0.9} legs={1.4} />
      <IceLion x={lerp(1520, 1400, easeOut(clamp(t / 50)))} y={965} s={0.62} t={t} walk={0.9} flip />
    </IceScene></Cam>
    <Title t={t - 6} text="AN EASY MEAL" size={100} color="#FFE27A" />
  </g>
);
// S21 (35.7): twenty humans waving burning sticks
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.1, 1.2]}><IceScene t={t} id="ib21" tone="night" snow={0.5} wallTop={470}>
      {Array.from({ length: 20 }).map((_, i) => { const row = i < 10 ? 0 : 1; const col = i % 10; const x = 520 + col * 120 + row * 55; const y = 900 + row * 70; const sc = 0.3 + row * 0.05; return (
        <g key={i}><FurPerson x={x} y={y} s={sc} t={t + i * 5} spear coat={COATS[i % 4]} /><Torch x={x + 108 * sc} y={y - 545 * sc} s={sc * 1.4} t={t + i * 4} /></g>); })}
      <BearWalk x={330} y={1000} s={0.55} t={t} walk={0} legs={1.4} />
    </IceScene></Cam>
    <Title t={t - 4} text="TWENTY HUMANS" size={96} color="#FF8A6A" />
  </g>
);
// S22 (39.1): people were just smart about it
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.1, 1.22]}><IceScene t={t} id="ib22" tone="day" snow={0.25} wallTop={430}>
      <FurPerson x={960} y={980} s={0.85} t={t} coat={COATS[1]} />
    </IceScene></Cam>
    <g transform={`translate(960 ${300 + Math.sin(t / 10) * 8}) scale(${backOut(clamp((t - 10) / 10))})`}><Bulb x={0} y={0} s={1.0} /></g>
    <Title t={t - 22} text="JUST SMART" size={104} />
  </g>
);
// S23 (42.5): they traveled in groups
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 760], [len, 1000]])} cy={700} z={[1.12, 1.12]}><IceScene t={t} id="ib23" tone="day" snow={0.2} wind={0.3} wallTop={430}>
      <Band t={t} x={960 + t * 3} y={950} s={0.55} walk={1} />
    </IceScene></Cam>
    <Title t={t - 4} text="IN GROUPS" size={104} />
  </g>
);
// S24 (44.3): camped where they could see far
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={650} z={[1.05, 1.15]}><IceScene t={t} id="ib24" tone="day" snow={0.15} wallTop={440} trees={false}>
      <path d="M -100 1100 L -100 880 Q 200 700 520 760 Q 700 800 780 1100 Z" fill="#9A8650" stroke={INK} strokeWidth={9} />
      <FurPerson x={470} y={770} s={0.45} t={t} />
      <path d="M 520 560 L 1750 770 M 520 580 L 1750 830" stroke="#FFF4D0" strokeWidth={6} strokeDasharray="22 16" opacity={0.7} />
      <Bison x={1620} y={880} s={0.24} t={t} walk={0.6} /><Mammoth x={1300} y={850} s={0.17} t={t} walk={0.5} />
    </IceScene></Cam>
    <Title t={t - 4} text="SEE FAR" size={110} />
  </g>
);
// S25 (46.1): kept fires going
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.25, 1.4]}><IceScene t={t} id="ib25" tone="night" snow={0.4} wallTop={480}>
      <Campfire x={960} y={990} s={0.95} t={t} id="ib25f" />
      <FurPerson x={520} y={985} s={0.6} t={t} coat={COATS[2]} /><FurPerson x={1400} y={985} s={0.6} t={t + 5} flip coat={COATS[3]} />
      <Fuel kind="wood" x={rl(t)} y={1010} s={0.3} />
    </IceScene></Cam>
    <Title t={t - 4} text="KEEP THE FIRE GOING" size={84} color="#FFE27A" />
  </g>
);
const rl = (t: number) => lerp(1250, 1040, easeOut(clamp(t / 30)));
// S26 (47.8): the real danger wasn't being hunted
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {(['bear', 'lion'] as const).map((k, i) => <g key={k} transform={`translate(${620 + i * 680} 600) scale(${backOut(clamp((t - i * 5) / 9))})`}><IceIcon kind={k} x={0} y={0} r={190} />{t > 22 + i * 10 ? <Cross x={0} y={0} t={t - 22 - i * 10} s={1.3} /> : null}</g>)}
    </Cam>
    <Caption x={960} y={170} t={t - 4} text="NOT BEING HUNTED" size={92} color="#FF8A6A" />
  </g>
);
// S27 (50.7): something much more ordinary
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.25]}><IceScene t={t} id="ib27" tone="dusk" snow={0.35} wallTop={440} dim={0.2}>
      <FurPerson x={960} y={985} s={0.7} t={t} coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 6} text="SOMETHING ORDINARY" size={90} />
    <Q x={1290} y={620} t={t} at={20} size={200} />
  </g>
);
