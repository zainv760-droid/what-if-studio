import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, settle } from '../../engine/anim';
import {
  DP, DPFONT, DpBus, DpDirector, DpEcgLine, DpFootageSlot, DpGauge, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { Boss, Bulb, Cam, Cap, Dark, Dust, Fish, Receipt, Truck, Vig, WeightBlock, ev } from './common';

// dp-megalodon-p13 (about 12:38-13:36): "no study, just reasoning", transport by truck (tank water weighs more than the shark, bridge limit, driver quits),
// stress ("I cannot give you a number"), "may stop eating", the crowd cheers, the boss's ocean-pen idea. 17 shots, one per cut.
// Word times are in the comments (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.
// Shot list: channels/danger-professor/parts/dp-megalodon-p13.md. Script words are never changed. NO numbers on screen (the script gives none).
// Hedges kept on screen: S01 (JUST REASONING), S09 MAY BE A LOT, S10 NO NUMBER, BUT IT MATTERS, S11 MAY STOP EATING.

const SLUG = 'dp-megalodon-p13';

/** 0.21 "Now I do not have a study for what comes next, so this part is just reasoning." TEXT (the hedge stays on screen). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.21;
  const at = [0.21, 0.41, 0.6, 0.8, 0.99, 1.19, 1.39, 1.7, 1.9, 2.1, 2.41, 2.98, 3.19, 3.41, 3.62, 3.83, 4.05].map((s) => ev(s, s0));
  const lines = dpWords('NOW I DO NOT HAVE A STUDY FOR WHAT COMES NEXT, / SO THIS PART IS JUST *REASONING.', at);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={92} />
    </Cam>
  );
};

/** 5.04 "A shark must stay in water the whole trip." FOOT: tanker truck on a highway. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Big tanker truck on a highway, side-on, dark teal grade" search="tanker truck highway" t={t} len={len} />
);

/** 7.76 "So the truck needs a tank, and that tank holds more water than the shark weighs." ANIM: a balance scale, the shark on one pan; water fills the other pan and it drops lower. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 7.76;
  const tilt = 11 * easeInOut(clamp((t - ev(10.3, s0)) / 34)) + settle(t - ev(10.3, s0) - 34, 1.6, 0.5, 14);
  const a = (tilt * Math.PI) / 180;
  const cx = 960;
  const cy = 330;
  const L = 520;
  const lx = cx - L * Math.cos(a);
  const ly = cy - L * Math.sin(a);
  const rx = cx + L * Math.cos(a);
  const ry = cy + L * Math.sin(a);
  const hang = 250;
  const water = easeOut(clamp((t - ev(8.88, s0)) / 40));
  const Pan = ({ px, py }: { px: number; py: number }) => (
    <g>
      <line x1={px} y1={py} x2={px - 190} y2={py + hang} stroke={DP.white} strokeWidth={5} opacity={0.8} />
      <line x1={px} y1={py} x2={px + 190} y2={py + hang} stroke={DP.white} strokeWidth={5} opacity={0.8} />
      <path d={`M ${px - 230} ${py + hang} L ${px + 230} ${py + hang} L ${px + 190} ${py + hang + 36} L ${px - 190} ${py + hang + 36} Z`} fill="#4A5B69" stroke={DP.ink} strokeWidth={9} strokeLinejoin="round" />
    </g>
  );
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={560}>
      <Dark c="#060B12" />
      <rect x={0} y={900} width={1920} height={180} fill="#0B121B" />
      {/* stand */}
      <path d={`M ${cx - 150} 900 L ${cx - 30} 900 L ${cx - 20} ${cy} L ${cx + 20} ${cy} L ${cx + 30} 900 L ${cx + 150} 900 Z`} fill="#37424D" stroke={DP.ink} strokeWidth={9} strokeLinejoin="round" />
      {/* beam */}
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={DP.ink} strokeWidth={34} strokeLinecap="round" />
      <line x1={lx} y1={ly} x2={rx} y2={ry} stroke="#B5C0C8" strokeWidth={18} strokeLinecap="round" />
      <circle cx={cx} cy={cy} r={26} fill={DP.orange} stroke={DP.ink} strokeWidth={8} />
      <Pan px={lx} py={ly} />
      <Pan px={rx} py={ry} />
      {/* the shark on the left pan, the water on the right pan */}
      <DpShark kind="meg" uid="s" x={lx} y={ly + hang - 70} scale={0.34} t={t} swim={0.4} />
      <WeightBlock x={rx} y={ry + hang} w={380} h={Math.max(2, 230 * water)} kind="water" />
      <Dust t={t} n={12} seed={9} opacity={0.2} />
      <Vig />
    </Cam>
  );
};

