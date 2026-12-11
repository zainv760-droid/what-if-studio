import React from 'react';
import { DP } from './palette';

// ICE FLOE (Antarctic): a flat slab of white ice seen from the side, half above the waterline, half under water. Thick dark outline above water,
// pale translucent block below. It rocks gently on its own (never static) and harder when `rock` is raised (orca wave-wash, p01 / p02).
// LOCAL COORDS: origin = centre of the TOP surface. y = 0 is the surface things stand on, the waterline is at y = h, the underwater bottom at y = h + depth.
// `children` are drawn in those local coords INSIDE the rocking group, so a DpSeal at (0, 0) stands on the floe and rocks with it.
// Place it with x, y = the point where the surface centre sits in the shot.

export type DpIceFloeProps = {
  x?: number;
  y?: number;
  /** width of the top surface */
  w?: number;
  /** thickness above the waterline */
  h?: number;
  /** how deep the pale underwater part goes */
  depth?: number;
  t?: number;
  /** extra rocking in degrees (default is a gentle idle sway) */
  rock?: number;
  scale?: number;
  opacity?: number;
  /** show the waterline ripples */
  ripples?: boolean;
  children?: React.ReactNode;
};

export const DpIceFloe: React.FC<DpIceFloeProps> = ({ x = 960, y = 640, w = 620, h = 70, depth = 150, t = 0, rock = 0, scale = 1, opacity = 1, ripples = true, children }) => {
  const a = Math.sin(t / 44) * (1.1 + rock) + Math.sin(t / 19 + 1.3) * rock * 0.35;
  const bob = Math.sin(t / 31) * 5 + Math.sin(t / 13) * rock * 2.5;
  const hw = w / 2;
  const top = `M ${-hw} ${h * 0.25} L ${-hw * 0.82} ${-4} L ${-hw * 0.55} ${3} L ${-hw * 0.3} ${-7} L ${hw * 0.05} ${2} L ${hw * 0.38} ${-6} L ${hw * 0.7} ${2} L ${hw} ${h * 0.2} L ${hw - 14} ${h} L ${-hw + 14} ${h} Z`;
  const under = `M ${-hw + 14} ${h} L ${-hw * 0.84} ${h + depth * 0.55} L ${-hw * 0.5} ${h + depth * 0.9} L ${-hw * 0.12} ${h + depth} L ${hw * 0.3} ${h + depth * 0.82} L ${hw * 0.7} ${h + depth * 0.6} L ${hw - 14} ${h} Z`;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) scale(${scale})`}>
      <g transform={`rotate(${a} 0 ${h})`}>
        {/* underwater block: pale, translucent, light faceting */}
        <path d={under} fill="#8ED0E6" fillOpacity={0.42} stroke="#CFF3FF" strokeOpacity={0.5} strokeWidth={4} strokeLinejoin="round" strokeDasharray="14 10" />
        <path d={`M ${-hw * 0.3} ${h} L ${-hw * 0.12} ${h + depth} L ${hw * 0.3} ${h + depth * 0.82} L ${hw * 0.1} ${h} Z`} fill="#CFF3FF" fillOpacity={0.12} />
        {/* things standing on the floe (seal) */}
        {children}
        {/* the slab above water: white top, blue-grey shaded side, thick outline */}
        <g strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={9}>
          <path d={top} fill="#E3EEF2" />
        </g>
        <path d={`M ${hw * 0.12} ${h} L ${hw * 0.3} ${h * 0.2} L ${hw - 14} ${h} Z`} fill="#8FB4C6" fillOpacity={0.55} />
        <path d={`M ${-hw + 14} ${h} L ${-hw * 0.74} ${h * 0.3} L ${-hw * 0.4} ${h} Z`} fill="#8FB4C6" fillOpacity={0.4} />
        {/* soft highlight on the top edge */}
        <path d={`M ${-hw * 0.8} ${-2} L ${-hw * 0.55} ${5} L ${-hw * 0.3} ${-5} L ${hw * 0.05} ${4}`} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={4} strokeLinecap="round" />
      </g>
      {ripples ? (
        <g fill="none" stroke="#CFF3FF" strokeLinecap="round" strokeWidth={4}>
          {[0, 1, 2].map((i) => {
            const k = (t / 60 + i / 3) % 1;
            const rw = hw * (1.02 + k * 0.28);
            return <ellipse key={i} cx={0} cy={h + 4} rx={rw} ry={9 + k * 6} strokeOpacity={0.5 * (1 - k)} />;
          })}
        </g>
      ) : null}
    </g>
  );
};

/** Alias: the brief calls it IceFloe. */
export const IceFloe = DpIceFloe;
