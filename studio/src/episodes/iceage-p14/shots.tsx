import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, Mammoth, Mastodon, FurPerson, IceIcon, BigWord, IceBoard, Shade, Measure, NAMap, naPt, Pin, SpearPoint, Atlatl, Dart, BonePoint, Ribs, Trowel, DigPit, Duck, Plant, Fish, Rabbit, Sloth, Bison, BearWalk, Campfire, Wolf } from '../../engine';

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
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; a?: number }> = ({ x1, y1, x2, y2, color = '#F6EFE3', a = 1 }) => {
  const u = clamp(a), ex = x1 + (x2 - x1) * u, ey = y1 + (y2 - y1) * u, ang = Math.atan2(y2 - y1, x2 - x1);
  const h = (r: number) => `${ex - Math.cos(ang + r) * 46} ${ey - Math.sin(ang + r) * 46}`;
  return <g opacity={u > 0 ? 1 : 0}><path d={`M ${x1} ${y1} L ${ex} ${ey} M ${h(0.5)} L ${ex} ${ey} L ${h(-0.5)}`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${x1} ${y1} L ${ex} ${ey} M ${h(0.5)} L ${ex} ${ey} L ${h(-0.5)}`} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
/** A dart in flight on an arc from (x0,y0) to (x1,y1), launched at frame `at` and landing `dur` frames later. */
const flight = (t: number, at: number, dur: number, x0: number, y0: number, x1: number, y1: number, arc: number) => {
  const u = clamp((t - at) / dur), x = lerp(x0, x1, u), y = lerp(y0, y1, u) - arc * Math.sin(Math.PI * u);
  const dx = x1 - x0, dy = (y1 - y0) - arc * Math.PI * Math.cos(Math.PI * u);
  return { x, y, rot: (Math.atan2(dy, dx) * 180) / Math.PI, u };
};
const Burst: React.FC<{ x: number; y: number; t: number; at: number; r?: number }> = ({ x, y, t, at, r = 150 }) => {
  const u = clamp((t - at) / 12);
  if (u <= 0 || u >= 1) return null;
  return <g opacity={1 - u}>{Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <path key={i} d={`M ${x + Math.cos(a) * r * 0.4 * (0.4 + u)} ${y + Math.sin(a) * r * 0.4 * (0.4 + u)} L ${x + Math.cos(a) * r * (0.5 + u)} ${y + Math.sin(a) * r * (0.5 + u)}`} stroke="#FFE27A" strokeWidth={14} strokeLinecap="round" />; })}</g>;
};
const Meat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={10} rx={150} ry={26} fill="#000" opacity={0.28} />
    {[[-80, -30, 110, 60, -8], [40, -50, 120, 66, 6], [-10, -90, 100, 58, -3], [100, -20, 90, 54, 10]].map(([cx, cy, w, h, r], i) => (
      <g key={i} transform={`rotate(${r} ${cx} ${cy})`}>
        <rect x={cx - w / 2} y={cy - h / 2} width={w} height={h} rx={28} fill={i % 2 ? '#A9362E' : '#C24A3C'} stroke={INK} strokeWidth={8} />
        <path d={`M ${cx - w / 2 + 18} ${cy - 6} q 24 -16 48 0`} stroke="#F2C8B8" strokeWidth={8} fill="none" strokeLinecap="round" />
      </g>
    ))}
  </g>
);
const Smell: React.FC<{ t: number; x1: number; x2: number; y: number }> = ({ t, x1, x2, y }) => (
  <g>{[0, 1, 2].map((i) => {
    const k = ((t / 40 + i / 3) % 1), x = lerp(x1, x2, k), a = Math.sin(Math.PI * k);
    return <path key={i} d={`M ${x - 70} ${y + i * 50 - 50} q 20 -34 40 0 q 20 34 40 0`} stroke="#E8F6FF" strokeWidth={12} fill="none" strokeLinecap="round" opacity={a * 0.85} />;
  })}</g>
);
const Warn: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = '#FFC93C' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -210 L 220 160 L -220 160 Z" fill={color} stroke={INK} strokeWidth={22} strokeLinejoin="round" />
    <path d="M 0 -90 L 0 50" stroke={INK} strokeWidth={48} strokeLinecap="round" /><circle cx={0} cy={110} r={26} fill={INK} />
  </g>
);
const Check: React.FC<{ x: number; y: number; s?: number; a?: number }> = ({ x, y, s = 1, a = 1 }) => {
  const u = clamp(a);
  return <g transform={`translate(${x} ${y}) scale(${s * backOut(u)})`} opacity={u > 0 ? 1 : 0}><circle r={170} fill="#173F60" stroke="#F6EFE3" strokeWidth={10} /><path d="M -90 10 L -30 80 L 100 -80" stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M -90 10 L -30 80 L 100 -80" stroke="#7BE08A" strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};

// "iceage" part 14: small prey, the dangers (mastodon, bison, sloth), then the bear test.
// S1 (0.0): Fish
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><Fish x={960} y={520} s={3.6} t={t} /></Cam>
    <Caption x={960} y={880} t={t - 2} text="FISH" size={130} />
  </g>
);
// S2 (1.0): Ducks
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><Duck x={960} y={770} s={3.2} t={t} /></Cam>
    <Caption x={960} y={900} t={t - 2} text="DUCKS" size={130} />
  </g>
);
// S3 (1.8): Rabbits
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><Rabbit x={960} y={870} s={1.9} t={t} /></Cam>
    <Caption x={960} y={920} t={t - 2} text="RABBITS" size={130} />
  </g>
);
// S4 (2.7): Plants
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><Plant kind="berries" x={960} y={820} s={2.4} t={t} /></Cam>
    <Caption x={960} y={920} t={t - 2} text="PLANTS" size={130} />
  </g>
);
// S5 (3.5): the mammoth was the jackpot
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="ic5" tone="day" snow={0.2} wallTop={430} trees={false}>
      <Mammoth x={960} y={1020} s={1.0} t={t} />
      {[[520, 560, 1], [1400, 540, 0.8], [1250, 420, 0.6], [680, 440, 0.7]].map(([x, y, k], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${backOut(clamp((t - (6 + i * 4)) / 8)) * k}) rotate(${t * 2 + i * 20})`}>
          <path d="M 0 -60 L 16 -16 L 60 0 L 16 16 L 0 60 L -16 16 L -60 0 L -16 -16 Z" fill="#FFE27A" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        </g>
      ))}
    </IceScene></Cam>
    <Title t={t - 2} text="THE JACKPOT" size={130} color="#FFE27A" />
  </g>
);
// S6 (5.1): not the daily special
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <g transform="translate(560 640)"><IceIcon kind="mammoth" x={0} y={0} r={190} /></g>
      <Cross x={560} y={640} t={t - 12} s={1.4} />
      <g transform={`translate(1280 ${660 + (1 - easeOut(clamp(t / 10))) * 40})`}>
        <Rabbit x={-260} y={60} s={0.75} t={t} /><Duck x={0} y={50} s={0.95} t={t} /><Fish x={250} y={-30} s={1.2} t={t} />
      </g>
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="NOT THE DAILY SPECIAL" size={92} />
  </g>
);
// S7 (6.7): every hunt was dangerous
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const pulse = 1 + 0.05 * Math.sin(t / 3);
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
        <Warn x={960} y={610} s={1.2 * pulse * backOut(clamp(t / 10))} />
      </Cam>
      <Caption x={960} y={170} t={t - 2} text="EVERY HUNT" size={100} />
      <Caption x={960} y={1000} t={t - 8} text="WAS DANGEROUS" size={104} color="#FF8A6A" />
    </g>
  );
};
// S8 (8.6): a mastodon could trample you
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 50));
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.12]}><IceScene t={t} id="ic8" tone="storm" snow={0.3} wallTop={430} trees={false}>
        <FurPerson x={560} y={990} s={0.75} t={t} scared={1} coat={COATS[2]} />
        <Mastodon x={lerp(1900, 1180, u)} y={1000} s={0.9} t={t} walk={1} flip />
      </IceScene></Cam>
      <Title t={t - 2} text="A MASTODON COULD TRAMPLE YOU" size={64} />
    </g>
  );
};
// S9 (10.7): a giant bison
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1000]])} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="ic9" tone="day" snow={0.2} wallTop={430} trees={false}>
      <Bison x={880 + t * 2} y={1010} s={1.0} t={t} walk={0.5} />
    </IceScene></Cam>
    <Title t={t - 2} text="A GIANT BISON" size={110} />
  </g>
);
// S10 (12.0): even bigger than the ones today
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 120 800 L 1800 800" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M 120 800 L 1800 800" stroke="#F6EFE3" strokeWidth={8} strokeLinecap="round" opacity={0.7} />
      <Bison x={500} y={780} s={0.55 * backOut(clamp(t / 10))} t={t} />
      <Bison x={1250} y={780} s={0.95 * backOut(clamp((t - 14) / 12))} t={t + 5} />
    </Cam>
    <Caption x={500} y={900} t={t - 6} text="TODAY" size={72} />
    <Caption x={1250} y={900} t={t - 20} text="ICE AGE" size={72} color="#FFE27A" />
    <Caption x={960} y={150} t={t - 2} text="EVEN BIGGER" size={100} />
  </g>
);
// S11 (13.8): toss you like a doll
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const u = clamp((t - 14) / 34);
  const px = lerp(640, 330, u), py = 960 - 520 * Math.sin(Math.PI * Math.min(1, u * 1.1)) , rot = lerp(0, -330, u);
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="ic11" tone="storm" snow={0.3} wallTop={430} trees={false}>
        <Bison x={lerp(1500, 1000, easeOut(clamp(t / 18)))} y={1010} s={0.85} t={t} walk={0.8} flip />
        <g transform={`translate(${px} ${t < 14 ? 990 : py}) rotate(${t < 14 ? 0 : rot})`}><FurPerson x={0} y={t < 14 ? 0 : 150} s={0.7} t={t} scared={1} coat={COATS[3]} /></g>
      </IceScene></Cam>
      <Title t={t - 2} text="TOSS YOU LIKE A DOLL" size={96} color="#FF8A6A" />
    </g>
  );
};
// S12 (15.5): giant ground sloths were slow
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 980]])} cy={700} z={[1.0, 1.1]}><IceScene t={t} id="ic12" tone="day" snow={0.15} wallTop={430} trees={false}>
      <Sloth x={940 + t * 1.2} y={1030} s={0.95} t={t} />
      <FurPerson x={420} y={1000} s={0.7} t={t} coat={COATS[0]} />
    </IceScene></Cam>
    <Title t={t - 2} text="GIANT GROUND SLOTHS" size={96} />
  </g>
);
// S13 (17.6): the biggest had claws about a foot long
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const u = backOut(clamp(t / 12));
  const claw = (x: number, r: number, k: number) => (
    <g transform={`translate(${x} 470) rotate(${r}) scale(${k})`}>
      <path d="M -50 0 C -60 220 20 400 120 520 C 60 340 70 160 60 0 Z" fill="#F4EAD2" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
      <path d="M -30 30 C -30 200 20 330 70 420" stroke="#C9B994" strokeWidth={10} fill="none" strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.07]}><IceBoard t={t} />
        <g transform={`translate(0 ${(1 - u) * 60})`} opacity={clamp(u)}>
          <path d="M 560 380 C 700 300 1100 300 1300 400 L 1300 480 L 560 480 Z" fill="#8A7556" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
          {claw(700, 8, 1.0)}{claw(880, 3, 1.1)}{claw(1060, -2, 1.1)}{claw(1230, -10, 1.0)}
        </g>
        <Measure x1={1460} y1={470} x2={1460} y2={990} a={clamp((t - 18) / 24)} />
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="CLAWS ABOUT A FOOT LONG" size={84} />
      <Caption x={1700} y={760} t={t - 36} text="1 FOOT" size={72} color="#FFE27A" anchor="middle" />
    </g>
  );
};
// S14 (20.2): one injury, far from camp
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.06]}><IceScene t={t} id="ic14" tone="dusk" snow={0.4} wallTop={440} trees={false} wind={0.3}>
      <Campfire x={260} y={900} s={0.5} t={t} id="cf14" />
      <FurPerson x={1500} y={1000} s={0.62} t={t} scared={1} coat={COATS[1]} />
      <Measure x1={380} y1={1060} x2={1420} y2={1060} a={clamp((t - 6) / 30)} />
    </IceScene></Cam>
    <Title t={t - 2} text="FAR FROM CAMP" size={110} />
  </g>
);
// S15 (22.3): could be the end
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const fall = easeOut(clamp(t / 16));
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="ic15" tone="storm" snow={0.6} wind={0.4} wallTop={440} trees={false} dim={0.25}>
        <g transform={`translate(960 1010) rotate(${-84 * fall})`}><FurPerson x={0} y={0} s={0.85} t={0} coat={COATS[1]} /></g>
      </IceScene></Cam>
      <Title t={t - 2} text="THE END" size={150} color="#FF8A6A" />
    </g>
  );
};
// S16 (23.4): so let's test you
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(960 600) scale(${backOut(clamp(t / 10))}) rotate(${Math.sin(t / 8) * 3})`}>
        <rect x={-380} y={-260} width={760} height={520} rx={40} fill="#173F60" stroke="#F6EFE3" strokeWidth={12} />
        <BigWord x={0} y={90} text="?" size={420} color="#FFE27A" />
      </g>
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="LET'S TEST YOU" size={110} />
  </g>
);
// S17 (24.9): your group has just brought down a bison
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="ic17" tone="day" snow={0.2} wallTop={430} trees={false}>
      <g transform="translate(1000 1040) rotate(-9)"><Bison x={0} y={0} s={0.82} t={0} /></g>
      <Dart x={1000} y={760} s={0.5} rot={95} /><Dart x={1130} y={790} s={0.5} rot={80} />
      <Band t={t} x={520} y={1000} s={0.55} spears />
    </IceScene></Cam>
    <Title t={t - 2} text="YOU BROUGHT DOWN A BISON" size={78} />
  </g>
);
// S18 (27.7): everyone's busy cutting up the meat
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1000]])} cy={700} z={[1.05, 1.15]}><IceScene t={t} id="ic18" tone="day" snow={0.2} wallTop={430} trees={false}>
      <g transform="translate(980 1040) rotate(-9)"><Bison x={0} y={0} s={0.82} t={0} /></g>
      <Band t={t} x={760} y={1010} s={0.6} spears={false} />
      <Meat x={1500} y={1010} s={0.9 * backOut(clamp((t - 6) / 12))} />
    </IceScene></Cam>
    <Title t={t - 2} text="BUSY CUTTING UP THE MEAT" size={80} />
  </g>
);
// S19 (29.8): a hundred yards away
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.04]}><IceScene t={t} id="ic19" tone="day" snow={0.2} wallTop={430} trees={false}>
      <FurPerson x={380} y={1000} s={0.85} t={t} coat={COATS[0]} />
      <BearWalk x={1600} y={880} s={0.2} t={t} walk={0.4} flip hump />
      <Measure x1={500} y1={1050} x2={1560} y2={1050} a={clamp((t - 6) / 30)} />
    </IceScene></Cam>
    <Title t={t - 2} text="100 YARDS AWAY" size={110} color="#FFE27A" />
  </g>
);
// S20 (31.8): a giant short-faced bear walking toward you
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 90));
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="ic20" tone="storm" snow={0.3} wallTop={430} trees={false} wind={0.2}>
        <FurPerson x={300} y={1010} s={0.55} t={t} scared={1} coat={COATS[0]} />
        <BearWalk x={lerp(1850, 1250, u)} y={lerp(900, 1020, u)} s={lerp(0.35, 0.95, u)} t={t} walk={1} flip hump legs={1.5} />
      </IceScene></Cam>
      <Title t={t - 2} text="A GIANT SHORT-FACED BEAR" size={78} color="#FF8A6A" />
    </g>
  );
};
// S21 (35.1): it's smelled the meat
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="ic21" tone="day" snow={0.2} wallTop={430} trees={false}>
      <Meat x={360} y={1010} s={1.0} />
      <Smell t={t} x1={500} x2={1000} y={900} />
      <BearWalk x={1560} y={1030} s={0.8} t={t} walk={0.2} flip hump legs={1.5} />
    </IceScene></Cam>
    <Title t={t - 2} text="IT SMELLED THE MEAT" size={96} />
  </g>
);
// S22 (36.4): nobody has a spear in their hand
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.06]}><IceScene t={t} id="ic22" tone="day" snow={0.2} wallTop={430} trees={false}>
      <Band t={t} x={520} y={1010} s={0.6} spears={false} />
      {[0, 1, 2].map((i) => <g key={i}><path d={`M ${1580 + i * 50} 1010 L ${1520 + i * 50} 560`} stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d={`M ${1580 + i * 50} 1010 L ${1520 + i * 50} 560`} stroke="#B08450" strokeWidth={9} strokeLinecap="round" /></g>)}
      <Measure x1={900} y1={1070} x2={1480} y2={1070} a={clamp((t - 14) / 24)} color="#FF8A6A" />
    </IceScene></Cam>
    <Title t={t - 2} text="NOBODY HAS A SPEAR IN HAND" size={72} color="#FF8A6A" />
  </g>
);
// S23 (38.5): what do you do?
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
      <g transform={`translate(960 600) scale(${backOut(clamp(t / 10))})`}><BigWord x={0} y={150} text="?" size={560} color="#FFE27A" /></g>
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="WHAT DO YOU DO?" size={110} />
  </g>
);
const Duel: React.FC<{ t: number; a?: number; gap?: number }> = ({ t, a = 0, gap = 0 }) => (
  <g><IceIcon kind="person" x={460 - gap} y={560} r={190} /><IceIcon kind="bear" x={1460} y={560} r={190} /></g>
);
// S24 (39.6): charge and try to scare it off
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 30));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <IceIcon kind="person" x={lerp(380, 700, u)} y={580} r={190} /><IceIcon kind="bear" x={1500} y={580} r={190} />
        <Arrow x1={620} y1={820} x2={1180} y2={820} color="#FFE27A" a={clamp((t - 10) / 18)} />
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="CHARGE" size={120} color="#FFE27A" sub="TRY TO SCARE IT OFF" />
    </g>
  );
};
// S25 (41.9): stand and fight
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(${-Math.sin(t / 2) * 8 * clamp((t - 16) / 4)} 0)`}><Duel t={t} /></g>
      <g transform={`translate(960 580) scale(${backOut(clamp((t - 10) / 10))})`}><BigWord x={0} y={50} text="VS" size={170} color="#FF8A6A" /></g>
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="STAND AND FIGHT" size={110} color="#FF8A6A" />
  </g>
);
// S26 (43.5): back away slowly and leave the meat
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const u = clamp(t / 110);
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <Meat x={960} y={760} s={0.9} />
        <IceIcon kind="person" x={lerp(780, 330, u)} y={500} r={170} /><IceIcon kind="bear" x={lerp(1700, 1420, u)} y={500} r={170} />
        <Arrow x1={760} y1={880} x2={330} y2={880} color="#7BE08A" a={clamp((t - 12) / 40)} />
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="BACK AWAY SLOWLY" size={104} color="#7BE08A" />
      <Caption x={960} y={990} t={t - 40} text="LEAVE THE MEAT" size={80} color="#FFE27A" />
    </g>
  );
};
// S27 (47.5): pick one
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {['CHARGE', 'FIGHT', 'BACK AWAY'].map((w, i) => (
        <g key={i} transform={`translate(${420 + i * 540} 610) scale(${backOut(clamp((t - i * 3) / 8))})`}>
          <rect x={-230} y={-210} width={460} height={420} rx={34} fill="#173F60" stroke="#F6EFE3" strokeWidth={10} />
          <BigWord x={0} y={50} text={`${i + 1}`} size={230} color="#FFE27A" />
          <Caption x={0} y={170} t={20} text={w} size={50} />
        </g>
      ))}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="PICK ONE" size={120} />
  </g>
);
// S28 (48.3): if you picked fight, you're in trouble
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const shrink = lerp(1, 0.7, easeOut(clamp((t - 20) / 30)));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <IceIcon kind="person" x={500} y={580} r={190 * shrink} /><IceIcon kind="bear" x={1380} y={580} r={190 * (2 - shrink)} />
        <Cross x={500} y={580} t={t - 24} s={1.8} />
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="FIGHT" size={120} color="#FF8A6A" />
      <Caption x={960} y={960} t={t - 40} text="YOU'RE IN TROUBLE" size={96} color="#FF8A6A" />
    </g>
  );
};
// S29 (51.5): if you backed away, you're probably right
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <Check x={960} y={560} s={1.3} a={(t - 6) / 10} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="BACK AWAY" size={110} color="#7BE08A" />
    <Caption x={960} y={960} t={t - 26} text="PROBABLY RIGHT" size={96} color="#FFE27A" />
  </g>
);
