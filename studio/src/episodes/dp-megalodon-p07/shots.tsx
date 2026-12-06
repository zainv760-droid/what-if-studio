import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpDirector, DpFootageSlot, DpGauge, DpIcon, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { Breakfast, CalBars, Cam, Cap, Dark, Dust, FiftyTable, Vig, WhaleBone, boneAt, ev } from './common';

// dp-megalodon-p07 (about 6:51-7:44): "it arrives hungry". 13 shots, one per cut. Word times are in the comments (words_raw.json);
// plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p07.md.
// Look: STYLE.md. Script words are never changed. The bite force has no number in the script, so the gauge shows none.

const SLUG = 'dp-megalodon-p07';

/** 0.33 "But say you somehow find the room. Say the tank is built." FOOT. */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S01" want="Huge aquarium tank being built: giant glass panels, cranes, workers, dark moody grade" search="aquarium construction glass panel crane" t={t} len={len} />
);

/** 4.25 "Now comes a problem that arrives every single day, and it arrives hungry." ANIM: the megalodon cruises its tank, mouth opens on "hungry". */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.25;
  const hungry = ev(8.84, s0);
  const mouth = easeOut(clamp((t - hungry) / 12));
  return (
    <Cam t={t} len={len} from={1} to={1.22} cx={1000} cy={540}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={110} w={1640} h={780} t={t} tone="mid" id="p7s2">
        <DpShark kind="meg" uid="m" x={560 + t * 1.6} y={560} scale={0.95} t={t} mouth={mouth} />
      </DpTankWindow>
      <rect x={0} y={920} width={1920} height={160} fill="#0B121B" />
      <Vig />
    </Cam>
  );
};

/** 10.12 "Let us talk about breakfast." FOOT. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S03" want="Breakfast table in a kitchen: eggs, toast, cereal, coffee, dark moody grade" search="breakfast table eggs toast kitchen" t={t} len={len} />
);

/** 12.20 "A human needs about two thousand calories a day." ANIM+LABEL: one person, one plate. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.2;
  return (
    <Cam t={t} len={len} from={1.3} to={1} cx={900} cy={760}>
      <Dark c="#080E15" />
      <rect x={0} y={880} width={1920} height={200} fill="#111A24" />
      <polygon points="560,0 760,0 1180,880 420,880" fill="#CFEFFF" opacity={0.07} style={{ mixBlendMode: 'screen' }} />
      <DpDirector x={640} y={880} scale={1.3} t={t} pose="stand" />
      <rect x={900} y={700} width={560} height={30} rx={6} fill="#2A313A" stroke={DP.ink} strokeWidth={7} />
      <rect x={930} y={730} width={22} height={150} fill="#1A2028" stroke={DP.ink} strokeWidth={5} />
      <rect x={1410} y={730} width={22} height={150} fill="#1A2028" stroke={DP.ink} strokeWidth={5} />
      <Breakfast x={1160} y={684} scale={1.5} />
      <DpLabelChip x={1330} y={380} tx={650} ty={540} text="ABOUT 2,000 CALORIES" t={t - ev(12.97, s0)} size={46} />
      <Vig />
    </Cam>
  );
};

/** 15.40 "A calorie is just a way to measure the energy in food." ICON: a flame = energy. */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12}>
    <Dark c="#060A10" />
    <circle cx={960} cy={560} r={360} fill={DP.orange} opacity={0.07 + 0.02 * Math.sin(t / 8)} />
    <DpIcon kind="flame" x={960} y={600} s={2.3} t={t} />
    <Dust t={t} n={36} seed={7} opacity={0.5} />
    <Vig />
  </Cam>
);

