import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpGrayWhale, DpHumpback, DpMonterey, DpOcean, DpOrca, DpSoundWave, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, ChipSeq, Dark, OrcaCircle, OrcaTypes, SLUG, ScaleIcon, Speaker, TrialDots, Vig, ev, popIn,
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

/** 26.74 "So this is no blind reflex." TEXT (black card, slow PUSH_IN). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 26.74;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('SO THIS IS / NO *BLIND REFLEX', [ev(26.74, s0), ev(27.06, s0), ev(27.38, s0), ev(27.7, s0), ev(28.02, s0), ev(28.34, s0)])}
      />
    </g>
  );
};

/** 29.13 "It looks more like a snap decision made on thin information," ANIM+LABEL: a humpback pauses, a thin ring and a tipping scale. PUSH_IN. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 29.13;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={600} y={620} scale={0.6} t={t} swim={0.2} />
      </DpMonterey>
      <DpSoundWave x={600} y={620} t={t} angle={0} spread={180} len={300} life={140} kind="silent" source={false} />
      <ScaleIcon x={1400} y={600} t={t} tilt={14} s={0.85} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(30.29, s0), text: 'A SNAP DECISION', x: 960, y: 170 },
          { at: ev(31.5, s0), text: 'MADE ON THIN INFORMATION', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 32.68 "one that can tip toward fight or toward flight." TEXT (black card, slow PUSH_IN). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.68;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('ONE THAT CAN TIP / TOWARD *FIGHT* OR *FLIGHT*', [ev(32.68, s0), ev(32.96, s0), ev(33.24, s0), ev(33.6, s0), ev(33.88, s0), ev(34.34, s0), ev(34.73, s0), ev(35.01, s0), ev(35.46, s0)])}
      />
    </g>
  );
};

/** 36.17 "Biologists often describe humpbacks as a fight species," FOOT+LABEL: a humpback at the surface, broad back and tail (stand-in), dark teal grade, PUSH_IN. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.17;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S12" want="humpback at the surface, broad back and tail (place stand-in), dark teal grade" search="humpback whale surface broad back" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(37.3, s0), text: 'BIOLOGISTS DESCRIBE HUMPBACKS', x: 960, y: 170 },
          { at: ev(38.84, s0), text: 'AS A FIGHT SPECIES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 39.82 "going by their bodies and how they behave when attacked." FOOT+LABEL: a humpback's fluke and body as an orca closes in (stand-in), dark teal grade, PUSH_IN. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 39.82;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S13" want="humpback's fluke and body as an orca closes in (place stand-in), dark teal grade" search="humpback fluke tail slap" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(40.28, s0), text: 'GOING BY THEIR BODIES', x: 960, y: 170 },
          { at: ev(41.56, s0), text: 'HOW THEY BEHAVE WHEN ATTACKED', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 43.08 "What tips the scale?" ICON+LABEL: a big balance scale, tipping, centre frame. PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.08;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpMonterey t={t} dim={0.3} />
      <ScaleIcon x={960} y={560} t={t} tilt={16} s={1.6} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(43.08, s0), text: 'WHAT TIPS THE SCALE?', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 44.60 "To find out, you have to look at what the orcas want from them." FOOT+LABEL: an orca pod at sea, watching, closing slowly (stand-in), dark teal grade, PUSH_IN. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.6;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S15" want="orca pod at sea, watching, closing slowly (place stand-in), dark teal grade" search="orca pod watching ocean" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(44.6, s0), text: 'TO FIND OUT', x: 960, y: 170 },
          { at: ev(46.57, s0), text: 'WHAT ORCAS WANT FROM THEM', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 48.36 "Orcas do hunt humpbacks, but mostly the young." FOOT+LABEL: a mother humpback with her calf at the surface (stand-in), dark teal grade, PUSH_IN. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 48.36;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S16" want="mother humpback with her calf at the surface (place stand-in), dark teal grade" search="mother humpback calf surface" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(48.36, s0), text: 'ORCAS DO HUNT HUMPBACKS', x: 960, y: 170 },
          { at: ev(50.54, s0), text: 'BUT MOSTLY THE YOUNG', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 51.87 "In the 2016 review, when orcas approached humpbacks and calves were present," ANIM+LABEL: orcas approach a humpback, a calf beside it, slow PUSH_IN, tension riser. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.87;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={700} y={620} scale={0.65} t={t} swim={0.5} />
        <DpGrayWhale uid="calf" x={950} y={760} scale={0.4} t={t} swim={0.5} />
        <DpOrca uid="o1" x={lerp(1700, 1300, k)} y={560 + Math.sin(t / 16) * 12} scale={0.6} t={t} mouth={0.25} />
        <DpOrca uid="o2" x={lerp(1800, 1450, k)} y={760 + Math.sin(t / 18) * 12} scale={0.55} t={t + 11} male={false} mouth={0.2} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(52.36, s0), text: 'IN THE 2016 REVIEW', x: 960, y: 170 },
          { at: ev(55.44, s0), text: 'CALVES WERE PRESENT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 56.66 "attacks followed in at least sixteen of seventeen cases," ANIM+LABEL: orcas close in, big 16 OF 17. PUSH_IN. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.66;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.45} />
      <DpOrca uid="o1" x={lerp(1600, 1200, k)} y={420} scale={0.5} t={t} mouth={0.3} />
      <DpOrca uid="o2" flip x={lerp(1750, 1400, k)} y={500} scale={0.45} t={t + 11} male={false} mouth={0.25} />
      <TrialDots t={t} lit={16} total={17} litAt={ev(58.45, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(56.66, s0), text: 'ATTACKS FOLLOWED', x: 960, y: 170 },
          { at: ev(58.19, s0), text: 'IN AT LEAST SIXTEEN OF SEVENTEEN CASES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 60.35 "and in at least twelve of those, the calf seemed to be the target." ANIM+LABEL: the orcas turn toward the calf, the adult moves between them. PUSH_IN. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 60.35;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpGrayWhale uid="calf" x={1100} y={700} scale={0.4} t={t} swim={0.5} />
        <DpHumpback uid="h" x={lerp(700, 900, k)} y={620} scale={0.65} t={t} swim={0.5} />
        <DpOrca uid="o1" x={lerp(1600, 1350, k)} y={560 + Math.sin(t / 16) * 12} scale={0.6} t={t} mouth={0.3} />
        <DpOrca uid="o2" x={lerp(1700, 1500, k)} y={760 + Math.sin(t / 18) * 12} scale={0.55} t={t + 11} male={false} mouth={0.25} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(61.3, s0), text: 'IN AT LEAST TWELVE OF THOSE', x: 960, y: 170 },
          { at: ev(62.6, s0), text: 'THE CALF SEEMED TO BE THE TARGET', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 64.28 "A calf is smaller, slower and more" FOOT+LABEL: a small calf beside a big adult humpback (stand-in), dark teal grade, PUSH_IN. */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 64.28;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S20" want="small calf beside a big adult humpback (place stand-in), dark teal grade" search="small humpback calf adult" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(64.56, s0), text: 'A CALF IS SMALLER', x: 960, y: 170 },
          { at: ev(65.69, s0), text: 'SLOWER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 66.75 "easily worn down than an adult." ANIM+LABEL: orcas circle the centre, a calf at the centre tiring and slowing, the adult far behind, slow PUSH_IN, tail into p06. */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 66.75;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={640}>
      <DpMonterey t={t} dim={0.35}>
        <DpGrayWhale uid="calf" x={960} y={640} scale={0.4} t={t} swim={0.15} />
        <DpHumpback uid="h" x={350} y={800} scale={0.5} t={t} swim={0.3} opacity={0.7} />
      </DpMonterey>
      <OrcaCircle t={t} cx={960} cy={640} r={420} scale={0.5} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(66.75, s0), text: 'EASILY WORN DOWN', x: 960, y: 170 },
          { at: ev(67.85, s0), text: 'THAN AN ADULT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
