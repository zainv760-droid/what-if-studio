import React from 'react';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs, DpRays } from '../../engine/dp';

// Shared helpers for dp-megalodon p12 + p13 (claude-G). p13/common.tsx re-exports this file. Not imported from any other Claude's common.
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

// ---------------------------------------------------------------- THE BOSS

/** The boss: a big silhouette in a dark suit with an orange tie. Origin = feet, centre. About 640 tall at scale 1. smile 0..1 shows teeth. */
export const Boss: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; t?: number; walk?: boolean; smile?: number; opacity?: number }> = ({
  x, y, scale = 1, flip = false, t = 0, walk = false, smile = 0, opacity = 1,
}) => {
  const step = walk ? Math.sin(t / 3.2) : 0;
  const bob = walk ? Math.abs(Math.sin(t / 3.2)) * 8 : Math.sin(t / 40) * 2;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y - bob}) scale(${flip ? -scale : scale} ${scale})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      {/* legs */}
      <path d={`M -62 -250 L ${-70 + step * 28} -6 L ${-8 + step * 28} -6 L 0 -250 Z`} fill="#121A26" />
      <path d={`M 62 -250 L ${70 - step * 28} -6 L ${8 - step * 28} -6 L 0 -250 Z`} fill="#161F2D" />
      <path d={`M ${-92 + step * 28} 0 L ${-8 + step * 28} 0 L ${-8 + step * 28} -22 L ${-78 + step * 28} -22 Z`} fill="#05080D" />
      <path d={`M ${92 - step * 28} 0 L ${8 - step * 28} 0 L ${8 - step * 28} -22 L ${78 - step * 28} -22 Z`} fill="#05080D" />
      {/* arm behind */}
      <path d={`M -112 -470 C -150 -380 -150 -300 ${-130 - step * 20} -250 L -96 -256 C -108 -320 -102 -400 -84 -460 Z`} fill="#1A2535" />
      {/* jacket */}
      <path d="M -118 -500 C -150 -420 -140 -330 -128 -230 L 128 -230 C 140 -330 150 -420 118 -500 C 70 -530 -70 -530 -118 -500 Z" fill="#223149" />
      <path d="M -26 -520 L 0 -330 L 26 -520 Z" fill={DP.white} strokeWidth={6} />
      <path d="M -10 -510 L 10 -510 L 18 -420 L 0 -350 L -18 -420 Z" fill={DP.orange} strokeWidth={5} />
      {/* arm front */}
      <path d={`M 112 -470 C 150 -380 150 -300 ${130 + step * 20} -250 L 96 -256 C 108 -320 102 -400 84 -460 Z`} fill="#2B3C57" />
      {/* head */}
      <rect x={-22} y={-566} width={44} height={50} fill={DP.skin} strokeWidth={6} />
      <ellipse cx={0} cy={-620} rx={70} ry={80} fill={DP.skin} />
      <path d="M -72 -628 C -72 -700 72 -700 72 -628 C 40 -660 -40 -660 -72 -628 Z" fill="#101823" />
      <circle cx={-26} cy={-622} r={7} fill={DP.ink} stroke="none" />
      <circle cx={26} cy={-622} r={7} fill={DP.ink} stroke="none" />
      {smile > 0.05 ? (
        <g>
          <path d={`M -40 -590 Q 0 ${-590 + 52 * smile} 40 -590 Q 0 ${-590 + 22 * smile} -40 -590 Z`} fill={DP.white} strokeWidth={5} />
        </g>
      ) : (
        <path d="M -26 -586 L 26 -586" fill="none" strokeWidth={6} />
      )}
    </g>
  );
};

