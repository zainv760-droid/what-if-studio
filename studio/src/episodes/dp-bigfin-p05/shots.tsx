import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import {
  DP, DPFONT, DpDepthGauge, DP_DEPTH_MARKS, depthAt, DpFootageSlot, DpLabelChip, DpSubmersible, DpTextCard, dpWords, DpTrieste,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { foot, Porthole, Vig, Water } from './common';

// dp-bigfin-p05 (sphere failure, survival first, Trieste). Shot list: channels/danger-professor/parts/dp-bigfin-p05.md.
// The failure is never drawn: water arrows, then a white flash. No broken hull, no people.
const SLUG = 'dp-bigfin-p05';

const Ball: React.FC<{ t: number; s?: number; y?: number }> = ({ t, s = 2.4, y = 540 }) => (
  <DpSubmersible x={960} y={y} scale={s} t={t} frame={false} beam={0} />
);
const Cross: React.FC<{ x: number; y: number; k: number; r?: number }> = ({ x, y, k, r = 120 }) => (
  <g stroke={DP.orange} strokeWidth={28} strokeLinecap="round" opacity={k > 0 ? 1 : 0}>
    <path d={`M ${x - r} ${y - r} L ${x - r + 2 * r * clamp(k)} ${y - r + 2 * r * clamp(k)}`} />
    <path d={`M ${x + r} ${y - r} L ${x + r - 2 * r * clamp(k)} ${y - r + 2 * r * clamp(k)}`} opacity={k > 0.4 ? 1 : 0} />
  </g>
);

/** "And you really can't cut corners." */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.12)}><Ball t={t} /></g>
    <DpLabelChip x={960} y={970} text="NO CUT CORNERS" t={t - ev(1.33, 0.07)} size={50} />
    <Vig />
  </g>
);

/** "If that sphere fails down here, there's no alarm," */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const a = t - ev(5.15, 2.55);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1.05, 1.18)}><Ball t={t} /></g>
      {a > -8 ? (
        <g transform="translate(1500 330)" opacity={clamp((a + 8) / 6)}>
          <path d="M -80 60 C -80 -110 80 -110 80 60 Z" fill="#8B98A6" stroke={DP.ink} strokeWidth={12} />
          <rect x={-110} y={60} width={220} height={34} rx={14} fill="#596675" stroke={DP.ink} strokeWidth={12} />
          <Cross x={0} y={20} k={a / 9} />
        </g>
      ) : null}
      <DpLabelChip x={420} y={540} text="NO ALARM" t={a} size={56} accent />
      <Vig />
    </g>
  );
};

/** "no dramatic crack spreading across the window while you make a brave speech," */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const k = t - ev(6.98, 6.06);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 0.9, 1.08)}>
        <Porthole />
        <path d="M 790 420 L 885 500 L 905 565 L 1010 620 L 1080 715 M 885 500 L 975 470 L 1040 385" fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="14 14" opacity={0.6 * clamp(k / 8)} />
        <Cross x={960} y={540} k={(t - ev(8.65, 6.06)) / 10} r={170} />
      </g>
      <DpLabelChip x={960} y={960} text="NO SLOW CRACK" t={k} size={50} />
      <Vig />
    </g>
  );
};

/** "and no chance to swim for it." */
export const S04: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('NO CHANCE / TO SWIM FOR *IT', [10.67, 10.84, 11.01, 11.18, 11.35, 11.51].map((s) => ev(s, 10.5)))} size={140} />
);

/** "Water slams inward so violently" then white flash. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeIn(clamp(t / Math.max(1, len - 6)));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.3)}>
        <Ball t={t} />
        <g fill={DP.cyan} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
          {Array.from({ length: 16 }, (_, i) => (
            <path key={i} transform={`translate(960 540) rotate(${i * 22.5}) translate(${lerp(900, 285, k)} 0)`} d="M 0 0 L 70 -48 V -20 H 260 V 20 H 70 V 48 Z" opacity={clamp(k * 3)} />
          ))}
        </g>
      </g>
      <Vig />
      <rect width={1920} height={1080} fill="#fff" opacity={clamp((t - (len - 6)) / 4)} />
    </g>
  );
};

/** "it compresses the air like a diesel engine." Engine cylinder only. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - ev(14.42, 14.18)) / 55));
  const top = lerp(230, 640, k);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.08)} stroke={DP.ink} strokeWidth={14} strokeLinejoin="round">
        <rect x={720} y={150} width={480} height={720} fill="#16222E" />
        <rect x={727} y={top + 90} width={466} height={773 - top} fill={DP.orange} fillOpacity={0.15 + 0.75 * k} stroke="none" />
        <rect x={727} y={top} width={466} height={90} fill="#A9B4BD" />
        <rect x={930} y={-40} width={60} height={top + 40} fill="#7D8894" />
        <path d="M 690 150 V 900 H 1230 V 150" fill="none" stroke="#596675" strokeWidth={46} />
      </g>
      <DpLabelChip x={960} y={980} text="LIKE A DIESEL ENGINE" t={t - ev(15.95, 14.18)} size={46} />
      <Vig />
    </g>
  );
};

/** "The hull collapses in milliseconds," flash, then silent black and one word. */
export const S07: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#000" />
    <text x={960} y={590} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={160} fill={DP.orange} opacity={t >= ev(18.66, 17.43) ? 1 : 0}>MILLISECONDS</text>
    <rect width={1920} height={1080} fill="#fff" opacity={1 - clamp((t - 2) / 8)} />
  </g>
);

