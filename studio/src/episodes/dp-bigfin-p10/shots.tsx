import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import {
  BIGFIN_POINTS, DP, DpBigfin, DpFootageSlot, DpLabelChip, DpLander, DpMarineSnow, DpSquid, DpTextCard, dpWords,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';

// dp-bigfin-p10 (lander + bait, the filter problem, bigfin vs dart squid). Shot list: channels/danger-professor/parts/dp-bigfin-p10.md.
const SLUG = 'dp-bigfin-p10';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => (
  <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />
);
const Floor: React.FC<{ y?: number }> = ({ y = 900 }) => (
  <path d={`M -400 ${y + 16} L 300 ${y - 8} L 760 ${y + 10} L 1200 ${y - 4} L 1700 ${y + 14} L 2320 ${y - 6} V 1600 H -400 Z`} fill="#232C36" stroke={DP.ink} strokeWidth={10} />
);

export const S01: React.FC<ShotProps> = ({ t }) =>
  card(t, 0.37, 'SOMETHING / *QUIETER.', [1.68, 2.25], 170);

/** one continuous move: the frame sinks all the way to the floor, then waits */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 3.15;
  const land = ev(10.24, s0);
  const k = easeInOut(clamp((t - ev(4.74, s0)) / Math.max(1, land - ev(4.74, s0))));
  const y = lerp(380, 900, k);
  const dust = clamp((t - land) / 30);
  return (
    <g>
      <Water t={t} fall={-6 * (1 - k)} />
      <g transform={camT(t, len, 1, 1.12, 960, 700)}>
        <g transform={`translate(0 ${lerp(900, 0, k)})`}><Floor /></g>
        <DpLander x={900} y={y} scale={1.15} t={t} lights={0.8} />
        {dust > 0 && dust < 1 ? [-1, 1].map((s) => <ellipse key={s} cx={900 + s * (170 + dust * 220)} cy={895} rx={60 + dust * 120} ry={20 + dust * 30} fill="#7C8794" opacity={0.45 * (1 - dust)} />) : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(5.2, s0), text: 'LANDER', x: 420, y: 300, size: 72, accent: true },
        { at: ev(6.57, s0), text: 'STEEL FRAME', x: 420, y: 300, size: 56 },
        { at: ev(7.58, s0), text: 'CAMERA', x: 420, y: 300, size: 56 },
        { at: ev(8.95, s0), text: 'A PIECE OF DEAD FISH', x: 1420, y: 460, size: 48 },
        { at: ev(11.2, s0), text: 'AND WAIT', x: 420, y: 300, size: 66, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.12, 1.3, 1050, 760)}>
      <Floor />
      <DpLander x={900} y={900} scale={1.15} t={t} swarm={0.75 * clamp((t - ev(13.22, 12.18)) / Math.max(1, len - ev(13.22, 12.18)))} />
    </g>
    <DpLabelChip x={960} y={170} text="WORKS BRILLIANTLY" t={t - ev(12.67, 12.18)} size={56} accent />
    <Vig />
  </g>
);

export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S04" want="Amphipods and fish swarming bait on the deep seafloor" search="amphipods swarm bait deep sea" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(15.57, 15.57), text: 'AMPHIPODS', x: 960, y: 880, size: 60 },
      { at: ev(16.2, 15.57), text: 'SNAILFISH', x: 960, y: 880, size: 60 },
      { at: ev(16.93, 15.57), text: 'SCAVENGERS', x: 960, y: 880, size: 66, accent: true },
    ]} />
  </g>
);

export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S05" want="Instrument frame being lowered from a research ship (stand-in)" search="deep sea lander deployment ship" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(19.45, 18.93), text: 'CHEAP', x: 960, y: 880, size: 72 },
      { at: ev(20.73, 18.93), text: 'QUIET', x: 960, y: 880, size: 72 },
      { at: ev(21.94, 18.93), text: 'RELIABLE', x: 960, y: 880, size: 72, accent: true },
    ]} />
  </g>
);

