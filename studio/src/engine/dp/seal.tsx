import React from 'react';
import { clamp } from '../anim';
import { DP } from './palette';

// WEDDELL SEAL (STYLE.md 2): flat vector, THICK dark outline, grey body, pale belly, dark spots, big dark eye, whiskers.
// SAME UNIT SCALE AS DpHumpback / DpOrca: a Weddell seal is ~3 m, the humpback ~15 m, so at equal `scale` the seal is ~0.2 x the whale.
// Local coords: nose at x = +112, rear flippers at x = -134, centre line y = 0, belly at y ~ +50. Length ~250 units * scale. Facing right (flip = true to face left).
// Always alive: breathing pulse + whisker twitch (pose "rest"), body wave + flipper paddling (pose "swim").
// `fear` 0..1 = faster breathing, wider eye (the seal on the ice floe / on the whale's chest).

const BODY =
  'M 112 8 C 108 -16 88 -34 62 -42 C 20 -56 -40 -52 -86 -34 C -114 -22 -128 -8 -134 4 C -128 16 -114 28 -86 38 C -40 54 20 56 62 46 C 92 38 108 26 112 8 Z';
const BELLY = 'M 120 14 C 90 30 40 44 -20 48 C -70 50 -110 36 -140 14 L -140 120 L 120 120 Z';
const FORE = 'M 46 30 C 38 58 14 76 -10 80 C -6 56 10 38 24 24 Z';
const REAR = 'M 0 -5 C -22 -30 -54 -48 -92 -52 C -84 -30 -70 -12 -48 0 C -70 12 -84 30 -92 52 C -54 48 -22 30 0 5 Z';

export type DpSealProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  pose?: 'rest' | 'swim';
  /** 0 calm .. 1 terrified: faster breathing, wide eye */
  fear?: number;
  rot?: number;
  opacity?: number;
  uid?: string;
  /** outline only, no fill */
  ghost?: boolean;
};

export const DpSeal: React.FC<DpSealProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, pose = 'rest', fear = 0, rot = 0, opacity = 1, uid = 'a', ghost = false }) => {
  const f = clamp(fear);
  const body = '#6E7E8A';
  const belly = '#C3CED4';
  const swim = pose === 'swim';
  const breath = Math.sin(t / (22 - f * 14)) * (3 + f * 3);
  const wave = swim ? Math.sin(t / 9) : 0;
  const paddle = swim ? Math.sin(t / 7) * 16 : Math.sin(t / 30) * 3;
  const whisk = Math.sin(t / 5) * 2.5;
  const sw = ghost ? 4 : 7;
  const fill = (c: string) => (ghost ? 'none' : c);
  const cid = `dpSeal-${uid}`;
  const eyeR = 9 + f * 4;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot + wave * 3}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <clipPath id={cid}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '12 9' : undefined} strokeWidth={sw}>
        {/* rear flippers (fan) paddle round the tail end */}
        <g transform={`translate(-132 4) rotate(${paddle * 0.9})`}>
          <path d={REAR} fill={fill(body)} />
        </g>
        <g transform={`translate(0 ${breath * 0.5}) scale(1 ${1 + breath * 0.004})`}>
          <path d={BODY} fill={fill(body)} />
          {ghost ? null : (
            <g clipPath={`url(#${cid})`}>
              <path d={BELLY} fill={belly} stroke="none" />
              {/* dark spots (fixed seed positions) */}
              {[[-90, -22, 7], [-60, -36, 6], [-30, -20, 8], [0, -38, 6], [26, -24, 7], [-70, 6, 5], [-24, 2, 6], [14, -6, 5], [-104, 4, 5], [44, -36, 5], [-50, 24, 4]].map(([sx, sy, sr], i) => (
                <circle key={i} cx={sx} cy={sy} r={sr} fill="#2F3B47" stroke="none" opacity={0.85} />
              ))}
              {/* the one soft highlight on the back */}
              <path d="M 96 -10 C 70 -30 30 -42 -20 -44 C -50 -45 -80 -38 -104 -26" fill="none" stroke="#fff" strokeOpacity={0.15} strokeWidth={10} />
            </g>
          )}
        </g>
        {/* face: big dark eye with a highlight, nose, whiskers */}
        {ghost ? null : (
          <g>
            <circle cx={74} cy={-4} r={eyeR} fill={DP.ink} stroke="none" />
            <circle cx={70} cy={-8} r={3.2} fill="#fff" opacity={0.9} stroke="none" />
            <ellipse cx={110} cy={2} rx={6} ry={5} fill={DP.ink} stroke="none" />
            <path d={`M 98 14 C 80 ${22 + whisk} 66 ${20 + whisk} 52 14`} fill="none" strokeWidth={4} />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M 96 ${10 + i * 5} C 118 ${6 + i * 10 + whisk} 132 ${6 + i * 14 + whisk} 142 ${4 + i * 17 + whisk}`} fill="none" stroke="#fff" strokeOpacity={0.8} strokeWidth={2.5} />
            ))}
          </g>
        )}
        {/* fore flipper */}
        <g transform={`translate(40 30) rotate(${swim ? paddle : paddle * 0.5}) translate(-40 -30)`}>
          <path d={FORE} fill={fill(body)} />
        </g>
      </g>
    </g>
  );
};
