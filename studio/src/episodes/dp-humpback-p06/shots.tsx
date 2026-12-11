import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpGrayWhale, DpHumpback, DpMonterey, DpOcean, DpOrca, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, ChipSeq, Dark, FlipperLabel, GhostCompare, MobBirds, MobCrowd, RakeBar, RakeMarks, SLUG, Vig, WarningMark, ev, popIn,
} from './common';

// dp-humpback-p06: Adults are another matter — a humpback is around fifteen metres long and weighs thirty tonnes or more, about three cars end to end, with the weight of five or six elephants, and it carries weapons.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p06/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p06.md. Script words are never changed.
// Hedges stay hedged on screen: AROUND / ABOUT / NO CONFIRMED / MAY. Humpbacks are not heroes. The caveat must say NO CONFIRMED BLOW, never "humpbacks win fights".

/** 0.23 "Adults are another matter." TEXT (black card, slow PUSH_IN). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.23;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('ADULTS ARE / ANOTHER *MATTER', [ev(0.23, s0), ev(0.66, s0), ev(0.92, s0), ev(1.51, s0)])}
      />
    </g>
  );
};

/** 2.48 "A humpback is around fifteen metres long and weighs thirty tonnes or more." FOOT+LABEL: a humpback full body at the surface (stand-in), dark teal grade, PUSH_IN, big AROUND 15 M / 30+ T. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.48;
  const n1 = popIn(t, ev(3.87, s0), 8);
  const n2 = popIn(t, ev(5.35, s0), 8);
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S02" want="a humpback full body at the surface (place stand-in), dark teal grade" search="humpback whale full body surface" t={t} len={len} />
      <g opacity={clamp(n1)} transform={`translate(960 ${430 - (1 - clamp(n1)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>
          <tspan fontSize={110} fill={DP.white}>AROUND </tspan>
          <tspan fontSize={200} fill={DP.orange}>15 M</tspan>
        </text>
      </g>
      <g opacity={clamp(n2)} transform={`translate(960 ${650 - (1 - clamp(n2)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>
          <tspan fontSize={200} fill={DP.orange}>30+ T</tspan>
        </text>
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(3.87, s0), text: 'AROUND FIFTEEN METRES', x: 960, y: 170 },
          { at: ev(5.35, s0), text: 'WEIGHS THIRTY TONNES OR MORE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 7.38 "That's about three cars end to end, with the weight of five or six elephants." ANIM+LABEL: GHOST_COMPARE — a humpback ghost beside three cars end to end, then five or six elephants. PUSH_IN. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 7.38;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <GhostCompare t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(8.15, s0), text: 'ABOUT THREE CARS END TO END', x: 960, y: 170 },
          { at: ev(10.71, s0), text: 'WEIGHT OF FIVE OR SIX ELEPHANTS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 12.31 "And it carries weapons." ANIM+LABEL: a humpback turns, its flipper and fluke outlined. PUSH_IN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.31;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={lerp(600, 800, k)} y={620} scale={0.65} t={t} swim={0.5} />
      </DpMonterey>
      <FlipperLabel x={1400} y={700} t={t} scale={0.7} label="" angle={-18} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(12.91, s0), text: 'IT CARRIES WEAPONS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 14.31 "Its scientific name, Megaptera, means big wing, and the flippers earn it." FOOT+LABEL: a humpback's long flippers underwater (stand-in), dark teal grade, PUSH_IN. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.31;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S05" want="a humpback's long flippers underwater (place stand-in), dark teal grade" search="humpback flippers underwater" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(15.77, s0), text: 'MEGAPTERA MEANS BIG WING', x: 960, y: 170 },
          { at: ev(18.83, s0), text: 'THE FLIPPERS EARN IT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 20.04 "Each one is about five metres long and heavier than a small car," ANIM+LABEL: one flipper labelled, big 5 M FLIPPER. PUSH_IN. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 20.04;
  const n = popIn(t, ev(21.25, s0), 8);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <g opacity={clamp(n)}>
        <FlipperLabel x={960} y={650} t={t} scale={1.1} />
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(21.25, s0), text: 'EACH ONE ABOUT FIVE METRES LONG', x: 960, y: 170 },
          { at: ev(23.54, s0), text: 'HEAVIER THAN A SMALL CAR', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 24.27 "with a knobbly front edge crusted in barnacles that can tear flesh." FOOT+LABEL: a flipper's knobbly front edge close up, barnacles (stand-in), dark teal grade, PUSH_IN. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.27;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S07" want="a flipper's knobbly front edge close up, barnacles (place stand-in), dark teal grade" search="humpback flipper barnacles close up" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(24.82, s0), text: 'KNOBBLY FRONT EDGE', x: 960, y: 170 },
          { at: ev(26.55, s0), text: 'CRUSTED IN BARNACLES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 28.68 "The review's authors call the flippers and flukes offensive and defensive weaponry." ANIM+LABEL: flippers and flukes strike in turn, an orca keeps its distance. PUSH_IN. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 28.68;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={700} y={620} scale={0.6} t={t} swim={0.6} />
        <DpOrca uid="o1" flip x={lerp(1700, 1500, k)} y={560 + Math.sin(t / 16) * 12} scale={0.55} t={t} mouth={0.2} opacity={0.8} />
      </DpMonterey>
      <FlipperLabel x={1250} y={650} t={t} scale={0.8} label="" angle={-30} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(30.32, s0), text: 'FLIPPERS AND FLUKES', x: 960, y: 170 },
          { at: ev(31.43, s0), text: 'OFFENSIVE AND DEFENSIVE WEAPONRY', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 33.94 "Humpbacks also wear the evidence." ANIM+LABEL: a humpback's flank, faint rake marks on it. PUSH_IN. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.94;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={960} y={620} scale={0.65} t={t} swim={0.3} />
      </DpMonterey>
      <RakeMarks t={t} x={960} y={600} at={ev(35.13, s0)} w={320} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(34.85, s0), text: 'HUMPBACKS ALSO WEAR', x: 960, y: 170 },
          { at: ev(35.13, s0), text: 'THE EVIDENCE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 36.40 "In some populations, between a fifth and two fifths of whales carry rake marks," DATA+LABEL: a fraction bar from 1/5 to 2/5, whales light up. PUSH_IN. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.4;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.45} />
      <RakeBar t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(38.47, s0), text: 'BETWEEN A FIFTH AND TWO FIFTHS', x: 960, y: 170 },
          { at: ev(39.79, s0), text: 'OF WHALES CARRY RAKE MARKS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 40.91 "the parallel scratches left by orca teeth." FOOT+LABEL: rake marks close up, parallel scratches on skin (stand-in), dark teal grade, PUSH_IN. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.91;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S11" want="rake marks close up, parallel scratches on skin (place stand-in), dark teal grade" search="humpback rake marks skin" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(41.65, s0), text: 'THE PARALLEL SCRATCHES', x: 960, y: 170 },
          { at: ev(43.25, s0), text: 'LEFT BY ORCA TEETH', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 44.43 "Now the caveat." ICON+LABEL: a big warning mark, centre frame. PUSH_IN. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.43;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpMonterey t={t} dim={0.3} />
      <WarningMark x={960} y={560} t={t} s={1} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(44.43, s0), text: 'NOW THE CAVEAT', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 45.98 "The review reports no confirmed case of a humpback landing a clear blow on an orca." TEXT (black card, slow PUSH_IN). */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 45.98;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('THE REVIEW REPORTS / NO CONFIRMED *BLOW*', [ev(45.98, s0), ev(46.22, s0), ev(46.62, s0), ev(47.01, s0), ev(47.25, s0), ev(47.79, s0), ev(48.03, s0), ev(48.27, s0), ev(48.51, s0), ev(48.9, s0), ev(49.3, s0), ev(49.54, s0), ev(49.78, s0), ev(50.02, s0), ev(50.26, s0), ev(50.5, s0)])}
      />
    </g>
  );
};

