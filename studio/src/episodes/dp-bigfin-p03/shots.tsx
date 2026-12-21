import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DpDeepWater, DpDepthGauge, DpFootageSlot, DpLabelChip, DpMarineSnow, DpSoundWave, DpSpermWhale,
  DpSubmersible, DpSquid, DpTextCard, DpVampireSquid, DP_DEPTH_MARKS, SPERMWHALE_POINTS, depthAt, dpWords,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';

// dp-bigfin-p03 (1000 m -> hadal). Shot list: channels/danger-professor/parts/dp-bigfin-p03.md.
const SLUG = 'dp-bigfin-p03';
const Vig = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;
const foot = (id: string, want: string, search: string): React.FC<ShotProps> => ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id={id} want={want} search={search} t={t} len={len} />
);

export const S01 = foot('S01', 'Sperm whale diving down into dark blue water', 'sperm whale underwater');

/** "in total darkness, using sound." Clicks travel from the whale's nose to a squid. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpDeepWater depth={2000} />
    <DpMarineSnow t={t} n={50} opacity={0.2} />
    <g transform={camT(t, len, 1, 1.08)}>
      <DpSpermWhale x={650} y={520} scale={0.6} t={t} />
      <DpSoundWave x={650 + SPERMWHALE_POINTS.nose.x * 0.6} y={520 + SPERMWHALE_POINTS.nose.y * 0.6} t={t} kind="click" angle={0} spread={32} len={620} life={40} />
      <DpSquid x={1620} y={540} scale={0.55} flip t={t} opacity={0.55} />
    </g>
    <DpLabelChip x={960} y={900} text="HUNTING BY SOUND" t={t - ev(4.53, 3.4)} size={52} />
    <Vig />
  </g>
);

export const S03 = foot('S03', 'Sperm whale at the surface lifting its tail to start a deep dive', 'sperm whale tail dive');

/** "holding their breath and diving into absolute black for over an hour." */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / len);
  return (
    <g>
      <DpDeepWater depth={lerp(300, 2500, k)} />
      <DpMarineSnow t={t} n={80} fall={-2} opacity={0.35} />
      <DpSpermWhale x={lerp(700, 1150, k)} y={lerp(300, 720, easeInOut(k))} scale={0.62} rot={32} t={t} opacity={lerp(1, 0.45, k)} />
      <ChipSeq t={t} chips={[
        { at: ev(8.35, 8.35) + 4, text: 'HOLDING ITS BREATH', x: 560, y: 880, size: 50 },
        { at: ev(10.32, 8.35), text: 'INTO ABSOLUTE BLACK', x: 560, y: 880, size: 50, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "And yet even they turn around long before the depth we're heading to." Whale turns up; the sub keeps going. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const turn = easeInOut(clamp((t - ev(13.95, 12.68)) / 30));
  const up = clamp((t - ev(14.16, 12.68)) / 80);
  return (
    <g>
      <DpDeepWater depth={2500} />
      <DpMarineSnow t={t} n={80} fall={-1.6} opacity={0.3} />
      <DpSpermWhale x={lerp(620, 800, up)} y={lerp(440, 220, up)} scale={0.5} rot={lerp(30, -45, turn)} t={t} />
      <DpSubmersible x={1300} y={lerp(380, 900, clamp(t / len))} scale={0.55} t={t} beam={300} />
      <DpLabelChip x={620} y={860} text="EVEN THEY TURN BACK" t={t - ev(13.95, 12.68)} size={50} accent />
      <DpDepthGauge depth={depthAt(t, [[0, 2000], [len, 2800]])} t={t} readout={false} marks={DP_DEPTH_MARKS.slice(0, 2)} />
      <Vig />
    </g>
  );
};

/** "A little deeper, you drift past strangers that barely look related to surface squid." */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const d = (t / len) * 500;
  return (
    <g>
      <DpDeepWater depth={3000} />
      <DpMarineSnow t={t} n={80} fall={-1.4} opacity={0.3} />
      <DpVampireSquid x={420} y={820 - d} scale={0.8} t={t} opacity={0.6} spread={0.3} />
      <DpVampireSquid x={1480} y={1060 - d} scale={0.55} t={t + 40} opacity={0.45} spread={0.9} />
      <g transform={camT(t, len, 1, 1.1)}>
        <DpSubmersible x={960} y={480} scale={0.7} t={t} beam={500} />
      </g>
      <DpLabelChip x={960} y={940} text="STRANGERS" t={t - ev(18.64, 17.37)} size={52} />
      <Vig />
    </g>
  );
};

/** "The vampire squid, named for its dark webbing and glowing blue eyes," */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.32;
  const open = easeInOut(clamp((t - ev(24.86, s0)) / 30));
  return (
    <g>
      <DpDeepWater depth={3000} />
      <DpMarineSnow t={t} n={60} opacity={0.25} />
      <g transform={camT(t, len, 1, 1.14, 960, 480)}>
        <DpVampireSquid x={960} y={450} scale={1.7} t={t} spread={0.25 + 0.65 * open} glow={clamp(0.25 + (t - ev(25.69, s0)) / 14)} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(22.85, s0), text: 'VAMPIRE SQUID', x: 370, y: 190, size: 50, accent: true },
        { at: ev(24.86, s0), text: 'DARK WEBBING', x: 370, y: 190, size: 44 },
        { at: ev(25.69, s0), text: 'GLOWING BLUE EYES', x: 370, y: 190, size: 40 },
      ]} />
      <Vig />
    </g>
  );
};

