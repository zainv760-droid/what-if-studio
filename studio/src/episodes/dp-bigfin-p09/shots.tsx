import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import {
  DP, DpBeam, DpFootageSlot, DpLabelChip, DpMarineSnow, DpSquid, DpSubmersible, DpTextCard, dpWords,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';

// dp-bigfin-p09 (lamps, marine snow glare, the animal's side). Shot list: channels/danger-professor/parts/dp-bigfin-p09.md.
const SLUG = 'dp-bigfin-p09';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => (
  <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />
);
const Black = () => <rect width={1920} height={1080} fill="#010307" />;

/** one continuous push: dark sub, then lamps blaze and the camera light blinks */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.067;
  const on = easeOut(clamp((t - ev(3.88, s0)) / 24));
  const rec = t >= ev(5.67, s0);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 0.92, 1.18, 900, 540)}>
        <DpSubmersible x={760} y={560} scale={1.5} t={t} battery={clamp((t - ev(2.64, s0)) / 20)} lights={on} beam={900 * on} />
        {rec && Math.floor(t / 15) % 2 === 0 ? <circle cx={860} cy={500} r={14} fill="#E5484D" /> : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(2.12, s0), text: "YOU'RE THERE", x: 960, y: 920, size: 52 },
        { at: ev(2.77, s0), text: 'BATTERY FULL', x: 960, y: 920, size: 52 },
        { at: ev(3.88, s0), text: 'LAMPS BLAZING', x: 960, y: 920, size: 54, accent: true },
        { at: ev(5.67, s0), text: 'CAMERA ROLLING', x: 960, y: 920, size: 54 },
      ]} />
      <Vig />
    </g>
  );
};

/** view out of the window: a small lit volume, then solid black */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 7.93;
  const k = easeInOut(clamp((t - ev(10.02, s0)) / 40));
  return (
    <g>
      <Black />
      <g transform={camT(t, len, 1, 1.12)}>
        <radialGradient id="p09lit">
          <stop offset="0" stopColor="#2E6C8E" />
          <stop offset="0.6" stopColor="#0C2A40" />
          <stop offset="1" stopColor="#010307" />
        </radialGradient>
        <circle cx={960} cy={540} r={lerp(820, 520, k)} fill="url(#p09lit)" />
        <DpMarineSnow t={t} n={60} opacity={0.5 * (1 - k * 0.5)} fall={0.4} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(9.05, s0), text: 'A FEW METERS', x: 960, y: 900, size: 56 },
        { at: ev(10.72, s0), text: 'SOLID BLACK', x: 960, y: 900, size: 64, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S03" want="Clear blue swimming pool seen underwater" search="swimming pool underwater clear" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="NOT LIKE A POOL" t={t - ev(14.32, 12.43)} size={56} />
  </g>
);

export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S04" want="Marine snow drifting in ROV lights (stand-in)" search="marine snow ROV lights" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="MARINE SNOW" t={t - ev(16.59, 15.56)} size={66} accent />
  </g>
);

