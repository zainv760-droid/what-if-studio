import React from 'react';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import { DpHumpback, DpSeal, HUMPBACK_CHEST } from '../../engine/dp';

// THE NUDGE (dp-humpback recurring motif). OWNER: claude-M (p01). Reused EXACTLY in p09 and p10 (claude-Q): import this file, do not redraw.
//   import { DpNudge, NUDGE } from '../dp-humpback-common/nudge';
// One drawing, one clock. Everything is a pure function of t (frames, shot clock) so the same t = the same frame.
//
// Story (script p01): seal swims to the humpback -> whale rolls belly-up -> seal hauls onto the chest -> whale arches (lifts seal clear of the sea)
//   -> rushing water slides the seal toward the edge -> the flipper sweeps and NUDGES it back to the MIDDLE of the chest.
// Phases (frames at 30 fps, relative to `start`):
export const NUDGE = {
  APPROACH: [0, 40], // seal swims in from the right (pose swim, fear high)
  ROLL: [30, 80], // whale rolls belly-up
  HAUL: [70, 100], // seal hauls itself onto the chest edge
  ARCH: [100, 130], // whale arches (whole body rises) and the seal is lifted clear of the sea
  RUSH: [130, 150], // rushing water: seal slips toward the edge
  NUDGE_HIT: [150, 180], // flipper sweeps forward, pushes the seal back to the middle (the key frame ~165)
  SETTLE: [180, 215], // flipper returns, seal rests on the middle of the chest
  END: 215,
  /** the frame of the push itself (use it to cut / add a sound / light the label on the word "nudged") */
  PUSH_FRAME: 165,
} as const;

const seg = (t: number, [a, b]: readonly [number, number]) => clamp((t - a) / (b - a));

export type DpNudgeProps = {
  /** shot clock in frames */
  t: number;
  /** frame offset: the scene starts at `start` (t < start = nothing but water) */
  start?: number;
  x?: number;
  y?: number;
  scale?: number;
  /** jump to the finished pose (seal resting on the middle of the chest, flipper down): for p10 "seal on chest" */
  hold?: boolean;
  /** replay speed (1 = as p01) */
  speed?: number;
  /** time-warp to the voice: shot-clock frames of the 7 canonical marks [APPROACH start, ROLL start, HAUL start, ARCH start, RUSH start, NUDGE_HIT start, SETTLE end].
   *  Default = NUDGE_MARKS (the drawing's own 215-frame timing). p01 passes frames that land on the spoken words; the drawing itself never changes. */
  at?: number[];
  /** 0..1 fade of the whale only (p01: it emerges from the dark while the seal swims toward it). Default 1. */
  whaleOpacity?: number;
  /** hide the water-rush streaks (keep the drawing but no extra fx) */
  rush?: boolean;
};

/** canonical frames of the 7 marks (see DpNudgeProps.at) */
export const NUDGE_MARKS = [0, 30, 70, 100, 130, 150, 215];
const warp = (t: number, at: number[]) => {
  if (t <= at[0]) return 0;
  for (let i = 0; i < NUDGE_MARKS.length - 1; i++) {
    if (t <= at[i + 1]) return NUDGE_MARKS[i] + ((t - at[i]) / Math.max(1e-6, at[i + 1] - at[i])) * (NUDGE_MARKS[i + 1] - NUDGE_MARKS[i]);
  }
  return NUDGE.END + (t - at[at.length - 1]);
};

