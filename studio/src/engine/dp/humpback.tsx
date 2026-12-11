import React from 'react';
import { clamp, lerp } from '../anim';
import { DP } from './palette';

// HUMPBACK WHALE (STYLE.md 2): flat vector, THICK dark outline, one light belly colour, one soft highlight, no gradients on the body.
// Local coords: nose at x = +500, fluke root at x = -430, centre line y = 0. Length ~1000 units * scale. Facing right (flip = true to face left).
// Idle motion is built in: fluke beat, body bob, flipper sway. All driven by t (frames).
// Story props:  flipper 0..1  = long flipper sweeps from rest (hanging back) to raised forward (THE NUDGE, p01 / p09 / p10)
//               roll 0..1     = rolls belly-up (back dark side goes down, pale chest faces the sky; the seal rests on it)
//               mouth 0..1    = lower jaw opens (baleen shows, no teeth: it is a filter feeder)
//               rake          = pale parallel rake-mark scars on the flank (p06: 1/5 to 2/5 of whales carry them)

/** Where the chest is in local coordinates when roll = 1 (use it to place a DpSeal on the whale: x, y are PRE-flip, PRE-scale). */
export const HUMPBACK_CHEST = { x: 120, y: -78 };

const BODY =
  'M 500 14 C 474 -26 408 -76 306 -98 C 200 -120 80 -124 -40 -106 C -180 -86 -312 -54 -426 -28 L -434 26 C -322 52 -190 86 -60 108 C 60 124 190 120 300 98 C 392 82 462 54 500 14 Z';
// pale underside incl. throat pleats region
const BELLY = 'M 520 20 C 440 50 340 66 250 74 C 120 88 -40 76 -200 40 L -440 10 L -440 220 L 520 220 Z';
const FLUKE =
  'M 6 -10 C -26 -64 -80 -112 -156 -150 C -150 -96 -122 -44 -82 -4 C -122 40 -150 96 -156 150 C -80 112 -26 64 6 10 Z';
const DORSAL = 'M -178 -88 C -200 -124 -232 -132 -262 -122 C -246 -106 -236 -86 -226 -66 Z';
// long flipper, drawn along +x from its root; leading edge (y < 0) is scalloped by small bumps added in the component
const FLIPPER = 'M 0 -24 C 90 -44 210 -38 334 -10 C 356 -4 356 10 334 16 C 210 44 90 44 0 26 Z';

export type DpHumpbackProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  /** 0 closed .. 1 wide open (baleen shows) */
  mouth?: number;
  /** 0 = flipper rests back along the body .. 1 = flipper raised forward (the nudge) */
  flipper?: number;
  /** 0 = normal (back up) .. 1 = belly-up (chest to the sky) */
  roll?: number;
  /** fluke beat speed multiplier (0 = frozen, only for stills) */
  swim?: number;
  rot?: number;
  opacity?: number;
  /** pale rake-mark scars on the flank */
  rake?: boolean;
  /** unique id when two humpbacks share a shot (clipPath ids) */
  uid?: string;
  /** outline only, no fill (ghost comparisons, wireframes) */
  ghost?: boolean;
};

