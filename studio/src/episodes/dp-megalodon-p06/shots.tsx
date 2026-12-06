import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpDirector, DpFootageSlot, DpGhostCompare, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, DpWireframe, dpWords,
} from '../../engine/dp';
import { Cam, Cap, Dark, Dust, NicoleMap, Plankton, UsOutline, Vig, Whale, WhaleBone, WhaleShark, boneAt, ev, nicolePos } from './common';

// dp-megalodon-p06 (about 5:38-6:51): whale shark vs megalodon, Nicole's route, "ask for an ocean". 18 shots, one per cut.
// Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.
// Shot list: channels/danger-professor/parts/dp-megalodon-p06.md. Look: STYLE.md. Script words are never changed.

const SLUG = 'dp-megalodon-p06';

/** 0.43 "Now you might say, wait." TEXT. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.434;
  const ats = [0.434, 0.68, 0.93, 1.18, 1.68].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpTextCard t={t} bg="grid" lines={dpWords('Now you might say, / *wait.', ats)} size={150} />
    </Cam>
  );
};

/** 2.28 "Some aquariums already keep a giant." FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Giant aquarium tank with a big fish, visitors tiny in front of the glass, dark teal grade" search="giant aquarium tank visitors" t={t} len={len} />
);

/** 4.66 "Whale sharks. They grow up to about twelve meters, close to the length of a city bus." ANIM+LABEL: ghost bus of the same length. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.66;
  const sx = 760 + t * 1.3;
  const m12 = ev(7.13, s0);
  const bus = ev(8.9, s0);
  const ty = 360;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={1000} cy={520} dx={-50}>
      <DpOcean t={t} tone="mid" cx={t * 0.9} />
      <WhaleShark uid="a" x={sx} y={ty} scale={0.86} t={t} />
      <DpGhostCompare kind="bus" x={sx - 20} y={900} scale={1.4} tag="CITY BUS" t={t - bus} tagDy={60} />
      {t < m12 ? <DpLabelChip x={1330} y={170} tx={sx + 230} ty={ty - 50} text="WHALE SHARK" t={t - ev(4.66, s0)} size={52} /> : null}
      {t >= m12 && t < ev(8.7, s0) ? <DpLabelChip x={1330} y={170} tx={sx + 100} ty={ty - 70} text="ABOUT 12 METERS" t={t - m12} size={52} accent /> : null}
    </Cam>
  );
};

/** 9.97 "And yes, some aquariums keep them." FOOT. */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S04" want="Whale shark swimming in an aquarium tank, visitors in front of the glass, dark teal grade" search="whale shark aquarium tank visitors" t={t} len={len} />
);

