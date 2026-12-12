import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpGrayWhale, DpHumpback, DpOrca, DpSeal } from '../../engine/dp';

// dp-humpback-p07 helpers (claude-P). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p07.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p07 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p07';

// ---------------------------------------------------------------- S02: ICON, a big subscribe button and a bell
export const SubscribeIcon: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const k = easeOut(clamp(t / 12));
  const ring = Math.sin(t / 6) * 8 * clamp((t - 20) / 20);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * k)})`} opacity={clamp(k)}>
      <rect x={-340} y={-90} width={560} height={180} rx={90} fill={DP.orange} stroke={DP.ink} strokeWidth={8} />
      <text x={-60} y={26} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={72} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">SUBSCRIBE</text>
      <g transform={`translate(330 0) rotate(${ring})`} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
        <path d="M -52 50 C -52 -30 -30 -70 0 -70 C 30 -70 52 -30 52 50 L 72 82 L -72 82 Z" fill={DP.cyan} />
        <circle cy={102} r={16} fill={DP.orange} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S03: humpbacks mob an orca, a big question mark over who they are
export const MobQuestion: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 640 }) => {
  const k = easeOut(clamp(t / 60));
  const spots = [
    { dx: -560, dy: -120, flip: false },
    { dx: 560, dy: -120, flip: true },
    { dx: 0, dy: 180, flip: false },
  ];
  return (
    <g>
      <DpOrca uid="mobbed" x={cx} y={cy} scale={0.55} t={t} mouth={0.2} opacity={0.85} />
      {spots.map((s, i) => (
        <DpHumpback key={i} uid={`mob${i}`} flip={s.flip} x={lerp(cx + s.dx * 1.4, cx + s.dx, k)} y={cy + s.dy} scale={0.5} t={t + i * 11} swim={0.7} />
      ))}
      <text x={cx} y={cy - 300} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={260} fill={DP.orange} stroke={DP.ink} strokeWidth={10} paintOrder="stroke" opacity={clamp((t - 30) / 12)}>?</text>
    </g>
  );
};

// ---------------------------------------------------------------- S05: a mother and calf, relatives around them, a simple family line
export const FamilyLine: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => (
  <g>
    <DpHumpback uid="mom" x={x - 140} y={y} scale={0.6} t={t} swim={0.4} />
    <DpGrayWhale uid="calf" x={x + 260} y={y + 110} scale={0.38} t={t} swim={0.5} />
    <DpHumpback uid="rel1" flip x={x - 620} y={y + 60} scale={0.45} t={t + 12} swim={0.4} opacity={0.75} />
    <DpHumpback uid="rel2" flip x={x + 620} y={y + 40} scale={0.45} t={t + 24} swim={0.4} opacity={0.75} />
    <line x1={x - 620} y1={y - 150} x2={x + 620} y2={y - 150} stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" strokeDasharray="4 18" strokeOpacity={0.85} />
    {[-620, -140, 260, 620].map((dx) => (
      <circle key={dx} cx={x + dx} cy={y - 150} r={12} fill={DP.white} stroke={DP.ink} strokeWidth={3} />
    ))}
  </g>
);

// ---------------------------------------------------------------- S06: family map — a calf track returns to its mother's feeding grounds
export const FamilyMap: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => {
  const k = easeInOut(clamp((t - 10) / 80));
  const calfX = lerp(x - 620, x + 420, k);
  const calfY = y + 120 - Math.sin(k * Math.PI) * 180;
  return (
    <g>
      <circle cx={x + 560} cy={y - 40} r={150} fill="none" stroke={DP.cyan} strokeWidth={6} strokeDasharray="4 18" strokeOpacity={0.8} />
      <text x={x + 560} y={y - 210} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={46} letterSpacing={3} fill={DP.cyan} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">FEEDING GROUNDS</text>
      <path d={`M ${x - 620} ${y + 120} C ${x - 200} ${y - 220} ${x + 200} ${y - 220} ${x + 420} ${y - 40}`} fill="none" stroke={DP.white} strokeWidth={6} strokeDasharray="4 18" strokeLinecap="round" strokeOpacity={0.8} />
      <DpHumpback uid="mom" flip x={x + 560} y={y - 40} scale={0.5} t={t} swim={0.3} />
      <DpGrayWhale uid="calf" x={calfX} y={calfY} scale={0.36} t={t} swim={0.6} />
    </g>
  );
};

// ---------------------------------------------------------------- S08: an adult helps a calf, a line runs forward to the next generation
export const HelpLine: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => {
  const k = easeOut(clamp((t - 10) / 50));
  return (
    <g>
      <line x1={x - 560} y1={y - 170} x2={lerp(x - 560, x + 620, k)} y2={y - 170} stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" />
      <DpHumpback uid="adult" x={x - 320} y={y} scale={0.6} t={t} swim={0.4} />
      <DpGrayWhale uid="calf" x={x + 60} y={y + 110} scale={0.38} t={t} swim={0.5} />
      <g opacity={clamp(k)}>
        <DpGrayWhale uid="next" x={x + 620} y={y + 110} scale={0.3} t={t + 10} swim={0.5} opacity={0.8} />
        <circle cx={x + 620} cy={y - 170} r={14} fill={DP.orange} stroke={DP.ink} strokeWidth={4} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S10: rake marks on a humpback's flank, a ghost calf beside it
export const ScarFlank: React.FC<{ t: number; x?: number; y?: number; at?: number }> = ({ t, x = 960, y = 620, at = 2 }) => {
  const k = easeOut(clamp((t - at) / 16));
  return (
    <g>
      <DpHumpback uid="scarred" x={x - 80} y={y} scale={0.65} t={t} swim={0.3} />
      <DpGrayWhale uid="ghostcalf" ghost x={x + 520} y={y + 140} scale={0.36} t={t} swim={0.4} opacity={0.35} />
      <g opacity={clamp(k)} stroke={DP.white} strokeWidth={7} strokeLinecap="round" strokeOpacity={0.85}>
        <line x1={x - 240} y1={y - 36} x2={x + 80} y2={y - 60} />
        <line x1={x - 240} y1={y} x2={x + 80} y2={y - 24} />
        <line x1={x - 240} y1={y + 36} x2={x + 80} y2={y + 12} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S11: the tidy family line cracks, a big number looms (no number yet)
export const CrackedLine: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => {
  const k = easeOut(clamp((t - 20) / 20));
  const segs = [
    [-30, -160, 20, -90],
    [20, -90, -40, -20],
    [-40, -20, 30, 50],
    [30, 50, -10, 130],
  ] as const;
  return (
    <g>
      <line x1={x - 620} y1={y - 150} x2={x + 620} y2={y - 150} stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" strokeDasharray="4 18" strokeOpacity={0.8} />
      {[-620, -200, 200, 620].map((dx) => (
        <circle key={dx} cx={x + dx} cy={y - 150} r={12} fill={DP.white} stroke={DP.ink} strokeWidth={3} opacity={0.8} />
      ))}
      {segs.map((s, i) => (
        <line key={i} x1={x + s[0]} y1={y + s[1]} x2={x + s[2]} y2={y + s[3]} stroke={DP.orange} strokeWidth={9} strokeLinecap="round" opacity={k > (i + 1) / segs.length ? 1 : 0} />
      ))}
      <text x={x} y={y + 300} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={240} fill={DP.orange} stroke={DP.ink} strokeWidth={9} paintOrder="stroke" opacity={clamp(k) * 0.35}>?</text>
    </g>
  );
};

// ---------------------------------------------------------------- S13: DATA, a bar fills to 89% — the only big number in the part
export const VictimBar: React.FC<{ t: number; x?: number; y?: number; w?: number }> = ({ t, x = 960, y = 700, w = 1100 }) => {
  const p = easeOut(clamp((t - 2) / 50));
  const x0 = x - w / 2;
  const n = popIn(t, 2, 8);
  return (
    <g>
      <rect x={x0} y={y - 30} width={w} height={60} rx={30} fill={DP.chip} fillOpacity={0.9} stroke={DP.white} strokeOpacity={0.4} strokeWidth={3} />
      <rect x={x0} y={y - 30} width={w * 0.89 * p} height={60} rx={30} fill={DP.orange} />
      <line x1={x0 + w * 0.89} y1={y - 56} x2={x0 + w * 0.89} y2={y + 56} stroke={DP.white} strokeWidth={6} />
      <g opacity={clamp(n)} transform={`translate(${x} ${y - 220 - (1 - clamp(n)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke">
          <tspan fontSize={260} fill={DP.orange}>89%</tspan>
        </text>
      </g>
      <text x={x} y={y + 130} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={60} letterSpacing={4} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">VICTIMS NOT HUMPBACKS</text>
    </g>
  );
};

// ---------------------------------------------------------------- S14 / S15: a victim icon row — gray whale, sea lion, seal, sunfish appear one by one
export const VictimRow: React.FC<{ t: number; from?: number; count?: number; x?: number; y?: number }> = ({ t, from = 0, count = 2, x = 960, y = 620 }) => {
  const labels = ['GRAY WHALES', 'SEA LIONS', 'SEALS', 'A SUNFISH'];
  const icon = (i: number, cx: number) => {
    if (i === 0) return <DpGrayWhale uid="gray" adult flip x={cx} y={y} scale={0.2} t={t} swim={0.4} />;
    if (i === 1) {
      return (
        <g transform={`translate(${cx} ${y})`} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
          <path d="M -130 10 C -90 -40 40 -54 110 -18 L 160 -6 L 164 8 L 104 22 C 40 52 -80 48 -130 10 Z" fill="#6B5A4A" />
          <circle cx={116} cy={-14} r={8} fill={DP.ink} stroke="none" />
          <path d="M -130 10 L -176 -22 L -162 10 L -176 42 Z" fill="#5A4A3C" />
        </g>
      );
    }
    if (i === 2) return <DpSeal uid="seal" x={cx} y={y} scale={0.55} t={t} pose="swim" />;
    return (
      <g transform={`translate(${cx} ${y}) scale(0.85)`} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
        <path d="M -18 -118 C 6 -168 44 -166 58 -122 C 40 -112 24 -110 8 -108 Z" fill="#5A7288" />
        <path d="M -18 118 C 6 168 44 166 58 122 C 40 112 24 110 8 108 Z" fill="#5A7288" />
        <ellipse cx={0} cy={0} rx={96} ry={128} fill="#7A8FA3" />
        <circle cx={58} cy={-34} r={8} fill={DP.ink} stroke="none" />
      </g>
    );
  };
  return (
    <g>
      {Array.from({ length: count }, (_, j) => {
        const i = from + j;
        if (i < 0 || i >= labels.length) return null;
        const cx = x + (j - (count - 1) / 2) * 460;
        const k = popIn(t, 2 + j * 14, 8);
        return (
          <g key={i} opacity={clamp(k)}>
            {icon(i, cx)}
            <text x={cx} y={y + 220} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={48} letterSpacing={3} fill={DP.white} stroke={DP.ink} strokeWidth={5} paintOrder="stroke">{labels[i]}</text>
          </g>
        );
      })}
    </g>
  );
};

// ---------------------------------------------------------------- S17: the victim is another species, the humpbacks hold anyway
export const HoldVictim: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 640 }) => {
  const k = easeOut(clamp(t / 60));
  return (
    <g>
      <DpSeal uid="victim" x={cx} y={cy} scale={0.55} t={t} pose="swim" fear={0.4} />
      <DpHumpback uid="hold1" x={cx - 480} y={cy - 60} scale={0.55} t={t} swim={0.2} />
      <DpHumpback uid="hold2" flip x={cx + 480} y={cy + 80} scale={0.55} t={t + 12} swim={0.2} />
      <DpOrca uid="leaving" flip x={lerp(cx + 520, cx + 820, k)} y={cy - 200} scale={0.5} t={t} mouth={0.15} opacity={0.7} />
    </g>
  );
};

/** Little pop helper so chips/labels written here can share the same ease (used by shots for big numbers). */
export const popIn = (t: number, at: number, d = 8) => backOut(clamp((t - at) / d));
