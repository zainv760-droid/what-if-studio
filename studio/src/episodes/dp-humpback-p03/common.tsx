import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpHumpback, montereyRing } from '../../engine/dp';

// dp-humpback-p03 helpers (claude-N). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p03.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p03 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p03';

// ---------------------------------------------------------------- S06 / S07 / S08: the ring of 16 humpbacks (2 + at least 14)
/**
 * 16 humpbacks on montereyRing(16). Back whales first, then `children` (orcas, calf), then the front whales.
 * `arrive` (S06): the first `first` whales are already there, the rest swim in from the screen edges one by one
 * (start = at + k * stagger, duration dur, all in local frames). `spin` turns the ring (feed it t * 0.004 in S07).
 */
export const HumpbackRing: React.FC<{
  t: number;
  n?: number;
  cx?: number;
  cy?: number;
  rx?: number;
  ry?: number;
  baseScale?: number;
  spin?: number;
  arrive?: { at: number; stagger?: number; dur?: number; first?: number };
  children?: React.ReactNode;
}> = ({ t, n = 16, cx = 960, cy = 640, rx = 640, ry = 190, baseScale = 0.26, spin = 0, arrive, children }) => {
  const slots = montereyRing({ n, cx, cy, rx, ry, spin, baseScale });
  const first = arrive?.first ?? 2;
  const draw = (i: number) => {
    const s = slots[i];
    let x = s.x;
    let op = s.opacity;
    if (arrive && i >= first) {
      const k = clamp((t - arrive.at - (i - first) * (arrive.stagger ?? 3)) / (arrive.dur ?? 42));
      const fromX = s.x < cx ? -340 : 2260;
      x = lerp(fromX, s.x, easeOut(k));
      op = s.opacity * clamp(k * 6);
      if (k <= 0) return null;
    }
    return <DpHumpback key={i} uid={`ring${i}`} x={x} y={s.y} flip={s.flip} rot={s.rot} scale={s.scale} opacity={op} t={t + i * 9} />;
  };
  return (
    <g>
      {slots.map((s, i) => (s.back ? draw(i) : null))}
      {children}
      {slots.map((s, i) => (!s.back ? draw(i) : null))}
    </g>
  );
};

// ---------------------------------------------------------------- S07: a small clock whose hand sweeps (the hours go by)
/** p 0..1 over the shot; the hand turns six times, slowing down. No numerals (the chip carries MORE THAN 6 HOURS). */
export const HourClock: React.FC<{ x: number; y: number; p: number; r?: number }> = ({ x, y, p, r = 90 }) => {
  const ang = easeOut(clamp(p)) * 360 * 6;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill={DP.chip} fillOpacity={0.92} stroke={DP.white} strokeWidth={6} />
      {Array.from({ length: 12 }, (_, i) => (
        <line key={i} x1={0} y1={-r + 10} x2={0} y2={-r + (i % 3 === 0 ? 26 : 18)} stroke={DP.white} strokeWidth={4} strokeOpacity={0.8} transform={`rotate(${i * 30})`} />
      ))}
      <line x1={0} y1={0} x2={0} y2={-r + 30} stroke={DP.orange} strokeWidth={7} strokeLinecap="round" transform={`rotate(${ang})`} />
      <line x1={0} y1={0} x2={0} y2={-r + 52} stroke={DP.white} strokeWidth={7} strokeLinecap="round" transform={`rotate(${ang / 12})`} />
      <circle r={8} fill={DP.white} />
    </g>
  );
};

