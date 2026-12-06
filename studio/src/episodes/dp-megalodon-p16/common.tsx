import React from 'react';
import { clamp, easeInOut, easeOut, rnd } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs } from '../../engine/dp';

// Shared helpers for dp-megalodon p16 + p17 (claude-I). p17/common.tsx re-exports this file. Nothing here is imported from another Claude's
// common (the only shared assets used are NicoleMap from ../dp-megalodon-p06/common, in p17, as HANDOFF says).
// Everything is a pure function of the shot clock t (frames), 1920 x 1080 world.

/** local frame of a voice moment: the shot starts 2 frames before its first word (plan.py LEAD), so t = 2 at the first word. */
export const ev = (sec: number, s0: number) => Math.round((sec - s0) * 30) + 2;

/** One continuous camera move: scale (and drift) around a point, over the shot's own length. */
export const Cam: React.FC<{ t: number; len: number; from?: number; to?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  t, len, from = 1, to = 1.1, cx = 960, cy = 540, dx = 0, dy = 0, children,
}) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return <g transform={`translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

export const Dark: React.FC<{ c?: string }> = ({ c = '#050A12' }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill={c} />
  </g>
);

export const Vig: React.FC = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;

export const Dust: React.FC<{ t: number; n?: number; seed?: number; opacity?: number }> = ({ t, n = 26, seed = 5, opacity = 0.4 }) => (
  <DpBubbles t={t} n={n} seed={seed} rise={0.12} opacity={opacity} />
);

/** Yellow short caption (STYLE.md: short facts inside animation). t = frames since it appears. */
export const Cap: React.FC<{ x?: number; y?: number; text: string; t: number; size?: number }> = ({ x = 960, y = 960, text, t, size = 58 }) => {
  if (t < 0) return null;
  const k = easeOut(clamp(t / 10));
  const common = { x, y: y + (1 - k) * 14, textAnchor: 'middle' as const, fontFamily: DPFONT, fontWeight: 900, fontSize: size, letterSpacing: 4, opacity: k };
  return (
    <g>
      <text {...common} fill={DP.ink} stroke={DP.ink} strokeWidth={12} strokeLinejoin="round">{text}</text>
      <text {...common} fill={DP.yellow}>{text}</text>
    </g>
  );
};

/** piecewise-linear value over a list of [frame, value] keys, eased between keys. */
export const keys = (t: number, k: [number, number][]) => {
  if (t <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) {
    if (t <= k[i][0]) {
      const a = k[i - 1];
      const b = k[i];
      return a[1] + (b[1] - a[1]) * easeInOut(clamp((t - a[0]) / Math.max(1, b[0] - a[0])));
    }
  }
  return k[k.length - 1][1];
};

/** screen position of a world point after a camera of scale s about (cx, cy) (for chips drawn outside the camera). */
export const scr = (wx: number, wy: number, s: number, cx = 960, cy = 540) => ({ x: cx + (wx - cx) * s, y: cy + (wy - cy) * s });

// ---------------------------------------------------------------- THE VAST OCEAN (top view, for the PULL_OUT)

/**
 * A huge dark ocean seen from above: one big radial gradient plus ~150 thin swell arcs spread over +-15000 x +-8500 world units, so a camera that
 * pulls out to s = 0.05 still has sea in every direction. `s` = the camera scale, used to keep the arcs about 3 px thick on screen.
 */
export const VastSea: React.FC<{ t: number; s: number; id?: string }> = ({ t, s, id = 'vast' }) => {
  const sw = Math.max(3, 3 / s);
  const f = clamp(s * 5, 0.3, 1); // fewer, fainter marks when the camera is far out
  const arcs: React.ReactNode[] = [];
  for (let i = 0; i < 150; i++) {
    const cx = 960 + (rnd(2, i) - 0.5) * 30000 + Math.sin(t / 90 + i) * 40;
    const cy = 540 + (rnd(3, i) - 0.5) * 17000;
    const w = 260 + rnd(4, i) * 620;
    arcs.push(
      <path key={i} d={`M ${cx - w} ${cy} Q ${cx} ${cy - w * 0.22} ${cx + w} ${cy}`} fill="none" stroke="#BFEFFF" strokeOpacity={(0.1 + rnd(5, i) * 0.12) * f} strokeWidth={sw} strokeLinecap="round" />,
    );
  }
  // a denser patch of swell near the middle so the first frames of a pull-out are not an empty blue
  for (let i = 0; i < 70; i++) {
    const cx = 960 + (rnd(7, i) - 0.5) * 3400 + Math.sin(t / 70 + i) * 30;
    const cy = 540 + (rnd(8, i) - 0.5) * 2000;
    const w = 120 + rnd(9, i) * 300;
    arcs.push(
      <path key={`n${i}`} d={`M ${cx - w} ${cy} Q ${cx} ${cy - w * 0.2} ${cx + w} ${cy}`} fill="none" stroke="#BFEFFF" strokeOpacity={0.1 + rnd(6, i) * 0.14} strokeWidth={sw} strokeLinecap="round" />,
    );
  }
  return (
    <g>
      <defs>
        <radialGradient id={`${id}G`} gradientUnits="userSpaceOnUse" cx={960} cy={540} r={9000}>
          <stop offset="0" stopColor="#0F4468" />
          <stop offset="0.45" stopColor="#0A2A4A" />
          <stop offset="1" stopColor="#02080F" />
        </radialGradient>
      </defs>
      <rect x={-20000} y={-12000} width={42000} height={24000} fill={`url(#${id}G)`} />
      {arcs}
    </g>
  );
};

