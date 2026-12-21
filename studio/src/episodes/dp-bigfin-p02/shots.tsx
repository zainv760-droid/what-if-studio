import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import {
  DP, DPFONT, DP_DEPTH_MARKS, DpBubbles, DpDeepWater, DpDepthGauge, DpFootageSlot, DpHumboldt, DpLabelChip, DpMarineSnow,
  DpRays, DpSubmersible, DpTextCard, depthAt, dpWords,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';

// dp-bigfin-p02 (descent 0 -> 1000 m). Shot list: channels/danger-professor/parts/dp-bigfin-p02.md.
const SLUG = 'dp-bigfin-p02';

// Only the depths the voice has named so far; the number band shows only when exactly on a named depth.
const MARKS = DP_DEPTH_MARKS.slice(0, 2);
const Gauge: React.FC<{ depth: number; t: number }> = ({ depth, t }) => (
  <DpDepthGauge depth={depth} t={t} marks={MARKS} readout={Math.abs(depth - 200) < 1 || Math.abs(depth - 1000) < 1} />
);

/** "For the first two hundred meters, the ocean looks the way you expect." ANIM+DATA: sub sinks through sunlit water. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.34;
  const d = depthAt(t, [[0, 0], [ev(1.76, s0), 200]]);
  return (
    <g>
      <DpDeepWater depth={d * 0.4} />
      <DpRays t={t} o={0.3} />
      <g transform={camT(t, len, 1, 1.1, 820, 500)}>
        <DpSubmersible x={820} y={lerp(330, 620, clamp(t / len))} scale={0.9} t={t} beam={0} />
      </g>
      <DpBubbles t={t} n={30} />
      <Gauge depth={d} t={t} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "Blue water, sunlight, fish that look like fish." FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Sunlit blue water with a school of ordinary fish" search="sunlit ocean fish school" t={t} len={len} />
);

const SWATCH = [
  { name: 'RED', c: '#D9322E', gone: 9.82 },
  { name: 'ORANGE', c: '#F28C28', gone: 14.69 },
  { name: 'YELLOW', c: '#F2DC4A', gone: 15.02 },
  { name: 'BLUE', c: '#2E7FD0', gone: 99 },
];

/** Four colour discs; each drains to dim blue when the voice says it leaves. s0 = first word time of the shot. */
const Colours: React.FC<{ t: number; s0: number }> = ({ t, s0 }) => (
  <g>
    {SWATCH.map((s, i) => {
      const k = clamp((t - ev(s.gone, s0)) / 20);
      const x = 340 + i * 360;
      return (
        <g key={s.name} transform={`translate(${x} ${480 + Math.sin((t + i * 20) / 30) * 8})`}>
          <circle r={130} fill={s.c} stroke={DP.ink} strokeWidth={10} />
          <circle r={130} fill="#12395F" opacity={k * 0.94} />
          <text y={220} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={48} fill={DP.white} opacity={1 - k * 0.7}>{s.name}</text>
        </g>
      );
    })}
  </g>
);

/** "Then the colors start leaving. Red goes first." ANIM. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpDeepWater depth={200} />
    <g transform={camT(t, len, 1, 1.06)}>
      <Colours t={t} s0={7.49} />
    </g>
    <DpLabelChip x={960} y={180} text="RED GOES FIRST" t={t - ev(9.56, 7.49)} size={52} />
    <Gauge depth={200} t={t} />
  </g>
);

/** "If you cut your finger down here, it wouldn't look red at all." ANIM: a tiny cut, its red drains away (no gore). */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 10.82;
  const k = clamp((t - ev(12.46, s0)) / 16);
  return (
    <g>
      <DpDeepWater depth={200} />
      <g transform={camT(t, len, 1, 1.14, 900, 470)}>
        <g fill={DP.skin} stroke={DP.ink} strokeWidth={10} strokeLinejoin="round">
          <path d="M 300 1180 L 520 760 C 560 690 620 660 690 640 L 1000 430 C 1040 405 1085 455 1050 490 L 820 690 C 870 720 860 790 800 850 L 660 1180 Z" />
        </g>
        <path d="M 935 484 l 38 -26" stroke="#D9322E" strokeWidth={14} strokeLinecap="round" />
        <path d="M 935 484 l 38 -26" stroke="#1D2B2A" strokeWidth={14} strokeLinecap="round" opacity={k} />
        <rect x={-200} y={-200} width={2320} height={1480} fill="#0A2E55" opacity={0.3} />
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(11.18, s0), text: 'A CUT FINGER', x: 1330, y: 290, tx: 975, ty: 460 },
          { at: ev(12.66, s0), text: "DOESN'T LOOK RED", x: 1330, y: 290, tx: 975, ty: 460, accent: true },
        ]}
      />
      <Gauge depth={200} t={t} />
    </g>
  );
};

