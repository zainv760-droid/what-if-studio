import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs, DpDirector } from '../../engine/dp';

// Shared helpers for dp-megalodon p10 + p11 (claude-F). p11/common.tsx re-exports this file. Not imported from any other Claude's common.
// Everything is a pure function of the shot clock t (frames), 1920 x 1080 world.

/** local frame of a voice moment: the shot starts 2 frames before its first word (plan.py LEAD), so t = 2 at the first word. */
export const ev = (sec: number, s0: number) => Math.round((sec - s0) * 30) + 2;

/** One continuous camera move: scale (and drift) around a point, over the shot's own length. */
export const Cam: React.FC<{ t: number; len: number; from?: number; to?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  t, len, from = 1, to = 1.1, cx = 960, cy = 540, dx = 0, dy = 0, children,
}) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return <g transform={`translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

export const Dark: React.FC<{ c?: string }> = ({ c = '#050A12' }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill={c} />
  </g>
);

export const Vig: React.FC = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;

export const Dust: React.FC<{ t: number; n?: number; seed?: number; opacity?: number }> = ({ t, n = 26, seed = 5, opacity = 0.4 }) => (
  <DpBubbles t={t} n={n} seed={seed} rise={0.12} opacity={opacity} />
);

/** Yellow short caption (STYLE.md: short facts inside animation). t = frames since it appears. */
export const Cap: React.FC<{ x?: number; y?: number; text: string; t: number; size?: number }> = ({ x = 960, y = 960, text, t, size = 58 }) => {
  const k = easeOut(clamp(t / 10));
  const common = { x, y: y + (1 - k) * 14, textAnchor: 'middle' as const, fontFamily: DPFONT, fontWeight: 900, fontSize: size, letterSpacing: 4, opacity: k };
  return (
    <g>
      <text {...common} fill={DP.ink} stroke={DP.ink} strokeWidth={12} strokeLinejoin="round">{text}</text>
      <text {...common} fill={DP.yellow}>{text}</text>
    </g>
  );
};

// ---------------------------------------------------------------- RINGS (sense field / noise)

/** Expanding rings from a point. amp = peak opacity. cyan = the shark's sense, orange = machine noise. */
export const Rings: React.FC<{ x: number; y: number; t: number; n?: number; period?: number; maxR?: number; color?: string; amp?: number; sw?: number }> = ({
  x, y, t, n = 4, period = 56, maxR = 420, color = DP.cyan, amp = 0.5, sw = 3,
}) => (
  <g fill="none" stroke={color}>
    {Array.from({ length: n }, (_, i) => {
      const u = (((t / period + i / n) % 1) + 1) % 1;
      return <circle key={i} cx={x} cy={y} r={20 + u * maxR} strokeWidth={sw * (1 - u * 0.5)} opacity={(1 - u) * amp} />;
    })}
  </g>
);

// ---------------------------------------------------------------- PUMP ROOM

/** One big water pump: base, motor, round pump housing with a spinning impeller, pipe stub. Origin = centre of the base. ~330 wide x 200 tall. */
export const Pump: React.FC<{ x: number; y: number; scale?: number; t: number; hum?: number; opacity?: number }> = ({ x, y, scale = 1, t, hum = 1, opacity = 1 }) => {
  const rot = t * 14 * hum;
  const shake = Math.sin(t * 1.7) * 1.4 * hum;
  return (
    <g opacity={opacity} transform={`translate(${x + shake} ${y}) scale(${scale})`} strokeLinejoin="round" stroke={DP.ink} strokeWidth={7}>
      <rect x={-150} y={-36} width={300} height={36} rx={8} fill="#27323D" />
      <rect x={-130} y={-186} width={160} height={152} rx={26} fill="#3B4A57" />
      <rect x={-130} y={-120} width={160} height={22} fill={DP.orange} stroke="none" opacity={0.9} />
      {[-110, -80, -50, -20].map((vx) => (
        <line key={vx} x1={vx} y1={-176} x2={vx} y2={-134} stroke="#1A242E" strokeWidth={6} />
      ))}
      <rect x={30} y={-146} width={120} height={36} fill="#2F3C48" />
      <circle cx={70} cy={-104} r={82} fill="#4A5B69" />
      <circle cx={70} cy={-104} r={52} fill="#1A242E" />
      <g transform={`translate(70 -104) rotate(${rot})`} strokeWidth={5}>
        {[0, 90, 180, 270].map((a) => (
          <path key={a} d="M 0 0 L 14 -44 L -14 -44 Z" fill="#8FA0AD" transform={`rotate(${a})`} />
        ))}
        <circle r={10} fill="#C9D3DA" />
      </g>
      <rect x={140} y={-130} width={64} height={30} fill="#2F3C48" />
    </g>
  );
};

/** Back wall of the machine room: wall, pipes, a floor, and a bank of ceiling lights. lights = 0..1 how many of the 7 are on. */
export const PumpRoom: React.FC<{ t: number; lights?: number; children?: React.ReactNode }> = ({ t, lights = 0.45, children }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#09101A" />
    {/* wall panels */}
    {Array.from({ length: 8 }, (_, i) => (
      <rect key={i} x={i * 250 - 20} y={80} width={240} height={790} fill={i % 2 ? '#0C141E' : '#0E1722'} stroke="#070C13" strokeWidth={4} />
    ))}
    {/* pipes */}
    <rect x={-20} y={160} width={1960} height={34} fill="#2B3944" stroke={DP.ink} strokeWidth={7} />
    <rect x={-20} y={226} width={1960} height={22} fill="#243039" stroke={DP.ink} strokeWidth={6} />
    {[200, 700, 1200, 1700].map((px) => (
      <rect key={px} x={px} y={150} width={26} height={56} fill="#3A4A56" stroke={DP.ink} strokeWidth={5} />
    ))}
    {/* ceiling light bank */}
    {Array.from({ length: 7 }, (_, i) => {
      const on = clamp(lights * 7 - i + 0.2);
      const flick = i === 3 ? 0.8 + 0.2 * Math.abs(Math.sin(t / 4)) : 1;
      return (
        <g key={i} opacity={0.25 + 0.75 * on}>
          <rect x={120 + i * 260} y={92} width={170} height={14} rx={6} fill="#D7EDF2" opacity={0.9 * flick} />
          <polygon points={`${120 + i * 260},106 ${290 + i * 260},106 ${340 + i * 260},870 ${70 + i * 260},870`} fill="#9FE3F5" opacity={0.07 * on * flick} style={{ mixBlendMode: 'screen' }} />
        </g>
      );
    })}
    {/* floor */}
    <rect x={-20} y={870} width={1960} height={230} fill="#111A23" stroke={DP.ink} strokeWidth={8} />
    {Array.from({ length: 12 }, (_, i) => (
      <line key={i} x1={i * 170} y1={880} x2={i * 170 - 60} y2={1080} stroke="#1B2630" strokeWidth={4} />
    ))}
    {children}
  </g>
);

/** A bundle of 3 wavy cables across the wall. cover = 0..1: a grey sleeve draws over the bundle. */
export const CableRun: React.FC<{ x0?: number; x1?: number; y: number; t: number; cover?: number }> = ({ x0 = -20, x1 = 1940, y, t, cover = 0 }) => {
  const mid = (x0 + x1) / 2;
  const path = (o: number) => `M ${x0} ${y + o} C ${x0 + (x1 - x0) * 0.25} ${y + o - 60} ${mid} ${y + o + 70} ${x1} ${y + o - 10}`;
  const colors = [DP.orange, DP.cyan, '#D9D14A'];
  const pulse = 0.5 + 0.5 * Math.sin(t / 5);
  return (
    <g fill="none" strokeLinecap="round" strokeLinejoin="round">
      {[-18, 0, 18].map((o, i) => (
        <g key={o}>
          <path d={path(o)} stroke={DP.ink} strokeWidth={16} />
          <path d={path(o)} stroke={colors[i]} strokeWidth={8} opacity={0.65 + 0.35 * pulse * (1 - cover)} />
        </g>
      ))}
      {cover > 0 ? (
        <g>
          <path d={path(0)} stroke={DP.ink} strokeWidth={64} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(cover)} />
          <path d={path(0)} stroke="#56646F" strokeWidth={50} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - clamp(cover)} />
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- PHONE (mute works)

/** Phone with a bell on its screen. mute 0..1: the side switch flips down and a slash cuts the bell. */
export const Phone: React.FC<{ x: number; y: number; t: number; mute: number; scale?: number }> = ({ x, y, t, mute, scale = 1 }) => {
  const m = clamp(mute);
  const buzz = (1 - m) * Math.sin(t * 2.3) * 3;
  return (
    <g transform={`translate(${x + buzz} ${y}) scale(${scale})`} strokeLinejoin="round" strokeLinecap="round">
      {/* ring waves while it is loud */}
      {[0, 1, 2].map((i) => {
        const u = (((t / 30 + i / 3) % 1) + 1) % 1;
        return <circle key={i} r={200 + u * 220} fill="none" stroke={DP.cyan} strokeWidth={3} opacity={(1 - u) * 0.35 * (1 - m)} />;
      })}
      <rect x={-118} y={-214} width={236} height={428} rx={38} fill="#151C26" stroke={DP.white} strokeWidth={9} />
      <rect x={-98} y={-184} width={196} height={368} rx={22} fill="#05080E" stroke="none" />
      {/* side mute switch */}
      <rect x={-134} y={-120} width={16} height={74} rx={8} fill="#0A0F18" stroke={DP.white} strokeWidth={5} />
      <rect x={-140} y={-114 + m * 34} width={22} height={34} rx={8} fill={m > 0.5 ? DP.orange : DP.white} stroke={DP.ink} strokeWidth={4} />
      {/* bell */}
      <g fill="none" stroke={DP.white} strokeWidth={11} opacity={1 - 0.3 * m}>
        <path d="M -52 44 C -52 -8 -42 -52 0 -66 C 42 -52 52 -8 52 44 Z" />
        <path d="M -70 44 H 70" />
        <circle cx={0} cy={68} r={12} fill={DP.white} stroke="none" />
      </g>
      <path d="M -80 -84 L 80 94" stroke={DP.orange} strokeWidth={14} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - easeOut(m)} />
    </g>
  );
};

// ---------------------------------------------------------------- BUILDING CUTAWAY (library over a rock concert)

const BOOKS = ['#6B3F2A', '#2F5B7A', '#7A5B2F', '#4A6B3A', '#7A3A4A', '#3A3F7A'];

/** Cutaway of a building: quiet library on top, rock concert in the basement. noise 0..1 = concert turns on and the bass climbs through the floor. */
export const LibraryConcert: React.FC<{ t: number; noise: number }> = ({ t, noise }) => {
  const L = 470;
  const R = 1450;
  const n = clamp(noise);
  const bass = n * (0.5 + 0.5 * Math.sin(t * 0.9));
  return (
    <g strokeLinejoin="round" stroke={DP.ink} strokeWidth={8}>
      <rect x={L} y={100} width={R - L} height={830} fill="#10181F" />
      {/* library floor */}
      <rect x={L + 20} y={120} width={R - L - 40} height={390} fill="#241E15" />
      {[210, 330, 450].map((sy, si) => (
        <g key={sy}>
          {Array.from({ length: 14 }, (_, i) => {
            const side = i < 7 ? L + 50 + i * 34 : R - 50 - (13 - i) * 34 - 28;
            const h = 56 + rnd(si + 3, i) * 30;
            return <rect key={i} x={side} y={sy - h} width={26} height={h} fill={BOOKS[(i + si) % 6]} strokeWidth={4} transform={`translate(0 ${-bass * 3 * (i % 2 ? 1 : -1)})`} />;
          })}
          <rect x={L + 40} y={sy} width={260} height={10} fill="#3A2D1E" strokeWidth={4} />
          <rect x={R - 300} y={sy} width={260} height={10} fill="#3A2D1E" strokeWidth={4} />
        </g>
      ))}
      <rect x={760} y={430} width={400} height={26} rx={6} fill="#3A2D1E" />
      <rect x={790} y={456} width={22} height={54} fill="#2A2014" strokeWidth={5} />
      <rect x={1110} y={456} width={22} height={54} fill="#2A2014" strokeWidth={5} />
      <DpDirector x={690} y={506} scale={0.85} t={t} pose="stand" />
      {/* floor slab */}
      <rect x={L} y={510} width={R - L} height={40} fill="#3A444F" />
      {/* basement */}
      <rect x={L + 20} y={550} width={R - L - 40} height={360} fill="#0A0D16" />
      <polygon points="700,550 800,550 640,910 520,910" fill={DP.orange} opacity={0.16 * n} style={{ mixBlendMode: 'screen' }} />
      <polygon points="1120,550 1220,550 1400,910 1280,910" fill={DP.cyan} opacity={0.14 * n} style={{ mixBlendMode: 'screen' }} />
      <polygon points="900,550 1020,550 1100,910 820,910" fill="#FFF3D6" opacity={0.08 * n} style={{ mixBlendMode: 'screen' }} />
      <rect x={780} y={780} width={360} height={130} rx={8} fill="#1C2430" />
      {[560, 1280].map((sx) => (
        <g key={sx}>
          <rect x={sx} y={690} width={120} height={200} rx={10} fill="#161C26" />
          <circle cx={sx + 60} cy={740} r={24 + bass * 5} fill="#2A323E" strokeWidth={5} />
          <circle cx={sx + 60} cy={820} r={32 + bass * 7} fill="#2A323E" strokeWidth={5} />
        </g>
      ))}
      {/* crowd */}
      {Array.from({ length: 13 }, (_, i) => {
        const bob = n * Math.abs(Math.sin(t / 5 + i * 1.7)) * 22;
        return <circle key={i} cx={560 + i * 66} cy={900 - 14 - bob} r={24} fill="#05080D" strokeWidth={4} opacity={0.5 + 0.5 * n} />;
      })}
      {/* bass climbing through the floor */}
      {[0, 1, 2, 3].map((i) => {
        const u = (((t / 40 + i / 4) % 1) + 1) % 1;
        return <path key={i} d={`M ${760} ${540 - u * 380} Q ${960} ${500 - u * 380 - 40} ${1160} ${540 - u * 380}`} fill="none" stroke={DP.orange} strokeWidth={6} opacity={(1 - u) * 0.65 * n} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- THERMOMETER, FISH, GLOW, RECEIPT

/** Thin cyan thermometer (no numbers). origin = bottom of the bulb. level 0..1. */
export const Thermo: React.FC<{ x: number; y: number; level: number; color?: string; h?: number }> = ({ x, y, level, color = DP.cyan, h = 420 }) => (
  <g transform={`translate(${x} ${y})`} strokeLinecap="round" strokeLinejoin="round">
    <rect x={-22} y={-h - 40} width={44} height={h + 20} rx={22} fill="#06101C" stroke={DP.cyan} strokeWidth={5} opacity={0.95} />
    <circle cx={0} cy={0} r={46} fill="#06101C" stroke={DP.cyan} strokeWidth={5} />
    <circle cx={0} cy={0} r={32} fill={color} />
    <rect x={-11} y={-clamp(level) * h - 10} width={22} height={clamp(level) * h + 10} fill={color} />
    {[0.2, 0.4, 0.6, 0.8].map((q) => (
      <line key={q} x1={26} y1={-q * h - 10} x2={44} y2={-q * h - 10} stroke={DP.cyan} strokeWidth={3} opacity={0.7} />
    ))}
  </g>
);

/** Small flat fish (outline like the DP animals). Faces right; flip to face left. */
export const Fish: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; t: number; color?: string }> = ({ x, y, scale = 1, flip = false, t, color = '#5C7C96' }) => {
  const wag = Math.sin(t / 4) * 8;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
      <polygon points={`-40,0 -92,${-30 + wag} -92,${30 + wag}`} fill={color} />
      <ellipse cx={0} cy={0} rx={56} ry={30} fill={color} />
      <path d="M -10 -30 Q 10 -56 34 -30 Z" fill="#40596D" />
      <circle cx={30} cy={-6} r={6} fill={DP.white} stroke="none" />
    </g>
  );
};

/** Warm orange glow hugging a body (megalodon warmer than the water): soft ellipse + rising heat lines. */
export const WarmGlow: React.FC<{ x: number; y: number; rx?: number; ry?: number; t: number; k?: number }> = ({ x, y, rx = 560, ry = 190, t, k = 1 }) => (
  <g opacity={k} style={{ mixBlendMode: 'screen' }}>
    <defs>
      <radialGradient id="p10Warm">
        <stop offset="0" stopColor={DP.orange} stopOpacity={0.75} />
        <stop offset="0.55" stopColor={DP.orange} stopOpacity={0.3} />
        <stop offset="1" stopColor={DP.orange} stopOpacity={0} />
      </radialGradient>
    </defs>
    <ellipse cx={x} cy={y} rx={rx} ry={ry} fill="url(#p10Warm)" opacity={0.75 + 0.15 * Math.sin(t / 14)} />
    {Array.from({ length: 7 }, (_, i) => {
      const u = (((t / 70 + i / 7) % 1) + 1) % 1;
      const hx = x - rx * 0.7 + (i / 6) * rx * 1.4;
      const hy = y - ry * 0.5 - u * 190;
      return <path key={i} d={`M ${hx} ${hy} q 14 -26 0 -52 q -14 -26 0 -52`} fill="none" stroke="#FFC27A" strokeWidth={4} strokeLinecap="round" opacity={(1 - u) * 0.5} />;
    })}
  </g>
);

/** A long shop receipt (the food bill). g 0..1 unrolls it from y; no numbers: item lines, price boxes, one big orange total bar. */
export const Receipt: React.FC<{ x: number; y: number; g: number }> = ({ x, y, g }) => {
  const H = 940 * clamp(g);
  const zig = Array.from({ length: 19 }, (_, i) => `${-180 + i * 20},${H + (i % 2 ? 18 : 0)}`).join(' ');
  return (
    <g transform={`translate(${x} ${y})`} strokeLinejoin="round">
      <polygon points={`-180,0 180,0 180,${H} ${zig} -180,${H}`} fill="#E6ECEF" stroke={DP.ink} strokeWidth={7} />
      <rect x={-90} y={22} width={180} height={22} rx={6} fill="#5B6B76" opacity={H > 60 ? 1 : 0} />
      {Array.from({ length: 11 }, (_, i) => {
        const ly = 90 + i * 72;
        const show = H > ly + 30;
        return (
          <g key={i} opacity={show ? 1 : 0}>
            <rect x={-140} y={ly} width={150 + rnd(4, i) * 90} height={16} rx={5} fill="#8A99A3" />
            <rect x={96} y={ly} width={44} height={16} rx={5} fill="#8A99A3" />
          </g>
        );
      })}
      <g opacity={H > 880 ? 1 : 0}>
        <rect x={-150} y={868} width={300} height={44} rx={8} fill={DP.orange} stroke={DP.ink} strokeWidth={5} />
      </g>
    </g>
  );
};

/** Where a point of the tank's 1920x1080 water space lands on screen inside a DpTankWindow box (it uses "slice": uniform scale, centred). */
export const twPt = (x: number, y: number, w: number, h: number, wx: number, wy: number) => {
  const s = Math.max(w / 1920, h / 1080);
  return { x: x + w / 2 + (wx - 960) * s, y: y + h / 2 + (wy - 540) * s, s };
};
