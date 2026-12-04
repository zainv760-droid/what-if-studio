import React from 'react';
import { rnd, clamp } from '../anim';
import { FONT } from '../fonts';

// DOCUMENTARY-ILLUSTRATION look for the "iceage" video (same family as sets/jungle.tsx): flat shapes with dark
// outlines, a mile-high ice wall, tan steppe grass, spruce, drifting snow, wind streaks, warm fire. No faces needed in
// wide shots. Everything is a pure function of t (frames). Captions and Cross come from sets/jungle.tsx.

export type IceTone = 'day' | 'dusk' | 'night' | 'storm';
export const IT = {
  day: { skyTop: '#3E78B0', skyBot: '#CFE8F4', ice: '#CDEBF7', ice2: '#8FC3E0', ice3: '#5A93BC', ground: '#B59A62', ground2: '#97804E', grass: '#D9BE7C', spruce: '#2C5247', light: '#FFF4D0', ink: '#0F1A26', mist: '#E8F6FF' },
  dusk: { skyTop: '#2C2F5E', skyBot: '#F0A877', ice: '#E8C9CE', ice2: '#A58DB0', ice3: '#655F8C', ground: '#8A6A4C', ground2: '#6C5240', grass: '#C89A62', spruce: '#233A3C', light: '#FFD08A', ink: '#120F20', mist: '#F6C9B0' },
  night: { skyTop: '#050B1C', skyBot: '#1E3B63', ice: '#6C93BC', ice2: '#41648F', ice3: '#28446A', ground: '#27324A', ground2: '#1B2438', grass: '#475672', spruce: '#0E2028', light: '#A8D0FF', ink: '#040813', mist: '#5E82AE' },
  storm: { skyTop: '#47586B', skyBot: '#B4C4D0', ice: '#C3D8E4', ice2: '#8BA8BC', ice3: '#617C94', ground: '#8B8168', ground2: '#6E6654', grass: '#B0A47E', spruce: '#2A433F', light: '#E4EEF4', ink: '#111A22', mist: '#DCE8F0' },
} as const;
const INK = '#0A0812';

/** Falling / blown snow. wind > 0 blows it to the left. */
export const Snow: React.FC<{ t: number; n?: number; wind?: number; o?: number; seed?: number }> = ({ t, n = 90, wind = 1, o = 0.85, seed = 31 }) => (
  <g>
    {Array.from({ length: n }).map((_, i) => {
      const r = 2 + rnd(seed, i) * 5;
      const sp = 1.5 + rnd(seed + 1, i) * 3;
      const x = (((rnd(seed + 2, i) * 2400 - t * wind * sp * 4) % 2400) + 2400) % 2400 - 240;
      const y = (((rnd(seed + 3, i) * 1200 + t * sp * 1.6 + Math.sin(t / 11 + i) * 14) % 1200) + 1200) % 1200 - 60;
      return <circle key={i} cx={x} cy={y} r={r} fill="#FFFFFF" opacity={o * (0.45 + rnd(seed + 4, i) * 0.55)} />;
    })}
  </g>
);

/** Long white wind streaks racing right to left. */
export const Wind: React.FC<{ t: number; a?: number; y0?: number; y1?: number }> = ({ t, a = 1, y0 = 200, y1 = 960 }) => (
  <g>
    {Array.from({ length: 14 }).map((_, i) => {
      const x = (((rnd(41, i) * 2800 - t * (34 + rnd(42, i) * 30)) % 2800) + 2800) % 2800 - 500;
      const y = y0 + rnd(43, i) * (y1 - y0);
      const l = 180 + rnd(44, i) * 320;
      return <path key={i} d={`M ${x} ${y} q ${l * 0.3} -18 ${l * 0.6} 0 t ${l * 0.4} -6`} stroke="#FFFFFF" strokeWidth={4 + rnd(45, i) * 5} fill="none" strokeLinecap="round" opacity={a * (0.22 + rnd(46, i) * 0.3)} />;
    })}
  </g>
);

export const Spruce: React.FC<{ x: number; y: number; s?: number; fill?: string; ink?: string; t?: number }> = ({ x, y, s = 1, fill = '#2C5247', ink = INK, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) skewX(${Math.sin(t / 13 + x) * 1.4})`}>
    <rect x={-14} y={-40} width={28} height={46} fill="#4A3526" stroke={ink} strokeWidth={6} />
    <path d="M 0 -330 L 52 -232 L 28 -236 L 84 -142 L 52 -148 L 112 -36 L -112 -36 L -52 -148 L -84 -142 L -28 -236 L -52 -232 Z" fill={fill} stroke={ink} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 0 -330 L 34 -266 L 0 -276 L -34 -266 Z" fill="#EAF6FF" />
  </g>
);

/** The ice wall: a cliff whose top is at `top` and foot at y = base. */
export const IceWall: React.FC<{ tone?: IceTone; base?: number; top?: number; x0?: number; x1?: number }> = ({ tone = 'day', base = 760, top = 300, x0 = -400, x1 = 2320 }) => {
  const C = IT[tone];
  const n = Math.ceil((x1 - x0) / 150);
  const pts = Array.from({ length: n + 1 }).map((_, i) => [x0 + ((x1 - x0) * i) / n, top + (rnd(51, i) - 0.5) * 90]);
  const edge = pts.map(([x, y]) => `L ${x} ${y}`).join(' ');
  return (
    <g>
      <path d={`M ${x0} ${base} ${edge} L ${x1} ${base} Z`} fill={C.ice2} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
      {pts.slice(0, -1).map(([x, y], i) => {
        const w = (x1 - x0) / n;
        return (
          <g key={i}>
            <path d={`M ${x} ${y} L ${x + w * 0.55} ${(y + pts[i + 1][1]) / 2} L ${x + w * (0.35 + rnd(52, i) * 0.3)} ${base} L ${x + w * 0.05} ${base} Z`} fill={C.ice} opacity={0.9} />
            <path d={`M ${x + w * 0.72} ${y + 70 + rnd(53, i) * 80} l ${-18 + rnd(54, i) * 36} ${110 + rnd(55, i) * 120} l 14 ${60}`} stroke={C.ice3} strokeWidth={9} fill="none" strokeLinecap="round" />
          </g>
        );
      })}
      <path d={`M ${pts[0][0]} ${pts[0][1]} ${edge}`} stroke="#FFFFFF" strokeWidth={20} fill="none" strokeLinejoin="round" />
    </g>
  );
};

/** The ice-age land. World is 1920x1080 plus margins; `children` sit on the ground, in front of the far spruce. */
export const IceScene: React.FC<{ t: number; id: string; tone?: IceTone; wall?: boolean; wallTop?: number; trees?: boolean; snow?: number; wind?: number; grass?: boolean; dim?: number; children?: React.ReactNode }> = ({ t, id, tone = 'day', wall = true, wallTop = 330, trees = true, snow = 0.6, wind = 0, grass = true, dim = 0, children }) => {
  const C = IT[tone];
  return (
    <g>
      <defs>
        <linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.skyTop} /><stop offset="0.75" stopColor={C.skyBot} /></linearGradient>
        <linearGradient id={`${id}sh`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.light} stopOpacity={0.6} /><stop offset="1" stopColor={C.light} stopOpacity={0} /></linearGradient>
        <radialGradient id={`${id}mi`}><stop offset="0" stopColor={C.mist} stopOpacity={0.9} /><stop offset="1" stopColor={C.mist} stopOpacity={0} /></radialGradient>
      </defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#${id}sky)`} />
      {tone === 'night' ? Array.from({ length: 70 }).map((_, i) => <circle key={i} cx={rnd(61, i) * 1920} cy={rnd(62, i) * 520} r={1.5 + rnd(63, i) * 2.5} fill="#fff" opacity={0.4 + 0.5 * Math.abs(Math.sin(t / 22 + i))} />) : null}
      {Array.from({ length: 5 }).map((_, i) => {
        const x0 = 100 + i * 400 + rnd(64, i) * 90;
        return <path key={i} d={`M ${x0} -60 L ${x0 + 120} -60 L ${x0 + 430} 900 L ${x0 + 160} 900 Z`} fill={`url(#${id}sh)`} opacity={0.35 + 0.15 * Math.sin(t / 50 + i * 2)} style={{ mixBlendMode: 'screen' }} />;
      })}
      {wall ? <IceWall tone={tone} base={780} top={wallTop} /> : (
        <path d="M -400 780 L -400 640 L -120 520 L 180 650 L 460 480 L 800 660 L 1120 540 L 1400 665 L 1720 500 L 2050 640 L 2320 560 L 2320 780 Z" fill={C.ice3} stroke={C.ink} strokeWidth={7} strokeLinejoin="round" />
      )}
      <ellipse cx={500 + Math.sin(t / 70) * 80} cy={760} rx={760} ry={80} fill={`url(#${id}mi)`} opacity={0.55} />
      <ellipse cx={1500 - Math.sin(t / 60) * 80} cy={790} rx={700} ry={70} fill={`url(#${id}mi)`} opacity={0.5} />
      <path d="M -400 1500 L -400 790 Q 300 755 760 782 T 1500 770 T 2320 790 L 2320 1500 Z" fill={C.ground} stroke={C.ink} strokeWidth={7} />
      <path d="M -400 1500 L -400 960 Q 400 905 1000 950 T 2320 930 L 2320 1500 Z" fill={C.ground2} />
      {trees ? [[40, 810, 0.55], [150, 830, 0.75], [330, 800, 0.42], [1620, 805, 0.5], [1780, 835, 0.8], [1900, 810, 0.6]].map(([x, y, s], i) => <Spruce key={i} x={x} y={y} s={s} fill={C.spruce} ink={C.ink} t={t} />) : null}
      {children}
      {grass ? Array.from({ length: 60 }).map((_, i) => {
        const x = -250 + i * 40 + rnd(65, i) * 40;
        const y = 950 + rnd(66, i) * 190;
        const h = 50 + rnd(67, i) * 60;
        const b = -wind * (34 + 16 * Math.sin(t / 5 + i * 0.7)) + Math.sin(t / 17 + i) * 7;
        return <path key={i} d={`M ${x - 12} ${y} Q ${x - 14} ${y - h * 0.6} ${x - 26 + b} ${y - h} M ${x} ${y} Q ${x} ${y - h * 0.7} ${x + 4 + b} ${y - h * 1.18} M ${x + 12} ${y} Q ${x + 16} ${y - h * 0.5} ${x + 32 + b} ${y - h * 0.85}`} stroke={C.grass} strokeWidth={7} fill="none" strokeLinecap="round" />;
      }) : null}
      {wind > 0 ? <Wind t={t} a={wind} /> : null}
      {snow > 0 ? <Snow t={t} n={Math.round(90 * Math.min(2, snow))} wind={0.4 + wind} o={Math.min(1, snow + 0.2)} /> : null}
      {dim > 0 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#03060F" opacity={dim} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- animals (side view, facing right; origin = feet, middle)

const Leg: React.FC<{ x: number; y: number; a: number; len: number; w: number; fill: string }> = ({ x, y, a, len, w, fill }) => (
  <g transform={`translate(${x} ${y}) rotate(${a})`}>
    <path d={`M 0 0 L 0 ${len}`} stroke={INK} strokeWidth={w + 14} strokeLinecap="round" />
    <path d={`M 0 0 L 0 ${len}`} stroke={fill} strokeWidth={w} strokeLinecap="round" />
  </g>
);

export const Mammoth: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; sil?: string }> = ({ x, y, s = 1, t = 0, walk = 0, flip, sil }) => {
  const f = sil ?? '#7A4A2E', d = sil ?? '#5E3722', iv = sil ?? '#F4EAD2';
  const a = Math.sin(t / 8) * 13 * walk;
  const tr = Math.sin(t / 16) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Leg x={-150} y={-190} a={-a} len={165} w={82} fill={d} /><Leg x={110} y={-190} a={a} len={165} w={82} fill={d} />
      <path d="M -270 -250 C -300 -420 -140 -440 -40 -420 C 0 -520 200 -520 240 -400 C 300 -330 290 -220 230 -180 C 100 -120 -150 -120 -230 -150 C -265 -175 -270 -210 -270 -250 Z" fill={f} stroke={INK} strokeWidth={9} />
      {!sil ? Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${-235 + i * 40} ${-150 + (i % 2) * 8} q 6 34 -8 ${52 + (i % 3) * 12}`} stroke={d} strokeWidth={12} fill="none" strokeLinecap="round" />) : null}
      <path d="M -265 -300 q -50 30 -40 110" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M -265 -300 q -50 30 -40 110" stroke={d} strokeWidth={13} fill="none" strokeLinecap="round" />
      <Leg x={-200} y={-185} a={a} len={160} w={86} fill={f} /><Leg x={60} y={-185} a={-a} len={160} w={86} fill={f} />
      <path d="M 190 -420 C 240 -500 380 -470 380 -360 C 380 -280 330 -240 270 -250 C 200 -260 170 -350 190 -420 Z" fill={f} stroke={INK} strokeWidth={9} />
      <path d={`M 340 -330 C 420 -250 390 -140 ${400 + tr} -70 C ${405 + tr} -34 ${450 + tr} -30 ${462 + tr} -62`} stroke={INK} strokeWidth={76} fill="none" strokeLinecap="round" />
      <path d={`M 340 -330 C 420 -250 390 -140 ${400 + tr} -70 C ${405 + tr} -34 ${450 + tr} -30 ${462 + tr} -62`} stroke={f} strokeWidth={58} fill="none" strokeLinecap="round" />
      <path d="M 300 -265 C 320 -90 480 -70 560 -160 C 600 -205 590 -270 545 -285" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M 300 -265 C 320 -90 480 -70 560 -160 C 600 -205 590 -270 545 -285" stroke={iv} strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M 225 -400 C 170 -390 160 -290 215 -265 C 250 -290 260 -360 225 -400 Z" fill={d} stroke={INK} strokeWidth={7} />
      {!sil ? <circle cx={312} cy={-375} r={11} fill={INK} /> : null}
    </g>
  );
};

/** Ice-age lion: big, no heavy mane. */
export const IceLion: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; sil?: string; color?: string }> = ({ x, y, s = 1, t = 0, walk = 0, flip, sil, color = '#C99A5C' }) => {
  const f = sil ?? color;
  const a = Math.sin(t / 7) * 16 * walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M -200 -210 C -300 -230 -330 -130 ${-370 + Math.sin(t / 18) * 14} -100`} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={`M -200 -210 C -300 -230 -330 -130 ${-370 + Math.sin(t / 18) * 14} -100`} stroke={f} strokeWidth={26} fill="none" strokeLinecap="round" />
      <Leg x={-130} y={-170} a={-a} len={150} w={44} fill={f} /><Leg x={130} y={-180} a={a} len={158} w={44} fill={f} />
      <path d="M -220 -200 C -225 -290 -90 -280 20 -262 C 100 -320 210 -300 225 -230 C 235 -150 130 -130 30 -140 C -80 -120 -215 -125 -220 -200 Z" fill={f} stroke={INK} strokeWidth={9} />
      <Leg x={-180} y={-165} a={a} len={145} w={48} fill={f} /><Leg x={170} y={-175} a={-a} len={154} w={48} fill={f} />
      <path d="M 150 -270 C 190 -380 330 -390 350 -300 L 400 -270 C 415 -235 385 -200 340 -198 C 270 -170 180 -190 150 -270 Z" fill={f} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={218} cy={-358} r={27} fill={f} stroke={INK} strokeWidth={8} />
      {!sil ? (
        <g>
          <path d="M 330 -262 C 360 -282 405 -270 398 -238 C 390 -208 345 -205 322 -228 Z" fill="#EBD3A8" stroke={INK} strokeWidth={6} />
          <ellipse cx={398} cy={-258} rx={14} ry={10} fill={INK} />
          <circle cx={305} cy={-305} r={11} fill="#FFE27A" stroke={INK} strokeWidth={4} /><ellipse cx={307} cy={-305} rx={3} ry={8} fill={INK} />
          <path d="M 346 -214 l 8 22 l 9 -20" fill="#F6EFE3" stroke={INK} strokeWidth={4} />
        </g>
      ) : null}
    </g>
  );
};

