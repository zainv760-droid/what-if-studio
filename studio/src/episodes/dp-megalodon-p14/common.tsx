import React from 'react';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs } from '../../engine/dp';

// Shared helpers for dp-megalodon p14 + p15 (claude-H). p15/common.tsx re-exports this file. Not imported from any other Claude's common
// (the only shared asset used is NicoleMap from ../dp-megalodon-p06/common, which HANDOFF names as the recurring route).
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

// ---------------------------------------------------------------- SEA (side view) + OCEAN PEN

export const waveY = (x: number, t: number, y0: number, amp = 14) => y0 + Math.sin(x * 0.011 + t * 0.07) * amp + Math.sin(x * 0.027 - t * 0.1) * amp * 0.4;

/** Side view of the open sea: dusk sky above, dark water below the wavy surface y0. amp = wave height. */
export const SeaSide: React.FC<{ t: number; y0?: number; amp?: number; id?: string }> = ({ t, y0 = 420, amp = 14, id = 'sea' }) => {
  const pts: string[] = [];
  for (let x = -40; x <= 1960; x += 40) pts.push(`${x} ${waveY(x, t, y0, amp)}`);
  const water = `M -40 1120 L ${pts.join(' L ')} L 1960 1120 Z`;
  const crest = `M ${pts.join(' L ')}`;
  return (
    <g>
      <defs>
        <linearGradient id={`${id}Sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#050C18" />
          <stop offset="1" stopColor="#1B3347" />
        </linearGradient>
        <linearGradient id={`${id}Water`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#14507F" />
          <stop offset="0.5" stopColor="#0A2A4A" />
          <stop offset="1" stopColor="#04101F" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill={`url(#${id}Sky)`} />
      <path d={water} fill={`url(#${id}Water)`} />
      <path d={crest} fill="none" stroke="#BFEFFF" strokeOpacity={0.4} strokeWidth={5} strokeLinejoin="round" />
      <DpBubbles t={t} n={18} seed={7} rise={0.2} opacity={0.35} />
    </g>
  );
};

/**
 * Side view of an ocean pen: two floats on the waves, a rigid collar between them, a net hanging below (mesh), a cable bottom.
 * p = draw-on 0..1, flash = orange wall flash 0..1.
 */
export const PenSide: React.FC<{ x: number; w: number; t: number; y0: number; depth: number; p?: number; amp?: number; flash?: number }> = ({
  x, w, t, y0, depth, p = 1, amp = 14, flash = 0,
}) => {
  const xl = x - w / 2;
  const xr = x + w / 2;
  const yl = waveY(xl, t, y0, amp);
  const yr = waveY(xr, t, y0, amp);
  const d = easeOut(clamp(p));
  const col = flash > 0.02 ? DP.orange : DP.white;
  const mesh: React.ReactNode[] = [];
  for (let i = 1; i < 9; i++) {
    const mx = xl + (w * i) / 9;
    mesh.push(<line key={`v${i}`} x1={mx} y1={(yl + yr) / 2 + 10} x2={mx} y2={(yl + yr) / 2 + depth * d} stroke={DP.white} strokeOpacity={0.28} strokeWidth={3} />);
  }
  for (let j = 1; j < 6; j++) {
    const my = (yl + yr) / 2 + (depth * j) / 6;
    mesh.push(<line key={`h${j}`} x1={xl} y1={my} x2={xr} y2={my} stroke={DP.white} strokeOpacity={0.28 * d} strokeWidth={3} />);
  }
  return (
    <g>
      <path d={`M ${xl} ${yl} L ${xl} ${yl + depth * d} L ${xr} ${yr + depth * d} L ${xr} ${yr}`} fill="none" stroke={col} strokeOpacity={0.9} strokeWidth={9} strokeLinejoin="round" />
      <g>{mesh}</g>
      {flash > 0.02 ? <rect x={xl - 6} y={Math.min(yl, yr)} width={w + 12} height={depth * d + 20} fill="none" stroke={DP.orange} strokeWidth={10} opacity={flash * 0.7} /> : null}
      {/* collar + floats */}
      <path d={`M ${xl} ${yl} L ${xr} ${yr}`} stroke={DP.ink} strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${xl} ${yl} L ${xr} ${yr}`} stroke="#8A97A3" strokeWidth={12} strokeLinecap="round" />
      {[xl, xr].map((fx, i) => (
        <ellipse key={i} cx={fx} cy={(i === 0 ? yl : yr) - 6} rx={34} ry={20} fill={DP.orange} stroke={DP.ink} strokeWidth={7} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- SEA (top view) + OCEAN PEN

/** Aerial view of dark water with slow swell lines. */
export const SeaTop: React.FC<{ t: number; id?: string }> = ({ t, id = 'seaTop' }) => (
  <g>
    <defs>
      <radialGradient id={`${id}G`} cx="0.5" cy="0.5" r="0.75">
        <stop offset="0" stopColor="#14507F" />
        <stop offset="0.6" stopColor="#0A2A4A" />
        <stop offset="1" stopColor="#04101F" />
      </radialGradient>
    </defs>
    <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}G)`} />
    {Array.from({ length: 9 }, (_, i) => {
      const y = 80 + i * 130;
      const dx = ((t * (0.7 + (i % 3) * 0.25)) % 2400) - 240;
      return (
        <path key={i} d={`M ${dx - 700} ${y} q 175 -26 350 0 t 350 0 t 350 0`} fill="none" stroke="#BFEFFF" strokeOpacity={0.09 + (i % 3) * 0.025} strokeWidth={4} />
      );
    })}
  </g>
);

/** Top view of a pen: ring of floats + net ring inside. p = draw-on, flash = orange. */
export const PenRing: React.FC<{ cx: number; cy: number; rx: number; ry: number; p?: number; flash?: number; t?: number }> = ({ cx, cy, rx, ry, p = 1, flash = 0, t = 0 }) => {
  const d = easeOut(clamp(p));
  const col = flash > 0.02 ? DP.orange : DP.white;
  const n = 24;
  return (
    <g>
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#BFEFFF" fillOpacity={0.05 * d} />
      <ellipse cx={cx} cy={cy} rx={rx * 0.94} ry={ry * 0.94} fill="none" stroke={col} strokeOpacity={0.45 * d} strokeWidth={4} strokeDasharray="6 10" />
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={col} strokeOpacity={0.95} strokeWidth={9} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d} />
      {flash > 0.02 ? <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="none" stroke={DP.orange} strokeWidth={16} opacity={flash * 0.6} /> : null}
      {Array.from({ length: n }, (_, i) => {
        const a = (i / n) * Math.PI * 2;
        const on = d * n > i;
        return on ? <circle key={i} cx={cx + Math.cos(a) * rx} cy={cy + Math.sin(a) * ry + Math.sin(t / 14 + i) * 1.5} r={Math.max(7, rx * 0.012)} fill={DP.orange} stroke={DP.ink} strokeWidth={4} /> : null;
      })}
    </g>
  );
};

/** screen position of a world point after a Cam about (960,540) with scale s (for chips drawn outside the camera). */
export const scr = (wx: number, wy: number, s: number, cx = 960, cy = 540) => ({ x: cx + (wx - cx) * s, y: cy + (wy - cy) * s });
