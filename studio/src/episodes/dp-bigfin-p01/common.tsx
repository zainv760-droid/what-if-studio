import React from 'react';
import { clamp } from '../../engine/anim';
import { DpLabelChip } from '../../engine/dp';

// Shared helpers for claude-S parts (dp-bigfin p01 + p02).

/** local frame of a voice moment `sec` inside a shot whose first word is at `s0` (plan.py cuts 2 frames early). */
export const ev = (sec: number, s0: number) => Math.round(sec * 30) - (Math.round(s0 * 30) - 2);

/** camera transform: scale from -> to about (cx,cy), plus a drift (dx,dy), over the whole shot. */
export const camT = (t: number, len: number, from: number, to: number, cx = 960, cy = 540, dx = 0, dy = 0) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return `translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`;
};

export type ChipSpec = { at: number; text: string; sub?: string; accent?: boolean; x: number; y: number; tx?: number; ty?: number; size?: number };

/** One chip at a time: the latest one whose `at` has passed. */
export const ChipSeq: React.FC<{ t: number; chips: ChipSpec[] }> = ({ t, chips }) => {
  const c = [...chips].reverse().find((k) => t >= k.at);
  return c ? <DpLabelChip x={c.x} y={c.y} tx={c.tx} ty={c.ty} text={c.text} sub={c.sub} t={t - c.at} size={c.size} accent={c.accent} /> : null;
};