/** 12.60 "Think about the weight of tens of tons of shark, plus even more tons of water." ANIM+LABEL: a shark block, then a taller water block, stack on the tank truck; it sinks. Chips TENS OF TONS (13.97), EVEN MORE TONS (15.80). */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.6;
  const d1 = easeOut(clamp((t - ev(13.5, s0)) / 10));
  const d2 = easeOut(clamp((t - ev(15.5, s0)) / 10));
  const groundY = 940;
  const sc = 0.78;
  const topY = groundY - 400 * sc;
  const sink = 12 * d1 + 24 * d2;
  const dropA = (1 - d1) * -420;
  const dropB = (1 - d2) * -520;
  return (
    <Cam t={t} len={len} from={1} to={1.07} cx={900} cy={560}>
      <Dark c="#060B12" />
      <rect x={0} y={groundY} width={1920} height={140} fill="#0E1620" />
      <rect x={0} y={groundY - 6} width={1920} height={12} fill="#26323E" />
      <Truck x={820} y={groundY} scale={sc} sink={sink * sc} t={t * 0} />
      <WeightBlock x={820 - 160 * sc} y={topY + 4 + dropA + sink * sc} w={330} h={190} kind="shark" t={t} />
      <WeightBlock x={820 - 160 * sc} y={topY - 190 + 4 + dropB + sink * sc} w={520} h={290} kind="water" />
      <DpLabelChip x={420} y={400} tx={700} ty={topY - 70} text="TENS OF TONS" t={t - ev(13.97, s0)} size={46} />
      <DpLabelChip x={1330} y={240} tx={780} ty={topY - 300} text="EVEN MORE TONS" t={t - ev(15.8, s0)} size={46} accent />
      <Vig />
    </Cam>
  );
};

