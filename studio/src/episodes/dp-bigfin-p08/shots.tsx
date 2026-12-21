import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import {
  DP, DPFONT, DpAUV, DpFootageSlot, DpLabelChip, DpROV, DpSonarGrid, DpTether, DpTextCard, dpWords, auvPath,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';
import { Sea, Ship } from '../dp-bigfin-p07/common';

// dp-bigfin-p08 (cable tether, snap, AUVs, sonar maps). Shot list: channels/danger-professor/parts/dp-bigfin-p08.md.
const SLUG = 'dp-bigfin-p08';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => (
  <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />
);

/** "The other option is a cable, ... long enough to cross the entire depth." one continuous pan down the line */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - ev(2.96, 0.43)) / Math.max(1, len - ev(2.96, 0.43) - 10)));
  return (
    <g>
      <Water t={t} fall={-k * 8} />
      <g transform={`translate(0 ${-k * 1600})`}>
        <g opacity={1 - clamp(k * 1.3)}><Sea t={t} y={330} /></g>
        <DpTether t={t} x1={960} y1={320} x2={1060} y2={2300} tug={0.2} />
        <Ship x={940} y={330} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(1.67, 0.43), text: 'FIBER-OPTIC TETHER', x: 500, y: 620, size: 50 },
        { at: ev(6.26, 0.43), text: 'THE ENTIRE DEPTH', x: 500, y: 620, size: 52, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "It gives you live video, which is incredible." */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S02" want="Live deep-sea ROV video on control room screens (stand-in)" search="ROV control room screens" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="LIVE VIDEO" t={t - ev(8.3, 7.67)} size={66} accent />
  </g>
);

/** "Right up until the ocean finds something to grab." */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - ev(13.15, 12.05)) / 70));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.14, 960, 700)}>
        <DpTether t={t} x1={960} x2={960} y2={730} tug={0.1} />
        <path d={`M ${-600 + 420 * k} 180 L ${250 + 420 * k} 520 L ${120 + 420 * k} 660 L ${330 + 420 * k} 1150 H -700 Z`} fill="#1C2836" stroke={DP.ink} strokeWidth={10} />
        <path d={`M ${2500 - 420 * k} 330 L ${1700 - 420 * k} 640 L ${1820 - 420 * k} 790 L ${1620 - 420 * k} 1150 H 2600 Z`} fill="#1C2836" stroke={DP.ink} strokeWidth={10} />
      </g>
      <DpLabelChip x={960} y={980} text="SOMETHING TO GRAB" t={t - ev(13.77, 12.05)} size={46} />
      <Vig />
    </g>
  );
};

/** "Deep currents tug on that miles-long line." */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.06, 1.1, 960, 540, -60, 0)}>
      {Array.from({ length: 18 }, (_, i) => {
        const x = ((rnd(41, i) * 2400 + t * (14 + rnd(42, i) * 10)) % 2600) - 340;
        return <path key={i} d={`M ${x} ${rnd(43, i) * 1080} q 90 -18 ${160 + rnd(44, i) * 120} 0`} fill="none" stroke={DP.cyan} strokeWidth={5} strokeOpacity={0.3} strokeLinecap="round" />;
      })}
      <DpTether t={t} x1={820} x2={1180} y2={830} tug={easeOut(clamp(t / 30))} />
    </g>
    <DpLabelChip x={420} y={420} text="DEEP CURRENTS" t={t - ev(15.7, 15.34)} size={52} accent />
    <Vig />
  </g>
);

/** "Waves on the surface yank it up and down." */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S05" want="Ship heaving up and down on rough waves (stand-in)" search="ship rough sea waves" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="UP AND DOWN" t={t - ev(20.33, 18.93)} size={56} />
  </g>
);

