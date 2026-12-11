import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DpFootageSlot, DpGrade, DpGrayWhale, DpHumpback, DpIceFloe, DpLabelChip, DpOcean, DpSeal, DpTextCard, dpWords,
} from '../../engine/dp';
import { DpNudge } from '../dp-humpback-common/nudge';
import { Cam, ChipSeq, NamePlates, NineHumpbacks, ObserverTimeline, OrcaRing, ReviewPapers, SLUG, Dark, ev } from './common';

// dp-humpback-p01 (0:00-1:24): hook + the nudge + the 2016 review. One export per shot (S01..S19), one shot per cut.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p01/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment.
// Look: channels/danger-professor/STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p01.md. Script words are never changed.

// ---------------------------------------------------------------- HOOK (0 - 12 s)

/** 0.09 "In January 2009," TEXT: the date slammed on black. */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.25}>
    <DpTextCard t={t} bg="grid" lines={dpWords('IN JANUARY *2009', [2, ev(0.55, 0.09), ev(1.67, 0.09)])} size={230} />
  </Cam>
);

/** 3.16 "off the Antarctic Peninsula," FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S02" want="Antarctic Peninsula coast: ice cliffs, grey sea, cold light, dark teal grade" search="antarctic peninsula coast" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="ANTARCTIC PENINSULA" t={t - ev(3.6, 3.16)} size={54} />
  </g>
);

/**
 * 5.04 "ten killer whales had a Weddell seal stranded on a drifting ice floe. Then the seal was washed into the water,"
 * ANIM+LABEL, one continuous move: ten killer whales circle the floe; at "Then" (9.53) a wave washes the seal off into the water.
 */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.04;
  const tw = ev(9.53, s0);
  const wash = easeInOut(clamp((t - tw) / 34));
  const wave = clamp((t - tw) / 14) * clamp(1 - (t - tw - 14) / 40);
  const fx = 960;
  const fy = 560;
  const sealWorld = { x: lerp(fx, 1290, wash), y: lerp(fy - 52, 735, wash) };
  const splash = clamp((t - tw - 20) / 30);
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={600} dx={-40}>
      <DpOcean t={t} tone="surface" />
      <OrcaRing t={t} cx={960} cy={800} rx={820} ry={110} scale={0.4} />
      <DpIceFloe x={fx} y={fy} w={640} t={t} rock={wave * 4.2}>
        {t < tw ? <DpSeal x={0} y={-48} scale={1.1} t={t} pose="rest" fear={0.55} /> : null}
      </DpIceFloe>
      {t >= tw ? <DpSeal x={sealWorld.x} y={sealWorld.y} scale={1.1} t={t} pose={wash > 0.35 ? 'swim' : 'rest'} fear={1} rot={wash * 14 - 6 * (1 - wash)} /> : null}
      {splash > 0 && splash < 1 ? (
        <g fill="none" stroke="#DCEBF5" strokeWidth={5} opacity={0.7 * (1 - splash)}>
          <ellipse cx={1250} cy={735} rx={40 + splash * 150} ry={10 + splash * 34} />
          <ellipse cx={1250} cy={735} rx={20 + splash * 95} ry={6 + splash * 20} />
        </g>
      ) : null}
      <ChipSeq
        t={t}
        chips={[
          { at: ev(5.29, s0), text: 'TEN KILLER WHALES', x: 540, y: 210, tx: 520, ty: 760 },
          { at: ev(6.58, s0), text: 'WEDDELL SEAL', x: 1360, y: 210, tx: 980, ty: 500 },
          { at: ev(8.12, s0), text: 'ICE FLOE', x: 560, y: 210, tx: 760, ty: 575 },
          { at: tw + 6, text: 'WASHED INTO THE WATER', x: 1340, y: 210, tx: 1270, ty: 690, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 12.22 "and it did something no seal should do." ANIM+LABEL: close on the seal's face in dark water, PUSH_FAST on "no seal should do". */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.22;
  const k = clamp(t / Math.max(1, len));
  const fast = easeOut(clamp((t - ev(13.58, s0)) / 22));
  const sc = 1 + 0.1 * k + 0.28 * fast;
  return (
    <g transform={`translate(960 540) scale(${sc}) translate(-960 -540)`}>
      <DpOcean t={t} tone="deep" />
      <DpSeal x={960} y={560 + Math.sin(t / 17) * 8} scale={2.6} t={t} pose="swim" fear={1} />
      <DpLabelChip x={960} y={880} text="SOMETHING NO SEAL SHOULD DO" t={t - ev(13.58, s0)} size={52} accent />
      <DpGrade vignette={false} tint={0.12} />
    </g>
  );
};

// ---------------------------------------------------------------- THE NUDGE (15.11 - 38.30), ONE continuous shot

/**
 * 15.11 "It swam straight toward the biggest animal in sight, a humpback whale. The humpback rolled onto its back, and the seal hauled itself
 * up onto the whale's chest. The whale arched its body and lifted the seal clear of the sea. When rushing water almost swept the seal off again,
 * the whale nudged it back to the middle with its flipper. Hold on to that nudge."
 * ANIM+LABEL: DpNudge time-warped onto the voice (`at` = approach, roll 20.96, haul 22.90, arch 26.57, rush 30.24, nudge-hit 33.09, settle end 36.6).
 * The push frame (NUDGE.PUSH_FRAME) lands about 33.9 s, on "nudged". The humpback fades in from the dark while the seal swims toward it.
 */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.11;
  const at = [2, ev(20.96, s0), ev(22.9, s0), ev(26.57, s0), ev(30.24, s0), ev(33.09, s0), ev(36.6, s0)];
  const whaleA = easeOut(clamp((t - ev(17.62, s0)) / (ev(19.34, s0) - ev(17.62, s0))));
  return (
    <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={520}>
      <DpOcean t={t} tone="deep" dim={0.18 * (1 - whaleA)} />
      <DpNudge t={t} x={940} y={560} scale={0.9} at={at} whaleOpacity={whaleA} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(16.6, s0), text: 'THE BIGGEST ANIMAL IN SIGHT', x: 1240, y: 190, size: 36 },
          { at: ev(18.84, s0), text: 'HUMPBACK WHALE', x: 1360, y: 190, tx: 1010, ty: 520 },
          { at: ev(24.79, s0), text: "THE WHALE'S CHEST", x: 1400, y: 190, tx: 1050, ty: 480 },
          { at: ev(30.48, s0), text: 'RUSHING WATER', x: 1400, y: 190, tx: 1120, ty: 520 },
          { at: ev(33.8, s0), text: 'THE NUDGE', sub: 'BACK TO THE MIDDLE', x: 1400, y: 190, tx: 1050, ty: 490, accent: true },
          { at: ev(36.58, s0), text: 'HOLD ON TO THAT NUDGE', x: 1300, y: 190, tx: 1050, ty: 490, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 38.30 "It's the detail that makes this story so hard to explain." TEXT: TITLE CARD (only in p01). Title: owner confirm pending. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.05}>
    <DpOcean t={t} tone="deep" dim={0.62} rays bubbles={14} />
    <DpTextCard
      t={t}
      bg="clear"
      lines={dpWords('WHY WOULD A HUMPBACK WHALE / SAVE A SEAL FROM *ORCAS?', Array.from({ length: 11 }, (_, i) => 6 + i * 6))}
      size={104}
      sub="DANGER PROFESSOR"
      subAt={82}
    />
  </Cam>
);

/** 42.41 "And this was not a one-off." FOOT: a humpback and killer whales together (modern stand-in). */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S07" want="Humpback whale and killer whales near each other at sea (modern stand-in), dark teal grade" search="humpback killer whale encounter" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="NOT A ONE-OFF" t={t - ev(42.96, 42.41)} size={56} accent />
  </g>
);

