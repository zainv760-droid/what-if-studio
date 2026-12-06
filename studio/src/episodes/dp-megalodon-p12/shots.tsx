import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DpDirector, DpFootageSlot, DpLabelChip, DpOcean, DpRays, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { Boss, Bulb, Cam, Cap, Check, Crane, Dark, Dust, Fish, PumpIcon, TankIcon, TrayIcon, Vig, ev } from './common';

// dp-megalodon-p12 (about 11:49-12:38): the twist (size either way), "the tank is out", the boss's new idea, catching it, Monterey young great whites.
// 16 shots, one per cut. Word times are in the comments (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2
// at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p12.md. Script words are never changed.
// Numbers on screen: 15 METERS only (script: "Fifteen meters"). Hedge kept: MY GUESS: A BIG PROJECT.

const SLUG = 'dp-megalodon-p12';

/** 0.23 "And here is the twist." ANIM: the megalodon glides into the tank window and slowly fills the glass. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const x = lerp(2300, 980, easeOut(clamp(t / 48)));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={540}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={110} w={1640} h={780} t={t} tone="mid" id="p12s1">
        <DpShark kind="meg" uid="m" x={x} y={560} scale={1.15} t={t} flip />
      </DpTankWindow>
      <rect x={0} y={920} width={1920} height={160} fill="#0B121B" />
      <Vig />
    </Cam>
  );
};

/** 2.16 "Even if it did not need to keep swimming, it still had a body that big." ANIM: floats almost still; nose and tail both touch the glass. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.16;
  const press = easeOut(clamp((t - ev(6.0, s0)) / 8)); // "big." 6.21
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={540}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={110} w={1640} h={780} t={t} tone="mid" id="p12s2">
        <DpShark kind="meg" uid="m" x={960 + press * 6} y={560} scale={1.95} t={t} swim={0.35} />
      </DpTankWindow>
      <rect x={0} y={920} width={1920} height={160} fill="#0B121B" />
      <rect x={140} y={110} width={1640} height={780} fill="none" stroke={DP.orange} strokeWidth={10} opacity={0.5 * press} />
      <Vig />
    </Cam>
  );
};

/** 6.83 "Fifteen meters is a lot of animal to turn around." ANIM+LABEL: the megalodon tries to turn in a small tank and scrapes the glass; chip 15 METERS (6.83). */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 6.83;
  const a = easeInOut(clamp((t - 26) / 40));
  const b = easeInOut(clamp((t - 78) / 30));
  const rot = -36 * a + 36 * b;
  const hit = Math.max(0, Math.sin(clamp((t - 56) / 20) * Math.PI)) + Math.max(0, Math.sin(clamp((t - 84) / 14) * Math.PI)) * 0.6;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={560}>
      <Dark c="#050A11" />
      <DpTankWindow x={400} y={250} w={1120} h={600} t={t} tone="mid" id="p12s3">
        <DpShark kind="meg" uid="m" x={960} y={570} scale={1.7} t={t} rot={rot} swim={0.5} />
      </DpTankWindow>
      <rect x={386} y={236} width={1148} height={628} fill="none" stroke={DP.orange} strokeWidth={12} opacity={0.7 * hit} />
      <rect x={0} y={900} width={1920} height={180} fill="#0B121B" />
      <DpLabelChip x={960} y={150} tx={960} ty={560} text="15 METERS" t={t - ev(6.83, s0)} size={52} accent />
      <Vig />
    </Cam>
  );
};

/** 10.24 "A tank with walls is a problem either way." FOOT: aquarium glass wall, visitors tiny. */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S04" want="Giant aquarium glass wall, visitors tiny in front, dark grade" search="giant aquarium tank wall visitors" t={t} len={len} />
);