/** "And if it drifts against a sharp ridge of volcanic rock and snaps," */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.51;
  const drift = easeInOut(clamp(t / Math.max(1, ev(23.34, s0))));
  const snap = clamp((t - ev(25.35, s0)) / Math.max(1, len - ev(25.35, s0)));
  const shake = snap > 0 && snap < 0.4 ? Math.sin(t * 3) * 12 : 0;
  return (
    <g>
      <Water t={t} />
      <g transform={`translate(${shake} 0)`}>
        <g transform={camT(t, len, 1, 1.12, 1050, 560)}>
          {/* own, lighter ridge: the kit rock is too dark to read */}
          <path transform={`translate(${lerp(1500, 940, drift)} 560)`} d="M -20 0 L 70 -46 L 130 10 L 230 -30 L 420 600 H -40 L 30 130 Z" fill="#2C3947" stroke={DP.ink} strokeWidth={10} strokeLinejoin="round" />
          <DpTether t={t} x1={760} x2={lerp(760, 1020, drift)} y2={820} tug={0.3} snag={{ x: lerp(1500, 940, drift), y: 560 }} rock={false} snap={snap * 0.6} />
        </g>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(24.17, s0), text: 'VOLCANIC ROCK', x: 1480, y: 300, size: 50 },
        { at: ev(25.35, s0), text: 'SNAP', x: 1480, y: 300, size: 80, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "you can't send a diver down to untangle it." */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const x = clamp((t - ev(26.17, 25.97)) / 10);
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1.2, 1, 960, 300)}>
        <g transform={`translate(960 ${250 + Math.sin(t / 18) * 8}) rotate(58)`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
          <path d="M -20 30 L -50 140 L -86 168 M 20 30 L 40 140 L 20 176" fill="none" stroke={DP.ink} strokeWidth={40} strokeLinecap="round" />
          <path d="M -20 30 L -50 140 L -86 168 M 20 30 L 40 140 L 20 176" fill="none" stroke="#2C3E52" strokeWidth={24} strokeLinecap="round" />
          <rect x={-48} y={-70} width={42} height={110} rx={20} fill={DP.orange} />
          <rect x={-30} y={-80} width={66} height={120} rx={28} fill="#2C3E52" />
          <circle cy={-120} r={40} fill="#2C3E52" />
          <rect x={-4} y={-138} width={40} height={30} rx={10} fill="#8FD8EA" />
        </g>
        <path d="M 960 520 V 900" stroke={DP.white} strokeOpacity={0.4} strokeWidth={8} strokeDasharray="8 22" strokeLinecap="round" />
        <path d="M 870 620 L 1050 800 M 1050 620 L 870 800" stroke={DP.orange} strokeWidth={28} strokeLinecap="round" opacity={x} />
        <DpROV x={960} y={990} scale={0.55} t={t} rot={18} lights={0.3} />
      </g>
      <DpLabelChip x={1440} y={320} text="NO DIVER" t={t - ev(26.76, 25.97)} size={60} accent />
      <Vig />
    </g>
  );
};