/** 51.31 "What humpbacks do instead is crowd in, lunge, slap the water," ANIM+LABEL: humpbacks crowd in, lunge and slap the water around an orca. PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.31;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MobCrowd t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(53.26, s0), text: 'CROWD IN', x: 960, y: 170 },
          { at: ev(54.02, s0), text: 'LUNGE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 54.77 "slap the water, and get in the way." ANIM+LABEL: humpbacks slap the water and get between the orca and the calf. PUSH_IN. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 54.77;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpGrayWhale uid="calf" x={960} y={820} scale={0.4} t={t} swim={0.5} />
      </DpMonterey>
      <MobCrowd t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(54.77, s0), text: 'SLAP THE WATER', x: 960, y: 170 },
          { at: ev(56.18, s0), text: 'AND GET IN THE WAY', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 57.39 "They did something like that in more than half of the fifty- six interactions" ANIM+LABEL: humpbacks mob again and again, big 56 INTERACTIONS. PUSH_IN. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 57.39;
  const n = popIn(t, ev(60.02, s0), 8);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MobCrowd t={t} />
      <g opacity={clamp(n)} transform={`translate(960 ${920 - (1 - clamp(n)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>
          <tspan fontSize={200} fill={DP.orange}>56</tspan>
          <tspan fontSize={110} fill={DP.white} dx={24}>INTERACTIONS</tspan>
        </text>
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(58.95, s0), text: 'IN MORE THAN HALF', x: 960, y: 170 },
          { at: ev(60.02, s0), text: 'OF THE FIFTY-SIX INTERACTIONS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 61.19 "where they engaged an attacking pod." ANIM+LABEL: humpbacks engage an attacking orca pod, the pod turns. PUSH_IN. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.19;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MobCrowd t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(61.62, s0), text: 'WHERE THEY ENGAGED', x: 960, y: 170 },
          { at: ev(62.32, s0), text: 'AN ATTACKING POD', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 63.38 "Biologists have a word for it: mobbing." TEXT (black card, slow PUSH_IN). */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 63.38;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('BIOLOGISTS HAVE / A WORD FOR IT: *MOBBING*', [ev(63.38, s0), ev(63.91, s0), ev(64.14, s0), ev(64.38, s0), ev(64.61, s0), ev(64.85, s0), ev(65.4, s0)])}
      />
    </g>
  );
};

