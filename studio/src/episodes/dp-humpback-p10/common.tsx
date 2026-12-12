import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { DP, DPFONT, DpGrayWhale, DpHumpback, DpOrca, DpSeal, DpSoundWave } from '../../engine/dp';

// dp-humpback-p10 helpers (claude-Q). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p10.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.
// ev, Cam, Dark, Vig, ChipSeq are claude-M's p01 helpers, re-exported so p10 has ONE import. Whales come from engine/dp (KIT2), never redrawn here.
// The DpNudge hold (S08, S12) needs no helper here: shots.tsx imports DpNudge directly from '../dp-humpback-common/nudge' with hold.

export { ev, Cam, Dark, Vig, ChipSeq } from '../dp-humpback-p01/common';
export type { ChipSpec } from '../dp-humpback-p01/common';

export const SLUG = 'dp-humpback-p10';

/** S03 DATA: a three-point frame with only the first point lit; the threat line is drawn toward the response. */
export const ThreePointFrame: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 640 }) => {
  const first = popIn(t, 8, 15);
  const line = easeOut(clamp((t - 24) / 48));
  const points = [
    { dx: -470, label: 'FIRST', lit: true },
    { dx: 0, label: 'SECOND', lit: false },
    { dx: 470, label: 'THIRD', lit: false },
  ];
  return (
    <g>
      <line x1={x - 470} y1={y - 185} x2={x + 470} y2={y - 185} stroke={DP.cyan} strokeWidth={5} strokeDasharray="4 20" strokeLinecap="round" opacity={0.45} />
      {points.map((p, i) => (
        <g key={p.label} opacity={p.lit ? 1 : 0.34}>
          <circle
            cx={x + p.dx}
            cy={y - 185}
            r={p.lit ? 58 * Math.max(0.01, first) : 46}
            fill={p.lit ? DP.orange : DP.chip}
            stroke={p.lit ? DP.white : DP.cyan}
            strokeWidth={5}
          />
          <text
            x={x + p.dx}
            y={y - 162}
            textAnchor="middle"
            fontFamily={DPFONT}
            fontSize={58}
            fontWeight={900}
            fill={p.lit ? DP.white : DP.cyan}
          >
            {i + 1}
          </text>
          <text x={x + p.dx} y={y - 82} textAnchor="middle" fontFamily={DPFONT} fontSize={42} fontWeight={900} fill={p.lit ? DP.white : DP.cyan}>
            {p.label}
          </text>
        </g>
      ))}
      <DpOrca uid="p10-frame-orca" x={x - 560} y={y + 150} scale={0.46} t={t} swim={0.75} opacity={0.92} />
      <path
        d={`M${x - 385} ${y + 118} C${x - 160} ${y + 40} ${x + 90} ${y + 185} ${x + 330} ${y + 112}`}
        fill="none"
        stroke={DP.orange}
        strokeWidth={7}
        strokeDasharray="3 22"
        strokeLinecap="round"
        opacity={0.25 + line * 0.75}
      />
      <path
        d={`M${lerp(x - 385, x + 330, line)} ${y + 118 - Math.sin(line * Math.PI) * 42} l-34 -4 l20 28 Z`}
        fill={DP.orange}
        opacity={line}
      />
      <DpHumpback uid="p10-frame-humpback" x={x + 520} y={y + 150 + Math.sin(t / 16) * 8} scale={0.56} t={t} flip swim={0.4} />
      <text x={x - 560} y={y + 285} textAnchor="middle" fontFamily={DPFONT} fontSize={40} fontWeight={900} fill={DP.cyan}>
        THREAT
      </text>
      <text x={x + 520} y={y + 285} textAnchor="middle" fontFamily={DPFONT} fontSize={40} fontWeight={900} fill={DP.white}>
        RESPONSE
      </text>
    </g>
  );
};