/** "doesn't chase prey at all." */
export const S08: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords("IT DOESN'T / *CHASE PREY", [26.6, 26.6, 26.86, 27.12].map((s) => ev(s, 26.6)))} size={140} />
);

/** "It floats slowly in low- oxygen water," */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpDeepWater depth={3000} />
    <DpMarineSnow t={t} n={90} fall={0.5} opacity={0.35} />
    <g transform={camT(t, len, 1.08, 1, 960, 540, 60, 0)}>
      <DpVampireSquid x={lerp(760, 980, clamp(t / len))} y={520 + Math.sin(t / 30) * 25} scale={1.1} t={t} spread={0.55} filament />
    </g>
    <DpLabelChip x={960} y={920} text="LOW-OXYGEN WATER" t={t - ev(30.48, 28.4)} size={50} />
    <Vig />
  </g>
);

/** "collecting drifting scraps of dead matter out of the dark." */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S10" want="Marine snow: tiny scraps drifting down through black water" search="marine snow deep sea" t={t} len={len} />
    <DpLabelChip x={960} y={900} text="SCRAPS OF DEAD MATTER" t={t - ev(32.67, 31.34)} size={48} />
  </g>
);

/** "At four thousand meters, you enter the abyss." */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.37;
  const d = depthAt(t, [[0, 3000], [ev(36.51, s0), 4000]]);
  return (
    <g>
      <DpDeepWater depth={d} />
      <DpMarineSnow t={t} n={80} fall={-2.4} opacity={0.35} />
      <g transform={camT(t, len, 1, 1.08)}>
        <DpSubmersible x={760} y={520} scale={0.75} t={t} beam={500} />
      </g>
      <DpLabelChip x={760} y={900} text="THE ABYSS" sub="4000 M" t={t - ev(37.83, s0)} size={60} accent />
      <DpDepthGauge depth={d} t={t} marks={DP_DEPTH_MARKS.slice(0, 3)} readout={d > 3999} />
      <Vig />
    </g>
  );
};

const Floor: React.FC<{ gap?: number }> = ({ gap = 0 }) => (
  <g fill="#1B232B" stroke={DP.ink} strokeWidth={12} strokeLinejoin="round">
    {gap < 1 ? <path d="M -200 800 L 500 790 L 960 800 L 1420 812 L 2120 800 V 1300 H -200 Z" /> : null}
    {gap < 1 ? null : <path d={`M -200 800 L 500 790 L ${960 - gap} 800 L ${930 - gap} 900 L ${975 - gap * 0.7} 1300 L -200 1300 Z`} />}
    {gap < 1 ? null : <path d={`M 2120 800 L 1420 812 L ${960 + gap} 800 L ${930 + gap} 900 L ${975 + gap * 0.7} 1300 L 2120 1300 Z`} />}
  </g>
);

/** "Across most of the planet, this is where the ride ends," */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpDeepWater depth={4000} />
    <DpMarineSnow t={t} n={50} opacity={0.25} />
    <g transform={camT(t, len, 1.1, 1)}>
      <DpSubmersible x={960} y={lerp(300, 682, easeOut(clamp(t / (len - 10))))} scale={0.65} t={t} beam={350} />
      <Floor />
    </g>
    <DpLabelChip x={960} y={180} text="MOST OF THE PLANET: THE RIDE ENDS" t={t - ev(40.11, 38.73)} size={42} />
    <Vig />
  </g>
);

/** "because this is roughly where the seafloor is." */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S13" want="Flat muddy deep seafloor seen from an ROV" search="deep sea floor ROV sediment" t={t} len={len} />
    <DpLabelChip x={960} y={900} text="ROUGHLY WHERE THE SEAFLOOR IS" t={t - ev(42.25, 41.45)} size={44} />
  </g>
);

/** "But not here." */
export const S14: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('BUT NOT *HERE', [44.15, 44.39, 44.64].map((s) => ev(s, 44.15)))} size={160} />
);

