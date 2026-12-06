import React from 'react';

/** Shared gradients and filters for the DP kit. Mounted by every DP scene (ids are dp-prefixed, so mounting twice is harmless). */
export const DpDefs: React.FC = () => (
  <defs>
    {(
      [
        ['surface', '#0E4272', '#0A2A4A'],
        ['mid', '#0B2F55', '#051529'],
        ['deep', '#06182D', '#01060D'],
      ] as const
    ).map(([k, a, b]) => (
      <linearGradient key={k} id={`dpOcean-${k}`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={a} />
        <stop offset="1" stopColor={b} />
      </linearGradient>
    ))}
    <linearGradient id="dpRay" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#9FE3F5" stopOpacity={0.55} />
      <stop offset="0.6" stopColor="#5FB8DA" stopOpacity={0.16} />
      <stop offset="1" stopColor="#5FB8DA" stopOpacity={0} />
    </linearGradient>
    <radialGradient id="dpVig" cx="50%" cy="50%" r="75%">
      <stop offset="50%" stopColor="#000" stopOpacity={0} />
      <stop offset="100%" stopColor="#000" stopOpacity={0.75} />
    </radialGradient>
    <radialGradient id="dpGlowCyan">
      <stop offset="0" stopColor="#5FD6E8" stopOpacity={0.9} />
      <stop offset="1" stopColor="#5FD6E8" stopOpacity={0} />
    </radialGradient>
    <radialGradient id="dpGlowWarm">
      <stop offset="0" stopColor="#FFD9A0" stopOpacity={0.85} />
      <stop offset="1" stopColor="#FFD9A0" stopOpacity={0} />
    </radialGradient>
    <linearGradient id="dpFloorFade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#000" stopOpacity={0} />
      <stop offset="1" stopColor="#000" stopOpacity={0.6} />
    </linearGradient>
    <filter id="dpSoft" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation={10} />
    </filter>
    <filter id="dpSoft2" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation={3} />
    </filter>
  </defs>
);
