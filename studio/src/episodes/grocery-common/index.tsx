import React from 'react';
import {
  Hero, Pose, basePose, clamp, easeOut, rnd, LOOKS, HEAD, joints, toWorld, turnWidth,
  Grocery, GroceryAisle, GROCERY, stand, Schematic, SCH, LightVeil, FONT,
} from '../../engine';

// Shared kit for the grocery full video (p03 onwards): the Survivron hero with his growing belly, layered local sets
// (store backdrop, pharmacy scale corner, produce section, insert table) and recurring props.
// Owner rules: rimSoft only, glow <= 0.08, veil <= 0.3, fake depth (far / mid / near, contact shadows, vignette).

export const HERO = LOOKS.survivron;
export const EMMA = LOOKS.crush;
export const DUNKLEY = LOOKS.suit;
export const DYLAN = LOOKS.mo;
export const DOCTOR = LOOKS.mom;
export const KID = LOOKS.sis;
export const INK = '#1A1622';
export const GY = 900;
export const CREAM = '#F6EFE3';
export const GOLD = '#E9C46A';
export const RED = '#D9534F';

export const P = (x: number, y: number, scale: number, extra: Partial<Pose> = {}): Pose => ({ ...basePose, x, y, scale, ...extra });
export const groundY = (scale: number, ground = GY) => ground - 165 * scale;
export const close = (hx: number, hy: number, scale: number, extra: Partial<Pose> = {}): Pose => P(hx, hy - HEAD.y * scale, scale, extra);
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);
export const pop = (t: number, a: number, d = 8) => easeOut(seg(t, a, a + d));
export const ARMS = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };
export const headOf = (p: Pose) => ({ x: p.x, y: p.y + HEAD.y * p.scale });
export const handOf = (p: Pose, side: 'L' | 'R' = 'R') => toWorld(p, side === 'R' ? joints(p).armR.end : joints(p).armL.end);

/** Camera: centre world point (x, y) at zoom z. */
export const Cam: React.FC<{ x?: number; y?: number; z: number; children: React.ReactNode }> = ({ x = 960, y = 540, z, children }) => (
  <g transform={`translate(960 540) scale(${z}) translate(${-x} ${-y})`}>{children}</g>
);

/** The hero's weight gain: a round coat belly over the yellow raincoat. k 0 (160 lb) to 1 (huge). Head never changes. */
export const Belly: React.FC<{ pose: Pose; k: number; wob?: number }> = ({ pose, k, wob = 0 }) => {
  if (k <= 0.1 || pose.back) return null;
  const ay = Math.abs(pose.yaw);
  const kw = Math.max(0.78, turnWidth(pose.yaw));
  const rx = (36 + 46 * k) * kw * (1 + wob);
  const ry = (22 + 28 * k) * (1 - wob * 0.6);
  const cx = pose.yaw * (14 + 24 * k);
  const cy = -24 + 6 * k;
  return (
    <g transform={`translate(${pose.x} ${pose.y}) scale(${pose.scale}) rotate(${pose.spin} 0 -90) rotate(${pose.tilt})`} filter="url(#rimSoft)">
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={HERO.jacket} />
      <path d={`M ${cx - rx} ${cy} A ${rx} ${ry} 0 0 0 ${cx + rx} ${cy}`} fill="none" stroke={HERO.line} strokeWidth={5} strokeLinecap="round" />
      <path d={`M ${cx - rx} ${cy} Q ${cx - rx * 0.96} ${cy - ry * 0.72} ${cx - rx * 0.56} ${cy - ry * 0.9} M ${cx + rx} ${cy} Q ${cx + rx * 0.96} ${cy - ry * 0.72} ${cx + rx * 0.56} ${cy - ry * 0.9}`} fill="none" stroke={HERO.line} strokeWidth={4} strokeLinecap="round" />
      <path d={`M ${cx - rx * 0.72} ${cy + ry * 0.45} Q ${cx} ${cy + ry * 1.05} ${cx + rx * 0.72} ${cy + ry * 0.45}`} fill="none" stroke={HERO.jacketShade} strokeWidth={7} strokeLinecap="round" opacity={0.75} />
      <ellipse cx={cx - rx * 0.34} cy={cy - ry * 0.3} rx={rx * 0.26} ry={ry * 0.2} fill="#FFFFFF" opacity={0.14} />
      {ay < 0.6 && k > 0.35 ? <path d={`M ${cx} ${cy + ry * 0.2} l 0 7`} stroke={HERO.line} strokeWidth={5} strokeLinecap="round" opacity={0.55} /> : null}
    </g>
  );
};

