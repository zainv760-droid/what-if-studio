import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DpFootageSlot, DpGrade, DpIceFloe, DpLabelChip, DpOcean, DpSeal, DpTextCard, dpWords,
} from '../../engine/dp';
import { Cam, ChipSeq, OrcaRing, SLUG, ev } from './common';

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
