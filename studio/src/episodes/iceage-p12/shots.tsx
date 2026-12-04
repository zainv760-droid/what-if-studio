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

// "iceage" part 12: the smell of a kill, fight or walk away, predators shaped human life, hunting giants, the atlatl.
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; a?: number }> = ({ x1, y1, x2, y2, color = '#F6EFE3', a = 1 }) => {
  const u = clamp(a), ex = x1 + (x2 - x1) * u, ey = y1 + (y2 - y1) * u, ang = Math.atan2(y2 - y1, x2 - x1);
  const h = (r: number) => `${ex - Math.cos(ang + r) * 46} ${ey - Math.sin(ang + r) * 46}`;
  return <g opacity={u > 0 ? 1 : 0}><path d={`M ${x1} ${y1} L ${ex} ${ey} M ${h(0.5)} L ${ex} ${ey} L ${h(-0.5)}`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${x1} ${y1} L ${ex} ${ey} M ${h(0.5)} L ${ex} ${ey} L ${h(-0.5)}`} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
const Scent: React.FC<{ x: number; y: number; t: number; n?: number; dir?: number }> = ({ x, y, t, n = 5, dir = 1 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const u = ((t / 50 + i / n) % 1);
    return <path key={i} d={`M ${x + dir * u * 760} ${y - 40 - i * 26} q 40 -34 80 0 t 80 0 t 80 0`} stroke="#E8F6FF" strokeWidth={13} fill="none" strokeLinecap="round" opacity={0.75 * (1 - u)} />;
  })}</g>
);
const Dust: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>{[0, 1, 2, 3, 4].map((i) => { const u = clamp(t / 30); return <circle key={i} cx={x + (i - 2) * 70 * (0.5 + u)} cy={y - u * 60 - (i % 2) * 20} r={30 + u * 36} fill="#D9C9A0" opacity={0.6 * (1 - u)} stroke={INK} strokeWidth={4} />; })}</g>
);

// S1 (0.0): when you killed an animal
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.15, 1.25]}><IceScene t={t} id="ic1" tone="day" snow={0.2} wallTop={430} trees={false}>
      <Meat x={960} y={965} s={0.85} /><FurPerson x={600} y={975} s={0.7} t={t} spear coat={COATS[0]} /><FurPerson x={1330} y={985} s={0.7} t={t + 6} spear flip coat={COATS[1]} />
    </IceScene></Cam>
    <Title t={t - 4} text="A KILL" size={120} />
  </g>
);
// S2 (1.6): the smell traveled for miles
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.1, 1.18]}><IceScene t={t} id="ic2" tone="dusk" snow={0.2} wind={0.3} wallTop={450} trees={false}>
      <Meat x={420} y={965} s={0.7} /><Scent x={520} y={880} t={t} />
      <Wolf x={1620} y={900} s={0.3} t={t} flip walk={0.6} />
    </IceScene></Cam>
    <Title t={t - 4} text="THE SMELL TRAVELED FOR MILES" size={70} />
  </g>
);
// S3 (3.9): every predator around knew
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={690} z={[1.15, 1.25]}><IceScene t={t} id="ic3" tone="night" snow={0.4} wallTop={470}>
      <Meat x={960} y={975} s={0.55} />
      {[[260, 820, 1.0, 2], [620, 740, 0.8, 6], [1330, 750, 0.8, 10], [1650, 830, 1.0, 14], [960, 700, 0.7, 18], [440, 930, 0.9, 22]].map(([x, y, s, at], i) => (t > at ? <Eyes key={i} x={x} y={y} s={s} t={t + i * 9} /> : null))}
    </IceScene></Cam>
    <Title t={t - 6} text="EVERY PREDATOR KNEW" size={88} color="#FF8A6A" />
  </g>
);
// S4 (6.9): easy meal
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceBoard t={t} /><Meat x={960} y={640} s={3.4} /></Cam>
    <Caption x={960} y={170} t={t - 2} text="A BIG, EASY MEAL" size={96} color="#FFE27A" />
  </g>
);
// S5 (8.0): brought down a bison
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 24));
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.15, 1.2]}><IceScene t={t} id="ic5" tone="day" snow={0.2} wallTop={430} trees={false}>
        <g transform={`translate(960 ${940 + 22 * u}) rotate(${14 * u})`}><Bison x={0} y={0} s={0.85} t={t} /></g>
        <Dust x={960} y={940} t={t} />
        <FurPerson x={420} y={985} s={0.65} t={t} spear coat={COATS[0]} />
      </IceScene></Cam>
      <Title t={t - 4} text="A BISON BROUGHT DOWN" size={84} />
    </g>
  );
};
// S6 (10.3): cut it up and carry it
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.3, 1.4]}><IceScene t={t} id="ic6" tone="day" snow={0.2} wallTop={470} trees={false}>
      <Meat x={960} y={975} s={1.1} />
      <FurPerson x={560} y={990} s={0.7} t={t} coat={COATS[2]} /><FurPerson x={1370} y={990} s={0.7} t={t + 8} flip coat={COATS[1]} />
    </IceScene></Cam>
    <Title t={t - 4} text="CUT IT UP AND CARRY IT" size={80} />
  </g>
);
// S7 (12.6): a bear walking toward you
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.15, 1.35]}><IceScene t={t} id="ic7" tone="dusk" snow={0.25} wallTop={450} trees={false}>
      <BearWalk x={lerp(1480, 1060, easeOut(clamp(t / 40)))} y={985} s={0.95} t={t} walk={1} legs={1.4} flip />
      <FurPerson x={380} y={985} s={0.6} t={t} scared={1} coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 4} text="A BEAR" size={120} color="#FF8A6A" />
  </g>
);
// S8 (14.1): a pack of wolves
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.1, 1.05]}><IceScene t={t} id="ic8" tone="storm" snow={0.6} wind={0.3} wallTop={430}>
      <Wolf x={1500 - t * 1.5} y={880} s={0.55} t={t} walk={1} flip /><Wolf x={1250 - t * 2} y={940} s={0.75} t={t + 5} walk={1} flip /><Wolf x={1560 - t * 2} y={970} s={0.7} t={t + 12} walk={1} flip />
      <FurPerson x={330} y={980} s={0.55} t={t} scared={1} coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 4} text="A PACK OF WOLVES" size={96} color="#FF8A6A" />
  </g>
);
// S9 (15.9): fight them for it?
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.2, 1.3]}><IceScene t={t} id="ic9" tone="dusk" snow={0.3} wallTop={450} trees={false}>
      <FurPerson x={560} y={985} s={0.85} t={t} spear scared={0.6} coat={COATS[0]} />
      <BearWalk x={1380} y={985} s={0.85} t={t} walk={0.4} legs={1.4} flip />
    </IceScene></Cam>
    <Title t={t - 4} text="FIGHT THEM FOR IT?" size={92} color="#FFE27A" />
  </g>
);
// S10 (17.5): walk away
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.1, 1.2]}><IceScene t={t} id="ic10" tone="dusk" snow={0.3} wallTop={440} trees={false}>
      <Meat x={1130} y={965} s={0.8} /><BearWalk x={1480} y={980} s={0.7} t={t} walk={0.3} legs={1.4} flip />
      <FurPerson x={lerp(780, 380, easeOut(clamp(t / 50)))} y={985} s={0.7} t={t} walk={1} flip coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 4} text="OR WALK AWAY?" size={104} />
  </g>
);
// S11 (19.0): hundreds of pounds of food
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><Meat x={640} y={680} s={2.2} /><Meat x={1300} y={760} s={1.9} /><Meat x={1000} y={480} s={1.5} /></Cam>
    <Caption x={960} y={170} t={t - 2} text="HUNDREDS OF POUNDS OF FOOD" size={74} />
  </g>
);
// S12 (20.2): your family needs
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.3, 1.4]}><IceScene t={t} id="ic12" tone="night" snow={0.4} wallTop={480}>
      <Campfire x={960} y={1000} s={0.7} t={t} id="ic12f" />
      <FurPerson x={560} y={990} s={0.6} t={t} coat={COATS[2]} /><FurPerson x={1370} y={990} s={0.6} t={t + 5} flip coat={COATS[3]} /><FurPerson x={720} y={1010} s={0.38} t={t + 9} coat={COATS[1]} /><FurPerson x={1210} y={1010} s={0.38} t={t + 2} flip coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 4} text="YOUR FAMILY NEEDS IT" size={84} />
  </g>
);
// S13 (21.8): that's how the predators shaped human life
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <g transform={`translate(960 640) scale(${backOut(clamp(t / 10))})`}><IceIcon kind="person" x={0} y={0} r={150} /></g>
      {[[420, 470, 'lion', 6, 640, 540], [1500, 470, 'bear', 10, 1280, 540]].map(([x, y, k, at, ax, ay], i) => (
        <g key={i}><g transform={`translate(${x} ${y}) scale(${backOut(clamp((t - (at as number)) / 9))})`}><IceIcon kind={k as any} x={0} y={0} r={120} /></g>
          <Arrow x1={(x as number) + (i ? -150 : 150)} y1={(y as number) + 60} x2={ax as number} y2={ay as number} a={clamp((t - (at as number) - 8) / 14)} /></g>))}
      {[[420, 830, 14, 640, 740], [1500, 830, 18, 1280, 740]].map(([x, y, at, ax, ay], i) => (
        <g key={i}><g transform={`translate(${x} ${y}) scale(${backOut(clamp((t - (at as number)) / 9))})`}><circle r={142} fill="#0E2438" opacity={0.9} stroke="#F6EFE3" strokeWidth={6} />{i === 0 ? <Smilodon x={-14} y={70} s={0.32} /> : <Wolf x={-14} y={70} s={0.34} />}</g>
          <Arrow x1={(x as number) + (i ? -150 : 150)} y1={(y as number) - 60} x2={ax as number} y2={ay as number} a={clamp((t - (at as number) - 8) / 14)} /></g>))}
    </Cam>
    <Caption x={960} y={150} t={t - 6} text="PREDATORS SHAPED HUMAN LIFE" size={70} />
  </g>
);
// S14 (24.4): not by eating people
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
      <g transform={`translate(620 640) scale(${backOut(clamp(t / 9))})`}><IceIcon kind="person" x={0} y={0} r={170} /></g>
      <g transform={`translate(1300 640) scale(${backOut(clamp((t - 4) / 9))})`}><IceIcon kind="lion" x={0} y={0} r={170} /></g>
      <Cross x={970} y={640} t={t - 8} s={1.8} />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="NOT BY EATING PEOPLE" size={84} color="#FF8A6A" />
  </g>
);
// S15 (25.8): turning every meal
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />{[[380, 650, 1.5], [940, 600, 2.0], [1460, 660, 1.5]].map(([x, y, s], i) => <g key={i} transform={`translate(${x} ${y}) scale(${backOut(clamp((t - i * 5) / 9))})`}><Meat x={0} y={0} s={s as number} /></g>)}</Cam>
    <Caption x={960} y={170} t={t - 2} text="EVERY MEAL..." size={104} />
  </g>
);
// S16 (27.6): a negotiation
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.25, 1.3]}><IceScene t={t} id="ic16" tone="dusk" snow={0.25} wallTop={450} trees={false}>
      <FurPerson x={520} y={985} s={0.8} t={t} coat={COATS[0]} /><Meat x={960} y={965} s={0.7} /><BearWalk x={1400} y={985} s={0.8} t={t} walk={0} legs={1.4} flip />
    </IceScene></Cam>
    <Title t={t - 4} text="A NEGOTIATION" size={110} color="#FFE27A" />
  </g>
);
// S17 (29.0): the thing that kept people alive
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.25, 1.35]}><IceScene t={t} id="ic17" tone="night" snow={0.4} wallTop={480}>
      <Campfire x={960} y={1000} s={0.8} t={t} id="ic17f" />
      <Meat x={620} y={995} s={0.45} /><FurPerson x={470} y={990} s={0.6} t={t} coat={COATS[2]} /><FurPerson x={1420} y={990} s={0.6} t={t + 5} flip coat={COATS[3]} />
    </IceScene></Cam>
    <Title t={t - 4} text="WHAT KEPT PEOPLE ALIVE" size={82} />
  </g>
);
// S18 (31.9): the most danger
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.15]}><IceScene t={t} id="ic18" tone="storm" snow={0.5} wallTop={440} trees={false}>
      <Mammoth x={lerp(960, 1010, easeOut(clamp(t / 50)))} y={1000} s={0.85} t={t} walk={0.4} />
      <FurPerson x={330} y={1000} s={0.45} t={t} spear scared={1} coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 4} text="THE MOST DANGER" size={100} color="#FF8A6A" />
  </g>
);
// S19 (34.0): the hunt
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><SpearPoint x={960} y={640} s={1.3} rot={kf(t, [[0, -8], [len, 8]])} /></Cam>
    <Caption x={960} y={140} t={t} text="THE HUNT" size={130} color="#FFE27A" />
  </g>
);
// S20 (34.9): eat well
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={790} z={[1.3, 1.4]}><IceScene t={t} id="ic20" tone="night" snow={0.3} wallTop={480}>
      <Campfire x={960} y={1000} s={0.75} t={t} id="ic20f" />
      <Meat x={650} y={1000} s={0.6} /><Meat x={1290} y={1000} s={0.5} /><FurPerson x={470} y={985} s={0.55} t={t} coat={COATS[1]} /><FurPerson x={1500} y={985} s={0.55} t={t + 6} flip coat={COATS[3]} />
    </IceScene></Cam>
    <Title t={t - 4} text="EAT WELL IN ICE AGE AMERICA" size={74} />
  </g>
);
// S21 (37.5): go after animals
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1020]])} cy={680} z={[1.1, 1.1]}><IceScene t={t} id="ic21" tone="day" snow={0.2} wallTop={430} wind={0.3}>
      <Mammoth x={1330} y={900} s={0.36} t={t} walk={0.8} /><Mammoth x={1000} y={925} s={0.3} t={t + 9} walk={0.8} /><Mammoth x={1620} y={925} s={0.28} t={t + 16} walk={0.8} />
      <Band t={t} x={500 + t * 2} y={975} s={0.5} walk={1} />
    </IceScene></Cam>
    <Title t={t - 4} text="GO AFTER THE HERD" size={92} />
  </g>
);
// S22 (39.7): as heavy as a school bus
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 100 860 L 1820 860" stroke="#F6EFE3" strokeWidth={9} />
      <SchoolBus x={500} y={860} s={0.95} /><Mammoth x={1200} y={860} s={0.62} t={t} />
      <path d="M 800 700 L 920 700 M 800 750 L 920 750" stroke="#FFE27A" strokeWidth={16} strokeLinecap="round" />
    </Cam>
    <Caption x={960} y={190} t={t - 2} text="HEAVY AS A SCHOOL BUS" size={84} color="#FFE27A" />
  </g>
);
// S23 (41.3): a mammoth
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.12]}><IceScene t={t} id="ic23" tone="day" snow={0.25} wallTop={400}><Mammoth x={780} y={1010} s={1.0} t={t} walk={0.6} /></IceScene></Cam>
    <Title t={t - 2} text="A MAMMOTH" size={120} color="#FFE27A" />
  </g>
);
// S24 (42.3): a mastodon
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.12]}><IceScene t={t} id="ic24" tone="dusk" snow={0.25} wallTop={400} trees><Mastodon x={760} y={1010} s={1.05} t={t} walk={0.6} /></IceScene></Cam>
    <Title t={t - 2} text="A MASTODON" size={120} color="#FFE27A" />
  </g>
);
// S25 (43.4): how do you kill that?
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="ic25" tone="storm" snow={0.5} wallTop={420} trees={false}>
      <Mammoth x={1000} y={1010} s={0.95} t={t} walk={0.3} /><FurPerson x={330} y={1010} s={0.5} t={t} scared={1} coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 4} text="HOW DO YOU KILL THAT?" size={86} />
  </g>
);
// S26 (45.3): not with a stick
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.08]}><IceScene t={t} id="ic26" tone="dusk" snow={0.3} wallTop={420} trees={false}>
      <Mammoth x={1180} y={1010} s={0.85} t={t} walk={0.3} /><FurPerson x={480} y={1000} s={0.7} t={t} coat={COATS[0]} />
      <path d="M 660 990 L 730 540" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M 660 990 L 730 540" stroke="#8A5E3C" strokeWidth={14} strokeLinecap="round" />
    </IceScene></Cam>
    <Cross x={700} y={760} t={t - 4} s={1.3} />
    <Title t={t - 2} text="NOT WITH A STICK" size={100} color="#FF8A6A" />
  </g>
);
// S27 (46.6): teamwork
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.12]}><IceScene t={t} id="ic27" tone="day" snow={0.2} wallTop={420} trees={false}>
      <Mammoth x={1120} y={1000} s={0.8} t={t} walk={0.4} />
      <Band t={t} x={540} y={985} s={0.5} walk={0.8} />
    </IceScene></Cam>
    <Title t={t - 2} text="TEAMWORK" size={120} color="#FFE27A" />
  </g>
);
// S28 (47.9): clever tools
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {[[480, 0], [960, 5], [1440, 10]].map(([x, at], i) => <g key={i} transform={`translate(${x} 620) scale(${backOut(clamp((t - (at as number)) / 9))})`}>{i === 1 ? <Atlatl x={0} y={0} s={0.62} rot={-10} /> : <SpearPoint x={0} y={0} s={i === 0 ? 0.85 : 0.75} rot={i === 0 ? 0 : 14} />}</g>)}
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="CLEVER TOOLS" size={104} />
  </g>
);
// S29 (49.0): the atlatl
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><Atlatl x={810} y={640} s={1.3} rot={kf(t, [[0, -10], [len, -4]])} /></Cam>
    <Caption x={960} y={170} t={t - 2} text="THE ATLATL" size={120} color="#FFE27A" />
  </g>
);
// S30 (51.1): a spear-thrower (photo slot)
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p12" id="atlatl-museum" kind="image" want="Museum photo of an atlatl (spear-thrower) with a dart or hook visible" search="atlatl spear thrower museum" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.1]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 2} text="A SPEAR-THROWER" size={90} color="#FFE27A" />
  </g>
);
// S31 (52.4): an extra-long arm
export const S31: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 8) / 22));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
        <path d="M 240 640 L 760 640" stroke={INK} strokeWidth={118} strokeLinecap="round" /><path d="M 240 640 L 760 640" stroke="#8A5E3C" strokeWidth={96} strokeLinecap="round" />
        <circle cx={790} cy={640} r={62} fill="#C98E68" stroke={INK} strokeWidth={9} />
        <g opacity={u}><Atlatl x={lerp(1900, 1100, u)} y={640} s={0.8} dart={false} /></g>
        <Measure x1={240} y1={800} x2={790} y2={800} a={clamp(t / 12)} color="#F6EFE3" />
        <Measure x1={860} y1={800} x2={1324} y2={800} a={clamp((t - 22) / 14)} />
      </Cam>
      <Caption x={515} y={920} t={t - 4} text="YOUR ARM" size={52} />
      <Caption x={1092} y={920} t={t - 26} text="+ ATLATL" size={52} color="#FFE27A" />
      <Caption x={960} y={170} t={t - 2} text="AN EXTRA-LONG ARM" size={92} />
    </g>
  );
};
