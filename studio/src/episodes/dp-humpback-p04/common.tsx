import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpGrayWhale, DpHumpback } from '../../engine/dp';

// dp-humpback-p04 helpers (claude-N). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p04.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p04 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p04';

// ---------------------------------------------------------------- S03: DATA, a timeline — an orca-call tick, a long gap, a humpback-arrival tick
export const CallTimeline: React.FC<{
  t: number;
  callAt: number;
  arriveAt: number;
  x?: number;
  y?: number;
  w?: number;
}> = ({ t, callAt, arriveAt, x = 960, y = 620, w = 1200 }) => {
  const x0 = x - w / 2;
  const x1 = x + w / 2;
  const callX = lerp(x0, x1, 0.25);
  const arriveX = lerp(x0, x1, 0.78);
  const callK = easeOut(clamp((t - callAt) / 8));
  const arriveK = easeOut(clamp((t - arriveAt) / 8));
  const tick = (tx: number, k: number, color: string, label: string) => (
    <g opacity={clamp(k)} transform={`translate(${tx} ${y}) scale(${0.6 + 0.4 * clamp(k)})`}>
      <line x1={0} y1={-46} x2={0} y2={46} stroke={DP.white} strokeWidth={8} strokeLinecap="round" />
      <circle cy={0} r={16} fill={color} stroke={DP.ink} strokeWidth={4} />
      <text y={92} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={44} letterSpacing={3} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">{label}</text>
    </g>
  );
  return (
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={DP.white} strokeWidth={6} strokeLinecap="round" strokeOpacity={0.5} />
      <line x1={callX} y1={y} x2={arriveX} y2={y} stroke={DP.white} strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" strokeOpacity={0.7} />
      {tick(callX, callK, DP.cyan, 'ORCA CALL')}
      {tick(arriveX, arriveK, DP.orange, 'HUMPBACKS ARRIVE')}
    </g>
  );
};

// ---------------------------------------------------------------- S07: a simple flat sunfish (no kit sunfish; same outline rules as the kit whales, cf. p03 Dolphin)
export const Sunfish: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; t: number; opacity?: number }> = ({ x, y, scale = 1, flip = false, t, opacity = 1 }) => {
  const bob = Math.sin(t / 14) * 10;
  const wag = Math.sin(t / 8) * 6;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
      <path d={`M -18 -118 C 6 -168 44 -166 58 -122 C 40 -112 24 -110 8 -108 Z`} fill="#5A7288" />
      <path d={`M -18 118 C 6 168 44 166 58 122 C 40 112 24 110 8 108 Z`} fill="#5A7288" />
      <ellipse cx={0} cy={0} rx={96} ry={128} fill="#7A8FA3" />
      <path d={`M -96 0 C -70 -60 -20 -96 30 -88 C 70 -80 92 -40 92 0 C 92 40 70 80 30 88 C -20 96 -70 60 -96 0 Z`} fill="#8FA3B5" />
      <path d={`M 92 ${-6 + wag} L 150 ${-34 + wag} L 138 0 L 150 ${34 + wag} Z`} fill="#5A7288" />
      <circle cx={58} cy={-34} r={8} fill={DP.ink} stroke="none" />
      <path d="M 84 22 Q 92 30 82 38" fill="none" strokeWidth={5} />
    </g>
  );
};

