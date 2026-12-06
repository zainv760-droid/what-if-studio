import React from 'react';
import { clamp, easeInOut, rnd } from '../anim';
import { DpDefs } from './defs';
import { DpOcean, OceanTone } from './ocean';
import { DP } from './palette';

// ---------------------------------------------------------------- AQUARIUM TANK WINDOW + HALLWAY

/**
 * A glass tank window. Children are drawn in a 1920 x 1080 "inside the water" space (so a DpShark at x=960,y=540 is centred),
 * squeezed into the window box (x, y, w, h). Steel frame, glass glare, soft rays inside.
 */
export const DpTankWindow: React.FC<{ x: number; y: number; w: number; h: number; t: number; tone?: OceanTone; children?: React.ReactNode; glare?: number; frame?: number; floor?: boolean; id?: string }> = ({
  x,
  y,
  w,
  h,
  t,
  tone = 'mid',
  children,
  glare = 0.14,
  frame = 14,
  floor = true,
  id = 'tw',
}) => (
  <g>
    <rect x={x - frame} y={y - frame} width={w + frame * 2} height={h + frame * 2} rx={10} fill="#0B1118" stroke={DP.ink} strokeWidth={8} />
    <svg x={x} y={y} width={w} height={h} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
      <DpOcean t={t} tone={tone} floor={floor} bubbles={22} vignette={false} mounted />
      {children}
    </svg>
    {/* glass: two diagonal glare streaks + inner edge */}
    <g style={{ mixBlendMode: 'screen' }} opacity={glare}>
      <polygon points={`${x + w * 0.12},${y} ${x + w * 0.22},${y} ${x + w * 0.05},${y + h} ${x - w * 0.05},${y + h}`} fill="#fff" />
      <polygon points={`${x + w * 0.3},${y} ${x + w * 0.33},${y} ${x + w * 0.16},${y + h} ${x + w * 0.13},${y + h}`} fill="#fff" />
    </g>
    <rect x={x} y={y} width={w} height={h} fill="none" stroke="#9FD8EA" strokeOpacity={0.35} strokeWidth={3} />
    <clipPath id={`dpTw-${id}`}>
      <rect x={x} y={y} width={w} height={h} />
    </clipPath>
  </g>
);

/**
 * AQUARIUM HALLWAY: one-point perspective corridor ending in a big tank window. Children go INSIDE the tank (1920x1080 water space).
 * `push` 0..1 moves the camera down the hall (the window grows) so a shot can be one continuous PUSH_IN without cutting.
 */