/** "You just cut the cord and say goodbye to millions of dollars of robotics." */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 28.62;
  const cut = ev(29.11, s0);
  const k = easeIn(clamp((t - cut) / Math.max(1, len - cut)));
  return (
    <g>
      <Water t={t} fall={-k * 6} />
      <g transform={camT(t, len, 1, 1.1)}>
        <path d={`M 960 -40 C 1000 100 930 200 ${960 - (t >= cut ? 30 : 0)} 300`} fill="none" stroke="#E2A62B" strokeWidth={8} />
        <g opacity={1 - k * 0.75}>
          <path d={`M 960 ${t >= cut ? 340 + k * 620 : 300} q 40 40 0 ${90}`} fill="none" stroke="#E2A62B" strokeWidth={8} />
          <DpROV x={960} y={480 + k * 620} scale={1.2 - k * 0.3} t={t} rot={k * 30} lights={t >= cut ? 1 - clamp(k * 3) : 1} />
        </g>
        {t >= cut && t < cut + 10 ? <circle cx={950} cy={320} r={20 + (t - cut) * 8} fill="none" stroke={DP.yellow} strokeWidth={8} /> : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: cut, text: 'CUT THE CORD', x: 440, y: 380, size: 52 },
        { at: ev(30.81, s0), text: 'MILLIONS OF DOLLARS', x: 440, y: 380, size: 48, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "So engineers try a third option." */
export const S09: React.FC<ShotProps> = ({ t }) => card(t, 33.32, 'A *THIRD OPTION', [34.45, 34.72, 34.99], 160);

/** "Cut the robot loose and let it think for itself." */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.84;
  const k = easeIn(clamp((t - ev(36.73, s0)) / Math.max(1, len - ev(36.73, s0))));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1.08, 1)}>
        <path d={`M 700 -40 C 760 150 660 250 ${700 - k * 140} ${430 - k * 120}`} fill="none" stroke="#E2A62B" strokeWidth={8} />
        <DpAUV x={lerp(760, 1400, k)} y={560} scale={1.4} t={t} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(36.73, s0), text: 'NO CABLE', x: 960, y: 900, size: 60 },
        { at: ev(37.97, s0), text: 'THINKS FOR ITSELF', x: 960, y: 900, size: 54, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "Autonomous underwater vehicles, or AUVs," */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.1)}><DpAUV x={960} y={500} scale={2.4} t={t} /></g>
    <DpLabelChip x={960} y={180} text="AUTONOMOUS UNDERWATER VEHICLE" t={t - ev(39.57, 39.57)} size={50} />
    <DpLabelChip x={960} y={860} text="AUV" t={t - ev(42.12, 39.57)} size={90} accent />
    <Vig />
  </g>
);

/** "are programmed on the deck, dropped overboard, and left to roam." */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S12" want="AUV on a ship deck being launched into the sea (stand-in)" search="AUV launch research ship" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(43.0, 42.82), text: 'PROGRAMMED ON THE DECK', x: 960, y: 880, size: 50 },
      { at: ev(44.18, 42.82), text: 'DROPPED OVERBOARD', x: 960, y: 880, size: 54 },
      { at: ev(45.65, 42.82), text: 'LEFT TO ROAM', x: 960, y: 880, size: 60, accent: true },
    ]} />
  </g>
);

const Ground: React.FC = () => (
  <path d="M -300 880 L 260 850 L 620 900 L 980 830 L 1340 890 L 1700 840 L 2220 880 V 1400 H -300 Z" fill="#232C36" stroke={DP.ink} strokeWidth={10} />
);

/** "And they're brilliant at mapping." */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.1, 1, 960, 600)}>
      <Ground />
      <DpAUV x={lerp(520, 1250, clamp(t / Math.max(1, len)))} y={440} t={t} sonar={clamp(t / 10)} depth={420} />
    </g>
    <DpLabelChip x={960} y={170} text="BRILLIANT AT MAPPING" t={t - ev(47.49, 46.97)} size={52} />
    <Vig />
  </g>
);

