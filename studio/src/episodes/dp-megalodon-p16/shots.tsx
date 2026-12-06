import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpAquariumHallway, DpDirector, DpFootageSlot, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { AquaBuilding, Cam, Dark, Dust, FoodIcon, PumpIcon, ShoreSea, VastSea, Vig, WallIcon, XMark, ev } from './common';

// dp-megalodon-p16 (about 15:42-16:32): the callback answer. The biggest problem is the size of what we try to hold; megalodon lived in the whole ocean;
// we love to keep what amazes us; some things are wonderful because they are big, wild and far away.
// 16 shots, one per cut. Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's
// local clock t is 2 at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p16.md. Script words are never changed.
// Numbers on screen: none (the script of this part gives none). Hedges: the part makes no claim beyond the script.

const SLUG = 'dp-megalodon-p16';

/** 0.25 "Remember the question I asked you at the start." ANIM: the aquarium hallway of p01 (S13), the director small, the megalodon behind the far glass. */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpAquariumHallway t={t} push={(0.6 * t) / len}>
      <DpShark kind="meg" uid="m" x={960} y={520} scale={0.8} t={t} />
    </DpAquariumHallway>
    <DpDirector x={760} y={1050} scale={1.0} t={t} pose="look" />
  </g>
);

/** 2.82 "If feeding it is not the biggest problem," FOOT: frozen fish crates on ice (the food, as in p01 S15). */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Stacked crates of frozen fish on ice, cold storage, dark grade" search="frozen fish crates ice" t={t} len={len} />
);

/** 5.32 "what is?" TEXT: the WHAT IS? card of p01 S16 (same text, size and word frames). */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.2}>
    <DpTextCard t={t} bg="black" lines={dpWords('WHAT *IS?', [2, 11])} size={300} />
  </Cam>
);

/** 6.50 "Here is my answer." ANIM: very dark deep water, a megalodon far away, a slow push-in. */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12} cx={1100} cy={480}>
    <DpOcean t={t} tone="deep" bubbles={22} dim={0.3} />
    <DpShark kind="meg" uid="m" x={1100} y={470} scale={0.2} t={t} opacity={0.8} swim={0.8} />
    <Vig />
  </Cam>
);

/** 8.19 "The biggest problem is not the food, or the walls, or even the hum of the pumps." ICON: three icons, an orange X draws over each on its word. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.19;
  const f = ev(10.01, s0); // food
  const w = ev(11.12, s0); // walls
  const h = ev(12.52, s0); // hum
  const pm = ev(13.17, s0); // pumps
  const q = 1 - easeOut(clamp((t - f + 6) / 12));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={560}>
      <Dark c="#050A12" />
      <text x={960} y={760} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={640} fill={DP.orange} opacity={0.16 * q}>?</text>
      <FoodIcon x={480} y={500} s={1.5} p={clamp((t - f) / 10)} />
      <WallIcon x={960} y={500} s={1.5} p={clamp((t - w) / 10)} />
      <PumpIcon x={1420} y={520} s={1.5} p={clamp((t - h) / 10)} t={t} />
      <XMark x={480} y={540} r={150} p={clamp((t - (f + 8)) / 14)} />
      <XMark x={960} y={500} r={150} p={clamp((t - (w + 8)) / 14)} />
      <XMark x={1440} y={520} r={150} p={clamp((t - (pm + 2)) / 14)} />
      <Vig />
    </Cam>
  );
};

/** 13.89 "It is the size of what we are trying to hold." FOOT: a giant aquarium glass wall, visitors tiny in front. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S06" want="Giant aquarium tank wall, visitors tiny in front of the glass, dark grade" search="giant aquarium tank visitors silhouette" t={t} len={len} />
);

/** 16.88 "Megalodon did not live in a tank." ANIM: the megalodon fills the tank window, nose and tail almost on the glass. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={500}>
    <Dark c="#050A11" />
    <DpTankWindow x={260} y={150} w={1400} h={680} t={t} tone="mid" id="p16s7">
      <DpShark kind="meg" uid="m" x={960 + Math.sin(t / 40) * 24} y={560} scale={1.6} t={t} swim={0.9} />
    </DpTankWindow>
    <rect x={0} y={900} width={1920} height={180} fill="#0B121B" />
    <Vig />
  </Cam>
);

/** 19.37 "It lived in the whole ocean. We cannot fit that inside any building." ANIM+LABEL: ONE PULL_OUT from the megalodon to a huge dark ocean; a tiny building lands on "building"; chip MEGALODON on "ocean". */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 19.37;
  const k = easeInOut(clamp((t - 6) / (len - 22)));
  const s = Math.exp(Math.log(1) + (Math.log(0.1) - Math.log(1)) * k);
  const bp = clamp((t - ev(23.5, s0)) / 14);
  return (
    <g>
      <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
        <VastSea t={t} s={s} id="p16s8" />
        <DpShark kind="meg" uid="m" x={960} y={540} scale={0.9} t={t} swim={1.1} />
        <AquaBuilding x={-2100} y={-1350} s={s} p={bp} />
      </g>
      <Vig />
      <DpLabelChip x={960} y={140} tx={960} ty={520} text="MEGALODON" t={t - ev(20.73, s0)} size={50} />
    </g>
  );
};

