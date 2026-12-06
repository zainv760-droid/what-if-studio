import React from 'react';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import { DP, DPFONT } from '../../engine/dp';

// dp-megalodon-p15 helpers (claude-H). Shared pieces (ev, Cam, Dark, Vig, Dust, Cap, keys, scr, ...) live in ../dp-megalodon-p14/common (same owner).
export * from '../dp-megalodon-p14/common';

/** A big outlined "?" that draws in. t = frames since it appears. */
export const BigQ: React.FC<{ x: number; y: number; size?: number; t: number; o?: number; fill?: string }> = ({ x, y, size = 700, t, o = 1, fill = DP.white }) => {
  if (t < 0) return null;
  const k = easeOut(clamp(t / 18));
  const p = { x, y: y + (1 - k) * 20, textAnchor: 'middle' as const, fontFamily: DPFONT, fontWeight: 900, fontSize: size };
  return (
    <g opacity={k * o}>
      <text {...p} fill={fill} fillOpacity={0.08} stroke={fill} strokeOpacity={0.45} strokeWidth={6}>?</text>
    </g>
  );
};

/** Dimension line: draws from x0 to x1 at height y with end ticks. p = 0..1. */
export const DimLine: React.FC<{ x0: number; x1: number; y: number; p: number }> = ({ x0, x1, y, p }) => {
  const k = easeInOut(clamp(p));
  const xe = x0 + (x1 - x0) * k;
  return (
    <g stroke={DP.cyan} strokeWidth={7} strokeLinecap="round" opacity={clamp(p * 6)}>
      <path d={`M ${x0} ${y} L ${xe} ${y}`} />
      <path d={`M ${x0} ${y - 26} V ${y + 26}`} />
      {k > 0.98 ? <path d={`M ${x1} ${y - 26} V ${y + 26}`} /> : null}
    </g>
  );
};

/** Scales of justice (verdict icon). lit = number of lit dots 0..3 under it. */
export const Scales: React.FC<{ x: number; y: number; s?: number; t: number; lit?: number }> = ({ x, y, s = 1.4, t, lit = 0 }) => {
  const k = easeOut(clamp(t / 14));
  const tilt = Math.sin(t / 22) * 3.5 * (1 - clamp(t / 140) * 0.5);
  const common = { fill: 'none', stroke: DP.white, strokeWidth: 12, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  const pan = (px: number, dy: number) => (
    <g transform={`translate(${px} ${dy})`}>
      <path d="M 0 -150 L -90 0 M 0 -150 L 90 0" {...common} strokeWidth={6} opacity={0.8} />
      <path d="M -100 0 Q 0 80 100 0 Z" {...common} fill={DP.chip} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <circle r={260} fill="url(#dpGlowCyan)" opacity={0.18} />
      <path d="M 0 -170 V 200 M -90 210 H 90" {...common} />
      <g transform={`rotate(${tilt} 0 -170)`}>
        <path d="M -230 -170 H 230" {...common} />
        {pan(-230, -170 - tilt * 1.2)}
        {pan(230, -170 + tilt * 1.2)}
      </g>
      <circle cy={-176} r={16} fill={DP.orange} stroke={DP.ink} strokeWidth={5} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={(i - 1) * 70} cy={290} r={20} fill={i < lit ? DP.orange : 'none'} stroke={DP.white} strokeWidth={7} opacity={i < lit ? 1 : 0.5} />
      ))}
    </g>
  );
};

/** Thermometer with a level that wobbles between lo and hi (nobody knows). t = frames since it appears. */
export const Thermo: React.FC<{ x: number; y: number; t: number; lo?: number; hi?: number }> = ({ x, y, t, lo = 0.32, hi = 0.78 }) => {
  if (t < 0) return null;
  const k = easeOut(clamp(t / 14));
  const lvl = lo + (hi - lo) * (0.5 + 0.5 * Math.sin(t / 11));
  const h = 380;
  return (
    <g transform={`translate(${x} ${y})`} opacity={k}>
      <rect x={-34} y={0} width={68} height={h} rx={34} fill={DP.chip} stroke={DP.white} strokeWidth={9} />
      <rect x={-18} y={h - 16 - (h - 40) * lvl} width={36} height={(h - 40) * lvl + 16} rx={18} fill={DP.orange} />
      <circle cx={0} cy={h + 34} r={62} fill={DP.orange} stroke={DP.white} strokeWidth={9} />
      {[0.2, 0.4, 0.6, 0.8].map((m) => (
        <path key={m} d={`M 46 ${h - (h - 40) * m} h 30`} stroke={DP.white} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      ))}
    </g>
  );
};

/** A padlock left slightly open (shackle lifted, not clicked shut). */
export const PadlockAjar: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1.6, t }) => {
  const k = easeOut(clamp(t / 14));
  const lift = 26 + Math.sin(t / 24) * 3;
  const common = { fill: 'none', stroke: DP.white, strokeWidth: 12, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <circle r={220} fill="url(#dpGlowCyan)" opacity={0.18} />
      <g {...common}>
        <path d={`M -70 ${-40 - lift} V ${-90 - lift} A 70 70 0 0 1 70 ${-90 - lift} V ${-60 - lift}`} />
        <rect x={-110} y={-40} width={220} height={170} rx={22} fill={DP.chip} />
        <circle cy={30} r={20} fill={DP.orange} stroke="none" />
        <path d="M 0 50 V 90" stroke={DP.orange} />
      </g>
    </g>
  );
};