export const DpAquariumHallway: React.FC<{ t: number; push?: number; children?: React.ReactNode; tone?: OceanTone }> = ({ t, push = 0, children, tone = 'mid' }) => {
  const p = easeInOut(clamp(push));
  // far wall rectangle grows from the vanishing point as the camera pushes in
  const half = 400 + p * 440; // half width of far wall
  const halfH = 215 + p * 240;
  const vx = 960;
  const vy = 470;
  const L = vx - half;
  const R = vx + half;
  const T = vy - halfH;
  const B = vy + halfH;
  const lamps = [0.2, 0.42, 0.62, 0.8];
  const lerpPt = (a: number, b: number, k: number) => a + (b - a) * k;
  return (
    <g>
      <DpDefs />
      <rect width={1920} height={1080} fill="#050A11" />
      {/* ceiling, floor, walls */}
      <polygon points={`0,0 1920,0 ${R},${T} ${L},${T}`} fill="#0A121C" stroke={DP.ink} strokeWidth={6} />
      <polygon points={`0,1080 1920,1080 ${R},${B} ${L},${B}`} fill="#0D1722" stroke={DP.ink} strokeWidth={6} />
      <polygon points={`0,0 ${L},${T} ${L},${B} 0,1080`} fill="#0C1520" stroke={DP.ink} strokeWidth={6} />
      <polygon points={`1920,0 ${R},${T} ${R},${B} 1920,1080`} fill="#0C1520" stroke={DP.ink} strokeWidth={6} />
      {/* floor lines converge on the tank */}
      {[-3, -2, -1, 0, 1, 2, 3].map((i) => (
        <line key={i} x1={960 + i * 420} y1={1080} x2={vx + i * (half / 3.4)} y2={B} stroke="#16273A" strokeWidth={3} />
      ))}
      {/* ceiling light panels, receding */}
      {lamps.map((k, i) => {
        const x0 = lerpPt(0, L, k);
        const x1 = lerpPt(1920, R, k);
        const yy = lerpPt(0, T, k);
        const wob = 0.85 + 0.15 * Math.sin(t / 7 + i * 3 + (i === 2 ? Math.sin(t / 3) * 2 : 0));
        return <rect key={i} x={vx - (x1 - x0) * 0.09} y={yy + 6} width={(x1 - x0) * 0.18} height={10 + (1 - k) * 18} rx={4} fill="#BFE9F5" opacity={0.5 * wob} />;
      })}
      {/* the far tank */}
      <DpTankWindow x={L + 34} y={T + 30} w={R - L - 68} h={B - T - 60} t={t} tone={tone} frame={16} id="hall">
        {children}
      </DpTankWindow>
      {/* tank light spilling onto the floor */}
      <polygon points={`${L + 40},${B} ${R - 40},${B} ${R + 380},1080 ${L - 380},1080`} fill="#2C86A8" opacity={0.12} style={{ mixBlendMode: 'screen' }} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

// ---------------------------------------------------------------- CITY BUS + PARKING GARAGE

/** City bus, side view, facing right. 600 x 220 units. `alive` gives it an eye and teeth (the "bus that is alive"). `stretch` lengthens it. */
export const DpBus: React.FC<{ x?: number; y?: number; scale?: number; flip?: boolean; t?: number; alive?: boolean; stretch?: number; opacity?: number; ghost?: boolean }> = ({
  x = 960,
  y = 800,
  scale = 1,
  flip = false,
  t = 0,
  alive = false,
  stretch = 1,
  opacity = 1,
  ghost = false,
}) => {
  const len = 600 * stretch;
  const sw = ghost ? 6 : 9;
  const bounce = Math.sin(t / 3) * 1.4;
  const f = (c: string) => (ghost ? 'none' : c);
  const wheels = stretch > 1.3 ? [70, 200, len - 150] : [90, len - 150];
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bounce}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '16 12' : undefined} strokeWidth={sw}>
      <rect x={-len / 2} y={-200} width={len} height={190} rx={26} fill={f('#B9C5CC')} />
      <rect x={-len / 2} y={-80} width={len} height={26} fill={f(DP.orange)} />
      {/* windows */}
      {Array.from({ length: Math.floor((len - 150) / 90) }, (_, i) => (
        <rect key={i} x={-len / 2 + 30 + i * 90} y={-178} width={74} height={70} rx={8} fill={f('#1A2A3A')} />
      ))}
      <rect x={len / 2 - 112} y={-178} width={84} height={120} rx={8} fill={f('#1A2A3A')} />
      {wheels.map((wx, i) => (
        <g key={i}>
          <circle cx={-len / 2 + wx + 40} cy={-10} r={36} fill={f('#0B0E12')} />
          <circle cx={-len / 2 + wx + 40} cy={-10} r={14} fill={f('#6B7782')} stroke="none" />
        </g>
      ))}
      <rect x={len / 2 - 14} y={-60} width={14} height={20} rx={4} fill={f(DP.yellow)} />
      {alive ? (
        <>
          <polygon points={`${-len * 0.1},-200 ${len * 0.02},-290 ${len * 0.08},-200`} fill={f(DP.megBody)} />
          <circle cx={len / 2 - 70} cy={-120} r={13} fill="#fff" />
          <circle cx={len / 2 - 66} cy={-120} r={7} fill={DP.ink} stroke="none" />
          {Array.from({ length: 8 }, (_, i) => (
            <polygon key={i} points={`${len / 2 - 190 + i * 22},-52 ${len / 2 - 172 + i * 22},-52 ${len / 2 - 181 + i * 22},-28`} fill="#fff" strokeWidth={3} />
          ))}
        </>
      ) : null}
    </g>
  );
};


