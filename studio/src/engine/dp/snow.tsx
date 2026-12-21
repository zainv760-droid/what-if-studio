import React from 'react';
import { clamp, rnd } from '../anim';

// MARINE SNOW (dp-bigfin p09 and any deep shot): slow falling flecks; inside a lamp cone they blaze up = backscatter glare.
//   n, seed, fall (speed), opacity, size
//   glare = { x, y, angle, spread, len, k }  cone starting at the lamp; k 0..1 = how bad the glare is ("high beams in fog")
// Full 1920 x 1080 frame. Draw it ABOVE the animals / vehicle.

export type DpGlare = { x: number; y: number; angle?: number; spread?: number; len?: number; k?: number };
export type DpMarineSnowProps = { t: number; n?: number; seed?: number; fall?: number; opacity?: number; size?: number; drift?: number; glare?: DpGlare };

export const DpMarineSnow: React.FC<DpMarineSnowProps> = ({ t, n = 160, seed = 5, fall = 1, opacity = 0.7, size = 1, drift = 0.25, glare }) => {
  const k = clamp(glare?.k ?? 1);
  const ang = ((glare?.angle ?? 0) * Math.PI) / 180;
  const spread = ((glare?.spread ?? 24) * Math.PI) / 180;
  const len = glare?.len ?? 1000;
  const hit = (px: number, py: number) => {
    if (!glare) return 0;
    const d = Math.hypot(px - glare.x, py - glare.y);
    let a = Math.atan2(py - glare.y, px - glare.x) - ang;
    a = Math.atan2(Math.sin(a), Math.cos(a));
    return clamp(1 - Math.abs(a) / spread) * clamp(1 - d / len) * 1.8;
  };
  return (
    <g>
      {glare && k > 0 ? (
        <g style={{ mixBlendMode: 'screen' }}>
          <radialGradient id="dpSnowGlare">
            <stop offset="0" stopColor="#CFE2F5" stopOpacity={0.8} />
            <stop offset="1" stopColor="#CFE2F5" stopOpacity={0} />
          </radialGradient>
          <ellipse cx={glare.x + Math.cos(ang) * len * 0.22} cy={glare.y + Math.sin(ang) * len * 0.22} rx={len * 0.34 * (0.5 + k)} ry={len * 0.2 * (0.5 + k)} fill="url(#dpSnowGlare)" opacity={0.5 * k} />
        </g>
      ) : null}
      {Array.from({ length: n }, (_, i) => {
        const near = rnd(seed, i + 900);
        const y = ((rnd(seed, i + 300) * 1160 + t * fall * (0.5 + near * 1.3)) % 1160) - 40;
        const x = (((rnd(seed, i) * 2000 + t * drift * (0.4 + near) + Math.sin(t / 40 + i * 1.7) * 14) % 2000) + 2000) % 2000 - 40;
        const r = (1.2 + near * near * 5) * size;
        const g = hit(x, y) * k;
        return (
          <g key={i}>
            {g > 0.25 ? <circle cx={x} cy={y} r={r * (2 + g * 3)} fill="#EAF4FF" opacity={clamp(g * 0.22)} /> : null}
            {i % 5 === 0 ? (
              <ellipse cx={x} cy={y} rx={r * 1.9} ry={r * 0.8} transform={`rotate(${(rnd(seed, i + 50) * 180 + t * 0.6) % 360} ${x} ${y})`} fill="#CFD9D6" opacity={clamp(opacity * (0.3 + near * 0.5) + g)} />
            ) : (
              <circle cx={x} cy={y} r={r * (1 + g * 0.8)} fill="#DCE8EE" opacity={clamp(opacity * (0.25 + near * 0.55) + g)} />
            )}
          </g>
        );
      })}
    </g>
  );
};
