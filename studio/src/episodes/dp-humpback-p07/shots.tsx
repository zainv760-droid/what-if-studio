import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, ChipSeq, Dark, FamilyLine, FamilyMap, HelpLine, MobQuestion, SLUG, SubscribeIcon, Vig, ev, popIn,
} from './common';

// dp-humpback-p07: If you're enjoying questions like this, where the real answer is stranger than the question, subscribing is the easiest way to catch the next one. Mobbing explains the how. It doesn't explain the who.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p07/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p07.md. Script words are never changed.
// Hedges stay hedged on screen: OFTEN / COULD / PERHAPS / NO APPARENT BENEFIT. Humpbacks are not heroes. The CTA is a CTA, not a claim.

/** 0.24 "If you're enjoying questions like this, where the real answer is stranger than the question," TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.24;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('THE REAL ANSWER IS / STRANGER THAN THE *QUESTION', [ev(2.52, s0), ev(2.74, s0), ev(2.96, s0), ev(3.33, s0), ev(3.55, s0), ev(3.92, s0), ev(4.14, s0), ev(4.37, s0)])}
      />
    </g>
  );
};

/** 4.99 "subscribing is the easiest way to catch the next one." ICON+LABEL: a big subscribe button and a bell, centre frame. PUSH_IN. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.99;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpMonterey t={t} dim={0.3} />
      <SubscribeIcon x={960} y={540} t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(4.99, s0), text: 'SUBSCRIBING IS THE EASIEST WAY', x: 960, y: 170 },
          { at: ev(6.99, s0), text: 'CATCH THE NEXT ONE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 8.47 "Mobbing explains the how. It doesn't explain the who." ANIM+LABEL: humpbacks mob an orca, a big question mark over who they are. PUSH_IN. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.47;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MobQuestion t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(8.47, s0), text: 'MOBBING EXPLAINS THE HOW', x: 960, y: 170 },
          { at: ev(10.61, s0), text: "IT DOESN'T EXPLAIN THE WHO", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 12.73 "If humpbacks are guarding calves," FOOT+LABEL: a mother humpback with her calf at the surface (stand-in), dark teal grade, PUSH_IN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.73;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S04" want="a mother humpback with her calf at the surface (place stand-in), dark teal grade" search="humpback mother calf" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(12.73, s0), text: 'IF HUMPBACKS ARE GUARDING CALVES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 14.70 "evolution has an easy story to tell." ANIM+LABEL: a mother and calf, relatives around them, a simple family line. PUSH_IN. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.7;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <FamilyLine t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(14.7, s0), text: 'EVOLUTION HAS AN EASY STORY', x: 960, y: 170 },
          { at: ev(16.7, s0), text: 'TO TELL', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 17.32 "Pitman has pointed out that calves tend to return to their mothers' feeding grounds," ANIM+LABEL: family map — a calf track returns to its mother's feeding grounds, slow PUSH_IN. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.32;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <FamilyMap t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(17.32, s0), text: 'PITMAN HAS POINTED OUT', x: 960, y: 170 },
          { at: ev(19.09, s0), text: 'CALVES TEND TO RETURN', x: 960, y: 170 },
          { at: ev(20.35, s0), text: "TO THEIR MOTHERS' FEEDING GROUNDS", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 21.52 "so the whales around them are often relatives or familiar neighbours," FOOT+LABEL: a group of humpbacks together at the surface (stand-in), dark teal grade, PUSH_IN. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.52;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S07" want="a group of humpbacks together at the surface (place stand-in), dark teal grade" search="humpback whales group" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(23.13, s0), text: 'OFTEN RELATIVES', x: 960, y: 170 },
          { at: ev(24.35, s0), text: 'OR FAMILIAR NEIGHBOURS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 25.42 "and helping them could pay off down the line." ANIM+LABEL: an adult helps a calf, a line runs forward to the next generation. PUSH_IN. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.42;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <HelpLine t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(25.66, s0), text: 'HELPING THEM COULD PAY OFF', x: 960, y: 170 },
          { at: ev(27, s0), text: 'DOWN THE LINE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
