import React from 'react';
import { clamp, easeOut } from '../../engine/anim';
import { DP, DPFONT } from '../../engine/dp';

// dp-megalodon-p07 helpers (claude-D). Shared pieces (ev, Cam, Dark, Vig, Dust, Cap, Whale, WhaleBone...) live in ../dp-megalodon-p06/common (same owner).
export * from '../dp-megalodon-p06/common';

/** One breakfast plate: fried egg, toast, small mug. Origin = centre of the plate. */
export const Breakfast: React.FC<{ x: number; y: number; scale?: number }> = ({ x, y, scale = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`} strokeLinejoin="round" stroke={DP.ink} strokeWidth={6}>
    <ellipse cx={0} cy={0} rx={96} ry={30} fill="#E9EEF2" />
    <ellipse cx={0} cy={-3} rx={70} ry={20} fill="#C9D2D8" stroke="none" />
    <path d="M -34 -12 C -50 -34 -8 -44 18 -34 C 46 -30 52 -6 26 2 C 6 10 -22 8 -34 -12 Z" fill="#F4F7FA" />
    <circle cx={0} cy={-20} r={11} fill="#F5C842" stroke="none" />
    <rect x={44} y={-34} width={44} height={36} rx={6} fill="#D9A25B" transform="rotate(-8 66 -16)" />
    <g transform="translate(150 -24)">
      <rect x={-26} y={-34} width={52} height={50} rx={8} fill="#F28C28" />
      <path d="M 26 -22 C 48 -22 48 2 26 2" fill="none" />
    </g>
  </g>
);

/** One small seated ghost person (head + body), dashed outline like DpGhostCompare. Origin = bottom centre of the torso. */
const Seat: React.FC<{ x: number; y: number; k: number; s?: number }> = ({ x, y, k, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k} fill="#fff" fillOpacity={0.09} stroke="#fff" strokeOpacity={0.75} strokeWidth={4} strokeDasharray="10 8" strokeLinejoin="round">
    <circle cx={0} cy={-74} r={17} />
    <path d="M -24 0 L -24 -42 C -24 -54 -12 -56 0 -56 C 12 -56 24 -54 24 -42 L 24 0 Z" />
  </g>
);

/**
 * THE 50-PEOPLE TABLE (same idea as p01's ghost crowd of 50): one long table, 25 seated ghosts behind it and 25 in front, one plate each.
 * Everything is a function of t. people: frame the first person appears (they pop in over ~40 frames); table: frame the table draws; plates: frame the plates start.
 */
export const FiftyTable: React.FC<{ t: number; x?: number; y?: number; scale?: number; people: number; table: number; plates: number }> = ({ t, x = 960, y = 700, scale = 1, people, table, plates }) => {
  const pitch = 68;
  const tk = easeOut(clamp((t - table) / 16));
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* back row: 25 */}
      {Array.from({ length: 25 }, (_, i) => (
        <Seat key={`b${i}`} x={(i - 12) * pitch} y={-34} s={1.08} k={clamp((t - people - i * 1.6) / 6)} />
      ))}
      {/* the table */}
      <g opacity={tk}>
        <rect x={-860} y={-36} width={1720} height={26} rx={6} fill="#2A313A" stroke={DP.ink} strokeWidth={7} />
        <rect x={-830} y={-10} width={1660} height={70} rx={4} fill="#1A2028" stroke={DP.ink} strokeWidth={7} />
        {Array.from({ length: 25 }, (_, i) => {
          const k = clamp((t - plates - i * 1.2) / 6);
          return <ellipse key={i} cx={(i - 12) * pitch} cy={-42} rx={22} ry={6} fill="#E9EEF2" stroke={DP.ink} strokeWidth={3} opacity={k} />;
        })}
      </g>
      {/* front row: 25 */}
      {Array.from({ length: 25 }, (_, i) => (
        <Seat key={`f${i}`} x={(i - 12) * pitch + pitch / 2} y={72} s={1.28} k={clamp((t - people - 20 - i * 1.6) / 6)} />
      ))}
    </g>
  );
};

/** Two vertical bars on one baseline: ABOUT 2,000 (a sliver) vs ABOUT 100,000 (huge; grows with g 0..1). */
export const CalBars: React.FC<{ t: number; g: number; baseY?: number }> = ({ t, g, baseY = 880 }) => {
  const big = 700 * g;
  const small = 14;
  const label = { fontFamily: DPFONT, fontWeight: 900 as const, textAnchor: 'middle' as const };
  return (
    <g>
      <line x1={420} y1={baseY} x2={1500} y2={baseY} stroke={DP.white} strokeOpacity={0.4} strokeWidth={4} />
      <rect x={560} y={baseY - small} width={170} height={small} fill={DP.white} stroke={DP.ink} strokeWidth={4} />
      <rect x={1010} y={baseY - big} width={230} height={big} rx={6} fill={DP.cyan} fillOpacity={0.9} stroke={DP.ink} strokeWidth={6} />
      <text x={645} y={baseY + 62} fontSize={38} letterSpacing={3} fill={DP.white} {...label}>ABOUT 2,000</text>
      <text x={1125} y={baseY + 62} fontSize={38} letterSpacing={3} fill={DP.orange} {...label} opacity={clamp(g * 3)}>ABOUT 100,000</text>
    </g>
  );
};
