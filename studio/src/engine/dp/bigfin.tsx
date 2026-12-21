import React from 'react';
import { clamp, lerp, rnd } from '../anim';
import { DP } from './palette';

// BIGFIN SQUID (Magnapinna), the STILL pose = dp-bigfin MOTIF (p01, p11, p14, p15). ONE drawing, do not redraw it.
// Local coords: (0,0) = head, where the ten appendages join. Mantle + two huge fins above (up to y ~ -330),
// arms stick out sideways, bend sharply DOWN at the elbows, then hang as very long thin threads (down to y = threadLen).
// At scale 1 the threads leave a 1080 frame when the head sits near y = 300 (script: the camera can't fit them all).
//   pose 0..1     0 = arms hang loose below the head, 1 = the elbow pose (default)
//   threadLen     length of the threads in local units (default 1100)
//   drift         how much the threads sway (0 = frozen, default 1 = barely moving: it is holding still)
//   dim 0..1      sinks it into the dark (p14: hidden outside the floodlight)

export type DpBigfinProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  pose?: number;
  threadLen?: number;
  drift?: number;
  dim?: number;
  rot?: number;
  opacity?: number;
  uid?: string;
  ghost?: boolean;
};

/** Useful points in local coords (before scale) for chip leaders. */
export const BIGFIN_POINTS = { head: { x: 0, y: 0 }, elbowL: { x: -330, y: -6 }, elbowR: { x: 330, y: -6 }, finL: { x: -150, y: -255 }, finR: { x: 150, y: -255 }, tip: { x: 0, y: -330 } };

// five per side, back ones first: [elbow x, elbow y, is back]
const ARMS: [number, number, boolean][] = [
  [185, -62, true],
  [262, 52, true],
  [232, -30, false],
  [330, -6, false],
  [155, 66, false],
];

export const DpBigfin: React.FC<DpBigfinProps> = ({ x = 960, y = 330, scale = 1, flip = false, t = 0, pose = 1, threadLen = 1100, drift = 1, dim = 0, rot = 0, opacity = 1, uid = 'a', ghost = false }) => {
  const p = clamp(pose);
  const body = '#9C7C8C';
  const back = '#6E586C';
  const light = '#D9C3CC';
  const line = ghost ? '#fff' : DP.ink;
  const fill = (c: string) => (ghost ? 'none' : c);
  const bob = Math.sin(t / 52) * 6;
  const flap = Math.sin(t / 30) * 1;
  const fin = (side: 1 | -1) => (
    <g transform={`scale(${side} 1) rotate(${flap * 5} 30 -235)`}>
      <path d={`M 22 -285 C 80 ${-360 - flap * 10} 196 ${-352 + flap * 16} 214 ${-270 + flap * 8} C 226 -204 150 -168 34 -186 Z`} fill={fill(body)} stroke={line} strokeWidth={9} />
      {ghost ? null : (
        <g fill="none" stroke={light} strokeOpacity={0.35} strokeWidth={4}>
          <path d="M 40 -262 C 90 -310 150 -316 192 -288" />
          <path d="M 44 -236 C 100 -250 160 -252 204 -250" />
          <path d="M 42 -210 C 90 -198 140 -196 180 -212" />
        </g>
      )}
    </g>
  );
  const arm = (i: number, side: 1 | -1) => {
    const [ex0, ey0, isBack] = ARMS[i];
    const k = i * 2 + (side > 0 ? 1 : 0);
    const sway = (n: number) => Math.sin(t / (44 + n * 3) + k * 1.9 + n) * drift;
    const ex = side * lerp(26 + i * 9, ex0, p);
    const ey = lerp(150 + i * 8, ey0, p) + sway(0) * 3;
    const rx = side * (14 + i * 6);
    const ry = 18 - (isBack ? 14 : 0);
    const armD = `M ${rx} ${ry} Q ${lerp(rx, ex, 0.55)} ${lerp(ry, ey, 0.5) - 22 * p} ${ex} ${ey}`;
    const end = threadLen * (0.86 + rnd(31, k) * 0.14);
    const hx = ex + side * (14 + rnd(32, k) * 22);
    const threadD = `M ${ex} ${ey} C ${ex + side * 10} ${ey + 90} ${hx + sway(1) * 16} ${lerp(ey, end, 0.4)} ${hx - side * 8 + sway(2) * 22} ${lerp(ey, end, 0.68)} S ${hx + sway(3) * 40} ${end - 80} ${hx - side * 6 + sway(4) * 46} ${end}`;
    const c = isBack ? back : body;
    return (
      <g key={k} fill="none" strokeLinecap="round" strokeDasharray={ghost ? '18 12' : undefined}>
        <path d={threadD} stroke={line} strokeWidth={isBack ? 9 : 11} />
        {ghost ? null : <path d={threadD} stroke={isBack ? back : light} strokeWidth={isBack ? 3 : 4} />}
        <path d={armD} stroke={line} strokeWidth={isBack ? 24 : 29} />
        {ghost ? null : <path d={armD} stroke={c} strokeWidth={isBack ? 13 : 17} />}
        {ghost ? null : <circle cx={ex} cy={ey} r={isBack ? 7 : 9} fill={c} stroke="none" />}
      </g>
    );
  };
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`}>
      <g strokeLinejoin="round" style={dim > 0 ? { filter: `brightness(${1 - clamp(dim) * 0.85})` } : undefined} data-uid={uid}>
        {[0, 1].map((i) => [arm(i, -1), arm(i, 1)])}
        {fin(-1)}
        {fin(1)}
        {/* mantle: pointed hood above the head */}
        <path d="M 0 -338 C 36 -312 66 -230 62 -150 C 60 -104 48 -70 38 -52 C 18 -40 -18 -40 -38 -52 C -48 -70 -60 -104 -62 -150 C -66 -230 -36 -312 0 -338 Z" fill={fill(body)} stroke={line} strokeWidth={10} />
        {/* head */}
        <path d="M -42 -58 C -62 -34 -62 8 -34 30 C -14 44 14 44 34 30 C 62 8 62 -34 42 -58 C 18 -46 -18 -46 -42 -58 Z" fill={fill(body)} stroke={line} strokeWidth={10} />
        {ghost ? null : (
          <g>
            <path d="M -30 -290 C -44 -240 -46 -150 -34 -84" fill="none" stroke={light} strokeOpacity={0.45} strokeWidth={14} strokeLinecap="round" />
            {[-1, 1].map((s) => (
              <g key={s}>
                <circle cx={s * 34} cy={-10} r={15} fill="#120A12" stroke={line} strokeWidth={5} />
                <circle cx={s * 34 - 4} cy={-15} r={4} fill="#CFF3FF" />
              </g>
            ))}
          </g>
        )}
        {[2, 3, 4].map((i) => [arm(i, -1), arm(i, 1)])}
      </g>
    </g>
  );
};
