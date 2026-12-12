import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpGrade, DpMonterey, DpOcean, DpTextCard, dpWords } from '../../engine/dp';
import { DpNudge } from '../dp-humpback-common/nudge';
import { AlarmElsewhere, AttackSoundTurn, Cam, ChipSeq, CommentBubbles, Dark, Mobbing, NextVideoCard, SLUG, ThreePointFrame, Vig, ev, popIn } from './common';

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

/** 15.54 "Third, once they're in the middle of it, they mob," ANIM+LABEL (humpbacks crowd in around an orca). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.54;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <Mobbing t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(15.54, s0), text: 'THIRD', x: 960, y: 170 },
          { at: ev(16.48, s0), text: 'IN THE MIDDLE OF IT', x: 960, y: 170 },
          { at: ev(18.04, s0), text: 'THEY MOB', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 19.11 "and sometimes they do something that looks very much like care." FOOT+LABEL (humpback gentle beside a seal, place stand-in). */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 19.11;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S06"
          want="a humpback gentle beside a seal at the surface (modern real stand-in)"
          search="humpback whale seal"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(19.33, s0), text: 'SOMETIMES', x: 960, y: 170 },
          { at: ev(21.09, s0), text: 'LOOKS VERY MUCH LIKE CARE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 22.84 "Whether that care is intended, nobody can say for sure." TEXT (black card, slow PUSH_IN). */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.84;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('WHETHER THAT CARE IS INTENDED / NOBODY CAN SAY FOR *SURE', [
          ev(22.84, s0),
          ev(23.26, s0),
          ev(23.51, s0),
          ev(23.77, s0),
          ev(24.02, s0),
          ev(24.80, s0),
          ev(25.38, s0),
          ev(25.64, s0),
          ev(25.90, s0),
          ev(26.15, s0),
        ])}
      />
    </g>
  );
};

/** 27.13 "Which leaves that seal, on that chest, in Antarctica in 2009." ANIM+LABEL (DpNudge hold, seal on chest). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.13;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={520}>
        <DpOcean t={t} tone="deep" dim={0.18} />
        <DpNudge t={t} x={940} y={560} scale={0.9} hold />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(27.87, s0), text: 'THAT SEAL, ON THAT CHEST', x: 960, y: 170 },
          { at: ev(30.28, s0), text: 'ANTARCTICA IN 2009', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 32.75 "It was probably not rescued by a hero who knew its name." FOOT+LABEL (humpback and seal at sea, no hero framing, place stand-in). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.75;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S09"
          want="a humpback and seal at sea, no hero framing (modern real stand-in; a different clip from S06)"
          search="whale seal ocean"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(33.20, s0), text: 'PROBABLY NOT RESCUED BY A HERO', x: 960, y: 170 },
          { at: ev(35.10, s0), text: 'WHO KNEW ITS NAME', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 36.52 "It may have been saved by an alarm meant for someone else," ANIM+LABEL (alarm rings toward a distant calf, seal nearby). */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.52;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <AlarmElsewhere t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(36.75, s0), text: 'MAY HAVE BEEN SAVED', x: 960, y: 170 },
          { at: ev(38.23, s0), text: 'BY AN ALARM MEANT FOR SOMEONE ELSE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 40.05 "and by an animal big enough to answer it." FOOT+LABEL (big humpback close to camera, place stand-in). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.05;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S11"
          want="a big humpback close to camera (modern real stand-in)"
          search="humpback whale close"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(40.63, s0), text: 'AN ANIMAL BIG ENOUGH', x: 960, y: 170 },
          { at: ev(41.76, s0), text: 'TO ANSWER IT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 42.72 "And maybe, in that last small nudge, by something more." ANIM+LABEL (DpNudge hold again, scene quiets). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.72;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={520}>
        <DpOcean t={t} tone="deep" dim={0.18} />
        <DpNudge t={t} x={940} y={560} scale={0.9} hold />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(43.08, s0), text: 'AND MAYBE', x: 960, y: 170 },
          { at: ev(44.36, s0), text: 'THAT LAST SMALL NUDGE', x: 960, y: 170 },
          { at: ev(45.92, s0), text: 'BY SOMETHING MORE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 47.41 "If you want to keep exploring the strange ways ocean animals treat each other," FOOT+LABEL (ocean animals together, place stand-in). */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.41;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
        <DpFootageSlot
          slug={SLUG}
          id="S13"
          want="ocean animals together at sea (modern real stand-in)"
          search="ocean animals whale"
          t={t}
          len={len}
        />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(48.28, s0), text: 'KEEP EXPLORING', x: 960, y: 170 },
          { at: ev(49.21, s0), text: 'STRANGE WAYS OCEAN ANIMALS TREAT EACH OTHER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 51.68 "the next video on your screen is a good place to go." ICON+LABEL (next-video card with a play mark). */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.68;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpOcean t={t} tone="deep" dim={0.45} />
        <NextVideoCard t={t} x={960} y={580} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(51.90, s0), text: 'NEXT VIDEO ON YOUR SCREEN', x: 960, y: 170 },
          { at: ev(53.55, s0), text: 'A GOOD PLACE TO GO', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 54.99 "And if you have a question about the sea that nobody seems able to answer, leave it in the comments." ANIM+LABEL (comment bubbles over the sea). */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 54.99;
  return (
    <>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
        <DpMonterey t={t} dim={0.25} />
        <CommentBubbles t={t} cx={960} cy={620} />
      </Cam>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(55.74, s0), text: 'A QUESTION ABOUT THE SEA', x: 960, y: 170 },
          { at: ev(57.10, s0), text: 'NOBODY SEEMS ABLE TO ANSWER', x: 960, y: 170 },
          { at: ev(58.94, s0), text: 'LEAVE IT IN THE COMMENTS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </>
  );
};

/** 60.56 "It might be the next one." TEXT (black card, slow PUSH_IN). End of episode. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 60.56;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('IT MIGHT BE / THE NEXT *ONE', [
          ev(60.56, s0),
          ev(60.77, s0),
          ev(60.98, s0),
          ev(61.19, s0),
          ev(61.40, s0),
          ev(61.60, s0),
        ])}
      />
    </g>
  );
};
