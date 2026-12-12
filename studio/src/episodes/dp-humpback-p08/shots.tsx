import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpOcean, DpTextCard, dpWords } from '../../engine/dp';
import { AccountCard, Cam, ChipSeq, Dark, DistanceIcon, GuardQuestion, GuardStranger, GuardianWish, RarotongaScene, ReplayQuestion, SLUG, SharkPassing, ShieldScene, SlapWhale, TigerShark, TimerBar, Vig, ev, popIn } from './common';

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

/** 12.58 "In September 2017, off Rarotonga in the Cook Islands, marine biologist Nan Hauser was filming whales" FOOT+LABEL (whale and diver at sea, island coast behind, place stand-in). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.58;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S05"
          want="whale and diver at sea, island coast behind (modern real stand-in; a different clip from S04)"
          search="whale diver ocean"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(12.87, s0), text: 'SEPT 2017', x: 960, y: 170 },
          { at: ev(14.47, s0), text: 'OFF RAROTONGA, COOK ISLANDS', x: 960, y: 170 },
          { at: ev(17.75, s0), text: 'NAN HAUSER FILMING WHALES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 19.56 "when a humpback began pushing her around, lifting her and nudging her through the water" ANIM+LABEL (Rarotonga scene). */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 19.56;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <RarotongaScene t={t} x={960} y={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(20.22, s0), text: 'HUMPBACK BEGAN PUSHING HER', x: 960, y: 170 },
          { at: ev(22.55, s0), text: 'LIFTING AND NUDGING HER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 24.72 "for roughly ten minutes, back toward her boat." DATA+LABEL (timer bar, ROUGHLY 10 MIN). */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.72;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpOcean t={t} tone="deep" dim={0.45} />
        <TimerBar t={t} x={960} y={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(24.94, s0), text: 'ROUGHLY TEN MINUTES', x: 960, y: 170 },
          { at: ev(26.24, s0), text: 'BACK TOWARD HER BOAT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 27.71 "Only then did she notice a tiger shark, about four and a half metres long." ANIM+LABEL (tiger shark, ABOUT 4.5 M). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.71;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <TigerShark t={t} x={960} y={600} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(27.71, s0), text: 'ONLY THEN SHE NOTICED', x: 960, y: 170 },
          { at: ev(29.45, s0), text: 'A TIGER SHARK', x: 960, y: 170 },
          { at: ev(30.25, s0), text: 'ABOUT FOUR AND A HALF METRES LONG', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 32.61 "She believes the whale was shielding her," ANIM+LABEL (humpback between diver and shark, as she believes it). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.61;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <ShieldScene t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[{ at: ev(32.82, s0), text: 'SHE BELIEVES IT WAS SHIELDING HER', x: 960, y: 170, accent: true }]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 34.85 "and says a second whale was slapping the water near the shark." ANIM+LABEL (second humpback slaps the water). */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 34.85;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <SlapWhale t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(35.06, s0), text: 'SAYS A SECOND WHALE', x: 960, y: 170 },
          { at: ev(36.43, s0), text: 'SLAPPING THE WATER NEAR THE SHARK', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 38.39 "The footage went around the world." FOOT+LABEL (whale and diver footage replaying, place stand-in). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 38.39;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S11"
          want="whale and diver footage replaying (modern real stand-in; a different clip from S04/S05)"
          search="whale diver footage"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(38.66, s0), text: 'FOOTAGE WENT', x: 960, y: 170 },
          { at: ev(39.36, s0), text: 'AROUND THE WORLD', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 40.78 "But other whale researchers were not convinced." FOOT+LABEL (researchers on a boat, watching, place stand-in). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.78;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S12"
          want="whale researchers on a boat, watching (modern real stand-in)"
          search="research boat whales"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(41.01, s0), text: 'OTHER WHALE RESEARCHERS', x: 960, y: 170 },
          { at: ev(42.26, s0), text: 'WERE NOT CONVINCED', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 43.57 "One said he saw no obvious sign in the video that the whale was protecting her," ANIM+LABEL (scene replays, question mark). */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.57;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <ReplayQuestion t={t} cx={960} cy={630} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(44.50, s0), text: 'NO OBVIOUS SIGN', x: 960, y: 170 },
          { at: ev(47.29, s0), text: 'WHALE WAS PROTECTING HER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 48.26 "though he did not dismiss her account." ANIM+LABEL (account card stays, not crossed out). */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 48.26;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <AccountCard t={t} x={960} y={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(48.26, s0), text: 'THOUGH HE DID NOT DISMISS', x: 960, y: 170 },
          { at: ev(49.51, s0), text: 'HER ACCOUNT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 50.51 "The shark could simply have been passing." ANIM+LABEL (tiger shark swims past and away). */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.51;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <SharkPassing t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(50.97, s0), text: 'SHARK COULD SIMPLY', x: 960, y: 170 },
          { at: ev(51.57, s0), text: 'HAVE BEEN PASSING', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 52.89 "That is what honest science looks like here: a striking moment with more than one possible reading." TEXT (black card, slow PUSH_IN). */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 52.89;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('A STRIKING MOMENT / MORE THAN ONE POSSIBLE *READING', [
          ev(55.72, s0),
          ev(55.97, s0),
          ev(56.39, s0),
          ev(57.19, s0),
          ev(57.45, s0),
          ev(57.70, s0),
          ev(57.96, s0),
          ev(58.54, s0),
        ])}
      />
    </g>
  );
};

/** 59.39 "It also shows how badly we want these whales to be guardians." ANIM+LABEL (watchers; guardian outline only in our heads). */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 59.39;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <GuardianWish t={t} cx={960} cy={610} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(60.32, s0), text: 'HOW BADLY WE WANT', x: 960, y: 170 },
          { at: ev(61.51, s0), text: 'THESE WHALES TO BE GUARDIANS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 63.42 "And it is no invitation to swim up to one." ICON+LABEL (distance-rule sign, swimmer crossed out). */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 63.42;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.3} />
        <DistanceIcon x={960} y={560} t={t} s={1.05} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(64.13, s0), text: 'NO INVITATION', x: 960, y: 170 },
          { at: ev(65.30, s0), text: 'TO SWIM UP TO ONE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 66.66 "A wild humpback is a thirty- tonne animal, and the distance rules exist for a reason." FOOT+LABEL (big wild humpback close to camera, place stand-in). Tail into p09. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 66.66;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S19"
          want="a big wild humpback close to camera (modern real stand-in; a different clip from S04/S05/S11)"
          search="humpback whale close up"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(66.92, s0), text: 'A WILD HUMPBACK', x: 960, y: 170 },
          { at: ev(68.16, s0), text: 'A THIRTY-TONNE ANIMAL', x: 960, y: 170 },
          { at: ev(70.14, s0), text: 'DISTANCE RULES EXIST FOR A REASON', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};
