import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { DP, DPFONT } from '../../engine/dp';

// dp-megalodon-p09 helpers (claude-E). Shared pieces (ev, Cam, Cam2, Dark, Vig, Dust, Cap, ...) live in ../dp-megalodon-p08/common (same owner).
export * from '../dp-megalodon-p08/common';

/**
 * Electric-field arcs radiating from a point (the snout). dir +1 = shark faces right, -1 = faces left. o = strength 0..1, dashed = "this is a guess".
 * Arcs drift outward and fade; always moving.
 */
export const FieldLines: React.FC<{ x: number; y: number; t: number; dir?: 1 | -1; n?: number; o?: number; dashed?: boolean; reach?: number; color?: string }> = ({
  x, y, t, dir = 1, n = 6, o = 0.8, dashed = false, reach = 560, color = DP.cyan,
}) => (
  <g fill="none" stroke={color} strokeLinecap="round">
    {Array.from({ length: n }, (_, i) => {
      const r = ((t * 1.6 + (i * reach) / n) % reach) + 24;
      const a = (52 * Math.PI) / 180;
      const x0 = x + dir * r * Math.cos(a);
      const y0 = y - r * Math.sin(a);
      const x1 = x + dir * r * Math.cos(a);
      const y1 = y + r * Math.sin(a);
      const k = o * (1 - r / (reach + 24));
      return (
        <path key={i} d={`M ${x0} ${y0} A ${r} ${r} 0 0 ${dir > 0 ? 1 : 0} ${x1} ${y1}`} strokeWidth={5} strokeOpacity={k} strokeDasharray={dashed ? '14 16' : undefined} />
      );
    })}
  </g>
);

/** Little glowing pores on a snout (the sense organs). Origin = snout tip; spread over the nose. */
export const Pores: React.FC<{ x: number; y: number; t: number; s?: number; k?: number; dir?: 1 | -1 }> = ({ x, y, t, s = 1, k = 1, dir = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} opacity={k}>
    {Array.from({ length: 14 }, (_, i) => {
      const px = -30 - rnd(2, i) * 170;
      const py = -42 + rnd(5, i) * 70;
      const glow = 0.5 + 0.5 * Math.sin(t / 7 + i * 1.3);
      return (
        <g key={i}>
          <circle cx={px} cy={py} r={9 + 7 * glow} fill={DP.cyan} opacity={0.25 * glow} />
          <circle cx={px} cy={py} r={4.5} fill={DP.cyan} />
        </g>
      );
    })}
  </g>
);

/** Concentric rings expanding from a point and fading: a tiny whisper. */
export const Ripple: React.FC<{ x: number; y: number; t: number; r?: number; n?: number }> = ({ x, y, t, r = 140, n = 3 }) => (
  <g fill="none" stroke={DP.cyan}>
    {Array.from({ length: n }, (_, i) => {
      const k = ((t / 70 + i / n) % 1 + 1) % 1;
      return <circle key={i} cx={x} cy={y} r={8 + r * easeOut(k)} strokeWidth={3} strokeOpacity={0.7 * (1 - k)} />;
    })}
  </g>
);

/** Jagged electrical noise between two points (re-rolls every 3 frames so it buzzes). */
export const Zig: React.FC<{ x0: number; y0: number; x1: number; y1: number; t: number; seed?: number; o?: number; w?: number }> = ({ x0, y0, x1, y1, t, seed = 1, o = 0.9, w = 5 }) => {
  const f = Math.floor(t / 3);
  const n = 9;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const k = i / n;
    const j = i === 0 || i === n ? 0 : (rnd(seed + f, i) - 0.5) * 70;
    return `${(x0 + (x1 - x0) * k).toFixed(1)},${(y0 + (y1 - y0) * k + j).toFixed(1)}`;
  }).join(' ');
  return <polyline points={pts} fill="none" stroke={DP.orange} strokeWidth={w} strokeOpacity={o} strokeLinejoin="round" strokeLinecap="round" />;
};

/** A room of buzzing machines (boxes with fans and sparks). Box x/y = top-left of the room. Everything shakes a little. */
export const MachineRoom: React.FC<{ x: number; y: number; w: number; h: number; t: number }> = ({ x, y, w, h, t }) => {
  const cols = 3;
  const rows = 2;
  const cw = w / cols;
  const ch = h / rows;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill="#0B121B" stroke={DP.ink} strokeWidth={8} />
      {Array.from({ length: cols * rows }, (_, i) => {
        const cx = x + (i % cols) * cw + cw / 2;
        const cy = y + Math.floor(i / cols) * ch + ch / 2;
        const jx = Math.sin(t * 2.3 + i * 5) * 2.2;
        const jy = Math.cos(t * 2.9 + i * 3) * 2.2;
        return (
          <g key={i} transform={`translate(${cx + jx} ${cy + jy})`} stroke={DP.ink} strokeWidth={6}>
            <rect x={-cw * 0.36} y={-ch * 0.34} width={cw * 0.72} height={ch * 0.68} rx={12} fill={i % 2 ? '#34414F' : '#2A313A'} />
            <circle cx={-cw * 0.1} cy={0} r={ch * 0.2} fill="#10161E" />
            <g transform={`translate(${-cw * 0.1} 0) rotate(${(t * 18 + i * 40) % 360})`}>
              {[0, 90, 180, 270].map((a) => <rect key={a} x={-5} y={-ch * 0.18} width={10} height={ch * 0.18} fill={DP.white} fillOpacity={0.6} stroke="none" transform={`rotate(${a})`} />)}
            </g>
            <rect x={cw * 0.16} y={-ch * 0.22} width={cw * 0.14} height={8} fill={DP.orange} stroke="none" opacity={0.5 + 0.5 * Math.sin(t / 3 + i)} />
            <rect x={cw * 0.16} y={-ch * 0.1} width={cw * 0.14} height={8} fill={DP.yellow} stroke="none" opacity={0.5 + 0.5 * Math.sin(t / 4 + i * 2)} />
          </g>
        );
      })}
    </g>
  );
};

