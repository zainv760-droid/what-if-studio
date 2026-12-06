import React from 'react';
import { ShotProps } from '../../engine/episode';
import { backOut, clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpFootageSlot, DpGauge, DpIcon, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { CableRun, Cam, Cap, Dark, Dust, Fish, LibraryConcert, Phone, Pump, PumpRoom, Rings, Thermo, Vig, WarmGlow, ev, twPt } from './common';

// dp-megalodon-p10 (about 9:54-10:53): "A shark cannot mute a pump", the fixes, "more of everything", library vs rock concert, "Was your shark warm?".
// 18 shots, one per cut. Word times are in the comments (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2
// at its first word. ev(sec, shotStartSec) = local frame of a voice moment. Shot list: channels/danger-professor/parts/dp-megalodon-p10.md.
// Look: STYLE.md. Script words are never changed. Hedges stay hedged: rings only get thinner (never gone), ONE STUDY SUGGESTS / MAY HAVE BEEN WARMER.

const SLUG = 'dp-megalodon-p10';

/** 0.42 "So here is the picture. A hunter with a very sensitive sense," ANIM: the megalodon, sense rings from its snout that grow on "sensitive" (3.91). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const sens = easeOut(clamp((t - 117) / 26));
  const sx = 560 + t * 0.7;
  return (
    <Cam t={t} len={len} from={1} to={1.16} cx={1000} cy={540}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={sx} y={560} scale={0.82} t={t} />
      <Rings x={sx + 410} y={560} t={t} n={5} period={50} maxR={560} amp={0.1 + 0.55 * sens} sw={4} />
      <Vig />
    </Cam>
  );
};

/** 5.05 "living inside the loudest electrical room it could imagine." FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Loud industrial pump room: big pumps, pipes, humming machinery, dark moody grade" search="industrial pump room machinery" t={t} len={len} />
);

/** 9.15 "You can mute your phone." ICON: the phone; the switch flips on "mute" (9.61) and the bell is cut. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.15;
  const m = clamp((t - ev(9.61, s0)) / 14);
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#060A10" />
      <circle cx={960} cy={540} r={380} fill={DP.cyan} opacity={0.05} />
      <Phone x={960} y={540} t={t} mute={m} scale={1.25} />
      <Dust t={t} n={26} seed={3} opacity={0.35} />
      <Vig />
    </Cam>
  );
};

/** 10.81 "A shark cannot mute a pump." ANIM: a big pump rolls orange noise rings across the tank glass; they stay on. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 10.81;
  const k = easeOut(clamp((t - ev(12.17, s0)) / 20));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={600}>
      <PumpRoom t={t} lights={0.45}>
        <DpTankWindow x={1000} y={240} w={800} h={520} t={t} tone="mid" id="p10s4">
          <DpShark kind="meg" uid="m" x={900 + t * 0.8} y={560} scale={0.62} t={t} />
        </DpTankWindow>
        <Pump x={470} y={900} scale={1.55} t={t} hum={1 + 0.8 * k} />
      </PumpRoom>
      <Rings x={560} y={720} t={t} n={5} period={44} maxR={1100} color={DP.orange} amp={0.28 + 0.4 * k} sw={5} />
      <Vig />
    </Cam>
  );
};

/** 13.67 "Maybe you can fix it." FOOT. */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S05" want="Engineer inspecting a machine or holding plans, hands on equipment, dark moody grade" search="engineer inspecting machinery" t={t} len={len} />
);