/** 44.69 "In 2016, a team led by NOAA marine ecologist" ICON: the review as a paper stack, "2016" stamped. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.1} cy={560}>
    <DpOcean t={t} tone="deep" dim={0.35} />
    <ReviewPapers t={t} stampAt={ev(44.93, 44.69)} />
    <DpLabelChip x={960} y={930} text="NOAA MARINE ECOLOGIST" t={t - ev(46.91, 44.69)} size={46} />
    <DpGrade vignette={false} tint={0.1} />
  </Cam>
);

// ---------------------------------------------------------------- THE 2016 REVIEW (47.95 - 63.59)

/** 47.95 "Robert Pitman published the most thorough review yet of humpback and killer whale encounters." FOOT+LABEL: researchers at sea (stand-in). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.95;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S09" want="Research boat, scientists with notebooks on deck at sea (stand-in), dark teal grade" search="marine research vessel deck" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: 2, text: 'ROBERT PITMAN', sub: 'NOAA MARINE ECOLOGIST', x: 960, y: 860, size: 52 },
          { at: ev(49.73, s0), text: 'THE MOST THOROUGH REVIEW YET', x: 960, y: 860, size: 50 },
        ]}
      />
    </g>
  );
};

/** 53.59 "They gathered 115 of them," TEXT: the number. */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.22}>
    <DpTextCard t={t} bg="grid" lines={dpWords('THEY GATHERED / *115', [2, ev(53.87, 53.59), ev(54.5, 53.59)])} size={240} sub="ENCOUNTERS" subAt={ev(55.13, 53.59)} />
  </Cam>
);

