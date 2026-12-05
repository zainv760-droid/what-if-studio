import React from 'react';
import { Schematic, SCH, FONT, rnd } from '../../engine';
import { pop, seg, INK, CREAM, GOLD, RED, InsertStage, Cam, Shadow } from './index';

// Extra shared props for the grocery video, parts 08-10 (additive file; index.tsx is unchanged).

export const DayCard: React.FC<{ t: number; id: string; word?: string; n: string; size?: number; sub?: string }> = ({ t, id, word = 'DAY', n, size = 400, sub }) => (
  <g>
    <Schematic t={t} id={id} />
    <g transform={`translate(960 ${330 + (1 - pop(t, 0, 10)) * 30})`} opacity={pop(t, 0, 10)}>
      <text textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={14} fill={SCH.line}>{word}</text>
    </g>
    <g transform={`translate(960 730) scale(${1.4 - 0.4 * pop(t, 4, 10)})`} opacity={pop(t, 4, 10)}>
      <text textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} fill={SCH.live}>{n}</text>
    </g>
    {sub ? <text x={960} y={890} textAnchor="middle" fontFamily={FONT.ui} fontSize={64} fontWeight={800} letterSpacing={8} fill={SCH.line} opacity={pop(t, 12, 8)}>{sub}</text> : null}
  </g>
);

/** A tin can standing on (x, y). */
export const Can: React.FC<{ x: number; y: number; s?: number; c?: string; label?: string; rot?: number }> = ({ x, y, s = 1, c = '#D9534F', label = '', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={5} rx={78} ry={10} fill="#000" opacity={0.3} />
    <path d="M -64 -156 L -64 -8 Q 0 14 64 -8 L 64 -156 Z" fill="#C9D0D6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -64 -134 Q 0 -114 64 -134 L 64 -30 Q 0 -10 -64 -30 Z" fill={c} stroke={INK} strokeWidth={4} />
    <path d="M 28 -124 L 64 -134 L 64 -30 L 28 -20 Z" fill="#000" opacity={0.18} />
    <ellipse cx={0} cy={-156} rx={64} ry={15} fill="#E4E9EE" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={-156} rx={40} ry={8} fill="none" stroke="#8E98A0" strokeWidth={3} />
    {label ? (
      <g>
        <rect x={-56} y={-104} width={112} height={46} rx={7} fill={CREAM} stroke={INK} strokeWidth={3.5} />
        <text y={-72} textAnchor="middle" fontFamily={FONT.ui} fontSize={Math.min(28, 150 / Math.max(1, label.length))} fontWeight={800} letterSpacing={1} fill={INK}>{label}</text>
      </g>
    ) : null}
    <path d="M -50 -120 L -50 -30" stroke="#FFFFFF" strokeWidth={6} opacity={0.35} strokeLinecap="round" />
  </g>
);

/** A single big object on a table with a slow push-in. */
export const Item: React.FC<{ t: number; len: number; id: string; top?: string; edge?: string; children: React.ReactNode }> = ({ t, len, id, top = '#7A6A5A', edge = '#4A3E34', children }) => (
  <InsertStage t={t} id={id} top={top} edge={edge}>
    <Cam z={1 + 0.06 * Math.min(1, t / len)} y={620}>
      <g transform={`translate(960 860) scale(${0.9 + 0.1 * pop(t, 0, 6)}) translate(-960 -860)`}>{children}</g>
    </Cam>
  </InsertStage>
);

export const Puff: React.FC<{ x: number; y: number; t: number; at?: number; c?: string; r?: number }> = ({ x, y, t, at = 0, c = '#F6F2EA', r = 220 }) => {
  const u = seg(t, at, at + 22);
  if (t < at || u >= 1) return null;
  return (
    <g opacity={(1 - u) * 0.8}>
      {Array.from({ length: 14 }).map((_, i) => (
        <circle key={i} cx={x + (rnd(71, i) - 0.5) * 2 * r * (0.4 + u)} cy={y - rnd(72, i) * r * (0.3 + u)} r={18 + rnd(73, i) * 36 * (0.5 + u)} fill={c} />
      ))}
    </g>
  );
};

/** A sheet of paper / sign with lines of text. */
export const Sign: React.FC<{ x: number; y: number; lines: string[]; size?: number; w: number; bg?: string; fg?: string; rot?: number; post?: number }> = ({ x, y, lines, size = 48, w, bg = '#F6E7B0', fg = INK, rot = 0, post = 0 }) => {
  const h = lines.length * size * 1.25 + size * 0.9;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      {post ? <path d={`M 0 ${h / 2} V ${h / 2 + post}`} stroke="#8A6A44" strokeWidth={18} strokeLinecap="round" /> : null}
      <rect x={-w / 2 + 8} y={-h / 2 + 10} width={w} height={h} rx={12} fill="#000" opacity={0.28} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={12} fill={bg} stroke={INK} strokeWidth={6} />
      {lines.map((l, i) => (
        <text key={i} y={-h / 2 + size * 1.25 * (i + 1) + size * 0.05} textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} letterSpacing={2} fill={fg}>{l}</text>
      ))}
    </g>
  );
};

export const Arrow: React.FC<{ d: string; c?: string; w?: number; o?: number }> = ({ d, c = RED, w = 12, o = 1 }) => (
  <path d={d} stroke={c} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o} />
);

export { Shadow, GOLD };
