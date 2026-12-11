import React from 'react';
import { backOut, clamp, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpDefs, DpHumpback, DpLabelChip, DpOrca } from '../../engine/dp';

// dp-humpback-p01 helpers (claude-M). Shots live in shots.tsx. Look: STYLE.md (OCEAN). Shot list: channels/danger-professor/parts/dp-humpback-p01.md.
// Clock rule: plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.  ev(sec, shotStartSec) = local frame of a voice moment.

export const SLUG = 'dp-humpback-p01';
export const ev = (sec: number, s0: number) => Math.round((sec - s0) * 30) + 2;

/** One continuous camera move: scale (and drift) around a point, over the shot's own length. */
export const Cam: React.FC<{ t: number; len: number; from?: number; to?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  t, len, from = 1, to = 1.1, cx = 960, cy = 540, dx = 0, dy = 0, children,
}) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return <g transform={`translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

export const Dark: React.FC<{ c?: string }> = ({ c = '#050A12' }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill={c} />
  </g>
);
export const Vig: React.FC = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;

// ---------------------------------------------------------------- one chip at a time (a chip is SWAPPED, never stacked)
export type ChipSpec = { at: number; text: string; sub?: string; accent?: boolean; x: number; y: number; tx?: number; ty?: number; size?: number };

/** Shows only the latest chip whose `at` (local frame) has passed. `at` values come from ev(). */
export const ChipSeq: React.FC<{ t: number; chips: ChipSpec[] }> = ({ t, chips }) => {
  let cur = -1;
  chips.forEach((c, i) => {
    if (t >= c.at) cur = i;
  });
  if (cur < 0) return null;
  const c = chips[cur];
  return <DpLabelChip x={c.x} y={c.y} tx={c.tx} ty={c.ty} text={c.text} sub={c.sub} t={t - c.at} size={c.size} accent={c.accent} />;
};

// ---------------------------------------------------------------- S03: ten killer whales circling (the floe sits at the centre)
/** Ten DpOrca on an ellipse around (cx, cy). Slow orbit; `t` drives it. */
export const OrcaRing: React.FC<{ t: number; cx: number; cy: number; rx?: number; ry?: number; scale?: number; n?: number }> = ({ t, cx, cy, rx = 760, ry = 250, scale = 0.42, n = 10 }) => {
  const items = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + t * 0.006;
    const x = cx + Math.cos(a) * rx;
    const y = cy + Math.sin(a) * ry;
    const facingRight = -Math.sin(a) < 0; // moving along the orbit: tangent x component
    return { i, x, y, back: Math.sin(a) < 0, flip: !facingRight, sc: scale * (0.78 + 0.22 * ((Math.sin(a) + 1) / 2)) };
  });
  const ordered = [...items].sort((a, b) => a.y - b.y);
  return (
    <g>
      {ordered.map((o) => (
        <DpOrca key={o.i} uid={`r${o.i}`} x={o.x} y={o.y} scale={o.sc} flip={o.flip} t={t + o.i * 11} male={o.i === 0} opacity={o.back ? 0.8 : 1} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- S11: DATA timeline 1951 -> 2012 with observer dots (cyan thin line style)
/** p 0..1 draws the line left to right; dots (54) fill along it. Only numbers from PLAN: 1951, 2012, AT LEAST 54 OBSERVERS. */
export const ObserverTimeline: React.FC<{ p: number; t: number; y?: number }> = ({ p, t, y = 560 }) => {
  const x0 = 240;
  const x1 = 1680;
  const xe = x0 + (x1 - x0) * clamp(p);
  const dots = Array.from({ length: 54 }, (_, i) => {
    const px = x0 + 40 + ((x1 - x0 - 80) * ((i * 37) % 54)) / 53;
    const py = y - 40 - ((i * 53) % 7) * 18;
    return { i, px, py };
  });
  const shown = Math.floor(54 * easeOut(clamp((p - 0.1) / 0.85)));
  return (
    <g fontFamily={DPFONT} fontWeight={800}>
      <line x1={x0} y1={y} x2={xe} y2={y} stroke={DP.cyan} strokeWidth={5} strokeLinecap="round" />
      <line x1={x0} y1={y - 26} x2={x0} y2={y + 26} stroke={DP.cyan} strokeWidth={5} />
      {p > 0.98 ? <line x1={x1} y1={y - 26} x2={x1} y2={y + 26} stroke={DP.cyan} strokeWidth={5} /> : null}
      <text x={x0} y={y + 96} textAnchor="middle" fontSize={64} fill={DP.white} opacity={clamp(t / 8)}>1951</text>
      <text x={x1} y={y + 96} textAnchor="middle" fontSize={64} fill={DP.white} opacity={clamp(p * 6 - 5)}>2012</text>
      {dots.slice(0, shown).map((d) => (
        <circle key={d.i} cx={d.px} cy={d.py} r={9} fill={DP.yellow} stroke={DP.ink} strokeWidth={2.5} opacity={0.95} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- S14: victim name plates (no photos)
/** Dark rounded plates dropping in; `items` = text + local frame they appear. Ghost outline behind each is a dashed rounded shape. */
export const NamePlates: React.FC<{ t: number; items: { text: string; at: number }[]; y?: number }> = ({ t, items, y = 540 }) => (
  <g fontFamily={DPFONT} fontWeight={800}>
    {items.map((it, i) => {
      const k = clamp((t - it.at) / 9);
      if (k <= 0) return null;
      const pop = backOut(k);
      const w = 560;
      const cx = 960 + (i - (items.length - 1) / 2) * 600;
      return (
        <g key={i} transform={`translate(${cx} ${y - (1 - easeOut(k)) * 90}) scale(${pop})`} opacity={k}>
          <rect x={-w / 2 + 20} y={-90} width={w - 40} height={180} rx={44} fill="none" stroke={DP.white} strokeOpacity={0.25} strokeWidth={3} strokeDasharray="14 12" />
          <rect x={-w / 2 + 40} y={-70} width={w - 80} height={140} rx={34} fill={DP.chip} fillOpacity={0.95} stroke={DP.white} strokeWidth={3} />
          <text y={18} textAnchor="middle" fontSize={44} fill={DP.white} letterSpacing={1}>{it.text}</text>
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- S16: 9 small humpbacks, one lit orange ("roughly one in nine")
export const NineHumpbacks: React.FC<{ t: number; litAt: number }> = ({ t, litAt }) => (
  <g>
    {Array.from({ length: 9 }, (_, i) => {
      const col = i % 3;
      const row = Math.floor(i / 3);
      const x = 520 + col * 440 + Math.sin((t + i * 13) / 40) * 10;
      const y = 300 + row * 260;
      const lit = i === 4 && t >= litAt;
      return (
        <g key={i}>
          {lit ? <ellipse cx={x} cy={y} rx={250} ry={95} fill={DP.orange} opacity={0.26 * easeOut(clamp((t - litAt) / 10))} /> : null}
          <DpHumpback uid={`n${i}`} x={x} y={y} scale={0.26} t={t + i * 17} flip={i % 2 === 1} ghost={!lit} opacity={lit ? 1 : 0.55} />
        </g>
      );
    })}
  </g>
);

// ---------------------------------------------------------------- S08: the 2016 review as a paper stack, "2016" stamped on top
export const ReviewPapers: React.FC<{ t: number; stampAt: number }> = ({ t, stampAt }) => {
  const k = clamp((t - stampAt) / 6);
  return (
    <g transform="translate(960 560)">
      {[3, 2, 1, 0].map((i) => (
        <g key={i} transform={`translate(${i * 14 - 20} ${-i * 16}) rotate(${(i - 1.5) * 2.2})`}>
          <rect x={-250} y={-330} width={500} height={660} rx={14} fill="#CFD8DD" stroke={DP.ink} strokeWidth={6} />
          {Array.from({ length: 9 }, (_, j) => (
            <rect key={j} x={-190} y={-250 + j * 56} width={j % 3 === 2 ? 220 : 380} height={14} rx={7} fill="#7C8A94" opacity={0.7} />
          ))}
        </g>
      ))}
      {k > 0 ? (
        <g transform={`translate(0 -20) rotate(-8) scale(${1.5 - 0.5 * easeOut(k)})`} opacity={k}>
          <rect x={-170} y={-70} width={340} height={140} rx={18} fill="none" stroke={DP.orange} strokeWidth={10} />
          <text y={36} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={104} fill={DP.orange}>2016</text>
        </g>
      ) : null}
    </g>
  );
};
