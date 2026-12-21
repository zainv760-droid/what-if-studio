import React from 'react';
import { defineEpisode, ShotMap, ShotProps, Timeline } from '../episode';
import { DpBigfin, DpDeepsea, DpOcean, DpSubmersible, DpTrieste, DpSoundWave, DpSpermWhale, DpSquid } from './index';

// DP KIT3 DEMO (dp-bigfin): compositions "DpKit3" / "DpKit3Board". Not part of any video.

const Bigfin: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" rays={false} />
    <DpBigfin x={960} y={390} t={t} />
  </g>
);

const Squids: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" rays={false} />
    <DpSquid uid="a" x={520} y={300} scale={0.9} t={t} flash={0} />
    <DpSquid uid="b" x={560} y={760} scale={0.9} t={t} flash={1} />
    <DpSquid kind="vampire" x={1330} y={520} scale={1.35} t={t} filament />
  </g>
);

const Sperm: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" rays={false} />
    <DpSpermWhale x={820} y={540} scale={0.85} t={t} mouth={0.7} />
    <DpSoundWave x={1250} y={535} t={t} kind="click" spread={35} len={650} />
  </g>
);

const Sub: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" rays={false} />
    <DpSubmersible x={520} y={420} scale={1.2} t={t} beam={1000} />
    <DpSubmersible x={420} y={880} scale={0.9} t={t} frame={false} cutaway />
    <DpSubmersible x={1330} y={820} scale={0.9} t={t} frame={false} />
  </g>
);

const Trieste: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" rays={false} />
    <DpTrieste x={960} y={480} scale={1.5} t={t} crack={t / 50} drop={(t - 40) / 60} />
  </g>
);

const Deepsea: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" rays={false} />
    <DpDeepsea x={480} y={540} t={t} leak={1} />
    <DpDeepsea kind="limiting" x={1160} y={540} t={t} />
    <DpDeepsea kind="limiting" x={1680} y={540} scale={0.55} t={t} silhouette />
  </g>
);

const LIST: [string, string, React.FC<ShotProps>, number][] = [
  ['L01', 'DpBigfin: the STILL pose', Bigfin, 100],
  ['L02', 'DpSquid: Humboldt pale / red + vampire squid', Squids, 100],
  ['L03', 'DpSpermWhale + sonar clicks', Sperm, 100],
  ['L04', 'DpSubmersible: full, cutaway, bare sphere', Sub, 100],
  ['L05', 'DpTrieste: cracked window + ballast drop', Trieste, 100],
  ['L06', 'DpDeepsea: Challenger (leak) + Limiting Factor', Deepsea, 100],
];
const starts: number[] = [];
LIST.reduce((acc, [, , , l]) => {
  starts.push(acc);
  return acc + l;
}, 0);
const TOTAL = LIST.reduce((a, [, , , l]) => a + l, 0);
const shots: ShotMap = Object.fromEntries(LIST.map(([id, , C]) => [id, C]));
const timeline: Timeline = {
  slug: 'dp-kit3',
  title: 'DP KIT3 DEMO',
  fps: 30,
  total: TOTAL,
  segments: LIST.map(([id, note, , l], i) => ({ shot: id, a: starts[i], b: starts[i] + l, t0: 0, t1: l, line: note })),
  shots: LIST.map(([id, note, , l], i) => ({ id, size: 'demo', key: Math.round(l * 0.7), len: l, first: starts[i], line: note, note })),
  fx: [],
  audio: {},
};

export const dpKit3Demo = defineEpisode('DpKit3', { timeline, shots, bg: '#02050A' });
