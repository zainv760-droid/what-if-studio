import React from 'react';
import { ShotProps } from '../../engine/episode';
import { backOut, clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpAquariumHallway, DpBus, DpDefs, DpDirector, DpFootageSlot, DpGarageSide, DpGarageTopDown, DpGhostCompare, DpIcon, DpLabelChip,
  DpOcean, DpPovFrame, DpShark, DpTankWindow, DpTextCard, DpWireframe, busBounce, dpWords, garageLoop,
} from '../../engine/dp';

// dp-megalodon-p01 (0:00-1:16): hook. 26 shots, one per cut. Times in the comments are the voice's word starts (words_raw.json);
// plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment.
// Look: channels/danger-professor/STYLE.md. Shot list: channels/danger-professor/parts/dp-megalodon-p01.md. Script words are never changed.

const SLUG = 'dp-megalodon-p01';
const ev = (sec: number, s0: number) => Math.round((sec - s0) * 30) + 2;

/** One continuous camera move: scale (and drift) around a point, over the shot's own length. */
const Cam: React.FC<{ t: number; len: number; from?: number; to?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  t, len, from = 1, to = 1.1, cx = 960, cy = 540, dx = 0, dy = 0, children,
}) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return <g transform={`translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

const Dark: React.FC<{ c?: string }> = ({ c = '#050A12' }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill={c} />
  </g>
);

const Vig: React.FC = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;

// ---------------------------------------------------------------- HOOK (0 - 8.7 s): four strong visuals before any explanation

/** 0.07 "One hundred thousand." TEXT: the number, slammed. */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.25}>
    <DpTextCard t={t} bg="grid" lines={dpWords('*100,000', [2])} size={300} />
  </Cam>
);

/** 2.27 "That is how many calories" FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Huge spread of food, buffet tables piled with dishes, dark moody grade" search="massive food buffet table" t={t} len={len} />
);

/** 3.94 "scientists estimate a" FOOT. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S03" want="Scientist or museum worker examining a huge shark-jaw fossil" search="museum shark jaw fossil scientist" t={t} len={len} />
);

/** 5.13 "megalodon may have needed every single day." ANIM+LABEL: meg swims in, mouth opens on "needed"; hedged number chip. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.13;
  const sx = 1500 - t * 6.4;
  const mouth = easeOut(clamp((t - ev(6.318, s0)) / 14));
  const hedge = ev(6.06, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={520} dx={-60}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={sx} y={520} scale={0.85} t={t} flip mouth={mouth} />
      {t < hedge ? <DpLabelChip x={780} y={190} tx={sx - 60} ty={470} text="MEGALODON" sub="RECONSTRUCTION" t={t - ev(5.13, s0)} accent /> : null}
      <DpLabelChip x={960} y={880} text="100,000 CALORIES A DAY" sub="SCIENTISTS ESTIMATE · MAY HAVE NEEDED" t={t - hedge} size={54} />
    </Cam>
  );
};

/** 8.69 "You need about two thousand." ANIM+LABEL: one small person in a wide dark room. */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1.5} to={1} cx={960} cy={760}>
    <Dark c="#080E15" />
    <rect x={0} y={820} width={1920} height={260} fill="#111A24" />
    <polygon points="860,0 1060,0 1240,830 680,830" fill="#CFEFFF" opacity={0.07} style={{ mixBlendMode: 'screen' }} />
    <DpDirector x={960} y={830} scale={1.35} t={t} pose="stand" />
    <DpLabelChip x={640} y={330} tx={930} ty={470} text="YOU" t={t - ev(8.69, 8.69)} />
    <DpLabelChip x={1440} y={520} text="ABOUT 2,000 CALORIES" t={t - ev(9.112, 8.69)} size={44} />
    <Vig />
  </Cam>
);

// ---------------------------------------------------------------- 50 PEOPLE, THE PROMISE, THE TITLE

/** 10.68 "So this one shark could need the daily food of fifty people," ANIM+LABEL: ghost crowd of 50 on "fifty". */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 10.68;
  const sx = 1330 - t * 0.9;
  const fifty = ev(13.586, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.08} dx={-40}>
      <DpOcean t={t} tone="mid" floor cx={t * 0.8} />
      <DpShark kind="meg" uid="m" x={sx} y={400} scale={0.62} flip t={t} />
      {t < fifty ? <DpLabelChip x={1180} y={150} tx={sx - 40} ty={330} text="ONE SHARK COULD NEED" t={t - ev(11.2, s0)} size={46} /> : null}
      <DpGhostCompare kind="people" x={960} y={760} scale={1.3} tag="COULD NEED THE DAILY FOOD OF 50 PEOPLE" t={t - fifty} tagDy={250} />
    </Cam>
  );
};

/** 14.91 "and you just promised to feed it." FOOT. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S07" want="Aquarium keeper feeding fish from a bucket beside a big tank" search="aquarium keeper feeding fish bucket" t={t} len={len} />
);

const Bars: React.FC = () => (
  <g>
    <Dark c="#03060B" />
    {Array.from({ length: 13 }, (_, i) => (
      <rect key={i} x={40 + i * 150} y={-20} width={26} height={1120} fill="#0B121B" stroke="#070B11" strokeWidth={3} />
    ))}
  </g>
);

/** 17.14 "Forever." ICON: the padlock slams on the cage bars (icon only, no text). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const drop = easeOut(clamp(t / 9));
  const hit = t > 9 && t < 17 ? Math.sin((t - 9) * 2.2) * 8 * (1 - (t - 9) / 8) : 0;
  return (
    <Cam t={t} len={len} from={1} to={1.3}>
      <Bars />
      <g transform={`translate(${hit} ${-380 * (1 - drop)})`}>
        <DpIcon kind="padlock" x={960} y={540} s={2.4} t={99} />
      </g>
    </Cam>
  );
};

/** 18.63 "But food is the easy part." TEXT: TITLE CARD (title only in p01). */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.05}>
    <DpTextCard
      t={t}
      bg="bars"
      lines={dpWords('WHAT IF YOU HAD TO KEEP A MEGALODON / IN AN *AQUARIUM?', [3, 7, 11, 15, 19, 23, 27, 31, 40, 45, 52])}
      size={112}
      sub="DANGER PROFESSOR"
      subAt={58}
    />
  </Cam>
);

// ---------------------------------------------------------------- THE BUS IN THE GARAGE (recurring metaphor: p11, p17 reuse these two sets)

/** 20.96 "Picture a city bus, driving in circles around a parking garage, bumping into every wall, with no exit." ANIM+LABEL: top-down garage, one continuous PUSH_IN. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 20.96;
  const p = t * 0.0056;
  const pos = garageLoop(p);
  const c2 = ev(23.711, s0);
  const c3 = ev(26.483, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.12}>
      <DpGarageTopDown t={t} p={p} />
      {t >= ev(21.515, s0) && t < c2 ? <DpLabelChip x={960} y={520} tx={pos.x} ty={pos.y} text="CITY BUS" t={t - ev(21.515, s0)} /> : null}
      {t >= c2 && t < c3 ? <DpLabelChip x={960} y={520} tx={1500} ty={210} text="PARKING GARAGE" t={t - c2} /> : null}
      {t >= c3 ? <DpLabelChip x={960} y={520} tx={pos.x} ty={pos.y} text="NO EXIT" t={t - c3} accent /> : null}
    </Cam>
  );
};

/** 27.72 "Every turn ends at a wall. Day after day." ANIM+LABEL: side view, bus wall to wall. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.72;
  const b = busBounce(t, 110);
  return (
    <Cam t={t} len={len} from={1.04} to={1.1} dx={-50}>
      <DpGarageSide t={t}>
        <DpBus x={b.x} y={880} flip={b.flip} t={t} scale={1.2} />
      </DpGarageSide>
      {t >= ev(29.293, s0) && t < ev(29.99, s0) ? <DpLabelChip x={1540} y={330} tx={1840} ty={520} text="WALL" t={t - ev(29.293, s0)} /> : null}
      {t >= ev(29.99, s0) ? <DpLabelChip x={960} y={330} text="DAY AFTER DAY" t={t - ev(29.99, s0)} accent /> : null}
    </Cam>
  );
};

/** 32.16 "Now make that bus alive, and stretch it to fifteen meters." ANIM+LABEL: same top-down garage, eyes + teeth on "alive", stretch on "stretch". */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.16;
  const p = 1.14 + t * 0.0056;
  const pos = garageLoop(p);
  const alive = t >= ev(33.284, s0);
  const stretch = 1 + 0.6 * easeInOut(clamp((t - ev(34.26, s0)) / 46));
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <DpGarageTopDown t={t} p={p} alive={alive} stretch={stretch} />
      {t >= ev(35.009, s0) ? <DpLabelChip x={960} y={520} tx={pos.x} ty={pos.y} text="15 METERS" t={t - ev(35.009, s0)} size={52} accent /> : null}
    </Cam>
  );
};

// ---------------------------------------------------------------- "ONE OF YOUR PROBLEMS", THE CONTRACT, THE QUESTION

/** 36.43 "And that is only one of your problems." ANIM+LABEL: tiny director in an aquarium hallway, huge shape behind the glass. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpAquariumHallway t={t} push={t / len}>
      <DpShark kind="meg" uid="m" x={960} y={520} scale={0.8} t={t} />
    </DpAquariumHallway>
    <DpDirector x={760} y={1050} scale={1.0} t={t} pose="look" />
    <DpLabelChip x={1360} y={250} tx={1120} ty={470} text="YOUR PROBLEMS" t={t - ev(37.97, 36.43)} />
  </g>
);

/** 39.25 "So before you sign that contract, tell me this." ICON+LABEL: the contract. */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.18}>
    <Dark c="#050A12" />
    <DpIcon kind="contract" x={960} y={500} s={2.6} t={t} />
    <DpLabelChip x={960} y={900} text="SIGN THAT CONTRACT" t={t - ev(40.195, 39.25)} size={52} />
    <Vig />
  </Cam>
);

/** 42.58 "If feeding it is not the biggest problem," FOOT. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S15" want="Stacked crates of frozen fish on ice, cold storage, dark grade" search="frozen fish crates ice" t={t} len={len} />
);

/** 45.15 "what is?" TEXT. */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.2}>
    <DpTextCard t={t} bg="black" lines={dpWords('WHAT *IS?', [2, 11])} size={300} />
  </Cam>
);

/** 46.77 "Here is what we are going to find out." FOOT. */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S17" want="Dark aquarium tunnel, a shark silhouette passing overhead" search="aquarium tunnel shark overhead dark" t={t} len={len} />
);

// ---------------------------------------------------------------- THE THREE QUESTIONS

/** 49.18 "First, why did even the great white, a much smaller shark," FOOT+LABEL. */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S18" want="Great white shark swimming in open water, dark teal grade" search="great white shark underwater" t={t} len={len} />
    <DpLabelChip x={190} y={100} text="FIRST" t={t - ev(49.18, 49.18)} accent />
    <DpLabelChip x={960} y={800} text="GREAT WHITE" t={t - ev(51.209, 49.18)} />
  </g>
);

/** 53.34 "fail in aquariums?" ANIM+LABEL: great white nose to the glass. */
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.08}>
    <Dark c="#050A11" />
    <DpTankWindow x={260} y={150} w={1400} h={780} t={t} tone="mid" id="q1">
      <DpShark kind="white" uid="w" x={780 + t * 3.2} y={540} scale={0.8 + t * 0.003} t={t} />
    </DpTankWindow>
    <DpLabelChip x={960} y={80} text="FAIL IN AQUARIUMS?" t={t - ev(53.919, 53.34)} size={46} accent />
    <Vig />
  </Cam>
);

/** 55.27 "Second, how big would a tank need to be," DATA+ANIM: wireframe box around the ghost megalodon. */
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.08} cy={420}>
    <Dark c="#050A12" />
    <DpShark kind="meg" uid="g" x={960} y={480} scale={0.7} t={t} ghost />
    <DpWireframe x={330} y={300} w={1260} h={420} depth={140} p={t / 50} dim="HOW BIG?" />
    <DpLabelChip x={190} y={100} text="SECOND" t={t - ev(55.27, 55.27)} accent />
    <Vig />
  </Cam>
);

/** 58.41 "and does one exist on Earth?" FOOT. */
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S21" want="Giant aquarium tank wall, visitors tiny in front of the glass" search="huge aquarium tank visitors silhouette" t={t} len={len} zoom={[1.12, 1]} />
);

/** 60.74 "Third, what is waiting in that water that you cannot see or hear?" ANIM+LABEL: diver POV, something rising out of the dark. */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 60.74;
  const rise = clamp((t - 30) / 100);
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <DpPovFrame t={t} kind="mask">
        <DpOcean t={t} tone="deep" vignette={false} dim={0.3} />
        <DpShark kind="meg" uid="m" x={1500 - t * 2.4} y={520} scale={0.45 + rise * 0.55} t={t} flip opacity={0.15 + rise * 0.4} />
      </DpPovFrame>
      <DpLabelChip x={190} y={100} text="THIRD" t={t - ev(60.74, s0)} accent />
      <DpLabelChip x={960} y={900} text="YOU CANNOT SEE OR HEAR" t={t - ev(63.642, s0)} size={46} />
    </Cam>
  );
};

// ---------------------------------------------------------------- THE PROMISE

/** 65.92 "And there is one more thing." TEXT. */
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.07}>
    <DpTextCard t={t} bg="black" lines={dpWords('AND THERE IS / *ONE MORE THING.', [2, 8, 14, 19, 25, 31])} size={150} />
  </Cam>
);

/** 67.73 "The very last reason has almost nothing to do with the shark." ANIM+LABEL: the shark drains to an outline and fades. */
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1.2} to={1}>
    <DpOcean t={t} tone="deep" />
    <DpShark kind="meg" uid="m" x={1040 - t * 0.6} y={560} scale={0.85} t={t} opacity={1 - easeInOut(clamp(t / len)) * 0.8} ghost={t > len * 0.45} />
    <DpLabelChip x={960} y={250} text="THE VERY LAST REASON" t={t - ev(67.73, 67.73)} size={50} accent />
  </Cam>
);

/** 71.49 "It is about us, and about the ocean." ANIM+LABEL: one small person on the seabed under the whole ocean. PULL_OUT. */
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 71.49;
  return (
    <Cam t={t} len={len} from={1.5} to={1} cx={960} cy={900}>
      <DpOcean t={t} tone="surface" floor />
      <DpDirector x={960} y={985} scale={0.55} t={t} pose="look" />
      <DpLabelChip x={680} y={700} tx={940} ty={890} text="US" t={t - ev(72.282, s0)} />
      <DpLabelChip x={1300} y={300} text="THE OCEAN" t={t - ev(73.489, s0)} accent />
    </Cam>
  );
};

/** 74.35 "I promise I will get to it." TEXT. */
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.06}>
    <DpTextCard t={t} bg="black" lines={dpWords('I *PROMISE / I WILL GET TO IT.', [2, 7, 15, 20, 26, 31, 36])} size={170} />
  </Cam>
);