/** 12.20 "But look at what a whale shark is. It is a filter feeder." ANIM+LABEL: wide mouth, tiny food drifting in. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.2;
  const mouth = easeOut(clamp((t - ev(14.63, s0)) / 24));
  const mx = 560 + 500 * 1.2;
  return (
    <Cam t={t} len={len} from={1} to={1.18} cx={1100} cy={580}>
      <DpOcean t={t} tone="mid" />
      <Plankton t={t} mx={mx} my={594} />
      <WhaleShark uid="b" x={560} y={560} scale={1.2} t={t} mouth={mouth} />
      <DpLabelChip x={1330} y={250} tx={mx - 20} ty={580} text="FILTER FEEDER" t={t - ev(15.2, s0)} size={54} accent />
    </Cam>
  );
};

/** 16.31 "That means it strains tiny food out of the water. It is gentle." FOOT. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S06" want="Diver swimming calmly beside a whale shark, plankton in the water, dark teal grade" search="diver swimming with whale shark" t={t} len={len} />
);

/** 21.24 "Megalodon ate whales." ANIM: the megalodon closes in on a whale. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.24;
  const mouth = easeOut(clamp((t - ev(22.23, s0)) / 14));
  return (
    <Cam t={t} len={len} from={1} to={1.22} cx={1100} cy={520}>
      <DpOcean t={t} tone="deep" />
      <Whale x={1360 + t * 2.4} y={500} scale={0.78} t={t} opacity={0.95} />
      <DpShark kind="meg" uid="m" x={420 + t * 5.2} y={540} scale={0.8} t={t} mouth={mouth} />
      <Vig />
    </Cam>
  );
};

/** 23.48 "Bite marks on whale bones support that." ANIM+LABEL: rib bone, tooth notches draw in; hedged chip. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 23.48;
  const k = easeOut(clamp((t - 4) / 30));
  const sc = 1.15;
  const [nx, ny] = boneAt(0.5);
  const tx = 960 + nx * sc;
  const ty = 760 + ny * sc;
  return (
    <Cam t={t} len={len} from={1} to={1.32} cx={tx} cy={ty}>
      <DpOcean t={t} tone="deep" floor bubbles={14} />
      <WhaleBone x={960} y={760} scale={sc} p={k} />
      <DpLabelChip x={1420} y={250} tx={tx + 10} ty={ty - 40} text="BITE MARKS" sub="SUPPORT THE IDEA" t={t - ev(23.48, s0)} size={58} accent />
      <Vig />
    </Cam>
  );
};

/** 26.15 "Not far off in size, but a very different kind of animal." ANIM+LABEL: whale shark and megalodon side by side. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 26.15;
  const x0 = 460 + t * 0.8;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={1000} cy={540} dx={-40}>
      <DpOcean t={t} tone="mid" cx={t * 0.8} />
      <WhaleShark uid="c" x={x0} y={330} scale={0.7} t={t} />
      <DpShark kind="meg" uid="m" x={x0 + 20} y={700} scale={0.8} t={t} />
      <DpLabelChip x={1450} y={170} tx={x0 + 400} ty={300} text="WHALE SHARK" sub="FILTER FEEDER" t={t - ev(27.3, s0)} size={46} />
      <DpLabelChip x={1450} y={930} tx={x0 + 520} ty={740} text="MEGALODON" sub="WHALE EATER" t={t - ev(28.44, s0)} size={46} accent />
    </Cam>
  );
};

/** 30.71 "Here is the other problem. Some sharks travel." TEXT. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.71;
  const ats = [30.71, 30.9, 31.08, 31.27, 31.57, 32.34, 32.7, 33.05].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <DpTextCard t={t} bg="grid" lines={dpWords('Here is the other problem. / Some sharks *travel.', ats)} size={128} />
    </Cam>
  );
};

/** 34.27 "A great white named Nicole swam from South Africa to Australia and back in about nine months. That was in two thousand three." DATA: the recurring Nicole route map. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 34.27;
  const out = clamp((t - ev(36.05, s0)) / (ev(37.95, s0) - ev(36.05, s0))) * 0.5;
  const back = clamp((t - ev(38.25, s0)) / (ev(40.3, s0) - ev(38.25, s0))) * 0.5;
  const p = t < ev(38.25, s0) ? out : 0.5 + back;
  const dot = nicolePos(p);
  const swap = ev(39.03, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={600}>
      <NicoleMap t={t} p={p} />
      {t < swap ? <DpLabelChip x={780} y={230} tx={dot.x} ty={dot.y - 16} text="NICOLE" sub="GREAT WHITE" t={t - ev(35.47, s0)} size={58} accent /> : null}
      {t >= ev(39.45, s0) ? <DpLabelChip x={960} y={900} text="ABOUT 9 MONTHS" t={t - ev(39.45, s0)} size={56} /> : null}
      <Cap x={960} y={1010} text="2003" t={t - ev(41.11, s0)} />
      <Vig />
    </Cam>
  );
};

/** 42.52 "It is roughly twenty thousand kilometers, more than four times across the United States." ANIM+LABEL: four US outlines on one line. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.52;
  const line = easeOut(clamp((t - ev(43.03, s0)) / 70));
  const xs = [300, 740, 1180, 1620];
  const at = [45.5, 45.8, 46.15, 46.6].map((s) => ev(s, s0));
  const tickAt = (i: number) => ev(45.5 + i * 0.35, s0);
  return (
    <Cam t={t} len={len} from={1.04} to={1} cx={960} cy={540} dx={40}>
      <Dark c="#050B14" />
      <g stroke="#5FD6E8" strokeOpacity={0.07} strokeWidth={2}>
        {Array.from({ length: 13 }, (_, i) => (
          <line key={i} x1={i * 160} y1={0} x2={i * 160} y2={1080} />
        ))}
      </g>
      {xs.map((x, i) => (
        <UsOutline key={i} x={x} y={560} scale={0.8} t={t - at[i]} label={String(i + 1)} />
      ))}
      <line x1={70} y1={560} x2={70 + (1860 - 70) * line} y2={560} stroke={DP.cyan} strokeWidth={9} strokeLinecap="round" strokeDasharray="1 22" />
      <line x1={70} y1={560} x2={70 + (1860 - 70) * line} y2={560} stroke={DP.cyan} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
      <circle cx={70 + (1860 - 70) * line} cy={560} r={15} fill={DP.orange} stroke={DP.ink} strokeWidth={5} />
      {t < ev(45.29, s0) ? <DpLabelChip x={960} y={250} text="ROUGHLY 20,000 KM" t={t - ev(43.03, s0)} size={62} accent /> : null}
      {t >= ev(45.29, s0) ? <DpLabelChip x={960} y={900} text="MORE THAN 4x ACROSS THE UNITED STATES" t={t - ev(45.29, s0)} size={46} /> : null}
      <Vig />
    </Cam>
  );
};

/** 48.36 "And that was one shark, on one trip." FOOT. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S13" want="Wide open ocean seen from above, one small dark shape, dark teal grade" search="open ocean aerial shark" t={t} len={len} zoom={[1.14, 1]} />
);

/** 51.66 "So tell me. If a great white will cover that much ocean," FOOT. */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S14" want="Great white shark swimming in open water, dark teal grade" search="great white shark swimming open ocean" t={t} len={len} />
);