/** A tiny aquarium building (world units ~620 x 300) drawn with strokes that stay about 4 px on screen. p = 0..1 fade-in. */
export const AquaBuilding: React.FC<{ x: number; y: number; s: number; p?: number }> = ({ x, y, s, p = 1 }) => {
  const sw = Math.max(4, 4 / s);
  return (
    <g opacity={easeOut(clamp(p))} transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <rect x={-310} y={-120} width={620} height={240} fill="#1B2A3A" stroke={DP.white} strokeWidth={sw} />
      <path d={`M -340 -120 L 0 -230 L 340 -120 Z`} fill="#26384B" stroke={DP.white} strokeWidth={sw} />
      <rect x={-230} y={-50} width={460} height={110} fill="#2C86A8" fillOpacity={0.7} stroke={DP.white} strokeWidth={sw * 0.6} />
      <rect x={-30} y={70} width={60} height={50} fill="#050A12" />
    </g>
  );
};

// ---------------------------------------------------------------- SHORE + SEA (side view)

/** Side view: dusk sky, dark sea with a horizon at y0, long gentle swell lines. */
export const ShoreSea: React.FC<{ t: number; y0?: number }> = ({ t, y0 = 600 }) => {
  const lines: React.ReactNode[] = [];
  for (let i = 0; i < 9; i++) {
    const y = y0 + 30 + i * 52 + Math.sin(t / 40 + i) * 4;
    let d = `M -40 ${y}`;
    for (let x = -40; x <= 1960; x += 80) d += ` L ${x} ${y + Math.sin(x * 0.012 + t * 0.05 + i * 2) * (3 + i * 1.4)}`;
    lines.push(<path key={i} d={d} fill="none" stroke="#BFEFFF" strokeOpacity={0.1 + i * 0.012} strokeWidth={3 + i * 0.4} />);
  }
  return (
    <g>
      <defs>
        <linearGradient id="p16Sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050C18" />
          <stop offset="1" stopColor="#27465E" />
        </linearGradient>
        <linearGradient id="p16Wat" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14507F" />
          <stop offset="0.5" stopColor="#0A2A4A" />
          <stop offset="1" stopColor="#030C16" />
        </linearGradient>
      </defs>
      <rect width={1920} height={y0 + 2} fill="url(#p16Sky)" />
      <rect y={y0} width={1920} height={1080 - y0} fill="url(#p16Wat)" />
      <rect y={y0 - 3} width={1920} height={6} fill="#BFEFFF" opacity={0.35} />
      {lines}
    </g>
  );
};

// ---------------------------------------------------------------- ICONS FOR S05 (food / walls / pumps)

const SW = 7;

