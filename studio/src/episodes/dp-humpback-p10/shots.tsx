import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpOcean, DpTextCard, dpWords } from '../../engine/dp';
import { AttackSoundTurn, Cam, ChipSeq, Dark, SLUG, ThreePointFrame, Vig, ev, popIn } from './common';

// dp-humpback-p10: So here is the most honest answer. First, orcas do kill humpback calves, and that threat may have shaped how humpbacks respond.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p10/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p10.md. Script words are never changed.
// Hedges stay hedged on screen: MAY HAVE SHAPED / SEEM TO REACT / LOOKS VERY MUCH LIKE CARE / NOBODY CAN SAY FOR SURE / PROBABLY NOT / MAY HAVE BEEN / MAYBE.
// Altruism is not proven. The humpback is not a hero and not a guardian. Only number: 2009.

/** 0.49 "So here is the most honest answer." TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.49;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('THE MOST *HONEST ANSWER', [ev(1.27, s0), ev(1.53, s0), ev(1.80, s0), ev(2.22, s0)])}
      />
    </g>
  );
};

/** 3.04 "First, orcas do kill humpback calves," FOOT+LABEL (orcas closing on a mother and calf, place stand-in). */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 3.04;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S02"
          want="orcas closing on a mother humpback and calf (modern real stand-in)"
          search="orca whale calf"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(3.04, s0), text: 'FIRST', x: 960, y: 170 },
          { at: ev(4.10, s0), text: 'ORCAS DO KILL HUMPBACK CALVES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 6.71 "and that threat may have shaped how humpbacks respond." DATA+LABEL (three-point frame, first point lit). */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 6.71;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpOcean t={t} tone="deep" dim={0.45} />
        <ThreePointFrame t={t} x={960} y={640} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(7.20, s0), text: 'THAT THREAT MAY HAVE SHAPED', x: 960, y: 170 },
          { at: ev(8.31, s0), text: 'HOW HUMPBACKS RESPOND', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 9.76 "Second, the whales seem to react to the sound of an attack before they know who the victim is." ANIM+LABEL (attack sound, victim unseen). */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.76;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <AttackSoundTurn t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(9.76, s0), text: 'SECOND', x: 960, y: 170 },
          { at: ev(11.31, s0), text: 'SEEM TO REACT', x: 960, y: 170 },
          { at: ev(12.33, s0), text: 'TO THE SOUND OF AN ATTACK', x: 960, y: 170 },
          { at: ev(13.42, s0), text: 'BEFORE THEY KNOW WHO THE VICTIM IS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};
