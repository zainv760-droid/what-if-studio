import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpDirector, DpBus, DpEcgLine, DpFootageSlot, DpGarageSide, DpGarageTopDown, DpGauge, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard,
  busBounce, dpWords, garageLoop,
} from '../../engine/dp';
import { Cam, Cap, Dark, Dust, Receipt, Vig, WarmGlow, ev } from './common';

// dp-megalodon-p11 (about 10:53-11:49): warm body idea, the swimming debate, THE BUS IN THE GARAGE again, "This is the part that gets to me."
// 17 shots, one per cut. Word times are in the comments (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2
// at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p11.md. Script words are never changed. No numbers on screen.
// BUS CALLBACK = p01's set and settings: DpGarageTopDown with p = t * 0.0056 (S12 as p01 S10; S14 as p01 S12 with alive + stretch 1 -> 1.6),
// DpGarageSide + DpBus x = busBounce(...).x, y = 880, scale 1.2 (S13 as p01 S11). Walls flash orange on turns (kit does it; side view flashes added here).

const SLUG = 'dp-megalodon-p11';

/** 0.22 "If that is true, it may help explain that giant food bill." ANIM: warm megalodon, a long receipt unrolls ("giant" 2.82 to "bill." 3.71). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const g = easeInOut(clamp((t - 84) / 40));
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={1100} cy={520} dx={60}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={620 + t * 0.5} y={600} scale={0.78} t={t} />
      <WarmGlow x={600 + t * 0.5} y={610} rx={480} ry={170} t={t} k={easeOut(clamp(t / 40))} />
      <Receipt x={1500} y={70} g={g} />
      <Vig />
    </Cam>
  );
};

/** 4.36 "A warm body may burn more fuel." DATA: two fuel gauges, the warm one drains faster (hedge MAY BURN MORE). */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.36;
  const k = easeInOut(clamp((t - ev(4.64, s0)) / 44));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={600}>
      <Dark c="#050B14" />
      <DpGauge x={560} y={640} r={230} value={0.9 - 0.12 * k} label="COOL BODY" t={99} />
      <DpGauge x={1360} y={640} r={230} value={0.9 - 0.62 * k} label="WARM BODY" unit="MAY BURN MORE" t={99} />
      <Vig />
    </Cam>
  );
};

/** 6.87 "But I want to be careful here." ANIM: the director under one light, clipboard in hand. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1.5} to={1.1} cx={900} cy={760}>
    <Dark c="#070C13" />
    <rect x={0} y={880} width={1920} height={200} rx={0} fill="#0F1821" />
    <polygon points="700,0 900,0 1200,880 560,880" fill="#CFEFFF" opacity={0.07} style={{ mixBlendMode: 'screen' }} />
    <DpDirector x={900} y={880} scale={1.5} t={t} pose="stand" clipboard />
    <Vig />
  </Cam>
);

/** 8.58 "That link is an idea, not a proven fact." TEXT. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.58;
  const lines = dpWords('THAT LINK IS AN IDEA, / NOT A PROVEN *FACT.', [ev(8.58, s0), ev(8.83, s0), ev(9.08, s0), ev(9.33, s0), ev(9.58, s0), ev(10.21, s0), ev(10.47, s0), ev(10.73, s0), ev(11.16, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={120} />
    </Cam>
  );
};

/** 11.85 "Now the swimming debate. Great whites need to keep swimming." FOOT + chip GREAT WHITE ("Great" 13.54). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.85;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S05" want="Real great white shark swimming steadily in open water (real footage is right here), dark teal grade" search="great white shark underwater" t={t} len={len} />
      <DpLabelChip x={420} y={820} text="GREAT WHITE" t={t - ev(13.54, s0)} size={46} />
    </g>
  );
};

/** 15.80 "Did megalodon?" ANIM: the megalodon cruises under a big yellow question mark (16.05). */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.8;
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={520}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={1220 - t * 1.4} y={640} scale={0.8} t={t} flip />
      <Cap x={960} y={470} text="?" t={t - ev(16.05, s0)} size={300} />
      <Vig />
    </Cam>
  );
};

/** 17.17 "Scientists still argue about how it swam and how it lived." FOOT. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S07" want="Scientists examining fossils or bones in a lab and talking, dark moody grade" search="paleontologist examining fossil lab" t={t} len={len} />
);

/** 21.33 "We have teeth, some bones, and clever estimates." FOOT. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="Fossil shark teeth and vertebrae in a museum case, slow slide, dark background" search="fossil shark teeth museum case" t={t} len={len} zoom={[1.05, 1.15]} />
);

/** 25.22 "We do not have a living one to watch." ANIM: an EMPTY tank; a dashed ghost of the megalodon flickers in on "living" (26.22) and fades on "watch" (26.94). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.22;
  const a = easeOut(clamp((t - ev(26.22, s0)) / 8));
  const b = easeOut(clamp((t - ev(26.94, s0)) / 14));
  const ghost = 0.45 * a * (1 - b) * (0.75 + 0.25 * Math.sin(t / 2));
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={540}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={110} w={1640} h={780} t={t} tone="mid" id="p11s9">
        <DpShark kind="meg" uid="g" x={960} y={560} scale={0.95} t={t} ghost opacity={ghost} />
      </DpTankWindow>
      <rect x={0} y={920} width={1920} height={160} fill="#0B121B" />
      <Dust t={t} n={20} seed={11} opacity={0.25} />
      <Vig />
    </Cam>
  );
};

/** 27.43 "So we cannot say for sure." TEXT. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.51;
  const lines = dpWords('SO WE CANNOT / SAY FOR *SURE.', [ev(27.51, s0), ev(27.74, s0), ev(27.97, s0), ev(28.35, s0), ev(28.58, s0), ev(28.82, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={130} />
    </Cam>
  );
};

/** 29.50 "But let us say it did need to keep moving." FOOT. */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S11" want="Shark swimming steadily in open blue water, camera follows (never fake megalodon footage), dark teal grade" search="tiger shark swimming open ocean" t={t} len={len} />
);

