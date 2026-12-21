import React from 'react';
import { clamp, lerp } from '../anim';
import { DP } from './palette';
import { DpBeam, DpLamp } from './submersible';

// TETHER (dp-bigfin p08): fibre-optic cable from the ship (x1,y1) down to a robot (x2,y2), with the robot (DpROV).
//   tug 0..1  = currents / waves yank the line        snag = {x,y} rock point the cable catches on (draws the ridge, rock=false to hide)
//   snap 0..1 = the cable breaks at the snag (or middle): both ends recoil, the robot sinks
//   robot = false to draw only the cable

export type DpTetherProps = { t?: number; x1?: number; y1?: number; x2?: number; y2?: number; tug?: number; snag?: { x: number; y: number }; rock?: boolean; snap?: number; robot?: boolean; robotScale?: number; lights?: number; opacity?: number };

/** Small tethered robot (ROV). (0,0) = middle, faces right, ~220 wide. */
export const DpROV: React.FC<{ x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; lights?: number }> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, lights = 1 }) => (
  <g transform={`translate(${x} ${y + Math.sin(t / 24) * 4}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" stroke={DP.ink} strokeWidth={8}>
    <DpBeam x={112} y={20} angle={14} len={430} o={lights} />
    <rect x={-112} y={-30} width={224} height={104} rx={14} fill="#414D5C" />
    <path d="M -112 -30 V -58 Q -112 -76 -92 -76 H 92 Q 112 -76 112 -58 V -30 Z" fill="#E2A62B" />
    <circle cx={58} cy={18} r={24} fill="#0D2233" />
    <circle cx={-44} cy={22} r={28} fill="#27303B" />
    <path d={`M -44 ${22 - 20 * Math.abs(Math.sin(t / 2))} V ${22 + 20 * Math.abs(Math.sin(t / 2))}`} stroke="#8C99A8" />
    <path d="M -96 88 H 96 M -70 74 V 88 M 70 74 V 88" fill="none" />
    <DpLamp x={106} y={-6} on={lights} r={14} />
    <DpLamp x={106} y={46} on={lights} r={14} />
  </g>
);

export const DpTether: React.FC<DpTetherProps> = ({ t = 0, x1 = 960, y1 = -20, x2 = 960, y2 = 760, tug = 0, snag, rock = true, snap = 0, robot = true, robotScale = 1, lights = 1, opacity = 1 }) => {
  const k = clamp(tug);
  const s = clamp(snap);
  const m = snag ?? { x: (x1 + x2) / 2 + 80, y: (y1 + y2) / 2 };
  const wob = (n: number) => Math.sin(t / (9 + n * 4) + n * 2) * (14 + k * 70);
  const rx = x2 + Math.sin(t / 21) * k * 26;
  const ry = y2 + s * s * 260 + Math.sin(t / 13) * k * 14;
  const top = { x: m.x + s * -90, y: m.y - s * 150 };
  const bot = { x: m.x + s * 110, y: m.y + s * 190 };
  const upper = `M ${x1} ${y1} C ${x1 + wob(0)} ${lerp(y1, top.y, 0.35)} ${top.x + wob(1) - s * 120} ${lerp(y1, top.y, 0.75)} ${top.x} ${top.y}`;
  const lower = `M ${bot.x} ${bot.y} C ${bot.x + wob(2) + s * 130} ${lerp(bot.y, ry, 0.3)} ${rx + wob(3)} ${lerp(bot.y, ry, 0.7)} ${rx} ${ry - 76 * robotScale}`;
  const cable = (d: string) => (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke={DP.ink} strokeWidth={16} />
      <path d={d} stroke="#E2A62B" strokeWidth={7} />
    </g>
  );
  return (
    <g opacity={opacity}>
      {snag && rock ? (
        <path d={`M ${m.x - 20} ${m.y} L ${m.x + 70} ${m.y - 46} L ${m.x + 130} ${m.y + 10} L ${m.x + 230} ${m.y - 30} L ${m.x + 420} 1140 L ${m.x - 40} 1140 L ${m.x + 30} ${m.y + 130} Z`} fill="#161D27" stroke={DP.ink} strokeWidth={10} strokeLinejoin="round" />
      ) : null}
      {snag || s > 0 ? (
        <g>
          {cable(upper)}
          {cable(lower)}
        </g>
      ) : (
        cable(`M ${x1} ${y1} C ${x1 + wob(0)} ${lerp(y1, ry, 0.35)} ${rx + wob(3)} ${lerp(y1, ry, 0.65)} ${rx} ${ry - 76 * robotScale}`)
      )}
      {s > 0 && s < 0.5 ? (
        <g stroke={DP.yellow} strokeWidth={6} strokeLinecap="round" opacity={1 - s * 2}>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const a = (i / 6) * Math.PI * 2 + 0.4;
            return <line key={i} x1={m.x + Math.cos(a) * (24 + s * 90)} y1={m.y + Math.sin(a) * (24 + s * 90)} x2={m.x + Math.cos(a) * (50 + s * 140)} y2={m.y + Math.sin(a) * (50 + s * 140)} />;
          })}
        </g>
      ) : null}
      {robot ? <DpROV x={rx} y={ry} scale={robotScale} t={t} rot={s * 24} lights={lights * (s > 0.1 ? (s > 0.6 ? 0 : 0.5) : 1)} /> : null}
    </g>
  );
};
