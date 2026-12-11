import React from 'react';
import { defineEpisode, ShotMap, ShotProps, Timeline } from '../episode';
import { clamp, easeInOut } from '../anim';
import {
  DpGhostCompare, DpGrade, DpGrayWhale, DpHumpback, DpIceFloe, DpLabelChip, DpMontereySea, DpOcean, DpOrca, DpSeal, DpSoundWave, HUMPBACK_CHEST, MONTEREY, montereyRing,
} from './index';

// DP KIT2 DEMO (dp-humpback): one short shot per new component (composition "DpKit2", storyboard "DpKit2Board"). Not part of any video.
// Open with: npx remotion studio src/index.ts  ->  DpKit2 / DpKit2Board.

const Humpback: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" />
    <DpHumpback x={960 + Math.sin(t / 50) * 40} y={540} scale={0.95} t={t} mouth={clamp((t - 30) / 40)} />
    <DpLabelChip x={420} y={250} tx={640} ty={470} text="HUMPBACK WHALE" sub="ABOUT 15 M" t={t - 10} />
    <DpGrade vignette={false} tint={0.1} />
  </g>
);

// THE NUDGE: flipper sweeps forward, then the whale rolls belly-up and the seal rests on the chest (same drawing is reused in p01 / p09 / p10).
const Nudge: React.FC<ShotProps> = ({ t, len }) => {
  const p = clamp(t / len);
  const flipper = easeInOut(clamp(p / 0.4));
  const roll = easeInOut(clamp((p - 0.4) / 0.4));
  const wx = 940;
  const wy = 560;
  const sc = 0.9;
  return (
    <g>
      <DpOcean t={t} tone="surface" />
      <DpHumpback x={wx} y={wy} scale={sc} t={t} flipper={flipper} roll={roll} />
      {roll > 0.95 ? <DpSeal x={wx + HUMPBACK_CHEST.x * sc} y={wy + HUMPBACK_CHEST.y * sc} scale={sc * 0.9} t={t} pose="rest" fear={0.8} /> : null}
      <DpLabelChip x={1360} y={230} tx={wx + 300} ty={wy + 40} text="THE NUDGE" sub="JANUARY 2009" t={t - 30} accent />
      <DpGrade vignette={false} tint={0.1} />
    </g>
  );
};

const Orcas: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" />
    <DpOrca uid="a" x={640 + t * 1.2} y={470} scale={0.9} t={t} male mouth={clamp((t - 40) / 30)} />
    <DpOrca uid="b" x={430 + t * 1.2} y={700} scale={0.7} t={t + 20} />
    <DpOrca uid="c" x={900 + t * 1.2} y={810} scale={0.6} t={t + 45} />
    <DpLabelChip x={1300} y={250} tx={1000} ty={440} text="MAMMAL-EATING KILLER WHALE" t={t - 10} />
    <DpGrade vignette={false} tint={0.1} />
  </g>
);

const Seals: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="surface" />
    <DpSeal uid="a" x={600} y={560} scale={1.5} t={t} pose="rest" />
    <DpSeal uid="b" x={1300 - t * 2} y={450 + Math.sin(t / 20) * 20} scale={1.2} t={t} pose="swim" flip fear={clamp(t / 80)} />
    <DpLabelChip x={560} y={250} tx={600} ty={480} text="WEDDELL SEAL" sub="ABOUT 3 M" t={t - 6} />
    <DpGrade vignette={false} tint={0.1} />
  </g>
);

const Floe: React.FC<ShotProps> = ({ t }) => {
  const wash = clamp((t - 30) / 20) * clamp(1 - (t - 60) / 40);
  return (
    <g>
      <DpOcean t={t} tone="surface" />
      <DpOrca uid="a" x={420 + t * 3} y={760} scale={0.8} t={t} male />
      <DpOrca uid="b" x={1400 - t * 2} y={800} scale={0.65} t={t + 25} flip />
      <DpIceFloe x={960} y={540} w={640} t={t} rock={wash * 3.2}>
        <DpSeal x={0} y={-48} scale={1.1} t={t} pose="rest" fear={0.4 + wash * 0.6} />
      </DpIceFloe>
      <DpGrade vignette={false} tint={0.1} />
    </g>
  );
};

// orca calls (solid rings) reaching the humpback, then dotted clicks; third beat = silent hunting.
const Sound: React.FC<ShotProps> = ({ t }) => {
  const orca = { x: 360, y: 640 };
  const whale = { x: 1480, y: 520 };
  return (
    <g>
      <DpOcean t={t} tone="deep" />
      <DpHumpback x={whale.x - 190} y={whale.y} scale={0.34} t={t} />
      <DpOrca x={orca.x} y={orca.y} scale={0.55} t={t} mouth={t < 80 ? 0.6 + Math.sin(t / 3) * 0.3 : 0} />
      <DpSoundWave x={orca.x + 90} y={orca.y - 20} t={t} angle={-6} spread={42} len={1150} life={120} stop={70} target={{ x: whale.x - 40, y: whale.y }} />
      <DpSoundWave x={orca.x + 90} y={orca.y + 40} t={t} angle={6} spread={30} len={700} life={90} start={60} stop={110} kind="click" color="#9FE3F5" source={false} />
      <DpLabelChip x={1000} y={230} tx={900} ty={560} text="SOUND TRAVELS ~4X FASTER THAN IN AIR" t={t - 20} />
      <DpGrade vignette={false} tint={0.1} />
    </g>
  );
};