/** 13.21 "So the tank is out. Fine." TEXT (SO .. out. 14.17, Fine. 14.87). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 13.21;
  const lines = dpWords('SO THE TANK IS *OUT. / FINE.', [ev(13.21, s0), ev(13.45, s0), ev(13.69, s0), ev(13.93, s0), ev(14.17, s0), ev(14.87, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={150} />
    </Cam>
  );
};

/** 15.78 "Your boss is not done. Your boss has a new idea." ANIM: dark office, the big boss behind the director; a bulb lights over the boss on "idea." (18.69). */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.78;
  const k = easeOut(clamp((t - ev(18.69, s0)) / 8));
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={1100} cy={480}>
      <Dark c="#070C13" />
      <rect x={0} y={880} width={1920} height={200} fill="#0F1821" />
      <rect x={1180} y={140} width={420} height={420} fill="#0B1620" stroke={DP.ink} strokeWidth={8} />
      <polygon points="1180,140 1600,140 1500,560 1280,560" fill="#CFEFFF" opacity={0.05} style={{ mixBlendMode: 'screen' }} />
      <Boss x={1300} y={900} scale={0.92} t={t} />
      <DpDirector x={640} y={900} scale={1.3} t={t} pose="stand" clipboard />
      <Bulb x={1300} y={130 + (1 - k) * 8} k={k} size={0.8} />
      <Dust t={t} n={14} seed={3} opacity={0.2} />
      <Vig />
    </Cam>
  );
};

/** 19.53 "Okay, say you solved the tank, the food, and the noise." ANIM+ICON: tank / fish tray / pump, a check lands on each (tank 21.55, food 22.28, noise 23.36). */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 19.53;
  const k1 = easeOut(clamp((t - ev(21.55, s0)) / 10));
  const k2 = easeOut(clamp((t - ev(22.28, s0)) / 10));
  const k3 = easeOut(clamp((t - ev(23.36, s0)) / 10));
  const pop = (k: number) => 1 + 0.08 * Math.sin(k * Math.PI);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <Dark c="#050A12" />
      <rect x={0} y={760} width={1920} height={320} fill="#0A121C" />
      <g transform={`translate(0 0)`}>
        <TankIcon x={420} y={520} s={1.45 * pop(k1)} t={t} />
        <Check x={560} y={380} k={k1} />
        <TrayIcon x={960} y={540} s={1.45 * pop(k2)} />
        <Check x={1100} y={380} k={k2} />
        <PumpIcon x={1500} y={520} s={1.4 * pop(k3)} t={t} />
        <Check x={1640} y={380} k={k3} />
      </g>
      <Vig />
    </Cam>
  );
};

/** 24.06 "Now you have to catch it." FOOT: fishing boat or harbour crane at sea. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="Fishing boat hauling nets or a harbour crane over water, dark teal grade" search="fishing trawler hauling net" t={t} len={len} />
);

/** 25.85 "Remember, this is pure imagination, so just play along." TEXT (Remember 25.85 ... along. 29.60). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.85;
  const lines = dpWords('REMEMBER, THIS IS PURE *IMAGINATION, / SO JUST PLAY ALONG.', [
    ev(25.85, s0), ev(26.8, s0), ev(27.06, s0), ev(27.32, s0), ev(27.59, s0), ev(28.87, s0), ev(29.11, s0), ev(29.36, s0), ev(29.6, s0),
  ]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={104} />
    </Cam>
  );
};

/** 30.42 "You do not need a fishing line." ANIM: a tiny rod and a thin line beside the huge megalodon; an orange X stamps over the rod on "line." (31.66). */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.42;
  const x = easeOut(clamp((t - ev(31.66, s0)) / 6));
  const sway = Math.sin(t / 9) * 6;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={900} cy={560}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={1330} y={620} scale={1.15} t={t} flip />
      {/* the rod, line and hook */}
      <g strokeLinecap="round" strokeLinejoin="round">
        <path d="M 250 880 C 340 700 470 520 700 330" fill="none" stroke={DP.ink} strokeWidth={22} />
        <path d="M 250 880 C 340 700 470 520 700 330" fill="none" stroke="#B87423" strokeWidth={10} />
        <path d={`M 700 330 C ${760 + sway} 420 ${800 + sway} 520 ${780 + sway * 1.5} 700`} fill="none" stroke={DP.white} strokeWidth={3} opacity={0.9} />
        <path d={`M ${780 + sway * 1.5} 700 q 0 36 -18 40 q -16 -4 -6 -22`} fill="none" stroke={DP.white} strokeWidth={5} />
      </g>
      <g opacity={x} transform={`translate(470 610) scale(${0.6 + 0.4 * x})`}>
        <line x1={-130} y1={-130} x2={130} y2={130} stroke={DP.ink} strokeWidth={46} strokeLinecap="round" />
        <line x1={130} y1={-130} x2={-130} y2={130} stroke={DP.ink} strokeWidth={46} strokeLinecap="round" />
        <line x1={-130} y1={-130} x2={130} y2={130} stroke={DP.orange} strokeWidth={26} strokeLinecap="round" />
        <line x1={130} y1={-130} x2={-130} y2={130} stroke={DP.orange} strokeWidth={26} strokeLinecap="round" />
      </g>
      <Vig />
    </Cam>
  );
};