/** S04: an attack rings out and a humpback turns toward the sound; the victim stays unseen. */
export const AttackSoundTurn: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const turn = easeInOut(clamp((t - 24) / 118));
  const whaleX = lerp(cx - 520, cx - 120, turn);
  const whaleY = cy + 85 - turn * 70 + Math.sin(t / 16) * 8;
  return (
    <g>
      <DpSoundWave
        x={cx + 520}
        y={cy - 80}
        t={t}
        angle={180}
        spread={66}
        len={820}
        rings={4}
        life={74}
        kind="call"
        color={DP.cyan}
        width={6}
        opacity={0.82}
      />
      <DpOrca uid="p10-attack-orca" x={cx + 560} y={cy - 70 + Math.sin(t / 15) * 7} scale={0.58} t={t} flip swim={0.95} />
      <ellipse cx={cx + 350} cy={cy + 130} rx={150} ry={52} fill={DP.chip} opacity={0.42} />
      <text x={cx + 350} y={cy + 148} textAnchor="middle" fontFamily={DPFONT} fontSize={72} fontWeight={900} fill={DP.cyan} opacity={0.72}>
        ?
      </text>
      <DpHumpback uid="p10-attack-humpback" x={whaleX} y={whaleY} scale={0.68} t={t} swim={0.4 + turn * 0.8} rot={lerp(6, -4, turn)} />
    </g>
  );
};

/** S05: humpbacks crowd in around an orca and get in the way. */
export const Mobbing: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const close = easeInOut(clamp(t / 92));
  const whales = [
    { fromX: cx - 650, toX: cx - 390, y: cy - 105, scale: 0.58, flip: false, rot: 5 },
    { fromX: cx - 560, toX: cx - 300, y: cy + 155, scale: 0.64, flip: false, rot: -6 },
    { fromX: cx + 660, toX: cx + 405, y: cy - 125, scale: 0.56, flip: true, rot: -5 },
    { fromX: cx + 580, toX: cx + 320, y: cy + 165, scale: 0.62, flip: true, rot: 6 },
  ];
  return (
    <g>
      {whales.map((w, i) => (
        <DpHumpback
          key={i}
          uid={`p10-mob-humpback-${i}`}
          x={lerp(w.fromX, w.toX, close)}
          y={w.y + Math.sin(t / 15 + i * 1.8) * 9}
          scale={w.scale}
          t={t + i * 11}
          flip={w.flip}
          swim={0.65}
          rot={w.rot}
        />
      ))}
      <DpOrca uid="p10-mob-orca" x={cx + Math.sin(t / 24) * 24} y={cy + 15} scale={0.56} t={t} flip={Math.sin(t / 48) > 0} swim={0.7} />
      {[-260, -90, 90, 260].map((dx, i) => {
        const rise = ((t * 2.6 + i * 27) % 76) / 76;
        return (
          <g key={dx} opacity={(1 - rise) * close}>
            <circle cx={cx + dx} cy={cy + 105 - rise * 130} r={6 + (i % 3) * 4} fill={DP.cyan} />
            <path
              d={`M${cx + dx - 42} ${cy + 128} Q${cx + dx} ${cy + 62 - rise * 55} ${cx + dx + 42} ${cy + 128}`}
              fill="none"
              stroke={DP.white}
              strokeWidth={5}
              strokeLinecap="round"
              opacity={0.7}
            />
          </g>
        );
      })}
    </g>
  );
};

/** S10: an orca-call alarm rings toward a distant calf while a seal rests nearby. */
export const AlarmElsewhere: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const answer = easeInOut(clamp((t - 18) / 82));
  return (
    <g>
      <DpSoundWave
        x={cx - 620}
        y={cy - 155}
        t={t}
        angle={12}
        spread={44}
        len={980}
        rings={4}
        life={82}
        kind="call"
        color={DP.cyan}
        width={5}
        opacity={0.68}
      />
      <DpOrca uid="p10-alarm-orca" x={cx - 650} y={cy - 150 + Math.sin(t / 15) * 7} scale={0.5} t={t} swim={0.85} opacity={0.9} />
      <DpGrayWhale uid="p10-alarm-calf" x={cx + 575} y={cy - 105 + Math.sin(t / 14) * 7} scale={0.52} t={t} flip swim={0.45} fear={0.55} />
      <DpHumpback
        uid="p10-alarm-humpback"
        x={lerp(cx - 80, cx + 165, answer)}
        y={cy + 105 - answer * 35 + Math.sin(t / 16) * 8}
        scale={0.66}
        t={t}
        swim={0.35 + answer * 0.55}
        rot={-3}
      />
      <DpSeal uid="p10-alarm-seal" x={cx - 285} y={cy + 215 + Math.sin(t / 18) * 5} scale={0.58} t={t} pose="rest" fear={0.18} />
    </g>
  );
};

