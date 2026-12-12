import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpTextCard, dpWords } from '../../engine/dp';
import { Cam, ChipSeq, Dark, GuardQuestion, GuardStranger, SLUG, Vig, ev, popIn } from './common';

// dp-humpback-p08: Defending family makes sense. Defending a stranger of another species, for hours, is the part science can't yet explain.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p08/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p08.md. Script words are never changed.
// Hedges stay hedged on screen: ROUGHLY / ABOUT / SHE BELIEVES / NO OBVIOUS SIGN / COULD SIMPLY / MORE THAN ONE POSSIBLE READING.
// Nan Hauser's claim is her belief, not proof. Humpbacks are not heroes and not guardians; the "guardians" line is about what we want.

/** 0.28 "Defending family makes sense." TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.28;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('DEFENDING FAMILY / MAKES *SENSE', [ev(0.28, s0), ev(0.90, s0), ev(1.52, s0), ev(1.97, s0)])}
      />
    </g>
  );
};

/** 2.53 "Defending a stranger of another species, for hours," ANIM+LABEL (humpback guards a seal, hour after hour). */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.53;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <GuardStranger t={t} x={960} y={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(2.53, s0), text: 'DEFENDING A STRANGER', x: 960, y: 170 },
          { at: ev(4.04, s0), text: 'OF ANOTHER SPECIES, FOR HOURS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 6.07 "is the part science can't yet explain." ANIM+LABEL (guarded stranger, question mark over the humpback). */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 6.07;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <GuardQuestion t={t} cx={960} cy={640} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(6.07, s0), text: 'IS THE PART', x: 960, y: 170 },
          { at: ev(7.00, s0), text: "SCIENCE CAN'T YET EXPLAIN", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 8.99 "The most famous version of this idea involves a person." FOOT+LABEL (diver with a whale nearby, place stand-in). */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.99;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S04"
          want="a diver with a whale nearby (modern real stand-in)"
          search="diver whale"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(9.21, s0), text: 'MOST FAMOUS VERSION', x: 960, y: 170 },
          { at: ev(11.01, s0), text: 'INVOLVES A PERSON', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};