/** "faster than your brain can even register pain." Two signals racing; the flash has already arrived. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const p = clamp(t / len) * 0.55;
  return (
    <g>
      <rect width={1920} height={1080} fill="#02050A" />
      <g strokeLinecap="round" strokeWidth={14}>
        <path d="M 360 420 H 1560" stroke="#fff" />
        <path d="M 360 660 H 1560" stroke={DP.cyan} strokeOpacity={0.2} />
        <path d={`M 360 660 H ${360 + 1200 * p}`} stroke={DP.cyan} />
        <circle cx={360 + 1200 * p} cy={660} r={24} fill={DP.cyan} stroke="none" />
        <circle cx={1560} cy={420} r={30} fill="#fff" />
      </g>
      <g fontFamily={DPFONT} fontWeight={800} fontSize={44} fill={DP.white}>
        <text x={360} y={370}>THE COLLAPSE</text>
        <text x={360} y={750}>THE PAIN SIGNAL</text>
      </g>
      <DpLabelChip x={960} y={930} text="FASTER THAN PAIN" t={t - ev(21.26, 19.96)} size={50} accent />
    </g>
  );
};

export const S09 = foot(SLUG, 'S09', 'Calm black water with faint particles, very still', 'calm dark underwater particles');

/** "So engineers build for survival first." */
export const S10: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('SURVIVAL / *FIRST', [27.1, 27.7].map((s) => ev(s, 25.69)))} size={180} />
);

const WAIT = [
  { at: 28.34, text: 'SPEED' }, { at: 28.54, text: 'RANGE' }, { at: 29.39, text: 'COMFORT' }, { at: 31.49, text: 'A BIG WINDOW' },
];
/** "Speed, range, comfort, and a nice big window all have to wait in line." */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.05, 960, 540, -40)} fontFamily={DPFONT} fontWeight={900} textAnchor="middle">
      <DpSubmersible x={330} y={430} scale={1.5} t={t} frame={false} beam={0} />
      <text x={330} y={720} fontSize={56} fill={DP.orange}>SURVIVAL</text>
      {WAIT.map((w, i) => {
        const k = easeOut(clamp((t - ev(w.at, 28.34)) / 8));
        return (
          <g key={w.text} opacity={k} transform={`translate(${720 + i * 300 + (1 - k) * 60} 430)`}>
            <rect x={-135} y={-100} width={270} height={200} rx={26} fill="#0C1A2A" stroke={DP.white} strokeWidth={6} />
            <text y={14} fontSize={w.text.length > 7 ? 30 : 44} fill={DP.white}>{w.text}</text>
          </g>
        );
      })}
    </g>
    <DpLabelChip x={1170} y={720} text="ALL WAIT IN LINE" t={t - ev(32.43, 28.34)} size={46} />
    <Vig />
  </g>
);

/** "And even when you get all of that right, surviving the drop is only half the problem." */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S12" want="Submersible being lowered from a ship into the sea" search="submersible launch ocean" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="ONLY HALF THE PROBLEM" t={t - ev(37.98, 34.97)} size={50} accent />
  </g>
);

