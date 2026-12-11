import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGauge, DpGrade, DpHumpback, DpLabelChip, DpOcean, DpOrca, DpSeal, DpTextCard, dpWords,
} from '../../engine/dp';
import { ApproachBar, Cam, ChipSeq, Dark, KrillSealPanels, OrcaPod, ReviewPapers, SLUG, ThoughtBubble, ev } from './common';

// dp-humpback-p02 (1:24-2:26): humpbacks approach first (57%), mid-attack orcas (87%), "what does it think", the obvious answers fall apart.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p02/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment.
// Look: channels/danger-professor/STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p02.md. Script words are never changed.
// Hedges stay hedged on screen: MOST OF THE TIME / MORE THAN / NO APPARENT BENEFIT / WHAT A HUMPBACK THINKS. The humpback is not a hero.

/** 0.33 "Most of the time, the humpbacks made the first move." ANIM+LABEL: two orcas circle a seal, a humpback swims in from the left. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.33;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={1100} cy={560} dx={-90}>
      <DpOcean t={t} tone="deep" />
      <DpOrca uid="a" x={1330 + Math.cos(t / 40) * 50} y={560 + Math.sin(t / 40) * 28} scale={0.45} t={t} flip={Math.sin(t / 40) > 0} />
      <DpOrca uid="b" x={1560 - Math.cos(t / 40) * 50} y={680 - Math.sin(t / 40) * 28} scale={0.4} t={t + 13} male={false} flip={Math.sin(t / 40) < 0} />
      <DpSeal x={1450} y={620} scale={0.5} t={t} pose="swim" fear={1} flip />
      <DpHumpback uid="h" x={lerp(-380, 620, k)} y={560} scale={0.5} t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(0.33, s0), text: 'MOST OF THE TIME', x: 560, y: 190 },
          { at: ev(2.35, s0), text: 'THE HUMPBACKS MADE THE FIRST MOVE', x: 760, y: 190, tx: 640, ty: 520, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 3.57 "Where the record showed who started it," ICON+LABEL: the 2016 review as a paper stack (same drawing as p01 S08), no stamp. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 3.57;
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <DpOcean t={t} tone="deep" dim={0.25} />
      <ReviewPapers t={t} stampAt={99999} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(3.57, s0), text: 'THE RECORD', x: 1480, y: 250 },
          { at: ev(4.85, s0), text: 'WHO STARTED IT', x: 1480, y: 250, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 5.59 "the humpbacks approached first in 57 percent of cases." DATA+LABEL: one cyan bar fills to 57% of a full-width track, the rest stays empty. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.59;
  const tNum = ev(7.56, s0);
  const p = clamp((t - 2) / (tNum - 2 + 8));
  const num = easeOut(clamp((t - tNum) / 8));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cy={600}>
      <DpOcean t={t} tone="deep" dim={0.4} />
      <g opacity={num} transform={`translate(960 ${460 - (1 - num) * 24})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={300} fill={DP.orange} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={6}>57%</text>
      </g>
      <ApproachBar p={p} t={t} />
      <DpLabelChip x={960} y={900} text="HUMPBACKS APPROACHED FIRST" t={t - tNum} size={52} />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 9.66 "And they weren't wandering into random orca pods." ANIM+LABEL: faint dashed ghost pods, the humpback swims straight past them to one solid pod. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.66;
  const k = easeInOut(clamp(t / Math.max(1, len)));
  const hx = lerp(120, 1180, k);
  const real = easeOut(clamp((t - ev(10.6, s0)) / 20));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={900} cy={560} dx={-140}>
      <DpOcean t={t} tone="deep" />
      <OrcaPod uid="g1" x={560} y={250} t={t} ghost opacity={0.5} />
      <OrcaPod uid="g2" x={1020} y={860} t={t} ghost opacity={0.5} flip />
      <OrcaPod uid="g3" x={1420} y={260} t={t} ghost opacity={0.5} />
      <OrcaPod uid="real" x={1560} y={570} t={t} opacity={0.35 + 0.65 * real} />
      <DpHumpback uid="h" x={hx} y={565} scale={0.46} t={t} mouth={0} />
      <ChipSeq t={t} chips={[{ at: ev(11.37, s0), text: 'NOT RANDOM ORCA PODS', x: 960, y: 170, tx: 1560, ty: 500, accent: true }]} />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 12.64 - 26.25: who the orcas were, and what they were doing

/** 12.64 "The killer whales involved were almost all the mammal-eating kind," FOOT+LABEL. */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S05" want="killer whale pod hunting at sea (mammal-eating type stand-in), dark teal grade" search="killer whales ocean" t={t} len={len} />
    <DpLabelChip x={960} y={860} text="MAMMAL-EATING KILLER WHALES" t={t - ev(15.27, 12.64)} size={54} />
  </g>
);

