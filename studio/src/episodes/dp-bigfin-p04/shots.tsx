import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeIn, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import {
  DP, DPFONT, DpDeepWater, DpFootageSlot, DpLabelChip, DpMarineSnow, DpSubmersible, DpTextCard, dpWords,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';

// dp-bigfin-p04 (pressure, titanium sphere, foam loop). Shot list: channels/danger-professor/parts/dp-bigfin-p04.md.
const SLUG = 'dp-bigfin-p04';
const Vig = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;
const Water: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <DpDeepWater depth={11000} />
    <DpMarineSnow t={t} n={50} opacity={0.2} />
  </g>
);
const foot = (id: string, want: string, search: string): React.FC<ShotProps> => ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id={id} want={want} search={search} t={t} len={len} />
);

/** Arrows pressing inward on (cx,cy) from a ring of radius r. */
const Press: React.FC<{ t: number; cx?: number; cy?: number; r: number; n?: number; o?: number }> = ({ t, cx = 960, cy = 540, r, n = 12, o = 1 }) => (
  <g opacity={o} fill={DP.cyan} stroke={DP.ink} strokeWidth={5} strokeLinejoin="round">
    {Array.from({ length: n }, (_, i) => (
      <path key={i} transform={`translate(${cx} ${cy}) rotate(${(i * 360) / n}) translate(${r + Math.sin(t / 5) * 9} 0)`} d="M 0 0 L 46 -34 V -13 H 120 V 13 H 46 V 34 Z" />
    ))}
  </g>
);

/** "At the bottom, the water presses on you with" */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.12)}>
      <path d="M -200 900 L 700 860 L 1300 890 L 2120 850 V 1300 H -200 Z" fill="#1B232B" stroke={DP.ink} strokeWidth={12} />
      <DpSubmersible x={960} y={720} scale={0.75} t={t} beam={350} />
      <Press t={t} cy={720} r={lerp(520, 270, easeOut(clamp((t - ev(1.81, 0.62)) / 30)))} o={clamp((t - ev(1.81, 0.62)) / 8)} />
    </g>
    <Vig />
  </g>
);

/** "more than a thousand times the pressure you're feeling right now." */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.08)} fontFamily={DPFONT} fontWeight={900} textAnchor="middle">
      <text x={960} y={470} fontSize={140} fill={DP.white}>MORE THAN</text>
      <text x={960} y={700} fontSize={230} fill={DP.orange} opacity={clamp((t - ev(3.47, 2.82) + 4) / 8)}>1000×</text>
      <text x={960} y={830} fontSize={70} fill={DP.white} opacity={clamp((t - ev(4.52, 2.82)) / 8)}>THE PRESSURE</text>
    </g>
    <Vig />
  </g>
);

/** "That number is hard to feel, so try this." */
export const S03: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('HARD TO FEEL? / *TRY *THIS', [7.85, 8.19, 8.52, 9.79, 9.92].map((s) => ev(s, 6.5)))} size={140} />
);

const Thumb: React.FC<{ mark?: number }> = ({ mark = 0 }) => (
  <g stroke={DP.ink} strokeWidth={12} strokeLinejoin="round">
    <path d="M 700 1300 V 720 C 700 560 800 500 960 500 C 1120 500 1220 560 1220 720 V 1300 Z" fill={DP.skin} />
    <path d="M 800 760 C 800 620 860 580 960 580 C 1060 580 1120 620 1120 760 C 1120 850 1060 880 960 880 C 860 880 800 850 800 760 Z" fill="#F4D3C4" />
    <rect x={915} y={620} width={90} height={90} fill={DP.orange} fillOpacity={mark * 0.7} stroke={DP.orange} opacity={mark} strokeWidth={8} />
  </g>
);

const Truck: React.FC = () => (
  <g stroke={DP.ink} strokeWidth={11} strokeLinejoin="round">
    <path d="M -260 -250 H 80 V -70 H -260 Z" fill="#6E7F8D" />
    <path d="M 95 -190 H 200 L 260 -120 V -70 H 95 Z" fill={DP.orange} />
    <path d="M -270 -70 H 265 V -35 H -270 Z" fill="#2A3340" />
    {[-190, -80, 180].map((x) => <circle key={x} cx={x} cy={-35} r={35} fill="#12161C" />)}
  </g>
);