/** A loud concert seen from the crowd: stage, beams, a wall of equaliser bars, crowd silhouettes. The whisper is a tiny cyan flicker in the middle (wk 0..1). */
export const Concert: React.FC<{ t: number; wk?: number }> = ({ t, wk = 1 }) => (
  <g>
    <rect width={1920} height={1080} fill="#0A0710" />
    {[0, 1, 2, 3, 4].map((i) => (
      <polygon key={i} points={`${380 + i * 290},120 ${440 + i * 290},120 ${960 + (i - 2) * 520},900 ${700 + (i - 2) * 380},900`} fill={i % 2 ? '#F28C28' : '#5FD6E8'} opacity={0.08 + 0.07 * Math.abs(Math.sin(t / 12 + i * 1.7))} style={{ mixBlendMode: 'screen' }} />
    ))}
    <rect x={260} y={560} width={1400} height={40} fill="#16101F" stroke={DP.ink} strokeWidth={6} />
    {/* equaliser wall */}
    {Array.from({ length: 36 }, (_, i) => {
      const h = 60 + 260 * Math.abs(Math.sin(t / 5 + i * 0.9) * Math.cos(t / 9 + i * 0.4));
      return <rect key={i} x={280 + i * 38} y={560 - h} width={26} height={h} rx={4} fill={i % 3 ? DP.orange : DP.yellow} fillOpacity={0.85} />;
    })}
    {/* crowd */}
    {Array.from({ length: 22 }, (_, i) => {
      const bx = 40 + i * 88 + (i % 2) * 20;
      const up = Math.abs(Math.sin(t / 6 + i * 1.1)) * 26;
      return (
        <g key={i} transform={`translate(${bx} ${960 - (i % 3) * 18})`} fill="#04070D" stroke="#1B1426" strokeWidth={4}>
          <circle cx={0} cy={-110} r={34} />
          <rect x={-46} y={-80} width={92} height={170} rx={30} />
          <line x1={-40} y1={-60} x2={-60} y2={-130 - up} strokeWidth={16} stroke="#04070D" strokeLinecap="round" />
          <line x1={40} y1={-60} x2={60} y2={-130 - up * 0.8} strokeWidth={16} stroke="#04070D" strokeLinecap="round" />
        </g>
      );
    })}
    {/* the whisper */}
    <g opacity={wk}>
      <circle cx={960} cy={780} r={70} fill={DP.cyan} opacity={0.12} />
      <polyline points={Array.from({ length: 21 }, (_, i) => `${910 + i * 5},${780 + Math.sin(t / 3 + i) * 6}`).join(' ')} fill="none" stroke={DP.cyan} strokeWidth={4} strokeLinecap="round" />
    </g>
  </g>
);

/** A ring of six pieces, one of them highlighted (cyan, dashed, with "?"): "maybe part of the reason". p = pieces drawn 0..6, hi 0..1. */
export const PartRing: React.FC<{ x: number; y: number; t: number; p: number; hi: number }> = ({ x, y, t, p, hi }) => {
  const R = 270;
  const r = 130;
  const seg = (i: number) => {
    const a0 = (i / 6) * Math.PI * 2 - Math.PI / 2 + 0.05;
    const a1 = ((i + 1) / 6) * Math.PI * 2 - Math.PI / 2 - 0.05;
    const P = (rad: number, a: number) => `${(Math.cos(a) * rad).toFixed(1)} ${(Math.sin(a) * rad).toFixed(1)}`;
    return `M ${P(R, a0)} A ${R} ${R} 0 0 1 ${P(R, a1)} L ${P(r, a1)} A ${r} ${r} 0 0 0 ${P(r, a0)} Z`;
  };
  return (
    <g transform={`translate(${x} ${y})`}>
      {Array.from({ length: 6 }, (_, i) => {
        const k = easeOut(clamp(p - i));
        const lit = i === 2;
        const out = lit ? hi * 26 : 0;
        const a = ((i + 0.5) / 6) * Math.PI * 2 - Math.PI / 2;
        return (
          <path key={i} d={seg(i)} transform={`translate(${Math.cos(a) * out} ${Math.sin(a) * out}) scale(${0.85 + 0.15 * k})`} opacity={k}
            fill={lit ? DP.cyan : '#1A2430'} fillOpacity={lit ? 0.15 + 0.5 * hi : 1} stroke={lit ? DP.cyan : '#3A4652'} strokeWidth={lit ? 7 : 5} strokeDasharray={lit && hi < 1 ? '14 12' : undefined} />
        );
      })}
      <text y={34} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={110} fill={DP.yellow} opacity={0.5 + 0.5 * Math.sin(t / 10)}>?</text>
    </g>
  );
};
