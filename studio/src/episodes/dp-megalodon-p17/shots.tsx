import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpAquariumHallway, DpBus, DpDirector, DpFootageSlot, DpGarageSide, DpGarageTopDown, DpLabelChip, DpOcean, DpPovFrame, DpShark, DpTextCard, busBounce, dpWords,
} from '../../engine/dp';
import { NicoleMap, nicolePos } from '../dp-megalodon-p06/common';
import { BedPov, Cam, Dark, Dust, FingersPov, RoadToShore, SpeechBubble, TankWallTop, VastSea, Vig, ev } from './common';

// dp-megalodon-p17 (about 16:32-17:36, the LAST part): shark movies through our fingers, the tooth in your hand, Nicole again, the bus in the garage
// vs open water, the climax card, the sign-off and the comment CTA. 20 shots, one per cut.
// Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its
// first word (S01 starts at frame 0). Shot list: channels/danger-professor/parts/dp-megalodon-p17.md. Script words are never changed.
// Numbers on screen: ROUGHLY 20,000 KM and 9 MONTHS only (Nicole, the script's own words). Hedges: "wants to meet the biggest shark ever" is only a wish (diver POV).
// Callbacks: NicoleMap is IMPORTED from ../dp-megalodon-p06/common (not copied); the bus-in-garage set is exactly the "p01 notes" set (p01 S10-S12).

const SLUG = 'dp-megalodon-p17';

/** 0.26 "A lot of us grew up on shark movies." FOOT: dark water at night, a fin-like shape far off (modern stand-in, no film clip). */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S01" want="Dark open water at night, a fin-like shape far off, shark-movie mood, dark grade" search="dark ocean surface night" t={t} len={len} />
);

/** 2.78 "We watched through our fingers," ANIM: POV, two hands over the face, blue light flickers through the slits, a dim fin passes. PUSH_FAST slow. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.18} cx={960} cy={560}>
    <FingersPov t={t} />
  </Cam>
);

/** 4.78 "sure something huge was waiting just past the end of the bed." ANIM: under the blanket, past the footboard a huge dim shape slowly rises. ONE push-in. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={640}>
    <BedPov t={t} rise={easeInOut(clamp(t / len))} />
  </Cam>
);

/** 8.85 "I think part of us never grew out of that." FOOT: a grown-up face lit by a screen in a dark room. */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S04" want="A grown-up face lit blue by a screen in a dark room, TV glow, no brand, dark grade" search="watching tv dark room glow" t={t} len={len} />
);

/** 11.68 "Part of us still wants to meet the biggest shark ever." ANIM: diver-mask POV, a huge megalodon comes out of the dark toward the viewer; PUSH_FAST on "biggest" (13.67). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.68;
  const k = easeInOut(clamp((t - 4) / (len - 10)));
  const fast = easeOut(clamp((t - ev(13.67, s0)) / 14)) * 0.12;
  const s = 1 + 0.06 * k + fast;
  const sc = 0.28 + 0.85 * k;
  return (
    <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
      <DpPovFrame t={t} kind="mask">
        <DpOcean t={t} tone="deep" bubbles={24} />
        <DpShark kind="meg" uid="m" flip x={1500 - 560 * k} y={520} scale={sc} t={t} swim={0.8} />
      </DpPovFrame>
      <Vig />
    </g>
  );
};

/** 15.18 "Here is my honest reaction. I find it wild that a tooth in your hand can make you feel that small." ANIM+LABEL: ONE PULL_OUT from the tooth in the raised hand to a tiny director under a huge dashed ghost megalodon; chip MEGALODON TOOTH on "tooth" (18.64). */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.18;
  const k = easeInOut(clamp((t - 30) / (len - 40)));
  const s = Math.exp(Math.log(3.4) + (Math.log(0.62) - Math.log(3.4)) * k);
  const D = { x: 960, y: 930, sc: 1.5 };
  // the tooth in the raised hand (arm space (0,120) rotated -120 degrees, see DpDirector)
  const T = { x: D.x + 103.9 * D.sc, y: D.y + (-190 - 60) * D.sc };
  const F = { x: T.x + (960 - T.x) * k, y: T.y + (580 - T.y) * k };
  const scr = { x: 960 + s * (T.x - F.x), y: 540 + s * (T.y - F.y) };
  const ghost = 0.7 * easeOut(clamp((k - 0.3) / 0.5));
  return (
    <g>
      <g transform={`translate(960 540) scale(${s}) translate(${-F.x} ${-F.y})`}>
        <Dark c="#04070D" />
        <defs>
          <linearGradient id="p17Spot" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#F5E2B0" stopOpacity={0.5} />
            <stop offset="1" stopColor="#F5E2B0" stopOpacity={0.05} />
          </linearGradient>
        </defs>
        <polygon points="860,-200 1060,-200 1500,1100 420,1100" fill="url(#p17Spot)" style={{ mixBlendMode: 'screen' }} />
        <ellipse cx={960} cy={1030} rx={440} ry={52} fill="#F5E2B0" opacity={0.18} />
        <DpShark kind="meg" uid="g" ghost x={960} y={430} scale={1.7} t={t} opacity={ghost} swim={0.5} />
        <DpDirector x={D.x} y={D.y} scale={D.sc} t={t} pose="hold" tooth />
        <Dust t={t} n={20} seed={17} opacity={0.3} />
      </g>
      <Vig />
      {t >= ev(18.64, s0) ? <DpLabelChip x={560} y={190} tx={scr.x} ty={scr.y} text="MEGALODON TOOTH" t={t - ev(18.64, s0)} size={46} accent /> : null}
    </g>
  );
};