/** 15.25 "Cover the cables. Move the pumps far away." ANIM: sleeve over the cables ("Cover" 15.25), pumps slide far away ("Move" 16.41); the rings get thinner. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.25;
  const cover = easeOut(clamp((t - ev(15.8, s0) + 8) / 30));
  const mv = easeInOut(clamp((t - ev(16.41, s0)) / 46));
  const p1 = { x: 900 + 800 * mv, y: 880 - 160 * mv, s: 1.2 - 0.75 * mv };
  const p2 = { x: 1300 + 520 * mv, y: 880 - 180 * mv, s: 1.0 - 0.65 * mv };
  const amp = 0.5 - 0.3 * mv;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={800} cy={560} dx={-60}>
      <PumpRoom t={t} lights={0.5}>
        <CableRun y={520} t={t} cover={cover} />
        <DpTankWindow x={120} y={300} w={720} h={470} t={t} tone="mid" id="p10s6">
          <DpShark kind="meg" uid="m" x={960 - t * 0.6} y={560} scale={0.62} t={t} flip />
        </DpTankWindow>
        <Pump x={p2.x} y={p2.y} scale={p2.s} t={t} hum={1 - 0.4 * mv} />
        <Pump x={p1.x} y={p1.y} scale={p1.s} t={t} hum={1 - 0.4 * mv} />
      </PumpRoom>
      <Rings x={p1.x} y={p1.y - 90 * p1.s} t={t} n={4} period={44} maxR={900 - 560 * mv} color={DP.orange} amp={amp} sw={4} />
      <Vig />
    </Cam>
  );
};

/** 18.32 "Buy the quietest machines on Earth." FOOT. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S07" want="Clean modern machinery running smoothly, sleek equipment, dark moody grade" search="modern industrial machine clean" t={t} len={len} />
);

/** 21.08 "Engineers are clever, and some of this might help." FOOT. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="Team of engineers at a laptop or whiteboard, problem solving, dark moody grade" search="engineers team meeting laptop" t={t} len={len} />
);

/** 24.29 "But a tank for a fifteen meter shark would need more of everything." ANIM+LABEL: the megalodon fills a huge tank, a length line draws, chip 15 METERS ("fifteen" 25.50). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.29;
  const W = { x: 120, y: 130, w: 1680, h: 800 };
  const nose = twPt(W.x, W.y, W.w, W.h, 960 + 500, 560);
  const tail = twPt(W.x, W.y, W.w, W.h, 960 - 540, 560);
  const g = easeOut(clamp((t - ev(25.5, s0)) / 26));
  const ly = 830;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={560}>
      <Dark c="#050A11" />
      <DpTankWindow x={W.x} y={W.y} w={W.w} h={W.h} t={t} tone="mid" id="p10s9">
        <DpShark kind="meg" uid="m" x={960 + Math.sin(t / 50) * 14} y={560} scale={1} t={t} />
      </DpTankWindow>
      <g stroke={DP.yellow} strokeWidth={6} strokeLinecap="round" opacity={0.95}>
        <line x1={tail.x} y1={ly} x2={tail.x + (nose.x - tail.x) * g} y2={ly} strokeDasharray="22 14" />
        <line x1={tail.x} y1={ly - 24} x2={tail.x} y2={ly + 24} />
        <line x1={tail.x + (nose.x - tail.x) * g} y1={ly - 24} x2={tail.x + (nose.x - tail.x) * g} y2={ly + 24} opacity={g > 0.98 ? 1 : 0} />
      </g>
      <DpLabelChip x={1500} y={1000} tx={1250} ty={ly + 10} text="15 METERS" t={t - ev(25.5, s0)} size={52} accent />
      <Vig />
    </Cam>
  );
};

/** 28.82 "More pumps, more lights, more power." ANIM: pumps pop in ("pumps" 29.26), the light bank switches on ("lights" 30.14), a power gauge climbs ("power" 30.93). */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 28.82;
  const front = [260, 640, 1020, 1400, 1780];
  const back = [450, 830, 1210, 1590];
  const tp = ev(29.26, s0);
  const lights = 0.12 + 0.88 * easeOut(clamp((t - ev(30.14, s0)) / 30));
  const pw = 0.2 + 0.78 * easeOut(clamp((t - ev(30.93, s0)) / 26));
  const pop = (i: number) => backOut(clamp((t - tp - i * 5) / 9));
  return (
    <Cam t={t} len={len} from={1.2} to={1} cx={960} cy={700}>
      <PumpRoom t={t} lights={lights}>
        {back.map((px, i) => (
          <Pump key={`b${i}`} x={px} y={850} scale={0.75 * pop(i + 5)} t={t + i * 3} opacity={pop(i + 5) > 0 ? 1 : 0} />
        ))}
        <rect x={730} y={280} width={460} height={290} rx={26} fill="#06101C" stroke={DP.ink} strokeWidth={8} opacity={0.92} />
        <DpGauge x={960} y={470} r={150} value={pw} t={99} />
        {front.map((px, i) => (
          <Pump key={`f${i}`} x={px} y={1020} scale={1.05 * pop(i)} t={t + i * 2} opacity={pop(i) > 0 ? 1 : 0} />
        ))}
      </PumpRoom>
      <Rings x={960} y={880} t={t} n={5} period={40} maxR={1000} color={DP.orange} amp={0.15 + 0.35 * pw} sw={5} />
      <Vig />
    </Cam>
  );
};

