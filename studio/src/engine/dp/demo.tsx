import React from 'react';
import { defineEpisode, ShotMap, ShotProps, Timeline } from '../episode';
import {
  DpAquariumHallway, DpBus, DpDefs, DpDirector, DpEcgLine, DpFootageSlot, DpGarageSide, DpGarageTopDown, DpGauge, DpGhostCompare,
  DpIcon, DpLabelChip, DpOcean, DpPovFrame, DpShark, DpTextCard, DpWireframe, DpGrade, dpWords, busBounce,
} from './index';

// DP KIT DEMO: one short shot per component (composition "DpKit", storyboard "DpKitBoard"). Not part of any video.
// Open with: npx remotion studio src/index.ts  ->  DpKit / DpKitBoard.

const Ocean: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" floor />
    <DpGrade vignette={false} tint={0.1} />
  </g>
);

const Sharks: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" />
    <DpShark kind="meg" uid="m" x={1000 - t * 1.5} y={470} scale={0.9} t={t} flip />
    <DpShark kind="white" uid="w" x={560 + t * 1} y={800} scale={0.32} t={t + 30} />
    <DpGhostCompare kind="bus" x={1500} y={830} scale={0.7} tag="A CITY BUS" t={t - 10} />
  </g>
);

const Teeth: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" rays={false} />
    <DpShark kind="meg" x={900 - t * 0.5} y={560} scale={1.1} t={t} mouth={Math.min(1, t / 40)} />
  </g>
);

const People: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#0B1118" />
    <rect x={0} y={800} width={1920} height={280} fill="#141C26" />
    <DpDirector x={520} y={820} scale={1.6} t={t} pose="stand" clipboard />
    <DpDirector x={900} y={820} scale={1.6} t={t} pose="walk" />
    <DpDirector x={1280} y={820} scale={1.6} t={t} pose="look" />
    <DpDirector x={1640} y={820} scale={1.6} t={t} pose="hold" tooth />
  </g>
);

const Hallway: React.FC<ShotProps> = ({ t, len }) => (
  <DpAquariumHallway t={t} push={t / len}>
    <DpShark kind="meg" x={900} y={520} scale={0.8} t={t} />
  </DpAquariumHallway>
);

const Garage: React.FC<ShotProps> = ({ t }) => {
  const b = busBounce(t);
  return (
    <DpGarageSide t={t}>
      <DpBus x={b.x} y={880} flip={b.flip} t={t} scale={1.2} />
    </DpGarageSide>
  );
};

const Garage2: React.FC<ShotProps> = ({ t, len }) => <DpGarageTopDown t={t} p={(t / len) * 1.4} alive={t > 50} stretch={t > 50 ? 1.8 : 1} />;

const Labels: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" />
    <DpShark kind="meg" x={960} y={560} scale={1.1} t={t} />
    <DpLabelChip x={1330} y={250} tx={1380} ty={470} text="TEETH" sub="ABOUT 7 INCHES" t={t - 6} />
    <DpLabelChip x={560} y={780} tx={860} ty={620} text="FIN" t={t - 22} />
    <DpLabelChip x={420} y={250} tx={600} ty={430} text="MEGALODON" sub="NO REAL FOOTAGE EXISTS" t={t - 38} accent />
  </g>
);

const Cards: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} bg="bars" lines={dpWords('WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN *AQUARIUM?', [4, 10, 16, 22, 28, 34, 40, 48, 56, 66])} size={104} sub="DANGER PROFESSOR" subAt={70} />
);

const Ghosts: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" />
    <DpGhostCompare kind="people" x={560} y={620} scale={1.1} tag="50 PEOPLE" t={t} tagDy={260} />
    <DpGhostCompare kind="human" x={1100} y={900} scale={1} tag="YOU" t={t - 10} tagDy={50} />
    <DpGhostCompare kind="semi" x={1480} y={900} scale={0.9} tag="BIG SEMI TRAILER" t={t - 20} tagDy={50} />
  </g>
);

const Pov: React.FC<ShotProps> = ({ t }) => (
  <DpPovFrame t={t}>
    <DpOcean t={t} tone="mid" vignette={false} />
    <DpShark kind="white" x={1700 - t * 7} y={520} scale={0.7} t={t} flip />
  </DpPovFrame>
);

const Data: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#050A12" />
    <DpEcgLine x={140} y={330} w={900} h={150} t={t} bpm={62} label="HEARTBEAT" />
    <DpGauge x={1450} y={560} value={0.82} label="BITE FORCE" unit="GAUGE" t={t} />
  </g>
);

const Wire: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#050A12" />
    <DpShark kind="meg" x={960} y={480} scale={0.9} t={t} ghost />
    <DpWireframe x={420} y={250} w={1080} h={420} depth={150} p={t / 50} dim="15 M" />
  </g>
);

const Icons: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#050A12" />
    <DpIcon kind="padlock" x={360} y={540} t={t} />
    <DpIcon kind="contract" x={760} y={540} t={t - 8} />
    <DpIcon kind="flame" x={1160} y={540} t={t - 16} />
    <DpIcon kind="cage" x={1560} y={540} t={t - 24} />
  </g>
);

const Footage: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug="dp-kit" id="demo" want="Aquarium tunnel, shark passing overhead" search="aquarium tunnel shark" t={t} len={len} />
);

const LIST: [string, string, React.FC<ShotProps>][] = [
  ['K01', 'DpOcean: gradient, god-rays, bubbles, seabed, vignette', Ocean],
  ['K02', 'DpShark meg + great white, DpGhostCompare bus', Sharks],
  ['K03', 'DpShark mouth open (teeth)', Teeth],
  ['K04', 'DpDirector: stand / walk / look / hold tooth', People],
  ['K05', 'DpAquariumHallway push-in to tank', Hallway],
  ['K06', 'DpGarageSide + DpBus bouncing between walls', Garage],
  ['K07', 'DpGarageTopDown: bus circling, becomes alive + stretched', Garage2],
  ['K08', 'DpLabelChip with leader lines', Labels],
  ['K09', 'DpTextCard word by word, orange word', Cards],
  ['K10', 'DpGhostCompare: 50 people, human, semi', Ghosts],
  ['K11', 'DpPovFrame (diver mask)', Pov],
  ['K12', 'DpEcgLine + DpGauge', Data],
  ['K13', 'DpWireframe + ghost shark + dimension', Wire],
  ['K14', 'DpIcon: padlock, contract, flame, cage', Icons],
  ['K15', 'DpFootageSlot (placeholder until Muse fills)', Footage],
];
const LEN = 100;
const shots: ShotMap = Object.fromEntries(LIST.map(([id, , C]) => [id, C]));
const timeline: Timeline = {
  slug: 'dp-kit',
  title: 'DP KIT DEMO',
  fps: 30,
  total: LIST.length * LEN,
  segments: LIST.map(([id, note], i) => ({ shot: id, a: i * LEN, b: (i + 1) * LEN, t0: 0, t1: LEN, line: note })),
  shots: LIST.map(([id, note], i) => ({ id, size: 'demo', key: 70, len: LEN, first: i * LEN, line: note, note })),
  fx: [],
  audio: {},
};

export const dpKitDemo = defineEpisode('DpKit', { timeline, shots, bg: '#02050A' });