/** "Look at your thumbnail." */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.12, 960, 700)}>
      <Thumb mark={clamp((t - ev(10.43, 10.04)) / 8)} />
    </g>
    <DpLabelChip x={960} y={220} text="YOUR THUMBNAIL" t={t - ev(10.43, 10.04)} size={52} />
    <Vig />
  </g>
);

/** "Now picture a loaded truck balanced on it, several tonnes of weight on that one tiny square." One continuous shot. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.33;
  const drop = easeIn(clamp((t - ev(12.11, s0) + 6) / 16));
  const wob = Math.sin(t / 9) * 2.5 * clamp((t - ev(12.67, s0)) / 10);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.12, 960, 620)}>
        <Thumb mark={1} />
        <g transform={`translate(960 ${lerp(-200, 625, drop)}) rotate(${wob})`}>
          <Truck />
        </g>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(12.11, s0), text: 'A LOADED TRUCK', x: 420, y: 220, size: 52 },
        { at: ev(13.96, s0), text: 'SEVERAL TONNES', x: 420, y: 220, size: 58, accent: true },
        { at: ev(16.08, s0), text: 'ONE TINY SQUARE', x: 420, y: 220, size: 52 },
      ]} />
      <Vig />
    </g>
  );
};

/** "Then do the same to every other square on your body." Body fills with tiny loads. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.09;
  const k = clamp((t - ev(18.2, s0)) / 40);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1.1, 1)}>
        <clipPath id="dpP4Body">
          <circle cx={960} cy={230} r={95} />
          <path d="M 800 350 H 1120 L 1220 660 L 1140 680 L 1080 500 V 1010 H 990 L 960 720 L 930 1010 H 840 V 500 L 780 680 L 700 660 Z" />
        </clipPath>
        <g clipPath="url(#dpP4Body)">
          <rect x={650} y={100} width={620} height={950} fill="#5D7384" />
          {Array.from({ length: 16 * 24 }, (_, i) => rnd(41, i) < k ? (
            <rect key={i} x={680 + (i % 16) * 36} y={120 + Math.floor(i / 16) * 38} width={30} height={32} fill={DP.orange} stroke={DP.ink} strokeWidth={4} />
          ) : null)}
        </g>
      </g>
      <DpLabelChip x={420} y={540} text="EVERY SQUARE" sub="ON YOUR BODY" t={t - ev(18.2, s0)} size={52} />
      <Vig />
    </g>
  );
};

/** "That's why the part of the submersible you sit in is usually a thick metal ball." FOOT+LABEL. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S07" want="Real submersible on a ship deck, round crew sphere visible" search="deep sea submersible on deck" t={t} len={len} />
    <DpLabelChip x={960} y={900} text="USUALLY A THICK METAL BALL" t={t - ev(23.26, 20.44)} size={46} accent />
  </g>
);

const Ball: React.FC<{ r?: number }> = ({ r = 250 }) => (
  <g>
    <circle cx={960} cy={540} r={r} fill="#8B98A6" stroke={DP.ink} strokeWidth={14} />
    <circle cx={960} cy={540} r={r * 0.72} fill="#16222E" stroke={DP.ink} strokeWidth={10} />
    <path d={`M ${960 - r * 0.86} ${540 - r * 0.1} A ${r * 0.86} ${r * 0.86} 0 0 1 ${960 - r * 0.1} ${540 - r * 0.86}`} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={16} strokeLinecap="round" />
  </g>
);

/** "A ball shares the load evenly." */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.08)}>
      <Press t={t} r={285} n={16} />
      <Ball />
    </g>
    <DpLabelChip x={960} y={980} text="LOAD SHARED EVENLY" t={t - ev(26.12, 25.03)} size={46} />
    <Vig />
  </g>
);

/** "No corners, no flat walls, no weak side." */
export const S09: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('NO CORNERS / NO FLAT WALLS / *NO *WEAK *SIDE', [27.38, 27.63, 28.12, 28.4, 28.68, 29.09, 29.37, 29.64].map((s) => ev(s, 27.38)))} size={110} />
);

