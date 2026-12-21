import React from 'react';
import { clamp, easeInOut, lerp, rnd } from '../anim';
import { DP } from './palette';
import { DpBeam, DpLamp } from './submersible';

// LANDER (dp-bigfin p10): plain steel frame + camera + lamp + dead fish on a bait arm, sitting on the floor.
// Local coords: (0,0) = floor under the middle of the frame; frame about 300 wide, 420 tall; bait at (250,-40).
//   swarm 0..1 = amphipods and snailfish pour in to the bait      lights 0..1
// DpAmphipod / DpSnailfish can also be used alone.

export const LANDER_POINTS = { camera: { x: 30, y: -270 }, bait: { x: 250, y: -40 }, top: { x: 0, y: -440 } };

type Critter = { x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; opacity?: number };

export const DpAmphipod: React.FC<Critter> = ({ x = 0, y = 0, scale = 1, flip = false, t = 0, rot = 0, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinecap="round" strokeLinejoin="round">
    {[-14, -4, 6, 16].map((lx, i) => (
      <path key={i} d={`M ${lx} 6 l ${-4 + Math.sin(t / 3 + i * 1.6) * 7} 16`} fill="none" stroke="#B98F7C" strokeWidth={4} />
    ))}
    <path d="M -30 8 C -28 -20 16 -26 30 -2 C 16 -6 -6 4 -30 8 Z" fill="#E3BFAE" stroke={DP.ink} strokeWidth={5} />
    {[-14, -2, 10].map((lx) => <path key={lx} d={`M ${lx} -15 q 6 10 2 17`} fill="none" stroke={DP.ink} strokeOpacity={0.5} strokeWidth={2.5} />)}
    <path d="M 28 -4 q 18 -12 28 -4" fill="none" stroke="#E3BFAE" strokeWidth={3} />
    <circle cx={20} cy={-7} r={3.5} fill={DP.ink} />
  </g>
);

export const DpSnailfish: React.FC<Critter> = ({ x = 0, y = 0, scale = 1, flip = false, t = 0, rot = 0, opacity = 1 }) => {
  const w = Math.sin(t / 8) * 12;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round">
      <path d={`M 80 0 C 74 -44 10 -48 -30 -22 C -70 -8 -100 ${w - 16} -132 ${w * 1.4} C -100 ${w + 10} -66 16 -30 24 C 14 44 72 34 80 0 Z`} fill="#E6C9CF" fillOpacity={0.93} stroke={DP.ink} strokeWidth={7} />
      <path d="M 14 14 q -26 8 -34 34 q 28 -2 42 -20 Z" fill="#D5ADB6" stroke={DP.ink} strokeWidth={5} />
      <circle cx={52} cy={-10} r={6} fill={DP.ink} />
      <path d="M 78 10 q -12 8 -24 6" fill="none" stroke={DP.ink} strokeWidth={4} />
    </g>
  );
};

export type DpLanderProps = { x?: number; y?: number; scale?: number; flip?: boolean; t?: number; opacity?: number; ghost?: boolean; lights?: number; swarm?: number };

export const DpLander: React.FC<DpLanderProps> = ({ x = 960, y = 900, scale = 1, flip = false, t = 0, opacity = 1, ghost = false, lights = 1, swarm = 0 }) => {
  const line = ghost ? '#fff' : DP.ink;
  const f = (c: string) => (ghost ? 'none' : c);
  const s = clamp(swarm);
  const tube = 'M -150 0 L -90 -380 L 90 -380 L 150 0 M -124 -170 H 124 M -102 -300 H 102 M -124 -170 L 102 -300 M 0 -380 V -420 M 118 -130 L 250 -54';
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round">
      {!ghost ? <DpBeam x={84} y={-250} angle={42} len={470} spread={20} o={lights} /> : null}
      <path d={tube} fill="none" stroke={line} strokeWidth={26} strokeDasharray={ghost ? '18 12' : undefined} />
      {!ghost ? <path d={tube} fill="none" stroke="#8C99A8" strokeWidth={12} /> : null}
      <g stroke={line} strokeWidth={8}>
        {[-150, 150].map((fx) => <rect key={fx} x={fx - 34} y={-16} width={68} height={24} rx={6} fill={f('#3A4553')} />)}
        <circle cx={0} cy={-446} r={34} fill={f('#D98A2B')} />
        <rect x={-30} y={-298} width={96} height={60} rx={14} fill={f('#2B3440')} />
        <circle cx={66} cy={-268} r={20} fill={f('#0D2233')} strokeWidth={6} />
        {/* dead fish bait */}
        <g transform="translate(250 -40)">
          <path d="M -38 0 C -16 -26 26 -24 46 -2 C 26 20 -16 24 -38 0 L -62 -18 V 18 Z" fill={f('#9FB2BC')} strokeWidth={6} />
          {!ghost ? <path d="M 22 -10 l 10 10 M 32 -10 l -10 10" strokeWidth={3} /> : null}
        </g>
      </g>
      {!ghost ? <DpLamp x={84} y={-226} on={lights} r={15} /> : null}
      {!ghost && s > 0
        ? Array.from({ length: 14 }, (_, i) => {
            const k = easeInOut(clamp(s * 1.6 - rnd(81, i) * 0.6));
            if (k <= 0) return null;
            const side = i % 2 ? 1 : -1;
            const tx = 250 + (rnd(82, i) - 0.5) * 150;
            const ty = -34 + (rnd(83, i) - 0.5) * 66;
            return <DpAmphipod key={i} x={lerp(250 + side * (500 + rnd(84, i) * 300), tx, k)} y={lerp(-60 - rnd(85, i) * 300, ty, k) + Math.sin(t / 6 + i) * 5} scale={0.8 + rnd(86, i) * 0.5} flip={side > 0} t={t + i * 7} />;
          })
        : null}
      {!ghost && s > 0.2 ? (
        <g opacity={clamp((s - 0.2) * 3)}>
          <DpSnailfish x={lerp(800, 385, easeInOut(s))} y={-90 + Math.sin(t / 22) * 8} flip t={t} />
          <DpSnailfish x={lerp(-520, 40, easeInOut(s))} y={-60 + Math.sin(t / 26) * 8} scale={0.75} t={t + 20} />
        </g>
      ) : null}
    </g>
  );
};
