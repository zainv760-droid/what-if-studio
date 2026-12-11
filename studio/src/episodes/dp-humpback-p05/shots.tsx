import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpHumpback, DpMonterey, DpOcean, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, ChipSeq, Dark, OrcaTypes, SLUG, Speaker, TrialDots, Vig, ev, popIn,
} from './common';

// dp-humpback-p05: A later study went further — humpbacks approached herring-eating orca recordings in five of six trials, as if the sound were a dinner bell.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p05/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p05.md. Script words are never changed.
// Hedges stay hedged on screen: RESEARCHERS SUGGESTED / MAY / AS IF / SEEMED. Humpbacks are not heroes. The CTA question is a question, not an answer.

/** 0.22 "A later study went further." TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.22;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('A LATER STUDY / WENT *FURTHER', [ev(0.22, s0), ev(0.44, s0), ev(0.8, s0), ev(1.16, s0), ev(1.38, s0)])}
      />
    </g>
  );
};

/** 2.10 "Humpbacks approached recordings of herring- eating orcas," ANIM+LABEL: an underwater speaker plays a recording, humpbacks turn and approach it from the right, slow PUSH_IN. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.1;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h1" x={lerp(1600, 1250, k)} y={560} scale={0.6} t={t} swim={0.6} />
        <DpHumpback uid="h2" x={lerp(1700, 1350, k)} y={760} scale={0.55} t={t + 12} swim={0.6} />
      </DpMonterey>
      <Speaker x={700} y={800} t={t} angle={0} kind="call" target={{ x: 1250, y: 620 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(2.49, s0), text: 'HUMPBACKS APPROACHED', x: 960, y: 170 },
          { at: ev(3.8, s0), text: 'RECORDINGS OF HERRING-EATING ORCAS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 5.08 "which compete for food but don't hunt whales," FOOT+LABEL: orcas chasing a herring school, no whale in the frame (stand-in), dark teal grade, PUSH_IN. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.08;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S03" want="orcas chasing a herring school, no whale in frame (place stand-in), dark teal grade" search="orcas chasing herring school" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(5.34, s0), text: 'COMPETE FOR FOOD', x: 960, y: 170 },
          { at: ev(6.55, s0), text: "DON'T HUNT WHALES", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 7.71 "in five of six trials, as if the sound were a dinner bell." DATA+LABEL: six trial dots, five light up orange, big 5 OF 6, slow PUSH_IN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 7.71;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.45} />
      <TrialDots t={t} lit={5} total={6} litAt={ev(8.06, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(8.06, s0), text: 'IN FIVE OF SIX TRIALS', x: 960, y: 170 },
          { at: ev(10.85, s0), text: 'AS IF A DINNER BELL', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 11.80 "With the calls of mammal- eating orcas, the reaction depended on the situation:" ANIM+LABEL: a speaker plays mammal-eating orca calls, two humpbacks hesitate — one turns away, one holds — slow PUSH_IN. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.8;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h1" flip x={lerp(1250, 950, k)} y={600} scale={0.6} t={t} swim={0.4} />
        <DpHumpback uid="h2" x={1400} y={760} scale={0.55} t={t + 12} swim={0.15} />
      </DpMonterey>
      <Speaker x={700} y={800} t={t} angle={0} kind="call" target={{ x: 1200, y: 620 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(12.69, s0), text: 'WITH THE CALLS OF MAMMAL-EATING ORCAS', x: 960, y: 170 },
          { at: ev(14.58, s0), text: 'REACTION DEPENDED ON THE SITUATION', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 16.36 "strong avoidance in some settings," FOOT+LABEL: a humpback swimming fast away from the speaker (stand-in), dark teal grade, PUSH_FAST. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 16.36;
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S06" want="humpback swimming fast away from the speaker (place stand-in), dark teal grade" search="humpback whale swimming fast away" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(16.36, s0), text: 'STRONG AVOIDANCE', x: 960, y: 170 },
          { at: ev(17.53, s0), text: 'IN SOME SETTINGS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 18.45 "and a mix of approach and retreat in others." ANIM+LABEL: a speaker plays again; one humpback approaches it while another retreats. PUSH_IN. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.45;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h1" x={lerp(1600, 1250, k)} y={560} scale={0.6} t={t} swim={0.6} />
        <DpHumpback uid="h2" x={lerp(1300, 1650, k)} y={760} scale={0.55} t={t + 12} swim={0.6} />
      </DpMonterey>
      <Speaker x={700} y={800} t={t} angle={0} kind="call" target={{ x: 1250, y: 620 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(18.87, s0), text: 'A MIX OF APPROACH', x: 960, y: 170 },
          { at: ev(19.84, s0), text: 'AND RETREAT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 21.09 "The researchers suggested that humpbacks may be able to tell orca types apart by sound alone." ANIM+LABEL: two orca types side by side, a humpback ear listens to each, slow PUSH_IN. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.09;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <OrcaTypes t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(21.88, s0), text: 'RESEARCHERS SUGGESTED', x: 960, y: 170 },
          { at: ev(23.06, s0), text: 'MAY TELL ORCA TYPES APART', x: 960, y: 170, accent: true },
          { at: ev(25.94, s0), text: 'BY SOUND ALONE', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