/** tiny prey drifts into hanging threads, then the camera pulls out: the lander is far away */
const Threads: React.FC<{ t: number }> = ({ t }) => (
  <g fill="none" stroke="#D9C3CC" strokeLinecap="round">
    {[380, 520, 650, 790].map((x, i) => (
      <path key={x} d={`M ${x} -500 C ${x + 40} 0 ${x - 40 + Math.sin(t / 50 + i) * 20} 500 ${x + Math.sin(t / 44 + i * 2) * 30} 1400`} strokeWidth={6} strokeOpacity={0.85} />
    ))}
  </g>
);
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 23.66;
  const k = easeInOut(clamp((t - ev(27.41, s0)) / 60));
  const catchK = easeOut(clamp((t - ev(25.36, s0)) / Math.max(1, ev(27.16, s0) - ev(25.36, s0))));
  const z = lerp(1.25, 0.62, k);
  return (
    <g>
      <Water t={t} />
      <g transform={`translate(960 540) scale(${z}) translate(${-lerp(640, 1150, k)} -540)`}>
        <g opacity={k} transform="translate(960 0) scale(2 1) translate(-960 0)"><Floor y={960} /></g>
        <g transform={`translate(1500 420) scale(0.6)`} opacity={k}>
          <DpLander x={900} y={900} scale={1.1} t={t} swarm={1} />
        </g>
        <Threads t={t} />
        <circle cx={lerp(200, 520, catchK)} cy={lerp(360, 560, catchK)} r={12} fill={DP.yellow} />
        <circle cx={lerp(200, 520, catchK)} cy={lerp(360, 560, catchK)} r={34} fill={DP.yellow} opacity={0.18} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(25.36, s0), text: 'TINY LIVING PREY', x: 1340, y: 300, size: 52 },
        { at: ev(26.76, s0), text: 'HANGING THREADS', x: 1340, y: 300, size: 52 },
        { at: ev(27.66, s0), text: 'ZERO REASON TO SHOW UP', x: 960, y: 960, size: 56, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S07" want="Deep-sea ROV or camera system working in dark water (stand-in)" search="ROV camera deep sea lights" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="OUR BEST TOOL" t={t - ev(31.59, 31.36)} size={56} />
  </g>
);

export const S08: React.FC<ShotProps> = ({ t }) =>
  card(t, 33.32, 'MIGHT BE POLITELY *FILTERING *OUT / THE VERY CREATURES WE WANT TO MEET.', [33.32, 33.74, 33.97, 34.7, 35.3, 35.52, 35.75, 36.12, 36.63, 36.86, 37.09, 37.4], 96);

/** the bigfin comes out of the dark */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} depth={6000} />
    <g transform={camT(t, len, 1, 1.12, 960, 420)}>
      <DpBigfin x={960} y={430} scale={0.8} t={t} dim={1 - easeOut(clamp(t / Math.max(1, ev(39.81, 38.63) + 12)))} />
    </g>
    <DpLabelChip x={1540} y={820} text="THE BIGFIN" t={t - ev(39.81, 38.63)} size={60} accent />
    <Vig />
  </g>
);

export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S10" want="Ordinary squid swimming, side view" search="squid swimming underwater side" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="BUILT LIKE DARTS" t={t - ev(41.45, 40.89)} size={56} />
  </g>
);