/** 16.53 "and when humpbacks approached," FOOT: a humpback swimming toward the camera. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S06" want="humpback swimming toward camera or toward a boat, dark teal grade" search="humpback whale ocean" t={t} len={len} />
);

/** 18.12 "more than 87 percent of those orcas were in the middle of an attack or a meal." DATA+LABEL: cyan gauge sweeps to 87%, small orca beside it. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.12;
  const tNum = ev(18.66, s0);
  const num = easeOut(clamp((t - tNum) / 8));
  const jaw = clamp((t - ev(21.17, s0)) / 12);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.4} />
      <DpGauge x={700} y={780} r={330} value={0.87} t={Math.max(0, t - 4)} />
      <g opacity={num} transform={`translate(1370 0)`} fontFamily={DPFONT} fontWeight={900}>
        <text y={400 - (1 - num) * 20} textAnchor="middle" fontSize={64} letterSpacing={8} fill={DP.white} stroke={DP.ink} strokeWidth={6} paintOrder="stroke">MORE THAN</text>
        <text y={640 - (1 - num) * 20} textAnchor="middle" fontSize={270} fill={DP.orange} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>87%</text>
      </g>
      <DpOrca uid="o" x={1400} y={850} scale={0.34} t={t} mouth={0.2 + 0.6 * jaw} flip />
      <DpLabelChip x={960} y={170} text="IN THE MIDDLE OF AN ATTACK OR A MEAL" t={t - ev(21.17, s0)} size={46} />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 23.14 "The humpbacks were turning up at hunts." FOOT: orcas hunting a seal or sea lion, splashes. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S08" want="orcas hunting a seal or sea lion, splashes at the surface (stand-in), dark teal grade" search="orca hunting" t={t} len={len} />
    <DpLabelChip x={960} y={860} text="TURNING UP AT HUNTS" t={t - ev(24.77, 23.14)} size={54} />
  </g>
);

// ---------------------------------------------------------------- 26.25 - 39.78: the question, and the first obvious guess

/** 26.25 "So the question is not whether this happens." TEXT (black card, PUSH_IN 100 -> 105%). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 26.25;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={150}
        lines={dpWords('THE QUESTION IS NOT / *WHETHER THIS HAPPENS', [ev(26.507, s0), ev(26.912, s0), ev(27.328, s0), ev(27.582, s0), ev(27.837, s0), ev(28.252, s0), ev(28.507, s0)])}
      />
    </g>
  );
};

/** 29.13 "It's what a humpback thinks is going on when it arrives." ANIM+LABEL: close on the humpback's eye in dark water, a hollow question-mark bubble rises. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 29.13;
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={1100} cy={600}>
      <DpOcean t={t} tone="deep" />
      <DpHumpback uid="h" x={260} y={660} scale={1.9} t={t} swim={0.5} />
      <ThoughtBubble x={1450} y={340} t={t} at={ev(29.85, s0)} kind="question" r={190} />
      <DpLabelChip x={960} y={940} text="WHAT A HUMPBACK THINKS IS GOING ON" t={t - ev(29.85, s0)} size={50} accent />
      <DpGrade vignette={false} tint={0.12} />
    </Cam>
  );
};

/** 32.47 "Because the obvious answers fall apart fast." TEXT (black card with grid, PUSH_FAST on "fall apart"). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.47;
  const tFall = ev(34.19, s0);
  const k = clamp(t / Math.max(1, len));
  const fast = easeOut(clamp((t - tFall) / 20));
  const sc = 1 + 0.04 * k + 0.2 * fast;
  return (
    <g transform={`translate(960 540) scale(${sc}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="grid"
        size={160}
        lines={dpWords('OBVIOUS ANSWERS / *FALL *APART FAST', [ev(33.24, s0), ev(33.716, s0), ev(34.191, s0), ev(34.484, s0), ev(34.959, s0)])}
      />
    </g>
  );
};

/** 35.68 "Start with the most obvious guess: the humpback wants something." ANIM+LABEL: a humpback whose thought bubble holds a dashed EMPTY circle. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.68;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={600}>
      <DpOcean t={t} tone="deep" />
      <DpHumpback uid="h" x={640} y={720} scale={0.75} t={t} />
      <ThoughtBubble x={1180} y={330} t={t} at={ev(38.1, s0)} kind="empty" r={180} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(36.79, s0), text: 'THE MOST OBVIOUS GUESS', x: 960, y: 170 },
          { at: ev(38.1, s0), text: 'THE HUMPBACK WANTS SOMETHING', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 39.78 - 51.35: the guess falls apart

/** 39.78 "But a humpback eats krill and small schooling fish." FOOT+LABEL: krill swarm / herring school. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 39.78;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S13" want="krill swarm or herring school underwater (what humpbacks eat), dark teal grade" search="krill ocean" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(41.1, s0), text: 'KRILL', x: 960, y: 860 },
          { at: ev(41.95, s0), text: 'SMALL SCHOOLING FISH', x: 960, y: 860 },
        ]}
      />
    </g>
  );
};

/** 43.04 "A seal is no meal for it," ICON+LABEL: two dark panels, KRILL with a tick, SEAL with a cross. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.04;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.04 * k}) translate(-960 -540)`}>
      <DpOcean t={t} tone="deep" dim={0.35} />
      <KrillSealPanels t={t} tickAt={ev(43.04, s0)} crossAt={ev(43.77, s0)} />
      <DpLabelChip x={960} y={950} text="A SEAL IS NO MEAL" t={t - ev(43.77, s0)} size={52} accent />
      <DpGrade vignette={false} tint={0.1} />
    </g>
  );
};

/** 44.97 "and the orcas aren't competing for its food." FOOT: killer whales hunting at sea, far from any krill (a different clip from S05). */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S15" want="killer whales hunting at open sea, a different clip from S05, dark teal grade" search="killer whale fin ocean" t={t} len={len} />
    <DpLabelChip x={960} y={860} text="NOT COMPETING FOR ITS FOOD" t={t - ev(46.1, 44.97)} size={54} />
  </g>
);

