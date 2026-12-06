import React from 'react';
import { rnd } from '../anim';
import { DpDefs } from './defs';

export type OceanTone = 'surface' | 'mid' | 'deep';

/** Soft shafts of light from above. Shimmer + sway, never static. */
export const DpRays: React.FC<{ t: number; n?: number; o?: number }> = ({ t, n = 7, o = 0.2 }) => (
  <g style={{ mixBlendMode: 'screen' }} filter="url(#dpSoft)">
    {Array.from({ length: n }, (_, i) => {
      const x0 = 120 + i * (1800 / n) + Math.sin(t / 90 + i * 1.3) * 50;
      const w = 40 + rnd(3, i) * 50;
      const lean = 160 + rnd(5, i) * 220;
      const shimmer = 0.55 + 0.45 * Math.sin(t / 24 + i * 1.7);
      return <polygon key={i} points={`${x0 - w},-40 ${x0 + w},-40 ${x0 + lean + w * 3},1120 ${x0 + lean - w * 2},1120`} fill="url(#dpRay)" opacity={o * shimmer} />;
    })}
  </g>
);

/** Rising bubbles / drifting particles. `rise` > 0 = bubbles go up; `rise` ~ 0 = floating dust. */
export const DpBubbles: React.FC<{ t: number; n?: number; seed?: number; rise?: number; opacity?: number }> = ({ t, n = 40, seed = 1, rise = 1.2, opacity = 0.55 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const r = 1.5 + rnd(seed, i + 100) * (rise > 0.3 ? 7 : 2.5);
      const sp = (0.4 + rnd(seed, i + 200)) * rise;
      const span = 1160;
      const y = 1100 - ((t * sp * 1.4 + rnd(seed, i + 300) * span) % span);
      const x = rnd(seed, i) * 1920 + Math.sin(t / 34 + i * 2.1) * (12 + rnd(seed, i + 400) * 16);
      return rise > 0.3 ? (
        <g key={i} opacity={opacity * (0.4 + rnd(seed, i + 500) * 0.6)}>
          <circle cx={x} cy={y} r={r} fill="#BFEFFF" fillOpacity={0.12} stroke="#CFF3FF" strokeWidth={1.4} />
          <circle cx={x - r * 0.3} cy={y - r * 0.3} r={r * 0.22} fill="#fff" />
        </g>
      ) : (
        <circle key={i} cx={x} cy={(y + t * 0.2) % 1100} r={r} fill="#CFF3FF" opacity={opacity * 0.5 * (0.4 + rnd(seed, i + 500) * 0.6)} />
      );
    })}
  </g>
);

/**
 * OCEAN SCENE (STYLE.md 1): dark blue gradient, god-rays, bubbles, vignette. `floor` adds a dark seabed with a slow parallax.
 * `cx` pans the background layers (parallax) without moving the foreground; wrap your own camera around the whole scene.
 */
export const DpOcean: React.FC<{ t: number; tone?: OceanTone; rays?: boolean; bubbles?: number; floor?: boolean; vignette?: boolean; cx?: number; dim?: number; mounted?: boolean }> = ({
  t,
  tone = 'mid',
  rays = true,
  bubbles = 36,
  floor = false,
  vignette = true,
  cx = 0,
  dim = 0,
  mounted = false,
}) => (
  <g>
    {mounted ? null : <DpDefs />}
    <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#dpOcean-${tone})`} />
    {rays ? <DpRays t={t + cx * 0.05} o={tone === 'surface' ? 0.3 : tone === 'mid' ? 0.2 : 0.1} /> : null}
    {/* far haze bands drift sideways at half speed (parallax) */}
    {[0, 1, 2].map((i) => (
      <ellipse key={i} cx={(i * 800 + 200 - cx * 0.3 + t * 0.15 * (i + 1)) % 2400 - 240} cy={640 + i * 70} rx={620} ry={70} fill="#2C86A8" opacity={0.05 + i * 0.012} />
    ))}
    {floor ? (
      <g transform={`translate(${-cx * 0.6} 0)`}>
        <path d="M -200 980 C 200 930 420 990 760 950 C 1100 910 1400 990 1760 940 C 1980 915 2200 960 2300 950 L 2300 1200 L -200 1200 Z" fill="#050B13" />
        <path d="M -200 1030 C 300 1000 700 1050 1200 1020 C 1600 995 1900 1040 2300 1020 L 2300 1200 L -200 1200 Z" fill="#02060B" />
      </g>
    ) : null}
    {bubbles > 0 ? <DpBubbles t={t} n={bubbles} /> : null}
    {dim > 0 ? <rect x={-200} y={-200} width={2320} height={1480} fill="#000" opacity={dim} /> : null}
    {vignette ? <rect width={1920} height={1080} fill="url(#dpVig)" /> : null}
  </g>
);