/** 31.93 "It is like trying to keep a library quiet while you run a rock concert in the basement." ANIM: the cutaway building; the concert turns on at "rock concert" (34.80). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.0;
  const noise = easeOut(clamp((t - ev(34.8, s0)) / 20));
  return (
    <Cam t={t} len={len} from={1.45} to={1} cx={960} cy={300}>
      <Dark c="#05080D" />
      <LibraryConcert t={t} noise={noise} />
      <Vig />
    </Cam>
  );
};

/** 36.97 "And we have not even reached the strangest question yet." FOOT. */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S12" want="Dark deep ocean, light fading to blue-black, mysterious mood" search="deep ocean dark blue underwater" t={t} len={len} />
);

/** 40.40 "Was your shark warm?" TEXT. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.46;
  const lines = dpWords('WAS YOUR SHARK / *WARM?', [ev(40.46, s0), ev(40.8, s0), ev(41.14, s0), ev(41.48, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={150} />
    </Cam>
  );
};

/** 42.47 "Let me explain. Most fish match the temperature of the water around them." DATA: two thermometers rise together and stay level. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.52;
  const lvl = 0.42 + 0.12 * Math.sin(t / 34) + 0.1 * easeOut(clamp(t / 90));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={1000} cy={540}>
      <DpOcean t={t} tone="mid" />
      <Fish x={420 + t * 1.4} y={430} scale={1.2} t={t} />
      <Fish x={760 - t * 1.1} y={640} scale={0.9} t={t + 9} flip color="#6B8AA4" />
      <Fish x={280 + t * 0.8} y={760} scale={1.0} t={t + 17} color="#4F6E88" />
      <rect x={1180} y={300} width={620} height={680} rx={28} fill="#04101C" opacity={0.72} stroke={DP.cyan} strokeOpacity={0.5} strokeWidth={4} />
      <Thermo x={1360} y={880} level={lvl} />
      <Thermo x={1620} y={880} level={lvl} />
      <DpLabelChip x={1620} y={230} tx={1620} ty={880 - lvl * 420 - 20} text="FISH BODY" t={t - ev(44.15, s0)} size={40} />
      <DpLabelChip x={1360} y={150} tx={1360} ty={880 - lvl * 420 - 20} text="WATER" t={t - ev(45.86, s0)} size={40} />
      <Vig />
    </Cam>
  );
};

/** 47.27 "A few animals keep their bodies warmer than the water." FOOT. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S15" want="Fast tuna or big fish swimming underwater (warm-bodied stand-in, no fake megalodon), dark teal grade" search="bluefin tuna swimming underwater" t={t} len={len} />
);

/** 50.40 "That takes a lot of energy." ICON: the flame (same idea as p07: energy). */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12}>
    <Dark c="#060A10" />
    <circle cx={960} cy={560} r={360} fill={DP.orange} opacity={0.07 + 0.02 * Math.sin(t / 8)} />
    <DpIcon kind="flame" x={960} y={600} s={2.3} t={t} />
    <Dust t={t} n={36} seed={7} opacity={0.5} />
    <Vig />
  </Cam>
);

/** 52.47 "One study suggests megalodon may have been warmer than the water around it." ANIM+LABEL: orange warm glow hugging the body in cool blue water; hedged chip. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 52.55;
  const sx = 1280 - t * 1.6;
  const k = easeOut(clamp((t - ev(54.22, s0)) / 30));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={540} dx={-50}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={sx} y={520} scale={0.85} t={t} flip />
      <WarmGlow x={sx - 20} y={540} t={t} k={k} />
      <DpLabelChip x={960} y={900} text="MAY HAVE BEEN WARMER" sub="ONE STUDY SUGGESTS" t={t - ev(53.16, s0)} size={54} accent />
      <Vig />
    </Cam>
  );
};

/** 57.23 "Scientists still argue about that." TEXT. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 57.3;
  const lines = dpWords('SCIENTISTS STILL ARGUE / ABOUT *THAT.', [ev(57.3, s0), ev(57.79, s0), ev(58.09, s0), ev(58.39, s0), ev(58.88, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={130} />
    </Cam>
  );
};