/** Short-faced bear standing upright, front view. Origin = feet. About 620 units tall. */
export const BearUp: React.FC<{ x: number; y: number; s?: number; t?: number; sil?: string }> = ({ x, y, s = 1, t = 0, sil }) => {
  const f = sil ?? '#5A3A28', d = sil ?? '#46291B';
  const br = Math.sin(t / 15) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <Leg x={-70} y={-200} a={5} len={180} w={92} fill={d} /><Leg x={70} y={-200} a={-5} len={180} w={92} fill={d} />
      <path d={`M -130 -190 C -190 -330 -140 -${480 + br} 0 -${480 + br} C 140 -${480 + br} 190 -330 130 -190 C 90 -130 -90 -130 -130 -190 Z`} fill={f} stroke={INK} strokeWidth={9} />
      <path d="M -125 -420 C -230 -380 -235 -290 -205 -230" stroke={INK} strokeWidth={82} fill="none" strokeLinecap="round" /><path d="M -125 -420 C -230 -380 -235 -290 -205 -230" stroke={f} strokeWidth={66} fill="none" strokeLinecap="round" />
      <path d="M 125 -420 C 230 -380 235 -290 205 -230" stroke={INK} strokeWidth={82} fill="none" strokeLinecap="round" /><path d="M 125 -420 C 230 -380 235 -290 205 -230" stroke={f} strokeWidth={66} fill="none" strokeLinecap="round" />
      {!sil ? [-205, 205].map((px) => <path key={px} d={`M ${px - 22} -196 l -4 26 M ${px} -190 l 0 28 M ${px + 22} -196 l 4 26`} stroke="#F4EAD2" strokeWidth={9} strokeLinecap="round" />) : null}
      <circle cx={-70} cy={-590 - br} r={32} fill={f} stroke={INK} strokeWidth={8} /><circle cx={70} cy={-590 - br} r={32} fill={f} stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={-530 - br} rx={94} ry={82} fill={f} stroke={INK} strokeWidth={9} />
      {!sil ? (
        <g transform={`translate(0 ${-br})`}>
          <ellipse cx={0} cy={-505} rx={55} ry={44} fill="#9A7050" stroke={INK} strokeWidth={6} />
          <ellipse cx={0} cy={-527} rx={19} ry={13} fill={INK} />
          <path d="M -26 -490 Q 0 -470 26 -490" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" />
          <circle cx={-38} cy={-562} r={9} fill={INK} /><circle cx={38} cy={-562} r={9} fill={INK} />
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- people

/** A person in a fur coat with a fur-trimmed hood. Origin = feet, about 400 units tall. */
export const FurPerson: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; spear?: boolean; flip?: boolean; coat?: string; scared?: number; sil?: string }> = ({ x, y, s = 1, t = 0, walk = 0, spear, flip, coat = '#8A5E3C', scared = 0, sil }) => {
  const a = Math.sin(t / 6) * 20 * walk;
  const c = sil ?? coat, fur = sil ?? '#D8C6A6', leg = sil ?? '#5A4030', skin = sil ?? '#C98E68';
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) rotate(${Math.sin(t / 19 + x) * 1.2})`}>
      <ellipse cx={0} cy={4} rx={95} ry={15} fill="#000" opacity={0.28} />
      <Leg x={-26} y={-150} a={a} len={140} w={36} fill={leg} /><Leg x={26} y={-150} a={-a} len={140} w={36} fill={leg} />
      <path d="M -58 -300 C -92 -220 -96 -150 -92 -120 L 92 -120 C 96 -150 92 -220 58 -300 C 30 -318 -30 -318 -58 -300 Z" fill={c} stroke={INK} strokeWidth={8} />
      <path d="M -92 -128 q 23 22 46 0 q 23 22 46 0 q 23 22 46 0 q 23 22 46 0" stroke={fur} strokeWidth={15} fill="none" strokeLinecap="round" />
      <path d="M -52 -285 C -90 -240 -96 -200 -90 -170" stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M -52 -285 C -90 -240 -96 -200 -90 -170" stroke={c} strokeWidth={27} fill="none" strokeLinecap="round" />
      {spear ? (
        <g>
          <path d="M 108 30 L 108 -470" stroke={INK} strokeWidth={18} strokeLinecap="round" /><path d="M 108 30 L 108 -470" stroke={sil ?? '#B08450'} strokeWidth={9} strokeLinecap="round" />
          <path d="M 108 -535 L 132 -475 L 108 -462 L 84 -475 Z" fill={sil ?? '#B9C2CC'} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      ) : null}
      <path d={spear ? 'M 52 -285 C 100 -270 112 -240 106 -222' : 'M 52 -285 C 90 -240 96 -200 90 -170'} stroke={INK} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d={spear ? 'M 52 -285 C 100 -270 112 -240 106 -222' : 'M 52 -285 C 90 -240 96 -200 90 -170'} stroke={c} strokeWidth={27} fill="none" strokeLinecap="round" />
      <circle cx={0} cy={-352} r={68} fill={c} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-346} r={47} fill={fur} stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={-343} r={31} fill={skin} />
      {!sil ? (
        <g>
          <circle cx={-12} cy={-348} r={5 + scared * 4} fill={INK} /><circle cx={12} cy={-348} r={5 + scared * 4} fill={INK} />
          <ellipse cx={0} cy={-328} rx={7} ry={2.5 + scared * 7} fill={INK} />
        </g>
      ) : null}
    </g>
  );
};

/** Campfire with flames and a warm glow. Origin = ground under the fire. */
export const Campfire: React.FC<{ x: number; y: number; s?: number; t: number; id: string }> = ({ x, y, s = 1, t, id }) => {
  const fl = (i: number) => 1 + 0.14 * Math.sin(t / 3 + i * 2) + 0.09 * Math.sin(t / 1.7 + i);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <defs><radialGradient id={`${id}fg`}><stop offset="0" stopColor="#FFB347" stopOpacity={0.85} /><stop offset="1" stopColor="#FF6A1F" stopOpacity={0} /></radialGradient></defs>
      <ellipse cx={0} cy={-60} rx={420 * (0.96 + 0.04 * fl(0))} ry={280} fill={`url(#${id}fg)`} style={{ mixBlendMode: 'screen' }} />
      <path d="M -100 6 L 90 -34 M 100 6 L -90 -34" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d="M -100 6 L 90 -34 M 100 6 L -90 -34" stroke="#6A4428" strokeWidth={22} strokeLinecap="round" />
      {[['#FF5A1F', 1, 0], ['#FF9A2A', 0.72, 1], ['#FFE27A', 0.44, 2]].map(([c, k, i]) => (
        <path key={i as number} transform={`scale(${k} ${(k as number) * fl(i as number)})`} d="M -75 -20 C -90 -90 -30 -100 -32 -175 C 0 -140 5 -125 8 -110 C 20 -140 40 -150 36 -190 C 90 -130 95 -70 70 -20 C 40 15 -45 15 -75 -20 Z" fill={c as string} stroke={i === 0 ? INK : 'none'} strokeWidth={7} strokeLinejoin="round" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => {
        const u = ((t / (24 + i * 3) + rnd(71, i)) % 1);
        return <circle key={i} cx={(rnd(72, i) - 0.5) * 120 + Math.sin(t / 9 + i) * 18} cy={-120 - u * 260} r={5 * (1 - u)} fill="#FFD27A" />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- maps and icons

type LL = [number, number];
const NA: LL[] = [[-168, 66], [-156, 71], [-130, 70], [-110, 68], [-95, 69], [-82, 70], [-78, 62], [-64, 60], [-56, 52], [-66, 45], [-70, 42], [-75, 36], [-81, 31], [-80, 25], [-84, 30], [-90, 29], [-97, 27], [-97, 22], [-94, 18], [-88, 21], [-87, 16], [-83, 9], [-92, 15], [-105, 20], [-110, 24], [-115, 30], [-122, 37], [-124, 47], [-132, 55], [-140, 60], [-152, 59], [-165, 55], [-158, 59], [-166, 62]];
const ICE: LL[] = [[-152, 60], [-142, 63], [-128, 68], [-112, 70], [-95, 71], [-80, 71], [-72, 64], [-60, 60], [-53, 50], [-62, 43], [-72, 40], [-80, 40], [-86, 39], [-92, 41], [-97, 43], [-104, 47], [-114, 48], [-124, 47], [-133, 54], [-141, 59]];
const NAP = (lon: number, lat: number) => ({ x: 960 + (lon + 108) * 12.6, y: 560 - (lat - 43) * 15.4 });
export const naPt = NAP;
/** The ice outline at spread k (0 = only the far north, 1 = full glacial maximum). */
const spread = (k: number): LL[] => ICE.map(([lo, la]) => [lo, la >= 70 ? la : 70 - (70 - la) * clamp(k)]);
const poly = (p: LL[]) => 'M ' + p.map(([lo, la]) => { const q = NAP(lo, la); return `${q.x} ${q.y}`; }).join(' L ') + ' Z';

/** North America with the ice sheets. `ice` 0..1 spreads the ice from the north. Alaska's interior stays ice free. */
export const NAMap: React.FC<{ t: number; id: string; ice?: number; children?: React.ReactNode }> = ({ t, id, ice = 1, children }) => (
  <g>
    <rect x={-1000} y={-600} width={3900} height={2300} fill="#0B2236" />
    {Array.from({ length: 21 }).map((_, i) => <path key={`v${i}`} d={`M ${-600 + i * 160} -600 L ${-600 + i * 160} 1700`} stroke="#17384F" strokeWidth={2} />)}
    {Array.from({ length: 13 }).map((_, i) => <path key={`h${i}`} d={`M -1000 ${-400 + i * 160} L 2900 ${-400 + i * 160}`} stroke="#17384F" strokeWidth={2} />)}
    <path d={poly(NA)} fill="#A58E5C" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {ice > 0.02 ? (
      <g>
        <defs><clipPath id={`${id}ic`}><path d={poly(spread(ice))} /></clipPath></defs>
        <path d={poly(spread(ice))} fill="#DDF3FC" stroke="#4D8DB5" strokeWidth={9} strokeLinejoin="round" />
        <g clipPath={`url(#${id}ic)`}>
          {Array.from({ length: 34 }).map((_, i) => {
            const p = NAP(-132 + rnd(81, i) * 66, 47 + rnd(82, i) * 18);
            return <path key={i} d={`M ${p.x - 18} ${p.y} l 18 -14 l 20 12`} stroke="#8FC3E0" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.7 + 0.3 * Math.sin(t / 20 + i)} />;
          })}
        </g>
      </g>
    ) : null}
    {children}
  </g>
);

export type IceIconKind = 'lion' | 'bear' | 'mammoth' | 'person';
/** Round badge for lists and comparisons. */
export const IceIcon: React.FC<{ kind: IceIconKind; x: number; y: number; r?: number }> = ({ kind, x, y, r = 100 }) => (
  <g transform={`translate(${x} ${y}) scale(${r / 100})`}>
    <circle r={118} fill="#0E2438" opacity={0.9} stroke="#F6EFE3" strokeWidth={5} />
    {kind === 'lion' && <IceLion x={-14} y={66} s={0.25} />}
    {kind === 'bear' && <BearUp x={0} y={88} s={0.28} />}
    {kind === 'mammoth' && <Mammoth x={-34} y={68} s={0.22} />}
    {kind === 'person' && <FurPerson x={0} y={85} s={0.4} />}
  </g>
);

/** A big title word with an ink outline, centred. */
export const BigWord: React.FC<{ x: number; y: number; text: string; size?: number; color?: string }> = ({ x, y, text, size = 200, color = '#F6EFE3' }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} fill={color} stroke={INK} strokeWidth={size * 0.12} strokeLinejoin="round" paintOrder="stroke">{text}</text>
);

/** A measuring bar between two points with end ticks; draws itself over a = 0..1. */
export const Measure: React.FC<{ x1: number; y1: number; x2: number; y2: number; a?: number; color?: string }> = ({ x1, y1, x2, y2, a = 1, color = '#FFE27A' }) => {
  const u = clamp(a);
  if (u <= 0) return null;
  const ex = x1 + (x2 - x1) * u, ey = y1 + (y2 - y1) * u;
  const len = Math.hypot(x2 - x1, y2 - y1) || 1;
  const nx = (-(y2 - y1) / len) * 34, ny = ((x2 - x1) / len) * 34;
  const d = `M ${x1} ${y1} L ${ex} ${ey} M ${x1 - nx} ${y1 - ny} L ${x1 + nx} ${y1 + ny} M ${ex - nx} ${ey - ny} L ${ex + nx} ${ey + ny}`;
  return (
    <g>
      <path d={d} stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d={d} stroke={color} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/** Soft dark band behind a caption so it stays readable on bright ice or tan grass. y = centre of the band. */
export const Shade: React.FC<{ y: number; h?: number; o?: number; w?: number; x?: number }> = ({ y, h = 190, o = 0.55, w = 1500, x = 960 }) => (
  <g>
    <defs><radialGradient id={`shd${x}_${y}_${w}`}><stop offset="0" stopColor="#050B16" stopOpacity={1} /><stop offset="0.65" stopColor="#050B16" stopOpacity={0.85} /><stop offset="1" stopColor="#050B16" stopOpacity={0} /></radialGradient></defs>
    <ellipse cx={x} cy={y} rx={w / 2} ry={h / 2 + 30} fill={`url(#shd${x}_${y}_${w})`} opacity={o} />
  </g>
);

/** Plain deep-blue explainer backdrop with a faint grid (for diagrams, timelines, comparisons). */
export const IceBoard: React.FC<{ t: number; snow?: number }> = ({ t, snow = 0.25 }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#0E2A44" />
    {Array.from({ length: 18 }).map((_, i) => <path key={`v${i}`} d={`M ${-300 + i * 150} -400 L ${-300 + i * 150} 1480`} stroke="#1A3E5E" strokeWidth={2} />)}
    {Array.from({ length: 12 }).map((_, i) => <path key={`h${i}`} d={`M -400 ${-300 + i * 150} L 2320 ${-300 + i * 150}`} stroke="#1A3E5E" strokeWidth={2} />)}
    {snow > 0 ? <Snow t={t} n={50} o={snow} /> : null}
  </g>
);

/** Thermometer; level 0..1. Origin = centre of the bulb. */
export const Thermo: React.FC<{ x: number; y: number; s?: number; level: number; color?: string }> = ({ x, y, s = 1, level, color = '#FF5A3D' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -46 -50 L -46 -500 C -46 -560 46 -560 46 -500 L 46 -50 C 130 0 100 130 0 130 C -100 130 -130 0 -46 -50 Z" fill="#F6EFE3" stroke={INK} strokeWidth={12} />
    <circle cx={0} cy={40} r={62} fill={color} />
    <rect x={-17} y={20 - 500 * clamp(level, 0.03, 1)} width={34} height={500 * clamp(level, 0.03, 1)} rx={17} fill={color} />
    {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M 22 ${-90 - i * 48} l 20 0`} stroke={INK} strokeWidth={6} />)}
  </g>
);

/** Side cut of a coast: land on the left sloping into the sea. `drop` 0..1 lowers the water level. */
export const SeaCut: React.FC<{ t: number; drop: number; ghost?: boolean }> = ({ t, drop, ghost = true }) => {
  const sea = 430 + drop * 330;
  const wave = (y: number) => `M -400 ${y} ` + Array.from({ length: 28 }).map((_, i) => `q 50 ${Math.sin(t / 9 + i) * 12 - 12} 100 0`).join(' ');
  return (
    <g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#16385A" />
      <path d={`${wave(sea)} L 2400 1500 L -400 1500 Z`} fill="#2E7DA6" stroke={INK} strokeWidth={7} />
      <path d="M -400 1500 L -400 300 L 380 320 C 520 350 600 420 720 480 C 960 580 1200 700 1420 780 C 1600 850 1700 960 2320 990 L 2320 1500 Z" fill="#A58E5C" stroke={INK} strokeWidth={9} />
      <path d="M -400 300 L 380 320 C 520 350 600 420 720 480" stroke="#D9BE7C" strokeWidth={22} fill="none" />
      <path d="M -400 1500 L -400 640 C 300 660 900 820 1300 900 C 1700 990 2000 1060 2320 1070 L 2320 1500 Z" fill="#7C6844" />
      {ghost && drop > 0.05 ? <path d={wave(430)} stroke="#BFE6FF" strokeWidth={7} strokeDasharray="24 20" fill="none" /> : null}
    </g>
  );
};

/** A simple spinning globe with an ice cap. cold 0..1 tints it. */
export const Globe: React.FC<{ x: number; y: number; r?: number; t: number; cold?: number }> = ({ x, y, r = 320, t, cold = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <defs><clipPath id={`gl${x}_${r}`}><circle r={r} /></clipPath></defs>
    <circle r={r + 40} fill="#8DF5E4" opacity={0.12} />
    <circle r={r} fill="#2E7DA6" stroke={INK} strokeWidth={12} />
    <g clipPath={`url(#gl${x}_${r})`}>
      {[0, 1].map((k) => (
        <g key={k} transform={`translate(${((t * 2) % (r * 3)) - k * r * 3} 0) scale(${r / 320})`}>
          <path d="M -240 -120 C -150 -210 -40 -160 -60 -80 C -80 -20 -10 20 -60 90 C -100 170 -150 230 -160 130 C -170 60 -260 40 -240 -120 Z" fill="#5E9A62" stroke={INK} strokeWidth={7} />
          <path d="M 60 -160 C 160 -220 300 -140 260 -60 C 220 -10 180 -50 150 10 C 190 80 150 180 100 150 C 60 90 40 40 80 -10 C 40 -40 20 -120 60 -160 Z" fill="#5E9A62" stroke={INK} strokeWidth={7} />
        </g>
      ))}
      <ellipse cx={0} cy={-r} rx={r} ry={r * (0.28 + 0.3 * cold)} fill="#EAF7FF" />
      <ellipse cx={0} cy={r} rx={r * 0.9} ry={r * (0.18 + 0.18 * cold)} fill="#EAF7FF" />
      <circle r={r} fill="#3E78B0" opacity={0.25 * cold} />
    </g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={12} />
  </g>
);

/** Map pin with a pulsing ring. Origin = the tip. */
export const Pin: React.FC<{ x: number; y: number; t: number; s?: number; color?: string }> = ({ x, y, t, s = 1, color = '#FF3B30' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={40 + (t % 24) * 3} ry={15 + (t % 24) * 1.1} fill="none" stroke={color} strokeWidth={6} opacity={1 - (t % 24) / 24} />
    <path d="M 0 0 C -20 -45 -56 -66 -56 -112 C -56 -186 56 -186 56 -112 C 56 -66 20 -45 0 0 Z" fill={color} stroke={INK} strokeWidth={9} />
    <circle cy={-114} r={20} fill="#F6EFE3" />
  </g>
);

/** Giant ground sloth rearing up on its hind legs, side view facing right. Origin = feet. */
export const Sloth: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; sil?: string }> = ({ x, y, s = 1, t = 0, flip, sil }) => {
  const f = sil ?? '#8A7556', d = sil ?? '#6C5A42';
  const br = Math.sin(t / 16) * 5;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -90 -90 C -200 -60 -290 -20 -340 -6" stroke={INK} strokeWidth={88} fill="none" strokeLinecap="round" /><path d="M -90 -90 C -200 -60 -290 -20 -340 -6" stroke={d} strokeWidth={70} fill="none" strokeLinecap="round" />
      <Leg x={20} y={-150} a={-8} len={130} w={96} fill={d} />
      <path d={`M -150 -120 C -190 -300 -40 -${470 + br} 90 -${450 + br} C 180 -${420 + br} 170 -250 120 -160 C 60 -70 -90 -60 -150 -120 Z`} fill={f} stroke={INK} strokeWidth={9} />
      <Leg x={-60} y={-140} a={6} len={122} w={102} fill={f} />
      <path d={`M 60 -${470 + br} C 90 -${560 + br} 200 -${560 + br} 215 -${490 + br} L 260 -${465 + br} C 265 -${420 + br} 210 -400 160 -405 C 100 -400 55 -430 60 -${470 + br} Z`} fill={f} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {!sil ? <g><circle cx={160} cy={-495 - br} r={10} fill={INK} /><ellipse cx={252} cy={-452 - br} rx={14} ry={12} fill={INK} /></g> : null}
      <path d="M 70 -350 C 190 -330 220 -280 270 -300" stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" /><path d="M 70 -350 C 190 -330 220 -280 270 -300" stroke={f} strokeWidth={54} fill="none" strokeLinecap="round" />
      <path d="M 280 -310 q 45 5 40 50 M 270 -290 q 35 18 22 55" stroke="#F4EAD2" strokeWidth={11} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Huge ice-age bison, side view facing right. Origin = feet, middle. */
export const Bison: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; sil?: string }> = ({ x, y, s = 1, t = 0, walk = 0, flip, sil }) => {
  const f = sil ?? '#6B4026', d = sil ?? '#432818', iv = sil ?? '#E8DCC0';
  const a = Math.sin(t / 6) * 17 * walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Leg x={-170} y={-170} a={-a} len={150} w={40} fill={d} /><Leg x={110} y={-170} a={a} len={150} w={46} fill={d} />
      <path d="M -250 -230 C -240 -300 -90 -290 -20 -330 C 40 -450 220 -430 250 -300 C 280 -180 170 -130 60 -130 C -80 -150 -250 -110 -250 -230 Z" fill={f} stroke={INK} strokeWidth={9} />
      <Leg x={-210} y={-160} a={a} len={140} w={44} fill={f} /><Leg x={160} y={-165} a={-a} len={145} w={52} fill={f} />
      <path d="M -245 -240 q -45 20 -40 100" stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
      <path d="M 190 -330 C 260 -380 360 -330 370 -240 C 380 -160 340 -110 290 -120 C 230 -110 170 -190 190 -330 Z" fill={d} stroke={INK} strokeWidth={9} />
      <path d="M 255 -320 C 230 -400 300 -440 390 -420 C 345 -405 305 -380 320 -315 Z" fill={iv} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 285 -120 q 5 50 -30 70 q 55 -5 70 -62" fill={d} stroke={INK} strokeWidth={7} />
      {!sil ? <g><circle cx={318} cy={-255} r={10} fill="#F6EFE3" /><circle cx={320} cy={-255} r={5} fill={INK} /><ellipse cx={355} cy={-160} rx={15} ry={20} fill={INK} /></g> : null}
    </g>
  );
};

/** A fluted stone spear point (Clovis style). Origin = centre, about 560 units tall. */
export const SpearPoint: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M 0 -290 C 90 -180 130 -40 115 120 L 105 270 C 60 235 -60 235 -105 270 L -115 120 C -130 -40 -90 -180 0 -290 Z" fill="#9A8C7C" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -22 252 C -50 140 -42 20 0 -40 C 42 20 50 140 22 252 Z" fill="#B6A794" stroke="#5E5248" strokeWidth={6} />
    {[-150, -85, -15, 55, 125, 195].map((yy, i) => <path key={i} d={`M ${-100 + (i === 0 ? 40 : 0)} ${yy} l 42 ${22} M ${100 - (i === 0 ? 40 : 0)} ${yy} l -42 ${22}`} stroke="#5E5248" strokeWidth={7} strokeLinecap="round" />)}
  </g>
);

const SIB: [number, number][] = [[140, 74], [160, 71], [180, 69], [190, 66], [188, 64.5], [179, 62], [163, 59], [158, 52], [150, 59], [140, 56], [130, 50], [120, 60], [120, 72]];
const ALA: [number, number][] = [[192, 66], [197, 68.5], [204, 71.3], [220, 69.5], [235, 69], [240, 62], [228, 57], [220, 60], [208, 60], [198, 55], [202, 59], [195, 60], [194, 63.5]];
const BRIDGE: [number, number][] = [[176, 70], [190, 72], [204, 71], [196, 66], [198, 58], [188, 56], [176, 61], [184, 65]];
/** Longitude runs 120..240 here (Alaska = 360 - west longitude). */
export const berPt = (lon: number, lat: number) => ({ x: 960 + (lon - 188) * 16, y: 560 - (lat - 64) * 30 });
const bpoly = (p: [number, number][]) => 'M ' + p.map(([lo, la]) => { const q = berPt(lo, la); return `${q.x} ${q.y}`; }).join(' L ') + ' Z';

/** Siberia and Alaska. `land` 0..1 shows Beringia, the land exposed by the low sea. */
export const BeringMap: React.FC<{ t: number; land?: number; children?: React.ReactNode }> = ({ t, land = 1, children }) => (
  <g>
    <rect x={-1000} y={-600} width={3900} height={2300} fill="#123A58" />
    {Array.from({ length: 30 }).map((_, i) => <path key={i} d={`M ${rnd(95, i) * 1920 + Math.sin(t / 20 + i) * 10} ${rnd(96, i) * 1080} q 20 -12 40 0 t 40 0`} stroke="#2B6B8E" strokeWidth={6} fill="none" strokeLinecap="round" />)}
    <path d={bpoly(BRIDGE)} fill="#C9B070" stroke="#FFE27A" strokeWidth={7} strokeDasharray="24 16" opacity={land} strokeLinejoin="round" />
    <path d={bpoly(SIB)} fill="#A58E5C" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d={bpoly(ALA)} fill="#A58E5C" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {children}
  </g>
);

/** A stylised DNA double helix, centred at (x, y), running horizontally. */
export const Helix: React.FC<{ x: number; y: number; w?: number; a?: number; t: number }> = ({ x, y, w = 1200, a = 120, t }) => {
  const N = 26;
  return (
    <g transform={`translate(${x - w / 2} ${y})`}>
      {Array.from({ length: N }).map((_, i) => {
        const px = (i / (N - 1)) * w, ph = i * 0.55 + t / 11;
        const y1 = Math.sin(ph) * a, y2 = -y1;
        return (
          <g key={i}>
            <path d={`M ${px} ${y1} L ${px} ${y2}`} stroke="#F6EFE3" strokeWidth={8} opacity={0.6} />
            <circle cx={px} cy={y1} r={20 + Math.cos(ph) * 6} fill="#8DF5E4" stroke={INK} strokeWidth={6} />
            <circle cx={px} cy={y2} r={20 - Math.cos(ph) * 6} fill="#FFB347" stroke={INK} strokeWidth={6} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- coast and corridor

/** Seal lying on a floe, facing right. Origin = belly. */
export const Seal: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M -190 -10 L -240 -50 L -225 0 L -250 30 L -170 12 C -80 20 60 20 100 -20 C 120 -50 110 -90 ${140} ${-110 + Math.sin(t / 12) * 5} C 190 -120 200 -70 170 -55 C 150 20 20 40 -190 -10 Z`} fill="#6C7686" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={158} cy={-92} r={8} fill={INK} /><circle cx={185} cy={-74} r={7} fill={INK} />
  </g>
);

export const Fish: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean; c?: string }> = ({ x, y, s = 1, t = 0, flip, c = '#C9D8E4' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
    <path d={`M -50 0 L -95 ${-32 + Math.sin(t / 4 + x) * 8} L -95 ${32 + Math.sin(t / 4 + x) * 8} Z`} fill={c} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -60 0 C -25 -46 50 -42 80 0 C 50 42 -25 46 -60 0 Z" fill={c} stroke={INK} strokeWidth={7} />
    <circle cx={45} cy={-8} r={7} fill={INK} />
  </g>
);

export const Bird: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const w = Math.sin(t / 4 + x) * 30;
  const d = `M -80 ${-w} Q -40 ${-30 - w * 0.4} 0 0 Q 40 ${-30 - w * 0.4} 80 ${-w}`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={d} stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" /><path d={d} stroke="#F6EFE3" strokeWidth={12} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Skin boat with a few paddlers. Origin = waterline, middle. tip = degrees of roll. */
export const SkinBoat: React.FC<{ x: number; y: number; s?: number; t: number; tip?: number; crew?: boolean }> = ({ x, y, s = 1, t, tip = 0, crew = true }) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 10) * 9}) scale(${s}) rotate(${tip + Math.sin(t / 14) * 2.5})`}>
    {crew ? [[-210, 0.42, '#5E7A8A'], [-60, 0.3, '#9A6A50'], [80, 0.34, '#6E6A4A'], [215, 0.45, '#8A5E3C']].map(([px, k, c], i) => (
      <g key={i}>
        <FurPerson x={px as number} y={45} s={k as number} t={t + i * 8} coat={c as string} />
        {i === 0 || i === 3 ? <g transform={`rotate(${Math.sin(t / 7 + i) * 22} ${px} -60)`}><path d={`M ${(px as number) + 20} -110 L ${(px as number) + 75} 100`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><path d={`M ${(px as number) + 20} -110 L ${(px as number) + 75} 100`} stroke="#B08450" strokeWidth={10} strokeLinecap="round" /></g> : null}
      </g>
    )) : null}
    <path d="M -400 -45 C -300 -20 300 -20 400 -45 C 340 70 220 95 0 95 C -220 95 -340 70 -400 -45 Z" fill="#8A6A48" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -340 10 C -200 40 200 40 340 10" stroke="#5A4030" strokeWidth={8} fill="none" strokeDasharray="22 18" />
  </g>
);

/** Ice coast: ice cliffs, cold sea. `children` float on the water (surface about y = 720). */
export const CoastScene: React.FC<{ t: number; id: string; tone?: IceTone; snow?: number; dim?: number; children?: React.ReactNode; front?: boolean }> = ({ t, id, tone = 'storm', snow = 0.4, dim = 0, children, front = true }) => {
  const C = IT[tone];
  const wave = (y: number, ph: number) => `M -400 ${y} ` + Array.from({ length: 28 }).map((_, i) => `q 50 ${Math.sin(t / 9 + i + ph) * 14 - 14} 100 0`).join(' ') + ` L 2400 1500 L -400 1500 Z`;
  return (
    <g>
      <defs><linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.skyTop} /><stop offset="0.7" stopColor={C.skyBot} /></linearGradient></defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#${id}sky)`} />
      <IceWall tone={tone} base={660} top={360} x0={-400} x1={760} />
      <IceWall tone={tone} base={660} top={470} x0={1420} x1={2320} />
      <path d={wave(640, 0)} fill={tone === 'night' ? '#123052' : '#2E6E92'} stroke={C.ink} strokeWidth={7} />
      <path d={wave(760, 2)} fill={tone === 'night' ? '#0E2846' : '#235A7C'} stroke={C.ink} strokeWidth={6} />
      {children}
      {front ? <path d={wave(965, 4)} fill={tone === 'night' ? '#0A1E36' : '#1B4A68'} stroke={C.ink} strokeWidth={6} opacity={0.95} /> : null}
      {snow > 0 ? <Snow t={t} n={Math.round(80 * snow)} o={snow + 0.3} /> : null}
      {dim > 0 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#03060F" opacity={dim} /> : null}
    </g>
  );
};

/** Under the cold sea: kelp stalks swaying. */
export const Kelp: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#14566A" />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${200 + i * 260} -400 L ${330 + i * 260} -400 L ${560 + i * 260} 1100 L ${300 + i * 260} 1100 Z`} fill="#8DF5E4" opacity={0.07 + 0.03 * Math.sin(t / 30 + i)} />)}
    <path d="M -400 1500 L -400 960 Q 500 900 1000 960 T 2320 940 L 2320 1500 Z" fill="#123A3E" stroke={INK} strokeWidth={7} />
    {Array.from({ length: 13 }).map((_, i) => {
      const x = -60 + i * 170 + rnd(97, i) * 60, h = 520 + rnd(98, i) * 440;
      const sw = (k: number) => Math.sin(t / 19 + i + k * 2.2) * 40 * k;
      return (
        <g key={i}>
          <path d={`M ${x} 1000 C ${x + sw(0.4)} ${1000 - h * 0.35} ${x - sw(0.7)} ${1000 - h * 0.65} ${x + sw(1)} ${1000 - h}`} stroke={i % 2 ? '#4E7A32' : '#6A8E36'} strokeWidth={22} fill="none" strokeLinecap="round" />
          {[0.25, 0.45, 0.65, 0.85].map((k, j) => <ellipse key={j} cx={x + sw(k) * 0.6 + (j % 2 ? 45 : -45)} cy={1000 - h * k} rx={54} ry={17} transform={`rotate(${j % 2 ? -28 : 28} ${x + sw(k) * 0.6 + (j % 2 ? 45 : -45)} ${1000 - h * k})`} fill={i % 2 ? '#5C8A38' : '#7AA040'} stroke={INK} strokeWidth={5} />)}
        </g>
      );
    })}
    {children}
  </g>
);

/** North America with the two Canadian ice sheets. gap 0..1 opens the ice-free corridor between them. */
export const CorridorMap: React.FC<{ t: number; id: string; gap: number; children?: React.ReactNode }> = ({ t, id, gap, children }) => {
  const line: LL[] = [[-134, 70], [-128, 66], [-123, 61], [-118, 56], [-113, 51], [-110, 46]];
  const w = clamp(gap) * 52;
  const pts = line.map(([lo, la]) => NAP(lo, la));
  const d = 'M ' + pts.map((p) => `${p.x} ${p.y}`).join(' L ');
  return (
    <NAMap t={t} id={id} ice={1}>
      {gap > 0.01 ? (
        <g>
          <path d={d} stroke="#4D8DB5" strokeWidth={w + 16} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={d} stroke="#A58E5C" strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ) : null}
      {children}
    </NAMap>
  );
};

/** Ground-level view inside the corridor: ice walls on both sides. mud 0..1 turns the floor to meltwater. */
export const CorridorScene: React.FC<{ t: number; id: string; tone?: IceTone; mud?: number; snow?: number; wind?: number; children?: React.ReactNode }> = ({ t, id, tone = 'storm', mud = 0, snow = 0.6, wind = 0.3, children }) => {
  const C = IT[tone];
  const side = (d: number) => {
    const X = (v: number) => (d < 0 ? v : 1920 - v);
    return (
      <g>
        <path d={`M ${X(-400)} -80 L ${X(260)} 130 L ${X(430)} 90 L ${X(640)} 330 L ${X(770)} 400 L ${X(800)} 640 L ${X(330)} 1180 L ${X(-400)} 1300 Z`} fill={C.ice2} stroke={C.ink} strokeWidth={8} strokeLinejoin="round" />
        <path d={`M ${X(-400)} 20 L ${X(250)} 190 L ${X(180)} 1050 L ${X(-400)} 1150 Z M ${X(430)} 150 L ${X(610)} 360 L ${X(520)} 840 L ${X(380)} 980 Z`} fill={C.ice} />
        <path d={`M ${X(320)} 260 l ${d * 30} 330 M ${X(680)} 430 l ${d * 12} 200`} stroke={C.ice3} strokeWidth={11} fill="none" strokeLinecap="round" />
        <path d={`M ${X(-400)} -80 L ${X(260)} 130 L ${X(430)} 90 L ${X(640)} 330 L ${X(770)} 400`} stroke="#FFFFFF" strokeWidth={18} fill="none" strokeLinejoin="round" />
      </g>
    );
  };
  return (
    <g>
      <defs><linearGradient id={`${id}sky`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={C.skyTop} /><stop offset="0.65" stopColor={C.skyBot} /></linearGradient></defs>
      <rect x={-400} y={-400} width={2720} height={1880} fill={`url(#${id}sky)`} />
      <path d="M -400 1500 L -400 640 L 2320 640 L 2320 1500 Z" fill={mud > 0.5 ? '#5E5244' : C.ground} stroke={C.ink} strokeWidth={7} />
      {mud > 0 ? [[960, 700, 120], [760, 830, 190], [1180, 900, 240], [830, 1020, 210], [1100, 760, 100]].map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r * mud} ry={r * 0.2 * mud} fill="#6F93A6" stroke={INK} strokeWidth={6} />
      )) : null}
      {side(-1)}{side(1)}
      {children}
      {wind > 0 ? <Wind t={t} a={wind} /> : null}
      {snow > 0 ? <Snow t={t} n={Math.round(80 * snow)} wind={0.5 + wind} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- survival props

/** Open hand in a fur sleeve, fingers up. cold 0..1 turns it blue and stiff. Origin = wrist. */
export const Hand: React.FC<{ x: number; y: number; s?: number; cold?: number; shake?: number; t?: number }> = ({ x, y, s = 1, cold = 0, shake = 0, t = 0 }) => {
  const mix = (a: number[], b: number[]) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * clamp(cold))).join(',')})`;
  const f = mix([201, 142, 104], [124, 158, 196]);
  return (
    <g transform={`translate(${x + Math.sin(t * 2.4) * shake * 8} ${y}) scale(${s})`}>
      <path d="M 0 420 L 0 40" stroke={INK} strokeWidth={230} /><path d="M 0 420 L 0 40" stroke="#8A5E3C" strokeWidth={206} />
      {[[-92, -230, -14], [-32, -285, -4], [32, -275, 5], [90, -215, 15]].map(([fx, fy, a], i) => (
        <g key={i}>
          <path d={`M ${fx * 0.7} -80 L ${fx + a * (1 - cold)} ${fy + cold * 35}`} stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d={`M ${fx * 0.7} -80 L ${fx + a * (1 - cold)} ${fy + cold * 35}`} stroke={f} strokeWidth={50} strokeLinecap="round" />
        </g>
      ))}
      <path d="M -70 -50 L -180 -140" stroke={INK} strokeWidth={76} strokeLinecap="round" /><path d="M -70 -50 L -180 -140" stroke={f} strokeWidth={56} strokeLinecap="round" />
      <ellipse cx={0} cy={-40} rx={106} ry={100} fill={f} stroke={INK} strokeWidth={10} />
      <path d="M -120 40 q 30 30 60 0 q 30 30 60 0 q 30 30 60 0 q 30 30 60 0" stroke="#D8C6A6" strokeWidth={30} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Bone sewing needle with an eye and sinew thread. Origin = centre. */
export const Needle: React.FC<{ x: number; y: number; s?: number; rot?: number; t?: number }> = ({ x, y, s = 1, rot = 0, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d={`M -330 0 C -450 ${60 + Math.sin(t / 8) * 20} -520 -90 -660 10`} stroke="#B08450" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M 420 0 C 200 -26 -240 -46 -360 -34 C -400 -20 -400 20 -360 34 C -240 46 200 26 420 0 Z" fill="#F4EAD2" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
    <ellipse cx={-322} cy={0} rx={30} ry={13} fill="#0E2A44" stroke={INK} strokeWidth={7} />
  </g>
);

/** A fur coat laid flat. inside 0..1 shows the fur turned inward at the open front. Origin = collar. */
export const Coat: React.FC<{ x: number; y: number; s?: number; inside?: number; stitch?: number }> = ({ x, y, s = 1, inside = 0, stitch = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -120 0 L -380 150 L -340 280 L -200 220 L -240 600 L 240 600 L 200 220 L 340 280 L 380 150 L 120 0 C 60 50 -60 50 -120 0 Z" fill="#8A5E3C" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    {inside > 0 ? <path d={`M 0 40 L ${-150 * inside} 600 L ${150 * inside} 600 Z`} fill="#E8D9BC" stroke={INK} strokeWidth={8} strokeLinejoin="round" /> : null}
    {inside > 0.4 ? Array.from({ length: 18 }).map((_, i) => <path key={i} d={`M ${(rnd(101, i) - 0.5) * 140 * inside * (0.35 + rnd(102, i) * 0.5)} ${330 + rnd(102, i) * 250} q 12 14 4 34`} stroke="#A8906A" strokeWidth={7} fill="none" strokeLinecap="round" />) : null}
    <path d="M -200 220 L -160 80 M 200 220 L 160 80" stroke="#F4EAD2" strokeWidth={9} strokeDasharray="16 18" strokeDashoffset={400 * (1 - stitch)} opacity={stitch} />
    <path d="M -240 590 q 30 40 60 0 q 30 40 60 0 q 30 40 60 0 q 30 40 60 0 q 30 40 60 0 q 30 40 60 0 q 30 40 60 0 q 30 40 60 0" stroke="#D8C6A6" strokeWidth={34} fill="none" strokeLinecap="round" />
    <path d="M -120 0 C -60 50 60 50 120 0" stroke="#D8C6A6" strokeWidth={44} fill="none" strokeLinecap="round" />
  </g>
);

export const Rabbit: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${Math.sin(t / 9) * 4} 70 -170)`}><ellipse cx={55} cy={-250} rx={26} ry={85} fill="#C9BBA6" stroke={INK} strokeWidth={9} transform="rotate(-12 55 -250)" /></g>
    <ellipse cx={115} cy={-250} rx={26} ry={85} fill="#B8A892" stroke={INK} strokeWidth={9} transform="rotate(14 115 -250)" />
    <ellipse cx={-40} cy={-70} rx={140} ry={85} fill="#C9BBA6" stroke={INK} strokeWidth={10} />
    <circle cx={-180} cy={-95} r={34} fill="#F6EFE3" stroke={INK} strokeWidth={8} />
    <ellipse cx={-70} cy={-10} rx={80} ry={24} fill="#B8A892" stroke={INK} strokeWidth={8} /><ellipse cx={90} cy={-8} rx={45} ry={18} fill="#B8A892" stroke={INK} strokeWidth={8} />
    <circle cx={100} cy={-150} r={72} fill="#C9BBA6" stroke={INK} strokeWidth={10} />
    <circle cx={125} cy={-165} r={10} fill={INK} /><ellipse cx={170} cy={-140} rx={11} ry={8} fill="#B0563E" />
  </g>
);

export type FuelKind = 'wood' | 'bone' | 'dung' | 'shrub';
/** Fuel for a fire. Origin = centre. */
export const Fuel: React.FC<{ kind: FuelKind; x: number; y: number; s?: number }> = ({ kind, x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {kind === 'wood' && <g>{[-50, 40].map((dy, i) => <g key={i}><path d={`M -130 ${dy} L 130 ${dy - 30}`} stroke={INK} strokeWidth={76} strokeLinecap="round" /><path d={`M -130 ${dy} L 130 ${dy - 30}`} stroke="#7A5030" strokeWidth={54} strokeLinecap="round" /></g>)}</g>}
    {kind === 'bone' && <g transform="rotate(-24)"><path d="M -120 0 L 120 0" stroke={INK} strokeWidth={72} /><circle cx={-130} cy={-30} r={42} fill={INK} /><circle cx={-130} cy={30} r={42} fill={INK} /><circle cx={130} cy={-30} r={42} fill={INK} /><circle cx={130} cy={30} r={42} fill={INK} /><path d="M -120 0 L 120 0" stroke="#F4EAD2" strokeWidth={52} /><circle cx={-130} cy={-30} r={32} fill="#F4EAD2" /><circle cx={-130} cy={30} r={32} fill="#F4EAD2" /><circle cx={130} cy={-30} r={32} fill="#F4EAD2" /><circle cx={130} cy={30} r={32} fill="#F4EAD2" /></g>}
    {kind === 'dung' && <g>{[[-70, 45, 80], [75, 50, 74], [0, -35, 84]].map(([px, py, r], i) => <g key={i}><ellipse cx={px} cy={py} rx={r} ry={r * 0.6} fill="#6E5638" stroke={INK} strokeWidth={10} /><path d={`M ${px - 35} ${py - 8} q 35 -20 70 0`} stroke="#9A7E54" strokeWidth={8} fill="none" /></g>)}</g>}
    {kind === 'shrub' && <g>{[-120, -75, -30, 20, 70, 120].map((px, i) => <g key={i}><path d={`M 0 90 Q ${px * 0.3} 0 ${px} ${-80 - (i % 2) * 45}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" /><path d={`M 0 90 Q ${px * 0.3} 0 ${px} ${-80 - (i % 2) * 45}`} stroke="#8A7040" strokeWidth={10} fill="none" strokeLinecap="round" /><circle cx={px} cy={-80 - (i % 2) * 45} r={26} fill="#6A8248" stroke={INK} strokeWidth={7} /></g>)}</g>}
  </g>
);

// ---------------------------------------------------------------- hunting kit and food (claude-sis, parts 11-15)

/** Mastodon: lower, longer body than the mammoth, flat back, low domed head, curved tusks. Side view facing right. Origin = feet, middle. */
export const Mastodon: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; sil?: string }> = ({ x, y, s = 1, t = 0, walk = 0, flip, sil }) => {
  const f = sil ?? '#6A4430', d = sil ?? '#4E3022', iv = sil ?? '#F4EAD2';
  const a = Math.sin(t / 8) * 12 * walk, tr = Math.sin(t / 16) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Leg x={-190} y={-170} a={-a} len={150} w={78} fill={d} /><Leg x={120} y={-170} a={a} len={150} w={78} fill={d} />
      <path d="M -300 -230 C -310 -330 -160 -350 0 -345 C 120 -345 230 -340 260 -260 C 290 -180 240 -130 170 -125 C 60 -105 -180 -105 -260 -140 C -295 -160 -300 -200 -300 -230 Z" fill={f} stroke={INK} strokeWidth={9} />
      {!sil ? Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M ${-260 + i * 42} ${-135 + (i % 2) * 6} q 5 30 -7 ${46 + (i % 3) * 10}`} stroke={d} strokeWidth={11} fill="none" strokeLinecap="round" />) : null}
      <path d="M -295 -250 q -45 25 -35 100" stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" /><path d="M -295 -250 q -45 25 -35 100" stroke={d} strokeWidth={12} fill="none" strokeLinecap="round" />
      <Leg x={-250} y={-165} a={a} len={145} w={82} fill={f} /><Leg x={70} y={-165} a={-a} len={145} w={82} fill={f} />
      <path d="M 200 -330 C 220 -420 340 -430 370 -340 C 395 -260 350 -215 285 -225 C 220 -235 190 -280 200 -330 Z" fill={f} stroke={INK} strokeWidth={9} />
      <path d={`M 350 -290 C 420 -240 400 -150 ${405 + tr} -80 C ${410 + tr} -45 ${450 + tr} -42 ${460 + tr} -72`} stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" />
      <path d={`M 350 -290 C 420 -240 400 -150 ${405 + tr} -80 C ${410 + tr} -45 ${450 + tr} -42 ${460 + tr} -72`} stroke={f} strokeWidth={52} fill="none" strokeLinecap="round" />
      <path d="M 320 -250 C 340 -130 470 -120 540 -190 C 580 -230 570 -290 530 -300" stroke={INK} strokeWidth={42} fill="none" strokeLinecap="round" />
      <path d="M 320 -250 C 340 -130 470 -120 540 -190 C 580 -230 570 -290 530 -300" stroke={iv} strokeWidth={26} fill="none" strokeLinecap="round" />
      <path d="M 235 -330 C 185 -320 180 -250 225 -228 C 258 -250 268 -300 235 -330 Z" fill={d} stroke={INK} strokeWidth={7} />
      {!sil ? <circle cx={325} cy={-318} r={10} fill={INK} /> : null}
    </g>
  );
};

/** Atlatl (spear-thrower): a short stick with a hook, a dart laid along it. Origin = centre of the stick, drawn horizontal, hook on the left. */
export const Atlatl: React.FC<{ x: number; y: number; s?: number; rot?: number; dart?: boolean }> = ({ x, y, s = 1, rot = 0, dart = true }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    {dart ? (
      <g>
        <path d="M -330 -38 L 520 -38" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M -330 -38 L 520 -38" stroke="#B08450" strokeWidth={13} strokeLinecap="round" />
        <path d="M 560 -38 L 470 -76 L 485 -38 L 470 2 Z" fill="#B9C2CC" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
        <path d="M -330 -38 L -380 -70 M -330 -38 L -385 -38 M -330 -38 L -380 -6" stroke="#E8DCC0" strokeWidth={9} strokeLinecap="round" />
      </g>
    ) : null}
    <path d="M -300 0 L 280 0" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M -300 0 L 280 0" stroke="#8A5E3C" strokeWidth={28} strokeLinecap="round" />
    <path d="M -300 -4 L -300 -34" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M -300 -4 L -300 -34" stroke="#E8DCC0" strokeWidth={14} strokeLinecap="round" />
    <path d="M 180 0 L 180 40 M 230 0 L 230 40" stroke="#E8DCC0" strokeWidth={11} strokeLinecap="round" />
  </g>
);

export const Duck: React.FC<{ x: number; y: number; s?: number; t?: number; flip?: boolean }> = ({ x, y, s = 1, t = 0, flip }) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 10 + x) * 5}) scale(${flip ? -s : s} ${s})`}>
    <path d="M -130 -20 C -150 -80 -60 -90 0 -85 C 40 -85 60 -100 70 -135 C 75 -200 150 -205 150 -140 C 150 -110 120 -95 100 -85 C 90 -30 -40 20 -130 -20 Z" fill="#8C7A5A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -110 -45 C -60 -62 0 -52 30 -38" stroke="#5E4E36" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M 70 -135 C 78 -200 150 -205 150 -140 C 130 -122 95 -122 70 -135 Z" fill="#2E6E55" stroke={INK} strokeWidth={7} />
    <path d="M 148 -150 L 205 -138 L 150 -122 Z" fill="#E8A92E" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <circle cx={122} cy={-158} r={7} fill={INK} />
    <path d="M -230 14 Q -115 40 0 14 T 230 14" stroke="#8FC3E0" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

/** Edible plants: cattail reeds, a berry bush, a root. Origin = ground. */
export type PlantKind = 'cattail' | 'berries' | 'root';
export const Plant: React.FC<{ kind: PlantKind; x: number; y: number; s?: number; t?: number }> = ({ kind, x, y, s = 1, t = 0 }) => {
  const sw = Math.sin(t / 18) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {kind === 'cattail' && (
        <g>
          {[-90, 0, 90].map((px, i) => (
            <g key={i}>
              <path d={`M ${px} 0 Q ${px + 10} -210 ${px + sw + i * 6} ${-330 - i * 40}`} stroke={INK} strokeWidth={22} fill="none" strokeLinecap="round" />
              <path d={`M ${px} 0 Q ${px + 10} -210 ${px + sw + i * 6} ${-330 - i * 40}`} stroke="#6E8A3A" strokeWidth={10} fill="none" strokeLinecap="round" />
              <ellipse cx={px + sw + i * 6} cy={-350 - i * 40} rx={22} ry={52} fill="#6A4428" stroke={INK} strokeWidth={8} />
            </g>
          ))}
          {[-40, 50].map((px, i) => <path key={i} d={`M ${px} 0 Q ${px - 60} -140 ${px - 100 + sw} -230`} stroke="#6E8A3A" strokeWidth={14} fill="none" strokeLinecap="round" />)}
        </g>
      )}
      {kind === 'berries' && (
        <g>
          <path d="M -150 0 Q -120 -170 0 -190 Q 130 -170 160 0 Z" fill="#3F6B34" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {[[-80, -90], [-20, -140], [50, -80], [95, -130], [-40, -45], [20, -35], [110, -40], [-110, -35]].map(([bx, by], i) => <circle key={i} cx={bx} cy={by} r={17} fill="#5A2E6E" stroke={INK} strokeWidth={6} />)}
        </g>
      )}
      {kind === 'root' && (
        <g>
          <path d="M -90 0 Q 0 -40 100 -6" stroke={INK} strokeWidth={14} fill="none" />
          <path d="M -70 -10 C -80 -90 -10 -120 60 -90 C 120 -60 100 -10 40 0 Z" fill="#C9A06A" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M 20 -92 C 10 -150 -30 -190 -60 -215 M 40 -90 C 60 -150 90 -180 130 -200" stroke="#6E8A3A" strokeWidth={14} fill="none" strokeLinecap="round" />
          <path d="M -40 -60 l 40 12 M -10 -30 l 40 -4" stroke="#8A6A3C" strokeWidth={7} strokeLinecap="round" />
        </g>
      )}
    </g>
  );
};

/** Skeleton of a mammoth, side view facing right: skull and tusk, spine, ribs, leg bones. Origin = feet, middle. */
export const MammothBones: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => {
  const B = '#F0E4C8', S = '#C9BA98';
  const bone = (d: string, w: number) => (<g><path d={d} stroke={INK} strokeWidth={w + 12} fill="none" strokeLinecap="round" /><path d={d} stroke={B} strokeWidth={w} fill="none" strokeLinecap="round" /></g>);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {bone('M -150 -170 L -150 -30 M -120 -170 L -120 -30', 26)}
      {bone('M 120 -170 L 120 -30 M 150 -170 L 150 -30', 26)}
      {bone('M -270 -300 C -200 -420 100 -430 210 -330', 34)}
      {Array.from({ length: 8 }).map((_, i) => <g key={i}>{bone(`M ${-190 + i * 48} ${-368 + Math.abs(i - 3.5) * 9} C ${-215 + i * 48} -290 ${-205 + i * 48} -220 ${-150 + i * 48} -190`, 17)}</g>)}
      <path d="M 200 -420 C 230 -500 360 -480 380 -380 C 395 -300 340 -250 280 -262 C 215 -275 185 -350 200 -420 Z" fill={B} stroke={INK} strokeWidth={9} />
      <ellipse cx={315} cy={-370} rx={30} ry={26} fill="#2A2018" stroke={INK} strokeWidth={7} />
      <path d="M 300 -290 C 320 -120 480 -100 560 -190 C 600 -235 590 -300 545 -312" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" />
      <path d="M 300 -290 C 320 -120 480 -100 560 -190 C 600 -235 590 -300 545 -312" stroke="#F4EAD2" strokeWidth={30} fill="none" strokeLinecap="round" />
      <path d="M -270 -300 q -50 20 -60 90" stroke={S} strokeWidth={14} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Yellow school bus, side view facing right, for "heavy as a school bus". Origin = ground, middle. */
export const SchoolBus: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={330} ry={18} fill="#000" opacity={0.3} />
    <path d="M -320 -50 L -320 -230 C -320 -250 -305 -262 -285 -262 L 160 -262 C 195 -262 215 -250 235 -220 L 300 -150 C 318 -130 322 -110 322 -90 L 322 -50 Z" fill="#F2B21C" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {[-250, -160, -70, 20, 110].map((wx, i) => <rect key={i} x={wx} y={-225} width={68} height={60} rx={8} fill="#3A5A7A" stroke={INK} strokeWidth={6} />)}
    <path d="M 180 -232 L 240 -180 L 180 -180 Z" fill="#3A5A7A" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -318 -135 L 322 -135" stroke={INK} strokeWidth={7} />
    {[-190, 190].map((wx, i) => <g key={i}><circle cx={wx} cy={-42} r={52} fill="#1A1A22" stroke={INK} strokeWidth={8} /><circle cx={wx} cy={-42} r={22} fill="#B8BCC4" /></g>)}
  </g>
);

// ---------------------------------------------------------------- more predators

/** Bear on all fours, side view facing right. legs > 1 makes it long-legged (short-faced bear). Origin = feet. */
export const BearWalk: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; legs?: number; sil?: string; color?: string; hump?: boolean }> = ({ x, y, s = 1, t = 0, walk = 0, flip, legs = 1, sil, color = '#5A3A28', hump }) => {
  const f = sil ?? color, d = sil ?? '#3E2418';
  const a = Math.sin(t / 8) * 14 * walk, L = 150 * legs;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Leg x={-150} y={-L - 20} a={-a} len={L} w={64} fill={d} /><Leg x={110} y={-L - 20} a={a} len={L} w={64} fill={d} />
      <g transform={`translate(0 ${-L})`}>
        <path d={`M -240 -60 C -260 -200 -80 -210 20 -${hump ? 190 : 175} C 90 -${hump ? 290 : 220} 220 -220 240 -120 C 250 -20 160 20 40 10 C -90 30 -230 30 -240 -60 Z`} fill={f} stroke={INK} strokeWidth={9} />
      </g>
      <Leg x={-190} y={-L - 20} a={a} len={L} w={70} fill={f} /><Leg x={160} y={-L - 20} a={-a} len={L} w={70} fill={f} />
      <g transform={`translate(0 ${-L})`}>
        <circle cx={245} cy={-215} r={30} fill={f} stroke={INK} strokeWidth={8} />
        <path d="M 190 -150 C 200 -240 330 -240 345 -165 L 415 -135 C 425 -95 395 -70 345 -75 C 280 -50 190 -70 190 -150 Z" fill={f} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        {!sil ? <g><circle cx={308} cy={-160} r={10} fill={INK} /><ellipse cx={410} cy={-125} rx={17} ry={13} fill={INK} /><path d="M 345 -92 q 30 8 55 -4" stroke={INK} strokeWidth={7} fill="none" /></g> : null}
      </g>
    </g>
  );
};

/** Smilodon: heavy forequarters, short tail, two long sabers. Side view facing right. Origin = feet. */
export const Smilodon: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; sil?: string }> = ({ x, y, s = 1, t = 0, walk = 0, flip, sil }) => {
  const f = sil ?? '#B5813F', d = sil ?? '#8C602E';
  const a = Math.sin(t / 7) * 15 * walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d="M -210 -190 q -60 -10 -75 40" stroke={INK} strokeWidth={46} fill="none" strokeLinecap="round" /><path d="M -210 -190 q -60 -10 -75 40" stroke={f} strokeWidth={30} fill="none" strokeLinecap="round" />
      <Leg x={-140} y={-140} a={-a} len={122} w={48} fill={d} /><Leg x={90} y={-190} a={a} len={168} w={74} fill={d} />
      <path d="M -230 -165 C -225 -240 -110 -240 -30 -240 C 30 -330 220 -340 245 -230 C 260 -130 160 -100 60 -110 C -60 -90 -225 -80 -230 -165 Z" fill={f} stroke={INK} strokeWidth={9} />
      {!sil ? [[-150, -190], [-90, -150], [-20, -200], [50, -170], [-60, -215]].map(([px, py], i) => <circle key={i} cx={px} cy={py} r={12} fill={d} />) : null}
      <Leg x={-180} y={-135} a={a} len={118} w={52} fill={f} /><Leg x={165} y={-185} a={-a} len={164} w={84} fill={f} />
      <circle cx={225} cy={-375} r={28} fill={f} stroke={INK} strokeWidth={8} />
      <path d="M 170 -300 C 180 -390 320 -395 345 -320 L 395 -290 C 405 -255 380 -230 335 -232 C 270 -200 175 -220 170 -300 Z" fill={f} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M 335 -238 C 352 -190 350 -140 328 -105 C 322 -150 312 -195 305 -232 Z" fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 368 -240 C 388 -195 388 -155 372 -120 C 362 -160 350 -200 342 -233 Z" fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      {!sil ? <g><circle cx={290} cy={-315} r={11} fill="#FFE27A" stroke={INK} strokeWidth={4} /><ellipse cx={290} cy={-315} rx={3} ry={8} fill={INK} /><ellipse cx={390} cy={-282} rx={14} ry={11} fill={INK} /></g> : null}
    </g>
  );
};

/** Wolf, side view facing right. Origin = feet. */
export const Wolf: React.FC<{ x: number; y: number; s?: number; t?: number; walk?: number; flip?: boolean; sil?: string; color?: string }> = ({ x, y, s = 1, t = 0, walk = 0, flip, sil, color = '#6E6460' }) => {
  const f = sil ?? color;
  const a = Math.sin(t / 5 + x) * 20 * walk;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <path d={`M -170 -190 C -250 -190 -280 -120 -${300 + Math.sin(t / 9) * 12} -80`} stroke={INK} strokeWidth={58} fill="none" strokeLinecap="round" /><path d={`M -170 -190 C -250 -190 -280 -120 -${300 + Math.sin(t / 9) * 12} -80`} stroke={f} strokeWidth={40} fill="none" strokeLinecap="round" />
      <Leg x={-120} y={-155} a={-a} len={140} w={30} fill={f} /><Leg x={110} y={-165} a={a} len={150} w={30} fill={f} />
      <path d="M -190 -180 C -190 -250 -80 -245 10 -235 C 80 -285 190 -270 200 -200 C 200 -130 110 -120 30 -135 C -60 -115 -185 -110 -190 -180 Z" fill={f} stroke={INK} strokeWidth={9} />
      <Leg x={-160} y={-150} a={a} len={135} w={34} fill={f} /><Leg x={150} y={-160} a={-a} len={145} w={34} fill={f} />
      <path d="M 170 -300 L 180 -385 L 220 -325 L 255 -378 L 270 -310 L 370 -260 C 378 -230 350 -218 305 -222 C 240 -190 150 -210 170 -300 Z" fill={f} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {!sil ? <g><circle cx={256} cy={-278} r={10} fill="#FFE27A" stroke={INK} strokeWidth={4} /><ellipse cx={365} cy={-250} rx={13} ry={10} fill={INK} /><path d="M 305 -228 l 7 18 l 9 -17" fill="#F6EFE3" stroke={INK} strokeWidth={3} /></g> : null}
    </g>
  );
};

/** Big cat skull, side view facing right, jaw opens with `open` 0..1. Origin = centre. */
export const CatSkull: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0.5 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <g transform={`rotate(${open * 24} -150 40)`}>
      <path d="M -170 40 C -80 150 190 150 320 90 L 300 55 C 170 75 0 80 -120 30 Z" fill="#E8DCC0" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
      <path d="M 220 68 L 244 5 L 268 64 Z M 150 72 l 18 -34 l 20 34 Z" fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    </g>
    <path d="M -230 -40 C -230 -220 60 -250 130 -140 C 220 -130 340 -90 350 -20 L 330 30 C 200 20 40 40 -80 30 C -150 80 -230 40 -230 -40 Z" fill="#F4EAD2" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
    <ellipse cx={60} cy={-80} rx={52} ry={42} fill="#2A2018" stroke={INK} strokeWidth={8} />
    <ellipse cx={-110} cy={-30} rx={55} ry={34} fill="#C9BA98" />
    <path d="M 220 24 L 244 118 L 270 22 Z M 140 28 l 20 40 l 22 -40 Z M 292 22 l 14 36 l 16 -34 Z" fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);

// ---------------------------------------------------------------- part 13 props: darts, bone points, ribs, a dig

/** A thrown spear (dart): shaft with a stone tip and fletching, pointing right. Origin = middle of the shaft. */
export const Dart: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M -260 0 L 250 0" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M -260 0 L 250 0" stroke="#B08450" strokeWidth={11} strokeLinecap="round" />
    <path d="M 340 0 L 235 -40 L 252 0 L 235 40 Z" fill="#B9C2CC" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -260 0 L -310 -34 M -260 0 L -318 0 M -260 0 L -310 34" stroke="#E8DCC0" strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** A sharpened bone point (tapered spike), pointing right. Origin = middle. */
export const BonePoint: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M -200 -34 L 200 -7 L 245 0 L 200 7 L -200 34 Z" fill="#F0E4C8" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -165 0 L 190 0" stroke="#C9BA98" strokeWidth={7} strokeLinecap="round" />
  </g>
);

/** Rib cage seen from the side (spine on top, ribs hanging). point > 0 sticks a bone point into the fourth rib. Origin = middle of the spine. */
export const Ribs: React.FC<{ x: number; y: number; s?: number; point?: number }> = ({ x, y, s = 1, point = 0 }) => {
  const B = '#F0E4C8';
  const bone = (d: string, w: number, k: string | number) => (<g key={k}><path d={d} stroke={INK} strokeWidth={w + 12} fill="none" strokeLinecap="round" /><path d={d} stroke={B} strokeWidth={w} fill="none" strokeLinecap="round" /></g>);
  const u = clamp(point);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 7 }).map((_, i) => bone(`M ${-330 + i * 110} -10 C ${-370 + i * 110} 140 ${-340 + i * 110} 300 ${-250 + i * 110} 400`, 28, i))}
      {bone('M -440 10 C -200 -50 200 -50 440 10', 44, 's')}
      {point > 0 ? <g opacity={u > 0 ? 1 : 0}><BonePoint x={-236 - (1 - u) * 160} y={235 + (1 - u) * 30} rot={-10} s={0.95} /></g> : null}
    </g>
  );
};

/** Small mason's trowel for dig scenes, blade pointing right. Origin = middle of the handle. */
export const Trowel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M -150 0 L -40 0" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d="M -150 0 L -40 0" stroke="#8A5E3C" strokeWidth={34} strokeLinecap="round" />
    <path d="M -40 0 L 10 0" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    <path d="M 10 -6 L 120 -52 L 250 0 L 120 52 L 10 6 Z" fill="#B9C2CC" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 40 0 L 200 0" stroke="#E6EDF2" strokeWidth={8} strokeLinecap="round" />
  </g>
);

/** A cutaway of an excavation: sky, grass edge, layered soil and a stepped pit. Floor of the pit is y = 790. Children draw on the pit floor. */
export const DigPit: React.FC<{ t: number; id: string; children?: React.ReactNode }> = ({ t, id, children }) => (
  <g>
    <defs><linearGradient id={`${id}sk`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={IT.day.skyTop} /><stop offset="1" stopColor={IT.day.skyBot} /></linearGradient></defs>
    <rect x={-400} y={-400} width={2720} height={870} fill={`url(#${id}sk)`} />
    <rect x={-400} y={440} width={2720} height={1100} fill="#8A6A4C" />
    {[540, 640, 740, 840, 940].map((yy, i) => <path key={i} d={`M -400 ${yy} C 200 ${yy - 30 + i * 6} 900 ${yy + 24} 1500 ${yy - 14} S 2200 ${yy + 10} 2320 ${yy}`} stroke={i % 2 ? '#775A40' : '#A07C58'} strokeWidth={14} fill="none" />)}
    <path d="M -400 470 L 2320 470" stroke={INK} strokeWidth={8} />
    <rect x={-400} y={430} width={2720} height={44} fill={IT.day.grass} stroke={INK} strokeWidth={8} />
    <path d="M 440 470 L 520 560 L 520 790 L 1400 790 L 1400 560 L 1480 470 Z" fill="#5C4430" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={520} y={790} width={880} height={26} fill="#6E5238" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={560 + rnd(61, i) * 800} cy={810 + rnd(62, i) * 400} r={8 + rnd(63, i) * 12} fill="#775A40" opacity={0.8} />)}
    {children}
  </g>
);
