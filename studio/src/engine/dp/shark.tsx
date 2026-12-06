import React from 'react';
import { DP } from './palette';

// SHARK (STYLE.md 2): flat vector, THICK dark outline, one belly colour, one soft highlight, no gradients on the body.
// Local coords: nose at x = +500, tail at x = -540, centre line y = 0. Length ~1040 units * scale. Facing right (flip = true to face left).
// Idle motion is built in: tail swing, body bob, pectoral flap. All driven by t (frames).

const BODY =
  'M 500 16 C 452 -26 345 -86 195 -106 C 130 -115 80 -118 48 -119 C -40 -118 -150 -96 -240 -78 C -320 -62 -390 -48 -440 -36 L -440 36 C -380 52 -300 70 -200 92 C -100 110 20 112 120 100 C 230 86 360 66 440 42 C 470 34 492 26 500 16 Z';
const BELLY = 'M 520 22 C 420 40 300 40 180 48 C 20 58 -180 40 -445 8 L -445 200 L 520 200 Z';
const TAIL = 'M 24 -36 C 0 -90 -30 -160 -72 -222 C -76 -150 -58 -90 -42 -20 C -52 30 -66 90 -100 150 C -62 120 -20 70 24 38 Z';
const DORSAL = 'M 70 -112 C 30 -190 -20 -245 -80 -270 C -78 -200 -100 -140 -150 -98 Z';
const PECT = 'M 150 70 C 100 140 20 200 -60 230 C -30 170 10 120 40 92 Z';
const HIGHLIGHT = 'M 470 0 C 400 -40 310 -80 190 -92 C 120 -100 40 -100 -60 -86';

export type DpSharkProps = {
  kind?: 'meg' | 'white';
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  /** 0 closed .. 1 wide open (teeth show) */
  mouth?: number;
  /** tail beat speed multiplier (the shark must never stand still: 0 = frozen, use only for stills) */
  swim?: number;
  rot?: number;
  opacity?: number;
  /** unique id when two sharks share a shot (clipPath ids) */
  uid?: string;
  /** outline only, no fill (used under wireframes / ghost comparisons) */
  ghost?: boolean;
};

export const DpShark: React.FC<DpSharkProps> = ({ kind = 'meg', x = 960, y = 540, scale = 1, flip = false, t = 0, mouth = 0, swim = 1, rot = 0, opacity = 1, uid = 'a', ghost = false }) => {
  const meg = kind === 'meg';
  const body = meg ? DP.megBody : DP.gwBody;
  const belly = meg ? DP.megBelly : DP.gwBelly;
  const stout = meg ? 1.22 : 0.96;
  const beat = Math.sin((t * swim) / 14) * 8;
  const bob = Math.sin((t * swim) / 30) * 6;
  const flap = Math.sin((t * swim) / 20) * 5;
  const sw = ghost ? 6 : 11;
  const fill = (c: string) => (ghost ? 'none' : c);
  const cid = `dpShark-${kind}-${uid}`;
  // lower jaw rotation (clockwise = front of jaw goes down)
  const th = (mouth * 30 * Math.PI) / 180;
  const tipX = 330 + 162 * Math.cos(th) + 22 * Math.sin(th);
  const tipY = 64 + 162 * Math.sin(th) - 22 * Math.cos(th);
  const toothN = 7;
  const tSize = (meg ? 24 : 15) * (0.45 + 0.55 * Math.min(1, mouth * 2));
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <clipPath id={cid}>
          <path d={BODY} transform={`scale(1 ${stout})`} />
        </clipPath>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '18 12' : undefined} strokeWidth={sw}>
        {/* tail swings around the peduncle */}
        <g transform={`translate(-440 0) rotate(${beat}) scale(1 ${stout})`}>
          <path d={TAIL} fill={fill(body)} />
        </g>
        <path d={DORSAL} fill={fill(body)} transform={`scale(1 ${stout})`} />
        <g transform={`scale(1 ${stout})`}>
          <path d={BODY} fill={fill(body)} />
        </g>
        {ghost ? null : (
          <>
            <g clipPath={`url(#${cid})`}>
              <g transform={`scale(1 ${stout})`}>
                <path d={BELLY} fill={belly} stroke="none" />
                {/* the one soft highlight tone, along the back */}
                <path d={HIGHLIGHT} fill="none" stroke="#fff" strokeOpacity={0.16} strokeWidth={26} />
              </g>
            </g>
            {/* seam plug: hides the join between body and swinging tail */}
            <rect x={-452} y={-30 * stout} width={26} height={62 * stout} fill={body} stroke="none" />
            <g transform={`scale(1 ${stout})`}>
              <path d={BODY} fill="none" />
            </g>
          </>
        )}
        {/* pectoral fin */}
        <g transform={`translate(150 ${80 * stout}) rotate(${flap}) translate(-150 ${-80})`}>
          <path d={PECT} fill={fill(body)} />
        </g>
        {/* gills */}
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={`M ${215 - i * 16} ${-62 * stout} C ${205 - i * 16} ${-30 * stout} ${205 - i * 16} ${0} ${215 - i * 16} ${22 * stout}`} fill="none" strokeWidth={5} stroke={DP.ink} strokeOpacity={0.8} />
        ))}
      </g>
      {/* eye */}
      {ghost ? null : <circle cx={385} cy={-20 * stout} r={meg ? 10 : 12} fill={DP.ink} />}
      {ghost ? null : <circle cx={381} cy={-24 * stout} r={3} fill="#fff" opacity={0.9} />}
      {/* mouth */}
      <g transform={`scale(1 ${stout})`} strokeLinejoin="round" strokeLinecap="round">
        {mouth > 0.04 ? (
          <>
            <polygon points={`498,24 330,62 ${tipX},${tipY}`} fill="#1B0A10" stroke={DP.ink} strokeWidth={6} />
            <g transform={`rotate(${mouth * 30} 330 64)`}>
              <path d="M 330 62 C 400 82 470 66 492 42 C 480 92 400 122 330 102 Z" fill={fill(belly)} stroke={DP.ink} strokeWidth={8} />
              {Array.from({ length: toothN }, (_, i) => {
                const px = 345 + i * 21;
                return <polygon key={i} points={`${px - 8},${72 + i * -1.2} ${px + 8},${72 + i * -1.2} ${px},${72 - tSize - i * -1}`} fill="#fff" stroke={DP.ink} strokeWidth={2.5} />;
              })}
            </g>
          </>
        ) : (
          <path d="M 498 24 C 440 52 380 64 330 62" fill="none" stroke={DP.ink} strokeWidth={7} />
        )}
        {Array.from({ length: toothN }, (_, i) => {
          const px = 345 + i * 21;
          const py = 62 - i * 5.2 + (i > 4 ? -2 : 0);
          return <polygon key={i} points={`${px - 8},${py} ${px + 8},${py} ${px},${py + tSize}`} fill="#fff" stroke={DP.ink} strokeWidth={2.5} />;
        })}
      </g>
    </g>
  );
};
