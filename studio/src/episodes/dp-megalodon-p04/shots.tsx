import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeIn, easeInOut, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpDirector, DpFootageSlot, DpIcon, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords } from '../../engine/dp';
import { Caption, Cam, Dark, Dust, GhostHand, Person, QuizCard, Rings, Vig, ev } from './common';

// dp-megalodon-p04 (3:20-4:30): Monterey Bay, the quiz (about six months, as far as we know), why great whites are hard: swimming + electrical sensing. 19 shots, one per cut.
// Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.
// Look: channels/danger-professor/STYLE.md. Shot list: channels/danger-professor/parts/dp-megalodon-p04.md. Script words are never changed.

const SLUG = 'dp-megalodon-p04';

/** 0.28 "Many aquariums have tried to keep great whites." ANIM+LABEL: one tank window, a great white glides through. PUSH_IN. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.28;
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#050A11" />
      <DpTankWindow x={200} y={150} w={1520} h={720} t={t} tone="mid" id="p4s1">
        <DpShark kind="white" uid="w" x={420 + t * 6} y={560} scale={0.7} t={t} />
      </DpTankWindow>
      <rect x={0} y={900} width={1920} height={180} fill="#0B121B" />
      <DpLabelChip x={1180} y={90} tx={1010} ty={430} text="GREAT WHITE" t={t - ev(2.39, s0)} size={50} />
      <Vig />
    </Cam>
  );
};

/** 3.53 "Many of those attempts failed." FOOT: an empty tank, cold light. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Empty aquarium tank, no fish, cold light through the glass, dark grade" search="empty aquarium tank" t={t} len={len} />
);

/** 5.63 "One of the best known efforts was at Monterey Bay in California." FOOT+LABEL. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S03" want="California coast bay at dusk, waves on rocks (Monterey Bay stand-in, no fake footage)" search="monterey bay california coast" t={t} len={len} />
    <DpLabelChip x={960} y={860} text="MONTEREY BAY" sub="CALIFORNIA" t={t - ev(7.51, 5.63)} size={70} accent />
  </g>
);

/** 9.54 "They kept young great whites for months, and then they let them go." ANIM+LABEL: day/night pulse, then the gate slides open and she swims out. PAN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.54;
  const c3 = ev(13.11, s0);
  const open = easeOut(clamp((t - c3 + 10) / 22));
  const inside = 700 + 270 * Math.sin(t / 34);
  const x0 = 700 + 270 * Math.sin(c3 / 34);
  const out = easeIn(clamp((t - c3) / 70));
  const x = t < c3 ? inside : x0 + (1800 - x0) * out;
  const flip = t < c3 ? Math.cos(t / 34) < 0 : false;
  const night = 0.28 + 0.26 * Math.sin(t / 22);
  return (
    <Cam t={t} len={len} from={1} to={1.08} dx={-220} cx={960} cy={540}>
      <DpOcean t={t} tone="deep" floor />
      <rect x={240} y={230} width={900} height={590} rx={14} fill="#061726" fillOpacity={0.78} />
      <rect x={240} y={230} width={900} height={590} rx={14} fill="#000" opacity={night} />
      <DpShark kind="white" uid="y" x={x} y={t < c3 ? 540 + 40 * Math.sin(t / 29) : 540} scale={0.38} t={t} flip={flip} />
      {/* tank walls, with a gate on the right wall that slides up */}
      <rect x={240} y={230} width={900} height={590} rx={14} fill="none" stroke={DP.ink} strokeWidth={16} />
      <rect x={240} y={230} width={900} height={590} rx={14} fill="none" stroke="#9FD8EA" strokeOpacity={0.35} strokeWidth={4} />
      <rect x={1122} y={236 - open * 560} width={34} height={578} fill="#5A6B7A" stroke={DP.ink} strokeWidth={8} />
      <DpLabelChip x={690} y={150} text="YOUNG GREAT WHITES" t={t - ev(10.14, s0)} size={50} />
      <Vig />
    </Cam>
  );
};

