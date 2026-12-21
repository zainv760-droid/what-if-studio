import React from 'react';
import { clamp, lerp } from '../anim';
import { DP } from './palette';

// AUV (dp-bigfin p08): torpedo robot, no cable, sweeps the floor with sonar in neat grids.
// Local coords: (0,0) = middle of the hull, ~380 long, faces right.   sonar 0..1 = fan of cyan pings to the floor, depth = fan height.
// auvPath(p, box) = lawnmower grid position for p 0..1 ({x, y, flip}); DpSonarGrid draws the swept track.

export type DpAUVProps = { x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; opacity?: number; ghost?: boolean; sonar?: number; depth?: number };

export const DpAUV: React.FC<DpAUVProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, opacity = 1, ghost = false, sonar = 0, depth = 360 }) => {
  const line = ghost ? '#fff' : DP.ink;
  const f = (c: string) => (ghost ? 'none' : c);
  const s = clamp(sonar);
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + Math.sin(t / 30) * 4}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round">
      {s > 0 ? (
        <g opacity={s} fill="none" stroke={DP.cyan}>
          <path d={`M 0 40 L ${-depth * 0.55} ${depth} L ${depth * 0.55} ${depth} Z`} fill={DP.cyan} fillOpacity={0.08} stroke="none" />
          {[0, 1, 2, 3].map((i) => {
            const k = (((t / 36 + i / 4) % 1) + 1) % 1;
            return <path key={i} d={`M ${-depth * 0.55 * k} ${lerp(40, depth, k)} Q 0 ${lerp(40, depth, k) + 26 * k} ${depth * 0.55 * k} ${lerp(40, depth, k)}`} strokeWidth={4} strokeOpacity={1 - k * 0.7} />;
          })}
        </g>
      ) : null}
      <g stroke={line} strokeWidth={9} strokeDasharray={ghost ? '18 12' : undefined}>
        <path d="M -160 -20 L -212 -66 H -168 L -130 -36 Z M -160 20 L -212 66 H -168 L -130 36 Z" fill={f('#3A4553')} />
        <ellipse cx={-216} cy={0} rx={8} ry={10 + Math.abs(Math.sin(t / 2)) * 30} fill={f('#8C99A8')} strokeWidth={5} />
        <path d="M -206 -12 C -120 -52 -40 -48 120 -48 C 184 -46 206 -20 206 0 C 206 20 184 46 120 48 C -40 48 -120 52 -206 12 Z" fill={f('#E2A62B')} strokeWidth={11} />
        <path d="M 130 -47 C 190 -40 206 -18 206 0 C 206 18 190 40 130 47 Z" fill={f('#2B3440')} />
        <rect x={-24} y={-76} width={56} height={30} rx={8} fill={f('#2B3440')} strokeWidth={7} />
        <path d="M 6 -76 V -104" fill="none" strokeWidth={7} />
        <rect x={-60} y={40} width={120} height={16} rx={7} fill={f('#27303B')} strokeWidth={6} />
      </g>
      {!ghost ? <path d="M -150 -28 C -60 -38 40 -34 112 -34" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={11} /> : null}
      {!ghost ? <circle cx={172} cy={0} r={9} fill="#CFF3FF" /> : null}
    </g>
  );
};

export type DpGridBox = { x: number; y: number; w: number; h: number; rows: number };

const pts = (b: DpGridBox) => {
  const out: [number, number][] = [];
  for (let i = 0; i < b.rows; i++) {
    const y = b.y + (b.rows > 1 ? (i / (b.rows - 1)) * b.h : 0);
    const a: [number, number] = [b.x, y];
    const c: [number, number] = [b.x + b.w, y];
    out.push(...(i % 2 ? [c, a] : [a, c]));
  }
  return out;
};

export const auvPath = (p: number, box: DpGridBox) => {
  const q = pts(box);
  const lens = q.slice(1).map((v, i) => Math.hypot(v[0] - q[i][0], v[1] - q[i][1]));
  let d = clamp(p) * lens.reduce((a, c) => a + c, 0);
  let i = 0;
  while (i < lens.length - 1 && d > lens[i]) d -= lens[i++];
  const k = lens[i] ? d / lens[i] : 0;
  return { x: lerp(q[i][0], q[i + 1][0], k), y: lerp(q[i][1], q[i + 1][1], k), flip: q[i + 1][0] < q[i][0] };
};

export const DpSonarGrid: React.FC<{ p: number; box: DpGridBox; width?: number }> = ({ p, box, width = 5 }) => (
  <g fill="none" stroke={DP.cyan} strokeLinecap="round" strokeLinejoin="round">
    <path d={`M ${pts(box).map((v) => v.join(' ')).join(' L ')}`} strokeWidth={width} strokeOpacity={0.18} strokeDasharray="10 12" />
    <path d={`M ${pts(box).map((v) => v.join(' ')).join(' L ')}`} strokeWidth={width} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(p)} opacity={p > 0 ? 1 : 0} />
  </g>
);