/** 32.29 "You need a crane, and a miracle." ANIM+LABEL: a harbour crane lowers its hook over a ghost megalodon; light rays open on "miracle." (33.99); chip CRANE (32.95). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.29;
  const hook = easeInOut(clamp((t - 6) / 60));
  const lift = easeInOut(clamp((t - ev(33.58, s0)) / 40));
  const m = easeOut(clamp((t - ev(33.99, s0)) / 16));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={900} cy={560} dy={-30}>
      <DpOcean t={t} tone="surface" floor={false} rays={false} />
      <rect x={0} y={760} width={700} height={320} fill="#0C151F" />
      <rect x={0} y={750} width={700} height={20} fill="#2B3540" />
      <g style={{ mixBlendMode: 'screen' }} opacity={m}>
        <DpRays t={t} n={6} o={0.55} />
      </g>
      <Crane x={300} y={760} scale={0.7} hook={Math.max(0, hook - 0.15 * lift)}>
        <g stroke={DP.white} strokeWidth={5} opacity={0.8}><line x1={0} y1={40} x2={-150} y2={120} /><line x1={0} y1={40} x2={150} y2={120} /></g>
        <DpShark kind="meg" uid="g" x={0} y={170} scale={0.5} t={t} ghost opacity={0.4 + 0.5 * m} rot={-4} />
      </Crane>
      <DpLabelChip x={560} y={220} tx={320} ty={330} text="CRANE" t={t - ev(32.95, s0)} size={46} />
      <Vig />
    </Cam>
  );
};

/** 35.11 "Let us use what we know. The closest case is the great white." FOOT + chip GREAT WHITE (38.18). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.11;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S12" want="Real great white shark swimming steadily in open water, dark teal grade" search="great white shark underwater" t={t} len={len} />
      <DpLabelChip x={420} y={820} text="GREAT WHITE" t={t - ev(38.18, s0)} size={46} />
    </g>
  );
};

/** 39.12 "Those young sharks at Monterey Bay had to be brought in" FOOT + chip MONTEREY BAY (40.05). */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 39.12;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S13" want="California coast bay at dusk, waves on rocks (Monterey Bay stand-in, never fake footage), dark teal grade" search="monterey bay california coast" t={t} len={len} />
      <DpLabelChip x={440} y={820} text="MONTEREY BAY" sub="CALIFORNIA" t={t - ev(40.05, s0)} size={46} />
    </g>
  );
};