/** City bus seen from ABOVE, centred on (0,0), facing right. 600 x 190 units. `alive` adds eyes, teeth and a tail. */
export const DpBusTop: React.FC<{ stretch?: number; alive?: boolean; t?: number }> = ({ stretch = 1, alive = false, t = 0 }) => {
  const len = 600 * stretch;
  const wag = alive ? Math.sin(t / 6) * 5 : 0;
  return (
    <g strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={9}>
      {alive ? <polygon points={`${-len / 2 + 6},0 ${-len / 2 - 90},${-70 + wag} ${-len / 2 - 90},${70 + wag}`} fill={DP.megBody} /> : null}
      <rect x={-len / 2} y={-95} width={len} height={190} rx={34} fill="#B9C5CC" />
      <rect x={-len / 2} y={-14} width={len} height={28} fill={DP.orange} stroke="none" />
      {Array.from({ length: Math.max(2, Math.floor(len / 170)) }, (_, i) => (
        <rect key={i} x={-len / 2 + 40 + i * 150} y={-62} width={96} height={36} rx={8} fill="#8696A2" strokeWidth={5} />
      ))}
      <rect x={len / 2 - 70} y={-80} width={46} height={160} rx={12} fill="#1A2A3A" strokeWidth={6} />
      {alive ? (
        <g>
          <circle cx={len / 2 - 90} cy={-52} r={13} fill="#fff" strokeWidth={5} />
          <circle cx={len / 2 - 90} cy={52} r={13} fill="#fff" strokeWidth={5} />
          {Array.from({ length: 6 }, (_, i) => (
            <polygon key={i} points={`${len / 2 - 2},${-60 + i * 24} ${len / 2 - 2},${-44 + i * 24} ${len / 2 + 26},${-52 + i * 24}`} fill="#fff" strokeWidth={3} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

/** Position + heading of something moving round a rounded-rectangle loop, p in 0..1 (top-down garage). */
export const garageLoop = (p: number, x0 = 360, y0 = 250, x1 = 1560, y1 = 830) => {
  const W = x1 - x0;
  const H = y1 - y0;
  const per = 2 * (W + H);
  let d = ((p % 1) + 1) % 1 * per;
  if (d < W) return { x: x0 + d, y: y0, a: 0, wall: d < 40 || d > W - 40 };
  d -= W;
  if (d < H) return { x: x1, y: y0 + d, a: 90, wall: d < 40 || d > H - 40 };
  d -= H;
  if (d < W) return { x: x1 - d, y: y1, a: 180, wall: d < 40 || d > W - 40 };
  d -= W;
  return { x: x0, y: y1 - d, a: 270, wall: d < 40 || d > H - 40 };
};

/** TOP-DOWN parking garage level (the "bus circling, every turn ends at a wall" metaphor). `p` = laps (0..n). `scaleBus` stretches the bus (15 m). */
export const DpGarageTopDown: React.FC<{ t: number; p?: number; alive?: boolean; stretch?: number }> = ({ t, p = 0, alive = false, stretch = 1 }) => {
  const pos = garageLoop(p);
  const flash = pos.wall ? 1 : 0;
  return (
    <g>
      <DpDefs />
      <rect width={1920} height={1080} fill="#0B1015" />
      {/* floor slab + bay lines */}
      <rect x={200} y={110} width={1520} height={860} fill={DP.concrete} stroke={DP.ink} strokeWidth={14} />
      <rect x={300} y={190} width={1320} height={700} fill="#222A32" stroke="#0A0E13" strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={330 + i * 105} y1={200} x2={330 + i * 105} y2={250} stroke="#C9CFD4" strokeOpacity={0.35} strokeWidth={5} />
      ))}
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={330 + i * 105} y1={830} x2={330 + i * 105} y2={880} stroke="#C9CFD4" strokeOpacity={0.35} strokeWidth={5} />
      ))}
      {[[620, 450], [960, 450], [1300, 450], [620, 640], [960, 640], [1300, 640]].map(([px, py], i) => (
        <rect key={i} x={px - 28} y={py - 28} width={56} height={56} fill="#3A444F" stroke={DP.ink} strokeWidth={6} />
      ))}
      {/* walls flash orange where the bus meets them */}
      <rect x={200} y={110} width={1520} height={860} fill="none" stroke={DP.orange} strokeWidth={10} opacity={0.2 + flash * 0.55} />
      <g transform={`translate(${pos.x} ${pos.y}) rotate(${pos.a})`}>
        <g transform="scale(0.5)">
          <DpBusTop t={t} alive={alive} stretch={stretch} />
        </g>
      </g>
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** SIDE VIEW parking garage level: concrete ceiling beams, pillars, flickering tube lights, painted bays, walls left and right. Bus drives in between. */
export const DpGarageSide: React.FC<{ t: number; children?: React.ReactNode }> = ({ t, children }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#0A0F14" />
    <rect x={0} y={0} width={1920} height={170} fill="#1B2229" stroke={DP.ink} strokeWidth={8} />
    {[260, 760, 1260, 1760].map((px, i) => (
      <rect key={i} x={px - 40} y={170} width={80} height={720} fill="#232B33" stroke={DP.ink} strokeWidth={8} />
    ))}
    {[0, 1, 2, 3, 4].map((i) => {
      const flick = i === 2 ? 0.55 + 0.45 * Math.abs(Math.sin(t / 5)) : 1;
      return (
        <g key={i}>
          <rect x={150 + i * 400} y={176} width={200} height={12} rx={5} fill="#D7EDF2" opacity={0.85 * flick} />
          <polygon points={`${150 + i * 400},188 ${350 + i * 400},188 ${420 + i * 400},900 ${80 + i * 400},900`} fill="#9FE3F5" opacity={0.05 * flick} style={{ mixBlendMode: 'screen' }} />
        </g>
      );
    })}
    <rect x={0} y={890} width={1920} height={190} fill="#161C22" stroke={DP.ink} strokeWidth={8} />
    {Array.from({ length: 14 }, (_, i) => (
      <polygon key={i} points={`${40 + i * 140},1010 ${70 + i * 140},1010 ${60 + i * 140},1070 ${20 + i * 140},1070`} fill="#C9CFD4" opacity={0.28} />
    ))}
    {/* left / right walls: where every turn ends */}
    <rect x={-20} y={170} width={110} height={720} fill="#2E373F" stroke={DP.ink} strokeWidth={8} />
    <rect x={1830} y={170} width={110} height={720} fill="#2E373F" stroke={DP.ink} strokeWidth={8} />
    {children}
    <rect width={1920} height={1080} fill="url(#dpVig)" />
  </g>
);

/** Bus driving back and forth between the two walls of the side-view garage. Returns x, direction and a 0..1 "bump" pulse for a hit. */
export const busBounce = (t: number, period = 150, x0 = 400, x1 = 1520) => {
  const u = (t % period) / period; // 0..1
  const lap = u < 0.5 ? u * 2 : 2 - u * 2;
  const e = easeInOut(lap);
  const turn = Math.abs(u - 0.5) < 0.04 || u < 0.03 || u > 0.97;
  return { x: x0 + (x1 - x0) * e, flip: u >= 0.5, bump: turn ? 1 : 0, seed: rnd(1, Math.floor(t / period)) };
};
