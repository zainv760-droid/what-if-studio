import React from 'react';
import { DP, DpDefs, DpMarineSnow } from '../../engine/dp';

// Shared sets for claude-V parts (dp-bigfin p07 + p08).

/** Night surface: dark sky above `y`, black-blue water below. */
export const Sea: React.FC<{ t: number; y?: number }> = ({ t, y = 300 }) => (
  <g>
    <DpDefs />
    <rect x={-400} y={-900} width={2720} height={y + 900} fill="#0B1524" />
    <rect x={-400} y={y} width={2720} height={1600} fill="#061A30" />
    <rect x={-400} y={y + 380} width={2720} height={1600} fill="#03101F" />
    <DpMarineSnow t={t} n={40} opacity={0.18} />
    <path d={wave(y, t)} fill="none" stroke="#6FA8C4" strokeWidth={6} strokeOpacity={0.6} />
  </g>
);
export const wave = (y: number, t: number, amp = 9) =>
  'M ' + Array.from({ length: 57 }, (_, i) => `${-400 + i * 50} ${y + Math.sin(i * 0.8 + t / 14) * amp}`).join(' L ');

/** Research ship. (0,0) = waterline middle, ~360 wide. */
export const Ship: React.FC<{ x: number; y: number; scale?: number; rot?: number }> = ({ x, y, scale = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
    <path d="M -180 -40 H 190 L 150 26 H -150 Z" fill="#A9452F" />
    <rect x={-110} y={-100} width={130} height={60} rx={8} fill="#C6D1D7" />
    <rect x={-70} y={-140} width={70} height={40} rx={8} fill="#C6D1D7" />
    <path d="M -35 -140 V -200 M 90 -40 L 130 -130 L 170 -40" fill="none" />
    {[-90, -55, -20].map((wx) => <rect key={wx} x={wx} y={-84} width={20} height={18} fill="#F5E663" strokeWidth={3} />)}
  </g>
);