/** 32.40 "Go back to that bus from the start. A bus in a parking garage, no exit." ANIM+LABEL: p01 S10 exactly: top-down garage, p = t * 0.0056, CITY BUS ("bus" 33.31), NO EXIT ("no" 36.33). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.46;
  const p = t * 0.0056;
  const pos = garageLoop(p);
  const c2 = ev(36.33, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.12}>
      <DpGarageTopDown t={t} p={p} />
      {t >= ev(33.31, s0) && t < c2 ? <DpLabelChip x={960} y={520} tx={pos.x} ty={pos.y} text="CITY BUS" t={t - ev(33.31, s0)} /> : null}
      {t >= c2 ? <DpLabelChip x={960} y={520} tx={pos.x} ty={pos.y} text="NO EXIT" t={t - c2} accent /> : null}
    </Cam>
  );
};

/** orange flash on the two garage walls (side view) when the bus / shark bumps. */
const WallFlash: React.FC<{ bump: number; x: number }> = ({ bump, x }) => (
  <rect x={x} y={170} width={110} height={720} fill="none" stroke={DP.orange} strokeWidth={10} opacity={0.15 + 0.7 * bump} />
);

/** 37.30 "Wall. Turn. Wall. Turn." ANIM: p01 S11's side-view garage, bus wall to wall. Period 80 (p01 used 110) so the hits land on "Wall." 37.37 and 38.71; the bus slows and turns on "Turn.". */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const b = busBounce(t + 38, 80);
  return (
    <Cam t={t} len={len} from={1.04} to={1.1} dx={-50}>
      <DpGarageSide t={t}>
        <WallFlash bump={b.bump && b.x < 960 ? 1 : 0} x={-20} />
        <WallFlash bump={b.bump && b.x >= 960 ? 1 : 0} x={1830} />
        <DpBus x={b.x} y={880} flip={b.flip} t={t} scale={1.2} />
      </DpGarageSide>
    </Cam>
  );
};

/** 40.10 "Now make it alive. A body built to cover distance, with nowhere to go." ANIM+DATA: p01 S12 exactly (eyes + teeth on "alive" 40.85, stretch from "body"), plus a thin cyan heartbeat under it. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.18;
  const p = 1.14 + t * 0.0056;
  const alive = t >= ev(40.85, s0);
  const stretch = 1 + 0.6 * easeInOut(clamp((t - ev(41.68, s0)) / 60));
  const ek = easeOut(clamp((t - ev(40.85, s0)) / 14));
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <DpGarageTopDown t={t} p={p} alive={alive} stretch={stretch} />
      <g opacity={ek}>
        <rect x={340} y={934} width={1240} height={120} rx={20} fill="#04101C" opacity={0.7} />
        <DpEcgLine x={380} y={994} w={1160} h={44} t={t} bpm={66} />
      </g>
    </Cam>
  );
};

/** 45.03 "If megalodon needed to keep moving," ANIM: the megalodon swims its tank, reaches the glass, turns, comes back. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const b = busBounce(t, 90, 640, 1200);
  return (
    <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={540}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={110} w={1640} h={780} t={t} tone="mid" id="p11s15">
        <DpShark kind="meg" uid="m" x={b.x} y={580} scale={0.7} t={t} flip={b.flip} />
      </DpTankWindow>
      <rect x={0} y={920} width={1920} height={160} fill="#0B121B" />
      <Vig />
    </Cam>
  );
};

/** 47.77 "a tank could feel like that garage. Every few seconds, another wall." ANIM: the side-view garage with the megalodon in it, wall to wall, walls flash orange on every turn. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const b = busBounce(t, 110, 330, 1560);
  return (
    <Cam t={t} len={len} from={1.04} to={1.1} dx={-50}>
      <DpGarageSide t={t}>
        <WallFlash bump={b.bump && b.x < 960 ? 1 : 0} x={-20} />
        <WallFlash bump={b.bump && b.x >= 960 ? 1 : 0} x={1830} />
        <DpShark kind="meg" uid="m" x={b.x} y={560} scale={0.45} t={t} flip={b.flip} />
      </DpGarageSide>
    </Cam>
  );
};

/** 52.77 "I will be honest. This is the part that gets to me." DATA: a big steady cyan heartbeat over a faint ghost megalodon, slow push-in. */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={540}>
    <Dark c="#04080F" />
    <DpShark kind="meg" uid="g" x={900} y={560} scale={0.9} t={t} ghost opacity={0.22} />
    <DpEcgLine x={210} y={560} w={1500} h={200} t={t} bpm={58} />
    <Vig />
  </Cam>
);
