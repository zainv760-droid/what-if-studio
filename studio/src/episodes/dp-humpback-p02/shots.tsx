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