/** 17.68 "Every bridge has a weight limit." ANIM+DATA: a city bus is fine on the bridge; the loaded truck rolls in and the deck bows past the limit. Chip WEIGHT LIMIT (limit 18.97 is the cue; chip lands on "weight" 18.77). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.68;
  const truckX = 1900 - easeInOut(clamp(t / 60)) * 650;
  const sagAt = (x: number) => {
    const u = clamp((x - 200) / 1520);
    return 4 * u * (1 - u);
  };
  const sag = 90 * clamp((1900 - truckX) / 500);
  const deckY = (x: number) => 660 + sag * sagAt(x);
  const pts = Array.from({ length: 31 }, (_, i) => {
    const x = 200 + (i / 30) * 1520;
    return `${x},${deckY(x)}`;
  }).join(' ');
  const archY = (x: number) => {
    const u = clamp((x - 200) / 1520);
    return 660 - 4 * u * (1 - u) * 300;
  };
  const hangers = [350, 500, 650, 800, 950, 1100, 1250, 1400, 1550];
  const over = clamp(sag / 70);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={600}>
      <Dark c="#060B12" />
      <rect x={0} y={880} width={1920} height={200} fill="#0A1E32" />
      <rect x={0} y={880} width={1920} height={10} fill="#1B4E74" opacity={0.7} />
      {/* piers */}
      <rect x={150} y={660} width={90} height={260} fill="#2A3540" stroke={DP.ink} strokeWidth={9} />
      <rect x={1680} y={660} width={90} height={260} fill="#2A3540" stroke={DP.ink} strokeWidth={9} />
      {/* arch + hangers */}
      <polyline points={Array.from({ length: 31 }, (_, i) => { const x = 200 + (i / 30) * 1520; return `${x},${archY(x)}`; }).join(' ')} fill="none" stroke={DP.ink} strokeWidth={26} strokeLinejoin="round" />
      <polyline points={Array.from({ length: 31 }, (_, i) => { const x = 200 + (i / 30) * 1520; return `${x},${archY(x)}`; }).join(' ')} fill="none" stroke="#9AA9B5" strokeWidth={12} strokeLinejoin="round" />
      {hangers.map((x) => <line key={x} x1={x} y1={archY(x)} x2={x} y2={deckY(x)} stroke="#6E7F8C" strokeWidth={6} />)}
      {/* deck */}
      <polyline points={pts} fill="none" stroke={DP.ink} strokeWidth={46} strokeLinejoin="round" />
      <polyline points={pts} fill="none" stroke={over > 0.4 ? DP.orange : '#59666F'} strokeWidth={26} strokeLinejoin="round" />
      {/* traffic */}
      <DpBus x={560} y={deckY(560) - 10} scale={0.5} t={t} />
      <Truck x={truckX} y={deckY(truckX) - 12} scale={0.42} sink={4 + 8 * over} t={t * 0.4} />
      {/* weight limit sign */}
      <g transform="translate(250 500)">
        <rect x={-6} y={44} width={12} height={116} fill="#6E7F8C" stroke={DP.ink} strokeWidth={6} />
        <circle r={62} fill={DP.white} stroke={DP.orange} strokeWidth={14} />
        <path d="M -26 22 L -18 -14 L 18 -14 L 26 22 Z" fill="#1A242E" />
        <rect x={-10} y={-30} width={20} height={14} rx={6} fill="#1A242E" />
      </g>
      <DpLabelChip x={560} y={330} tx={250} ty={490} text="WEIGHT LIMIT" t={t - ev(18.77, s0)} size={44} accent />
      <Vig />
    </Cam>
  );
};

/** 19.75 "Your truck driver quits before the engine starts." FOOT: a truck driver climbs down from the cab and walks away. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S06" want="A truck driver climbs down from the cab and walks away at night, dark teal grade" search="truck driver leaving cab" t={t} len={len} />
);

/** 22.91 "And then there is stress." TEXT (stress 24.08). */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.91;
  const lines = dpWords('AND THEN THERE IS *STRESS.', [ev(22.91, s0), ev(23.2, s0), ev(23.49, s0), ev(23.79, s0), ev(24.08, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} lines={lines} size={150} />
    </Cam>
  );
};