const Silent: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="deep" />
    <DpOrca x={560} y={600} scale={0.6} t={t} />
    <DpSoundWave x={650} y={590} t={t} angle={0} spread={180} len={420} life={140} kind="silent" source={false} />
    <DpLabelChip x={1200} y={300} tx={760} ty={560} text="HUNTING IN SILENCE" t={t - 10} accent />
    <DpGrade vignette={false} tint={0.1} />
  </g>
);

const Monterey: React.FC<ShotProps> = ({ t, len }) => {
  const slots = montereyRing({ n: 16, cx: 960, cy: 640, rx: 640, ry: 170, spin: t * 0.005, baseScale: 0.27 });
  const order = [...slots].sort((a, b) => Number(b.back) - Number(a.back) || a.y - b.y);
  return (
    <DpMontereySea t={t} cx={(t / len) * 220} canyon>
      {order.map((s, i) => (
        <DpHumpback key={i} uid={`m${i}`} x={s.x} y={s.y} scale={s.scale} flip={s.flip} rot={s.rot} opacity={s.opacity} t={t + i * 9} />
      ))}
      <DpLabelChip x={300} y={MONTEREY.waterY + 120} tx={560} ty={560} text="MONTEREY BAY" sub="MAY 2012" t={t - 8} />
      <DpLabelChip x={1500} y={MONTEREY.waterY + 120} tx={1330} ty={620} text="16 HUMPBACKS" t={t - 24} accent />
    </DpMontereySea>
  );
};

const Scale: React.FC<ShotProps> = ({ t }) => (
  <g>
    <DpOcean t={t} tone="mid" />
    <DpHumpback x={900} y={470} scale={0.85} t={t} />
    <DpOrca x={560} y={800} scale={0.85} t={t} male />
    <DpSeal x={1360} y={820} scale={0.85} t={t} />
    <DpGhostCompare kind="bus" x={1380} y={320} scale={0.55} tag="A CITY BUS" t={t - 10} />
    <DpGrade vignette={false} tint={0.1} />
  </g>
);

const Calf: React.FC<ShotProps> = ({ t }) => (
  <DpMontereySea t={t} cx={t * 0.6}>
    <DpHumpback uid="c1" x={600} y={560} scale={0.55} t={t} />
    <DpGrayWhale uid="c2" x={1080} y={650} scale={0.55} t={t} fear={clamp((t - 30) / 40)} />
    <DpOrca uid="c3" x={1480} y={760} scale={0.55} flip t={t} mouth={clamp((t - 50) / 20) * 0.6} />
    <DpLabelChip x={1200} y={MONTEREY.waterY + 110} tx={1100} ty={600} text="GRAY WHALE CALF" t={t - 8} accent />
  </DpMontereySea>
);

const LIST: [string, string, React.FC<ShotProps>, number][] = [
  ['L01', 'DpHumpback: swim, mouth opens, chip', Humpback, 100],
  ['L02', 'THE NUDGE: flipper, roll belly-up, seal on chest (HUMPBACK_CHEST)', Nudge, 150],
  ['L03', 'DpOrca pod: male + females, mouth', Orcas, 100],
  ['L04', 'DpSeal Weddell: rest + swim + fear', Seals, 100],
  ['L05', 'DpIceFloe + DpSeal rocking, orca wash', Floe, 100],
  ['L06', 'DpSoundWave: call rings -> receiver ping on humpback, then clicks', Sound, 150],
  ['L07', 'DpSoundWave kind=silent: hunting in silence', Silent, 100],
  ['L08', 'DpMontereySea: coast, kelp, canyon + montereyRing of 16 humpbacks', Monterey, 150],
  ['L09', 'Scale: humpback vs orca vs seal + bus ghost', Scale, 100],
  ['L10', 'DpGrayWhale calf (p03 Monterey) + humpback + orca, fear ramps', Calf, 100],
];
const starts: number[] = [];
LIST.reduce((acc, [, , , l]) => {
  starts.push(acc);
  return acc + l;
}, 0);
const TOTAL = LIST.reduce((a, [, , , l]) => a + l, 0);
const shots: ShotMap = Object.fromEntries(LIST.map(([id, , C]) => [id, C]));
const timeline: Timeline = {
  slug: 'dp-kit2',
  title: 'DP KIT2 DEMO',
  fps: 30,
  total: TOTAL,
  segments: LIST.map(([id, note, , l], i) => ({ shot: id, a: starts[i], b: starts[i] + l, t0: 0, t1: l, line: note })),
  shots: LIST.map(([id, note, , l], i) => ({ id, size: 'demo', key: Math.round(l * 0.7), len: l, first: starts[i], line: note, note })),
  fx: [],
  audio: {},
};

export const dpKit2Demo = defineEpisode('DpKit2', { timeline, shots, bg: '#02050A' });
