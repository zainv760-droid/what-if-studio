import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpHumpback, DpSeal } from '../../engine/dp';

// dp-humpback-p08 helpers (claude-P). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p08.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p08 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p08';

/** S02: a humpback holds beside a seal while small clock marks pass, hour after hour. */
export const GuardStranger: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => {
  const bob = Math.sin(t / 18) * 8;
  return (
    <g>
      <DpHumpback uid="p08-guard-humpback" x={x - 300} y={y + bob} scale={0.62} t={t} swim={0.25} />
      <DpSeal uid="p08-guard-seal" x={x + 330} y={y + 55 - bob * 0.5} scale={0.72} t={t} pose="swim" fear={0.25} flip />
      {[-150, 0, 150].map((dx, i) => {
        const k = popIn(t, 14 + i * 22, 14);
        const hand = -90 + ((t + i * 35) % 90) * 4;
        return (
          <g key={i} opacity={0.35 + 0.65 * k} transform={`translate(${x + dx} ${y - 255}) scale(${Math.max(0.01, k)})`}>
            <circle r={42} fill={DP.chip} stroke={DP.cyan} strokeWidth={5} opacity={0.92} />
            <line x1={0} y1={0} x2={0} y2={-27} stroke={DP.white} strokeWidth={6} strokeLinecap="round" transform={`rotate(${hand})`} />
            <line x1={0} y1={0} x2={19} y2={0} stroke={DP.orange} strokeWidth={6} strokeLinecap="round" transform={`rotate(${hand / 3})`} />
            <circle r={5} fill={DP.white} />
          </g>
        );
      })}
    </g>
  );
};

/** S03: the guarded stranger again, with a big question mark over the humpback. */
export const GuardQuestion: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 640 }) => {
  const k = popIn(t, 10, 16);
  return (
    <g>
      <GuardStranger t={t} x={cx} y={cy + 35} />
      <text
        x={cx - 300}
        y={cy - 205}
        textAnchor="middle"
        fontFamily={DPFONT}
        fontSize={190}
        fontWeight={900}
        fill={DP.orange}
        opacity={k}
        transform={`translate(${cx - 300} ${cy - 270}) scale(${Math.max(0.01, k)}) translate(${-(cx - 300)} ${-(cy - 270)})`}
      >
        ?
      </text>
    </g>
  );
};

