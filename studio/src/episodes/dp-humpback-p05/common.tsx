import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpHumpback, DpOrca, DpSoundWave } from '../../engine/dp';

// dp-humpback-p05 helpers (claude-O). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p05.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p05 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p05';

// ---------------------------------------------------------------- S02 / S05: an underwater speaker / hydrophone that plays a call
export const Speaker: React.FC<{
  x?: number;
  y?: number;
  t: number;
  angle?: number;
  kind?: 'call' | 'click' | 'silent';
  start?: number;
  len?: number;
  life?: number;
  target?: { x: number; y: number };
  opacity?: number;
}> = ({ x = 700, y = 800, t, angle = 0, kind = 'call', start = 0, len = 900, life = 120, target, opacity = 1 }) => (
  <g opacity={opacity}>
    <g stroke={DP.white} strokeWidth={6} strokeLinecap="round">
      <path d={`M ${x} ${y - 30} C ${x} ${y - 100} ${x - 50} ${y - 120} ${x - 80} ${y - 180}`} fill="none" strokeOpacity={0.7} />
      <rect x={x - 50} y={y - 30} width={100} height={60} rx={15} fill={DP.chip} />
      <line x1={x - 34} y1={y - 8} x2={x + 34} y2={y - 8} stroke={DP.cyan} strokeWidth={5} />
      <line x1={x - 34} y1={y + 8} x2={x + 34} y2={y + 8} stroke={DP.cyan} strokeWidth={5} />
    </g>
    <DpSoundWave x={x + 60} y={y} t={t} angle={angle} spread={42} len={len} life={life} start={start} kind={kind} target={target} source={false} />
  </g>
);

// ---------------------------------------------------------------- S04 / S18: DATA, trial dots — lit of total light up orange, with a big "lit OF total"
export const TrialDots: React.FC<{
  t: number;
  lit?: number;
  total?: number;
  litAt?: number;
  x?: number;
  y?: number;
  showBig?: boolean;
}> = ({ t, lit = 5, total = 6, litAt = 2, x = 960, y = 700, showBig = true }) => {
  const gap = 70;
  const x0 = x - ((total - 1) * gap) / 2;
  const litCount = Math.floor(lit * easeOut(clamp((t - litAt) / 22)));
  const n = popIn(t, litAt, 8);
  return (
    <g>
      {Array.from({ length: total }, (_, i) => {
        const on = i < litCount;
        return <circle key={i} cx={x0 + i * gap} cy={y} r={on ? 24 : 19} fill={on ? DP.orange : DP.cyan} fillOpacity={on ? 1 : 0.7} stroke={DP.ink} strokeWidth={3} />;
      })}
      {showBig ? (
        <g opacity={clamp(n)} transform={`translate(${x} ${y - 180 - (1 - clamp(n)) * 22})`}>
          <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke">
            <tspan fontSize={260} fill={DP.orange}>{lit}</tspan>
            <tspan fontSize={140} fill={DP.white} dx={24}>OF {total}</tspan>
          </text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- S08: two orca types side by side, a humpback listening below
export const OrcaTypes: React.FC<{ t: number; x?: number; y?: number; scale?: number }> = ({ t, x = 960, y = 540, scale = 0.55 }) => (
  <g>
    <DpOrca uid="herring" x={x - 380} y={y} scale={scale} t={t} mouth={0.15} />
    <DpOrca uid="mammal" flip x={x + 380} y={y} scale={scale} t={t + 10} male={false} mouth={0.2} />
    <text x={x - 380} y={y + 190} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={48} letterSpacing={3} fill={DP.cyan} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">HERRING-EATING</text>
    <text x={x + 380} y={y + 190} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={48} letterSpacing={3} fill={DP.orange} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">MAMMAL-EATING</text>
    <DpHumpback uid="ear" x={x} y={y + 300} scale={0.35} t={t} swim={0.3} />
    <circle cx={x - 90} cy={y + 280} r={14} fill={DP.orange} stroke={DP.ink} strokeWidth={4} />
  </g>
);

// ---------------------------------------------------------------- S10 / S14: a tipping balance scale (SnapScale / ScaleIcon)
export const ScaleIcon: React.FC<{ x: number; y: number; t: number; tilt?: number; s?: number }> = ({ x, y, t, tilt = 12, s = 1 }) => {
  const ang = lerp(0, tilt, easeInOut(clamp(t / 24)));
  const pan = (dx: number) => (
    <g transform={`translate(${dx} 0)`}>
      <line x1={0} y1={0} x2={0} y2={90} stroke={DP.white} strokeWidth={6} />
      <path d="M -62 90 A 62 62 0 0 0 62 90 Z" fill={DP.chip} stroke={DP.white} strokeWidth={5} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinecap="round">
      <line x1={0} y1={-180} x2={0} y2={180} stroke={DP.white} strokeWidth={10} />
      <line x1={-120} y1={180} x2={120} y2={180} stroke={DP.white} strokeWidth={10} />
      <g transform={`rotate(${ang})`}>
        <line x1={-280} y1={0} x2={280} y2={0} stroke={DP.white} strokeWidth={10} />
        {pan(-260)}
        {pan(260)}
      </g>
      <circle r={18} fill={DP.orange} stroke={DP.ink} strokeWidth={5} />
    </g>
  );
};

// ---------------------------------------------------------------- S21: orcas circling a tiring calf (the calf itself is placed by shots.tsx at the centre)
export const OrcaCircle: React.FC<{ t: number; cx?: number; cy?: number; r?: number; scale?: number }> = ({ t, cx = 960, cy = 640, r = 420, scale = 0.5 }) => {
  const base = t * 0.008;
  return (
    <g>
      {[0, 1, 2].map((i) => {
        const a = base + (i * Math.PI * 2) / 3;
        const ox = cx + Math.cos(a) * r;
        const oy = cy + Math.sin(a) * r * 0.55;
        return <DpOrca key={i} uid={`circle${i}`} flip={Math.cos(a) < 0} x={ox} y={oy} scale={scale} t={t + i * 11} male={i === 0} mouth={0.25} opacity={0.9} />;
      })}
    </g>
  );
};

/** Little pop helper so chips/labels written here can share the same ease (used by shots for big numbers). */
export const popIn = (t: number, at: number, d = 8) => backOut(clamp((t - at) / d));