/** The Survivron hero with belly. Arms move out of the belly's way as it grows (only when they hang at the sides). */
export const Pip: React.FC<{ pose: Pose; k?: number; shadow?: number; wob?: number }> = ({ pose, k = 0, shadow = 0.7, wob = 0 }) => {
  const out = (a: { a: number; b: number }) => (Math.abs(a.a) < 30 ? { a: a.a + 26 * k, b: a.b } : a);
  const p = { ...pose, armL: out(pose.armL), armR: out(pose.armR) };
  return (
    <g>
      <Hero look={HERO} pose={p} rimId="rimSoft" shadow={shadow} />
      <Belly pose={p} k={k} wob={wob} />
    </g>
  );
};

export const Vignette: React.FC<{ id: string; o?: number }> = ({ id, o = 0.45 }) => (
  <g>
    <defs>
      <radialGradient id={`${id}v`} cx="0.5" cy="0.5" r="0.75">
        <stop offset="0.55" stopColor="#000" stopOpacity={0} />
        <stop offset="1" stopColor="#0B0A12" stopOpacity={o} />
      </radialGradient>
    </defs>
    <rect width={1920} height={1080} fill={`url(#${id}v)`} />
  </g>
);

/** The store, soft and zoomed, as a backdrop for close-ups. */
export const StoreSoft: React.FC<{ t: number; id: string; x?: number; y?: number; z?: number; blur?: number; dim?: number }> = ({ t, id, x = 960, y = 540, z = 1.6, blur = 7, dim = 0.18 }) => (
  <g>
    <g style={{ filter: `blur(${blur}px)` }}>
      <Cam x={x} y={y} z={z}>
        <Grocery t={t} id={id} />
        <GroceryAisle u={[0.06, 0.94]} front={0.5} />
      </Cam>
    </g>
    <rect width={1920} height={1080} fill="#14101E" opacity={dim} />
    <Vignette id={id} />
  </g>
);

/** The store floor wide: set + centre aisle, children stand in front of the aisle. Slow push-in via z. */
export const StoreWide: React.FC<{ t: number; id: string; z?: number; x?: number; y?: number; aisle?: [number, number]; night?: boolean; children?: React.ReactNode }> = ({ t, id, z = 1, x = 960, y = 540, aisle = [0.06, 0.94], night = false, children }) => (
  <Cam x={x} y={y} z={z}>
    <Grocery t={t + 30} id={id} />
    <GroceryAisle u={aisle} front={0.5} />
    {night ? <rect x={-200} y={-200} width={2320} height={1480} fill="#0E1436" opacity={0.44} /> : null}
    {children}
  </Cam>
);

/** A wooden table / counter seen close, with a blurred store behind: the base of macro inserts. Surface from y 760. */
export const InsertStage: React.FC<{ t: number; id: string; top?: string; edge?: string; y?: number; children?: React.ReactNode }> = ({ t, id, top = '#8A6A4E', edge = '#5E4634', y = 760, children }) => (
  <g>
    <StoreSoft t={t} id={id} z={1.9} blur={13} dim={0.34} />
    <defs>
      <linearGradient id={`${id}top`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={top} />
        <stop offset="1" stopColor={edge} />
      </linearGradient>
    </defs>
    <rect x={-40} y={y} width={2000} height={1080 - y + 40} fill={`url(#${id}top)`} />
    <rect x={-40} y={y} width={2000} height={16} fill="#FFFFFF" opacity={0.16} />
    <path d={`M -40 ${y} L 1960 ${y}`} stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((i) => (
      <path key={i} d={`M ${-40 + i * 90} ${y + 90 + i * 80} q 480 ${i % 2 ? 22 : -18} 960 0 t 1100 0`} stroke="#000" strokeWidth={3} opacity={0.16} fill="none" />
    ))}
    {children}
    <Vignette id={`${id}b`} o={0.35} />
  </g>
);

export const Shadow: React.FC<{ x: number; y: number; rx: number; ry?: number; o?: number }> = ({ x, y, rx, ry = rx * 0.14, o = 0.34 }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="#000" opacity={o} />
);