/** Simple drawn diver: wetsuit silhouette, tank and fins. The whale is always DpHumpback. */
const DiverFigure: React.FC<{ x: number; y: number; scale?: number; rot?: number; opacity?: number }> = ({
  x,
  y,
  scale = 1,
  rot = 0,
  opacity = 1,
}) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) rotate(${rot}) scale(${scale})`}>
    <rect x={-58} y={-22} width={72} height={24} rx={12} fill={DP.cyan} opacity={0.75} />
    <path d="M-72 18 L42 8 L92 22 L48 38 L-54 42 Z" fill="#10202E" stroke={DP.cyan} strokeWidth={4} strokeLinejoin="round" />
    <circle cx={112} cy={20} r={25} fill="#10202E" stroke={DP.cyan} strokeWidth={4} />
    <path d="M104 8 L132 14 L126 30 L102 28 Z" fill={DP.cyan} opacity={0.85} />
    <path d="M42 34 L86 78 L104 66 L64 24 Z" fill="#10202E" stroke={DP.cyan} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-48 38 L-96 82 L-76 96 L-28 52 Z" fill="#10202E" stroke={DP.cyan} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-96 82 L-150 76 L-132 108 L-76 96 Z" fill={DP.orange} opacity={0.9} />
    <path d="M-72 20 L-122 48 L-108 66 L-58 40 Z" fill="#10202E" stroke={DP.cyan} strokeWidth={4} strokeLinejoin="round" />
    <path d="M-122 48 L-172 58 L-154 84 L-108 66 Z" fill={DP.orange} opacity={0.65} />
  </g>
);

/** Simple drawn boat for the timer beat. */
const BoatFigure: React.FC<{ x: number; y: number; scale?: number; opacity?: number }> = ({ x, y, scale = 1, opacity = 1 }) => (
  <g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M-130 28 L130 28 L88 78 L-82 78 Z" fill="#10202E" stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-58} y={-42} width={104} height={70} rx={10} fill={DP.chip} stroke={DP.white} strokeWidth={4} />
    <rect x={-38} y={-24} width={28} height={26} rx={4} fill={DP.cyan} opacity={0.8} />
    <rect x={6} y={-24} width={28} height={26} rx={4} fill={DP.cyan} opacity={0.8} />
    <line x1={62} y1={26} x2={62} y2={-92} stroke={DP.white} strokeWidth={6} strokeLinecap="round" />
    <path d="M62 -92 L112 -62 L62 -42 Z" fill={DP.orange} opacity={0.9} />
    <path d="M-150 96 Q-90 78 -30 96 T90 96 T190 96" fill="none" stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" opacity={0.65} />
  </g>
);

/** S06: Rarotonga scene — a humpback pushes and lifts a diver through the water. */
export const RarotongaScene: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => {
  const push = easeInOut(clamp(t / 105));
  const lift = Math.sin(clamp(t / 105) * Math.PI);
  const whaleX = lerp(x - 360, x - 120, push);
  const diverX = lerp(x + 105, x + 330, push);
  const diverY = y - 35 - lift * 105 + Math.sin(t / 11) * 6;
  return (
    <g>
      {[0, 1, 2, 3, 4].map((i) => (
        <circle
          key={i}
          cx={diverX - 90 + i * 42}
          cy={diverY + 95 + ((t * 2 + i * 29) % 90)}
          r={5 + (i % 3) * 3}
          fill="none"
          stroke={DP.cyan}
          strokeWidth={3}
          opacity={0.35}
        />
      ))}
      <DpHumpback uid="p08-rarotonga-humpback" x={whaleX} y={y + Math.sin(t / 17) * 8} scale={0.72} t={t} swim={0.45} rot={-4 - lift * 5} />
      <DiverFigure x={diverX} y={diverY} scale={0.92} rot={-10 + lift * 14} />
    </g>
  );
};

/** S07 DATA: a timer bar fills under ROUGHLY 10 MIN while the diver moves back toward the boat. */
export const TimerBar: React.FC<{ t: number; x?: number; y?: number; w?: number }> = ({ t, x = 960, y = 620, w = 980 }) => {
  const k = easeOut(clamp((t - 8) / 78));
  const left = x - w / 2;
  const diverX = lerp(left + 80, left + w - 245, k);
  const textK = popIn(t, 10, 16);
  return (
    <g>
      <text
        x={x}
        y={y - 205}
        textAnchor="middle"
        fontFamily={DPFONT}
        fontSize={118}
        fontWeight={900}
        fill={DP.white}
        opacity={textK}
        transform={`translate(${x} ${y - 245}) scale(${Math.max(0.01, textK)}) translate(${-x} ${-(y - 245)})`}
      >
        ROUGHLY <tspan fill={DP.orange}>10 MIN</tspan>
      </text>
      <DiverFigure x={diverX} y={y - 35 + Math.sin(t / 12) * 7} scale={0.72} rot={-6} />
      <BoatFigure x={left + w - 105} y={y - 72} scale={0.82} />
      <rect x={left} y={y + 92} width={w} height={44} rx={22} fill={DP.chip} stroke={DP.cyan} strokeWidth={4} opacity={0.96} />
      <rect x={left + 7} y={y + 99} width={Math.max(0, (w - 14) * k)} height={30} rx={15} fill={DP.orange} />
      {[0.25, 0.5, 0.75].map((p) => (
        <line key={p} x1={left + w * p} y1={y + 92} x2={left + w * p} y2={y + 136} stroke={DP.white} strokeWidth={3} opacity={0.45} />
      ))}
    </g>
  );
};

/** S08/S15: a drawn tiger shark with stripes; the size label keeps the ABOUT hedge. */
export const TigerShark: React.FC<{
  t: number;
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  opacity?: number;
  showLabel?: boolean;
}> = ({ t, x = 960, y = 620, scale = 1, flip = false, opacity = 1, showLabel = true }) => {
  const sway = Math.sin(t / 14) * 5;
  const labelK = popIn(t, 18, 15);
  return (
    <g opacity={opacity}>
      <g transform={`translate(${x} ${y + sway}) scale(${(flip ? -1 : 1) * scale} ${scale})`}>
        <path
          d="M-390 -18 L-300 -112 L-268 -28 C-120 -92 150 -88 330 -28 C398 -6 430 18 398 42 C300 98 40 112 -150 78 L-270 42 L-318 132 L-392 34 Z"
          fill="#35566B"
          stroke={DP.cyan}
          strokeWidth={5}
          strokeLinejoin="round"
        />
        <path d="M-42 -76 L38 -168 L92 -70 C42 -58 -8 -60 -42 -76 Z" fill="#2A4658" stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" />
        <path d="M118 72 L196 154 L238 58 C196 82 154 84 118 72 Z" fill="#2A4658" stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" />
        <path d="M-118 74 L-48 150 L8 66 C-36 82 -82 84 -118 74 Z" fill="#2A4658" stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" opacity={0.9} />
        {[-210, -130, -50, 30, 110, 190].map((sx, i) => (
          <path
            key={sx}
            d={`M${sx} ${-58 + (i % 2) * 10} Q${sx + 24} 0 ${sx - 4} ${58 - (i % 2) * 8}`}
            fill="none"
            stroke="#142A3A"
            strokeWidth={17}
            strokeLinecap="round"
            opacity={0.55}
          />
        ))}
        <path d="M282 38 Q340 58 392 34" fill="none" stroke={DP.white} strokeWidth={5} strokeLinecap="round" opacity={0.8} />
        {[0, 1, 2, 3].map((i) => (
          <path key={i} d={`M${306 + i * 22} 48 l8 18 l9 -16`} fill={DP.white} opacity={0.9} />
        ))}
        <circle cx={330} cy={-8} r={9} fill={DP.ink} />
        <path d="M258 -34 Q282 4 258 42 M292 -30 Q314 4 292 38" fill="none" stroke={DP.cyan} strokeWidth={4} opacity={0.55} />
      </g>
      {showLabel && (
        <text
          x={x}
          y={y + 215 * scale}
          textAnchor="middle"
          fontFamily={DPFONT}
          fontSize={76}
          fontWeight={900}
          fill={DP.white}
          opacity={labelK}
          transform={`translate(${x} ${y + 190 * scale}) scale(${Math.max(0.01, labelK)}) translate(${-x} ${-(y + 190 * scale)})`}
        >
          ABOUT <tspan fill={DP.orange}>4.5 M</tspan>
        </text>
      )}
    </g>
  );
};

/** S09: as she believes it — diver, humpback between her and the shark. No glow, no shield icon, no fact claim. */
export const ShieldScene: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const drift = easeInOut(clamp(t / 75));
  return (
    <g>
      <DiverFigure x={cx - 560} y={cy - 30 + Math.sin(t / 12) * 7} scale={0.82} rot={-5} />
      <DpHumpback
        uid="p08-shield-humpback"
        x={lerp(cx - 150, cx - 35, drift)}
        y={cy + Math.sin(t / 17) * 8}
        scale={0.7}
        t={t}
        swim={0.3}
        rot={-3}
      />
      <TigerShark t={t} x={cx + 520} y={cy + 35} scale={0.62} flip showLabel={false} opacity={0.92} />
    </g>
  );
};

/** S10: a second humpback slaps the water near the tiger shark. */
export const SlapWhale: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const slap = Math.abs(Math.sin(t / 13));
  return (
    <g>
      <DpHumpback uid="p08-slap-humpback" x={cx - 330} y={cy + Math.sin(t / 16) * 8} scale={0.7} t={t} swim={0.55} rot={-5} />
      <g transform={`translate(${cx + 95} ${cy - 105}) rotate(${-28 + slap * 42})`}>
        <path d="M0 0 C110 -28 225 -12 318 42 C215 58 92 48 0 18 Z" fill="#17384A" stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" />
      </g>
      {[-70, -25, 25, 75, 125].map((dx, i) => {
        const rise = ((t * 3 + i * 23) % 72) / 72;
        return (
          <g key={dx} opacity={(1 - rise) * (0.35 + slap * 0.65)}>
            <circle cx={cx + 285 + dx} cy={cy - 35 - rise * 130} r={7 + (i % 3) * 4} fill={DP.cyan} />
            <path
              d={`M${cx + 250 + dx} ${cy + 8} Q${cx + 285 + dx} ${cy - 55 - rise * 70} ${cx + 322 + dx} ${cy + 8}`}
              fill="none"
              stroke={DP.white}
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.75}
            />
          </g>
        );
      })}
      <TigerShark t={t} x={cx + 545} y={cy + 105} scale={0.58} flip showLabel={false} opacity={0.94} />
    </g>
  );
};

/** S13: the Rarotonga scene replays smaller inside a dashed frame, a big question mark over it. */
export const ReplayQuestion: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 630 }) => {
  const k = popIn(t, 12, 16);
  return (
    <g>
      <rect x={cx - 650} y={cy - 300} width={1300} height={600} rx={28} fill={DP.chip} stroke={DP.cyan} strokeWidth={5} strokeDasharray="22 16" opacity={0.72} />
      <g transform={`translate(${cx} ${cy + 25}) scale(0.78) translate(${-cx} ${-(cy + 25)})`} opacity={0.92}>
        <RarotongaScene t={t} x={cx} y={cy + 25} />
      </g>
      <path d={`M${cx - 565} ${cy - 225} L${cx - 490} ${cy - 180} L${cx - 565} ${cy - 135} Z`} fill={DP.orange} opacity={0.9} />
      <text
        x={cx + 455}
        y={cy - 145}
        textAnchor="middle"
        fontFamily={DPFONT}
        fontSize={205}
        fontWeight={900}
        fill={DP.orange}
        opacity={k}
        transform={`translate(${cx + 455} ${cy - 215}) scale(${Math.max(0.01, k)}) translate(${-(cx + 455)} ${-(cy - 215)})`}
      >
        ?
      </text>
    </g>
  );
};

/** S14: her account card stays on screen, not crossed out. */
export const AccountCard: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 620 }) => {
  const k = popIn(t, 8, 16);
  return (
    <g opacity={k} transform={`translate(${x} ${y}) scale(${Math.max(0.01, k)}) rotate(-2)`}>
      <rect x={-360} y={-245} width={720} height={490} rx={26} fill="#E8EEF2" stroke={DP.cyan} strokeWidth={6} />
      <rect x={-360} y={-245} width={720} height={92} rx={26} fill={DP.chip} />
      <text x={0} y={-184} textAnchor="middle" fontFamily={DPFONT} fontSize={58} fontWeight={900} fill={DP.white}>
        HER ACCOUNT
      </text>
      {[-72, 8, 88].map((ly, i) => (
        <rect key={ly} x={-285} y={ly} width={570 - i * 78} height={30} rx={15} fill="#9FB3C0" opacity={0.78} />
      ))}
      <circle cx={252} cy={168} r={48} fill="none" stroke={DP.orange} strokeWidth={9} />
      <path d="M224 168 L246 190 L286 140" fill="none" stroke={DP.orange} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** S15: the tiger shark simply swims past and away. */
export const SharkPassing: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const k = easeInOut(clamp(t / 82));
  const sharkX = lerp(cx - 430, cx + 620, k);
  return (
    <g>
      <path
        d={`M${cx - 650} ${cy + 150} C${cx - 260} ${cy + 80} ${cx + 180} ${cy + 190} ${cx + 680} ${cy + 95}`}
        fill="none"
        stroke={DP.cyan}
        strokeWidth={5}
        strokeDasharray="4 24"
        strokeLinecap="round"
        opacity={0.5}
      />
      <TigerShark t={t} x={sharkX} y={cy - Math.sin(k * Math.PI) * 45} scale={0.78} showLabel={false} opacity={1 - k * 0.38} />
    </g>
  );
};

/** S17: watchers below; the guardian outline is dashed inside a thought bubble — imagined, not real. */
export const GuardianWish: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 610 }) => {
  const wish = 0.45 + Math.sin(t / 20) * 0.12;
  return (
    <g>
      <ellipse cx={cx} cy={cy - 105} rx={560} ry={285} fill={DP.chip} stroke={DP.cyan} strokeWidth={5} strokeDasharray="18 16" opacity={0.55} />
      <ellipse cx={cx} cy={cy - 105} rx={455} ry={205} fill="none" stroke={DP.orange} strokeWidth={6} strokeDasharray="16 18" opacity={wish} />
      <DpHumpback uid="p08-guardian-wish-humpback" x={cx} y={cy - 95 + Math.sin(t / 18) * 8} scale={0.62} t={t} swim={0.25} opacity={0.82} />
      <circle cx={cx - 250} cy={cy + 235} r={24} fill={DP.chip} stroke={DP.cyan} strokeWidth={4} opacity={0.8} />
      <circle cx={cx - 150} cy={cy + 285} r={17} fill={DP.chip} stroke={DP.cyan} strokeWidth={4} opacity={0.8} />
      {[-430, -215, 0, 215, 430].map((dx, i) => (
        <g key={dx} transform={`translate(${cx + dx} ${cy + 390})`}>
          <circle cx={0} cy={-72 + (i % 2) * 8} r={42} fill="#10202E" stroke={DP.cyan} strokeWidth={4} />
          <path d="M-82 82 C-70 8 -38 -22 0 -22 C38 -22 70 8 82 82 Z" fill="#10202E" stroke={DP.cyan} strokeWidth={4} strokeLinejoin="round" />
        </g>
      ))}
    </g>
  );
};

/** S18 ICON: a distance-rule sign — a swimmer crossed out. */
export const DistanceIcon: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const k = popIn(t, 6, 16);
  return (
    <g opacity={k} transform={`translate(${x} ${y}) scale(${Math.max(0.01, k) * s})`}>
      <circle r={300} fill={DP.chip} stroke={DP.orange} strokeWidth={34} />
      <circle cx={-92} cy={-82} r={48} fill={DP.white} />
      <path d="M-48 -42 C28 -8 92 34 142 104" fill="none" stroke={DP.white} strokeWidth={46} strokeLinecap="round" />
      <path d="M-22 -18 C-88 28 -132 42 -188 34" fill="none" stroke={DP.white} strokeWidth={38} strokeLinecap="round" />
      <path d="M118 76 L196 44 M132 98 L190 132" fill="none" stroke={DP.white} strokeWidth={36} strokeLinecap="round" />
      <path d="M-205 142 Q-130 104 -55 142 T95 142 T235 142" fill="none" stroke={DP.cyan} strokeWidth={24} strokeLinecap="round" />
      <line x1={-212} y1={212} x2={212} y2={-212} stroke={DP.orange} strokeWidth={42} strokeLinecap="round" />
    </g>
  );
};

/** Pop-in scale for a big label or icon: 0 before `at`, backOut to 1 over `d` frames. */
export const popIn = (t: number, at: number, d = 14): number => backOut(clamp((t - at) / d));
