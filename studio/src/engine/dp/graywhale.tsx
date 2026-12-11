import React from 'react';
import { DP } from './palette';

// GRAY WHALE (STYLE.md 2): flat vector, THICK dark outline, mottled grey body (pale blotches), NO dorsal fin (low hump + "knuckles"
// along the back), short pointed paddle flippers, arched upper jaw. Built for p03 (Monterey, May 2012: the gray whale calf the orcas killed).
// SAME UNIT SCALE AS DpHumpback (1000 units = ~15 m): calf (default) ~5 m = ~340 units; `adult` = ~13 m (x2.6).
// Local coords (calf): nose at x = +172, fluke root at x = -150, centre line y = 0. Facing right (flip = true to face left).
// Idle motion built in: fluke beat, body bob, flipper sway, all driven by t (frames). `fear` 0..1 = faster beat, small shiver.

const BODY =
  'M 174 4 C 166 -20 140 -40 100 -46 C 60 -52 10 -50 -40 -40 C -90 -30 -126 -16 -150 -8 L -152 12 C -126 22 -90 34 -40 40 C 10 46 70 44 110 34 C 146 26 168 16 174 4 Z';
const BELLY = 'M 180 10 C 150 30 100 40 40 42 C -20 44 -80 34 -150 14 L -150 120 L 180 120 Z';
const FLIPPER = 'M 60 30 C 56 56 40 78 18 92 C 12 70 22 48 38 32 Z';
const FLUKE = 'M 4 -4 C -12 -24 -34 -44 -64 -56 C -60 -34 -48 -16 -30 -1 C -48 16 -60 34 -64 56 C -34 44 -12 24 4 4 Z';
// pale mottling + a few barnacle/whale-lice patches (fewer on a calf)
const BLOTCHES: [number, number, number, number][] = [
  [110, -26, 14, 7], [70, -36, 11, 5], [30, -32, 16, 7], [-14, -30, 12, 6], [-56, -22, 15, 6], [-96, -12, 10, 5],
  [86, 0, 9, 5], [40, -8, 13, 6], [-4, -4, 10, 5], [-46, 4, 12, 5], [-90, 10, 9, 4], [130, -6, 8, 4],
];

export type DpGrayWhaleProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  /** false (default) = calf ~5 m; true = adult ~13 m on the same unit scale */
  adult?: boolean;
  /** tail beat speed multiplier (0 = frozen) */
  swim?: number;
  /** 0..1 faster beat + shiver (calf under attack) */
  fear?: number;
  rot?: number;
  opacity?: number;
  /** unique id when several share a shot (clipPath ids) */
  uid?: string;
  /** outline only, no fill */
  ghost?: boolean;
};

export const DpGrayWhale: React.FC<DpGrayWhaleProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, adult = false, swim = 1, fear = 0, rot = 0, opacity = 1, uid = 'a', ghost = false }) => {
  const f = Math.max(0, Math.min(1, fear));
  const body = '#5E6B75';
  const belly = '#B9C3C9';
  const sp = swim * (1 + f * 1.4);
  const beat = Math.sin((t * sp) / 10) * (10 + f * 6);
  const bob = Math.sin((t * sp) / 24) * 4;
  const flap = Math.sin((t * sp) / 15) * 7;
  const shiver = f > 0 ? Math.sin(t * 2.3) * 1.6 * f : 0;
  const s = scale * (adult ? 2.6 : 1);
  const sw = (ghost ? 5 : 8) / (adult ? 2.6 : 1);
  const fill = (c: string) => (ghost ? 'none' : c);
  const cid = `dpGray-${uid}`;
  return (
    <g opacity={opacity} transform={`translate(${x + shiver * s} ${y + bob * s}) rotate(${rot}) scale(${flip ? -s : s} ${s})`}>
      <defs>
        <clipPath id={cid}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '12 8' : undefined} strokeWidth={sw}>
        <g transform={`translate(-150 2) rotate(${beat})`}>
          <path d={FLUKE} fill={fill(body)} />
        </g>
        <path d={BODY} fill={fill(body)} />
        {ghost ? null : (
          <g clipPath={`url(#${cid})`} stroke="none">
            <path d={BELLY} fill={belly} opacity={0.55} />
            {BLOTCHES.map(([bx, by, rx, ry], i) => (
              <ellipse key={i} cx={bx} cy={by} rx={rx} ry={ry} transform={`rotate(${(i % 3) * 14 - 10} ${bx} ${by})`} fill="#C7CFD4" opacity={0.55} />
            ))}
            {/* throat grooves (2-4 short creases on a gray whale) */}
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M ${150 - i * 4} ${18 + i * 6} C ${120 - i * 4} ${26 + i * 6} ${96 - i * 4} ${30 + i * 6} ${76 - i * 4} ${30 + i * 6}`} fill="none" stroke={DP.ink} strokeOpacity={0.45} strokeWidth={3} />
            ))}
            {/* the one soft highlight along the back */}
            <path d="M 160 -6 C 130 -34 90 -44 40 -46 C -10 -46 -60 -36 -110 -22" fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={10} />
          </g>
        )}
        {/* low hump + dorsal "knuckles" instead of a fin */}
        <path d="M -20 -44 C -14 -56 -4 -56 2 -46" fill={fill(body)} strokeWidth={sw * 0.8} />
        {[-44, -64, -84, -104].map((kx, i) => (
          <path key={i} d={`M ${kx} ${-36 + i * 5} q 6 -${9 - i} 12 0`} fill={fill(body)} strokeWidth={sw * 0.7} />
        ))}
        {/* arched mouth line + eye */}
        <path d="M 172 8 C 150 22 118 24 92 16" fill="none" strokeWidth={sw * 0.7} />
        {ghost ? null : <circle cx={100} cy={6} r={4.5 + f * 1.5} fill={DP.ink} stroke="none" />}
        {/* blowhole bump */}
        <path d="M 126 -36 q 6 -5 12 0" fill="none" strokeWidth={sw * 0.6} />
        <g transform={`translate(60 30) rotate(${flap}) translate(-60 -30)`}>
          <path d={FLIPPER} fill={fill(body)} />
        </g>
      </g>
    </g>
  );
};

/** nose / fluke tips in local (unscaled, calf) coords — for label leaders and orca targets */
export const GRAYWHALE_POINTS = { nose: { x: 174, y: 4 }, fluke: { x: -214, y: 0 }, length: 390 };