/** magnified view: the three things marine snow is made of, one at a time */
const Flake: React.FC<{ kind: number; t: number }> = ({ kind, t }) => (
  <g stroke={DP.ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${Math.sin(t / 26 + kind) * 7})`}>
    {kind === 0 ? (
      <g>
        <ellipse rx={118} ry={66} fill="#7F9C86" />
        <path d="M -110 -10 q -50 -30 -74 -70 M -112 14 q -56 14 -80 56" fill="none" stroke="#7F9C86" strokeWidth={9} />
        <path d="M -60 -30 q 40 20 0 56 M 0 -40 q 40 30 0 76 M 56 -30 q 24 22 0 52" fill="none" strokeWidth={5} opacity={0.55} />
      </g>
    ) : kind === 1 ? (
      <g fill="#D8CFC0">
        <path d="M -110 40 L -60 -70 L 10 -20 L -20 60 Z" />
        <path d="M 30 -60 L 118 -30 L 70 34 Z" />
        <path d="M 20 40 L 100 70 L 40 96 Z" />
      </g>
    ) : (
      <g fill="#8A6B47">
        {[[-60, 10, 52], [20, -24, 44], [70, 40, 36], [-4, 54, 28]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.72} />)}
      </g>
    )}
  </g>
);
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.29;
  const items = [
    { at: ev(21.04, s0), x: 420, label: 'DEAD PLANKTON' },
    { at: ev(21.91, s0), x: 960, label: 'CRUSHED SHELLS' },
    { at: ev(23.35, s0), x: 1500, label: 'ANIMAL WASTE' },
  ];
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.08)}>
        <DpMarineSnow t={t} n={70} opacity={0.5} size={1.8} fall={0.5} />
        {items.map((it, i) => {
          const k = easeOut(clamp((t - it.at) / 10));
          return (
            <g key={it.label} opacity={k} transform={`translate(${it.x} ${470 + (1 - k) * -90})`}>
              <circle r={235} fill="#06131F" stroke={DP.white} strokeWidth={6} />
              <Flake kind={i} t={t} />
            </g>
          );
        })}
      </g>
      {items.map((it, i) => <DpLabelChip key={it.label} x={it.x} y={820} text={it.label} t={t - it.at} size={42} accent={i === 2} />)}
      <Vig />
    </g>
  );
};

/** camera rises from black water toward the sunlit surface while snow keeps falling */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp(t / Math.max(1, len - 8)));
  return (
    <g>
      <Water t={t} depth={lerp(9000, 100, k)} fall={1.6} />
      <g transform={`translate(0 ${lerp(-700, 0, k)})`} opacity={k}>
        <path d="M -100 60 Q 480 20 960 60 T 2020 60" fill="none" stroke="#BEE8F5" strokeWidth={10} strokeOpacity={0.7} />
        {[360, 760, 1180, 1560].map((x, i) => <path key={x} d={`M ${x} 60 l ${-60 + i * 24} 720 h 130 Z`} fill="#BEE8F5" opacity={0.09} />)}
      </g>
      <DpLabelChip x={960} y={880} text="FROM THE SUNLIT OCEAN ABOVE" t={t - ev(25.19, 24.03)} size={48} />
      <Vig />
    </g>
  );
};

/** side view: the beam hits the flakes, light bounces straight back into the lens */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 26.84;
  const hit = clamp((t - ev(28.08, s0)) / 14);
  const back = t - ev(30.5, s0);
  const LENS = { x: 700, y: 610 };
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.16, 900, 570)}>
        <DpSubmersible x={420} y={540} scale={1.4} t={t} beam={1300} lights={1} />
        <DpMarineSnow t={t} n={150} opacity={0.75} size={1.3} fall={0.5} glare={{ x: 670, y: 615, angle: 8, spread: 22, len: 1200, k: hit }} />
        {back >= 0
          ? Array.from({ length: 7 }, (_, i) => {
              const k = ((back / 22 + i / 7) % 1);
              const sx = 1100 + rnd(91, i) * 480;
              const sy = 470 + rnd(92, i) * 340;
              const x = lerp(sx, LENS.x, k);
              const y = lerp(sy, LENS.y, k);
              const dx = (LENS.x - sx) * 0.1;
              const dy = (LENS.y - sy) * 0.1;
              return <path key={i} d={`M ${x - dx} ${y - dy} L ${x} ${y}`} stroke="#FFFFFF" strokeWidth={9} strokeLinecap="round" opacity={0.85} />;
            })
          : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(27.1, s0), text: 'FLOODLIGHTS', x: 1440, y: 210, size: 52 },
        { at: ev(30.5, s0), text: 'BOUNCE RIGHT BACK', x: 1440, y: 210, size: 52, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S08" want="Car high beams glaring back in thick fog at night" search="car high beam fog night" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="HIGH BEAMS IN FOG" t={t - ev(33.43, 32.49)} size={56} />
  </g>
);

/** into the lens: light power climbs, glare climbs faster */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.26;
  const k = easeIn(clamp(t / Math.max(1, len - 14)));
  const bar = (y: number, label: string, v: number, color: string) => (
    <g>
      <text x={430} y={y + 24} fill={DP.white} fontFamily="Montserrat" fontWeight={900} fontSize={56} textAnchor="end">{label}</text>
      <rect x={480} y={y - 30} width={1100} height={72} rx={16} fill="#06131F" stroke={DP.white} strokeWidth={6} />
      <rect x={492} y={y - 18} width={1076 * v} height={48} rx={10} fill={color} />
    </g>
  );
  return (
    <g>
      <Water t={t} />
      <DpMarineSnow t={t} n={140} opacity={0.4 + k * 0.5} size={1.5 + k} fall={0.4} />
      <rect width={1920} height={1080} fill="#D7E8F7" opacity={k * 0.55} />
      <rect x={180} y={650} width={1560} height={300} rx={30} fill="#03080F" opacity={0.9} />
      {bar(730, 'LIGHT', 0.25 + 0.55 * clamp(t / Math.max(1, ev(36.69, s0))), DP.cyan)}
      {bar(865, 'GLARE', 0.08 + 0.92 * k, DP.orange)}
    </g>
  );
};

export const S10: React.FC<ShotProps> = ({ t }) =>
  card(t, 38.48, "NOW THINK ABOUT THIS / FROM THE *ANIMAL’S *SIDE.", [38.48, 38.69, 38.91, 39.25, 39.47, 39.68, 39.89, 40.37], 120);

export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S11" want="Deep-sea animal in almost total darkness (stand-in)" search="deep sea creature darkness" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="TOTAL DARKNESS" t={t - ev(43.09, 41.01)} size={60} />
  </g>
);

/** black water, two eyes, one tiny pulse far away */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.24;
  const p = t - ev(46.69, s0);
  const pulse = p < 0 ? 0 : Math.max(0, Math.sin((p / 40) * Math.PI)) ** 2;
  return (
    <g>
      <Black />
      <g transform={camT(t, len, 1.14, 1, 960, 540)}>
        <g opacity={0.4}><DpSquid kind="vampire" x={560} y={620} scale={1.25} t={t} spread={0.25} glow={1} /></g>
        <circle cx={1420} cy={360} r={14 + 70 * pulse} fill={DP.cyan} opacity={0.22 * pulse} />
        <circle cx={1420} cy={360} r={5 + 8 * pulse} fill="#CFF8FF" opacity={0.45 + 0.55 * pulse} />
        <DpMarineSnow t={t} n={35} opacity={0.15} fall={0.3} />
      </g>
      <DpLabelChip x={1380} y={800} tx={1420} ty={400} text="ONE TINY PULSE" t={p} size={48} accent />
      <Vig />
    </g>
  );
};

/** animal's point of view: the lit box drops out of the top of the frame */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.44;
  const k = easeInOut(clamp((t - ev(50.18, s0)) / Math.max(1, ev(54.29, s0) - ev(50.18, s0))));
  const blind = easeIn(clamp((t - ev(51.98, s0)) / 30));
  const shake = t > ev(51.06, s0) ? Math.sin(t * 2.3) * 5 : 0;
  const y = lerp(-420, 400, k);
  return (
    <g>
      <Black />
      <DpMarineSnow t={t} n={60} opacity={0.15 + blind * 0.4} fall={0.3} />
      <g transform={`translate(${shake} 0)`}>
        <DpBeam x={770} y={y + 310} angle={112} len={1100} spread={24} o={blind} />
        <DpBeam x={1150} y={y + 310} angle={68} len={1100} spread={24} o={blind} />
        <DpSubmersible x={960} y={y} scale={1.9} t={t} beam={0} lights={blind} />
        {[770, 960, 1150].map((x) => (
          <g key={x} opacity={blind}>
            <circle cx={x} cy={y + 310} r={110} fill="#EAF4FF" opacity={0.28} />
            <circle cx={x} cy={y + 310} r={32} fill="#FFFFFF" />
          </g>
        ))}
      </g>
      <rect width={1920} height={1080} fill="#EAF4FF" opacity={blind * 0.14} />
      <g opacity={0.9}><DpSquid kind="vampire" x={330} y={880} scale={0.8} t={t} spread={0.4} glow={1} /></g>
      <ChipSeq t={t} chips={[
        { at: ev(51.06, s0), text: 'ROARING', x: 1560, y: 860, size: 62 },
        { at: ev(51.52, s0), text: 'HUMMING', x: 1560, y: 860, size: 62 },
        { at: ev(51.98, s0), text: 'BLINDING', x: 1560, y: 860, size: 70, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S14: React.FC<ShotProps> = ({ t }) =>
  card(t, 55.29, 'WOULD YOU SWIM / TOWARD *THAT?', [55.29, 55.48, 55.66, 55.84, 56.14], 150);

export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S15" want="Squid jetting away fast in dark water (stand-in)" search="squid swimming away dark" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="CLEAR OUT" t={t - ev(58.75, 57.07)} size={66} accent />
  </g>
);

/** the lights finally arrive: empty water */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / Math.max(1, len - 10)));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.08)}>
        <DpSubmersible x={lerp(-220, 380, k)} y={540} scale={1.2} t={t} beam={1300} />
        <DpMarineSnow t={t} n={80} opacity={0.5} fall={0.4} glare={{ x: lerp(-220, 380, k) + 214, y: 606, angle: 8, spread: 18, len: 1100, k: 0.5 }} />
      </g>
      <DpLabelChip x={1200} y={300} text="BEFORE THE LIGHTS REACH THEM" t={t - ev(60.87, 59.26)} size={56} />
      <Vig />
    </g>
  );
};
