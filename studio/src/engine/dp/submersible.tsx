import React from 'react';
import { clamp } from '../anim';
import { DP } from './palette';

// CREW SUBMERSIBLE (dp-bigfin p01, p02-p05, p09, p14, p15): titanium SPHERE (the crew cabin) + window + cold WHITE lights.
// Local coords: (0,0) = sphere centre, sphere radius 110 * crew. Faces right (window + lamps to the right).
//   frame      = skids, side frame and thrusters around the sphere (false = bare ball, for the p04 diagrams)
//   foam 0..1  = block of syntactic foam on top (grows with the value)
//   battery 0..1 = battery packs under the sphere
//   crew       = sphere size factor (p04 loop: bigger sphere -> more foam -> bigger batteries)
//   lights 0..1, beam = beam length (0 = lamps glow without cones)
//   cutaway    = shows the thick wall and one seated person inside

export type DpSubmersibleProps = {
  x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; opacity?: number; ghost?: boolean;
  frame?: boolean; foam?: number; battery?: number; crew?: number; lights?: number; beam?: number; cutaway?: boolean;
};

export const SUB_POINTS = { window: { x: 56, y: -6 }, lamp: { x: 176, y: 62 }, top: { x: 0, y: -110 } };

/** Cold white light cone from (x,y) towards `angle` degrees. Shared by all DP vehicles. */
export const DpBeam: React.FC<{ x: number; y: number; angle?: number; len?: number; spread?: number; o?: number }> = ({ x, y, angle = 8, len = 900, spread = 15, o = 1 }) => {
  if (o <= 0 || len <= 0) return null;
  const p = (d: number, r: number) => `${x + Math.cos((d * Math.PI) / 180) * r},${y + Math.sin((d * Math.PI) / 180) * r}`;
  return (
    <g style={{ mixBlendMode: 'screen' }}>
      {[1, 0.55].map((k, i) => (
        <polygon key={i} points={`${x},${y - 8} ${p(angle - spread * k, len)} ${p(angle + spread * k, len)} ${x},${y + 8}`} fill="#DCEBFF" opacity={o * (i ? 0.13 : 0.09)} filter="url(#dpSoft)" />
      ))}
    </g>
  );
};

/** A lamp head: dark housing + white glow. */
export const DpLamp: React.FC<{ x: number; y: number; on?: number; r?: number }> = ({ x, y, on = 1, r = 18 }) => (
  <g>
    {on > 0 ? <circle cx={x + r * 0.5} cy={y} r={r * 3.2} fill="#EAF4FF" opacity={0.3 * on} filter="url(#dpSoft)" /> : null}
    <rect x={x - r} y={y - r * 0.8} width={r * 1.6} height={r * 1.6} rx={r * 0.4} fill="#2B3440" stroke={DP.ink} strokeWidth={6} />
    <ellipse cx={x + r * 0.7} cy={y} rx={r * 0.4} ry={r * 0.72} fill={on > 0.5 ? '#FFFFFF' : '#8794A3'} stroke={DP.ink} strokeWidth={4} />
  </g>
);

