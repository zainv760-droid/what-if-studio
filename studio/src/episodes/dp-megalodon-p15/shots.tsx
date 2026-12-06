import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpDefs, DpFootageSlot, DpGauge, DpGhostCompare, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { BigQ, Cam, Cap, Dark, DimLine, Dust, PadlockAjar, Scales, Thermo, Vig, ev, keys } from './common';

// dp-megalodon-p15 (about 14:44-15:42): "not can we, should we", then the verdict in three parts: KNOW / THINK / ARGUE, then the hedged ending.
// 17 shots, one per cut. Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's
// local clock t is 2 at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p15.md. Script words are never changed.
// Numbers on screen: ABOUT 7 INCHES, PROBABLY ABOUT 15 METERS, ABOUT 100,000 CALORIES A DAY. Hedges kept: PROBABLY / MAY HAVE NEEDED / AS FAR AS ANYONE CAN TELL / STILL ARGUE.
// No two TEXT cards back to back: S02 | S05 | S10 | S13 | S17 each have ANIM / ICON / FOOT shots between them.

const SLUG = 'dp-megalodon-p15';

/** 0.23 "And there is a question we have been dodging, one that has nothing to do with walls at all." ANIM: lone megalodon, the three p14 rings (glass, net, distance) dissolve on "walls at all", a faint "?" draws on "question". */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.23;
  const fade = 1 - easeOut(clamp((t - ev(4.49, s0)) / 24));
  const appear = easeOut(clamp(t / 16));
  const o = fade * appear;
  const sx = 900 + Math.sin(t / 60) * 80;
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={540}>
      <DpDefs />
      <DpOcean t={t} tone="deep" rays bubbles={22} />
      <BigQ x={1400} y={780} size={760} t={t - ev(1.03, s0)} />
      <ellipse cx={960} cy={560} rx={330} ry={200} fill="none" stroke={DP.white} strokeWidth={8} opacity={0.7 * o} />
      <ellipse cx={960} cy={560} rx={560} ry={340} fill="none" stroke={DP.white} strokeWidth={6} strokeDasharray="16 10" opacity={0.6 * o} />
      <ellipse cx={960} cy={560} rx={800} ry={480} fill="none" stroke={DP.cyan} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 28" opacity={0.7 * o} />
      <DpShark kind="meg" uid="m" x={sx} y={570} scale={0.46} t={t} flip={Math.cos(t / 60) < 0} />
      <Vig />
    </Cam>
  );
};

/** 5.68 "Not can we. Should we." TEXT (Not 5.68, can 5.95, we 6.22, Should 6.98, we 7.25). */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.68;
  const lines = dpWords('NOT CAN WE. / *SHOULD WE.', [ev(5.68, s0), ev(5.95, s0), ev(6.22, s0), ev(6.98, s0), ev(7.25, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={170} />
    </Cam>
  );
};

/** 7.98 "Hold on to that, because the ending is where it pays off." ANIM: one glowing card with an orange "?" floats up and stays close, a ghost megalodon drifts behind it. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const rise = easeOut(clamp(t / 30));
  const bob = Math.sin(t / 26) * 8;
  const gx = lerp(1500, 520, clamp(t / len));
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={540}>
      <DpDefs />
      <DpOcean t={t} tone="deep" rays bubbles={16} dim={0.5} />
      <DpShark kind="meg" uid="m" x={gx} y={420} scale={0.5} t={t} flip opacity={0.35} ghost />
      <g transform={`translate(960 ${620 - rise * 80 + bob})`}>
        <circle r={330} fill="url(#dpGlowCyan)" opacity={0.28 + Math.sin(t / 14) * 0.06} />
        <rect x={-190} y={-250} width={380} height={500} rx={26} fill={DP.chip} stroke={DP.ink} strokeWidth={10} />
        <rect x={-190} y={-250} width={380} height={500} rx={26} fill="none" stroke={DP.white} strokeWidth={8} />
        <text x={0} y={90} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={400} fill={DP.ink} stroke={DP.ink} strokeWidth={16} strokeLinejoin="round">?</text>
        <text x={0} y={90} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={400} fill={DP.orange}>?</text>
      </g>
      <Dust t={t} n={14} seed={6} opacity={0.3} />
      <Vig />
    </Cam>
  );
};

/** 11.71 "So here is the verdict, in three parts." ICON: scales of justice; three dots under it light up on "in three parts". */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.71;
  const lit = (t >= ev(13.34, s0) ? 1 : 0) + (t >= ev(13.67, s0) ? 1 : 0) + (t >= ev(14.01, s0) ? 1 : 0);
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <Dark c="#04080E" />
      <Scales x={960} y={470} s={1.35} t={t} lit={lit} />
      <Dust t={t} n={16} seed={8} opacity={0.3} />
      <Vig />
    </Cam>
  );
};

