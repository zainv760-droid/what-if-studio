import React from 'react';
import { clamp, easeOut } from '../../engine/anim';
import { DP, DpBubbles, DpDefs } from '../../engine/dp';

// Shared helpers for dp-megalodon p02 + p03 (claude-B). Only these two parts import this file.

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

/** Drifting dust (no rising bubbles): keeps every dark room alive. */
export const Dust: React.FC<{ t: number; n?: number; seed?: number; opacity?: number }> = ({ t, n = 26, seed = 5, opacity = 0.4 }) => (
  <DpBubbles t={t} n={n} seed={seed} rise={0.12} opacity={opacity} />
);

// ---------------------------------------------------------------- TOOTH (cream enamel, serrated edge, tan root). Apex at (0,-300), root to y = +98.

const N = 34;
const side = (sgn: number) =>
  Array.from({ length: N + 1 }, (_, i) => {
    const u = i / N;
    const bx = sgn * 130 * Math.pow(u, 1.25);
    const by = -300 * (1 - u);
    const o = i === 0 || i === N ? 0 : i % 2 === 0 ? 0 : 7;
    return [bx + sgn * o * 0.917, by - o * 0.397] as [number, number];
  });
const R = side(1);
const L = side(-1).reverse();
const CROWN = `M ${R.map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L ')} Q 0 26 ${L[0][0]} ${L[0][1]} L ${L.slice(1).map((p) => p.map((v) => v.toFixed(1)).join(' ')).join(' L ')} Z`;
const ROOT = 'M -126 -8 Q -138 78 -70 100 Q -28 94 0 50 Q 28 94 70 100 Q 138 78 126 -8 Z';

export const DpToothArt: React.FC<{ x: number; y: number; s?: number; rot?: number; opacity?: number }> = ({ x, y, s = 1, rot = 0, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={9}>
    <path d={ROOT} fill="#9A8560" />
    <path d={CROWN} fill="#E6DEC6" />
    <path d="M 0 -296 L 128 -2 L 36 -2 Z" fill="#000" fillOpacity={0.12} stroke="none" />
    <path d="M -12 -250 C -52 -170 -84 -90 -104 -26" fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={8} />
  </g>
);

/** Dimension line with end ticks that draws itself (p 0..1). */
export const DimLine: React.FC<{ x1: number; y1: number; x2: number; y2: number; p?: number; color?: string; w?: number }> = ({ x1, y1, x2, y2, p = 1, color = DP.yellow, w = 8 }) => {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const Ln = Math.hypot(dx, dy) || 1;
  const nx = (-dy / Ln) * 24;
  const ny = (dx / Ln) * 24;
  const k = easeOut(clamp(p));
  const ex = x1 + dx * k;
  const ey = y1 + dy * k;
  const tick = (px: number, py: number, c: string, sw: number) => <line x1={px - nx} y1={py - ny} x2={px + nx} y2={py + ny} stroke={c} strokeWidth={sw} strokeLinecap="round" />;
  return (
    <g fill="none">
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={DP.ink} strokeWidth={w + 6} strokeLinecap="round" />
      {tick(x1, y1, DP.ink, w + 6)}
      {k > 0.98 ? tick(x2, y2, DP.ink, w + 6) : null}
      <line x1={x1} y1={y1} x2={ex} y2={ey} stroke={color} strokeWidth={w} strokeLinecap="round" />
      {tick(x1, y1, color, w)}
      {k > 0.98 ? tick(x2, y2, color, w) : null}
    </g>
  );
};

/** Dashed ghost hand, same style as DpGhostCompare. Wrist at (0,0), fingertips about 340 units up. */
export const GhostHand: React.FC<{ x: number; y: number; s?: number; opacity?: number }> = ({ x, y, s = 1, opacity = 1 }) => {
  const style = { fill: '#fff', fillOpacity: 0.07, stroke: '#fff', strokeOpacity: 0.75, strokeWidth: 5, strokeDasharray: '16 12' } as const;
  const fingers: [number, number][] = [[-84, 120], [-40, 150], [4, 138], [48, 104]];
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${s})`} {...style}>
      <rect x={-104} y={-200} width={176} height={200} rx={42} />
      {fingers.map(([fx, fh], i) => (
        <rect key={i} x={fx - 20} y={-200 - fh + 14} width={40} height={fh} rx={20} />
      ))}
      <rect x={-150} y={-150} width={40} height={130} rx={20} transform="rotate(-38 -130 -60)" />
    </g>
  );
};

/** A dark boss silhouette in a suit (shrugs). Feet at y = 0, about 290 units tall. */
export const Boss: React.FC<{ x: number; y: number; s?: number; t?: number; shrug?: number }> = ({ x, y, s = 1, t = 0, shrug = 0 }) => {
  const up = -shrug * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={9}>
      <rect x={-46} y={-130} width={34} height={130} rx={10} fill="#141C28" />
      <rect x={12} y={-130} width={34} height={130} rx={10} fill="#141C28" />
      <path d={`M -78 ${-135 + up} Q -84 -250 -40 -262 L 40 -262 Q 84 -250 78 ${-135 + up} L 56 ${-100} L -56 -100 Z`} fill="#1B2638" />
      <path d="M -14 -262 L 0 -190 L 14 -262 Z" fill="#E8EEF1" strokeWidth={5} />
      <rect x={-20} y={-300} width={40} height={42} rx={10} fill={DP.skin} />
      <ellipse cx={0} cy={-330} rx={36} ry={40} fill={DP.skin} />
      <path d="M -36 -340 Q -30 -378 0 -376 Q 30 -378 36 -340 Q 20 -356 0 -354 Q -20 -356 -36 -340 Z" fill="#10161F" />
      <path d={`M -78 ${-170 + up} L -112 ${-110 + up * 1.6} M 78 ${-170 + up} L 112 ${-110 + up * 1.6}`} fill="none" stroke="#1B2638" strokeWidth={30} />
      <circle cx={-114 + Math.sin(t / 14) * 2} cy={-102 + up * 1.6} r={14} fill={DP.skin} strokeWidth={6} />
      <circle cx={114 - Math.sin(t / 14) * 2} cy={-102 + up * 1.6} r={14} fill={DP.skin} strokeWidth={6} />
    </g>
  );
};