export const DpSubmersible: React.FC<DpSubmersibleProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, opacity = 1, ghost = false, frame = true, foam = 0.6, battery = 0.5, crew = 1, lights = 1, beam = 800, cutaway = false }) => {
  const R = 110 * crew;
  const line = ghost ? '#fff' : DP.ink;
  const f = (c: string) => (ghost ? 'none' : c);
  const fh = 30 + clamp(foam) * 120;
  const w = R + 60;
  const spin = Math.sin(t / 2);
  const bob = Math.sin(t / 34) * 6;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round" stroke={line} strokeWidth={9} strokeDasharray={ghost ? '18 12' : undefined}>
      {!ghost && beam > 0 && frame ? <DpBeam x={w + 8} y={R * 0.5} len={beam} o={lights} /> : null}
      {frame ? (
        <g>
          <path d={`M ${-w} ${-R * 0.5} V ${R + 34} M ${w - 14} ${-R * 0.5} V ${R + 34} M ${-w - 20} ${R + 40} H ${w + 10}`} fill="none" stroke={line} strokeWidth={24} />
          {ghost ? null : <path d={`M ${-w} ${-R * 0.5} V ${R + 34} M ${w - 14} ${-R * 0.5} V ${R + 34} M ${-w - 20} ${R + 40} H ${w + 10}`} fill="none" stroke="#596675" strokeWidth={11} />}
          {/* stern thruster */}
          <g transform={`translate(${-w - 30} ${R * 0.15})`}>
            <rect x={-30} y={-42} width={62} height={84} rx={16} fill={f('#3A4553')} />
            <ellipse cx={-40} cy={0} rx={9} ry={14 + Math.abs(spin) * 26} fill={f('#8C99A8')} strokeWidth={5} />
          </g>
          {battery > 0
            ? [-1, 0, 1].map((i) => <rect key={i} x={i * 60 - 26} y={R + 2} width={52} height={24 + clamp(battery) * 28} rx={8} fill={f('#27303B')} strokeWidth={6} />)
            : null}
        </g>
      ) : null}
      {/* titanium sphere */}
      <circle r={R} fill={f('#9AA6B2')} strokeWidth={11} />
      {ghost ? null : (
        <g fill="none">
          <path d={`M ${-R * 0.72} ${-R * 0.2} A ${R * 0.76} ${R * 0.76} 0 0 1 ${-R * 0.1} ${-R * 0.74}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={R * 0.11} />
          <path d={`M ${R * 0.86} ${R * 0.3} A ${R * 0.9} ${R * 0.9} 0 0 1 ${-R * 0.5} ${R * 0.76}`} stroke="#5D6976" strokeWidth={R * 0.16} />
          <path d={`M ${-R} 0 Q 0 ${R * 0.28} ${R} 0`} stroke={DP.ink} strokeOpacity={0.35} strokeWidth={4} />
        </g>
      )}
      {cutaway ? (
        <g>
          <circle r={R * 0.76} fill={f('#17212E')} strokeWidth={8} />
          {/* one seated crew member */}
          <g transform={`scale(${R / 110})`} strokeWidth={6}>
            <circle cx={-8} cy={-30} r={17} fill={f(DP.skin)} />
            <path d="M -30 -8 C -10 -20 8 -10 6 6 L 4 34 L 38 36 L 42 62 L 24 62 L 20 52 L -28 52 Z" fill={f(DP.orange)} />
          </g>
        </g>
      ) : (
        <g transform={`translate(${R * 0.5} ${-R * 0.06})`}>
          <circle r={R * 0.34} fill={f('#3A4553')} />
          <circle r={R * 0.23} fill={f('#0D2233')} strokeWidth={6} />
          {ghost ? null : <circle r={R * 0.23} fill="#FFD9A0" opacity={0.28} stroke="none" />}
          {ghost ? null : <path d={`M ${-R * 0.14} ${-R * 0.04} Q ${-R * 0.1} ${-R * 0.14} 0 ${-R * 0.16}`} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={6} />}
        </g>
      )}
      {/* syntactic foam block on top (tiny hollow spheres shown as dots) */}
      {foam > 0 && frame ? (
        <g transform={`translate(0 ${-R - 8})`}>
          <path d={`M ${-w - 14} 0 V ${-fh + 26} Q ${-w - 14} ${-fh} ${-w + 16} ${-fh} H ${w - 24} Q ${w + 10} ${-fh} ${w + 10} ${-fh + 34} V 0 Z`} fill={f('#D98A2B')} />
          {ghost
            ? null
            : Array.from({ length: Math.max(1, Math.floor((fh - 22) / 22) + 1) }, (_, row) =>
                Array.from({ length: Math.floor((w * 2 - 40) / 24) }, (_, col) => (
                  <circle key={`${row}-${col}`} cx={-w + 12 + col * 24 + (row % 2) * 12} cy={-14 - row * 22} r={7} fill="none" stroke="#8A5215" strokeWidth={2.5} />
                )),
              )}
        </g>
      ) : null}
      {frame && !ghost ? (
        <g>
          <DpLamp x={w - 6} y={R * 0.5} on={lights} />
          <DpLamp x={w - 18} y={R + 8} on={lights} r={14} />
        </g>
      ) : null}
    </g>
  );
};