/** "Orange and yellow follow, until everything is a dim, endless blue." ANIM: the other colours drain, frame turns one blue. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.16;
  const all = clamp((t - ev(16.25, s0)) / 40);
  return (
    <g>
      <DpDeepWater depth={200} />
      <g transform={camT(t, len, 1.06, 1)} opacity={1 - all}>
        <Colours t={t} s0={s0} />
      </g>
      <DpMarineSnow t={t} n={70} opacity={0.3 * all} />
      <DpLabelChip x={960} y={880} text="DIM, ENDLESS BLUE" t={t - ev(16.65, s0)} size={52} />
      <Gauge depth={200} t={t} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "This is the twilight zone, and it's the first place squid stop behaving normally." ANIM+LABEL: a Humboldt comes out of the gloom. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.67;
  const k = easeOut(clamp((t - ev(21.36, s0) + 20) / 60));
  return (
    <g>
      <DpDeepWater depth={depthAt(t, [[0, 200], [len, 420]])} />
      <DpMarineSnow t={t} n={80} opacity={0.35} />
      <DpHumboldt x={lerp(2200, 1150, k)} y={580} scale={lerp(0.6, 1.1, k)} flip t={t} opacity={0.3 + 0.7 * k} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(19.52, s0), text: 'TWILIGHT ZONE', x: 760, y: 220, size: 60, accent: true },
          { at: ev(21.54, s0), text: 'SQUID STOP BEHAVING NORMALLY', x: 760, y: 220, size: 42 },
        ]}
      />
      <Gauge depth={depthAt(t, [[0, 200], [len, 420]])} t={t} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** A loose shoal of Humboldts. `aim` pulls them toward (tx,ty) by `pull` 0..1. */
const Shoal: React.FC<{ t: number; n?: number; strobe?: boolean; pull?: number; tx?: number; ty?: number }> = ({ t, n = 16, strobe = true, pull = 0, tx = 960, ty = 540 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const hx = 160 + (i % 4) * 430 + rnd(61, i) * 180 + Math.sin((t + i * 19) / 36) * 60;
      const hy = 140 + Math.floor(i / 4) * 215 + rnd(62, i) * 70 + Math.sin((t + i * 7) / 28) * 30;
      const ang = (i / n) * Math.PI * 2;
      const x = lerp(hx, tx + Math.cos(ang) * 270, pull);
      const y = lerp(hy, ty + Math.sin(ang) * 190, pull);
      const flip = x > tx;
      return <DpHumboldt key={i} uid={`h${i}`} x={x} y={y} scale={0.28 + rnd(63, i) * 0.16} flip={pull > 0.1 ? flip : i % 3 === 0} t={t + i * 13} strobe={strobe} />;
    })}
  </g>
);