/** Crate of fish on ice. Local box about 260 x 240, centred. */
export const FoodIcon: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => (
  <g opacity={easeOut(clamp(p))} transform={`translate(${x} ${y + (1 - easeOut(clamp(p))) * 24}) scale(${s})`} stroke={DP.ink} strokeWidth={SW} strokeLinejoin="round" strokeLinecap="round">
    {/* two fish on top */}
    <g transform="translate(-20 -48) rotate(-8)">
      <path d="M -90 0 C -50 -44 40 -44 80 0 C 40 44 -50 44 -90 0 Z" fill="#7FA3B8" />
      <path d="M 78 0 L 124 -34 L 124 34 Z" fill="#6B8CA1" />
      <circle cx={-56} cy={-6} r={6} fill={DP.ink} stroke="none" />
    </g>
    <g transform="translate(36 -82) rotate(10) scale(0.8)">
      <path d="M -90 0 C -50 -44 40 -44 80 0 C 40 44 -50 44 -90 0 Z" fill="#8FB1C4" />
      <path d="M 78 0 L 124 -34 L 124 34 Z" fill="#7C9DB1" />
      <circle cx={-56} cy={-6} r={6} fill={DP.ink} stroke="none" />
    </g>
    {/* crate */}
    <rect x={-130} y={0} width={260} height={130} rx={10} fill="#5B4630" />
    <path d="M -130 44 L 130 44 M -130 88 L 130 88" strokeWidth={5} />
    <path d="M -130 0 L 130 0" stroke="#D7EDF2" strokeWidth={10} opacity={0.8} />
  </g>
);

/** A glass tank wall panel in a steel frame. */
export const WallIcon: React.FC<{ x: number; y: number; s?: number; p?: number }> = ({ x, y, s = 1, p = 1 }) => (
  <g opacity={easeOut(clamp(p))} transform={`translate(${x} ${y + (1 - easeOut(clamp(p))) * 24}) scale(${s})`} stroke={DP.ink} strokeWidth={SW} strokeLinejoin="round">
    <rect x={-140} y={-130} width={280} height={260} rx={12} fill="#0B1118" />
    <rect x={-116} y={-106} width={232} height={212} fill="#14507F" />
    <polygon points="-90,-106 -52,-106 -112,106 -116,106 -116,70" fill="#fff" opacity={0.16} stroke="none" />
    <polygon points="-20,-106 0,-106 -60,106 -80,106" fill="#fff" opacity={0.12} stroke="none" />
    <rect x={-116} y={-106} width={232} height={212} fill="none" stroke="#9FD8EA" strokeOpacity={0.5} strokeWidth={4} />
  </g>
);

/** A water pump with sound rings (the hum). */
export const PumpIcon: React.FC<{ x: number; y: number; s?: number; p?: number; t?: number }> = ({ x, y, s = 1, p = 1, t = 0 }) => (
  <g opacity={easeOut(clamp(p))} transform={`translate(${x} ${y + (1 - easeOut(clamp(p))) * 24}) scale(${s})`} stroke={DP.ink} strokeWidth={SW} strokeLinejoin="round" strokeLinecap="round">
    {/* pipe */}
    <rect x={40} y={-14} width={110} height={44} rx={8} fill="#6D7C8A" />
    <rect x={130} y={-26} width={30} height={68} rx={6} fill="#8A97A3" />
    {/* motor body with fins */}
    <rect x={-130} y={-60} width={180} height={120} rx={22} fill="#3A4A5C" />
    {[-100, -70, -40, -10, 20].map((fx) => (
      <path key={fx} d={`M ${fx} -60 L ${fx} 60`} strokeWidth={5} />
    ))}
    <ellipse cx={50} cy={0} rx={26} ry={60} fill="#2A3846" />
    {/* base */}
    <rect x={-150} y={60} width={220} height={22} rx={6} fill="#1B2430" />
    {/* hum rings */}
    {[0, 1, 2].map((i) => {
      const k = (t / 40 + i / 3) % 1;
      return <path key={i} d={`M ${-40 - k * 40} ${-96 - k * 20} Q ${-40} ${-150 - k * 60} ${-40 + 80 + k * 40} ${-96 - k * 20}`} fill="none" stroke={DP.cyan} strokeWidth={6} opacity={(1 - k) * 0.8} />;
    })}
  </g>
);

/** Orange X that draws itself over an icon. p = 0..1. */
export const XMark: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 150, p }) => {
  const a = clamp(p * 2);
  const b = clamp(p * 2 - 1);
  if (p <= 0) return null;
  const seg = (x1: number, y1: number, x2: number, y2: number, k: number) => (
    <g>
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={DP.ink} strokeWidth={30} strokeLinecap="round" />
      <line x1={x1} y1={y1} x2={x1 + (x2 - x1) * k} y2={y1 + (y2 - y1) * k} stroke={DP.orange} strokeWidth={18} strokeLinecap="round" />
    </g>
  );
  return (
    <g>
      {seg(x - r, y - r, x + r, y + r, easeOut(a))}
      {b > 0 ? seg(x + r, y - r, x - r, y + r, easeOut(b)) : null}
    </g>
  );
};
