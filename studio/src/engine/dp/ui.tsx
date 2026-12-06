import React from 'react';
import { backOut, clamp, easeOut, rnd } from '../anim';
import { Footage, footageKey } from '../footage';
import index from '../../footage-index.json';
import { DpDefs } from './defs';
import { DP, DPFONT } from './palette';
import { DpBus } from './sets';

// Width estimate for heavy Montserrat caps, in em per character (used to fit lines and size chips; the text itself is laid out by the browser).
const EM: Record<string, number> = { I: 0.36, J: 0.62, L: 0.7, T: 0.78, F: 0.74, E: 0.78, Y: 0.86, '?': 0.7, ' ': 0.3, ',': 0.3, '.': 0.3, M: 1.08, W: 1.22, H: 0.92, N: 0.92, D: 0.9, O: 0.98, Q: 0.98, G: 0.92, U: 0.9, A: 0.9, V: 0.88, X: 0.88, K: 0.86, R: 0.84, B: 0.84, C: 0.86, S: 0.78, P: 0.8, Z: 0.8 };
const txtW = (s: string, size: number, track = 0) => [...s.toUpperCase()].reduce((a, c) => a + (EM[c] ?? 0.82) * size + track, 0);

// ---------------------------------------------------------------- LABEL CHIP (STYLE.md 3)

