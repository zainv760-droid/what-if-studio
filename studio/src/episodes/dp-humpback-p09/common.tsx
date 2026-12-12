import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpHumpback, DpOrca, DpSeal, DpSoundWave } from '../../engine/dp';

// dp-humpback-p09 helpers (claude-Q). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p09.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p09 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.
// The DpNudge replay (S06-S07) needs no helper here: shots.tsx imports DpNudge directly from '../dp-humpback-common/nudge'.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p09';

/** S02: an orca attack rings out; a humpback turns and swims toward the sound. */
export const SoundArrival: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const swim = easeInOut(clamp((t - 18) / 150));
  const whaleX = lerp(cx - 560, cx - 90, swim);
  const whaleY = cy + 70 - swim * 55 + Math.sin(t / 16) * 8;
  return (
    <g>
      <DpSoundWave
        x={cx + 470}
        y={cy - 55}
        t={t}
        angle={180}
        spread={68}
        len={760}
        rings={4}
        life={72}
        kind="call"
        color={DP.cyan}
        width={6}
        opacity={0.8}
      />
      <DpOrca uid="p09-sound-orca" x={cx + 520} y={cy - 45 + Math.sin(t / 15) * 7} scale={0.58} t={t} flip swim={0.9} />
      <DpSeal uid="p09-sound-seal" x={cx + 285} y={cy + 105} scale={0.62} t={t} pose="swim" fear={0.75} flip />
      <DpHumpback uid="p09-sound-humpback" x={whaleX} y={whaleY} scale={0.66} t={t} swim={0.45 + swim * 0.75} rot={-3 - swim * 4} />
    </g>
  );
};

/** S03: the humpback has arrived beside the seal; the rings fade and the explanation runs out. */
export const ArrivalFade: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const fade = 1 - easeOut(clamp(t / 105));
  const mark = popIn(t, 42, 16);
  return (
    <g>
      <DpSoundWave
        x={cx + 560}
        y={cy - 70}
        t={t}
        angle={180}
        spread={62}
        len={620}
        rings={3}
        life={84}
        kind="call"
        color={DP.cyan}
        width={5}
        opacity={0.12 + fade * 0.55}
      />
      <DpHumpback uid="p09-arrival-humpback" x={cx - 210} y={cy + Math.sin(t / 17) * 8} scale={0.68} t={t} swim={0.28} />
      <DpSeal uid="p09-arrival-seal" x={cx + 300} y={cy + 80 - Math.sin(t / 14) * 6} scale={0.68} t={t} pose="swim" fear={0.45} flip />
      <DpOrca uid="p09-arrival-orca" x={cx + 610} y={cy - 85} scale={0.5} t={t} flip swim={0.55} opacity={0.55} />
      <text
        x={cx - 210}
        y={cy - 225}
        textAnchor="middle"
        fontFamily={DPFONT}
        fontSize={175}
        fontWeight={900}
        fill={DP.orange}
        opacity={mark * 0.92}
        transform={`translate(${cx - 210} ${cy - 290}) scale(${Math.max(0.01, mark)}) translate(${-(cx - 210)} ${-(cy - 290)})`}
      >
        ?
      </text>
    </g>
  );
};

/** S10 DATA: a cautious balance that never settles; INTERSPECIFIC ALTRUISM is held back, not claimed. */
export const CautiousBalance: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 650 }) => {
  const tilt = Math.sin(t / 24) * 5.5;
  const label = popIn(t, 34, 16);
  const panY = (side: number) => y - 205 + Math.sin((tilt * Math.PI) / 180) * side * 430;
  return (
    <g>
      <g opacity={label} transform={`translate(${x} ${y - 395}) scale(${Math.max(0.01, label)})`}>
        <rect x={-430} y={-72} width={860} height={132} rx={24} fill={DP.chip} stroke={DP.cyan} strokeWidth={5} strokeDasharray="18 14" opacity={0.94} />
        <text x={0} y={24} textAnchor="middle" fontFamily={DPFONT} fontSize={66} fontWeight={900} fill={DP.white}>
          INTERSPECIFIC <tspan fill={DP.orange}>ALTRUISM</tspan>
        </text>
      </g>
      <path d={`M${x - 95} ${y + 275} L${x} ${y - 205} L${x + 95} ${y + 275} Z`} fill="#10202E" stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" />
      <rect x={x - 230} y={y + 275} width={460} height={34} rx={17} fill={DP.chip} stroke={DP.cyan} strokeWidth={4} />
      <g transform={`rotate(${tilt} ${x} ${y - 205})`}>
        <line x1={x - 470} y1={y - 205} x2={x + 470} y2={y - 205} stroke={DP.white} strokeWidth={13} strokeLinecap="round" />
        <circle cx={x} cy={y - 205} r={24} fill={DP.orange} stroke={DP.white} strokeWidth={5} />
      </g>
      {[-1, 1].map((side) => (
        <g key={side}>
          <line x1={x + side * 430} y1={panY(side)} x2={x + side * 345} y2={panY(side) + 118} stroke={DP.cyan} strokeWidth={5} />
          <line x1={x + side * 430} y1={panY(side)} x2={x + side * 515} y2={panY(side) + 118} stroke={DP.cyan} strokeWidth={5} />
          <path
            d={`M${x + side * 330} ${panY(side) + 118} Q${x + side * 430} ${panY(side) + 190} ${x + side * 530} ${panY(side) + 118} Z`}
            fill={DP.chip}
            stroke={DP.cyan}
            strokeWidth={5}
            strokeLinejoin="round"
          />
        </g>
      ))}
      <text x={x - 430} y={panY(-1) + 105} textAnchor="middle" fontFamily={DPFONT} fontSize={92} fontWeight={900} fill={DP.cyan} opacity={0.85}>
        ?
      </text>
      <text x={x + 430} y={panY(1) + 105} textAnchor="middle" fontFamily={DPFONT} fontSize={92} fontWeight={900} fill={DP.cyan} opacity={0.85}>
        ?
      </text>
    </g>
  );
};