/** "Even a tiny box shape would give the ocean a corner to crush inward first." Empty box, corner folds in. No people. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.38;
  const c = easeIn(clamp((t - ev(34.03, s0)) / 14));
  const tx = lerp(1210, 1060, c);
  const ty = lerp(290, 450, c);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.14, 1100, 440)}>
        <path d={`M 710 290 L ${lerp(960, 930, c)} ${lerp(290, 310, c)} L ${tx} ${ty} L ${lerp(1210, 1185, c)} 540 L 1210 790 H 710 Z`} fill="#8B98A6" stroke={DP.ink} strokeWidth={14} strokeLinejoin="round" />
        <Press t={t} cx={tx} cy={ty} r={lerp(90, 30, c)} n={8} o={clamp((t - ev(32.55, s0)) / 8)} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(31.61, s0), text: 'A BOX SHAPE', x: 420, y: 220, size: 52 },
        { at: ev(33.41, s0), text: 'THE CORNER GOES FIRST', x: 420, y: 220, size: 46, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "So engineers shape the crew cabin like a thick titanium sphere." */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 0.9, 1.1)}>
      <Ball r={lerp(200, 270, easeInOut(clamp(t / 60)))} />
    </g>
    <DpLabelChip x={420} y={220} tx={760} ty={460} text="THICK TITANIUM" sub="CREW SPHERE" t={t - ev(37.94, 35.48)} size={52} accent />
    <Vig />
  </g>
);

/** "Simple geometry. Zero style points." */
export const S12: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('SIMPLE GEOMETRY / *ZERO STYLE POINTS', [39.23, 39.6, 40.4, 40.77, 41.14].map((s) => ev(s, 39.23)))} size={120} />
);

/** "But thick metal is heavy," */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={`translate(0 ${lerp(-60, 170, easeIn(clamp(t / len)))})`}>
      <Ball r={220} />
    </g>
    <DpLabelChip x={420} y={540} text="HEAVY" t={t - ev(43.48, 42.08)} size={70} accent />
    <Vig />
  </g>
);

export const S14 = foot('S14', 'Heavy equipment on a cable sinking below the surface', 'lowering equipment into sea underwater');

/** "So you wrap it in specialized syntactic foam," */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.08)}>
      <DpSubmersible x={960} y={560} scale={1.6} t={t} beam={0} foam={easeOut(clamp((t - ev(47.28, 46.8)) / 45))} />
    </g>
    <DpLabelChip x={960} y={180} text="SYNTACTIC FOAM" t={t - ev(48.69, 46.8)} size={56} accent />
    <Vig />
  </g>
);

/** "millions of microscopic hollow glass spheres packed into resin," Magnified view. */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.2)}>
      <clipPath id="dpP4Lens"><circle cx={960} cy={540} r={430} /></clipPath>
      <circle cx={960} cy={540} r={430} fill="#C7A24A" />
      <g clipPath="url(#dpP4Lens)">
        {Array.from({ length: 130 }, (_, i) => {
          const x = 540 + (i % 13) * 70 + (Math.floor(i / 13) % 2) * 35 + rnd(51, i) * 16;
          const y = 130 + Math.floor(i / 13) * 85 + rnd(52, i) * 16;
          const r = 22 + rnd(53, i) * 14;
          return (
            <g key={i} opacity={clamp((t - rnd(54, i) * 30) / 8)}>
              <circle cx={x} cy={y} r={r} fill="#BFE6F5" stroke={DP.ink} strokeWidth={5} />
              <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.22} fill="#fff" />
            </g>
          );
        })}
      </g>
      <circle cx={960} cy={540} r={430} fill="none" stroke={DP.white} strokeWidth={14} />
    </g>
    <ChipSeq t={t} chips={[
      { at: ev(51.27, 49.94), text: 'HOLLOW GLASS SPHERES', x: 960, y: 970, size: 46 },
      { at: ev(53.16, 49.94), text: 'PACKED INTO RESIN', x: 960, y: 970, size: 46, accent: true },
    ]} />
    <Vig />
  </g>
);

export const S17 = foot('S17', 'Submersible floating back up to the surface', 'submersible surfacing ocean');