// ---------------------------------------------------------------- S10: ICON, a big orange question mark
export const QuestionMark: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const k = easeOut(clamp(t / 10));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * k)})`} opacity={clamp(k)}>
      <text textAnchor="middle" y={140} fontFamily={DPFONT} fontWeight={900} fontSize={420} fill={DP.orange} stroke={DP.ink} strokeWidth={10} paintOrder="stroke">?</text>
    </g>
  );
};

// ---------------------------------------------------------------- S12: comment bubbles rising (the CTA answers)
export const CommentBubbles: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 720 }) => {
  const spots = [
    { dx: -320, at: 2, w: 240 },
    { dx: 0, at: 14, w: 280 },
    { dx: 320, at: 26, w: 240 },
  ];
  return (
    <g>
      {spots.map((b, i) => {
        const k = easeInOut(clamp((t - b.at) / 30));
        if (k <= 0) return null;
        return (
          <g key={i} transform={`translate(${x + b.dx} ${y - k * 180})`} opacity={clamp(k * 1.4)}>
            <rect x={-b.w / 2} y={-70} width={b.w} height={140} rx={40} fill={DP.chip} fillOpacity={0.92} stroke={DP.white} strokeWidth={5} />
            <path d={`M -30 70 L -50 108 L 10 70 Z`} fill={DP.chip} stroke={DP.white} strokeWidth={5} />
            <line x1={-b.w / 2 + 36} y1={-24} x2={b.w / 2 - 36} y2={-24} stroke={DP.white} strokeWidth={7} strokeLinecap="round" strokeOpacity={0.7} />
            <line x1={-b.w / 2 + 36} y1={8} x2={b.w / 2 - 60} y2={8} stroke={DP.white} strokeWidth={7} strokeLinecap="round" strokeOpacity={0.7} />
            <line x1={-b.w / 2 + 36} y1={40} x2={b.w / 2 - 100} y2={40} stroke={DP.white} strokeWidth={7} strokeLinecap="round" strokeOpacity={0.5} />
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- S13: a small proposal card that cracks (the explanation has a problem)
export const CrackCard: React.FC<{ t: number; x: number; y: number; crackAt: number; w?: number; h?: number }> = ({ t, x, y, crackAt, w = 560, h = 320 }) => {
  const k = easeOut(clamp((t - crackAt) / 12));
  const segs = [
    [0, -h / 2, -40, -h / 4],
    [-40, -h / 4, 30, 0],
    [30, 0, -30, h / 4],
    [-30, h / 4, 10, h / 2],
  ] as const;
  return (
    <g transform={`translate(${x} ${y}) rotate(${-4 * k})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={28} fill={DP.chip} fillOpacity={0.95} stroke={DP.white} strokeWidth={6} />
      <text textAnchor="middle" y={-24} fontFamily={DPFONT} fontWeight={900} fontSize={52} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">ONE PROPOSAL</text>
      <text textAnchor="middle" y={52} fontFamily={DPFONT} fontWeight={900} fontSize={44} letterSpacing={3} fill={DP.cyan} stroke={DP.ink} strokeWidth={4} paintOrder="stroke">MAY FIRST RESPOND</text>
      {segs.map((s, i) => (
        <line key={i} x1={s[0]} y1={s[1]} x2={s[2]} y2={s[3]} stroke={DP.orange} strokeWidth={9} strokeLinecap="round" opacity={k > (i + 1) / segs.length ? 1 : 0} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- S20 / S21: a top-down dotted track with sharp 90-degree turns, mother + calf moving along it
export const MotherTrack: React.FC<{
  t: number;
  points: { x: number; y: number }[];
  at?: number;
  scale?: number;
}> = ({ t, points, at = 0, scale = 0.35 }) => {
  if (points.length < 2) return null;
  const segs = points.slice(0, -1).map((p, i) => {
    const q = points[i + 1];
    return { len: Math.hypot(q.x - p.x, q.y - p.y), p, q };
  });
  const total = segs.reduce((a, s) => a + s.len, 0);
  const p = easeOut(clamp((t - at) / 100));
  const target = p * total;
  let walked = 0;
  let pos = points[points.length - 1];
  let dir = segs[segs.length - 1];
  for (const s of segs) {
    if (target <= walked + s.len) {
      const f = s.len === 0 ? 0 : (target - walked) / s.len;
      pos = { x: lerp(s.p.x, s.q.x, f), y: lerp(s.p.y, s.q.y, f) };
      dir = s;
      break;
    }
    walked += s.len;
  }
  const behind = Math.max(0, target - 130);
  let calfPos = points[0];
  let w2 = 0;
  for (const s of segs) {
    if (behind <= w2 + s.len) {
      const f = s.len === 0 ? 0 : (behind - w2) / s.len;
      calfPos = { x: lerp(s.p.x, s.q.x, f), y: lerp(s.p.y, s.q.y, f) };
      break;
    }
    w2 += s.len;
  }
  const d = `M ${points[0].x} ${points[0].y} ` + points.slice(1).map((pt) => `L ${pt.x} ${pt.y}`).join(' ');
  const flip = dir.q.x - dir.p.x < 0;
  return (
    <g>
      <path d={d} fill="none" stroke={DP.cyan} strokeWidth={5} strokeDasharray="4 18" strokeLinecap="round" strokeOpacity={0.85} />
      {points.map((pt, i) => (
        <circle key={i} cx={pt.x} cy={pt.y} r={10} fill={DP.white} stroke={DP.ink} strokeWidth={3} />
      ))}
      <DpGrayWhale uid="calf" flip={flip} x={calfPos.x} y={calfPos.y + 56} scale={scale * 0.7} t={t + 6} swim={0.5} />
      <DpHumpback uid="mom" flip={flip} x={pos.x} y={pos.y} scale={scale} t={t} swim={0.5} />
    </g>
  );
};

// ---------------------------------------------------------------- S21: the big 90-degree label for the sharp-turns track
export const DegLabel: React.FC<{ x: number; y: number; t: number; at?: number; s?: number }> = ({ x, y, t, at = 0, s = 1 }) => {
  const k = easeOut(clamp((t - at) / 8));
  return (
    <g opacity={clamp(k)} transform={`translate(${x} ${y - (1 - clamp(k)) * 24}) scale(${s})`}>
      <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={260} fill={DP.orange} stroke={DP.ink} strokeWidth={10} paintOrder="stroke" letterSpacing={6}>90°</text>
    </g>
  );
};

/** Little pop helper so chips/labels written here can share the same ease (used by shots for big numbers). */
export const popIn = (t: number, at: number, d = 8) => backOut(clamp((t - at) / d));
