import React from 'react';
import { clamp, easeInOut, lerp } from '../anim';
import { DpDefs } from './defs';
import { DP, DPFONT } from './palette';

// DEPTH GAUGE (dp-bigfin motif, p02-p05 descent): vertical meter on the RIGHT edge. One component for every part.
//   <DpDepthGauge depth={depthAt(t, [[0, 0], [60, 200]])} t={t} />   depth in metres, 0..11000
// The scale is NOT linear (so 200 m and 1000 m do not sit on top of each other). Zone names appear once reached.
//   readout={false} hides the counting number (use when the script has not named a number yet).
// DpDeepWater = full-frame water that turns from blue to black-navy with depth.

const KEYS: [number, number][] = [[0, 0], [200, 0.14], [1000, 0.34], [4000, 0.6], [6000, 0.74], [11000, 1]];
export const depthPos = (m: number) => {
  const d = clamp(m, 0, 11000);
  for (let i = 1; i < KEYS.length; i++) if (d <= KEYS[i][0]) return lerp(KEYS[i - 1][1], KEYS[i][1], (d - KEYS[i - 1][0]) / (KEYS[i][0] - KEYS[i - 1][0]));
  return 1;
};

/** Eased depth from [frame, metres] keys. */
export const depthAt = (t: number, keys: [number, number][]) => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) return lerp(keys[i - 1][1], keys[i][1], easeInOut((t - keys[i - 1][0]) / (keys[i][0] - keys[i - 1][0])));
  return keys[keys.length - 1][1];
};

export const DP_DEPTH_MARKS: { m: number; num: string; name: string }[] = [
  { m: 200, num: '200 M', name: 'TWILIGHT ZONE' },
  { m: 1000, num: '1000 M', name: 'MIDNIGHT ZONE' },
  { m: 4000, num: '4000 M', name: 'ABYSS' },
  { m: 6000, num: '6000 M', name: 'HADAL ZONE' },
];

export const DpDepthGauge: React.FC<{ depth: number; t?: number; x?: number; y?: number; h?: number; readout?: boolean; opacity?: number; marks?: { m: number; num: string; name: string }[] }> = ({ depth, t = 0, x = 1830, y = 140, h = 800, readout = true, opacity = 1, marks = DP_DEPTH_MARKS }) => {
  const p = depthPos(depth);
  const cy = y + p * h;
  const num = `${Math.round(depth / 10) * 10} M`;
  return (
    <g opacity={opacity} fontFamily={DPFONT}>
      <rect x={x - 260} y={y - 90} width={330} height={h + 150} fill="#000" opacity={0.28} filter="url(#dpSoft)" />
      <line x1={x} y1={y} x2={x} y2={y + h} stroke="#fff" strokeOpacity={0.25} strokeWidth={6} strokeLinecap="round" />
      <line x1={x} y1={y} x2={x} y2={cy} stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 41 }, (_, i) => (
        <line key={i} x1={x + 10} y1={y + (i / 40) * h} x2={x + (i % 5 === 0 ? 30 : 20)} y2={y + (i / 40) * h} stroke="#fff" strokeOpacity={0.25} strokeWidth={2} />
      ))}
      {marks.map((mk) => {
        const my = y + depthPos(mk.m) * h;
        const on = depth >= mk.m - 1;
        return (
          <g key={mk.m} opacity={on ? 1 : 0.35}>
            <line x1={x - 18} y1={my} x2={x + 8} y2={my} stroke={on ? DP.yellow : DP.white} strokeWidth={4} />
            <text x={x - 28} y={my + 8} textAnchor="end" fontWeight={800} fontSize={22} fill={on ? DP.yellow : DP.white}>{mk.num}</text>
            {on ? <text x={x - 28} y={my + 32} textAnchor="end" fontWeight={700} fontSize={16} letterSpacing={3} fill="#fff" opacity={0.8}>{mk.name}</text> : null}
          </g>
        );
      })}
      {/* pointer: small sub dot + current depth */}
      <circle cx={x} cy={cy} r={20 + Math.sin(t / 10) * 3} fill="url(#dpGlowCyan)" />
      <circle cx={x} cy={cy} r={11} fill={DP.white} stroke={DP.ink} strokeWidth={4} />
      <text x={x} y={y - 46} textAnchor="middle" fontWeight={700} fontSize={18} letterSpacing={5} fill="#fff" opacity={0.75}>DEPTH</text>
      {readout ? <text x={x + 40} y={y - 12} textAnchor="end" fontWeight={900} fontSize={34} fill={DP.white}>{num}</text> : null}
    </g>
  );
};

const mix = (a: string, b: string, k: number) => `rgb(${[0, 1, 2].map((i) => Math.round(lerp(parseInt(a.slice(1 + i * 2, 3 + i * 2), 16), parseInt(b.slice(1 + i * 2, 3 + i * 2), 16), k))).join(',')})`;

export const DpDeepWater: React.FC<{ depth: number; vignette?: boolean }> = ({ depth, vignette = false }) => {
  const k = depthPos(depth);
  const col = (stops: string[]) => (k < 0.34 ? mix(stops[0], stops[1], k / 0.34) : mix(stops[1], stops[2], (k - 0.34) / 0.66));
  const id = `dpDeepW-${Math.round(depth)}`;
  return (
    <g>
      <DpDefs />
      <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={col(['#1B6FA8', '#07203C', '#020712'])} />
        <stop offset="1" stopColor={col(['#0E4272', '#030C1A', '#000206'])} />
      </linearGradient>
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id})`} />
      {vignette ? <rect width={1920} height={1080} fill="url(#dpVig)" /> : null}
    </g>
  );
};