/** Lightbulb with a glow. k 0..1 = how bright. Origin = centre of the glass. */
export const Bulb: React.FC<{ x: number; y: number; k: number; size?: number }> = ({ x, y, k, size = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${size})`}>
    <circle r={150} fill={DP.yellow} opacity={0.22 * k} style={{ mixBlendMode: 'screen' }} />
    {k > 0.05
      ? Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2;
          return <line key={i} x1={Math.cos(a) * 78} y1={Math.sin(a) * 78} x2={Math.cos(a) * (78 + 40 * k)} y2={Math.sin(a) * (78 + 40 * k)} stroke={DP.yellow} strokeWidth={8} strokeLinecap="round" opacity={k} />;
        })
      : null}
    <path d="M -34 36 C -62 4 -58 -44 -26 -62 C 8 -80 52 -52 48 -8 C 46 12 30 24 26 36 Z" fill={k > 0.05 ? DP.yellow : '#3A4553'} stroke={DP.ink} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-26} y={36} width={52} height={14} rx={4} fill="#9AA6B2" stroke={DP.ink} strokeWidth={6} />
    <rect x={-20} y={50} width={40} height={12} rx={4} fill="#7A8794" stroke={DP.ink} strokeWidth={6} />
  </g>
);

/** Cyan check mark in a ring. k 0..1 draws it. */
export const Check: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 64 }) => (
  <g transform={`translate(${x} ${y})`} opacity={clamp(k * 3)}>
    <circle r={r} fill="#04101C" stroke={DP.cyan} strokeWidth={8} opacity={0.95} />
    <path d={`M ${-r * 0.42} ${r * 0.02} L ${-r * 0.1} ${r * 0.34} L ${r * 0.46} ${-r * 0.34}`} fill="none" stroke={DP.cyan} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - easeOut(clamp(k)))} />
  </g>
);

// ---------------------------------------------------------------- SMALL PROPS

/** A small fish (silhouette, light belly). Origin = centre. ~120 long at scale 1, faces right. */
export const Fish: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; color?: string }> = ({ x, y, scale = 1, flip = false, color = '#9DB2C0' }) => (
  <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
    <path d="M -56 0 L -92 -30 L -92 30 Z" fill={color} />
    <path d="M -60 0 C -34 -42 40 -44 62 0 C 40 40 -34 42 -60 0 Z" fill={color} />
    <path d="M -40 8 C -10 30 30 30 56 6 C 30 36 -20 38 -40 8 Z" fill="#E8EEF1" stroke="none" />
    <circle cx={38} cy={-6} r={6} fill={DP.ink} stroke="none" />
  </g>
);

/** Tank icon: a glass box with water and a tiny fish. Origin = centre. */
export const TankIcon: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
    <rect x={-130} y={-90} width={260} height={180} rx={10} fill="#0F4568" />
    <rect x={-130} y={-90} width={260} height={34} fill="#1F7F9A" stroke="none" opacity={0.7} />
    <g transform={`translate(${Math.sin(t / 20) * 30} 10)`}><Fish x={0} y={0} scale={0.5} /></g>
    <rect x={-130} y={-90} width={260} height={180} rx={10} fill="none" stroke="#9FD8EA" strokeOpacity={0.6} strokeWidth={6} />
    <rect x={-150} y={90} width={300} height={20} rx={6} fill="#27323D" />
  </g>
);

/** Fish tray icon: a shallow crate of fish. Origin = centre. */
export const TrayIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
    <Fish x={-60} y={-14} scale={0.8} />
    <Fish x={50} y={-34} scale={0.7} color="#B7C6D0" />
    <path d="M -150 -10 L 150 -10 L 120 80 L -120 80 Z" fill="#3B4A57" />
    <line x1={-130} y1={20} x2={130} y2={20} stroke="#1A242E" strokeWidth={6} />
    <line x1={-122} y1={50} x2={122} y2={50} stroke="#1A242E" strokeWidth={6} />
  </g>
);

/** Pump icon (the noise). Origin = centre. t spins the impeller. */
export const PumpIcon: React.FC<{ x: number; y: number; s?: number; t?: number }> = ({ x, y, s = 1, t = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
    <rect x={-140} y={60} width={280} height={30} rx={8} fill="#27323D" />
    <rect x={-120} y={-60} width={130} height={124} rx={22} fill="#3B4A57" />
    <rect x={-120} y={0} width={130} height={18} fill={DP.orange} stroke="none" opacity={0.9} />
    <circle cx={50} cy={4} r={70} fill="#4A5B69" />
    <circle cx={50} cy={4} r={44} fill="#1A242E" />
    <g transform={`translate(50 4) rotate(${t * 12})`} strokeWidth={5}>
      {[0, 90, 180, 270].map((a) => (
        <path key={a} d="M 0 0 L 12 -38 L -12 -38 Z" fill="#8FA0AD" transform={`rotate(${a})`} />
      ))}
    </g>
  </g>
);

/** A long shop receipt (the food bill). g 0..1 unrolls it; the last bar is the big total. No numbers. */
export const Receipt: React.FC<{ x: number; y: number; g: number; w?: number; h?: number }> = ({ x, y, g, w = 320, h = 760 }) => {
  const hh = h * g;
  const rows = 14;
  return (
    <g transform={`translate(${x} ${y})`} stroke={DP.ink} strokeWidth={7} strokeLinejoin="round">
      <rect x={0} y={0} width={w} height={Math.max(2, hh)} fill="#E6E9E4" />
      {Array.from({ length: rows }, (_, i) => {
        const yy = 50 + i * ((h - 200) / rows);
        if (yy > hh - 30) return null;
        return <rect key={i} x={30} y={yy} width={90 + ((i * 53) % 160)} height={16} rx={5} fill="#7C8794" stroke="none" />;
      })}
      {hh > h - 90 ? <rect x={30} y={h - 90} width={w - 60} height={42} rx={6} fill={DP.orange} stroke="none" /> : null}
      <circle cx={w / 2} cy={0} r={30} fill="#9FA9B2" />
    </g>
  );
};

/** Harbour crane: tower on a quay, a boom out to the right and a hook on a cable. hook 0..1 lowers the hook. Origin = base of the tower. */
export const Crane: React.FC<{ x: number; y: number; scale?: number; hook?: number; children?: React.ReactNode }> = ({ x, y, scale = 1, hook = 0, children }) => {
  const cable = 120 + 420 * hook;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} stroke={DP.ink} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
      <rect x={-130} y={-60} width={260} height={60} fill="#37424D" />
      <path d="M -70 -60 L -48 -820 L 48 -820 L 70 -60 Z" fill="#8E5A1F" />
      {[-640, -440, -240].map((yy) => (
        <path key={yy} d={`M ${-58 + (yy + 640) * -0.02} ${yy} L ${58 - (yy + 640) * -0.02} ${yy + 120} M ${58 - (yy + 640) * -0.02} ${yy} L ${-58 + (yy + 640) * -0.02} ${yy + 120}`} fill="none" stroke="#3A2A12" strokeWidth={6} />
      ))}
      <rect x={-70} y={-900} width={140} height={90} rx={14} fill={DP.orange} />
      <rect x={-34} y={-880} width={50} height={40} rx={6} fill="#CFEFFF" stroke="none" opacity={0.8} />
      <path d="M -40 -860 L 820 -860 L 820 -820 L -40 -820 Z" fill="#B87423" />
      <path d="M 0 -900 L 820 -860" fill="none" stroke="#3A2A12" strokeWidth={6} />
      <line x1={780} y1={-820} x2={780} y2={-820 + cable} stroke="#CFD8DE" strokeWidth={7} />
      <g transform={`translate(780 ${-820 + cable})`}>
        <path d="M -26 0 L 26 0 L 20 34 Q 0 60 -20 34 Z" fill="#B5C0C8" />
        {children}
      </g>
    </g>
  );
};