/** 14.80 "First, what we know." TEXT verdict card 1 of 3 (First 14.80, what 15.60, we 15.82, know 16.04). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.8;
  const lines = dpWords('FIRST, / WHAT WE *KNOW', [ev(14.8, s0), ev(15.6, s0), ev(15.82, s0), ev(16.04, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={150} />
    </Cam>
  );
};

/** 16.74 "Megalodon was a giant shark, with teeth up to about seven inches." ANIM+LABEL: the megalodon swims in wide, then PUSH onto the jaw on "teeth" (19.16); chips MEGALODON -> TEETH: ABOUT 7 INCHES. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 16.74;
  const sx = lerp(460, 880, easeOut(clamp(t / 60)));
  const mouth = keys(t, [[ev(18.9, s0), 0], [ev(19.7, s0), 0.9], [len, 0.9]]);
  const zoom = keys(t, [[0, 1], [ev(19.0, s0), 1.15], [ev(19.7, s0), 2.3], [len, 2.5]]);
  const k = clamp((t - ev(19.0, s0)) / 36);
  const cx = lerp(960, 1190, easeInOut(k));
  const cy = lerp(540, 590, easeInOut(k));
  const c1 = ev(16.74, s0);
  const c2 = ev(19.85, s0);
  return (
    <g>
      <g transform={`translate(960 540) scale(${zoom}) translate(${-cx} ${-cy})`}>
        <DpDefs />
        <DpOcean t={t} tone="mid" rays bubbles={26} />
        <DpShark kind="meg" uid="m" x={sx} y={560} scale={0.8} t={t} mouth={mouth} />
      </g>
      <Vig />
      {t >= c1 && t < ev(19.16, s0) ? <DpLabelChip x={560} y={200} tx={sx} ty={520} text="MEGALODON" t={t - c1} size={58} accent /> : null}
      {t >= c2 ? <DpLabelChip x={960} y={920} text="TEETH: ABOUT 7 INCHES" t={t - c2} size={54} /> : null}
    </g>
  );
};

/** 21.39 "Bite marks on whale bones support that it hunted whales." FOOT: whale skeleton / bones in a museum. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S07" want="Whale skeleton or whale bones in a museum hall, dark grade" search="whale skeleton museum" t={t} len={len} />
);

/** 24.98 "Great whites have been hard to keep in aquariums," FOOT: a great white in a big aquarium. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="A great white shark in a big aquarium tank, glass edge in frame, dark grade" search="great white shark aquarium" t={t} len={len} />
);

/** 28.11 "and no genetic code from megalodon survives." FOOT: a DNA lab (generic stand-in; no megalodon DNA exists). */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S09" want="A DNA lab: pipette, sequencer, test tubes (generic stand-in), dark grade" search="DNA sequencing lab" t={t} len={len} />
);