/** 47.65 "The authors of that review found no apparent benefit to the humpbacks at all." TEXT (silence-drop before "no"; hedge stays on screen). */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.65;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.06 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={150}
        lines={dpWords('NO *APPARENT *BENEFIT / TO THE HUMPBACKS', [ev(49.112, s0), ev(49.312, s0), ev(49.766, s0), ev(50.219, s0), ev(50.419, s0), ev(50.62, s0)])}
      />
    </g>
  );
};

// ---------------------------------------------------------------- 51.35 - 61.70: the cost is real

/** 51.35 "The cost, on the other hand, is real." ANIM+LABEL: a humpback swimming hard, fluke beating fast, bubble trail. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.35;
  const k = clamp(t / Math.max(1, len));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={560}>
      <DpOcean t={t} tone="deep" bubbles={70} />
      <DpHumpback uid="h" x={lerp(540, 700, k)} y={560 + Math.sin(t / 9) * 10} scale={0.8} t={t} swim={2.6} rot={-3} />
      <DpLabelChip x={960} y={900} text="THE COST IS REAL" t={t - ev(53.24, s0)} size={58} accent />
      <DpGrade vignette={false} tint={0.12} />
    </Cam>
  );
};

/** 53.77 "Fights burn energy, and they put a" FOOT+LABEL, PUSH_FAST: whales fighting / a tail slap (stand-in, no fake fight). */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S18" want="whales fighting or a big tail slap, splashing sea (stand-in), dark teal grade" search="humpback tail slap" t={t} len={len} zoom={[1, 1.3]} />
    <DpLabelChip x={960} y={860} text="FIGHTS BURN ENERGY" t={t - ev(54.11, 53.77)} size={54} />
  </g>
);

/**
 * 55.78 "thirty-tonne body beside the jaws of an animal that kills whales for a living." ANIM+LABEL:
 * the humpback (big) beside an orca whose jaws open on "jaws" (57.87); a faint ghost humpback at orca length-scale shows the size gap.
 * PUSH_FAST on "jaws", then hold.
 */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 55.78;
  const tJaws = ev(57.87, s0);
  const fast = easeOut(clamp((t - tJaws) / 22));
  const sc = 1 + 0.05 * clamp(t / Math.max(1, len)) + 0.3 * fast;
  const mouth = easeOut(clamp((t - tJaws) / 8)) * (0.85 + 0.15 * Math.sin(t / 5));
  return (
    <g transform={`translate(1320 620) scale(${sc}) translate(-1320 -620)`}>
      <DpOcean t={t} tone="deep" />
      <DpHumpback uid="h" x={600} y={560} scale={0.8} t={t} />
      <DpHumpback uid="gh" x={1460} y={610} scale={0.55} t={t} flip ghost opacity={0.35} />
      <DpOrca uid="o" x={1420} y={650} scale={0.62} t={t} flip mouth={mouth} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(55.78, s0), text: '30-TONNE BODY', x: 600, y: 190, tx: 600, ty: 500, accent: true },
          { at: tJaws, text: 'JAWS', x: 1420, y: 190, tx: 1260, ty: 640 },
          { at: ev(59.62, s0), text: 'KILLS WHALES FOR A LIVING', x: 1260, y: 190, tx: 1300, ty: 640, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.12} />
    </g>
  );
};