/** S13: a social group of humpbacks moving together. */
export const SocialGroup: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const drift = Math.sin(t / 55) * 26;
  const whales = [
    { dx: -470, dy: 95, scale: 0.52, swim: 0.42, opacity: 0.72 },
    { dx: -165, dy: -75, scale: 0.66, swim: 0.55, opacity: 1 },
    { dx: 205, dy: 80, scale: 0.6, swim: 0.5, opacity: 0.94 },
    { dx: 515, dy: -55, scale: 0.48, swim: 0.4, opacity: 0.68 },
  ];
  return (
    <g>
      {whales.map((w, i) => (
        <DpHumpback
          key={i}
          uid={`p09-social-humpback-${i}`}
          x={cx + w.dx + drift * (i % 2 === 0 ? 1 : 0.55)}
          y={cy + w.dy + Math.sin(t / 16 + i * 1.7) * 9}
          scale={w.scale}
          t={t + i * 13}
          swim={w.swim}
          opacity={w.opacity}
        />
      ))}
      {[0, 1, 2].map((i) => (
        <DpSoundWave
          key={i}
          x={cx - 165 + i * 185}
          y={cy - 20 + (i % 2) * 75}
          t={t + i * 21}
          spread={180}
          len={150}
          rings={2}
          life={66}
          kind="call"
          color={DP.cyan}
          width={4}
          opacity={0.32}
        />
      ))}
    </g>
  );
};

/** S14: a humpback turns toward a distressed seal while faint noise rings pass unanswered. */
export const DistressTurn: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const turn = easeInOut(clamp((t - 10) / 82));
  const whaleX = lerp(cx - 430, cx - 105, turn);
  const whaleY = cy + 55 - turn * 45 + Math.sin(t / 16) * 8;
  return (
    <g>
      <DpSoundWave
        x={cx - 680}
        y={cy - 190}
        t={t}
        angle={18}
        spread={42}
        len={760}
        rings={3}
        life={90}
        kind="silent"
        color={DP.cyan}
        width={4}
        opacity={0.34}
      />
      <DpHumpback
        uid="p09-distress-humpback"
        x={whaleX}
        y={whaleY}
        scale={0.68}
        t={t}
        swim={0.35 + turn * 0.5}
        rot={lerp(7, -4, turn)}
      />
      <DpSeal
        uid="p09-distress-seal"
        x={cx + 405}
        y={cy + 35 + Math.sin(t / 9) * 10}
        scale={0.72}
        t={t}
        pose="swim"
        fear={0.9}
        flip
        rot={Math.sin(t / 10) * 7}
      />
      {[0, 1, 2].map((i) => {
        const rise = ((t * 2.4 + i * 31) % 84) / 84;
        return (
          <circle
            key={i}
            cx={cx + 330 + i * 58}
            cy={cy - 45 - rise * 125}
            r={6 + i * 3}
            fill="none"
            stroke={DP.cyan}
            strokeWidth={3}
            opacity={(1 - rise) * 0.55}
          />
        );
      })}
    </g>
  );
};

/** Pop-in scale for a big label or icon: 0 before `at`, backOut to 1 over `d` frames. */
export const popIn = (t: number, at: number, d = 14): number => backOut(clamp((t - at) / d));
