import React from 'react';
import { Hero, LOOKS, basePose, poseAt, faceAt, camT, kf, HEAD, Pose, ShotProps } from '../../engine';

// Engine test for the owner-locked Survivron Look + Crow. No owner voice yet: three shots only,
// so the next session can start p01 from a checked rig instead of guessing the sheet in code.

const SURV = LOOKS.survivron;

const Stage: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect x={0} y={0} width={1920} height={1080} fill="#9DB8A0" />
    <circle cx={1580} cy={185} r={92} fill="#F2D27A" stroke="#161616" strokeWidth={5} />
    <polygon points="1180,0 1500,0 1120,900 760,900" fill="#FFFFFF" opacity={0.1} />
    {[180, 360, 1510, 1700].map((x, i) => (
      <g key={x}>
        <rect x={x} y={250 + (i % 2) * 40} width={34} height={650} fill="#3A2A22" stroke="#161616" strokeWidth={4} />
        <ellipse cx={x + 17} cy={230 + (i % 2) * 40} rx={150} ry={105} fill={i % 2 ? '#3F6A4A' : '#5E7A52'} stroke="#161616" strokeWidth={5} />
      </g>
    ))}
    <rect x={0} y={900} width={1920} height={180} fill="#5E7A52" />
    <path d="M 0 900 Q 480 870 960 900 T 1920 900" stroke="#161616" strokeWidth={5} fill="none" />
    <ellipse cx={960} cy={945} rx={520} ry={42} fill="#D9B26E" opacity={0.35} />
    {[120, 300, 1620, 1800].map((x, i) => (
      <path key={x} d={`M ${x} 1010 q ${18 + (i % 2) * 8} -70 ${44 + (i % 3) * 10} -96 M ${x + 26} 1012 q -4 -58 -34 -88 M ${x + 48} 1014 q 22 -52 58 -70`} stroke="#2F5138" strokeWidth={7} fill="none" strokeLinecap="round" />
    ))}
    <circle cx={760 + Math.sin(t / 18) * 8} cy={330} r={5} fill="#FFFFFF" opacity={0.55} />
    <circle cx={1120 + Math.cos(t / 22) * 10} cy={430} r={4} fill="#FFFFFF" opacity={0.45} />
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
