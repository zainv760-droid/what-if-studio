import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpOcean, DpTextCard, dpWords } from '../../engine/dp';
import { DpNudge } from '../dp-humpback-common/nudge';
import { ArrivalFade, Cam, CautiousBalance, ChipSeq, Dark, DistressTurn, SLUG, SocialGroup, SoundArrival, Vig, ev, popIn } from './common';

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

/** 15.52 "In that Antarctic encounter, it did more than scare off orcas." FOOT+LABEL (humpback among ice, orcas nearby, place stand-in). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.52;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S05"
          want="a humpback among ice with orcas nearby (modern real stand-in)"
          search="antarctic whale ice"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(16.00, s0), text: 'ANTARCTIC ENCOUNTER', x: 960, y: 170 },
          { at: ev(17.81, s0), text: 'MORE THAN SCARE OFF ORCAS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 19.68 "It rolled over, took the seal onto its chest, lifted it out of the water," ANIM+LABEL (DpNudge replay, first half). */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 19.68;
  const at = [ev(19.68, s0), ev(19.91, s0), ev(21.38, s0), ev(22.78, s0), ev(25.98, s0), ev(26.43, s0), ev(27.61, s0)];
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={520}>
        <DpOcean t={t} tone="deep" dim={0.18} />
        <DpNudge t={t} x={940} y={560} scale={0.9} at={at} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(19.91, s0), text: 'ROLLED OVER', x: 960, y: 170 },
          { at: ev(21.38, s0), text: 'SEAL ONTO ITS CHEST', x: 960, y: 170 },
          { at: ev(22.78, s0), text: 'LIFTED IT OUT OF THE WATER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 24.31 "and corrected the seal's position when it began to slip." ANIM+LABEL (DpNudge replay continues, same absolute marks). */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.31;
  const at = [ev(19.68, s0), ev(19.91, s0), ev(21.38, s0), ev(22.78, s0), ev(25.98, s0), ev(26.43, s0), ev(27.61, s0)];
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={520}>
        <DpOcean t={t} tone="deep" dim={0.18} />
        <DpNudge t={t} x={940} y={560} scale={0.9} at={at} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(24.53, s0), text: "CORRECTED THE SEAL'S POSITION", x: 960, y: 170 },
          { at: ev(25.98, s0), text: 'WHEN IT BEGAN TO SLIP', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 27.61 "A reflex that has already done its job doesn't need to do that." TEXT (black card, slow PUSH_IN). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.61;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('A REFLEX THAT HAS ALREADY / DONE ITS *JOB', [
          ev(27.61, s0),
          ev(27.86, s0),
          ev(28.27, s0),
          ev(28.52, s0),
          ev(28.77, s0),
          ev(29.33, s0),
          ev(29.57, s0),
          ev(29.82, s0),
        ])}
      />
    </g>
  );
};

/** 31.78 "The authors of the 2016 review did not claim to know what the whales intend." FOOT+LABEL (researchers watching from a boat, place stand-in). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 31.78;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S09"
          want="whale researchers watching from a boat (modern real stand-in)"
          search="research boat ocean"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(32.01, s0), text: 'AUTHORS OF THE 2016 REVIEW', x: 960, y: 170 },
          { at: ev(34.09, s0), text: 'DID NOT CLAIM TO KNOW', x: 960, y: 170 },
          { at: ev(35.00, s0), text: 'WHAT THE WHALES INTEND', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 36.63 "Their cautious conclusion was that interspecific altruism," DATA+LABEL (cautious balance, words held back). */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.63;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpOcean t={t} tone="deep" dim={0.45} />
        <CautiousBalance t={t} x={960} y={650} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(36.90, s0), text: 'CAUTIOUS CONCLUSION', x: 960, y: 170 },
          { at: ev(38.49, s0), text: 'INTERSPECIFIC ALTRUISM', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 40.25 "even if unintentional, could not be ruled out." TEXT (black card, slow PUSH_IN). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.25;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('EVEN IF UNINTENTIONAL / COULD NOT BE *RULED OUT', [
          ev(40.25, s0),
          ev(40.59, s0),
          ev(40.80, s0),
          ev(41.90, s0),
          ev(42.11, s0),
          ev(42.32, s0),
          ev(42.53, s0),
          ev(42.87, s0),
        ])}
      />
    </g>
  );
};

/** 43.54 "Some cetacean researchers go further, and argue that" FOOT+LABEL (researchers with humpbacks at sea, place stand-in). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.54;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S12"
          want="researchers with humpbacks at sea (modern real stand-in; a different clip from S09)"
          search="whale research boat"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(43.82, s0), text: 'SOME CETACEAN RESEARCHERS', x: 960, y: 170 },
          { at: ev(45.06, s0), text: 'GO FURTHER AND ARGUE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 46.95 "animals with brains this large and this social" ANIM+LABEL (social group of humpbacks). */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 46.95;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <SocialGroup t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(47.79, s0), text: 'BRAINS THIS LARGE', x: 960, y: 170 },
          { at: ev(48.97, s0), text: 'AND THIS SOCIAL', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 49.65 "could be responding to distress, not only to noise." ANIM+LABEL (turn toward distress, noise rings pass). Tail into p10. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.65;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <DistressTurn t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(50.60, s0), text: 'COULD BE RESPONDING TO DISTRESS', x: 960, y: 170 },
          { at: ev(52.25, s0), text: 'NOT ONLY TO NOISE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};