/** "In January 1960," archive-style stand-in, never presented as the real 1960 film. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S13" want="Old ship at sea, black-and-white archive style (stand-in)" search="vintage black white ship sea" t={t} len={len} />
    <DpLabelChip x={960} y={540} text="JANUARY 1960" t={t - ev(40.56, 39.9)} size={90} accent />
  </g>
);

/** "two men named Jacques Piccard and Don Walsh went all the way down" */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} fall={-4} />
    <g transform={camT(t, len, 1, 1.08)}>
      {[{ x: 620, at: 43.03, n: 'JACQUES PICCARD' }, { x: 1300, at: 43.96, n: 'DON WALSH' }].map((p) => {
        const k = easeOut(clamp((t - ev(p.at, 42.24) + 6) / 10));
        return (
          <g key={p.n} opacity={k}>
            <circle cx={p.x} cy={480} r={250} fill="#0C1A2A" stroke={DP.white} strokeWidth={10} />
            <g fill="#7D8894" stroke={DP.ink} strokeWidth={10}>
              <circle cx={p.x} cy={410} r={80} />
              <path d={`M ${p.x - 150} 660 C ${p.x - 140} 490 ${p.x + 140} 490 ${p.x + 150} 660 Z`} />
            </g>
            <DpLabelChip x={p.x} y={820} text={p.n} t={t - ev(p.at, 42.24)} size={44} />
          </g>
        );
      })}
    </g>
    <Vig />
  </g>
);

/** "in a craft called the Trieste." */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} fall={-4} />
    <g transform={camT(t, len, 1.35, 1)}><DpTrieste x={960} y={520} scale={1.35} t={t} /></g>
    <DpLabelChip x={960} y={140} text="TRIESTE" t={t - ev(46.7, 45.48)} size={80} accent />
    <Vig />
  </g>
);

/** "It was less a sleek submarine and more a steel ball dangling beneath a giant fuel tank filled with gasoline for buoyancy." One move. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.47;
  const gone = clamp((t - ev(49.41, s0)) / 10);
  return (
    <g>
      <Water t={t} fall={-4} />
      <g transform={camT(t, len, 1, 1.12)}>
        {gone < 1 ? (
          <g opacity={1 - gone}>
            <path d="M 420 540 C 600 380 1200 390 1440 500 L 1560 430 V 650 L 1440 580 C 1200 700 600 700 420 540 Z" fill="none" stroke="#fff" strokeWidth={8} strokeDasharray="20 14" />
            <Cross x={960} y={540} k={(t - ev(48.69, s0)) / 8} r={150} />
          </g>
        ) : null}
        <g opacity={gone}><DpTrieste x={960} y={520} scale={1.4} t={t} cut={t >= ev(53.05, s0)} /></g>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(48.45, s0), text: 'NOT A SLEEK SUB', x: 960, y: 160, size: 48 },
        { at: ev(50.15, s0), text: 'STEEL BALL', x: 420, y: 930, tx: 900, ty: 760, size: 50 },
        { at: ev(51.67, s0), text: 'GIANT FUEL TANK', x: 960, y: 160, tx: 960, ty: 280, size: 50 },
        { at: ev(53.05, s0), text: 'GASOLINE = BUOYANCY', x: 960, y: 160, tx: 720, ty: 370, size: 48, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "It took them nearly five hours just to fall to the bottom." */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S17" want="Camera sinking through dark water, particles drifting upward" search="descending deep ocean dark water" t={t} len={len} />
    <DpDepthGauge depth={depthAt(t, [[0, 3000], [len, 7000]])} t={t} readout={false} marks={DP_DEPTH_MARKS} />
    <DpLabelChip x={760} y={760} text="NEARLY 5 HOURS" sub="TO FALL TO THE BOTTOM" t={t - ev(56.12, 55.23)} size={58} accent />
  </g>
);

/** "On the way down, around nine kilometers deep," */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} fall={-6} />
    <g transform={`translate(0 ${lerp(-60, 60, clamp(t / len))})`}><DpTrieste x={820} y={520} scale={1.1} t={t} /></g>
    <DpDepthGauge depth={depthAt(t, [[0, 7000], [ev(59.93, 58.6), 9000]])} t={t} readout={false} />
    <DpLabelChip x={820} y={940} text="AROUND 9 KM DEEP" t={t - ev(59.73, 58.6)} size={52} />
    <Vig />
  </g>
);

export const S19 = foot(SLUG, 'S19', 'Cramped dark vessel cabin with old dials (stand-in)', 'submarine interior dials dark');

/** "One of the outer Plexiglas windows had split under the strain." */
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 0.95, 1.25)}><Porthole crack={clamp((t - ev(65.93, 64.03) + 3) / 16)} /></g>
    <DpLabelChip x={960} y={960} text="OUTER WINDOW SPLIT" t={t - ev(65.93, 64.03)} size={52} accent />
    <Vig />
  </g>
);

/** "They checked the seals. They kept going." */
export const S21: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('THEY CHECKED THE SEALS. / THEY KEPT *GOING.', [67.79, 67.98, 68.29, 68.48, 68.96, 69.19, 69.41].map((s) => ev(s, 67.79)))} size={110} />
);