/** A rounded label chip in the UI face. */
export const Chip: React.FC<{ x: number; y: number; t: number; text: string; size?: number; bg?: string; fg?: string; rot?: number }> = ({ x, y, t, text, size = 54, bg = CREAM, fg = INK, rot = 0 }) => {
  const k = pop(t, 0);
  if (t < 0) return null;
  const w = text.length * size * 0.66 + size * 1.2;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.6 + 0.4 * k})`} opacity={k}>
      <rect x={-w / 2 + 6} y={-size * 0.8 + 8} width={w} height={size * 1.6} rx={16} fill="#000" opacity={0.3} />
      <rect x={-w / 2} y={-size * 0.8} width={w} height={size * 1.6} rx={16} fill={bg} stroke={INK} strokeWidth={6} />
      <text y={size * 0.35} textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} letterSpacing={3} fill={fg}>{text}</text>
    </g>
  );
};

export const BigWord: React.FC<{ x: number; y: number; t: number; text: string; size?: number; color?: string; rot?: number }> = ({ x, y, t, text, size = 200, color = GOLD, rot = -5 }) => {
  if (t < 0) return null;
  const k = pop(t, 0);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1.5 - 0.5 * k})`} opacity={k}>
      <text textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} letterSpacing={6} fill={color} stroke={INK} strokeWidth={size * 0.06} paintOrder="stroke">{text}</text>
    </g>
  );
};