/** "Here the floor splits open, and you keep falling." */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 45.56;
  const gap = easeInOut(clamp((t - ev(46.46, s0)) / 32)) * 360;
  const fall = easeInOut(clamp((t - ev(47.55, s0)) / 40));
  return (
    <g>
      <DpDeepWater depth={lerp(4000, 6000, fall)} />
      <DpMarineSnow t={t} n={60} fall={-2 - fall * 3} opacity={0.3} />
      <g transform={camT(t, len, 1, 1.1, 960, 800)}>
        <DpSubmersible x={960} y={lerp(682, 930, fall)} scale={0.65} t={t} beam={350} />
        <Floor gap={gap} />
      </g>
      <Vig />
    </g>
  );
};

/** "Past six thousand meters you cross into the hadal zone," */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.17;
  const d = depthAt(t, [[0, 4800], [ev(50.38, s0), 6000]]);
  return (
    <g>
      <DpDeepWater depth={d} />
      <DpMarineSnow t={t} n={90} fall={-3} opacity={0.35} />
      <g transform={camT(t, len, 1, 1.07)}>
        <DpSubmersible x={760} y={520} scale={0.7} t={t} beam={450} />
      </g>
      <DpLabelChip x={760} y={900} text="HADAL ZONE" sub="PAST 6000 M" t={t - ev(52.04, s0)} size={60} accent />
      <DpDepthGauge depth={d} t={t} readout={Math.abs(d - 6000) < 1} />
      <Vig />
    </g>
  );
};

/** "named after Hades." */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(t, len, 1, 1.08)}>
    <DpTextCard t={t} lines={dpWords('HADAL = *HADES', [52.98, 53.3, 53.63].map((s) => ev(s, 52.98)))} size={150} />
  </g>
);

/** "The Greeks picked him to rule the underworld." Simple column-and-throne icon. */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpDeepWater depth={11000} />
    <g transform={camT(t, len, 1, 1.12)} fill="#2A3340" stroke="#8FA6B8" strokeWidth={8} strokeLinejoin="round">
      {[360, 600, 1320, 1560].map((x) => (
        <g key={x}>
          <path d={`M ${x - 55} 300 H ${x + 55} V 340 H ${x + 36} V 800 H ${x + 55} V 850 H ${x - 55} V 800 H ${x - 36} V 340 H ${x - 55} Z`} />
        </g>
      ))}
      <path d="M 840 850 V 430 L 900 340 L 960 420 L 1020 340 L 1080 430 V 850 H 1035 V 660 H 885 V 850 Z" />
    </g>
    <DpLabelChip x={960} y={180} text="RULER OF THE UNDERWORLD" t={t - ev(55.34, 54.18)} size={50} />
    <DpMarineSnow t={t} n={40} fall={-1} opacity={0.25} />
    <Vig />
  </g>
);

/** "Scientists picked him to name the trenches." Trench profile. */
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpDeepWater depth={6000} />
    <g transform={camT(t, len, 1, 1.08, 960, 700)}>
      <path d="M -200 420 L 520 440 L 760 600 L 900 930 L 960 960 L 1030 920 L 1180 590 L 1420 450 L 2120 430 V 1300 H -200 Z" fill="#1B232B" stroke={DP.ink} strokeWidth={12} strokeLinejoin="round" />
      <path d="M 790 670 L 900 930 L 960 960 L 1030 920 L 1140 670 Z" fill={DP.cyan} opacity={0.25 * clamp((t - ev(58.24, 56.59)) / 12)} />
    </g>
    <DpLabelChip x={960} y={220} tx={960} ty={800} text="HADAL TRENCHES" t={t - ev(58.24, 56.59)} size={52} />
    <Vig />
  </g>
);

export const S20 = foot('S20', 'Almost black water, faint particles, uneasy', 'dark underwater abyss');

/** "And from here, you still have almost five kilometers left to fall." */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.34;
  const k = easeInOut(clamp((t - ev(63.13, s0)) / 36));
  return (
    <g>
      <DpDeepWater depth={6000} />
      <DpMarineSnow t={t} n={60} fall={-2} opacity={0.25} />
      <g transform={camT(t, len, 1, 1.06)}>
        <DpSubmersible x={700} y={230} scale={0.55} t={t} beam={250} />
        <line x1={700} y1={340} x2={700} y2={lerp(340, 940, k)} stroke={DP.cyan} strokeWidth={8} strokeDasharray="24 18" />
        <path d="M 300 970 H 1100" stroke="#8FA6B8" strokeWidth={10} opacity={k} />
      </g>
      <DpLabelChip x={1300} y={620} text="ALMOST 5 KM" sub="LEFT TO FALL" t={t - ev(63.13, s0)} size={70} accent />
      <Vig />
    </g>
  );
};