/** S14 ICON: a next-video card with a play mark. */
export const NextVideoCard: React.FC<{ t: number; x?: number; y?: number }> = ({ t, x = 960, y = 580 }) => {
  const k = popIn(t, 8, 16);
  const pulse = 1 + Math.sin(t / 13) * 0.035;
  return (
    <g opacity={k} transform={`translate(${x} ${y}) scale(${Math.max(0.01, k)})`}>
      <rect x={-455} y={-270} width={910} height={540} rx={34} fill={DP.chip} stroke={DP.cyan} strokeWidth={6} opacity={0.96} />
      <path d="M-455 -105 C-250 -190 -60 -55 120 -125 C285 -188 390 -120 455 -155 L455 -270 L-455 -270 Z" fill="#12384A" opacity={0.9} />
      <path d="M-455 165 Q-300 105 -145 165 T165 165 T455 145 L455 270 L-455 270 Z" fill="#0E2C3D" opacity={0.95} />
      <DpHumpback uid="p10-next-humpback" x={-155} y={72} scale={0.42} t={t} swim={0.35} opacity={0.82} />
      <g transform={`translate(190 -5) scale(${pulse})`}>
        <circle r={112} fill={DP.orange} stroke={DP.white} strokeWidth={7} />
        <path d="M-34 -58 L72 0 L-34 58 Z" fill={DP.white} strokeLinejoin="round" />
      </g>
      <text x={0} y={225} textAnchor="middle" fontFamily={DPFONT} fontSize={58} fontWeight={900} fill={DP.white}>
        NEXT VIDEO
      </text>
    </g>
  );
};

/** S15: comment bubbles rise over the sea, a humpback below. */
export const CommentBubbles: React.FC<{ t: number; cx?: number; cy?: number }> = ({ t, cx = 960, cy = 620 }) => {
  const bubbles = [
    { dx: -430, delay: 0, w: 300, mark: '?' },
    { dx: -95, delay: 26, w: 360, mark: '?' },
    { dx: 285, delay: 52, w: 310, mark: '?' },
    { dx: 555, delay: 78, w: 250, mark: '?' },
  ];
  return (
    <g>
      <DpHumpback uid="p10-comments-humpback" x={cx - 80} y={cy + 245 + Math.sin(t / 17) * 8} scale={0.62} t={t} swim={0.38} opacity={0.94} />
      {bubbles.map((b, i) => {
        const rise = easeOut(clamp((t - b.delay) / 92));
        const pop = popIn(t, b.delay + 4, 14);
        const bx = cx + b.dx;
        const by = lerp(cy + 155, cy - 265 + (i % 2) * 72, rise);
        return (
          <g key={i} opacity={pop} transform={`translate(${bx} ${by}) scale(${Math.max(0.01, pop)})`}>
            <rect x={-b.w / 2} y={-72} width={b.w} height={144} rx={34} fill={DP.chip} stroke={DP.cyan} strokeWidth={5} opacity={0.96} />
            <path d="M-42 68 L-78 128 L28 70 Z" fill={DP.chip} stroke={DP.cyan} strokeWidth={5} strokeLinejoin="round" />
            <text x={-b.w / 2 + 52} y={28} textAnchor="middle" fontFamily={DPFONT} fontSize={76} fontWeight={900} fill={DP.orange}>
              {b.mark}
            </text>
            {[-28, 18].map((ly, j) => (
              <rect key={ly} x={-b.w / 2 + 105} y={ly} width={b.w - 150 - j * 52} height={24} rx={12} fill={DP.cyan} opacity={0.62} />
            ))}
          </g>
        );
      })}
    </g>
  );
};

/** Pop-in scale for a big label or icon: 0 before `at`, backOut to 1 over `d` frames. */
export const popIn = (t: number, at: number, d = 14): number => backOut(clamp((t - at) / d));