/** 14.57 "Now, pick your answer before I tell you. What was the longest a young great white stayed there?" ANIM+LABEL: a young white, a huge question mark behind the glass. PUSH_IN. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.57;
  const q = easeOut(clamp((t - 8) / 30));
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#050A11" />
      <DpTankWindow x={280} y={190} w={1360} h={680} t={t} tone="mid" id="p4s5">
        <text x={1180} y={800} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={900 * (0.6 + 0.4 * q)} fill="#fff" opacity={0.2 * q}>?</text>
        <DpShark kind="white" uid="w" x={760 + 120 * Math.sin(t / 40)} y={620} scale={0.42} t={t} flip={Math.cos(t / 40) < 0} />
      </DpTankWindow>
      <DpLabelChip x={960} y={100} text="LONGEST STAY" t={t - ev(17.99, s0)} size={56} accent />
      <Vig />
    </Cam>
  );
};

/** 20.59 "Was it about one month? About six months? Or about two years?" TEXT: the quiz card, no answer yet. PUSH_IN. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 20.59;
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <QuizCard t={t} titleAt={ev(20.59, s0)} at={[ev(21.2, s0), ev(22.52, s0), ev(24.27, s0)]} />
    </Cam>
  );
};

/** 26.09 "Lock it in." ICON: a padlock on black, orange keyhole. PUSH_IN. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 26.09;
  const bump = 1 + 0.07 * Math.exp(-Math.max(0, t - ev(26.57, s0)) / 6) * (t >= ev(26.57, s0) ? 1 : 0);
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#03060B" />
      <DpIcon kind="padlock" x={960} y={500} s={2.1 * bump} t={t} />
      <Vig />
    </Cam>
  );
};

/** 28.10 "The longest was roughly six months, as far as we know." TEXT: the same quiz card, the six months row turns orange. PUSH_IN. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 28.1;
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <QuizCard t={t} titleAt={-20} at={[-20, -20, -20]} reveal={ev(29.7, s0)} />
      <Caption x={960} y={1010} text="AS FAR AS WE KNOW" t={t - ev(30.46, s0)} size={58} />
    </Cam>
  );
};

/** 31.81 "Then the shark was released." FOOT. */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S09" want="A great white shark swimming away into open blue water, camera follows (real great white is fine here)" search="great white shark swimming away" t={t} len={len} />
);

/** 34.33 "Think about what that means." FOOT: a visitor silhouette at the glass. */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S10" want="A visitor silhouette standing at aquarium glass, quiet moment, dark grade" search="person watching aquarium glass" t={t} len={len} />
);

