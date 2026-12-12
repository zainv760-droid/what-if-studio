import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpTextCard, dpWords } from '../../engine/dp';
import { ArrivalFade, Cam, ChipSeq, Dark, SLUG, SoundArrival, Vig, ev, popIn } from './common';

// dp-humpback-p09: So, back to the nudge. The sound-trigger idea does a good job of explaining why a humpback swims toward an orca attack.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p09/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p09.md. Script words are never changed.
// Hedges stay hedged on screen: MUCH WEAKER / DID NOT CLAIM TO KNOW / CAUTIOUS CONCLUSION / EVEN IF UNINTENTIONAL / COULD NOT BE RULED OUT /
// SOME RESEARCHERS ARGUE / COULD BE RESPONDING. Altruism is not proven. Humpbacks are not heroes and not guardians.

/** 0.28 "So, back to the nudge." TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.28;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('BACK TO THE *NUDGE', [ev(0.95, s0), ev(1.12, s0), ev(1.30, s0), ev(1.47, s0)])}
      />
    </g>
  );
};

/** 1.64 "The sound- trigger idea does a good job of explaining why a humpback swims toward an orca attack." ANIM+LABEL (sound-trigger arrival). */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 1.64;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <SoundArrival t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(1.82, s0), text: 'SOUND-TRIGGER IDEA', x: 960, y: 170 },
          { at: ev(3.76, s0), text: 'A GOOD JOB OF EXPLAINING WHY', x: 960, y: 170 },
          { at: ev(6.18, s0), text: 'SWIMS TOWARD AN ORCA ATTACK', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 8.43 "It's much weaker at explaining what happens after the whale arrives." ANIM+LABEL (arrival, rings fade). */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.43;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <ArrivalFade t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(8.89, s0), text: 'MUCH WEAKER', x: 960, y: 170 },
          { at: ev(10.60, s0), text: 'AFTER THE WHALE ARRIVES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 12.46 "By then, it's close enough to see the seal." FOOT+LABEL (humpback close beside a seal, place stand-in). */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.46;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S04"
          want="a humpback close beside a seal at the surface (modern real stand-in)"
          search="whale seal ocean"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(13.47, s0), text: 'CLOSE ENOUGH', x: 960, y: 170 },
          { at: ev(14.35, s0), text: 'TO SEE THE SEAL', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};
