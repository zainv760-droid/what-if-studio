import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, Mammoth, Mastodon, FurPerson, IceIcon, BigWord, IceBoard, Shade, Measure, NAMap, naPt, Pin, SpearPoint, Atlatl, Dart, BonePoint, Ribs, Trowel, DigPit, Duck, Plant, Fish, Rabbit, Sloth, Bison, BearWalk, Campfire, Wolf, IceLion, Hand } from '../../engine';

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

const Lens: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M 120 120 L 300 300" stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d="M 120 120 L 300 300" stroke="#8A5E3C" strokeWidth={46} strokeLinecap="round" />
    <circle cx={0} cy={0} r={150} fill="#CFE8F4" opacity={0.35} stroke={INK} strokeWidth={34} /><circle cx={0} cy={0} r={150} fill="none" stroke="#F6EFE3" strokeWidth={16} />
    <path d="M -90 -60 C -60 -100 -20 -112 20 -108" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);
const Germ: React.FC<{ x: number; y: number; s?: number; t?: number; c?: string }> = ({ x, y, s = 1, t = 0, c = '#8FD16A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${Math.sin(t / 12 + x) * 8})`}>
    {Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <g key={i}><path d={`M ${Math.cos(a) * 42} ${Math.sin(a) * 42} L ${Math.cos(a) * 66} ${Math.sin(a) * 66}`} stroke={INK} strokeWidth={9} strokeLinecap="round" /><circle cx={Math.cos(a) * 70} cy={Math.sin(a) * 70} r={9} fill={c} stroke={INK} strokeWidth={5} /></g>; })}
    <circle r={48} fill={c} stroke={INK} strokeWidth={9} /><circle cx={-15} cy={-8} r={7} fill={INK} /><circle cx={15} cy={-8} r={7} fill={INK} /><path d="M -14 14 q 14 10 28 0" stroke={INK} strokeWidth={6} fill="none" strokeLinecap="round" />
  </g>
);
const Drop: React.FC<{ x: number; y: number; s?: number; c?: string }> = ({ x, y, s = 1, c = '#D8362B' }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 -30 C 20 0 26 18 0 24 C -26 18 -20 0 0 -30 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
);
/** A big hand centred in frame; children are drawn in the hand's own space (palm centre = 0,-40). */
const BigHand: React.FC<{ x?: number; y?: number; s?: number; t: number; children?: React.ReactNode }> = ({ x = 960, y = 715, s = 1.1, t, children }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><Hand x={0} y={0} s={1} t={t} />{children}</g>
);
const CutMark: React.FC<{ a?: number }> = ({ a = 1 }) => {
  const u = clamp(a);
  return (
    <g opacity={u > 0 ? 1 : 0}>
      <path d={`M -55 -80 L ${-55 + 100 * u} ${-80 + 80 * u}`} stroke="#8E1B16" strokeWidth={20} strokeLinecap="round" /><path d={`M -55 -80 L ${-55 + 100 * u} ${-80 + 80 * u}`} stroke="#E0382E" strokeWidth={11} strokeLinecap="round" />
      {u > 0.6 ? <Drop x={30} y={20} s={0.9} /> : null}
    </g>
  );
};
const Dice: React.FC<{ x: number; y: number; s?: number; rot?: number; n: number }> = ({ x, y, s = 1, rot = 0, n }) => {
  const P: Record<number, [number, number][]> = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  return (
    <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
      <rect x={-110} y={-110} width={220} height={220} rx={38} fill="#F6EFE3" stroke={INK} strokeWidth={14} />
      {P[n].map(([px, py], i) => <circle key={i} cx={px * 52} cy={py * 52} r={19} fill={INK} />)}
    </g>
  );
};
const Scale: React.FC<{ t: number }> = ({ t }) => {
  const ang = lerp(0, 11, easeOut(clamp((t - 14) / 22))) * Math.PI / 180, L = 420, cx = 960, cy = 430;
  const lx = cx - Math.cos(ang) * L, ly = cy - Math.sin(ang) * L, rx = cx + Math.cos(ang) * L, ry = cy + Math.sin(ang) * L;
  return (
    <g>
      <path d={`M ${cx} ${cy} L ${cx - 150} 900 L ${cx + 150} 900 Z`} fill="#B08450" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      {[[lx, ly], [rx, ry]].map(([px, py], i) => <path key={i} d={`M ${px} ${py} L ${px - 150} ${py + 260} M ${px} ${py} L ${px + 150} ${py + 260}`} stroke={INK} strokeWidth={9} />)}
      <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke="#F6EFE3" strokeWidth={18} strokeLinecap="round" />
      <path d={`M ${lx - 170} ${ly + 260} L ${lx + 170} ${ly + 260} L ${lx + 120} ${ly + 310} L ${lx - 120} ${ly + 310} Z`} fill="#8A5E3C" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M ${rx - 170} ${ry + 260} L ${rx + 170} ${ry + 260} L ${rx + 120} ${ry + 310} L ${rx - 120} ${ry + 310} Z`} fill="#8A5E3C" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <Meat x={lx} y={ry > ly ? ly + 262 : ly + 262} s={0.62} />
      <IceIcon kind="person" x={rx} y={ry + 120} r={120} />
      <circle cx={cx} cy={cy} r={26} fill="#FFE27A" stroke={INK} strokeWidth={9} />
    </g>
  );
};
const Bone: React.FC<{ x: number; y: number; s?: number; broke?: number }> = ({ x, y, s = 1, broke = 0 }) => {
  const b = clamp(broke);
  const half = (sgn: number) => (
    <g transform={`translate(${sgn * b * 40} ${b * 16 * sgn}) rotate(${sgn * b * 10})`}>
      <path d={`M ${sgn * 14} -50 L ${sgn * 360} -50 C ${sgn * 400} -120 ${sgn * 480} -80 ${sgn * 450} -22 C ${sgn * 500} 10 ${sgn * 420} 90 ${sgn * 360} 50 L ${sgn * 14} 50 L ${sgn * (14 + b * 24)} 20 L ${sgn * 14} 0 Z`} fill="#F4EAD2" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
    </g>
  );
  return <g transform={`translate(${x} ${y}) scale(${s})`}>{half(-1)}{half(1)}</g>;
};
const Soap: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-200} y={-110} width={400} height={220} rx={60} fill="#C9E7F7" stroke={INK} strokeWidth={14} /><path d="M -140 -50 q 90 -30 180 -10" stroke="#fff" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
    {[[-220, -150, 40], [230, -120, 28], [160, -190, 20], [-150, -200, 24]].map(([bx, by, r], i) => <circle key={i} cx={bx} cy={by + Math.sin(t / 10 + i) * 8} r={r} fill="#E8F6FF" stroke={INK} strokeWidth={6} opacity={0.9} />)}
  </g>
);
const Pill: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = -25 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <rect x={-200} y={-90} width={400} height={180} rx={90} fill="#F6EFE3" stroke={INK} strokeWidth={14} />
    <path d="M 0 -90 L 0 90 L 110 90 A 90 90 0 0 0 110 -90 Z" fill="#E0562E" stroke={INK} strokeWidth={14} strokeLinejoin="round" />
  </g>
);
const NoMark: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => <Cross x={x} y={y} t={t} s={s} />;

// "iceage" part 15: bears and stolen kills, one meal is not worth a life, the real killer: infection and broken bones.
// S1 (0.1): scientists think big bears
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(0 ${Math.sin(t / 10) * 8})`}><Lens x={640} y={520} s={1.3} rot={-8} /></g>
      <IceIcon kind="bear" x={1320} y={560} r={200 * backOut(clamp((t - 10) / 10))} />
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="SCIENTISTS THINK" size={100} />
    <Caption x={960} y={980} t={t - 12} text="BIG BEARS" size={96} color="#FFE27A" />
  </g>
);
// S2 (2.1): survived by stealing kills
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="ic2" tone="day" snow={0.2} wallTop={430} trees={false}>
      <g transform="translate(900 1040) rotate(-9)"><Bison x={0} y={0} s={0.62} t={0} /></g>
      <IceLion x={lerp(560, 330, easeOut(clamp((t - 14) / 30)))} y={1020} s={0.7} t={t} flip walk={0.2} />
      <BearWalk x={lerp(1900, 1380, easeOut(clamp(t / 50)))} y={1040} s={0.8} t={t} walk={1} flip hump legs={1.5} />
    </IceScene></Cam>
    <Title t={t - 2} text="STEALING KILLS" size={120} color="#FF8A6A" />
  </g>
);
// S3 (4.2): whether or not that's true
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <Check x={620} y={560} s={1.0} a={(t - 4) / 10} />
      <Cross x={1300} y={560} t={t - 16} s={2.0} />
      <BigWord x={960} y={640} text="OR" size={150} color="#FFE27A" />
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="TRUE OR NOT" size={110} />
  </g>
);
// S4 (5.7): the math is simple
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(560 600) scale(${backOut(clamp((t - 4) / 10))})`}><circle r={210} fill="#173F60" stroke="#7BE08A" strokeWidth={12} /><Meat x={0} y={50} s={0.8} /><BigWord x={0} y={-90} text="+" size={150} color="#7BE08A" /></g>
      <g transform={`translate(1360 600) scale(${backOut(clamp((t - 12) / 10))})`}><circle r={210} fill="#173F60" stroke="#FF8A6A" strokeWidth={12} /><IceIcon kind="person" x={0} y={30} r={130} /><BigWord x={0} y={-110} text="−" size={150} color="#FF8A6A" /></g>
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="THE MATH IS SIMPLE" size={100} />
  </g>
);
// S5 (7.0): one meal
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
      <Meat x={960} y={760} s={2.0 * backOut(clamp(t / 10))} />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="ONE MEAL" size={140} color="#FFE27A" />
  </g>
);
// S6 (8.2): isn't worth a life
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={560} z={[1.0, 1.0]}><IceBoard t={t} snow={0.1} /><Scale t={t} /></Cam>
    <Caption x={960} y={140} t={t - 2} text="NOT WORTH A LIFE" size={100} color="#FF8A6A" />
  </g>
);
// S7 (9.3): hunters who survived probably learned
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1000]])} cy={720} z={[1.05, 1.1]}><IceScene t={t} id="ic7" tone="day" snow={0.2} wallTop={430} trees={false}>
      <Band t={t} x={720 + t * 1.5} y={1000} s={0.75} spears />
    </IceScene></Cam>
    <Title t={t - 2} text="THE HUNTERS WHO SURVIVED" size={84} />
  </g>
);
// S8 (11.1): to give up food
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 50));
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.06]}><IceScene t={t} id="ic8" tone="day" snow={0.2} wallTop={430} trees={false}>
        <Meat x={1180} y={1010} s={1.0} />
        <BearWalk x={1690} y={1000} s={0.6} t={t} walk={0.3} flip hump legs={1.5} />
        {[0, 1, 2].map((i) => <FurPerson key={i} x={lerp(1000, 560, u) - i * 140} y={1000 + (i % 2) * 14} s={0.6} t={t + i * 9} walk={1} flip scared={0.6} coat={COATS[i]} />)}
      </IceScene></Cam>
      <Title t={t - 2} text="GIVE UP THE FOOD" size={100} />
    </g>
  );
};
// S9 (13.3): gamble with their bodies
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 20));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <IceIcon kind="person" x={500} y={600} r={190} />
        <Dice x={lerp(1900, 1160, u)} y={lerp(300, 620, u)} s={1.1} rot={t < 20 ? t * 26 : 14} n={t < 20 ? 1 + (Math.floor(t / 3) % 6) : 1} />
        <Dice x={lerp(1900, 1450, u)} y={lerp(200, 640, u)} s={0.9} rot={t < 20 ? -t * 22 : -10} n={t < 20 ? 1 + (Math.floor(t / 4) % 6) : 1} />
      </Cam>
      <Caption x={960} y={160} t={t - 2} text="GAMBLE" size={130} color="#FF8A6A" />
      <Caption x={960} y={990} t={t - 14} text="WITH THEIR BODIES" size={80} />
    </g>
  );
};
// S10 (15.0): meat can be replaced
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g opacity={1 - 0.5 * clamp((t - 10) / 8)}><Meat x={560} y={720} s={1.2} /></g>
      <Arrow x1={800} y1={600} x2={1130} y2={600} color="#7BE08A" a={clamp((t - 10) / 14)} />
      <g transform={`translate(1450 720) scale(${backOut(clamp((t - 22) / 10))})`}><Meat x={0} y={0} s={1.2} /></g>
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="MEAT CAN BE REPLACED" size={92} color="#7BE08A" />
  </g>
);
// S11 (16.7): a person with a broken arm can't
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <Bone x={960} y={560} s={1.0} broke={(t - 14) / 8} />
      {t >= 22 ? <g transform="translate(960 560)"><path d="M -30 -40 L 10 -10 L -14 20 L 24 50" stroke="#E0382E" strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g> : null}
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="A BROKEN ARM" size={110} />
    <Caption x={960} y={960} t={t - 52} text="CAN'T BE REPLACED" size={96} color="#FF8A6A" />
  </g>
);
// S12 (19.0): but if the bear didn't get you that day
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.06]}><IceScene t={t} id="ic12" tone="day" snow={0.2} wallTop={430} trees={false}>
      <FurPerson x={560} y={1000} s={0.85} t={t} coat={COATS[0]} />
      <BearWalk x={lerp(1050, 1450, easeOut(clamp(t / 60)))} y={1010} s={0.6} t={t} walk={1} hump legs={1.5} />
    </IceScene></Cam>
    <Title t={t - 2} text="THE BEAR DIDN'T GET YOU" size={84} />
  </g>
);
// S13 (21.1): something far more common that might
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <IceIcon kind="bear" x={380} y={620} r={110} />
      {Array.from({ length: 28 }).map((_, i) => <Germ key={i} x={760 + (i % 7) * 160 + (Math.floor(i / 7) % 2) * 50} y={380 + Math.floor(i / 7) * 150} s={0.8 * backOut(clamp((t - (6 + i * 1.4)) / 8))} t={t} c={i % 3 ? '#8FD16A' : '#B6E07A'} />)}
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="FAR MORE COMMON" size={104} color="#FFE27A" />
  </g>
);
// S14 (23.7): so what was the real killer
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(960 0) scale(${backOut(clamp(t / 10))})`}>
        <BigWord x={0} y={450} text="THE REAL" size={180} />
        <BigWord x={0} y={680} text="KILLER?" size={230} color="#FF8A6A" />
      </g>
    </Cam>
  </g>
);
// S15 (25.7): not a bear
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
      <IceIcon kind="bear" x={960} y={560} r={230} /><Cross x={960} y={560} t={t - 8} s={2.6} />
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="NOT A BEAR" size={120} />
  </g>
);
// S16 (26.8): not a lion
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
      <IceIcon kind="lion" x={960} y={560} r={230} /><Cross x={960} y={560} t={t - 8} s={2.6} />
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="NOT A LION" size={120} />
  </g>
);
// S17 (27.9): something much smaller
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <Germ x={960} y={600} s={0.45 + 1.6 * easeOut(clamp((t - 8) / 30))} t={t} />
    </Cam>
    <Caption x={960} y={160} t={t - 2} text="MUCH SMALLER" size={110} color="#8FD16A" />
  </g>
);
// S18 (29.5): think about a cut
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <BigHand t={t}><CutMark a={(t - 8) / 10} /></BigHand>
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="THINK ABOUT A CUT" size={100} />
  </g>
);
// S19 (30.7): today, you rinse it
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <BigHand t={t}><CutMark a={1} /></BigHand>
      {[0, 1, 2, 3, 4, 5].map((i) => { const k = ((t / 18 + i / 6) % 1); return <path key={i} transform={`translate(${860 + i * 38} ${200 + k * 560}) scale(1.4)`} d="M 0 -30 C 20 0 26 18 0 24 C -26 18 -20 0 0 -30 Z" fill="#7EC8F0" stroke={INK} strokeWidth={5} opacity={Math.sin(Math.PI * k)} />; })}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="TODAY: RINSE IT" size={100} color="#7EC8F0" />
  </g>
);
// S20 (32.4): and put on a bandage
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const u = backOut(clamp((t - 6) / 10));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <BigHand t={t}>
          <g transform={`translate(-10 -50) rotate(-35) scale(${u})`}><rect x={-130} y={-36} width={260} height={72} rx={30} fill="#E9C9A0" stroke={INK} strokeWidth={9} /><rect x={-48} y={-36} width={96} height={72} fill="#F6EFE3" stroke={INK} strokeWidth={6} /></g>
        </BigHand>
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="A BANDAGE" size={120} color="#7BE08A" />
    </g>
  );
};
// S21 (33.7): in Ice Age America
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={560} z={[1.25, 1.0]}><NAMap t={t} id="m21" ice={0.6} /></Cam>
    <Title t={t - 2} text="ICE AGE AMERICA" size={110} y={900} />
  </g>
);
// S22 (35.1): a scrape from a stone
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 6) / 20));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <BigHand t={t}><CutMark a={(t - 18) / 8} /></BigHand>
        <g transform={`translate(${lerp(1500, 820, u)} ${lerp(260, 470, u)})`}><SpearPoint x={0} y={0} s={0.5} rot={55} /></g>
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="A SCRAPE FROM A STONE" size={88} />
    </g>
  );
};
// S23 (36.6): or a slip while skinning an animal
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const slip = t >= 30;
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="ic23" tone="day" snow={0.2} wallTop={430} trees={false}>
        <g transform="translate(1250 1040) rotate(-9)"><Bison x={0} y={0} s={0.6} t={0} /></g>
        <g transform={`rotate(${slip ? 6 : 0} 760 1000)`}><FurPerson x={760} y={1000} s={0.95} t={t} scared={slip ? 1 : 0} coat={COATS[3]} /></g>
        <g transform="translate(910 840)"><SpearPoint x={0} y={0} s={0.2} rot={slip ? 110 : 70} /></g>
        {slip ? <g transform="translate(1010 880)"><path d="M -40 -40 L 40 40 M 40 -40 L -40 40 M 0 -60 L 0 60 M -60 0 L 60 0" stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" /></g> : null}
      </IceScene></Cam>
      <Title t={t - 2} text="A SLIP WHILE SKINNING" size={92} />
    </g>
  );
};
// S24 (38.8): could get infected
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <BigHand t={t}>
        <CutMark a={1} />
        <circle cx={0} cy={-40} r={50 + 40 * clamp((t - 6) / 20)} fill="#D8362B" opacity={0.28 * clamp((t - 6) / 10)} />
        {[[-130, -150], [140, -130], [-150, 40], [150, 60]].map(([gx, gy], i) => <Germ key={i} x={gx} y={gy} s={0.7 * backOut(clamp((t - (8 + i * 4)) / 8))} t={t} />)}
      </BigHand>
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="INFECTED" size={130} color="#FF8A6A" />
  </g>
);
// S25 (40.1): there was dirt
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <BigHand t={t}>
        <CutMark a={1} />
        {[[-70, -120, 40], [60, -90, 34], [-20, 10, 46], [90, 20, 30], [-100, -20, 28]].map(([dx, dy, r], i) => <ellipse key={i} cx={dx} cy={dy} rx={r * backOut(clamp((t - (4 + i * 3)) / 8))} ry={r * 0.7 * backOut(clamp((t - (4 + i * 3)) / 8))} fill="#5A4030" stroke={INK} strokeWidth={6} />)}
      </BigHand>
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="DIRT" size={150} color="#C9A06A" />
  </g>
);
// S26 (41.0): no soap
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Soap x={960} y={580} s={1.3} t={t} /><Cross x={960} y={580} t={t - 8} s={2.6} /></Cam>
    <Caption x={960} y={150} t={t - 2} text="NO SOAP" size={140} />
  </g>
);
// S27 (41.9): and no antibiotics
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Pill x={960} y={580} s={1.2} /><Cross x={960} y={580} t={t - 8} s={2.6} /></Cam>
    <Caption x={960} y={150} t={t - 2} text="NO ANTIBIOTICS" size={120} />
  </g>
);
// S28 (43.5): a small infection could spread into the blood
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const g = clamp((t - 6) / 52);
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <g transform="translate(-90 -50)"><path d="M 520 880 L 1330 360" stroke={INK} strokeWidth={170} strokeLinecap="round" /><path d="M 520 880 L 1330 360" stroke="#C98E68" strokeWidth={140} strokeLinecap="round" />
        <path d="M 520 880 L 1330 360" stroke="#8E1B16" strokeWidth={26} strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - g)} />
        <path d="M 520 880 L 1330 360" stroke="#E0382E" strokeWidth={14} strokeLinecap="round" strokeDasharray={1000} strokeDashoffset={1000 * (1 - g)} />
        <g transform="translate(500 900) rotate(-123) scale(0.5)"><Hand x={0} y={0} s={1} t={t} /></g>
        <circle cx={560} cy={850} r={26 + 8 * Math.sin(t / 4)} fill="#D8362B" stroke={INK} strokeWidth={8} /></g>
        {t > 36 ? [0, 1, 2].map((i) => <Drop key={i} x={1360 + i * 46} y={330 + ((t * 4 + i * 60) % 180)} s={1.0} />) : null}
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="A SMALL INFECTION" size={96} />
      <Caption x={1080} y={990} t={t - 38} text="SPREADS INTO THE BLOOD" size={78} color="#FF8A6A" />
    </g>
  );
};
// S29 (46.2): a broken leg wasn't just painful
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp((t - 6) / 10);
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <path d="M 720 340 L 900 600" stroke={INK} strokeWidth={130} strokeLinecap="round" /><path d="M 720 340 L 900 600" stroke="#5A4030" strokeWidth={104} strokeLinecap="round" />
        <g transform={`translate(${k * 60} ${k * 10}) rotate(${k * 14} 900 600)`}>
          <path d="M 900 600 L 1010 800" stroke={INK} strokeWidth={130} strokeLinecap="round" /><path d="M 900 600 L 1010 800" stroke="#5A4030" strokeWidth={104} strokeLinecap="round" />
          <path d="M 1010 800 L 1130 960" stroke={INK} strokeWidth={118} strokeLinecap="round" /><path d="M 1010 800 L 1130 960" stroke="#C9A06A" strokeWidth={92} strokeLinecap="round" />
        </g>
        <path d="M 880 570 L 930 620 L 890 650 L 950 700" stroke="#FFE27A" strokeWidth={16} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={k} />
        <g transform={`translate(1290 560) scale(${backOut(clamp((t - 12) / 10))})`}><Warn x={0} y={0} s={0.8} color="#FF8A6A" /></g>
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="A BROKEN LEG" size={110} />
    </g>
  );
};
// S30 (48.6): a group that had to keep moving
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1100]])} cy={720} z={[1.05, 1.1]}><IceScene t={t} id="ic30" tone="storm" snow={0.45} wind={0.4} wallTop={430} trees={false}>
      <Band t={t} x={560 + t * 6} y={1000} s={0.75} walk={1} spears />
    </IceScene></Cam>
    <Title t={t - 2} text="A GROUP THAT KEPT MOVING" size={78} />
  </g>
);
// S31 (50.5): a death sentence for the person
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="ic31" tone="storm" snow={0.6} wind={0.5} wallTop={430} trees={false} dim={0.2}>
      <g transform="translate(520 1020) rotate(-84)"><FurPerson x={0} y={0} s={1.0} t={0} coat={COATS[1]} /></g>
      <Band t={t} x={lerp(1250, 1650, clamp(t / 60))} y={900} s={0.35} walk={1} spears />
    </IceScene></Cam>
    <Title t={t - 2} text="A DEATH SENTENCE" size={110} color="#FF8A6A" />
  </g>
);
// S32 (52.7): or an unbearable choice for the whole family
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.06]}><IceScene t={t} id="ic32" tone="dusk" snow={0.4} wallTop={430} trees={false}>
      <g transform="translate(560 1020) rotate(-84)"><FurPerson x={0} y={0} s={0.9} t={0} coat={COATS[1]} /></g>
      <FurPerson x={1000} y={1000} s={0.85} t={t} scared={1} coat={COATS[0]} /><FurPerson x={1170} y={1010} s={0.85} t={t + 7} scared={1} coat={COATS[2]} /><FurPerson x={1320} y={1018} s={0.5} t={t + 3} scared={1} coat={COATS[3]} />
      <Arrow x1={1480} y1={860} x2={1800} y2={860} color="#FFE27A" a={clamp((t - 14) / 14)} />
      <Arrow x1={900} y1={860} x2={700} y2={860} color="#FF8A6A" a={clamp((t - 26) / 12)} />
    </IceScene></Cam>
    <Title t={t - 2} text="AN UNBEARABLE CHOICE" size={96} />
  </g>
);
