import React from 'react';
import { rnd } from '../anim';
import { DpBubbles, DpRays } from './ocean';
import { DpDefs } from './defs';

// MONTEREY BAY SEA SET (dp-humpback p03, May 2012): side cut-away of coastal California water. Dusk-grey sky strip, low dark headland with a few warm
// town lights, a swelling waterline, greener / murkier water than the Antarctic set, god-rays, drifting particles, layered kelp forest on the seabed
// and (optional) the edge of the submarine canyon where the floor drops into black. Same look rules as DpOcean (STYLE.md 1): dark, vignette, never static.
// Everything is a pure function of the shot clock t (frames), 1920 x 1080 world. Put whales between MONTEREY.waterY + 90 and MONTEREY.floorY - 120.
// `cx` pans the background layers (parallax) without moving the foreground; wrap your own camera around the whole scene.

export const MONTEREY = { waterY: 250, floorY: 960 } as const;

const INK = '#04070D';

const swell = (x: number, t: number, amp: number) => Math.sin(x / 95 + t / 21) * amp + Math.sin(x / 41 - t / 14) * amp * 0.45;

const waterLine = (t: number, y0: number, amp: number, x0 = -240, x1 = 2160) => {
  let d = `M ${x0} ${y0 + swell(x0, t, amp)}`;
  for (let x = x0 + 40; x <= x1; x += 40) d += ` L ${x} ${y0 + swell(x, t, amp)}`;
  return d;
};

/** One kelp stalk: thick stalk that sways more towards the tip, with leaf blades. */
const Kelp: React.FC<{ bx: number; by: number; h: number; t: number; seed: number; color: string; leaf: string; w?: number }> = ({ bx, by, h, t, seed, color, leaf, w = 9 }) => {
  const N = 7;
  const pts: [number, number][] = [];
  for (let i = 0; i <= N; i++) {
    const k = i / N;
    const sway = Math.sin(t / 38 + seed * 5 + k * 2.2) * 34 * k * k + Math.sin(t / 17 + seed * 9) * 6 * k;
    pts.push([bx + sway, by - h * k]);
  }
  const d = pts.map(([px, py], i) => `${i === 0 ? 'M' : 'L'} ${px.toFixed(1)} ${py.toFixed(1)}`).join(' ');
  return (
    <g>
      <path d={d} fill="none" stroke={color} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" />
      {pts.slice(1).map(([px, py], i) => {
        const side = i % 2 === 0 ? 1 : -1;
        const flap = Math.sin(t / 15 + seed * 7 + i) * 10;
        return (
          <path
            key={i}
            d={`M ${px} ${py} q ${side * 34} ${-30 + flap} ${side * 64} ${-74 + flap} q ${-side * 12} ${46} ${-side * 64} ${74 - flap}`}
            fill={leaf}
            fillOpacity={0.9}
          />
        );
      })}
    </g>
  );
};

const KelpLayer: React.FC<{ t: number; seed: number; n: number; from: number; to: number; floorY: number; hMin: number; hMax: number; color: string; leaf: string; w: number }> = ({
  t, seed, n, from, to, floorY, hMin, hMax, color, leaf, w,
}) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const bx = from + ((to - from) * (i + rnd(seed, i) * 0.8)) / n;
      const h = hMin + rnd(seed, i + 50) * (hMax - hMin);
      return <Kelp key={i} bx={bx} by={floorY + rnd(seed, i + 90) * 26} h={h} t={t} seed={seed + i * 0.37} color={color} leaf={leaf} w={w} />;
    })}
  </g>
);

const Gull: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const f = Math.sin(t / 5) * 9 * s;
  return <path d={`M ${x - 26 * s} ${y - f} Q ${x - 12 * s} ${y - 14 * s} ${x} ${y} Q ${x + 12 * s} ${y - 14 * s} ${x + 26 * s} ${y - f}`} fill="none" stroke="#0B1521" strokeWidth={4 * s} strokeLinecap="round" strokeLinejoin="round" />;
};

export type DpMontereySeaProps = {
  t: number;
  /** pans background layers (parallax) */
  cx?: number;
  /** show the sky + coast strip above the waterline */
  sky?: boolean;
  kelp?: boolean;
  /** the submarine-canyon drop-off on the right side of the seabed */
  canyon?: boolean;
  rays?: boolean;
  /** surface bubbles / particles count */
  bubbles?: number;
  /** 0..1 black overlay (dim for a sad beat) */
  dim?: number;
  vignette?: boolean;
  /** pass true when a parent already mounted <DpDefs /> */
  mounted?: boolean;
  children?: React.ReactNode;
};

