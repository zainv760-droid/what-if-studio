import React from 'react';
import { clamp } from '../../engine/anim';
import { DP, DpDeepWater, DpFootageSlot, DpMarineSnow } from '../../engine/dp';
import type { ShotProps } from '../../engine/episode';

// Shared helpers for claude-U parts (dp-bigfin p05 + p06).
export const Vig = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;
export const Water: React.FC<{ t: number; depth?: number; fall?: number }> = ({ t, depth = 11000, fall }) => (
  <g>
    <DpDeepWater depth={depth} />
    <DpMarineSnow t={t} n={50} opacity={0.22} fall={fall} />
  </g>
);
export const foot = (slug: string, id: string, want: string, search: string): React.FC<ShotProps> => ({ t, len }) => (
  <DpFootageSlot slug={slug} id={id} want={want} search={search} t={t} len={len} />
);

/** Crew-cabin wall with one round window, seen from outside. crack 0..1. (960,540) = window centre. */
export const Porthole: React.FC<{ crack?: number }> = ({ crack = 0 }) => (
  <g stroke={DP.ink} strokeLinejoin="round" strokeLinecap="round">
    <circle cx={960} cy={540} r={640} fill="#6F7C89" strokeWidth={16} />
    <circle cx={960} cy={540} r={330} fill="#3A4553" strokeWidth={14} />
    {Array.from({ length: 12 }, (_, i) => (
      <circle key={i} cx={960 + Math.cos((i * Math.PI) / 6) * 295} cy={540 + Math.sin((i * Math.PI) / 6) * 295} r={15} fill="#A9B4BD" strokeWidth={6} />
    ))}
    <circle cx={960} cy={540} r={255} fill="#0D2233" strokeWidth={12} />
    <path d="M 790 460 A 190 190 0 0 1 900 362" fill="none" stroke="#fff" strokeOpacity={0.45} strokeWidth={20} />
    {crack > 0 ? (
      <g fill="none" stroke="#F4F7FA" strokeWidth={7}>
        {['M 790 420 L 885 500 L 905 565 L 1010 620 L 1080 715', 'M 885 500 L 975 470 L 1040 385', 'M 905 565 L 835 620 L 820 690', 'M 1010 620 L 1125 600'].map((d, i) => (
          <path key={d} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(crack * 2.2 - i * 0.4)} />
        ))}
      </g>
    ) : null}
  </g>
);