/** 24.40 "And that is the last reason I promised you." FOOT: calm open ocean at dusk. */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S09" want="Calm open ocean at dusk, empty horizon, dark grade" search="open ocean dusk horizon" t={t} len={len} />
);

/** 27.16 "It is not about the shark." ANIM: the megalodon swims across dark water; on "shark" (28.32) it turns into a dashed ghost outline and fades. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.16;
  const g = easeOut(clamp((t - ev(28.32, s0)) / 16));
  const x = 380 + t * 14;
  return (
    <Cam t={t} len={len} from={1.04} to={1.1} cx={960} cy={540} dx={-90}>
      <DpOcean t={t} tone="deep" bubbles={26} />
      <DpShark kind="meg" uid="m" x={x} y={540} scale={0.7} t={t} opacity={1 - g} />
      <DpShark kind="meg" uid="g" ghost x={x} y={540} scale={0.7} t={t} opacity={g * 0.85} />
    </Cam>
  );
};

/** 29.15 "It is about the ocean, and about us." ANIM: a wide dusk ocean; on "us" (31.10) one tiny director appears on a small pier at the bottom edge. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 29.15;
  const u = easeOut(clamp((t - ev(31.1, s0)) / 12));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={620}>
      <ShoreSea t={t} y0={600} />
      <rect x={-20} y={900} width={760} height={34} fill="#10181F" stroke={DP.ink} strokeWidth={6} />
      {[80, 360, 640].map((px) => (
        <rect key={px} x={px} y={930} width={26} height={160} fill="#0B1118" stroke={DP.ink} strokeWidth={5} />
      ))}
      <DpDirector x={560} y={900} scale={0.5} t={t} pose="look" opacity={u} />
      <Dust t={t} n={12} seed={9} opacity={0.2} />
      <Vig />
    </Cam>
  );
};

/** 31.76 "We are people who love to keep what amazes us." ANIM: the director holds up the megalodon tooth in a warm spotlight cone. */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={620}>
    <Dark c="#04070D" />
    <defs>
      <linearGradient id="p16Spot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#F5E2B0" stopOpacity={0.5} />
        <stop offset="1" stopColor="#F5E2B0" stopOpacity={0.05} />
      </linearGradient>
    </defs>
    <polygon points="860,-20 1060,-20 1380,1100 540,1100" fill="url(#p16Spot)" style={{ mixBlendMode: 'screen' }} />
    <ellipse cx={960} cy={1000} rx={420} ry={52} fill="#F5E2B0" opacity={0.18} />
    <DpDirector x={960} y={1010} scale={2.3} t={t} pose="hold" tooth />
    <Dust t={t} n={22} seed={11} opacity={0.35} />
    <Vig />
  </Cam>
);

/** 34.95 "We put fossils in halls." FOOT: a museum hall with a big fossil skeleton. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S13" want="Natural history museum hall with a big fossil skeleton, dark moody grade" search="natural history museum fossil hall" t={t} len={len} />
);

/** 36.89 "We put sharks behind glass." FOOT: a big shark passing behind aquarium glass. */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S14" want="A big shark passing behind aquarium glass, visitors in front, dark grade" search="aquarium shark glass visitors" t={t} len={len} />
);

/** 39.29 "Wanting to see something wonderful up close is not a bad thing. It is very human." ANIM: a great white passes in the tank; the small director walks up to the glass and stays there, warm light on him. ONE push-in. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const walk = easeInOut(clamp(t / 78));
  const dx = 420 + walk * 440;
  const near = t > 80;
  const sx = 960 + Math.sin(t / 50) * 520;
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={560}>
      <Dark c="#050A11" />
      <DpTankWindow x={260} y={110} w={1400} h={700} t={t} tone="mid" id="p16s15">
        <DpShark kind="white" uid="w" x={sx} y={540} scale={0.9} t={t} flip={Math.cos(t / 50) < 0} />
      </DpTankWindow>
      <rect x={0} y={880} width={1920} height={200} fill="#0B121B" />
      <ellipse cx={dx} cy={1040} rx={300} ry={36} fill={DP.orange} opacity={0.12} />
      <DpDirector x={dx} y={1050} scale={1.15} t={t} pose={near ? 'look' : 'walk'} />
      <Vig />
    </Cam>
  );
};

/** 44.96 "But some things are wonderful because they are big, wild, and far away." ANIM: the same vast ocean as S08, the megalodon a speck drifting away; ONE slow pull-out, a dip to black at the end. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp(t / len));
  const s = Math.exp(Math.log(0.2) + (Math.log(0.09) - Math.log(0.2)) * k);
  const fade = clamp((t - (len - 14)) / 12);
  return (
    <g>
      <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
        <VastSea t={t} s={s} id="p16s16" />
        <DpShark kind="meg" uid="m" x={960 - t * 6} y={540} scale={0.9} t={t} swim={1} opacity={1 - 0.4 * k} />
      </g>
      <Vig />
      <rect width={1920} height={1080} fill="#000" opacity={fade} />
    </g>
  );
};