export const DpHumpback: React.FC<DpHumpbackProps> = ({
  x = 960,
  y = 540,
  scale = 1,
  flip = false,
  t = 0,
  mouth = 0,
  flipper = 0,
  roll = 0,
  swim = 1,
  rot = 0,
  opacity = 1,
  rake = false,
  uid = 'a',
  ghost = false,
}) => {
  const body = '#33485C';
  const belly = '#DCE5EA';
  const beat = Math.sin((t * swim) / 17) * 9;
  const bob = Math.sin((t * swim) / 36) * 7;
  const sway = Math.sin((t * swim) / 26) * 4;
  const r = clamp(roll);
  // belly-up: squash the whole body through the centre line, so the back (dark) ends up below and the pale chest above
  const rollY = Math.cos(r * Math.PI);
  const rolled = r > 0.5;
  const fl = clamp(flipper);
  const flAngle = lerp(118, 28, fl) + sway * (1 - fl * 0.6);
  const sw = ghost ? 6 : 11;
  const fill = (c: string) => (ghost ? 'none' : c);
  const cid = `dpHump-${uid}`;
  const th = clamp(mouth) * 24;
  const open = clamp(mouth);
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <clipPath id={cid}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <g transform={`scale(1 ${Math.abs(rollY) < 0.04 ? 0.04 : rollY})`} strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '18 12' : undefined} strokeWidth={sw}>
        {/* fluke swings round the tail stock */}
        <g transform={`translate(-430 0) rotate(${beat})`}>
          <path d={FLUKE} fill={fill(body)} />
          {ghost ? null : <path d="M -20 0 C -60 -10 -110 -50 -140 -120 M -20 0 C -60 10 -110 50 -140 120" fill="none" stroke="#fff" strokeOpacity={0.14} strokeWidth={5} />}
        </g>
        <path d={DORSAL} fill={fill(body)} />
        <path d={BODY} fill={fill(rolled ? belly : body)} />
        {ghost ? null : (
          <g clipPath={`url(#${cid})`}>
            {/* the one light tone: belly + throat pleats (swapped sides after the roll) */}
            <path d={BELLY} fill={rolled ? body : belly} stroke="none" />
            {Array.from({ length: 9 }, (_, i) => (
              <path key={i} d={`M ${420 - i * 52} ${46 + i * 1.4} C ${400 - i * 52} ${74 + i * 2} ${396 - i * 52} ${94 + i * 2} ${410 - i * 52 - 10} ${124}`} fill="none" stroke={DP.ink} strokeOpacity={0.5} strokeWidth={3.5} />
            ))}
            {/* soft highlight along the back */}
            <path d="M 470 -10 C 400 -56 306 -88 190 -100 C 110 -108 30 -106 -60 -92" fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={24} />
            {/* knobs (tubercles) on the head, barnacle patches near the chin */}
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <circle key={i} cx={470 - i * 26} cy={-12 - i * 8.5} r={5.5} fill={DP.ink} fillOpacity={0.5} />
            ))}
            {[0, 1, 2, 3].map((i) => (
              <circle key={i} cx={430 - i * 17} cy={46 + (i % 2) * 8} r={6 - i * 0.5} fill="#E9E2D2" stroke={DP.ink} strokeWidth={2} />
            ))}
            {rake ? (
              <g stroke="#EEF3F5" strokeOpacity={0.7} strokeWidth={5} strokeLinecap="round">
                {[0, 1, 2, 3].map((i) => (
                  <line key={i} x1={-150 + i * 14} y1={-44 + i * 4} x2={-70 + i * 14} y2={22 + i * 4} />
                ))}
              </g>
            ) : null}
          </g>
        )}
        {/* mouth line + lower jaw (baleen plates, no teeth) */}
        {open > 0.04 ? (
          <g>
            <polygon points={`498,18 264,60 ${264 + 238 * Math.cos((th * Math.PI) / 180) - 4},${60 + 238 * Math.sin((th * Math.PI) / 180)}`} fill="#1B0A10" stroke={DP.ink} strokeWidth={6} />
            {Array.from({ length: 14 }, (_, i) => (
              <line key={i} x1={290 + i * 14} y1={50 - i * 1.6} x2={290 + i * 14} y2={50 - i * 1.6 + 34 * open} stroke="#C9B994" strokeWidth={4} />
            ))}
            <g transform={`rotate(${th} 264 60)`}>
              <path d="M 264 60 C 340 86 440 70 500 20 C 480 96 380 130 264 104 Z" fill={fill(belly)} stroke={DP.ink} strokeWidth={9} />
            </g>
          </g>
        ) : (
          <path d="M 498 20 C 450 52 360 66 262 58" fill="none" stroke={DP.ink} strokeWidth={7} />
        )}
        {/* eye */}
        {ghost ? null : <circle cx={262} cy={36} r={9} fill={DP.ink} />}
        {ghost ? null : <circle cx={259} cy={33} r={2.8} fill="#fff" opacity={0.9} />}
        {/* the long flipper: scalloped leading edge, barnacles at the tip */}
        <g transform={`translate(190 82) rotate(${flAngle})`}>
          <path d={FLIPPER} fill={fill(body)} />
          {ghost
            ? null
            : [0, 1, 2, 3, 4, 5, 6].map((i) => <circle key={i} cx={60 + i * 44} cy={-26 + (i % 3 === 1 ? 2 : -2) + (i > 3 ? 8 : 0)} r={9} fill={body} stroke={DP.ink} strokeWidth={5} />)}
          {ghost ? null : <path d="M 40 -4 C 140 -12 240 -8 320 0" fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={8} />}
          {ghost ? null : [0, 1, 2].map((i) => <circle key={i} cx={300 + i * 12} cy={-2 + i * 5} r={4} fill="#E9E2D2" stroke={DP.ink} strokeWidth={1.5} />)}
        </g>
      </g>
    </g>
  );
};