/** 21.48 "And that brings me back to Nicole." DATA: the shared NicoleMap (imported), route not drawn yet; chip NICOLE on "Nicole" (22.78). */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.48;
  const p = 0.002;
  const dot = nicolePos(p);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={600}>
      <NicoleMap t={t} p={p} />
      {t >= ev(22.78, s0) ? <DpLabelChip x={760} y={250} tx={dot.x} ty={dot.y - 16} text="NICOLE" sub="GREAT WHITE" t={t - ev(22.78, s0)} size={58} accent /> : null}
      <Vig />
    </Cam>
  );
};

/** 23.79 "A great white who swam roughly twenty thousand kilometers in nine months, out and back." DATA: out leg draws 24.88-28.3 s, the dot rests in Australia on "nine months", the return leg draws on "out and back" 28.6-29.9 s; chips ROUGHLY 20,000 KM (25.15) then 9 MONTHS (27.53). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 23.79;
  const a = ev(24.88, s0);
  const oEnd = ev(28.3, s0);
  const bA = ev(28.6, s0);
  const bB = len - 3;
  const p = t <= oEnd ? 0.5 * clamp((t - a) / (oEnd - a)) : 0.5 + 0.5 * clamp((t - bA) / (bB - bA));
  const c1 = ev(25.15, s0);
  const c2 = ev(27.53, s0);
  return (
    <Cam t={t} len={len} from={1.04} to={1.12} cx={960} cy={600}>
      <NicoleMap t={t} p={Math.max(0.002, p)} />
      {t >= c1 && t < c2 ? <DpLabelChip x={960} y={900} text="ROUGHLY 20,000 KM" t={t - c1} size={56} /> : null}
      {t >= c2 ? <DpLabelChip x={960} y={900} text="9 MONTHS" t={t - c2} size={56} /> : null}
      <Vig />
    </Cam>
  );
};

/** 29.95 "Nobody built her a road." ANIM: the same map, the whole route; a grey road comes in from the left and ENDS at the coast with a barrier on "road" (31.11); the cyan route goes on over the water. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 29.95;
  return (
    <Cam t={t} len={len} from={1.04} to={1.14} cx={480} cy={640}>
      <NicoleMap t={t} p={1} />
      <RoadToShore p={(t - 2) / 34} b={(t - ev(31.11, s0)) / 8} />
      <Vig />
    </Cam>
  );
};

/** 31.67 "She had the whole ocean, and she used it." FOOT: a real great white swimming steadily in open blue water. */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S10" want="A real great white shark swimming steadily in open blue water, camera follows (never fake megalodon footage), dark teal grade" search="great white shark swimming open ocean" t={t} len={len} />
);

/** 34.65 "Now go back to the bus in the parking garage." ANIM: p01 S10 exactly: top-down garage, p = t * 0.0056, the city bus circling. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const p = t * 0.0056;
  return (
    <Cam t={t} len={len} from={1} to={1.12}>
      <DpGarageTopDown t={t} p={p} />
    </Cam>
  );
};

/** orange flash on the two garage walls (side view) when the bus bumps (same look as p11 S13). */
const WallFlash: React.FC<{ bump: number; x: number }> = ({ bump, x }) => (
  <rect x={x} y={170} width={110} height={720} fill="none" stroke={DP.orange} strokeWidth={10} opacity={0.15 + 0.7 * bump} />
);

/** 37.39 "The wall. The turn. The wall." ANIM: p01 S11's side-view garage, bus wall to wall, period 110 (as p01). +99 is only a phase so the hits land on "wall" 37.68 (t 11) and "wall" 39.70 (t 71, hit window ends t 70). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const b = busBounce(t + 99, 110);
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

/** 40.45 "That is the picture I cannot shake." ANIM: p01 S12: top-down garage, the bus is alive (eyes + teeth) and stretches to 1.6x. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const p = 1.14 + t * 0.0056;
  const alive = t >= 8;
  const stretch = 1 + 0.6 * easeInOut(clamp((t - 14) / 46));
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <DpGarageTopDown t={t} p={p} alive={alive} stretch={stretch} />
    </Cam>
  );
};

/** 42.92 "Now picture the other one." FOOT: deep blue water with sun rays, no animal (the garage dissolves into water). */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S14" want="Deep blue water with sun rays, slowly rising light, no animal, dark grade" search="underwater sun rays deep blue" t={t} len={len} />
);