/** 36.36 "A young shark lived in a tank for roughly half a year, and the people who knew it best decided it was time to let it go." ANIM+DATA+LABEL. PUSH_IN then PAN. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.36;
  const half = ev(38.93, s0);
  const p = 0.5 * easeOut(clamp((t - ev(38.52, s0)) / 40));
  const c = 2 * Math.PI * 120;
  const glow = easeOut(clamp((t - ev(43.05, s0)) / 12));
  return (
    <Cam t={t} len={len} from={1} to={1.1} dx={-90} cx={960} cy={540}>
      <Dark c="#050A11" />
      <DpTankWindow x={150} y={170} w={1100} h={640} t={t} tone="mid" id="p4s11">
        <DpShark kind="white" uid="y" x={960 + 300 * Math.sin(t / 36)} y={580 + 40 * Math.sin(t / 27)} scale={0.5} t={t} flip={Math.cos(t / 36) < 0} />
      </DpTankWindow>
      <rect x={0} y={880} width={1920} height={200} fill="#0B121B" />
      {/* the gate on the tank edge lights up on "let it go" */}
      <rect x={1252} y={300} width={22} height={360} fill={DP.yellow} opacity={0.12 + 0.7 * glow} stroke={DP.ink} strokeWidth={6} />
      <Person x={1330} y={880} s={0.9} />
      {/* the ring beside it fills to half */}
      <g transform="translate(1590 470)" fill="none">
        <circle r={120} stroke="#fff" strokeOpacity={0.2} strokeWidth={26} />
        <circle r={120} stroke={DP.cyan} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${c * p} ${c}`} transform="rotate(-90)" />
      </g>
      <DpLabelChip x={1590} y={250} text="ROUGHLY HALF A YEAR" t={t - ev(38.52, s0)} size={40} accent />
      <Vig />
    </Cam>
  );
};

/** 44.21 "Great whites, it turns out, are terrible tourist attractions." FOOT. */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S12" want="Crowd of visitors in front of a big aquarium window, backs to camera, dark grade" search="aquarium visitors crowd tank" t={t} len={len} />
);

/** 48.73 "So why was it so hard?" TEXT. PUSH_IN. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 48.73;
  const ats = [48.73, 48.99, 49.39, 49.65, 49.91, 50.17].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpTextCard t={t} bg="black" lines={dpWords('SO WHY WAS IT / SO *HARD?', ats)} size={190} />
    </Cam>
  );
};

/** 51.05 "Two things about great whites matter here, as far as we know." ANIM+LABEL: a great white, markers 1 and 2 light up. PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.05;
  const m = (at: number, x: number, y: number, n: string) => {
    const k = easeOut(clamp((t - ev(at, s0)) / 8));
    return (
      <g key={n} transform={`translate(${x} ${y}) scale(${0.4 + 0.6 * k})`} opacity={k}>
        <circle r={62} fill={DP.chip} stroke={DP.orange} strokeWidth={8} />
        <text y={26} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={78} fill={DP.orange}>{n}</text>
      </g>
    );
  };
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpOcean t={t} tone="mid" floor />
      <DpShark kind="white" uid="w" x={840 + t * 1.2} y={560} scale={0.85} t={t} />
      {m(51.05, 560, 300, '1')}
      {m(52.16, 1360, 300, '2')}
      <Caption x={960} y={960} text="AS FAR AS WE KNOW" t={t - ev(53.31, s0)} size={56} />
      <Vig />
    </Cam>
  );
};

/** 54.70 "First, they need to keep swimming." FOOT: a real great white, steady. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S15" want="Real great white shark swimming steadily in open water, dark teal grade" search="great white shark underwater" t={t} len={len} />
);

/** 57.25 "A tank has walls." ANIM: the shark swims right, meets the glass, the wall flashes orange, she turns. PUSH_IN. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 57.25;
  const hit = ev(58.35, s0);
  const before = clamp(t / hit);
  const after = easeOut(clamp((t - hit) / 40));
  const x = t < hit ? 640 + 1030 * before : 1670 - 520 * after;
  const flash = t >= hit ? Math.max(0, 1 - (t - hit) / 16) : 0;
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <Dark c="#050A11" />
      <DpTankWindow x={220} y={170} w={1480} h={720} t={t} tone="mid" id="p4s16">
        <DpShark kind="white" uid="w" x={x} y={560} scale={0.5} t={t} flip={t >= hit + 4} />
      </DpTankWindow>
      <rect x={1684} y={170} width={26} height={720} fill={DP.orange} opacity={0.15 + 0.85 * flash} />
      <Vig />
    </Cam>
  );
};

/** 59.15 "Second, they have very strong electrical sensing." ANIM: close on the snout, cyan rings pulse out, glints answer back. PUSH_IN. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const glint = (i: number, x: number, y: number) => {
    const k = clamp((t - 30 - i * 14) / 20);
    return <circle key={i} cx={x} cy={y} r={7 + 6 * Math.sin(t / 5 + i)} fill={DP.yellow} opacity={0.9 * k * (0.6 + 0.4 * Math.sin(t / 4 + i * 2))} />;
  };
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={1200} cy={560}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="white" uid="w" x={260 + t * 0.6} y={560} scale={1.8} t={t} />
      <Rings x={1180 + t * 1.1} y={575} t={t} max={520} />
      {glint(0, 1500, 330)}
      {glint(1, 1640, 640)}
      {glint(2, 1430, 780)}
      {glint(3, 1720, 460)}
      <Vig />
    </Cam>
  );
};

/** 62.61 "That means they can feel tiny electric signals in the water, the way you feel a tap on your shoulder." ANIM: ripples drift to a small person, a dashed ghost hand taps the shoulder. PAN. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 62.61;
  const tap = ev(67.09, s0);
  const reach = easeOut(clamp((t - (tap - 26)) / 22));
  const hit = t >= tap ? Math.max(0, 1 - (t - tap) / 16) : 0;
  const ripple = (i: number) => {
    const k = (((t * 2.4 + i * 90) % 540) / 540);
    return <circle key={i} cx={720 + k * 760} cy={600} r={10 + 70 * k} fill="none" stroke={DP.cyan} strokeWidth={4} opacity={0.8 * (1 - k)} />;
  };
  return (
    <Cam t={t} len={len} from={1.05} to={1.0} dx={-70} cx={960} cy={560}>
      <DpOcean t={t} tone="deep" floor />
      <DpShark kind="white" uid="w" x={260} y={600} scale={0.7} t={t} />
      {[0, 1, 2, 3, 4, 5].map(ripple)}
      <DpDirector x={1480} y={900} scale={1.1} t={t} pose="stand" flip />
      <GhostHand x={1480 + 150 + (1 - reach) * 190} y={900 - 209} s={0.42} rot={-90} opacity={reach} />
      {hit > 0 ? <circle cx={1480} cy={900 - 209} r={20 + (1 - hit) * 60} fill="none" stroke={DP.yellow} strokeWidth={6} opacity={hit} /> : null}
      <Vig />
    </Cam>
  );
};

/** 68.50 "We will come back to both." ANIM: pull out, the shark with a faint wall frame and faint rings (both ideas together). PULL_OUT. */
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1.3} to={1} cx={960} cy={540}>
    <DpOcean t={t} tone="deep" />
    <rect x={260} y={190} width={1400} height={700} rx={16} fill="none" stroke="#fff" strokeOpacity={0.3} strokeWidth={8} strokeDasharray="22 16" />
    <Rings x={1180} y={560} t={t} max={420} opacity={0.35} />
    <DpShark kind="white" uid="w" x={760} y={560} scale={0.8} t={t} />
    <Vig />
  </Cam>
);