/** The numbered chapter card on the schematic ground, with a shelf of little icons drawing in below. */
export const ChapterCard: React.FC<{ t: number; id: string; n: string; title: string; icons?: React.ReactNode }> = ({ t, id, n, title, icons }) => {
  const k = pop(t, 0, 10);
  const k2 = pop(t, 8, 10);
  return (
    <g>
      <Schematic t={t} id={id} />
      <g transform={`translate(960 ${430 + (1 - k) * 30})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={230} fontWeight={800} letterSpacing={8} fill={SCH.live}>{n}</text>
      </g>
      <path d={`M ${960 - 420 * k2} 500 L ${960 + 420 * k2} 500`} stroke={SCH.line} strokeWidth={5} strokeLinecap="round" />
      <g transform={`translate(960 ${620 + (1 - k2) * 30})`} opacity={k2}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={84} fontWeight={800} letterSpacing={5} fill={SCH.line}>{title}</text>
      </g>
      {icons ? <g transform={`translate(960 830) scale(${pop(t, 16, 10)})`}>{icons}</g> : null}
    </g>
  );
};

// ---------- food ----------

export const Apple: React.FC<{ x: number; y: number; s?: number; c?: string; bite?: boolean; rot?: number }> = ({ x, y, s = 1, c = '#C9473F', bite = false, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -34 C 22 -54 54 -36 52 0 C 50 34 28 56 10 50 Q 0 45 -10 50 C -28 56 -50 34 -52 0 C -54 -36 -22 -54 0 -34 Z" fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M 20 40 Q 46 22 46 -6 Q 36 28 14 46 Z" fill="#000" opacity={0.18} />
    <path d="M 0 -34 Q 0 -52 10 -62" stroke="#5A3420" strokeWidth={7} fill="none" strokeLinecap="round" />
    <path d="M 8 -54 Q 30 -72 40 -52 Q 22 -40 8 -54 Z" fill="#5E9A4C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <ellipse cx={-26} cy={-14} rx={9} ry={16} transform="rotate(28 -26 -14)" fill="#FFFFFF" opacity={0.38} />
    {bite ? <path d="M 56 -24 Q 30 -22 34 -6 Q 20 4 36 14 Q 34 30 56 28 Z" fill="#F6EFC8" stroke={INK} strokeWidth={4} strokeLinejoin="round" /> : null}
  </g>
);

export const Banana: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -80 -22 Q -40 44 36 36 Q 74 30 92 8 L 84 -4 Q 60 10 30 8 Q -26 4 -60 -36 Z" fill="#E9C84A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -66 -20 Q -24 26 44 22" stroke="#B9962E" strokeWidth={4} fill="none" strokeLinecap="round" />
    <path d="M -80 -22 L -90 -40 L -72 -46 L -60 -36 Z" fill="#7A5A2A" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    <path d="M -52 -16 Q -24 12 14 16" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.4} />
  </g>
);

export const Grapes: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -76 L 6 -104 M 2 -88 Q 32 -108 52 -88 Q 28 -72 2 -88" stroke="#4E7A4F" strokeWidth={6} fill="#6E9A5C" strokeLinejoin="round" />
    {[[-48, -56], [-16, -62], [18, -60], [48, -52], [-34, -28], [0, -32], [34, -26], [-48, -2], [-16, 0], [18, 2], [-32, 28], [2, 30], [-14, 56]].map(([a, b], i) => (
      <g key={i}>
        <circle cx={a} cy={b} r={21} fill={i % 3 ? '#7A4A8E' : '#8E5AA0'} stroke={INK} strokeWidth={4} />
        <circle cx={a - 7} cy={b - 7} r={5} fill="#FFFFFF" opacity={0.42} />
      </g>
    ))}
  </g>
);

export const Carrot: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -90 -18 Q -60 -34 -40 -22 L 94 4 L -42 24 Q -66 34 -90 16 Q -102 0 -90 -18 Z" fill="#E07A3C" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <path d="M -50 -14 l 8 14 M -10 -8 l 8 12 M 28 -2 l 7 9" stroke="#A9542A" strokeWidth={4} strokeLinecap="round" />
    <path d="M -92 -4 Q -132 -44 -148 -34 Q -128 -20 -100 0 Q -146 -8 -154 12 Q -122 12 -94 8 Q -128 30 -122 44 Q -100 28 -90 12" fill="#5E9A4C" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

export const Watermelon: React.FC<{ x: number; y: number; s?: number; eaten?: number; rot?: number }> = ({ x, y, s = 1, eaten = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -150 -40 Q -130 100 0 104 Q 130 100 150 -40 Z" fill="#3E7A44" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -128 -40 Q -110 80 0 84 Q 110 80 128 -40 Z" fill="#D8E8B0" />
    <path d="M -114 -40 Q -98 66 0 68 Q 98 66 114 -40 Z" fill="#D9534F" />
    <path d="M -150 -40 L 150 -40" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    {[[-70, -8], [-30, 22], [14, -12], [54, 16], [82, -14], [-4, 40]].map(([a, b], i) => (
      <ellipse key={i} cx={a} cy={b} rx={6} ry={10} transform={`rotate(${i * 25 - 50} ${a} ${b})`} fill={INK} />
    ))}
    <path d="M -108 40 q 12 30 36 44 M 108 40 q -12 30 -36 44" stroke="#2E5A34" strokeWidth={8} fill="none" strokeLinecap="round" />
    {Array.from({ length: Math.round(eaten * 3) }).map((_, i) => (
      <circle key={i} cx={-74 + i * 74} cy={-40} r={34} fill="#14101E" opacity={0} />
    ))}
    {eaten > 0 ? (
      <path d={`M ${-100} -43 q 18 ${44 * eaten} 38 8 q 20 ${56 * eaten} 44 8 q 20 ${62 * eaten} 48 6 q 22 ${50 * eaten} 44 4 q 16 ${38 * eaten} 30 -4 L 104 -48 L -100 -48 Z`} fill="#D8E8B0" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
    ) : null}
  </g>
);

export const SaladBag: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -96 -120 L -70 -138 L -40 -122 L -8 -140 L 24 -122 L 58 -138 L 94 -118 Q 118 10 100 118 Q 0 138 -100 118 Q -118 8 -96 -120 Z" fill="#CFE0D8" fillOpacity={0.85} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {Array.from({ length: 16 }).map((_, i) => {
      const a = -64 + (i % 4) * 42 + rnd(3, i) * 16;
      const b = -66 + Math.floor(i / 4) * 46 + rnd(4, i) * 14;
      return <path key={i} d={`M ${a - 24} ${b} Q ${a - 8} ${b - 30} ${a + 18} ${b - 14} Q ${a + 30} ${b + 8} ${a + 4} ${b + 20} Q ${a - 22} ${b + 24} ${a - 24} ${b} Z`} fill={['#5E9A4C', '#7AB45C', '#4C8440', '#8E5AA0'][i % 7 === 6 ? 3 : i % 3]} stroke="#2E5A2E" strokeWidth={3} />;
    })}
    <rect x={-70} y={2} width={140} height={52} rx={8} fill={CREAM} stroke={INK} strokeWidth={4} />
    <text y={40} textAnchor="middle" fontFamily={FONT.ui} fontSize={36} fontWeight={800} letterSpacing={3} fill="#2E5A4A">SALAD</text>
    <path d="M -76 -104 Q -92 0 -80 96" stroke="#FFFFFF" strokeWidth={10} fill="none" opacity={0.5} strokeLinecap="round" />
  </g>
);

export const Cart: React.FC<{ x: number; y: number; s?: number; spin?: number; load?: number; flip?: 1 | -1 }> = ({ x, y, s = 1, spin = 0, load = 0, flip = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s * flip} ${s})`}>
    <ellipse cx={0} cy={4} rx={150} ry={14} fill="#000" opacity={0.32} />
    {Array.from({ length: Math.round(load) }).map((_, i) => (
      <rect key={i} x={-96 + (i % 5) * 42} y={-216 - Math.floor(i / 5) * 34 - rnd(5, i) * 18} width={36} height={52} rx={6} fill={['#D9534F', '#9FB49A', '#E9C46A', '#8FA6B9', '#7A6AA0'][i % 5]} stroke={INK} strokeWidth={3.5} />
    ))}
    <path d="M -118 -188 L 126 -188 L 96 -72 L -88 -72 Z" fill="#B9C4CC" fillOpacity={0.35} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -118 -188 L 126 -188 L 96 -72 L -88 -72 Z" fill="none" stroke="#C9D0D6" strokeWidth={6} strokeLinejoin="round" />
    {[-70, -30, 10, 50, 90].map((a) => (
      <path key={a} d={`M ${a} -186 L ${a * 0.8} -74`} stroke="#C9D0D6" strokeWidth={4} />
    ))}
    <path d="M -106 -148 L 116 -148 M -96 -110 L 106 -110" stroke="#C9D0D6" strokeWidth={4} />
    <path d="M -118 -188 L -152 -222 L -182 -222" stroke={INK} strokeWidth={12} fill="none" strokeLinecap="round" />
    <path d="M -182 -222 L -156 -222" stroke={RED} strokeWidth={9} strokeLinecap="round" />
    <path d="M -88 -72 L -96 -36 L 100 -36" stroke="#8E98A0" strokeWidth={9} fill="none" strokeLinecap="round" />
    {[-78, 82].map((a) => (
      <g key={a} transform={`rotate(${spin} ${a} -16)`}>
        <circle cx={a} cy={-16} r={18} fill="#2A2A32" stroke={INK} strokeWidth={4} />
        <path d={`M ${a - 12} -16 L ${a + 12} -16`} stroke="#C9D0D6" strokeWidth={4} />
      </g>
    ))}
  </g>
);

// ---------- characters' local dressing ----------

/** Mr. Dunkley: the suit with a manager's name badge. */
export const Dunkley: React.FC<{ pose: Pose; shadow?: number; badge?: boolean }> = ({ pose, shadow = 0.7, badge = true }) => (
  <g>
    <Hero look={DUNKLEY} pose={pose} rimId="rimSoft" shadow={shadow} />
    {badge ? (
      <g transform={`translate(${pose.x} ${pose.y}) scale(${pose.scale}) rotate(${pose.tilt})`}>
        <rect x={pose.yaw * 6 + 8} y={-74} width={30} height={17} rx={3} fill={GOLD} stroke={INK} strokeWidth={2.5} />
        <text x={pose.yaw * 6 + 23} y={-62} textAnchor="middle" fontFamily={FONT.ui} fontSize={8} fontWeight={800} fill={INK}>MGR</text>
      </g>
    ) : null}
  </g>
);

// ---------- the pharmacy scale corner (recurs p03-p11) ----------

/** The pharmacy corner of Fairmart; the scale's platform top is at (SCALE.x, SCALE.y). */
export const SCALE = { x: 760, y: 884 };
export const Pharmacy: React.FC<{ t: number; id: string; read?: string; readColor?: string; children?: React.ReactNode }> = ({ t, id, read = '', readColor = '#8FF0B0', children }) => (
  <g>
    <defs>
      <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#35414A" />
        <stop offset="1" stopColor="#546670" />
      </linearGradient>
      <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#59616A" />
        <stop offset="1" stopColor="#33363F" />
      </linearGradient>
    </defs>
    <rect width={1920} height={800} fill={`url(#${id}wall)`} />
    {/* far: medicine shelves */}
    {[0, 1].map((side) => (
      <g key={side} transform={`translate(${side ? 1180 : 60} 190)`}>
        <rect width={660} height={520} fill="#2A323A" stroke={INK} strokeWidth={5} />
        {[110, 230, 350, 470].map((yy, r) => (
          <g key={r}>
            {Array.from({ length: 11 }).map((_, i) => {
              const h = 46 + rnd(r * 11 + i + side * 70, 2) * 34;
              const c = ['#E8E0D0', '#8FA6B9', '#9FB49A', '#D9A05A', '#B97A7A', '#C9D6DE'][Math.floor(rnd(r * 13 + i + side, 5) * 6)];
              return (
                <g key={i}>
                  <rect x={26 + i * 57} y={yy - h} width={36} height={h} rx={6} fill={c} stroke={INK} strokeWidth={2.5} />
                  <rect x={22 + i * 57 + 12} y={yy - h - 9} width={20} height={10} rx={2} fill="#E8EEF2" stroke={INK} strokeWidth={2} />
                  <rect x={31 + i * 57} y={yy - h * 0.62} width={26} height={h * 0.3} fill="#FFFFFF" opacity={0.7} />
                </g>
              );
            })}
            <rect x={0} y={yy} width={660} height={14} fill="#8E98A0" stroke={INK} strokeWidth={3} />
            {Array.from({ length: 6 }).map((_, i) => (
              <rect key={i} x={40 + i * 106} y={yy + 3} width={34} height={9} fill={i % 3 ? '#FFFFFF' : GOLD} />
            ))}
          </g>
        ))}
      </g>
    ))}
    {/* sign */}
    <g transform="translate(960 110)">
      <path d="M -170 -110 L -170 -44 M 170 -110 L 170 -44" stroke="#8A8F98" strokeWidth={5} />
      <rect x={-270} y={-48} width={540} height={104} rx={14} fill="#2E7A5E" stroke={INK} strokeWidth={6} />
      <path d="M -226 -26 h 20 v 22 h 22 v 20 h -22 v 22 h -20 v -22 h -22 v -20 h 22 Z" fill={CREAM} />
      <text x={36} y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={6} fill={CREAM}>PHARMACY</text>
    </g>
    {/* a blood-pressure poster and a clock between the shelves */}
    <g transform="translate(960 380)">
      <rect x={-130} y={-120} width={260} height={230} rx={10} fill={CREAM} stroke={INK} strokeWidth={5} />
      <path d="M 0 40 C -70 -10 -60 -70 -28 -76 C -12 -78 -3 -68 0 -56 C 3 -68 12 -78 28 -76 C 60 -70 70 -10 0 40 Z" fill={RED} stroke={INK} strokeWidth={4} />
      <path d="M -90 66 h 50 l 14 -22 l 20 42 l 16 -20 h 80" stroke="#2E7A5E" strokeWidth={6} fill="none" strokeLinejoin="round" />
    </g>
    {/* ceiling light panels */}
    {[380, 1540].map((x) => (
      <g key={x}>
        <rect x={x - 150} y={26} width={300} height={34} rx={8} fill="#EDF4F5" stroke={INK} strokeWidth={4} />
        <polygon points={`${x - 150},60 ${x + 150},60 ${x + 260},800 ${x - 260},800`} fill="#EAF2F4" opacity={0.045} />
      </g>
    ))}
    {/* mid: floor with tile lines, reflections */}
    <rect y={760} width={1920} height={320} fill={`url(#${id}floor)`} />
    <rect y={748} width={1920} height={18} fill="#2A323A" />
    {[800, 860, 940, 1040].map((y) => <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#23252C" strokeWidth={3} opacity={0.6} />)}
    {[-3, -2, -1, 0, 1, 2, 3].map((i) => <path key={i} d={`M ${960 + i * 230} 766 L ${960 + i * 430} 1080`} stroke="#23252C" strokeWidth={3} opacity={0.55} />)}
    {[380, 1540].map((x) => <ellipse key={x} cx={x} cy={930} rx={170} ry={26} fill="#EAF2F4" opacity={0.08} />)}
    {/* waiting chair and a potted plant */}
    <g transform="translate(1470 884)">
      <Shadow x={0} y={4} rx={110} />
      <rect x={-86} y={-110} width={172} height={30} rx={10} fill="#C4423A" stroke={INK} strokeWidth={5} />
      <rect x={52} y={-230} width={34} height={140} rx={12} fill="#C4423A" stroke={INK} strokeWidth={5} />
      <path d="M -66 -80 L -76 0 M 66 -80 L 76 0" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    </g>
    <g transform="translate(210 940)">
      <Shadow x={0} y={4} rx={90} />
      {[-60, -28, 4, 34, 62].map((a, i) => (
        <path key={a} d={`M 0 -90 Q ${a * 0.5} ${-220 - (i % 2) * 30} ${a * 1.7} ${-190 - (i % 3) * 24} Q ${a * 0.9} -150 0 -90 Z`} fill={i % 2 ? '#4E7A4F' : '#5E9A5C'} stroke={INK} strokeWidth={4} />
      ))}
      <path d="M -56 -96 L 56 -96 L 40 0 L -40 0 Z" fill="#B9705A" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    </g>
    {/* the scale: platform, post and readout head */}
    <g transform={`translate(${SCALE.x} ${SCALE.y})`}>
      <Shadow x={30} y={54} rx={250} ry={26} o={0.42} />
      <path d="M 150 10 L 150 -430" stroke={INK} strokeWidth={38} strokeLinecap="round" />
      <path d="M 150 10 L 150 -430" stroke="#B9C4CC" strokeWidth={26} strokeLinecap="round" />
      <path d="M -150 -6 L 180 -6 L 214 26 L -184 26 Z" fill="#D8DEE4" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <rect x={-184} y={26} width={398} height={30} rx={6} fill="#8E98A0" stroke={INK} strokeWidth={6} />
      <rect x={-110} y={0} width={220} height={16} rx={7} fill="#3A3E48" />
      <g transform="translate(168 -470)">
        <rect x={-110} y={-70} width={236} height={136} rx={20} fill="#D8DEE4" stroke={INK} strokeWidth={6} />
        <rect x={-88} y={-48} width={192} height={92} rx={10} fill="#14241E" stroke={INK} strokeWidth={4} />
        <text x={8} y={18} textAnchor="middle" fontFamily={FONT.ui} fontSize={read.length > 4 ? 46 : 60} fontWeight={800} fill={readColor} opacity={read ? 1 : 0.3}>{read || '---'}</text>
      </g>
    </g>
    {children}
    <LightVeil id={`${id}veil`} lights={[[380, 360, 520], [1540, 360, 520], [900, 760, 520]]} o={0.26} />
    <Vignette id={id} />
  </g>
);

// ---------- the produce section ----------

type Fruit = 'apple' | 'orange' | 'banana' | 'grape' | 'carrot' | 'melon';
const Pile: React.FC<{ x: number; y: number; w: number; kind: Fruit; seed: number }> = ({ x, y, w, kind, seed }) => {
  const step = kind === 'melon' ? 92 : kind === 'banana' || kind === 'carrot' ? 80 : kind === 'grape' ? 66 : 48;
  const n = Math.floor(w / step);
  const out: React.ReactNode[] = [];
  for (let row = 1; row >= 0; row--) {
    for (let i = 0; i < n - row; i++) {
      const px = x + step * (i + 0.5 + row * 0.5);
      const py = y - 18 - row * 34 + rnd(seed, i + row * 20) * 6;
      const r = (rnd(seed + 1, i + row * 20) - 0.5) * 24;
      const k = `${row}-${i}`;
      if (kind === 'apple') out.push(<Apple key={k} x={px} y={py} s={0.45} rot={r} c={rnd(seed + 2, i) > 0.35 ? '#C9473F' : '#8FB454'} />);
      else if (kind === 'orange') out.push(<g key={k}><circle cx={px} cy={py} r={23} fill="#E98A33" stroke={INK} strokeWidth={3} /><circle cx={px - 8} cy={py - 8} r={5} fill="#FFFFFF" opacity={0.4} /></g>);
      else if (kind === 'banana') out.push(<Banana key={k} x={px} y={py} s={0.46} rot={r - 12} />);
      else if (kind === 'grape') out.push(<Grapes key={k} x={px} y={py - 4} s={0.38} />);
      else if (kind === 'carrot') out.push(<Carrot key={k} x={px} y={py + 6} s={0.36} rot={r - 22} />);
      else out.push(<g key={k}><ellipse cx={px} cy={py - 6} rx={44} ry={32} fill="#3E7A44" stroke={INK} strokeWidth={4} /><path d={`M ${px - 30} ${py - 24} q 10 18 0 36 M ${px} ${py - 36} q 12 30 0 60 M ${px + 28} ${py - 28} q 10 20 0 44`} stroke="#7AAA5C" strokeWidth={5} fill="none" /></g>);
    }
  }
  return <g>{out}</g>;
};

const Stall: React.FC<{ x: number; y: number; w: number; kind: Fruit; seed: number; label?: string }> = ({ x, y, w, kind, seed, label }) => (
  <g>
    <Shadow x={x + w / 2} y={y + 116} rx={w * 0.58} ry={16} />
    <rect x={x + 18} y={y + 60} width={18} height={56} fill="#4A352A" stroke={INK} strokeWidth={3} />
    <rect x={x + w - 36} y={y + 60} width={18} height={56} fill="#4A352A" stroke={INK} strokeWidth={3} />
    <Pile x={x} y={y} w={w} kind={kind} seed={seed} />
    <rect x={x} y={y} width={w} height={70} rx={8} fill="#8A6A44" stroke={INK} strokeWidth={5} />
    <rect x={x + 6} y={y + 6} width={w - 12} height={10} fill="#A9865A" />
    <path d={`M ${x} ${y + 40} L ${x + w} ${y + 40}`} stroke="#4A3422" strokeWidth={4} />
    {label ? (
      <g>
        <rect x={x + w / 2 - 70} y={y + 20} width={140} height={36} rx={6} fill="#2A3A30" stroke={INK} strokeWidth={3} />
        <text x={x + w / 2} y={y + 46} textAnchor="middle" fontFamily={FONT.ui} fontSize={22} fontWeight={800} letterSpacing={2} fill={CREAM}>{label}</text>
      </g>
    ) : null}
  </g>
);

/** The fresh produce corner. Characters stand on the floor at y 930 in front of the back stalls. */
export const Produce: React.FC<{ t: number; id: string; children?: React.ReactNode; near?: boolean }> = ({ t, id, children, near = true }) => (
  <g>
    <defs>
      <linearGradient id={`${id}wall`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#2C4238" />
        <stop offset="1" stopColor="#4C6650" />
      </linearGradient>
      <linearGradient id={`${id}floor`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#6A5E52" />
        <stop offset="1" stopColor="#3A342F" />
      </linearGradient>
    </defs>
    <rect width={1920} height={760} fill={`url(#${id}wall)`} />
    {Array.from({ length: 16 }).map((_, i) => <path key={i} d={`M ${i * 126} 0 L ${i * 126} 760`} stroke="#243830" strokeWidth={4} opacity={0.5} />)}
    {/* far: awning and a high shelf of baskets */}
    <g>
      {Array.from({ length: 16 }).map((_, i) => (
        <path key={i} d={`M ${i * 120} 90 L ${(i + 1) * 120} 90 L ${(i + 1) * 120} 190 Q ${i * 120 + 60} 232 ${i * 120} 190 Z`} fill={i % 2 ? CREAM : '#4A9A6A'} stroke={INK} strokeWidth={4} />
      ))}
      <rect x={-20} y={60} width={1960} height={36} fill="#3A2E26" stroke={INK} strokeWidth={4} />
    </g>
    <g transform="translate(960 292)">
      <rect x={-300} y={-52} width={600} height={104} rx={14} fill="#26362E" stroke={GOLD} strokeWidth={5} />
      <text y={20} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={6} fill={CREAM}>FRESH PRODUCE</text>
    </g>
    {[250, 1670].map((x, k) => (
      <g key={x} transform={`translate(${x} 0) rotate(${Math.sin(t / 26 + k) * 1.2})`}>
        <path d="M 0 90 L 0 300" stroke={INK} strokeWidth={6} />
        <path d="M -58 344 Q -50 296 0 296 Q 50 296 58 344 Z" fill="#2A2A32" stroke={INK} strokeWidth={5} />
        <ellipse cx={0} cy={346} rx={44} ry={10} fill="#F2D9A0" />
        <polygon points="-44,350 44,350 170,760 -170,760" fill="#FFE2A8" opacity={0.06} />
      </g>
    ))}
    {/* back stalls: two tiers */}
    <g opacity={0.95}>
      <Stall x={80} y={470} w={400} kind="melon" seed={3} />
      <Stall x={520} y={470} w={420} kind="orange" seed={7} />
      <Stall x={980} y={470} w={420} kind="apple" seed={11} />
      <Stall x={1440} y={470} w={400} kind="grape" seed={13} />
      <rect x={-20} y={540} width={1960} height={220} fill="#14241C" opacity={0.18} />
      <Stall x={120} y={620} w={420} kind="apple" seed={17} label="APPLES" />
      <Stall x={600} y={620} w={420} kind="banana" seed={19} label="BANANAS" />
      <Stall x={1080} y={620} w={420} kind="carrot" seed={23} label="CARROTS" />
      <Stall x={1560} y={620} w={300} kind="melon" seed={29} />
    </g>
    <rect y={752} width={1920} height={328} fill={`url(#${id}floor)`} />
    {[790, 850, 940, 1050].map((y) => <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#2A241F" strokeWidth={3} opacity={0.55} />)}
    {[-4, -3, -2, -1, 0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${960 + i * 210} 752 L ${960 + i * 400} 1080`} stroke="#2A241F" strokeWidth={3} opacity={0.5} />)}
    {[250, 1670].map((x) => <ellipse key={x} cx={x} cy={900} rx={180} ry={30} fill="#FFE2A8" opacity={0.08} />)}
    {children}
    {near ? (
      <g style={{ filter: 'blur(4px)' }}>
        <Stall x={-170} y={1000} w={420} kind="orange" seed={31} />
        <Stall x={1700} y={1000} w={420} kind="apple" seed={37} />
      </g>
    ) : null}
    <LightVeil id={`${id}veil`} lights={[[250, 640, 520], [1670, 640, 520], [960, 700, 640]]} o={0.26} />
    <Vignette id={id} />
  </g>
);

export { stand, GROCERY };