/** Dark rounded chip, white bold caps, thin white leader line to the target, optional small tracked sub-label. t = frames since it appears. */
export const DpLabelChip: React.FC<{ x: number; y: number; tx?: number; ty?: number; text: string; sub?: string; t: number; size?: number; accent?: boolean }> = ({ x, y, tx, ty, text, sub, t, size = 40, accent = false }) => {
  if (t < 0) return null;
  const w = Math.max(txtW(text, size) + 56, sub ? txtW(sub, size * 0.42, 3) + 40 : 0);
  const h = size + 40;
  const pop = backOut(clamp(t / 7));
  const line = easeOut(clamp((t - 4) / 12));
  const hasLine = tx !== undefined && ty !== undefined;
  // leader starts at the chip edge nearest the target
  const sx = hasLine ? (tx! < x - w / 2 ? x - w / 2 : tx! > x + w / 2 ? x + w / 2 : x) : x;
  const sy = hasLine ? (ty! < y ? y - h / 2 : y + h / 2 + (sub ? size * 0.9 : 0)) : y;
  return (
    <g>
      {hasLine ? (
        <g>
          <line x1={sx} y1={sy} x2={sx + (tx! - sx) * line} y2={sy + (ty! - sy) * line} stroke={DP.white} strokeWidth={3} strokeLinecap="round" opacity={0.9} />
          {line > 0.95 ? <circle cx={tx} cy={ty} r={7} fill={DP.white} stroke={DP.ink} strokeWidth={2} /> : null}
        </g>
      ) : null}
      <g transform={`translate(${x} ${y}) scale(${pop})`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h * 0.28} fill={DP.chip} fillOpacity={0.92} stroke={accent ? DP.orange : DP.white} strokeOpacity={0.9} strokeWidth={3} />
        <text y={size * 0.36} textAnchor="middle" fontFamily={DPFONT} fontWeight={800} fontSize={size} fill={accent ? DP.orange : DP.white} letterSpacing={1}>
          {text}
        </text>
        {sub ? (
          <text y={h / 2 + size * 0.62} textAnchor="middle" fontFamily={DPFONT} fontWeight={700} fontSize={size * 0.42} fill={DP.white} opacity={0.85} letterSpacing={3}>
            {sub}
          </text>
        ) : null}
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- TEXT CARD

export type DpWord = { w: string; at: number; orange?: boolean };

/**
 * Build card words from a spec: "WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN *AQUARIUM?"
 * "/" = line break, a leading "*" marks the ORANGE word. `ats` = local frame each word appears (same order as the words).
 * Script words are never altered: pass the exact script words, only the case is yours (cards are ALL CAPS).
 */
export const dpWords = (spec: string, ats: number[]): DpWord[][] => {
  let k = 0;
  return spec.split('/').map((ln) =>
    ln
      .trim()
      .split(/\s+/)
      .map((raw) => {
        const orange = raw.startsWith('*');
        return { w: raw.replace('*', ''), at: ats[Math.min(k++, ats.length - 1)], orange };
      }),
  );
};

/**
 * Full text card: near-black background (optional cage bars / grid texture), 1-2 lines, words appear one by one on their frame,
 * one orange word. Each line is one SVG text (words are tspans), so spacing is exact; the size shrinks until the widest line fits 1760 px.
 */
export const DpTextCard: React.FC<{ t: number; lines: DpWord[][]; size?: number; y?: number; bg?: 'black' | 'bars' | 'grid' | 'clear'; sub?: string; subAt?: number }> = ({ t, lines, size = 112, y = 540, bg = 'black', sub, subAt = 0 }) => {
  const widest = Math.max(...lines.map((ln) => txtW(ln.map((w) => w.w).join(' '), 1, 0.02)));
  const fs = Math.min(size, Math.floor(1760 / widest));
  const lh = fs * 1.24;
  const top = y - ((lines.length - 1) * lh) / 2 + fs * 0.34;
  return (
    <g>
      <DpDefs />
      {bg !== 'clear' ? <rect width={1920} height={1080} fill="#03060B" /> : null}
      {bg === 'bars'
        ? Array.from({ length: 13 }, (_, i) => <rect key={i} x={40 + i * 150} y={-20} width={26} height={1120} fill="#0B121B" stroke="#070B11" strokeWidth={3} />)
        : null}
      {bg === 'grid'
        ? Array.from({ length: 16 }, (_, i) => (
            <g key={i}>
              <line x1={i * 128} y1={0} x2={i * 128} y2={1080} stroke="#0E1824" strokeWidth={2} />
              <line x1={0} y1={i * 72} x2={1920} y2={i * 72} stroke="#0E1824" strokeWidth={2} />
            </g>
          ))
        : null}
      {lines.map((ln, li) => (
        <text key={li} x={960} y={top + li * lh} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={fs} letterSpacing={fs * 0.02} xmlSpace="preserve">
          {ln.map((wd, wi) => (
            <tspan key={wi} fill={wd.orange ? DP.orange : DP.white} fillOpacity={easeOut(clamp((t - wd.at) / 6))}>
              {wd.w}
              {wi < ln.length - 1 ? ' ' : ''}
            </tspan>
          ))}
        </text>
      ))}
      {sub ? (
        <text x={960} y={top + (lines.length - 1) * lh + fs * 0.95} textAnchor="middle" fontFamily={DPFONT} fontWeight={700} fontSize={Math.max(26, fs * 0.27)} letterSpacing={8} fill={DP.white} opacity={0.8 * easeOut(clamp((t - subAt) / 10))}>
          {sub}
        </text>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- GHOST COMPARE

const HumanSil: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle cx={0} cy={-236} r={32} />
    <rect x={-34} y={-200} width={68} height={104} rx={20} />
    <rect x={-30} y={-100} width={26} height={100} rx={10} />
    <rect x={4} y={-100} width={26} height={100} rx={10} />
  </g>
);

/** Faint dashed silhouette of a known object beside the animal, with a small tag chip. kinds: bus | semi | car | human | people (50 figures, 5 x 10). */
export const DpGhostCompare: React.FC<{ kind: 'bus' | 'semi' | 'car' | 'human' | 'people'; x: number; y: number; scale?: number; tag: string; t: number; tagDy?: number }> = ({ kind, x, y, scale = 1, tag, t, tagDy = 70 }) => {
  const k = easeOut(clamp(t / 14));
  const style = { fill: '#fff', fillOpacity: 0.07, stroke: '#fff', strokeOpacity: 0.7, strokeWidth: 5, strokeDasharray: '16 12' } as const;
  return (
    <g opacity={k}>
      <g transform={`translate(${x} ${y}) scale(${scale})`} {...style}>
        {kind === 'bus' ? <DpBus x={0} y={0} ghost /> : null}
        {kind === 'semi' ? (
          <g>
            <rect x={-360} y={-200} width={540} height={170} rx={10} />
            <rect x={190} y={-150} width={170} height={120} rx={14} />
            {[-280, -190, 40, 270].map((wx, i) => (
              <circle key={i} cx={wx} cy={-22} r={32} />
            ))}
          </g>
        ) : null}
        {kind === 'car' ? (
          <g>
            <path d="M -170 -30 L -170 -90 C -100 -100 -80 -150 -10 -150 C 70 -150 90 -100 160 -90 L 170 -30 Z" />
            {[-100, 100].map((wx, i) => (
              <circle key={i} cx={wx} cy={-26} r={30} />
            ))}
          </g>
        ) : null}
        {kind === 'human' ? <HumanSil /> : null}
        {kind === 'people'
          ? Array.from({ length: 50 }, (_, i) => (
              <g key={i} transform={`translate(${((i % 10) - 4.5) * 74} ${Math.floor(i / 10) * -150 + 280}) `}>
                <g transform="scale(0.28)" style={{ opacity: clamp((t - i * 0.5) / 6) }}>
                  <HumanSil />
                </g>
              </g>
            ))
          : null}
      </g>
      <DpLabelChip x={x} y={y + tagDy} text={tag} t={t - 6} size={30} />
    </g>
  );
};

// ---------------------------------------------------------------- POV FRAME

/** View through a dark rounded frame (diver mask in the sample): dark surround, scratches / streaks, drifting particles. children = what you see. */
export const DpPovFrame: React.FC<{ t: number; children?: React.ReactNode; kind?: 'mask' | 'binoc' | 'window' }> = ({ t, children, kind = 'mask' }) => {
  const sway = Math.sin(t / 40) * 6;
  const hole =
    kind === 'binoc'
      ? 'M 330 540 a 300 300 0 1 0 600 0 a 300 300 0 1 0 -600 0 Z M 990 540 a 300 300 0 1 0 600 0 a 300 300 0 1 0 -600 0 Z'
      : kind === 'window'
        ? 'M 260 150 H 1660 A 40 40 0 0 1 1700 190 V 890 A 40 40 0 0 1 1660 930 H 260 A 40 40 0 0 1 220 890 V 190 A 40 40 0 0 1 260 150 Z'
        : 'M 300 190 C 300 120 360 100 520 96 H 1400 C 1560 100 1620 120 1620 190 V 770 C 1620 900 1540 980 1400 984 H 520 C 380 980 300 900 300 770 Z';
  return (
    <g>
      <DpDefs />
      <g transform={`translate(${sway} 0)`}>{children}</g>
      <path d={`M -100 -100 H 2020 V 1180 H -100 Z ${hole}`} fillRule="evenodd" fill="#02050A" fillOpacity={0.97} />
      <path d={hole} fill="none" stroke="#7FB8CC" strokeOpacity={0.22} strokeWidth={6} />
      {/* scratches + streaks on the glass */}
      {Array.from({ length: 9 }, (_, i) => {
        const sx = 420 + rnd(7, i) * 1100;
        const sy = 160 + rnd(8, i) * 700;
        return <path key={i} d={`M ${sx} ${sy} l ${40 + rnd(9, i) * 120} ${-20 + rnd(10, i) * 40}`} stroke="#CFEFFF" strokeOpacity={0.1 + rnd(11, i) * 0.12} strokeWidth={1.6} fill="none" />;
      })}
      {Array.from({ length: 16 }, (_, i) => (
        <circle key={i} cx={(rnd(2, i) * 1920 + t * (0.3 + rnd(4, i))) % 1920} cy={(rnd(3, i) * 1080 + Math.sin(t / 30 + i) * 20) % 1080} r={1.5 + rnd(5, i) * 2.5} fill="#CFF3FF" opacity={0.35} />
      ))}
    </g>
  );
};

// ---------------------------------------------------------------- DATA: ECG, GAUGE, WIREFRAME

const g = (x: number, c: number, s: number) => Math.exp(-((x - c) * (x - c)) / (2 * s * s));
const ecg = (ph: number) => 0.12 * g(ph, 0.15, 0.03) - 0.1 * g(ph, 0.285, 0.01) + 1.0 * g(ph, 0.31, 0.008) - 0.25 * g(ph, 0.34, 0.01) + 0.25 * g(ph, 0.56, 0.05);

/** Thin cyan heartbeat line that scrolls left to right. bpm drives the beat spacing. */
export const DpEcgLine: React.FC<{ x: number; y: number; w?: number; h?: number; t: number; bpm?: number; label?: string }> = ({ x, y, w = 900, h = 120, t, bpm = 60, label }) => {
  const beatPx = 300 * (60 / bpm);
  const n = 220;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const px = (i / n) * w;
    const ph = (((px - t * 4.5) / beatPx) % 1 + 1) % 1;
    return `${px.toFixed(1)},${(-ecg(ph) * h).toFixed(1)}`;
  }).join(' ');
  return (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={0} x2={w} y2={0} stroke={DP.cyan} strokeOpacity={0.15} strokeWidth={2} />
      <polyline points={pts} fill="none" stroke={DP.cyan} strokeWidth={9} strokeOpacity={0.25} strokeLinejoin="round" filter="url(#dpSoft2)" />
      <polyline points={pts} fill="none" stroke={DP.cyan} strokeWidth={3.5} strokeLinejoin="round" strokeLinecap="round" />
      {label ? (
        <text x={0} y={h * 0.55 + 40} fontFamily={DPFONT} fontWeight={800} fontSize={30} letterSpacing={3} fill={DP.cyan}>
          {label}
        </text>
      ) : null}
    </g>
  );
};

/** Half-circle gauge (bite force, speed, calories). value 0..1 (you animate it), label under the dial. */
export const DpGauge: React.FC<{ x: number; y: number; r?: number; value: number; label?: string; unit?: string; t?: number }> = ({ x, y, r = 220, value, label, unit, t = 99 }) => {
  const v = clamp(value) * easeOut(clamp(t / 20));
  const ang = Math.PI * (1 - v); // 180deg .. 0deg
  const nx = Math.cos(ang) * (r - 40);
  const ny = -Math.sin(ang) * (r - 40);
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${r} 0`} fill="none" stroke={DP.cyan} strokeOpacity={0.25} strokeWidth={16} strokeLinecap="round" />
      <path d={`M ${-r} 0 A ${r} ${r} 0 0 1 ${Math.cos(ang) * r} ${-Math.sin(ang) * r}`} fill="none" stroke={v > 0.75 ? DP.orange : DP.cyan} strokeWidth={16} strokeLinecap="round" />
      {Array.from({ length: 11 }, (_, i) => {
        const a = Math.PI * (1 - i / 10);
        return <line key={i} x1={Math.cos(a) * (r - 34)} y1={-Math.sin(a) * (r - 34)} x2={Math.cos(a) * (r - 18)} y2={-Math.sin(a) * (r - 18)} stroke={DP.white} strokeOpacity={0.6} strokeWidth={3} />;
      })}
      <line x1={0} y1={0} x2={nx} y2={ny} stroke={DP.white} strokeWidth={7} strokeLinecap="round" />
      <circle r={14} fill={DP.white} stroke={DP.ink} strokeWidth={3} />
      {label ? (
        <text y={70} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={54} fill={DP.white} letterSpacing={2}>
          {label}
        </text>
      ) : null}
      {unit ? (
        <text y={112} textAnchor="middle" fontFamily={DPFONT} fontWeight={700} fontSize={24} fill={DP.cyan} letterSpacing={6}>
          {unit}
        </text>
      ) : null}
    </g>
  );
};

/** Thin cyan wireframe cage / box (size chart, tank, "cage over animal") with a dimension line and number. p = draw-on progress 0..1. */
export const DpWireframe: React.FC<{ x: number; y: number; w: number; h: number; depth?: number; p?: number; dim?: string; grid?: number }> = ({ x, y, w, h, depth = 120, p = 1, dim, grid = 6 }) => {
  const dx = depth * 0.6;
  const dy = -depth * 0.4;
  const d = (s: string, k = 0) => <path d={s} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - easeOut(clamp(p * 1.4 - k))} />;
  return (
    <g transform={`translate(${x} ${y})`} fill="none" stroke={DP.cyan} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round">
      <g opacity={0.55}>
        {d(`M ${dx} ${dy} h ${w} v ${h} h ${-w} Z`, 0.1)}
      </g>
      {Array.from({ length: grid - 1 }, (_, i) => (
        <g key={i} opacity={0.3}>
          {d(`M ${((i + 1) * w) / grid} 0 V ${h}`, 0.2)}
        </g>
      ))}
      {d(`M 0 0 h ${w} v ${h} h ${-w} Z`)}
      {d(`M 0 0 L ${dx} ${dy} M ${w} 0 L ${w + dx} ${dy} M ${w} ${h} L ${w + dx} ${h + dy} M 0 ${h} L ${dx} ${h + dy}`, 0.1)}
      {dim ? (
        <g opacity={clamp((p - 0.6) * 4)} stroke={DP.yellow}>
          <path d={`M 0 ${h + 46} H ${w} M 0 ${h + 34} V ${h + 58} M ${w} ${h + 34} V ${h + 58}`} />
          <text x={w / 2} y={h + 100} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={44} fill={DP.yellow} stroke="none" letterSpacing={2}>
            {dim}
          </text>
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- ICONS (metaphor cutaways)

/** Simple symbolic icons: padlock, contract, flame (calories), cage. White line + one orange accent. */
export const DpIcon: React.FC<{ kind: 'padlock' | 'contract' | 'flame' | 'cage'; x: number; y: number; s?: number; t?: number }> = ({ kind, x, y, s = 1, t = 99 }) => {
  const k = backOut(clamp(t / 10));
  const common = { fill: 'none', stroke: DP.white, strokeWidth: 12, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <g transform={`translate(${x} ${y}) scale(${s * k})`}>
      <circle r={190} fill="url(#dpGlowCyan)" opacity={0.18} />
      {kind === 'padlock' ? (
        <g {...common}>
          <path d="M -70 -40 V -90 A 70 70 0 0 1 70 -90 V -40" />
          <rect x={-110} y={-40} width={220} height={170} rx={22} fill={DP.chip} />
          <circle cy={30} r={20} fill={DP.orange} stroke="none" />
          <path d="M 0 50 V 90" stroke={DP.orange} />
        </g>
      ) : null}
      {kind === 'contract' ? (
        <g {...common}>
          <rect x={-110} y={-150} width={220} height={290} rx={14} fill={DP.chip} />
          <path d="M -70 -100 H 70 M -70 -60 H 70 M -70 -20 H 30" strokeWidth={8} opacity={0.8} />
          <path d="M -70 70 C -50 20 -30 100 -10 50 S 30 40 50 60" stroke={DP.orange} strokeWidth={9} />
        </g>
      ) : null}
      {kind === 'flame' ? (
        <g {...common}>
          <path d="M 0 -150 C 30 -90 100 -60 100 30 C 100 100 50 140 0 140 C -50 140 -100 100 -100 30 C -100 -10 -70 -40 -50 -60 C -50 -20 -30 -10 -20 -30 C -10 -70 -10 -110 0 -150 Z" fill={DP.chip} />
          <path d="M 0 140 C -30 140 -50 110 -40 80 C -30 50 0 40 0 10 C 30 40 50 60 40 100 C 36 125 20 140 0 140 Z" fill={DP.orange} stroke="none" />
        </g>
      ) : null}
      {kind === 'cage' ? (
        <g {...common}>
          <rect x={-130} y={-120} width={260} height={240} rx={16} fill={DP.chip} />
          {[-65, 0, 65].map((bx) => (
            <path key={bx} d={`M ${bx} -120 V 120`} />
          ))}
          <path d="M -130 -50 H 130" stroke={DP.orange} strokeWidth={8} />
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- FOOTAGE SLOT + GRADE

const idx = index as Record<string, string>;

/** DP GRADE: darkened, teal / blue tint, vignette. Put it on top of footage (FootageSlot does this itself) or as the last layer of a shot. */
export const DpGrade: React.FC<{ tint?: number; vignette?: boolean }> = ({ tint = 0.3, vignette = true }) => (
  <g pointerEvents="none">
    <DpDefs />
    <rect width={1920} height={1080} fill="#06384D" opacity={tint} style={{ mixBlendMode: 'multiply' }} />
    <rect width={1920} height={1080} fill="#0B6E8A" opacity={tint * 0.18} style={{ mixBlendMode: 'screen' }} />
    {vignette ? <rect width={1920} height={1080} fill="url(#dpVig)" /> : null}
  </g>
);

/**
 * FOOTAGE SLOT (Muse fills it): wraps the engine's Footage (same slot ids, same footage.json / MUSE flow) with the DP grade
 * and a default PUSH_IN (100 -> 112%). Until the clip exists it shows a labelled placeholder with the search keywords.
 */
export const DpFootageSlot: React.FC<{ slug: string; id: string; want: string; search: string; t: number; len?: number; zoom?: [number, number]; kind?: 'video' | 'image'; credit?: string; start?: number }> = ({
  slug,
  id,
  want,
  search,
  t,
  len = 90,
  zoom = [1, 1.12],
  kind = 'video',
  credit,
  start,
}) => {
  const has = !!idx[footageKey(slug, id)];
  return (
    <g>
      <Footage slug={slug} id={id} kind={kind} want={want} search={search} credit={credit} t={t} len={len} zoom={zoom} dim={0.22} start={start} />
      <DpGrade />
      {has ? null : (
        <g>
          <rect x={80} y={930} width={Math.min(1760, 90 + (id.length + search.length) * 23)} height={70} rx={20} fill={DP.chip} opacity={0.92} stroke={DP.cyan} strokeOpacity={0.6} strokeWidth={3} />
          <text x={110} y={975} fontFamily={DPFONT} fontWeight={700} fontSize={28} letterSpacing={2} fill={DP.cyan}>
            {`FOOT ${id} · ${search}`}
          </text>
        </g>
      )}
    </g>
  );
};