/** 41.98 "before they were kept for months and released." ANIM: a young great white in the tank; on "released." (43.76) the gate opens and it swims out into open water. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 41.98;
  const out = easeInOut(clamp((t - ev(43.76, s0)) / 70));
  const gate = easeInOut(clamp((t - ev(43.4, s0)) / 24));
  const wx = 100;
  const ww = 1000;
  const sx = lerp(520 + Math.sin(t / 30) * 40, 1500, out);
  const inside = sx < wx + ww + 60;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={1000} cy={540} dx={160}>
      <DpOcean t={t} tone="surface" />
      <DpTankWindow x={wx} y={200} w={ww} h={620} t={t} tone="mid" id="p12s14" glare={0.1}>
        <DpShark kind="white" uid="y" x={(sx - wx) / (ww / 1920) } y={560} scale={0.8} t={t} />
      </DpTankWindow>
      <rect x={wx + ww - 6} y={200 - 220 * gate} width={24} height={620} fill="#9FB3C0" stroke={DP.ink} strokeWidth={6} />
      {!inside ? <DpShark kind="white" uid="y2" x={sx} y={510} scale={0.3} t={t} /> : null}
      <Vig />
    </Cam>
  );
};

/** 44.78 "I would guess even that was a big project," ANIM: the director studies a rough plan sketch of a boat, ropes and a net; caption MY GUESS: A BIG PROJECT (big 46.34). */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.78;
  const d = easeInOut(clamp(t / 60));
  const dash = (n: number) => ({ strokeDasharray: n, strokeDashoffset: n * (1 - d) });
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={1000} cy={500}>
      <Dark c="#070C13" />
      <rect x={0} y={900} width={1920} height={180} fill="#0F1821" />
      <g>
        <rect x={720} y={120} width={1100} height={640} rx={10} fill="#0A1A2A" stroke="#9FD8EA" strokeOpacity={0.5} strokeWidth={6} />
        {Array.from({ length: 10 }, (_, i) => <line key={i} x1={720 + i * 110} y1={120} x2={720 + i * 110} y2={760} stroke="#9FD8EA" strokeOpacity={0.12} strokeWidth={2} />)}
        {Array.from({ length: 6 }, (_, i) => <line key={i} x1={720} y1={120 + i * 107} x2={1820} y2={120 + i * 107} stroke="#9FD8EA" strokeOpacity={0.12} strokeWidth={2} />)}
        <g fill="none" stroke={DP.white} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={0.9}>
          {/* waves */}
          <path d="M 740 560 q 40 -24 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0" {...dash(1100)} opacity={0.5} />
          {/* boat with a crane arm */}
          <path d="M 800 540 L 1010 540 L 970 600 L 840 600 Z" {...dash(520)} />
          <path d="M 860 540 L 860 470 L 930 470 L 930 540" {...dash(300)} />
          <path d="M 960 540 L 960 380 L 1120 380" {...dash(420)} />
          <path d="M 1120 380 L 1120 520" {...dash(160)} strokeDasharray="10 10" />
          {/* the net / sling */}
          <path d="M 1070 520 L 1170 520 L 1150 590 L 1090 590 Z" {...dash(340)} />
          <path d="M 1100 520 L 1110 590 M 1140 520 L 1130 590 M 1080 555 L 1160 555" {...dash(200)} />
          {/* arrow to the tank */}
          <path d="M 1210 560 L 1420 560 M 1390 535 L 1420 560 L 1390 585" {...dash(280)} />
          {/* the tank */}
          <path d="M 1470 360 L 1750 360 L 1750 600 L 1470 600 Z" {...dash(1000)} />
          <path d="M 1490 420 q 30 -22 60 0 t 60 0 t 60 0 t 60 0" {...dash(300)} opacity={0.6} />
        </g>
      </g>
      <DpDirector x={420} y={900} scale={1.35} t={t} pose="look" clipboard />
      <Cap x={1270} y={880} text="MY GUESS: A BIG PROJECT" t={t - ev(46.14, s0)} size={62} />
      <Vig />
    </Cam>
  );
};

/** 47.25 "and those sharks were young." ANIM+LABEL: a small young great white in front of a faint ghost megalodon the size of the frame; chip YOUNG GREAT WHITE (sharks 47.82). */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.25;
  return (
    <Cam t={t} len={len} from={1.22} to={1} cx={900} cy={560}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="g" x={1000} y={520} scale={1.7} t={t} ghost opacity={0.5} flip />
      <DpShark kind="white" uid="y" x={760 + t * 0.6} y={660} scale={0.3} t={t + 20} />
      <DpLabelChip x={560} y={330} tx={780} ty={640} text="YOUNG GREAT WHITE" t={t - ev(47.82, s0)} size={44} />
      <Vig />
    </Cam>
  );
};
