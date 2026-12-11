import React from 'react';
import { backOut, clamp, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpHumpback, DpOrca, DpSeal } from '../../engine/dp';

// dp-humpback-p02 helpers (claude-M). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p02.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq, ReviewPapers are claude-M's own p01 helpers, re-exported so p02 has ONE import.

export { ev, Cam, Dark, Vig, ChipSeq, ReviewPapers } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p02';

// ---------------------------------------------------------------- S03: DATA bar, 57% of a full-width track (cyan thin-line style)
/** p 0..1 fills the bar up to `value` (0.57) of the track; the rest of the track stays EMPTY. A small humpback rides the bar's end. No other numbers. */
export const ApproachBar: React.FC<{ p: number; t: number; value?: number; y?: number }> = ({ p, t, value = 0.57, y = 640 }) => {
  const x0 = 240;
  const w = 1440;
  const h = 76;
  const fill = w * value * easeOut(clamp(p));
  const xe = x0 + fill;
  return (
    <g fontFamily={DPFONT} fontWeight={800}>
      <rect x={x0} y={y} width={w} height={h} rx={h / 2} fill={DP.chip} fillOpacity={0.9} stroke={DP.cyan} strokeOpacity={0.45} strokeWidth={4} />
      {Array.from({ length: 9 }, (_, i) => (
        <line key={i} x1={x0 + ((i + 1) * w) / 10} y1={y + h + 10} x2={x0 + ((i + 1) * w) / 10} y2={y + h + 28} stroke={DP.white} strokeOpacity={0.3} strokeWidth={3} />
      ))}
      <rect x={x0} y={y} width={Math.max(0, fill)} height={h} rx={h / 2} fill={DP.cyan} stroke={DP.ink} strokeWidth={4} opacity={0.95} />
      <DpHumpback uid="bar" x={xe - 10} y={y - 64 + Math.sin(t / 15) * 4} scale={0.1} t={t} />
    </g>
  );
};

// ---------------------------------------------------------------- S04: a pod is a small group of orcas
/** Three orcas close together (a pod). ghost = dashed outlines only (a pod the humpback ignores). */
export const OrcaPod: React.FC<{ x: number; y: number; t: number; ghost?: boolean; uid: string; scale?: number; flip?: boolean; opacity?: number }> = ({
  x, y, t, ghost = false, uid, scale = 0.34, flip = false, opacity = 1,
}) => (
  <g opacity={opacity}>
    <DpOrca uid={`${uid}a`} x={x - 150} y={y + 30} scale={scale * 0.9} t={t + 7} flip={flip} ghost={ghost} male={false} />
    <DpOrca uid={`${uid}b`} x={x + 10} y={y - 34} scale={scale} t={t} flip={flip} ghost={ghost} />
    <DpOrca uid={`${uid}c`} x={x + 150} y={y + 40} scale={scale * 0.85} t={t + 19} flip={flip} ghost={ghost} male={false} />
  </g>
);

// ---------------------------------------------------------------- S10 / S12: a humpback's thought bubble
/** Hollow thought bubble rising from (x, y): 3 small circles then a big one. kind 'question' = a big question mark, 'empty' = a dashed empty circle (wants something). */
export const ThoughtBubble: React.FC<{ x: number; y: number; t: number; at: number; kind: 'question' | 'empty'; r?: number }> = ({ x, y, t, at, kind, r = 190 }) => {
  const k = clamp((t - at) / 14);
  if (k <= 0) return null;
  const pop = backOut(k);
  const bob = Math.sin(t / 22) * 8;
  return (
    <g opacity={k}>
      {[0.2, 0.42, 0.68].map((f, i) => (
        <circle key={i} cx={x - 40 * (1 - f) - i * 6} cy={y + 20 + (1 - f) * 170 + bob * 0.4} r={10 + i * 9} fill={DP.chip} fillOpacity={0.9} stroke={DP.white} strokeWidth={4} opacity={clamp((t - at - i * 3) / 6)} />
      ))}
      <g transform={`translate(${x} ${y + bob}) scale(${pop})`}>
        <circle r={r} fill={DP.chip} fillOpacity={0.88} stroke={DP.white} strokeWidth={6} />
        {kind === 'question' ? (
          <text y={r * 0.38} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={r * 1.15} fill={DP.orange}>?</text>
        ) : (
          <circle r={r * 0.5} fill="none" stroke={DP.white} strokeOpacity={0.75} strokeWidth={7} strokeDasharray="18 16" />
        )}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S14: ICON panels, KRILL (tick) vs SEAL (cross)
/** Two dark rounded panels. Left: krill + tick (at tickAt). Right: seal + cross (at crossAt). All times are local frames from ev(). */
export const KrillSealPanels: React.FC<{ t: number; tickAt: number; crossAt: number }> = ({ t, tickAt, crossAt }) => {
  const panel = (cx: number, label: string, ok: boolean, at: number, children: React.ReactNode) => {
    const k = clamp((t - at) / 8);
    return (
      <g transform={`translate(${cx} 520)`}>
        <rect x={-380} y={-300} width={760} height={600} rx={48} fill={DP.chip} fillOpacity={0.94} stroke={DP.white} strokeOpacity={0.55} strokeWidth={5} />
        {children}
        <text y={236} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={64} letterSpacing={4} fill={DP.white}>{label}</text>
        {k > 0 ? (
          <g transform={`translate(250 -190) scale(${backOut(k)})`} opacity={k}>
            <circle r={78} fill={ok ? DP.cyan : DP.orange} stroke={DP.ink} strokeWidth={6} />
            {ok ? (
              <path d="M -38 4 L -10 34 L 42 -30" fill="none" stroke={DP.ink} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
            ) : (
              <path d="M -34 -34 L 34 34 M 34 -34 L -34 34" fill="none" stroke={DP.ink} strokeWidth={17} strokeLinecap="round" />
            )}
          </g>
        ) : null}
      </g>
    );
  };
  return (
    <g>
      {panel(540, 'KRILL', true, tickAt, (
        <g>
          {Array.from({ length: 26 }, (_, i) => {
            const bx = -230 + ((i * 97) % 460);
            const by = -150 + ((i * 61) % 260) + Math.sin((t + i * 13) / 19) * 8;
            return (
              <g key={i} transform={`translate(${bx} ${by}) rotate(${(i % 5) * 9 - 18})`}>
                <ellipse rx={26} ry={9} fill="#E58A6B" stroke={DP.ink} strokeWidth={3} />
                <circle cx={14} cy={-2} r={3} fill={DP.ink} />
              </g>
            );
          })}
        </g>
      ))}
      {panel(1380, 'SEAL', false, crossAt, <DpSeal x={0} y={-40} scale={1.5} t={t} pose="rest" />)}
    </g>
  );
};
