import React from 'react';
import { Hero, LOOKS, basePose, poseAt, faceAt, camT, kf, HEAD, Pose, ShotProps } from '../../engine';

// Engine test for the owner-locked Survivron Look + Crow. No owner voice yet: three shots only,
// so the next session can start p01 from a checked rig instead of guessing the sheet in code.

const SURV = LOOKS.survivron;

const Stage: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#A9BFA5" />
    <rect x={0} y={0} width={1920} height={330} fill="#B7CCB2" />
    {/* clouds */}
    {[[300, 150, 1], [760, 105, 0.75], [1240, 165, 0.9]].map(([x, y, sc], i) => (
      <g key={i} transform={`translate(${x + Math.sin(t / 30 + i) * 6} ${y}) scale(${sc})`} opacity={0.9}>
        <ellipse cx={0} cy={0} rx={110} ry={34} fill="#F6EFE3" stroke="#161616" strokeWidth={4} />
        <ellipse cx={-55} cy={8} rx={62} ry={24} fill="#F6EFE3" stroke="#161616" strokeWidth={4} />
        <ellipse cx={58} cy={8} rx={66} ry={25} fill="#F6EFE3" stroke="#161616" strokeWidth={4} />
      </g>
    ))}
    <circle cx={1620} cy={170} r={64} fill="#F2D27A" stroke="#161616" strokeWidth={5} />
    <circle cx={1620} cy={170} r={92} fill="none" stroke="#F2D27A" strokeWidth={5} opacity={0.35} />
    {/* distant hills */}
    <path d="M 0 640 Q 360 520 760 610 Q 1180 500 1560 600 Q 1780 560 1920 610 L 1920 900 L 0 900 Z" fill="#7E9A78" stroke="#161616" strokeWidth={4} />
    {/* trees with layered canopies */}
    {[170, 360, 1520, 1710].map((x, i) => (
      <g key={x}>
        <path d={`M ${x} 900 L ${x + 10} 430 M ${x + 8} 560 L ${x - 70} 470 M ${x + 10} 520 L ${x + 84} 440`} stroke="#3A2A22" strokeWidth={16} strokeLinecap="round" fill="none" />
        <ellipse cx={x + 8} cy={360 + (i % 2) * 34} rx={150} ry={104} fill={i % 2 ? '#3F6A4A' : '#55754F'} stroke="#161616" strokeWidth={5} />
        <ellipse cx={x - 62} cy={402 + (i % 2) * 30} rx={88} ry={62} fill="#5E7A52" stroke="#161616" strokeWidth={4} />
        <ellipse cx={x + 76} cy={398 + (i % 2) * 30} rx={82} ry={58} fill="#476B4B" stroke="#161616" strokeWidth={4} />
        <path d={`M ${x - 80} ${340 + (i % 2) * 30} q 30 -22 62 -8 M ${x + 10} ${322 + (i % 2) * 30} q 34 -16 60 4`} stroke="#2F5138" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
      </g>
    ))}
    {/* fence */}
    {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => (
      <rect key={i} x={90 + i * 155} y={792} width={20} height={108} rx={6} fill="#6A4E40" stroke="#161616" strokeWidth={3.5} />
    ))}
    <rect x={70} y={828} width={1780} height={16} fill="#7A5A46" stroke="#161616" strokeWidth={3.5} />
    {/* ground, path and stones */}
    <rect x={0} y={900} width={1920} height={180} fill="#5E7A52" />
    <path d="M 0 900 Q 480 870 960 900 T 1920 900" stroke="#161616" strokeWidth={5} fill="none" />
    <path d="M 760 1080 L 900 900 L 1080 900 L 1240 1080 Z" fill="#C9B083" stroke="#161616" strokeWidth={4} />
    {[[880, 960, 46], [1010, 1006, 58], [930, 1040, 70], [1080, 950, 36]].map(([x, y, rx], i) => (
      <ellipse key={i} cx={x} cy={y} rx={rx} ry={13} fill="#B39B6E" stroke="#161616" strokeWidth={3} opacity={0.8} />
    ))}
    {/* grass tufts and flowers */}
    {[90, 230, 420, 560, 1330, 1480, 1640, 1810].map((x, i) => (
      <g key={x}>
        <path d={`M ${x} 1018 q ${16 + (i % 2) * 8} -64 ${40 + (i % 3) * 10} -88 M ${x + 24} 1020 q -4 -52 -30 -80 M ${x + 44} 1022 q 20 -46 52 -62`} stroke="#2F5138" strokeWidth={6} fill="none" strokeLinecap="round" />
        <circle cx={x + 18} cy={982} r={7} fill={i % 2 ? '#E9C46A' : '#F2C9D8'} stroke="#161616" strokeWidth={2.5} />
        <circle cx={x + 48} cy={996} r={6} fill="#F6EFE3" stroke="#161616" strokeWidth={2.5} />
      </g>
    ))}
  </g>
);

export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: 735, scale: 1.18, yaw: 0, look: 0.15, armL: { a: 16, b: -6 }, armR: { a: 16, b: -6 }, legL: { a: -7, b: 0 }, legR: { a: 7, b: 0 } } },
    { f: 34, p: { armR: { a: 30, b: 6 }, headTilt: 2 } },
  ]);
  return (
    <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.04]]))}>
      <Stage t={t} />
      <Hero look={SURV} pose={{ ...pose, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimR" shadow={0.7} />
    </g>
  );
};

export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 920, y: 669, scale: 1.65, yaw: 1, facing: 1, look: 0.45, armL: { a: 34, b: 16 }, armR: { a: 34, b: 16 }, headTilt: -4, sway: 4 } },
    { f: 30, p: { armL: { a: 44, b: 22 }, armR: { a: 44, b: 22 }, tilt: -3, sway: 7 } },
  ]);
  return (
    <g transform={camT(940, 560, kf(t, [[0, 1.55], [len, 1.62]]))}>
      <Stage t={t + 40} />
      <Hero look={SURV} pose={{ ...pose, ...faceAt(t, [[0, 'scared']]) }} rimId="rimR" shadow={0.7} />
    </g>
  );
};

export const S3: React.FC<ShotProps> = ({ t }) => {
  const back = t >= 42;
  const sc = back ? 2.6 : 3.15;
  const headY = back ? 430 : 560;
  const pose: Pose = {
    ...basePose,
    x: 900,
    y: headY - HEAD.y * sc,
    scale: sc,
    yaw: back ? 0 : 0.12,
    look: 0.35,
    back,
    expr: back ? 'suspicious' : 'shocked',
    blink: t >= 40 && t < 43 ? 1 : 0,
    headTilt: back ? 0 : -3,
    armL: { a: 18, b: -6 },
    armR: { a: 18, b: -6 },
  };
  return (
    <g>
      <Stage t={t + 80} />
      <rect x={0} y={0} width={1920} height={1080} fill="#1E2740" opacity={0.12} />
      <Hero look={SURV} pose={pose} rimId="rimR" shadow={0} />
    </g>
  );
};