/** 18.91 "One study suggests a megalodon may have needed about one hundred thousand calories a day." ANIM+LABEL: hedged number. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.91;
  const mouth = easeOut(clamp((t - ev(21.45, s0)) / 14));
  const sx = 1500 - t * 3.4;
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={520} dx={-60}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={sx} y={500} scale={0.85} t={t} flip mouth={mouth} />
      <DpLabelChip x={960} y={880} text="ABOUT 100,000 CALORIES A DAY" sub="ONE STUDY SUGGESTS · MAY HAVE NEEDED" t={t - ev(21.86, s0)} size={54} accent />
    </Cam>
  );
};

/** 24.95 "That is fifty times what you need." DATA: a sliver next to a huge bar. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.95;
  const g = easeInOut(clamp((t - ev(25.2, s0)) / 28));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={1100} cy={560}>
      <Dark c="#050B14" />
      <CalBars t={t} g={g} />
      <DpLabelChip x={1560} y={300} tx={1250} ty={880 - 700 * g + 40} text="50 TIMES" t={t - ev(25.57, s0)} size={70} accent />
      <Vig />
    </Cam>
  );
};

/** 27.77 "Picture fifty people at one table, every day, with no days off." ANIM+LABEL: the ghost crowd of 50 at one long table. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.77;
  return (
    <Cam t={t} len={len} from={1.55} to={1.02} cx={960} cy={640}>
      <Dark c="#060B12" />
      <polygon points="700,0 1220,0 1500,900 420,900" fill="#CFEFFF" opacity={0.05} style={{ mixBlendMode: 'screen' }} />
      <FiftyTable t={t} x={960} y={620} scale={1} people={ev(28.18, s0)} table={ev(29.25, s0)} plates={ev(30.18, s0)} />
      <Cap x={960} y={940} text="NO DAYS OFF" t={t - ev(31.92, s0)} size={64} />
      <Vig />
    </Cam>
  );
};

/** 32.70 "That is one shark." ANIM: pull out, the megalodon looms over the whole table. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.7;
  const k = easeInOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1.9} to={1} cx={960} cy={850}>
      <Dark c="#050A11" />
      <DpShark kind="meg" uid="m" x={940} y={400} scale={1.0} t={t} opacity={0.35 + 0.5 * k} />
      <FiftyTable t={999} x={960} y={930} scale={0.62} people={0} table={0} plates={0} />
      <Vig />
    </Cam>
  );
};

/** 35.20 "Now, what did it eat? We have a clue." FOOT. */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S10" want="Large whale swimming underwater, seen from the side, dark teal grade" search="humpback whale underwater swimming" t={t} len={len} />
);

/** 38.41 "Scientists have found whale bones with bite marks, and those marks support the idea that it ate whales." ANIM+LABEL: bone, notches, a ghost megalodon biting over it. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 38.41;
  const sc = 1.15;
  const [nx, ny] = boneAt(0.5);
  const tx = 960 + nx * sc;
  const ty = 760 + ny * sc;
  const marks = ev(40.54, s0);
  const ghost = easeOut(clamp((t - ev(43.04, s0)) / 24));
  return (
    <Cam t={t} len={len} from={1} to={1.2} cx={tx} cy={ty}>
      <DpOcean t={t} tone="deep" floor bubbles={14} />
      <WhaleBone x={960} y={760} scale={sc} p={clamp((t - marks) / 30)} />
      <DpShark kind="meg" uid="g" x={tx + 420 - 90 * ghost} y={ty - 150} scale={0.5} t={t} flip ghost mouth={ghost} opacity={ghost} />
      {t < marks ? <DpLabelChip x={520} y={300} tx={tx - 110} ty={ty + 20} text="WHALE BONES" t={t - ev(39.35, s0)} size={54} /> : null}
      {t >= marks ? <DpLabelChip x={520} y={300} tx={tx - 10} ty={ty - 40} text="BITE MARKS" sub="SUPPORT THE IDEA" t={t - marks} size={58} accent /> : null}
      <Vig />
    </Cam>
  );
};

/** 44.73 "A famous study of its bite estimated a very high bite force, which means how hard it could bite." DATA+ANIM: jaw and a gauge, no number. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.73;
  const bite = ev(46.21, s0);
  const open = easeOut(clamp((t - bite) / 10));
  const snap = t > bite + 50 ? Math.max(0, 1 - (t - bite - 50) / 5) : 1;
  return (
    <Cam t={t} len={len} from={1} to={1.18} cx={700} cy={560}>
      <Dark c="#050A11" />
      <DpShark kind="meg" uid="m" x={560} y={560} scale={0.72} t={t} mouth={open * snap} />
      <g transform="translate(0 0)">
        <DpGauge x={1400} y={640} r={260} value={0.9} label="BITE FORCE" unit="ESTIMATED" t={t - ev(47.13, s0)} />
      </g>
      <Vig />
    </Cam>
  );
};

/** 50.98 "That fits the story of a whale hunter." TEXT: last card of the part. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.98;
  const ats = [50.98, 51.19, 51.4, 51.61, 51.95, 52.16, 52.37, 52.71].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} bg="black" lines={dpWords('That fits the story / of a whale *hunter.', ats)} size={124} />
    </Cam>
  );
};