// ---------------------------------------------------------------- S12: DATA, 115 dots (cyan), 48 of them orange (Monterey Bay)
/** 23 x 5 = 115 dots. They appear one by one (p 0..1); then the first 48 turn orange from local frame litAt. */
export const EncounterDots: React.FC<{ t: number; p: number; litAt: number; y?: number }> = ({ t, p, litAt, y = 700 }) => {
  const cols = 23;
  const gap = 70;
  const x0 = 960 - ((cols - 1) * gap) / 2;
  const shown = Math.floor(115 * easeOut(clamp(p)));
  const lit = Math.floor(48 * easeOut(clamp((t - litAt) / 22)));
  return (
    <g>
      {Array.from({ length: 115 }, (_, i) => {
        if (i >= shown) return null;
        const on = i < lit;
        const cx = x0 + (i % cols) * gap;
        const cy = y + Math.floor(i / cols) * gap;
        return <circle key={i} cx={cx} cy={cy} r={on ? 22 : 18} fill={on ? DP.orange : DP.cyan} fillOpacity={on ? 1 : 0.7} stroke={DP.ink} strokeWidth={3} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- S14: ICON, a big toggle switch flips OFF -> ON
export const SwitchIcon: React.FC<{ x: number; y: number; t: number; flipAt: number; s?: number }> = ({ x, y, t, flipAt, s = 1 }) => {
  const k = easeOut(clamp((t - flipAt) / 9));
  const on = k > 0.5;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fontFamily={DPFONT} fontWeight={900}>
      <rect x={-280} y={-140} width={560} height={280} rx={140} fill={on ? DP.orange : DP.chip} stroke={DP.white} strokeWidth={10} />
      <circle cx={lerp(-140, 140, k)} cy={0} r={106} fill={DP.white} stroke={DP.ink} strokeWidth={8} />
      <text x={on ? -120 : 130} y={22} textAnchor="middle" fontSize={64} letterSpacing={4} fill={on ? DP.ink : DP.white} fillOpacity={0.85}>{on ? 'ON' : 'OFF'}</text>
    </g>
  );
};

// ---------------------------------------------------------------- S15: a dotted distance line that draws itself between two points
export const DottedSpan: React.FC<{ x0: number; x1: number; y: number; p: number }> = ({ x0, x1, y, p }) => {
  const xe = lerp(x0, x1, easeInOut(clamp(p)));
  return (
    <g stroke={DP.white} strokeWidth={6} strokeLinecap="round">
      <line x1={x0} y1={y - 30} x2={x0} y2={y + 30} />
      <line x1={x0} y1={y} x2={xe} y2={y} strokeDasharray="4 22" strokeOpacity={0.9} />
      {p > 0.97 ? <line x1={x1} y1={y - 30} x2={x1} y2={y + 30} /> : null}
    </g>
  );
};

// ---------------------------------------------------------------- S18: a simple flat dolphin (no kit dolphin; same outline rules as the kit whales)
export const Dolphin: React.FC<{ x: number; y: number; scale?: number; flip?: boolean; t: number; opacity?: number }> = ({ x, y, scale = 1, flip = false, t, opacity = 1 }) => {
  const bob = Math.sin(t / 14) * 10;
  const wag = Math.sin(t / 8) * 7;
  return (
    <g transform={`translate(${x} ${y + bob}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
      <path d={`M -150 0 L -218 ${-44 + wag} L -196 0 L -218 ${44 + wag} Z`} fill="#4A6579" />
      <path d="M -150 0 C -110 -54 20 -64 90 -24 L 176 -8 L 182 8 L 96 22 C 30 52 -90 48 -150 6 Z" fill="#4F6B80" />
      <path d="M 96 22 C 30 52 -90 48 -150 6 C -90 30 20 30 96 10 Z" fill="#C9D6DD" stroke="none" />
      <path d="M -18 -56 C -8 -102 22 -108 44 -84 C 22 -74 12 -64 4 -52 Z" fill="#4A6579" />
      <circle cx={78} cy={-10} r={7} fill={DP.ink} stroke="none" />
    </g>
  );
};

// ---------------------------------------------------------------- S22: DATA, a pulse races along AIR and along WATER (water ~4x faster)
/** Two tracks. The WATER pulse repeats every `period` frames, the AIR pulse needs 4x as long, so WATER is always ahead. */
export const SoundRace: React.FC<{ t: number; period?: number; at?: number }> = ({ t, period = 40, at = 4 }) => {
  const x0 = 330;
  const x1 = 1640;
  const lane = (y: number, label: string, mul: number, color: string) => {
    const tt = Math.max(0, t - at);
    const ph = (tt / (period * mul)) % 1;
    const px = lerp(x0, x1, ph);
    return (
      <g key={label}>
        <rect x={x0 - 20} y={y - 8} width={x1 - x0 + 40} height={16} rx={8} fill={DP.chip} fillOpacity={0.9} stroke={DP.white} strokeOpacity={0.4} strokeWidth={3} />
        {[0.12, 0.24, 0.36].map((d, i) => (
          <circle key={i} cx={px - (d * 360) * (mul === 1 ? 1 : 0.5)} cy={y} r={20 - i * 4} fill={color} fillOpacity={0.4 - i * 0.1} />
        ))}
        <circle cx={px} cy={y} r={32} fill={color} stroke={DP.ink} strokeWidth={5} />
        <text x={x0 - 40} y={y + 22} textAnchor="end" fontFamily={DPFONT} fontWeight={900} fontSize={60} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={6} paintOrder="stroke">{label}</text>
      </g>
    );
  };
  return (
    <g>
      {lane(560, 'AIR', 4, DP.white)}
      {lane(800, 'WATER', 1, DP.cyan)}
    </g>
  );
};

// ---------------------------------------------------------------- S23: a scale bar of kilometres (no numbers), ticks appear one by one
export const KmScale: React.FC<{ t: number; x0?: number; x1?: number; y?: number; at?: number }> = ({ t, x0 = 240, x1 = 1680, y = 900, at = 0 }) => {
  const p = easeOut(clamp((t - at) / 40));
  return (
    <g>
      <line x1={x0} y1={y} x2={lerp(x0, x1, p)} y2={y} stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" />
      {Array.from({ length: 7 }, (_, i) => {
        const tx = x0 + ((x1 - x0) * i) / 6;
        if (tx > lerp(x0, x1, p) + 1) return null;
        return <line key={i} x1={tx} y1={y - 22} x2={tx} y2={y + 22} stroke={DP.cyan} strokeWidth={6} />;
      })}
    </g>
  );
};

/** Little pop helper so chips/labels written here can share the same ease (used by shots for big numbers). */
export const popIn = (t: number, at: number, d = 8) => backOut(clamp((t - at) / d));
