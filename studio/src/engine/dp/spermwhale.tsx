import React from 'react';
import { clamp } from '../anim';
import { DP } from './palette';

// SPERM WHALE (dp-bigfin p03). SAME UNIT SCALE as DpHumpback: at equal `scale` the two are about the same length.
// Local coords: nose (square head front) at x = +500, fluke root x = -430, centre y = 0. Facing right.
// Huge box head (about a third of the body), thin lower jaw slung underneath, wrinkled skin, hump + knuckles, broad flukes.
// Sonar: <DpSoundWave x={whaleX + SPERMWHALE_POINTS.nose.x*scale} ... kind="click" /> . Dive: use rot (e.g. 40).

export const SPERMWHALE_POINTS = { nose: { x: 500, y: 0 }, eye: { x: 140, y: 40 }, fluke: { x: -560, y: 0 }, length: 1100 };

export type DpSpermWhaleProps = { x?: number; y?: number; scale?: number; flip?: boolean; t?: number; mouth?: number; swim?: number; rot?: number; opacity?: number; uid?: string; ghost?: boolean };

const BODY =
  'M 470 -96 C 505 -92 512 -70 510 -20 L 506 34 C 504 58 486 66 456 66 L 190 72 C 100 100 -40 104 -170 70 C -270 46 -360 30 -436 20 L -436 -20 C -400 -30 -360 -38 -326 -44 C -316 -62 -290 -62 -280 -50 C -262 -56 -236 -72 -214 -66 C -190 -96 -140 -110 -96 -100 C 40 -122 320 -118 470 -96 Z';
const FLUKE = 'M 8 -12 C -20 -70 -76 -124 -150 -150 C -134 -96 -112 -44 -96 0 C -112 44 -134 96 -150 150 C -76 124 -20 70 8 12 Z';

export const DpSpermWhale: React.FC<DpSpermWhaleProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, mouth = 0, swim = 1, rot = 0, opacity = 1, uid = 'a', ghost = false }) => {
  const body = ghost ? 'none' : '#4A5560';
  const line = ghost ? '#fff' : DP.ink;
  const beat = Math.sin((t * swim) / 18) * 10;
  const bob = Math.sin((t * swim) / 38) * 6;
  const jaw = clamp(mouth) * 22;
  const cid = `dpSperm-${uid}`;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round" stroke={line} strokeWidth={ghost ? 6 : 11} strokeDasharray={ghost ? '18 12' : undefined}>
      <defs>
        <clipPath id={cid}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <g transform={`translate(-430 0) rotate(${beat})`}>
        <path d={FLUKE} fill={body} />
      </g>
      {/* narrow lower jaw, hinged far back */}
      <g transform={`rotate(${jaw} 190 66)`}>
        <path d="M 190 62 L 424 76 C 444 80 440 96 420 96 C 340 102 250 100 180 80 Z" fill={ghost ? 'none' : '#77828C'} strokeWidth={8} />
        {ghost
          ? null
          : jaw > 2
            ? Array.from({ length: 11 }, (_, i) => <path key={i} d={`M ${236 + i * 17} 76 l 6 -15 l 6 15 Z`} fill="#EDEAE0" strokeWidth={3} />)
            : null}
      </g>
      <path d={BODY} fill={body} />
      {ghost ? null : (
        <g clipPath={`url(#${cid})`} fill="none">
          {/* pale lip patch, wrinkles behind the head, soft highlight */}
          <path d="M 180 60 C 300 48 420 46 510 44 L 510 80 L 180 90 Z" fill="#C3CCD2" stroke="none" opacity={0.85} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M ${110 - i * 6} ${-60 + i * 21} C ${20 - i * 8} ${-52 + i * 21} ${-120} ${-66 + i * 21} ${-270 + i * 10} ${-36 + i * 12}`} stroke={DP.ink} strokeOpacity={0.3} strokeWidth={4} />
          ))}
          <path d="M 462 -84 C 330 -102 120 -106 -80 -86" stroke="#fff" strokeOpacity={0.17} strokeWidth={24} />
          <path d="M 180 -100 C 210 -40 214 10 196 56" stroke={DP.ink} strokeOpacity={0.35} strokeWidth={6} />
        </g>
      )}
      {ghost ? null : (
        <g>
          <path d="M 462 -96 q 14 -12 30 -2" fill="none" strokeWidth={7} />
          <circle cx={140} cy={40} r={11} fill={DP.ink} stroke="none" />
          <circle cx={137} cy={36} r={3.5} fill="#fff" stroke="none" />
        </g>
      )}
      <g transform={`translate(80 72) rotate(${34 + Math.sin(t / 24) * 6})`}>
        <path d="M 0 -20 C -40 -10 -110 4 -128 34 C -132 52 -108 56 -84 50 C -40 40 -6 20 14 4 Z" fill={body} />
      </g>
    </g>
  );
};