/** 66.49 "Small birds do it to hawks, swarming until the predator gives up." ANIM+LABEL: small birds swarm a hawk until it gives up. PUSH_IN. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 66.49;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MobBirds t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(66.78, s0), text: 'SMALL BIRDS DO IT TO HAWKS', x: 960, y: 170 },
          { at: ev(68.41, s0), text: 'SWARMING UNTIL THE PREDATOR GIVES UP', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 70.81 "Pilot whales mob orcas too." FOOT+LABEL: pilot whales mobbing orcas at sea (stand-in), dark teal grade, PUSH_IN. */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 70.81;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S20" want="pilot whales mobbing orcas at sea (place stand-in), dark teal grade" search="pilot whales mobbing orcas" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(71.76, s0), text: 'PILOT WHALES MOB ORCAS TOO', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 73.22 "So the humpbacks may not be winning fights." ANIM+LABEL: humpbacks mob, the orca turns away, no win claimed. PUSH_IN. */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 73.22;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MobCrowd t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(74.23, s0), text: 'MAY NOT BE WINNING FIGHTS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 76.06 "They may simply be making the hunt too much trouble." ANIM+LABEL: the orca gives up and swims away, the humpbacks hold, slow PUSH_IN, tail into p07. */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 76.06;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h1" x={700} y={620} scale={0.6} t={t} swim={0.2} />
        <DpHumpback uid="h2" x={1100} y={760} scale={0.55} t={t + 12} swim={0.2} />
        <DpOrca uid="o1" flip x={lerp(1200, 1800, k)} y={560 + Math.sin(t / 16) * 12} scale={0.55} t={t} mouth={0.15} opacity={0.8} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(76.28, s0), text: 'THEY MAY SIMPLY BE MAKING', x: 960, y: 170, accent: true },
          { at: ev(77.66, s0), text: 'THE HUNT TOO MUCH TROUBLE', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
