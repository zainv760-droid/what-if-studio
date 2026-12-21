import React from 'react';
import { clamp, rnd } from '../anim';
import { DP } from './palette';
import { DpBeam, DpLamp } from './submersible';

// TRIESTE (dp-bigfin p05, p06): a small steel ball hanging under a giant float tank full of gasoline.
// Local coords: (0,0) = centre of the whole craft; tank spans x -420..420, y -200..0; sphere centre (0,135), radius 92.
//   drop 0..1  = ballast weights fall away (to float back up)     crack 0..1 = the outer Plexiglas window splits
//   cut        = tank cutaway showing the gasoline                 lights 0..1

export const TRIESTE_POINTS = { tank: { x: 0, y: -120 }, sphere: { x: 0, y: 135 }, window: { x: 40, y: 135 } };

export type DpTriesteProps = { x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; opacity?: number; ghost?: boolean; drop?: number; crack?: number; cut?: boolean; lights?: number };

const TANK = 'M -420 -100 C -404 -170 -340 -196 -260 -198 L 260 -198 C 340 -196 404 -170 420 -100 C 404 -34 340 -6 260 -4 L -260 -4 C -340 -6 -404 -34 -420 -100 Z';

export const DpTrieste: React.FC<DpTriesteProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, opacity = 1, ghost = false, drop = 0, crack = 0, cut = false, lights = 1 }) => {
  const line = ghost ? '#fff' : DP.ink;
  const f = (c: string) => (ghost ? 'none' : c);
  const d = clamp(drop);
  const c = clamp(crack);
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + Math.sin(t / 40) * 6}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round" stroke={line} strokeWidth={9} strokeDasharray={ghost ? '18 12' : undefined}>
      {ghost ? null : <DpBeam x={104} y={176} angle={16} len={600} o={lights} />}
      {/* conning tower + entry shaft */}
      <path d="M -46 -196 V -250 H 46 V -196" fill={f('#C9D1D6')} />
      <path d="M -62 -250 H 62" fill="none" />
      <path d={TANK} fill={f(cut ? '#2A3440' : '#C9D1D6')} strokeWidth={11} />
      {cut && !ghost ? (
        <path d={`M -396 -104 ${Array.from({ length: 13 }, (_, i) => `L ${-396 + i * 66} ${-108 + Math.sin(t / 16 + i) * 7}`).join(' ')} C 380 -44 330 -22 260 -20 L -260 -20 C -330 -22 -380 -44 -396 -104 Z`} fill="#C9A447" opacity={0.8} stroke="none" />
      ) : null}
      {ghost ? null : (
        <g fill="none">
          <path d="M -360 -166 C -300 -184 -180 -184 300 -180" stroke="#fff" strokeOpacity={cut ? 0.2 : 0.6} strokeWidth={16} />
          {[-240, -80, 80, 240].map((i) => <line key={i} x1={i} y1={-196} x2={i} y2={-6} stroke={DP.ink} strokeOpacity={0.3} strokeWidth={4} />)}
        </g>
      )}
      <rect x={-30} y={-6} width={60} height={60} fill={f('#7D8894')} />
      {/* ballast hoppers on both sides of the sphere + the weights that fall */}
      {[-1, 1].map((s) => (
        <g key={s}>
          <path d={`M ${s * 130} -4 L ${s * 216} -4 L ${s * 196} 78 L ${s * 150} 78 Z`} fill={f('#596675')} />
          {!ghost
            ? Array.from({ length: 14 }, (_, i) => {
                if (d <= 0) return null;
                const k = clamp(d * 1.8 - rnd(61, i + s * 20 + 20) * 0.8);
                if (k <= 0) return null;
                return <circle key={i} cx={s * (173 + (rnd(62, i) - 0.5) * 60)} cy={84 + k * k * (260 + rnd(63, i) * 200)} r={7} fill="#3B4450" strokeWidth={4} opacity={1 - k * 0.6} />;
              })
            : null}
        </g>
      ))}
      {/* the crew sphere */}
      <circle cx={0} cy={135} r={92} fill={f('#8F9AA6')} strokeWidth={11} />
      {ghost ? null : <path d="M -66 118 A 68 68 0 0 1 -6 68" fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={11} />}
      <circle cx={40} cy={135} r={31} fill={f('#3A4553')} />
      <circle cx={40} cy={135} r={21} fill={f('#0D2233')} strokeWidth={5} />
      {c > 0 && !ghost ? (
        <g fill="none" stroke="#F4F7FA" strokeWidth={3}>
          {['M 22 126 L 34 134 L 36 146 L 48 156', 'M 34 134 L 50 128 L 60 118', 'M 36 146 L 24 152'].map((p, i) => (
            <path key={i} d={p} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(c * 2 - i * 0.5)} />
          ))}
        </g>
      ) : null}
      {ghost ? null : <DpLamp x={84} y={176} on={lights} r={14} />}
    </g>
  );
};