/** one continuous move: label the dart, then the water jet fires it backward (mantle first = left) */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.35;
  const fire = ev(46.27, s0);
  const k = easeIn(clamp((t - fire) / Math.max(1, len - fire)));
  const x = lerp(1000, 120, k);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1.12, 1, 960, 540)}>
        <DpSquid x={x} y={540} scale={1.5} t={t} />
        {t >= fire
          ? Array.from({ length: 9 }, (_, i) => {
              const q = ((t - fire) / 16 + i / 9) % 1;
              return <circle key={i} cx={x + 440 + q * 520} cy={560 + Math.sin(i * 2.4) * 60 * q} r={10 + q * 34} fill="none" stroke={DP.cyan} strokeWidth={6} opacity={(1 - q) * 0.8} />;
            })
          : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(42.35, s0), text: 'POINTED BODY', x: 520, y: 240, size: 56 },
        { at: ev(43.31, s0), text: 'MUSCULAR ARMS', x: 1400, y: 240, size: 56 },
        { at: ev(45.3, s0), text: 'BUILT-IN WATER JET', x: 960, y: 900, size: 58, accent: true },
        { at: ev(48.92, s0), text: 'LIKE A TORPEDO', x: 960, y: 900, size: 60 },
      ]} />
      <Vig />
    </g>
  );
};

/** dart shoots past; the bigfin just hangs there */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} depth={6000} />
    <g transform={camT(t, len, 1, 1.08)}>
      <DpSquid x={lerp(900, -500, easeIn(clamp(t / 40)))} y={820} scale={0.7} t={t} />
      <DpBigfin x={1220} y={420} scale={0.72} t={t} drift={0.6} />
    </g>
    <DpLabelChip x={470} y={340} text="SKIPPED THAT MEETING" t={t - ev(51.87, 50.4)} size={50} />
    <Vig />
  </g>
);

export const S13: React.FC<ShotProps> = ({ t }) =>
  card(t, 53.58, '*MAGNAPINNA / LITERALLY BIG FIN.', [54.82, 56.01, 56.79, 57.05], 150);

/** close on the two fins, slow ripple */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s = 2.1;
  const y = 900;
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1.1, 960, 420)}>
        <DpBigfin x={960} y={y} scale={s} t={t * 1.3} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(58.73, 58.1), text: 'HUGE, DELICATE FINS', x: 330, y: 160, tx: 960 + BIGFIN_POINTS.finL.x * s, ty: y + BIGFIN_POINTS.finL.y * s, size: 48 },
        { at: ev(61.14, 58.1), text: 'RIPPLING LIKE WINGS', x: 1520, y: 160, tx: 960 + BIGFIN_POINTS.finR.x * s, ty: y + BIGFIN_POINTS.finR.y * s, size: 48, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** one continuous move: arms spread, bend into elbows, camera travels down the threads */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 63.43;
  const pose = easeInOut(clamp((t - ev(65.88, s0)) / Math.max(1, ev(67.9, s0) - ev(65.88, s0))));
  const pan = easeInOut(clamp((t - ev(68.94, s0)) / Math.max(1, len - ev(68.94, s0) - 6)));
  const s = 0.9;
  const hx = 960;
  const hy = 430;
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={`translate(0 ${-pan * 820})`}>
        <g transform={camT(t, len, 1, 1.06, 960, 430)}>
          <DpBigfin x={hx} y={hy} scale={s} t={t} pose={pose} threadLen={1700} drift={0.7} />
        </g>
      </g>
      <DpMarineSnow t={t} n={14} seed={23} fall={0.6 - pan * 5} opacity={0.3} size={1.3} />
      <ChipSeq t={t} chips={[
        { at: ev(64.75, s0), text: 'ARMS SPREAD STRAIGHT OUT', x: 960, y: 930, size: 50 },
        { at: ev(67.42, s0), text: 'LIKE HUMAN ELBOWS', x: 1500, y: 800, tx: hx + BIGFIN_POINTS.elbowR.x * s, ty: hy + BIGFIN_POINTS.elbowR.y * s, size: 52, accent: true },
        { at: ev(69.6, s0), text: 'TRAILING DOWNWARD', x: 420, y: 500, size: 52 },
        { at: ev(71.2, s0), text: 'ABSURDLY THIN', x: 420, y: 500, size: 64, accent: true },
      ]} />
      <Vig />
    </g>
  );
};