const BOX = { x: 380, y: 200, w: 1160, h: 660, rows: 6 };
/** "They can sweep back and forth in neat grids, bouncing sonar off the ground" top-down */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const p = clamp(t / Math.max(1, len));
  const a = auvPath(p, BOX);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.08)}>
        {Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={360 + rnd(51, i) * 1200} cy={180 + rnd(52, i) * 700} rx={16 + rnd(53, i) * 50} ry={10 + rnd(54, i) * 24} fill="#1A2733" />)}
        <DpSonarGrid p={p} box={BOX} width={7} />
        {[0, 1, 2].map((i) => {
          const k = (t / 24 + i / 3) % 1;
          return <circle key={i} cx={a.x} cy={a.y} r={20 + k * 130} fill="none" stroke={DP.cyan} strokeWidth={4} opacity={1 - k} />;
        })}
        <DpAUV x={a.x} y={a.y} flip={a.flip} scale={0.4} t={t} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(50.67, 48.96), text: 'NEAT GRIDS', x: 960, y: 990, size: 50 },
        { at: ev(51.56, 48.96), text: 'SONAR', x: 960, y: 990, size: 56, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** wireframe terrain. k 0..1 builds it from front to back */
const hgt = (u: number, v: number) => Math.exp(-((u - 0.62) ** 2) / 0.02) * 190 * (0.5 + v * 0.5) + Math.sin(u * 17 + v * 5) * 22 + Math.sin(v * 13 + u * 4) * 18;
const pt = (u: number, v: number): [number, number] => [960 + (u - 0.5) * lerp(1900, 1000, v), lerp(930, 420, v) - hgt(u, v) * (1 - v * 0.35)];
const Wire: React.FC<{ k: number }> = ({ k }) => {
  const N = 14;
  const M = 24;
  const line = (ps: [number, number][]) => 'M ' + ps.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L ');
  return (
    <g fill="none" stroke={DP.cyan} strokeLinejoin="round">
      {Array.from({ length: N }, (_, j) => (
        <path key={j} d={line(Array.from({ length: M + 1 }, (_, i) => pt(i / M, j / (N - 1))))} strokeWidth={4} opacity={clamp(k * N - j)} />
      ))}
      {Array.from({ length: M + 1 }, (_, i) => (
        <path key={`v${i}`} d={line(Array.from({ length: N }, (_, j) => pt(i / M, j / (N - 1))))} strokeWidth={2} opacity={0.6} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp(k)} />
      ))}
    </g>
  );
};

/** "and drawing astonishing three-D models of the seafloor." */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <rect width={1920} height={1080} fill="#02070E" />
    <g transform={camT(t, len, 1, 1.12)}><Wire k={clamp(t / Math.max(1, len - 25))} /></g>
    <DpLabelChip x={960} y={170} text="3-D SEAFLOOR MODEL" t={t - ev(54.04, 52.69)} size={54} accent />
    <Vig />
  </g>
);

/** "But a map of a forest is not a list of what lives in it." */
export const S16: React.FC<ShotProps> = ({ t }) =>
  card(t, 56.54, 'A MAP OF A FOREST / IS NOT A *LIST OF WHAT LIVES IN IT.', [56.74, 56.95, 57.15, 57.35, 57.55, 57.88, 58.09, 58.29, 58.49, 58.69, 58.9, 59.1, 59.43, 59.63], 110);

/** "Sonar can show you a jagged ridge." */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <rect width={1920} height={1080} fill="#02070E" />
    <g transform={camT(t, len, 1.1, 1.3, 1100, 600)}><Wire k={1} /></g>
    <DpLabelChip x={520} y={220} text="A JAGGED RIDGE" t={t - ev(61.55, 60.33)} size={52} />
    <Vig />
  </g>
);

/** "It won't tell you what was drifting beside it with its arms bent." the map has nothing there */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp((t - ev(63.29, 62.42)) / 14);
  return (
    <g>
      <rect width={1920} height={1080} fill="#02070E" />
      <g transform={camT(t, len, 1.3, 1.45, 1100, 600)}>
        <g opacity={lerp(1, 0.45, k)}><Wire k={1} /></g>
      </g>
      <g transform={`translate(${520 + Math.sin(t / 30) * 18} ${430 + Math.sin(t / 22) * 10})`} opacity={k}>
        <circle r={190} fill="#000206" fillOpacity={0.85} stroke={DP.white} strokeWidth={6} strokeDasharray="22 20" />
        <text y={70} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={200} fill={DP.white}>?</text>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(63.72, 62.42), text: 'DRIFTING BESIDE IT', x: 520, y: 760, size: 48 },
        { at: ev(65.07, 62.42), text: 'ARMS BENT', x: 520, y: 760, size: 64, accent: true },
      ]} />
      <Vig />
    </g>
  );
};
