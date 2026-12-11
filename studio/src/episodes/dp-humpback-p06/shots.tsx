import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpHumpback, DpMonterey, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, ChipSeq, Dark, FlipperLabel, GhostCompare, SLUG, Vig, ev, popIn,
} from './common';

// dp-humpback-p06: Adults are another matter — a humpback is around fifteen metres long and weighs thirty tonnes or more, about three cars end to end, with the weight of five or six elephants, and it carries weapons.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p06/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p06.md. Script words are never changed.
// Hedges stay hedged on screen: AROUND / ABOUT / NO CONFIRMED / MAY. Humpbacks are not heroes. The caveat must say NO CONFIRMED BLOW, never "humpbacks win fights".

/** 0.23 "Adults are another matter." TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.23;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('ADULTS ARE / ANOTHER *MATTER', [ev(0.23, s0), ev(0.66, s0), ev(0.92, s0), ev(1.51, s0)])}
      />
    </g>
  );
};

/** 2.48 "A humpback is around fifteen metres long and weighs thirty tonnes or more." FOOT+LABEL: a humpback full body at the surface (stand-in), dark teal grade, PUSH_IN, big AROUND 15 M / 30+ T. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.48;
  const n1 = popIn(t, ev(3.87, s0), 8);
  const n2 = popIn(t, ev(5.35, s0), 8);
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S02" want="a humpback full body at the surface (place stand-in), dark teal grade" search="humpback whale full body surface" t={t} len={len} />
      <g opacity={clamp(n1)} transform={`translate(960 ${430 - (1 - clamp(n1)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>
          <tspan fontSize={110} fill={DP.white}>AROUND </tspan>
          <tspan fontSize={200} fill={DP.orange}>15 M</tspan>
        </text>
      </g>
      <g opacity={clamp(n2)} transform={`translate(960 ${650 - (1 - clamp(n2)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>
          <tspan fontSize={200} fill={DP.orange}>30+ T</tspan>
        </text>
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(3.87, s0), text: 'AROUND FIFTEEN METRES', x: 960, y: 170 },
          { at: ev(5.35, s0), text: 'WEIGHS THIRTY TONNES OR MORE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 7.38 "That's about three cars end to end, with the weight of five or six elephants." ANIM+LABEL: GHOST_COMPARE — a humpback ghost beside three cars end to end, then five or six elephants. PUSH_IN. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 7.38;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <GhostCompare t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(8.15, s0), text: 'ABOUT THREE CARS END TO END', x: 960, y: 170 },
          { at: ev(10.71, s0), text: 'WEIGHT OF FIVE OR SIX ELEPHANTS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 12.31 "And it carries weapons." ANIM+LABEL: a humpback turns, its flipper and fluke outlined. PUSH_IN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.31;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={lerp(600, 800, k)} y={620} scale={0.65} t={t} swim={0.5} />
      </DpMonterey>
      <FlipperLabel x={1400} y={700} t={t} scale={0.7} label="" angle={-18} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(12.91, s0), text: 'IT CARRIES WEAPONS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
