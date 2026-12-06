import React from 'react';
import { clamp, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs } from '../../engine/dp';

// Shared helpers for dp-megalodon p04 + p05 (claude-C). Only these two parts import this file. (p02/common.tsx belongs to claude-B and is not imported.)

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

/** Yellow caption fact inside an animation (STYLE.md 3): short, light yellow, dark outline for contrast. */
export const Caption: React.FC<{ x: number; y: number; text: string; t: number; size?: number }> = ({ x, y, text, t, size = 54 }) => {
  if (t < 0) return null;
  const k = easeOut(clamp(t / 10));
  const common = { x, y: y + (1 - k) * 14, textAnchor: 'middle' as const, fontFamily: DPFONT, fontWeight: 800, fontSize: size, letterSpacing: 4 };
  return (
    <g opacity={k}>
      <text {...common} fill={DP.ink} stroke={DP.ink} strokeWidth={9} strokeLinejoin="round">{text}</text>
      <text {...common} fill={DP.yellow}>{text}</text>
    </g>
  );
};

/** A small person silhouette (visitor / keeper). Feet at y = 0, about 270 units tall at s = 1. */
export const Person: React.FC<{ x: number; y: number; s?: number; fill?: string; flip?: boolean; opacity?: number }> = ({ x, y, s = 1, fill = '#0A1118', flip = false, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} fill={fill} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
    <circle cx={0} cy={-236} r={32} />
    <rect x={-34} y={-200} width={68} height={104} rx={20} />
    <rect x={-30} y={-100} width={26} height={100} rx={10} />
    <rect x={4} y={-100} width={26} height={100} rx={10} />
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

/** Dashed ghost hand (same style as DpGhostCompare). Wrist at (0,0), fingertips about 340 units up. */
export const GhostHand: React.FC<{ x: number; y: number; s?: number; rot?: number; opacity?: number }> = ({ x, y, s = 1, rot = 0, opacity = 1 }) => {
  const style = { fill: '#fff', fillOpacity: 0.07, stroke: '#fff', strokeOpacity: 0.75, strokeWidth: 5, strokeDasharray: '16 12' } as const;
  const fingers: [number, number][] = [[-84, 120], [-40, 150], [4, 138], [48, 104]];
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} {...style}>
      <rect x={-104} y={-200} width={176} height={200} rx={42} />
      {fingers.map(([fx, fh], i) => (
        <rect key={i} x={fx - 20} y={-200 - fh + 14} width={40} height={fh} rx={20} />
      ))}
      <rect x={-150} y={-150} width={40} height={130} rx={20} transform="rotate(-38 -130 -60)" />
    </g>
  );
};

/** Expanding cyan electric rings from a point (the electrical sense). */
export const Rings: React.FC<{ x: number; y: number; t: number; n?: number; max?: number; period?: number; opacity?: number; w?: number }> = ({ x, y, t, n = 4, max = 340, period = 120, opacity = 0.8, w = 6 }) => (
  <g fill="none" stroke={DP.cyan} strokeWidth={w}>
    {Array.from({ length: n }, (_, i) => {
      const k = (((t + (i * period) / n) % period) + period) % period / period;
      return <circle key={i} cx={x} cy={y} r={20 + k * max} opacity={opacity * (1 - k) * clamp(k * 6)} />;
    })}
  </g>
);

/**
 * QUIZ CARD (p04 S06 + S08, the same card twice). Black card, title, three rows that land on the voice.
 * ans = index of the right row once the answer is revealed (turns ORANGE, the other rows dim). at = local frames each row lands.
 */
const QUIZ = ['ABOUT 1 MONTH', 'ABOUT 6 MONTHS', 'ABOUT 2 YEARS'];
export const QuizCard: React.FC<{ t: number; at: [number, number, number]; titleAt?: number; reveal?: number }> = ({ t, at, titleAt = 0, reveal = -1 }) => {
  const rv = reveal >= 0 ? easeOut(clamp((t - reveal) / 8)) : 0;
  return (
    <g>
      <DpDefs />
      <rect width={1920} height={1080} fill="#03060B" />
      <text x={960} y={250} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={96} letterSpacing={6} fill={DP.white} opacity={easeOut(clamp((t - titleAt) / 8))}>
        LONGEST STAY?
      </text>
      {QUIZ.map((label, i) => {
        const a = easeOut(clamp((t - at[i]) / 7));
        const right = i === 1;
        const col = rv > 0 && right ? DP.orange : DP.white;
        const op = a * (rv > 0 && !right ? 1 - 0.65 * rv : 1);
        const y = 470 + i * 190;
        return (
          <g key={i} opacity={op} transform={`translate(${(1 - a) * -60} 0)`}>
            <rect x={400} y={y - 70} width={1120} height={140} rx={34} fill={DP.chip} fillOpacity={0.9} stroke={col} strokeWidth={rv > 0 && right ? 8 : 4} strokeOpacity={0.9} />
            <text x={460} y={y + 30} fontFamily={DPFONT} fontWeight={900} fontSize={84} fill={col} letterSpacing={3}>
              {String.fromCharCode(65 + i)}
            </text>
            <text x={610} y={y + 26} fontFamily={DPFONT} fontWeight={900} fontSize={72} fill={col} letterSpacing={3}>
              {label}
            </text>
          </g>
        );
      })}
    </g>
  );
};