/** Returns the numbers that drive the drawing (useful to place chips / know when the push happens). */
export const nudgeState = (tt: number, hold = false) => {
  if (hold) return { flipper: 0, roll: 1, sealDx: 0, sealDy: 0, lift: 0, sealX: 0, sealIn: 1, onWhale: true, rush: 0, tilt: 0 };
  const approach = easeOut(seg(tt, NUDGE.APPROACH));
  const roll = easeInOut(seg(tt, NUDGE.ROLL));
  const haul = easeInOut(seg(tt, NUDGE.HAUL));
  const arch = Math.sin(seg(tt, NUDGE.ARCH) * Math.PI * 0.5);
  const rush = Math.sin(seg(tt, NUDGE.RUSH) * Math.PI);
  const slipRaw = easeInOut(seg(tt, NUDGE.RUSH));
  const hit = seg(tt, NUDGE.NUDGE_HIT);
  // flipper: sweeps up to 1 around the push frame, then back to 0 on settle
  const sweep = hit < 0.55 ? easeInOut(hit / 0.55) : 1 - easeInOut(seg(tt, NUDGE.SETTLE));
  const flipper = tt < NUDGE.NUDGE_HIT[0] ? 0 : sweep;
  // seal offset from the chest middle (local units, pre-scale): slips +110 toward the edge in the rush, pushed back to 0 by the flipper
  const slip = slipRaw * 110;
  const back = easeInOut(clamp((hit - 0.35) / 0.4));
  const sealDx = slip * (1 - back);
  const sealDy = -slipRaw * 14 * (1 - back);
  const sealIn = approach;
  return {
    flipper,
    roll,
    sealDx,
    sealDy,
    lift: arch,
    sealX: (1 - approach) * 620,
    sealIn,
    onWhale: haul > 0.5,
    rush,
    tilt: (rush * 3 + arch * -2) * (1 - back),
  };
};

export const DpNudge: React.FC<DpNudgeProps> = ({ t, start = 0, x = 940, y = 560, scale = 0.9, hold = false, speed = 1, at, whaleOpacity = 1, rush: showRush = true }) => {
  const tt = hold ? NUDGE.END : at ? warp(t - start, at) : Math.max(0, (t - start) * speed);
  const s = nudgeState(tt, hold);
  const wy = y - s.lift * 26 * scale; // the whole whale rises on the arch
  const wrot = s.tilt;
  // seal: swimming in from the right until it reaches the chest, then resting on it
  const chest = { x: HUMPBACK_CHEST.x, y: HUMPBACK_CHEST.y };
  const sealLocalX = chest.x + s.sealDx;
  const sealLocalY = chest.y + s.sealDy;
  const sealX = x + (sealLocalX + s.sealX) * scale;
  const sealY = s.onWhale ? wy + sealLocalY * scale : y + (sealLocalY + (1 - s.sealIn) * 90 + 150 * (1 - easeInOut(seg(tt, NUDGE.HAUL)))) * scale;
  const sealPose = s.onWhale ? 'rest' : 'swim';
  return (
    <g>
      <g transform={`rotate(${wrot} ${x} ${wy})`}>
        <DpHumpback x={x} y={wy} scale={scale} t={t} flipper={s.flipper} roll={s.roll} opacity={whaleOpacity} />
        {s.sealIn > 0.01 ? (
          <DpSeal x={sealX} y={sealY} scale={scale * 0.9} t={t} pose={sealPose} fear={s.onWhale ? 0.8 : 1} flip={!s.onWhale} />
        ) : null}
      </g>
      {showRush && s.rush > 0.02 ? <RushStreaks t={tt} x={x} y={wy + 40 * scale} scale={scale} k={s.rush} /> : null}
    </g>
  );
};

// pale streaks of rushing water sweeping across the chest (visible only during RUSH): no new colours, just the water-white of the kit
const RushStreaks: React.FC<{ t: number; x: number; y: number; scale: number; k: number }> = ({ t, x, y, scale, k }) => (
  <g opacity={0.55 * k} stroke="#DCEBF5" strokeWidth={5 * scale} strokeLinecap="round" fill="none">
    {[0, 1, 2, 3, 4].map((i) => {
      const dx = ((t * 14 + i * 97) % 520) - 140;
      const yy = -140 + i * 34;
      return <path key={i} d={`M ${x + (dx + 0) * scale} ${y + yy * scale} q ${60 * scale} ${-10 * scale} ${130 * scale} ${4 * scale}`} />;
    })}
  </g>
);