/** 24.79 "Wild animals can be badly stressed by being caught and moved." FOOT + DATA: a wild animal being caught and crated; a thin cyan ECG line speeds up on "badly" (26.26). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.79;
  const k = easeOut(clamp((t - ev(25.7, s0)) / 14));
  const fast = t >= ev(26.26, s0);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S08" want="A wild animal being caught and loaded into a transport crate (stand-in, not a shark), dark teal grade" search="wildlife capture transport crate" t={t} len={len} />
      <g opacity={k}>
        <rect x={340} y={900} width={1240} height={120} rx={20} fill="#04101C" opacity={0.7} />
        <DpEcgLine x={380} y={960} w={1160} h={44} t={t} bpm={fast ? 150 : 72} />
      </g>
    </g>
  );
};

/** 29.23 "For a wild hunter, that may be a lot." ANIM: the megalodon alone in the open ocean, mouth open, cruising; caption MAY BE A LOT ("may" 30.98). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 29.23;
  return (
    <Cam t={t} len={len} from={1} to={1.16} cx={960} cy={540}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={1040 - t * 0.6} y={520} scale={0.95} t={t} flip mouth={0.28 + 0.22 * Math.sin(t / 16)} />
      <Cap x={960} y={900} text="MAY BE A LOT" t={t - ev(30.98, s0)} size={70} />
      <Vig />
    </Cam>
  );
};

/** 32.35 "I cannot give you a number, but it matters." DATA: a stress gauge with no numbers; the needle swings high and trembles. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const v = 0.82 * easeOut(clamp(t / 40)) + 0.035 * Math.sin(t / 2.2) * clamp((t - 40) / 10);
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={700}>
      <Dark c="#050B14" />
      <DpShark kind="meg" uid="g" x={960} y={420} scale={1.1} t={t} ghost opacity={0.2} />
      <DpGauge x={960} y={760} r={400} value={v} label="STRESS" unit="NO NUMBER, BUT IT MATTERS" t={99} />
      <Vig />
    </Cam>
  );
};

/** 35.39 "A shark that is stressed may stop eating," ANIM: the shark drifts toward a drifting row of fish, then turns its nose away; caption MAY STOP EATING (may 37.17). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.39;
  const away = easeInOut(clamp((t - ev(37.2, s0)) / 30));
  const sx = 520 + t * 1.5 - away * 120;
  const sy = 560 - away * 150;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={1000} cy={580}>
      <DpOcean t={t} tone="deep" />
      {[0, 1, 2, 3, 4].map((i) => (
        <Fish key={i} x={1300 + i * 120 - t * 0.8} y={680 + Math.sin(t / 18 + i) * 16 - (i % 2) * 40} scale={0.8} flip color={i % 2 ? '#B7C6D0' : '#9DB2C0'} />
      ))}
      <DpShark kind="meg" uid="m" x={sx} y={sy} scale={0.8} t={t} rot={-14 * away} mouth={0.2 * (1 - away)} />
      <Cap x={960} y={940} text="MAY STOP EATING" t={t - ev(37.17, s0)} size={66} />
      <Vig />
    </Cam>
  );
};

/** 38.55 "and a shark that stops eating, with a food bill like yours, is in trouble." ANIM: a long receipt unrolls on the right (the food bill, "bill" 41.23), the shark hangs low and slow; the scene turns orange on "trouble." (42.85). */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 38.55;
  const g = easeInOut(clamp((t - ev(41.0, s0)) / 60));
  const warn = easeOut(clamp((t - ev(42.85, s0)) / 10));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={1000} cy={540}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={700} y={720 + Math.sin(t / 30) * 8} scale={0.8} t={t} swim={0.35} rot={9} />
      <Receipt x={1380} y={110} g={g} />
      <rect width={1920} height={1080} fill={DP.orange} opacity={0.22 * warn} style={{ mixBlendMode: 'screen' }} />
      <Vig />
    </Cam>
  );
};

/** 43.75 "Say you pull off all of it anyway." FOOT: a heavy harbour crane lifting a huge load. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S13" want="Heavy harbour crane lifting a huge load, dark teal grade" search="harbour crane lifting heavy load" t={t} len={len} />
);

/** 46.13 "The shark is in the tank." ANIM: the megalodon in the big tank window, glass glare, bubbles. */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={540}>
    <Dark c="#050A11" />
    <DpTankWindow x={140} y={110} w={1640} h={780} t={t} tone="mid" id="p13s14" glare={0.2}>
      <DpShark kind="meg" uid="m" x={960} y={560} scale={0.95} t={t} />
    </DpTankWindow>
    <rect x={0} y={920} width={1920} height={160} fill="#0B121B" />
    <Vig />
  </Cam>
);