const NODES = [
  { x: 960, y: 190, text: 'BIGGER SPHERE' },
  { x: 1400, y: 540, text: 'MORE FOAM' },
  { x: 960, y: 890, text: 'HEAVIER, WIDER' },
  { x: 520, y: 540, text: 'BIGGER BATTERIES' },
];
/** The design loop: nodes and arrows up to `lit` are on. */
const Loop: React.FC<{ lit: number; spin?: number }> = ({ lit, spin = 0 }) => (
  <g fontFamily={DPFONT} fontWeight={900} textAnchor="middle">
    <circle cx={960} cy={540} r={400} fill="none" stroke={DP.cyan} strokeWidth={8} strokeDasharray="28 22" strokeDashoffset={-spin} opacity={0.5} />
    {NODES.map((n, i) => (
      <g key={n.text} opacity={i < lit ? 1 : 0.18}>
        <rect x={n.x - 250} y={n.y - 60} width={500} height={120} rx={24} fill="#0C1A2A" stroke={i === lit - 1 ? DP.orange : DP.white} strokeWidth={6} />
        <text x={n.x} y={n.y + 16} fontSize={44} fill={DP.white}>{n.text}</text>
      </g>
    ))}
  </g>
);

/** "And that creates a frustrating loop." */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.1, 1)}><Loop lit={0} spin={t * 3} /></g>
    <DpLabelChip x={960} y={540} text="THE LOOP" t={t - ev(57.43, 56.1)} size={60} accent />
    <Vig />
  </g>
);

/** "More crew space needs a bigger sphere. A bigger sphere needs more foam." */
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.06)}>
      <Loop lit={t >= ev(61.27, 58.35) ? 2 : t >= ev(59.62, 58.35) ? 1 : 0} spin={t * 3} />
    </g>
    <Vig />
  </g>
);

/** "More foam means a heavier, wider machine that needs bigger batteries just to crawl through dense water." */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.81;
  const grow = easeInOut(clamp((t - ev(62.64, s0)) / 40));
  const batt = easeInOut(clamp((t - ev(64.75, s0)) / 24));
  return (
    <g>
      <Water t={t} />
      <DpSubmersible x={lerp(720, 1000, clamp(t / len))} y={540} scale={1.2 + 0.35 * grow} t={t} beam={200} foam={0.6 + 0.4 * grow} battery={0.3 + 0.7 * batt} />
      <ChipSeq t={t} chips={[
        { at: ev(62.64, s0), text: 'HEAVIER, WIDER', x: 960, y: 170, size: 52 },
        { at: ev(64.75, s0), text: 'BIGGER BATTERIES', x: 960, y: 170, size: 52 },
        { at: ev(66.32, s0), text: 'JUST TO CRAWL', x: 960, y: 170, size: 52, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "Bigger batteries mean even more foam." The loop closes. */
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.06, 1)}>
      <Loop lit={4} spin={t * 9} />
    </g>
    <DpLabelChip x={960} y={540} text="MORE FOAM, AGAIN" t={t - ev(68.81, 67.9)} size={28} accent />
    <Vig />
  </g>
);

export const S22 = foot('S22', 'Submersible being lifted onto a ship deck by crane', 'submersible recovery ship crane');

/** "you haven't built an underwater fighter jet." Ghost jet, crossed out. */
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 73.34;
  const x = easeOut(clamp((t - ev(77.01, s0) + 8) / 10));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.1)}>
        <path d="M 1500 540 L 1180 500 L 960 300 H 870 L 960 490 L 660 480 L 560 380 H 500 L 540 540 L 500 700 H 560 L 660 600 L 960 590 L 870 780 H 960 L 1180 580 Z" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 14" strokeLinejoin="round" />
        <path d={`M 560 260 L ${lerp(560, 1400, x)} ${lerp(260, 820, x)}`} stroke={DP.orange} strokeWidth={30} strokeLinecap="round" opacity={x > 0 ? 1 : 0} />
      </g>
      <DpLabelChip x={960} y={950} text="NOT A FIGHTER JET" t={t - ev(76.41, s0)} size={52} />
      <Vig />
    </g>
  );
};

/** "You've built a very expensive elevator that barely steers." */
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(t, len, 1, 1.07)}>
    <DpTextCard t={t} lines={dpWords('A VERY EXPENSIVE / *ELEVATOR / THAT BARELY STEERS', [78.13, 78.36, 78.74, 79.26, 79.92, 80.34, 81.02].map((s) => ev(s, 77.66)))} size={120} />
  </g>
);
