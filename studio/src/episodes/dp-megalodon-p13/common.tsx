import React from 'react';
import { DP, DpShark } from '../../engine/dp';

// dp-megalodon-p13 helpers (claude-G). Shared pieces (ev, Cam, Dark, Vig, Dust, Cap, Boss, Bulb, Fish, Receipt, ...) live in ../dp-megalodon-p12/common (same owner).
export * from '../dp-megalodon-p12/common';

/** A tank truck (side view, faces right). Origin = ground under the middle. About 1000 wide x 420 tall at scale 1. sink = px the body drops on its springs. */
export const Truck: React.FC<{ x: number; y: number; scale?: number; sink?: number; t?: number; opacity?: number }> = ({ x, y, scale = 1, sink = 0, t = 0, opacity = 1 }) => {
  const rot = t * 9;
  const wheel = (cx: number) => (
    <g transform={`translate(${cx} -62)`}>
      <circle r={62} fill="#10161E" />
      <circle r={30} fill="#5C6B78" />
      <g transform={`rotate(${rot})`} stroke="#10161E" strokeWidth={6}>
        <line x1={-22} y1={0} x2={22} y2={0} />
        <line x1={0} y1={-22} x2={0} y2={22} />
      </g>
    </g>
  );
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`} stroke={DP.ink} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
      {[-440, -300, -160, 300].map((cx) => <g key={cx}>{wheel(cx)}</g>)}
      <g transform={`translate(0 ${sink})`}>
        <rect x={-560} y={-150} width={980} height={34} fill="#222B35" />
        {/* tank */}
        <rect x={-540} y={-400} width={700} height={250} rx={120} fill="#7E8E9B" />
        <path d="M -500 -360 C -300 -386 0 -386 120 -360" fill="none" stroke="#C9D3DA" strokeWidth={10} opacity={0.6} />
        <rect x={-300} y={-420} width={120} height={30} rx={8} fill="#4A5864" />
        {/* cab */}
        <path d="M 190 -150 L 190 -390 L 320 -390 L 420 -250 L 420 -150 Z" fill={DP.orange} />
        <path d="M 230 -360 L 316 -360 L 384 -262 L 230 -262 Z" fill="#CFEFFF" opacity={0.85} strokeWidth={7} />
      </g>
    </g>
  );
};

/** A heavy block (a weight): dark body, handle, orange band; an optional ghost shark on its face. Origin = bottom centre. */
export const WeightBlock: React.FC<{ x: number; y: number; w: number; h: number; kind: 'shark' | 'water'; t?: number }> = ({ x, y, w, h, kind, t = 0 }) => (
  <g transform={`translate(${x} ${y})`} stroke={DP.ink} strokeWidth={9} strokeLinejoin="round">
    {kind === 'shark' ? (
      <g>
        <path d={`M ${-w * 0.5} 0 L ${-w * 0.4} ${-h} L ${w * 0.4} ${-h} L ${w * 0.5} 0 Z`} fill="#3A4856" />
        <rect x={-w * 0.45} y={-h * 0.32} width={w * 0.9} height={h * 0.14} fill={DP.orange} stroke="none" opacity={0.9} />
        <DpShark kind="meg" uid={`wb${Math.round(x)}`} x={0} y={-h * 0.62} scale={w / 1500} t={t} ghost opacity={0.9} />
      </g>
    ) : (
      <g>
        <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="#12527A" />
        <path d={`M ${-w / 2} ${-h + 22} q ${w / 8} -26 ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0 t ${w / 4} 0 V ${-h} H ${-w / 2} Z`} fill="#3FA6C6" stroke="none" opacity={0.85} />
        <rect x={-w / 2} y={-h} width={w} height={h} rx={10} fill="none" />
      </g>
    )}
  </g>
);