/** 55.58 "what would a fifteen meter hunter do?" ANIM+LABEL: the megalodon swims off into a huge dark ocean. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 55.58;
  const k = easeInOut(clamp(t / Math.max(1, len)));
  const sc = 0.85 - 0.6 * k;
  const sx = 700 + 560 * k;
  const sy = 560 - 90 * k;
  return (
    <Cam t={t} len={len} from={1} to={1.04}>
      <DpOcean t={t} tone="deep" rays bubbles={18} />
      <Dust t={t} n={40} seed={9} opacity={0.35} />
      <DpShark kind="meg" uid="m" x={sx} y={sy} scale={sc} t={t} />
      <DpLabelChip x={640} y={210} tx={sx + 150 * sc} ty={sy - 90 * sc} text="15 METERS" t={t - ev(56.28, s0)} size={60} accent />
      <Vig />
    </Cam>
  );
};

/** 58.39 "We cannot know for sure. But a tank has walls, and a shark that long may spend its whole life meeting them." ANIM: the megalodon turns at the glass, again and again. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 58.39;
  const per = 150;
  const ph = (t % (2 * per)) / per; // 0..2
  const dirRight = ph < 1;
  const u = dirRight ? ph : 2 - ph;
  const mx = 470 + easeInOut(u) * 980;
  const near = Math.min(u, 1 - u) < 0.07;
  const flash = near ? 0.55 : 0;
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#050A11" />
      <DpTankWindow x={200} y={150} w={1520} h={720} t={t} tone="mid" id="p6s16">
        <DpShark kind="meg" uid="m" x={mx} y={560} scale={0.78} t={t} flip={!dirRight} />
      </DpTankWindow>
      <rect x={186} y={150} width={14} height={720} fill={DP.orange} opacity={u < 0.5 ? flash : 0} />
      <rect x={1720} y={150} width={14} height={720} fill={DP.orange} opacity={u >= 0.5 ? flash : 0} />
      <rect x={0} y={900} width={1920} height={180} fill="#0B121B" />
      {t < ev(60.1, s0) ? <Cap x={960} y={1005} text="WE CANNOT KNOW FOR SURE" t={t - ev(58.39, s0)} size={54} /> : null}
      <Vig />
    </Cam>
  );
};

/** 65.84 "Your boss has an idea. Just make the tank bigger. Sure." DATA+ANIM: the wireframe tank grows. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.84;
  const g = easeInOut(clamp((t - ev(67.86, s0)) / 40));
  const w = 560 + 440 * g;
  const h = 300 + 280 * g;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={1000} cy={560}>
      <Dark c="#060B13" />
      <rect x={0} y={900} width={1920} height={180} fill="#0B121B" />
      <DpDirector x={380} y={900} scale={1.35} t={t} pose="hold" />
      <DpWireframe x={700} y={420 - h / 2 + 120} w={w} h={h} depth={120} p={clamp(t / 40)} dim={g > 0.1 ? 'BIGGER?' : undefined} />
      <Vig />
    </Cam>
  );
};

/** 70.08 "Someone call the builders and ask for an ocean." TEXT: last card of the part. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 70.08;
  const ats = [70.08, 70.4, 70.59, 70.78, 71.09, 71.28, 71.48, 71.67, 71.86].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} bg="black" lines={dpWords('Someone call the builders / and ask for an *ocean.', ats)} size={118} />
    </Cam>
  );
};
