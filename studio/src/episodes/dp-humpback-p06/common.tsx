import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpHumpback, DpOrca } from '../../engine/dp';

// dp-humpback-p06 helpers (claude-O). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p06.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p06 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p06';

// ---------------------------------------------------------------- S03: GHOST_COMPARE — a humpback ghost beside three cars, then five or six elephants
export const GhostCompare: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 540 }) => {
  const carsK = easeInOut(clamp((t - 10) / 20));
  const elephantsK = easeInOut(clamp((t - 50) / 20));
  const car = (cx: number, cy: number) => (
    <g key={cx} transform={`translate(${cx} ${cy})`} stroke={DP.ink} strokeWidth={5} strokeLinejoin="round">
      <rect x={-95} y={-34} width={190} height={52} rx={20} fill={DP.chip} stroke={DP.white} />
      <path d="M -55 -34 L -40 -66 L 40 -66 L 58 -34 Z" fill={DP.chip} stroke={DP.white} />
      <circle cx={-55} cy={22} r={20} fill={DP.ink} />
      <circle cx={55} cy={22} r={20} fill={DP.ink} />
    </g>
  );
  const elephant = (cx: number, cy: number, op: number) => (
    <g key={cx} transform={`translate(${cx} ${cy})`} opacity={op} stroke={DP.ink} strokeWidth={5} strokeLinejoin="round">
      <ellipse cx={0} cy={0} rx={72} ry={48} fill="#7A8FA3" />
      <circle cx={68} cy={-18} r={32} fill="#7A8FA3" />
      <path d="M 92 -6 C 108 10 104 44 88 58" fill="none" strokeWidth={10} strokeLinecap="round" />
      <path d="M -48 40 L -48 72 M -16 44 L -16 72 M 20 44 L 20 72 M 48 40 L 48 72" stroke={DP.ink} strokeWidth={9} />
    </g>
  );
  return (
    <g>
      <DpHumpback uid="ghost" ghost x={x} y={y - 260} scale={0.5} t={t} opacity={0.35} />
      <g opacity={clamp(carsK)}>
        {car(x - 220, y + 40)}
        {car(x, y + 40)}
        {car(x + 220, y + 40)}
        <text x={x} y={y + 150} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={52} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">3 CARS</text>
      </g>
      <g opacity={clamp(elephantsK)}>
        {elephant(x - 360, y + 300, 1)}
        {elephant(x - 180, y + 300, 1)}
        {elephant(x, y + 300, 1)}
        {elephant(x + 180, y + 300, 1)}
        {elephant(x + 360, y + 300, 1)}
        {elephant(x + 520, y + 300, 0.35)}
        <text x={x} y={y + 410} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={52} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">5–6 ELEPHANTS</text>
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S06 (also S04 / S08): one big flipper with a "5 M" label
export const FlipperLabel: React.FC<{ t: number; x?: number; y?: number; scale?: number; label?: string; angle?: number }> = ({ t, x = 960, y = 620, scale = 1, label = '5 M', angle = -18 }) => {
  const k = easeOut(clamp(t / 20));
  return (
    <g transform={`translate(${x} ${y}) rotate(${angle * k}) scale(${scale})`} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
      <path d="M -260 -40 C -120 -90 140 -70 260 -10 C 280 0 260 22 200 40 C 60 78 -140 60 -260 10 Z" fill="#4F6B80" />
      {[-180, -120, -60, 0, 60, 120].map((bx) => (
        <circle key={bx} cx={bx} cy={-52 - Math.abs(bx) * 0.08} r={16} fill="#5A7288" />
      ))}
      <text x={0} y={-140} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={150} fill={DP.orange} stroke={DP.ink} strokeWidth={9} paintOrder="stroke" letterSpacing={6}>{label}</text>
    </g>
  );
};

// ---------------------------------------------------------------- S10: DATA, a fraction bar from 1/5 to 2/5, whales lighting up
export const RakeBar: React.FC<{ t: number; x?: number; y?: number; w?: number }> = ({ t, x = 960, y = 620, w = 1100 }) => {
  const p = easeOut(clamp((t - 2) / 40));
  const x0 = x - w / 2;
  const fillX = lerp(x0 + w * 0.2, x0 + w * 0.4, p);
  return (
    <g>
      <rect x={x0} y={y - 22} width={w} height={44} rx={22} fill={DP.chip} fillOpacity={0.9} stroke={DP.white} strokeOpacity={0.4} strokeWidth={3} />
      <rect x={x0 + w * 0.2} y={y - 22} width={w * 0.2} height={44} rx={22} fill={DP.orange} fillOpacity={0.25} />
      <rect x={x0 + w * 0.2} y={y - 22} width={Math.max(0, fillX - (x0 + w * 0.2))} height={44} rx={22} fill={DP.orange} />
      {[0, 0.2, 0.4, 0.6, 0.8, 1].map((f) => (
        <line key={f} x1={x0 + w * f} y1={y - 44} x2={x0 + w * f} y2={y + 44} stroke={DP.white} strokeWidth={5} />
      ))}
      <text x={x0 + w * 0.2} y={y + 100} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={56} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">1/5</text>
      <text x={x0 + w * 0.4} y={y + 100} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={56} fill={DP.orange} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">2/5</text>
      <text x={x} y={y - 110} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={52} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">RAKE MARKS</text>
      {Array.from({ length: 5 }, (_, i) => (
        <circle key={i} cx={x0 + ((i + 0.5) * w) / 5} cy={y - 170} r={18} fill={i < Math.floor(p * 2) + (p > 0.5 ? 1 : 0) && i < 2 ? DP.orange : DP.cyan} fillOpacity={i < 2 ? 1 : 0.5} stroke={DP.ink} strokeWidth={3} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- S12: ICON, a big warning mark
export const WarningMark: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const k = easeOut(clamp(t / 10));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * k)})`} opacity={clamp(k)}>
      <path d="M 0 -220 L 220 160 L -220 160 Z" fill={DP.orange} stroke={DP.ink} strokeWidth={10} strokeLinejoin="round" />
      <text textAnchor="middle" y={110} fontFamily={DPFONT} fontWeight={900} fontSize={260} fill={DP.ink}>!</text>
    </g>
  );
};

// ---------------------------------------------------------------- S19: small birds swarming a hawk until it gives up
export const MobBirds: React.FC<{ t: number; cx?: number; cy?: number; r?: number }> = ({ t, cx = 960, cy = 520, r = 320 }) => {
  const base = t * 0.02;
  const hawkX = cx + 120 - t * 1.2;
  return (
    <g strokeLinecap="round" strokeLinejoin="round">
      <g transform={`translate(${hawkX} ${cy})`} stroke={DP.ink} strokeWidth={7} fill="#3A4A5A">
        <path d="M -110 0 L 0 -46 L 110 0 L 0 30 Z" />
        <circle cx={118} cy={-8} r={16} />
      </g>
      {[0, 1, 2, 3, 4].map((i) => {
        const a = base + (i * Math.PI * 2) / 5;
        const bx = cx + Math.cos(a) * r;
        const by = cy + Math.sin(a) * r * 0.6;
        const flap = Math.sin(t / 5 + i * 2) * 14;
        return (
          <path key={i} d={`M ${bx - 34} ${by - flap} Q ${bx} ${by + 16} ${bx + 34} ${by - flap}`} fill="none" stroke={DP.white} strokeWidth={8} />
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- S09: faint rake marks on a flank (parallel scratches, fading in)
export const RakeMarks: React.FC<{ t: number; x: number; y: number; at?: number; w?: number }> = ({ t, x, y, at = 2, w = 320 }) => {
  const k = easeOut(clamp((t - at) / 16));
  return (
    <g opacity={clamp(k)} stroke={DP.white} strokeWidth={7} strokeLinecap="round" strokeOpacity={0.85}>
      <line x1={x - w / 2} y1={y - 36} x2={x + w / 2} y2={y - 60} />
      <line x1={x - w / 2} y1={y} x2={x + w / 2} y2={y - 24} />
      <line x1={x - w / 2} y1={y + 36} x2={x + w / 2} y2={y + 12} />
    </g>
  );
};

// ---------------------------------------------------------------- S14 / S15 / S17: humpbacks crowding in on an orca at the centre
export const MobCrowd: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const k = easeOut(clamp(t / Math.max(1, 60)));
  const spots = [
    { dx: -560, dy: -120, flip: false },
    { dx: 560, dy: -120, flip: true },
    { dx: 0, dy: 180, flip: false },
  ];
  return (
    <g>
      <DpOrca uid="mobbed" x={cx} y={cy} scale={0.55} t={t} mouth={0.2} opacity={0.85} />
      {spots.map((s, i) => (
        <DpHumpback key={i} uid={`mob${i}`} flip={s.flip} x={lerp(cx + s.dx * 1.4, cx + s.dx, k)} y={cy + s.dy} scale={0.5} t={t + i * 11} swim={0.7} />
      ))}
    </g>
  );
};

/** Little pop helper so chips/labels written here can share the same ease (used by shots for big numbers). */
export const popIn = (t: number, at: number, d = 8) => backOut(clamp((t - at) / d));