/** 31.23 "Second, what scientists think." TEXT verdict card 2 of 3 (Second 31.23, what 32.08, scientists 32.43, think 32.99). */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 31.23;
  const lines = dpWords('SECOND, / WHAT SCIENTISTS *THINK', [ev(31.23, s0), ev(32.08, s0), ev(32.43, s0), ev(32.99, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={130} />
    </Cam>
  );
};

/** 33.78 "It was probably around fifteen meters long," ANIM+LABEL: the megalodon crosses the frame, a dimension line draws along it on "fifteen" (35.24), a ghost city bus beside it; chip PROBABLY ABOUT 15 METERS. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.78;
  const c = ev(35.24, s0);
  const p = clamp((t - c) / 26);
  return (
    <Cam t={t} len={len} from={1} to={1.07} cx={960} cy={560}>
      <DpDefs />
      <DpOcean t={t} tone="mid" rays bubbles={22} />
      <DpGhostCompare kind="bus" x={816} y={930} scale={1.5} tag="CITY BUS" t={t - ev(34.27, s0)} tagDy={80} />
      <DpShark kind="meg" uid="m" x={960} y={470} scale={0.95} t={t} />
      <DimLine x0={960 - 445 * 0.95} x1={960 + 520 * 0.95} y={700} p={p} />
      {t >= c ? <DpLabelChip x={960} y={170} tx={960} ty={680} text="PROBABLY ABOUT 15 METERS" t={t - c} size={52} /> : null}
      <Vig />
    </Cam>
  );
};

/** 36.65 "and may have needed about one hundred thousand calories a day." DATA+LABEL: a gauge needle rises to the top; chip MAY HAVE NEEDED. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.65;
  const a = ev(37.27, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={640}>
      <Dark c="#04080E" />
      <DpGauge x={960} y={700} r={330} value={0.97} label="ABOUT 100,000" unit="CALORIES A DAY" t={t - a} />
      <DpLabelChip x={960} y={250} text="MAY HAVE NEEDED" t={t - ev(36.85, s0)} size={54} />
      <Dust t={t} n={12} seed={10} opacity={0.25} />
      <Vig />
    </Cam>
  );
};

/** 40.02 "Third, what scientists still argue about." TEXT verdict card 3 of 3 (Third 40.02, what 40.84, scientists 41.17, still 41.71, argue 42.04, about 42.37). */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.02;
  const lines = dpWords('THIRD, WHAT SCIENTISTS / STILL *ARGUE ABOUT', [ev(40.02, s0), ev(40.84, s0), ev(41.17, s0), ev(41.71, s0), ev(42.04, s0), ev(42.37, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={120} bg="grid" />
    </Cam>
  );
};

/**
 * 43.53 "Its exact size, whether it was warm, and how it swam." ANIM, ONE continuous shot: two dashed outlines (short / long) pulse around the megalodon on "size" (44.41);
 * a thermometer with a wobbling level and a "?" on "whether it was warm" (44.96); two dotted swim paths (steady / glide) draw from the tail on "how it swam" (46.62).
 */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.53;
  const sizeT = ev(43.87, s0);
  const swing = 0.5 + 0.5 * Math.sin((t - sizeT) / 9);
  const sk = easeOut(clamp((t - sizeT) / 10));
  const pathT = ev(46.62, s0);
  const dp = easeInOut(clamp((t - pathT) / 40));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={540}>
      <DpDefs />
      <DpOcean t={t} tone="mid" rays bubbles={22} />
      <DpShark kind="meg" uid="m" x={960} y={540} scale={0.7} t={t} />
      <DpShark kind="meg" uid="s" x={960} y={540} scale={0.5} t={t} ghost opacity={0.7 * swing * sk} />
      <DpShark kind="meg" uid="l" x={960} y={540} scale={0.95} t={t} ghost opacity={0.7 * (1 - swing) * sk} />
      <BigQ x={960} y={250} size={190} t={t - ev(44.41, s0)} o={0.9} fill={DP.yellow} />
      <Thermo x={1640} y={300} t={t - ev(44.96, s0)} />
      <BigQ x={1640} y={250} size={150} t={t - ev(45.84, s0)} o={0.9} fill={DP.yellow} />
      <g fill="none" strokeLinecap="round" strokeWidth={8} pathLength={1}>
        <path d="M 560 560 H 120" stroke={DP.cyan} strokeDasharray="1 22" opacity={0.9 * dp} strokeDashoffset={0} pathLength={1} style={{ clipPath: `inset(0 ${(1 - dp) * 100}% 0 0)` }} />
        <path d="M 560 600 C 470 690 360 520 120 650" stroke={DP.white} strokeDasharray="1 22" opacity={0.9 * dp} style={{ clipPath: `inset(0 ${(1 - dp) * 100}% 0 0)` }} />
      </g>
      <BigQ x={170} y={460} size={150} t={t - ev(47.16, s0)} o={0.9} fill={DP.yellow} />
      <Dust t={t} n={12} seed={11} opacity={0.25} />
      <Vig />
    </Cam>
  );
};

/** 47.83 "Put together, as far as anyone can tell, no tank we know of could hold it well." ANIM+LABEL: the megalodon is bigger than the aquarium window; PULL_OUT; caption AS FAR AS ANYONE CAN TELL (48.83); the frame flashes orange on "hold it well" (52.0). */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.83;
  const flash = easeOut(clamp((t - ev(52.0, s0)) / 10));
  const win = { x: 560, y: 300, w: 800, h: 460 };
  return (
    <g>
      <Cam t={t} len={len} from={1.3} to={0.92} cx={960} cy={540}>
        <Dark c="#05090F" />
        <DpTankWindow x={win.x} y={win.y} w={win.w} h={win.h} t={t} tone="mid" id="p15t" />
        <rect x={win.x - 14} y={win.y - 14} width={win.w + 28} height={win.h + 28} rx={10} fill="none" stroke={DP.orange} strokeWidth={14} opacity={flash} />
        <DpShark kind="meg" uid="m" x={960} y={530} scale={1.3} t={t} flip opacity={0.95} />
        <Vig />
      </Cam>
      <Cap x={960} y={970} text="AS FAR AS ANYONE CAN TELL" t={t - ev(48.83, s0)} size={54} />
    </g>
  );
};

/** 53.41 "I will not say never." ICON: a padlock left slightly open, the dark sea behind. */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.1}>
    <DpDefs />
    <DpOcean t={t} tone="deep" rays={false} bubbles={14} dim={0.4} />
    <PadlockAjar x={960} y={560} s={1.9} t={t} />
    <Vig />
  </Cam>
);

/** 54.96 "I will say nobody has good reason to think we could." TEXT closing card (I 54.96 ... could 57.62). */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 54.96;
  const lines = dpWords('I WILL SAY NOBODY HAS / GOOD REASON TO THINK WE *COULD.', [
    ev(54.96, s0), ev(55.18, s0), ev(55.41, s0), ev(55.63, s0), ev(56.13, s0), ev(56.36, s0), ev(56.59, s0), ev(56.95, s0), ev(57.17, s0), ev(57.4, s0), ev(57.62, s0),
  ]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={120} />
    </Cam>
  );
};