/** The sea set. Children (whales, labels) are drawn BETWEEN the back layers and the near kelp, so near kelp passes in front of them. */
export const DpMontereySea: React.FC<DpMontereySeaProps> = ({ t, cx = 0, sky = true, kelp = true, canyon = false, rays = true, bubbles = 30, dim = 0, vignette = true, mounted = false, children }) => {
  const wy = MONTEREY.waterY;
  const fy = MONTEREY.floorY;
  const hills = `M -300 ${wy} L -300 ${wy - 60} C -160 ${wy - 96} 0 ${wy - 80} 120 ${wy - 112} C 260 ${wy - 150} 380 ${wy - 120} 520 ${wy - 70} C 640 ${wy - 40} 760 ${wy - 34} 880 ${wy - 18} C 1100 ${wy - 8} 1500 ${wy - 6} 2300 ${wy - 4} L 2300 ${wy} Z`;
  return (
    <g>
      {mounted ? null : <DpDefs />}
      <defs>
        <linearGradient id="dpMon-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#136A7A" />
          <stop offset="0.35" stopColor="#0C4A60" />
          <stop offset="1" stopColor="#04141F" />
        </linearGradient>
        <linearGradient id="dpMon-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0A1626" />
          <stop offset="0.7" stopColor="#24394C" />
          <stop offset="1" stopColor="#3D5568" />
        </linearGradient>
        <linearGradient id="dpMon-glow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#BDEBF0" stopOpacity={0.35} />
          <stop offset="1" stopColor="#BDEBF0" stopOpacity={0} />
        </linearGradient>
        <linearGradient id="dpMon-abyss" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#02060B" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={1} />
        </linearGradient>
      </defs>

      {/* sky + coast */}
      {sky ? (
        <g>
          <rect x={-300} y={-300} width={2520} height={wy + 340} fill="url(#dpMon-sky)" />
          {[0, 1, 2].map((i) => (
            <ellipse key={i} cx={((i * 900 + 100 + t * 0.12 * (i + 1) - cx * 0.1) % 2500) - 300} cy={wy - 170 - i * 46} rx={420} ry={22 + i * 6} fill="#6F8798" opacity={0.18} />
          ))}
          <g transform={`translate(${-cx * 0.12} 0)`}>
            <path d={hills} fill="#0A1624" />
            {/* Monterey town lights: warm accent dots, tiny */}
            {[560, 590, 640, 700, 760, 820, 850].map((lx, i) => (
              <circle key={i} cx={lx} cy={wy - 24 + (i % 3) * 4} r={2.6} fill="#F5E663" opacity={0.55 + 0.35 * Math.sin(t / 25 + i * 1.7)} />
            ))}
          </g>
          <Gull x={((t * 1.4 + 300) % 2300) - 200} y={wy - 190 + Math.sin(t / 30) * 14} t={t} s={1.1} />
          <Gull x={((t * 1.1 + 900) % 2300) - 200} y={wy - 130 + Math.sin(t / 26 + 2) * 12} t={t + 9} s={0.8} />
        </g>
      ) : null}

      {/* water body */}
      <path d={`${waterLine(t, wy, 7)} L 2160 1300 L -240 1300 Z`} fill="url(#dpMon-sea)" />
      {rays ? (
        <g transform={`translate(0 ${wy - 30}) scale(1 0.82)`}>
          <DpRays t={t + cx * 0.05} o={0.22} n={7} />
        </g>
      ) : null}
      {/* far haze bands, half-speed parallax */}
      {[0, 1, 2].map((i) => (
        <ellipse key={i} cx={((i * 800 + 200 - cx * 0.3 + t * 0.16 * (i + 1)) % 2400) - 240} cy={wy + 330 + i * 90} rx={640} ry={70} fill="#4FB0B8" opacity={0.05 + i * 0.012} />
      ))}
      {/* soft bright band just under the surface + a thin surface highlight */}
      <path d={`${waterLine(t, wy, 7)} L 2160 ${wy + 90} L -240 ${wy + 90} Z`} fill="url(#dpMon-glow)" />
      <path d={waterLine(t, wy, 7)} fill="none" stroke="#DFF6F8" strokeOpacity={0.65} strokeWidth={4} strokeLinejoin="round" />

      {/* seabed back layers */}
      <g transform={`translate(${-cx * 0.25} 0)`}>
        <path d={`M -400 ${fy - 40} C 0 ${fy - 110} 360 ${fy - 20} 760 ${fy - 80} C 1150 ${fy - 140} 1500 ${fy - 40} 1900 ${fy - 90} C 2100 ${fy - 110} 2300 ${fy - 70} 2500 ${fy - 80} L 2500 1300 L -400 1300 Z`} fill="#0A2B33" opacity={0.85} />
        {kelp ? <KelpLayer t={t} seed={11} n={14} from={-300} to={2300} floorY={fy - 70} hMin={300} hMax={520} color="#0F3A33" leaf="#12423A" w={7} /> : null}
      </g>
      <g transform={`translate(${-cx * 0.5} 0)`}>
        <path d={`M -400 ${fy + 10} C 100 ${fy - 40} 480 ${fy + 30} 900 ${fy - 20} C 1300 ${fy - 60} 1650 ${fy + 20} 2100 ${fy - 20} L 2500 ${fy - 10} L 2500 1300 L -400 1300 Z`} fill="#071C22" />
        {kelp ? <KelpLayer t={t + 40} seed={23} n={11} from={-300} to={2300} floorY={fy - 10} hMin={380} hMax={640} color="#14473A" leaf="#1A5543" w={9} /> : null}
      </g>
      {/* submarine canyon: the seabed falls away into black on the right */}
      {canyon ? (
        <g transform={`translate(${-cx * 0.5} 0)`}>
          <path d={`M 1500 ${fy - 40} C 1560 ${fy + 20} 1640 ${fy + 120} 1720 ${fy + 260} L 2500 1300 L 2500 ${fy - 40} Z`} fill="#010408" />
          <rect x={1560} y={fy - 40} width={940} height={400} fill="url(#dpMon-abyss)" opacity={0.7} />
        </g>
      ) : null}
      {bubbles > 0 ? <DpBubbles t={t} n={bubbles} seed={4} rise={0.5} opacity={0.5} /> : null}

      {/* subjects live here: between the back layers and the near kelp */}
      {children}

      {/* near kelp + seabed in front (fast parallax, dark) */}
      <g transform={`translate(${-cx * 0.9} 0)`}>
        <path d={`M -500 ${fy + 70} C 0 ${fy + 20} 500 ${fy + 90} 1000 ${fy + 40} C 1500 ${fy} 1900 ${fy + 80} 2500 ${fy + 40} L 2500 1300 L -500 1300 Z`} fill="#03100F" stroke={INK} strokeWidth={6} />
        {kelp ? <KelpLayer t={t + 80} seed={37} n={6} from={-400} to={2400} floorY={fy + 60} hMin={420} hMax={760} color="#0D2E27" leaf="#123A2F" w={13} /> : null}
      </g>

      {dim > 0 ? <rect x={-300} y={-300} width={2520} height={1680} fill="#000" opacity={dim} /> : null}
      {vignette ? <rect width={1920} height={1080} fill="url(#dpVig)" /> : null}
    </g>
  );
};