/** 44.81 "The same kind of animal, far from any wall. Just water in every direction." ANIM: ONE continuous PULL_OUT. The megalodon swims away from a glass wall (it fades by "wall" 47.41), the camera pulls out and slowly turns over the vast sea of p16 until the shark is a speck and there is only water in every direction. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.81;
  const k = easeInOut(clamp((t - 8) / (len - 24)));
  const s = Math.exp(Math.log(1) + (Math.log(0.1) - Math.log(1)) * k);
  const rot = 28 * easeInOut(clamp((t - 60) / (len - 70)));
  const fx = 700 + 260 * k;
  const wallOp = 1 - clamp((t - (ev(47.41, s0) - 16)) / 22);
  const flash = clamp(1 - t / 16);
  return (
    <g>
      <g transform={`translate(960 540) rotate(${rot}) scale(${s}) translate(${-fx} -540)`}>
        <VastSea t={t} s={s} id="p17s15" />
        <TankWallTop s={s} opacity={wallOp} flash={flash} />
        <DpShark kind="meg" uid="m" x={420 + t * 4.6} y={540} scale={0.9} t={t} swim={1.1} />
      </g>
      <Vig />
    </g>
  );
};

/** 50.21 "Some animals do not need a bigger tank. They need a bigger ocean." TEXT: THE climax card. Words land on the voice; OCEAN (53.75) is orange and the card then HOLDS. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.21;
  const at = [50.21, 50.43, 50.93, 51.15, 51.37, 51.59, 51.81, 52.17, 52.78, 52.99, 53.2, 53.41, 53.75].map((sec) => ev(sec, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpTextCard t={t} bg="black" lines={dpWords('SOME ANIMALS DO NOT NEED A BIGGER TANK. / THEY NEED A BIGGER *OCEAN.', at)} size={150} />
    </Cam>
  );
};

/** 54.57 "This has been the Danger Professor." ANIM+LABEL: the aquarium hallway (as p01 / p16), the small director walks toward the glass, the megalodon behind it; chip DANGER PROFESSOR on "Danger" (55.49). PUSH_IN. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 54.57;
  const k = clamp(t / len);
  const sc = 1.1 - 0.3 * k;
  const y = 1060 - 70 * k;
  return (
    <g>
      <DpAquariumHallway t={t} push={0.7 * k}>
        <DpShark kind="meg" uid="m" x={960} y={520} scale={0.8} t={t} />
      </DpAquariumHallway>
      <DpDirector x={800} y={y} scale={sc} t={t} pose="walk" />
      {t >= ev(55.49, s0) ? <DpLabelChip x={1380} y={250} tx={800} ty={y - 250 * sc} text="DANGER PROFESSOR" t={t - ev(55.49, s0)} size={46} accent /> : null}
    </g>
  );
};

/** 56.73 "Stay curious, and keep your hands out of the tank." FOOT: a hand on aquarium glass with a big shark behind, the hand lifts away on "hands out of the tank". */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S18" want="A hand on aquarium glass with a big shark gliding behind, the hand lifts away, dark grade" search="hand on aquarium glass shark" t={t} len={len} />
);

/** 60.07 "Now tell me in the comments." ICON: a speech bubble, orange dots light up on "comments" (61.09). No app UI. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 60.07;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={500}>
      <Dark c="#03060B" />
      <SpeechBubble x={960} y={500} s={1.3} t={t} dotsAt={ev(61.09, s0)} />
      <Dust t={t} n={14} seed={19} opacity={0.2} />
      <Vig />
    </Cam>
  );
};

/** 61.83 "Which prehistoric animal should I hand to the director next?" TEXT: the CTA card (DP style). NEXT? is orange; the card holds, then a short dip to black ends the video. */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.83;
  const at = [61.83, 62.04, 62.66, 63.15, 63.37, 63.59, 63.8, 64.02, 64.23, 64.72].map((sec) => ev(sec, s0));
  const fade = clamp((t - (len - 14)) / 12);
  return (
    <g>
      <Cam t={t} len={len} from={1} to={1.06}>
        <DpTextCard t={t} bg="black" lines={dpWords('WHICH PREHISTORIC ANIMAL / SHOULD I HAND TO THE DIRECTOR *NEXT?', at)} size={150} />
      </Cam>
      <rect width={1920} height={1080} fill="#000" opacity={fade} />
    </g>
  );
};
