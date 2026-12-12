import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpOcean, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, ChipSeq, CrackedLine, Dark, FamilyLine, FamilyMap, HelpLine, HoldVictim, MobQuestion, SLUG, ScarFlank, SubscribeIcon, VictimBar, VictimRow, Vig, ev, popIn,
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

/** 28.13 "One observer in Monterey noted that many of the humpbacks that interfere" FOOT+LABEL: Monterey Bay coast, humpbacks surfacing (stand-in), dark teal grade, PUSH_IN. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 28.13;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S09" want="Monterey Bay coast, humpbacks surfacing (place stand-in), dark teal grade" search="monterey bay whales" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(28.13, s0), text: 'ONE OBSERVER IN MONTEREY', x: 960, y: 170 },
          { at: ev(30.34, s0), text: 'MANY THAT INTERFERE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 32.55 "carry scars from earlier orca attacks, perhaps from when they were calves themselves." ANIM+LABEL: rake marks on a humpback's flank, a ghost calf beside it. PUSH_IN. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.55;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <ScarFlank t={t} at={ev(32.55, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(32.55, s0), text: 'CARRY SCARS', x: 960, y: 170 },
          { at: ev(33.43, s0), text: 'FROM EARLIER ORCA ATTACKS', x: 960, y: 170 },
          { at: ev(34.85, s0), text: 'PERHAPS AS CALVES THEMSELVES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 37.23 "Now the number that breaks that tidy story." ANIM+LABEL: the tidy family line cracks, a big number looms. PUSH_IN. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 37.23;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <CrackedLine t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(37.23, s0), text: 'NOW THE NUMBER', x: 960, y: 170 },
          { at: ev(38.44, s0), text: 'BREAKS THAT TIDY STORY', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 40.35 "In the encounters where humpbacks dealt with attacking orcas," FOOT+LABEL: humpbacks and orcas together at sea (stand-in), dark teal grade, PUSH_IN. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.35;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S12" want="humpbacks and orcas together at sea (place stand-in), dark teal grade" search="humpback orca encounter" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(40.35, s0), text: 'IN THE ENCOUNTERS', x: 960, y: 170 },
          { at: ev(42.07, s0), text: 'DEALT WITH ATTACKING ORCAS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 43.74 "89 percent of the victims were something other than a humpback." DATA+LABEL: a bar fills to 89%, big 89% VICTIMS NOT HUMPBACKS. PUSH_IN. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.74;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.45} />
      <VictimBar t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(43.74, s0), text: '89 PERCENT OF THE VICTIMS', x: 960, y: 170 },
          { at: ev(45.59, s0), text: 'SOMETHING OTHER THAN A HUMPBACK', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 47.76 "Gray whales. Sea lions." ANIM+LABEL: an icon row — a gray whale, then a sea lion appear. PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.76;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <VictimRow t={t} from={0} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(47.76, s0), text: 'GRAY WHALES', x: 960, y: 170 },
          { at: ev(48.84, s0), text: 'SEA LIONS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 49.86 "Seals. A sunfish." ANIM+LABEL: an icon row — a seal, then a sunfish appear. PUSH_IN. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.86;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <VictimRow t={t} from={2} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(49.86, s0), text: 'SEALS', x: 960, y: 170 },
          { at: ev(50.77, s0), text: 'A SUNFISH', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 52.03 "And the authors note there was no apparent benefit to humpbacks for continuing to interfere" FOOT+LABEL: humpbacks interfering with an orca hunt (stand-in), dark teal grade, PUSH_IN. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 52.03;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S16" want="humpbacks interfering with an orca hunt (place stand-in), dark teal grade" search="humpback orca interaction" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(52.49, s0), text: 'AUTHORS NOTE', x: 960, y: 170 },
          { at: ev(53.54, s0), text: 'NO APPARENT BENEFIT', x: 960, y: 170 },
          { at: ev(55.63, s0), text: 'CONTINUING TO INTERFERE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 57.01 "once the victim was not one of their own." ANIM+LABEL: the victim is another species, the humpbacks hold anyway, slow PUSH_IN, tail into p08. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 57.01;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <HoldVictim t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(57.01, s0), text: 'ONCE THE VICTIM', x: 960, y: 170 },
          { at: ev(58.07, s0), text: 'WAS NOT ONE OF THEIR OWN', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