/** Alias used in the brief ("DpMonterey sea set"). */
export const DpMonterey = DpMontereySea;

export type DpRingSlot = { x: number; y: number; flip: boolean; rot: number; scale: number; opacity: number; back: boolean };

/**
 * Where the 16 humpbacks (2 + at least 14, p03) sit in the ring around the calf. The ring is an ellipse seen from the side: the far half is smaller and
 * dimmer so it reads as depth, the near half is bigger. Every whale points its nose at the centre (tilt clamped so they never stand on their heads).
 * `spin` (radians, default 0) turns the ring; feed it t * 0.004 for a slow circle. Draw back whales first, then the calf, then front ones (sort by `back`).
 * Usage:  montereyRing({ n: 16, cx: 960, cy: 640, rx: 640, ry: 190, spin: t * 0.004, baseScale: 0.26 }).map(s => <DpHumpback key=... x={s.x} y={s.y} flip={s.flip} rot={s.rot} scale={s.scale} opacity={s.opacity} />)
 */
export const montereyRing = ({ n = 16, cx = 960, cy = 640, rx = 640, ry = 190, spin = 0, baseScale = 0.26 }: { n?: number; cx?: number; cy?: number; rx?: number; ry?: number; spin?: number; baseScale?: number }): DpRingSlot[] =>
  Array.from({ length: n }, (_, i) => {
    const a = spin + (i / n) * Math.PI * 2;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    const back = Math.sin(a) < 0;
    const depth = 0.5 + 0.5 * Math.sin(a); // 0 far .. 1 near
    const toC = Math.atan2(cy - y, cx - x);
    const flip = Math.cos(toC) < 0;
    let rot = (toC * 180) / Math.PI - (flip ? 180 : 0);
    while (rot > 180) rot -= 360;
    while (rot < -180) rot += 360;
    rot = Math.max(-35, Math.min(35, rot));
    return { x, y, flip, rot, scale: baseScale * (0.72 + depth * 0.38), opacity: 0.62 + depth * 0.38, back };
  });