/** "Humboldt squid hunt in here by the hundreds, flashing between pale white and violent red like living strobe lights." ANIM: PULL_OUT. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 23.45;
  return (
    <g>
      <DpDeepWater depth={420} />
      <g transform={camT(t, len, 1.7, 1, 800, 450)}>
        <Shoal t={t} />
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(23.45, s0), text: 'HUMBOLDT SQUID', x: 960, y: 960, size: 52 },
          { at: ev(28.82, s0), text: 'LIVING STROBE LIGHTS', x: 960, y: 960, size: 52, accent: true },
        ]}
      />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "They aren't subtle." FOOT. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="Humboldt (jumbo) squid close and fast in dark water" search="humboldt squid underwater" t={t} len={len} zoom={[1.05, 1.18]} />
);

/** "If they find something injured in the dark, they swarm it." ANIM: a tumbling fish, the shoal closes in (stops before contact). */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 31.05;
  const pull = easeInOut(clamp((t - ev(32.9, s0)) / 20)) * 0.95;
  return (
    <g>
      <DpDeepWater depth={420} />
      <DpMarineSnow t={t} n={60} opacity={0.3} />
      <g transform={camT(t, len, 1, 1.16)}>
        <g transform={`translate(960 ${540 + Math.sin(t / 7) * 10}) rotate(${18 + Math.sin(t / 9) * 24})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
          <path d="M -90 0 C -50 -55 50 -50 90 0 C 50 50 -50 55 -90 0 Z M 85 0 L 145 -42 L 132 0 L 145 42 Z" fill="#B9CBD3" />
          <circle cx={-48} cy={-8} r={8} fill={DP.ink} />
        </g>
        <Shoal t={t} n={12} strobe={pull > 0.3} pull={pull} />
      </g>
      <DpLabelChip x={960} y={930} text="THEY SWARM IT" t={t - ev(33.2, s0)} size={52} accent />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "By a thousand meters, even the blue is gone." DATA+ANIM: gauge runs to 1000 M, water drains to black. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 34.6;
  const d = depthAt(t, [[0, 420], [ev(35.34, s0) + 14, 1000]]);
  return (
    <g>
      <DpDeepWater depth={depthAt(t, [[0, 420], [ev(36.52, s0), 3000]])} />
      <DpMarineSnow t={t} n={90} fall={-2.4} opacity={0.4} />
      <g transform={camT(t, len, 1.08, 1)}>
        <DpSubmersible x={820} y={540} scale={0.8} t={t} beam={500} />
      </g>
      <Gauge depth={d} t={t} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "You've entered the midnight zone." TEXT. */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(t, len, 1, 1.08)}>
    <DpTextCard t={t} lines={dpWords("YOU'VE ENTERED THE / *MIDNIGHT *ZONE", [37.28, 37.5, 38.09, 38.3, 38.66].map((s) => ev(s, 37.28)))} size={140} />
  </g>
);

/** "From here on, the only natural light comes from animals." FOOT. */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S12" want="Real bioluminescent animals glowing in black water" search="bioluminescence deep sea" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="ONLY ANIMALS MAKE LIGHT" t={t - ev(41.16, 39.42)} size={50} />
  </g>
);

const Glow: React.FC<{ x: number; y: number; k: number; c: string; r?: number }> = ({ x, y, k, c, r = 60 }) =>
  k <= 0 ? null : (
    <g transform={`translate(${x} ${y})`} opacity={clamp(k)}>
      <circle r={r * 2.6} fill={c} opacity={0.18} filter="url(#dpSoft)" />
      <circle r={r} fill={c} opacity={0.45} filter="url(#dpSoft)" />
      <circle r={r * 0.22} fill="#F4FFFF" />
    </g>
  );

/** flash envelope: quick on, slow fade to a faint ember */
const pulse = (t: number, at: number) => (t < at ? 0 : Math.max(0.45, 1 - (t - at) / 60));

/** "A flash on the left. A green spark below." ANIM: two lights in the black, on their words. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.97;
  return (
    <g>
      <DpDeepWater depth={6000} />
      <DpMarineSnow t={t} n={50} opacity={0.2} />
      <g transform={camT(t, len, 1, 1.06)}>
        <Glow x={360} y={470} k={pulse(t, ev(43.15, s0))} c="#8FD8FF" r={90} />
        <Glow x={1080} y={830} k={pulse(t, ev(44.73, s0))} c="#6BFF9E" />
      </g>
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "Something just advertised itself, and you have no idea if it was" FOOT. */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S14" want="One glowing deep-sea animal pulsing light in the dark" search="glowing deep sea creature" t={t} len={len} zoom={[1, 1.16]} />
);

/** "asking for a mate or setting a trap." ANIM+LABEL: one lure light, two questions. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.14;
  return (
    <g>
      <DpDeepWater depth={6000} />
      <DpMarineSnow t={t} n={50} opacity={0.2} />
      <g transform={camT(t, len, 1, 1.25, 960, 500)}>
        <Glow x={960 + Math.sin(t / 13) * 16} y={500 + Math.cos(t / 17) * 12} k={0.75 + 0.25 * Math.sin(t / 5)} c="#6BFF9E" r={80} />
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(50.86, s0), text: 'A MATE?', x: 960, y: 850, size: 60 },
          { at: ev(51.66, s0), text: 'A TRAP?', x: 960, y: 850, size: 60, accent: true },
        ]}
      />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};