/** 55.88 "reported by at least fifty-four observers between 1951 and 2012." DATA+LABEL: cyan timeline 1951 -> 2012, 54 observer dots. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 55.88;
  const p = easeInOut(clamp((t - 2) / (ev(60.1, s0) - 2)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cy={560}>
      <DpOcean t={t} tone="deep" dim={0.55} bubbles={10} />
      <ObserverTimeline p={p} t={t - ev(59.06, s0)} />
      <DpLabelChip x={960} y={300} text="AT LEAST 54 OBSERVERS" t={t - ev(56.76, s0)} size={58} accent />
    </Cam>
  );
};

/** 61.33 "The victims were not just seals." ANIM+LABEL: a lone seal, ghost outlines of larger animals slide in around it. PULL_OUT. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.33;
  const g = easeOut(clamp((t - 14) / 30));
  return (
    <Cam t={t} len={len} from={1.3} to={1} cx={960} cy={600}>
      <DpOcean t={t} tone="mid" />
      <DpSeal x={960} y={620} scale={1.4} t={t} pose="rest" fear={0.6} />
      <DpGrayWhale uid="g" x={lerp(300, 420, g)} y={380} scale={0.5} t={t} ghost opacity={0.7 * g} />
      <DpHumpback uid="h" x={lerp(1700, 1560, g)} y={820} scale={0.32} t={t} flip ghost opacity={0.7 * g} />
      <DpLabelChip x={960} y={930} text="THE VICTIMS WERE NOT JUST SEALS" t={t - ev(62.99, s0)} size={50} accent />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- THE VICTIMS (63.59 - 74.10)

/** 63.59 "They included gray whales," FOOT. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S13" want="Gray whale underwater or surfacing, dark teal grade" search="gray whale underwater" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="GRAY WHALES" t={t - ev(64.41, 63.59)} size={54} />
  </g>
);

/** 65.17 "minke whales, porpoises, sea lions," ICON+LABEL: three name plates drop in on their words (no photos). */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.17;
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpOcean t={t} tone="mid" dim={0.4} />
      <NamePlates
        t={t}
        items={[
          { text: 'MINKE WHALES', at: 2 },
          { text: 'PORPOISES', at: ev(66.25, s0) },
          { text: 'SEA LIONS', at: ev(67.1, s0) },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 68.10 "four species of true seal," FOOT. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S15" want="True seals (leopard, crabeater or Weddell) on ice or in the water, dark teal grade" search="weddell seal ice" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="FOUR SPECIES OF TRUE SEAL" t={t - 2} size={52} accent />
  </g>
);

/** 69.98 "and, in roughly one case in nine, other humpbacks." ANIM+LABEL: nine small humpbacks, one lit orange. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 69.98;
  const lit = ev(72.55, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.06} cy={520}>
      <DpOcean t={t} tone="deep" dim={0.2} />
      <NineHumpbacks t={t} litAt={lit} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(70.53, s0), text: 'ROUGHLY 1 IN 9', x: 960, y: 960, size: 56, accent: true },
          { at: lit, text: 'OTHER HUMPBACKS', x: 960, y: 960, size: 56 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- THE SUNFISH + END (74.10 - 84.5)

/** 74.10 "Then there's the ocean sunfish, a fish that is basically" FOOT: ocean sunfish, side view (real stand-in). */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S17" want="Ocean sunfish swimming, side view, dark teal grade" search="ocean sunfish swimming" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="OCEAN SUNFISH" t={t - ev(75.08, 74.1)} size={54} />
  </g>
);

/** 78.00 "a swimming head and is hardly built for fighting or running." FOOT: ocean sunfish close-up (second clip, a different one from S17). */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S18" want="Ocean sunfish close-up of the face and fin, dark grade" search="ocean sunfish face close up" t={t} len={len} zoom={[1, 1.08]} />
);

/** 81.38 "Humpbacks have apparently gone to bat for those too." ANIM+LABEL: a humpback glides toward camera, a small ghost round shape ahead of it (no hero glow). */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / Math.max(1, len));
  const out = easeInOut(clamp((t - (len - 26)) / 26));
  const sc = 1 + 0.12 * k - 0.1 * out;
  return (
    <g transform={`translate(960 540) scale(${sc}) translate(-960 -540)`}>
      <DpOcean t={t} tone="deep" />
      <g opacity={0.5}>
        <ellipse cx={1500} cy={560 + Math.sin(t / 24) * 6} rx={110} ry={104} fill="none" stroke={DP.white} strokeWidth={5} strokeDasharray="16 12" />
      </g>
      <DpHumpback x={lerp(760, 940, k)} y={560} scale={lerp(0.62, 0.84, k)} t={t} />
      <DpLabelChip x={960} y={930} text="HUMPBACKS HAVE APPARENTLY GONE TO BAT" t={t - ev(82.03, 81.38)} size={46} />
      <DpGrade vignette={false} tint={0.1} />
    </g>
  );
};