/** 47.81 "The crowd is cheering." FOOT: a crowd clapping in front of a big aquarium window. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S15" want="A crowd clapping and cheering in front of a big aquarium window or a dark stage, dark teal grade" search="crowd cheering clapping" t={t} len={len} />
);

/** 49.32 "Then your boss walks in again, smiling, with a better idea." ANIM: the boss walks in from the door, smiles ("smiling" 51.20), a bulb lights on "idea." (52.85). */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.32;
  const walk = easeInOut(clamp(t / 105));
  const bx = 400 + 600 * walk;
  const smile = easeOut(clamp((t - ev(51.2, s0)) / 12));
  const k = easeOut(clamp((t - ev(52.85, s0)) / 8));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={1000} cy={500}>
      <Dark c="#070C13" />
      <rect x={0} y={900} width={1920} height={180} fill="#0F1821" />
      {/* the door and the light behind it */}
      <rect x={160} y={160} width={300} height={740} fill="#CFEFFF" opacity={0.2} stroke={DP.ink} strokeWidth={10} />
      <polygon points="160,900 460,900 1000,1000 -200,1000" fill="#CFEFFF" opacity={0.06} style={{ mixBlendMode: 'screen' }} />
      <DpDirector x={1500} y={900} scale={1.25} t={t} pose="stand" flip clipboard />
      <Boss x={bx} y={900} scale={0.92} t={t} walk={walk < 0.98} smile={smile} />
      <Bulb x={bx} y={130 + (1 - k) * 8} k={k} size={0.8} />
      <Vig />
    </Cam>
  );
};

/** 53.58 "What if we skip the tank, and build a giant pen right in the ocean?" ANIM+LABEL: open sea; a net fence draws itself around a big area ("build" 55.42), the megalodon swims inside; chip OCEAN PEN ("pen" 56.16). */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 53.58;
  const k = easeInOut(clamp((t - ev(55.2, s0)) / 46));
  const X0 = 470;
  const Y0 = 330;
  const W = 980;
  const H = 520;
  const per = 2 * (W + H);
  const sx = 960 + Math.sin(t / 60) * 260;
  const face = Math.cos(t / 60) < 0;
  return (
    <Cam t={t} len={len} from={1.3} to={1} cx={960} cy={560}>
      <DpOcean t={t} tone="surface" />
      <clipPath id="p13pen">
        <rect x={X0} y={Y0} width={W * k} height={H} />
      </clipPath>
      <g clipPath="url(#p13pen)" opacity={0.9}>
        {Array.from({ length: 15 }, (_, i) => <line key={`v${i}`} x1={X0 + i * 70} y1={Y0} x2={X0 + i * 70} y2={Y0 + H} stroke={DP.white} strokeWidth={2} opacity={0.3} />)}
        {Array.from({ length: 8 }, (_, i) => <line key={`h${i}`} x1={X0} y1={Y0 + i * 70} x2={X0 + W} y2={Y0 + i * 70} stroke={DP.white} strokeWidth={2} opacity={0.3} />)}
      </g>
      <rect x={X0} y={Y0} width={W} height={H} fill="none" stroke={DP.ink} strokeWidth={20} strokeDasharray={per} strokeDashoffset={per * (1 - k)} />
      <rect x={X0} y={Y0} width={W} height={H} fill="none" stroke={DP.cyan} strokeWidth={8} strokeDasharray={per} strokeDashoffset={per * (1 - k)} />
      {Array.from({ length: 8 }, (_, i) => (
        <circle key={i} cx={X0 + 70 + i * 120} cy={Y0 - 4} r={20} fill={DP.orange} stroke={DP.ink} strokeWidth={7} opacity={clamp(k * 8 - i)} />
      ))}
      <DpShark kind="meg" uid="m" x={sx} y={600} scale={0.42} t={t} flip={face} />
      <DpLabelChip x={1560} y={190} tx={X0 + W} ty={Y0 + 20} text="OCEAN PEN" t={t - ev(56.16, s0)} size={50} accent />
      <Vig />
    </Cam>
  );
};
