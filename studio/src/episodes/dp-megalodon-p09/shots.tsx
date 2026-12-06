import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpFootageSlot, DpGauge, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { Cam, Cap, Concert, Dark, Dust, FieldLines, MachineRoom, PartRing, Pores, Ripple, Vig, Zig, ev } from './common';

// dp-megalodon-p09 (about 8:55-9:54): electroreception, the noisy building, the guess. 16 shots, one per cut. Word times are in the comments (words_raw.json);
// plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p09.md.
// Look: STYLE.md. Script words are never changed. The only number on screen is the script's own: A FEW BILLIONTHS OF A VOLT / PER CENTIMETER (S04). Megalodon senses stay a GUESS (S15, S16).

const SLUG = 'dp-megalodon-p09';

/** 0.45 "Now think about the shark." ANIM: a great white glides through dark water (first shot: clock starts at 0, first word at frame 14). */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.14} cx={1000} cy={540}>
    <DpOcean t={t} tone="deep" bubbles={20} />
    <DpShark kind="white" uid="w" x={620 + t * 3} y={540} scale={0.9} t={t} />
    <Vig />
  </Cam>
);

/** 2.49 "Sharks have a special sense called electroreception." ANIM+LABEL: push to the snout; pores glow, faint field arcs start, the name lands. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.49;
  const pores = easeOut(clamp((t - ev(3.33, s0)) / 14));
  const field = easeOut(clamp((t - ev(4.06, s0)) / 20));
  return (
    <Cam t={t} len={len} from={1} to={1.5} cx={1150} cy={580}>
      <DpOcean t={t} tone="deep" bubbles={16} />
      <DpShark kind="white" uid="w" x={640} y={560} scale={1.2} t={t} swim={0.6} />
      <Pores x={1240} y={580} t={t} s={0.8} k={pores} />
      <FieldLines x={1240} y={579} t={t} o={0.8 * field} n={5} reach={420} />
      <DpLabelChip x={1180} y={330} tx={1260} ty={560} text="ELECTRORECEPTION" t={t - ev(4.6, s0)} size={48} accent />
      <Vig />
    </Cam>
  );
};

/** 6.41 "That is a big word for sensing electricity." TEXT: the big word, then what it means. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 6.41;
  const ats = [7.15, 7.89, 8.29].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} bg="grid" lines={dpWords('ELECTRORECEPTION / SENSING *ELECTRICITY', ats)} size={118} />
    </Cam>
  );
};

/** 9.87 "Sharks can feel very faint electric fields, a few billionths of a volt for every centimeter." ANIM+LABEL: faint arcs ripple off the snout, the measurement lands. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.87;
  const field = easeOut(clamp((t - ev(10.53, s0)) / 24));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={1100} cy={560}>
      <DpOcean t={t} tone="deep" bubbles={14} />
      <DpShark kind="white" uid="w" x={560} y={560} scale={0.78} t={t} swim={0.7} />
      <FieldLines x={950} y={572} t={t} o={0.55 * field} n={6} reach={640} />
      <DpLabelChip x={1150} y={250} tx={1250} ty={560} text="A FEW BILLIONTHS OF A VOLT" sub="PER CENTIMETER" t={t - ev(13.51, s0)} size={46} accent />
      <Vig />
    </Cam>
  );
};

/** 16.48 "A billionth is almost nothing." DATA: a gauge whose needle barely lifts off zero. */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
    <Dark c="#050B14" />
    <DpGauge x={960} y={700} r={330} value={0.03} label="A BILLIONTH" unit="OF A VOLT" t={t} />
    <Dust t={t} n={18} seed={9} opacity={0.35} />
    <Vig />
  </Cam>
);

/** 18.91 "It is the tiniest whisper." ANIM: one tiny ring in a big dark space, a shark far off. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.35} cx={1060} cy={600}>
    <DpOcean t={t} tone="deep" bubbles={8} dim={0.25} />
    <DpShark kind="white" uid="w" x={420} y={620} scale={0.3} t={t} swim={0.6} />
    <Ripple x={1060} y={600} t={t} r={90} />
    <Vig />
  </Cam>
);

/** 21.24 "Scientists think this helps sharks find food." FOOT. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S07" want="A shark gliding low over a sandy seabed near fish, hunting, dark teal grade" search="shark hunting fish underwater" t={t} len={len} />
);

/** 25.00 "Now picture that same kind of animal in a building full of buzzing machines." ANIM: the same shark in a tank; next to it a room of buzzing machines; the noise crowds out its field. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.0;
  const noise = easeOut(clamp((t - ev(28.86, s0)) / 24));
  const quiet = 1 - 0.8 * noise;
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={520}>
      <Dark c="#050A11" />
      <DpTankWindow x={100} y={230} w={980} h={560} t={t} tone="mid" id="p9s8">
        <DpShark kind="white" uid="w" x={520} y={560} scale={0.7} t={t} swim={0.8} />
        <FieldLines x={870} y={571} t={t} o={0.7 * quiet} n={5} reach={420} />
      </DpTankWindow>
      <MachineRoom x={1120} y={230} w={700} h={560} t={t} />
      {[0, 1, 2].map((i) => (
        <Zig key={i} x0={1160} y0={330 + i * 170} x1={560} y1={470 + i * 40} t={t + i * 2} seed={3 + i} o={0.85 * noise} w={6} />
      ))}
      <rect x={0} y={820} width={1920} height={260} fill="#0B121B" />
      <Vig />
    </Cam>
  );
};

/** 30.46 "It is like trying to hear a whisper at a loud concert that never stops." ANIM: the same whisper, lost in a loud concert. */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.3} cx={960} cy={780}>
    <Concert t={t} wk={easeOut(clamp(t / 20))} />
    <Vig />
  </Cam>
);

/** 35.15 "Great whites have strong electrical sensing, and we saw how hard they were to keep." FOOT. */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S10" want="A great white shark circling slowly in a big aquarium tank, side view, dark teal grade" search="great white shark aquarium tank" t={t} len={len} />
);

/** 40.40 "We cannot say that is the reason, but it may be part of it." ICON: a ring of reasons, one piece lit, hedged. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.4;
  const p = clamp((t - 4) / 50) * 6;
  const hi = easeOut(clamp((t - ev(42.76, s0)) / 16));
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#060A10" />
      <PartRing x={960} y={480} t={t} p={p} hi={hi} />
      <Cap x={960} y={900} text="MAYBE PART OF THE REASON" t={t - ev(42.76, s0)} size={56} />
      <Dust t={t} n={22} seed={15} opacity={0.4} />
      <Vig />
    </Cam>
  );
};

/** 44.53 "Now think of your megalodon." ANIM: a ghost megalodon outline in dark water, brightening on the name. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.53;
  const k = 0.35 + 0.6 * easeOut(clamp((t - ev(45.52, s0)) / 20));
  return (
    <Cam t={t} len={len} from={1} to={1.22} cx={960} cy={540}>
      <DpOcean t={t} tone="deep" bubbles={12} dim={0.2} />
      <DpShark kind="meg" uid="g" x={900 + t * 1.5} y={540} scale={0.85} t={t} ghost opacity={k} />
      <Vig />
    </Cam>
  );
};

/** 46.84 "We know it mostly from teeth, so we cannot test its senses." FOOT. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S13" want="A tray or drawer of large fossil shark teeth in a museum collection, slow slide, dark moody grade" search="fossil shark teeth museum drawer" t={t} len={len} />
);

/** 50.86 "But it was a shark." ANIM: the ghost fills in and becomes a solid shark. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - 8) / 36));
  return (
    <Cam t={t} len={len} from={1.3} to={1} cx={960} cy={540}>
      <DpOcean t={t} tone="deep" bubbles={14} />
      <DpShark kind="meg" uid="g" x={960} y={540} scale={0.8} t={t} ghost opacity={1 - k} />
      <DpShark kind="meg" uid="m" x={960} y={540} scale={0.8} t={t} opacity={k} />
      <Vig />
    </Cam>
  );
};

/** 52.75 "It is fair to guess it had strong electrical sensing too." ANIM+LABEL: dashed arcs (a guess) off the megalodon's snout. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 52.75;
  const field = easeOut(clamp((t - ev(53.66, s0)) / 20));
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={1100} cy={560}>
      <DpOcean t={t} tone="deep" bubbles={14} />
      <DpShark kind="meg" uid="m" x={600} y={560} scale={0.78} t={t} />
      <FieldLines x={990} y={573} t={t} dashed o={0.8 * field} n={6} reach={560} />
      <DpLabelChip x={1440} y={260} tx={1130} ty={560} text="ELECTRICAL SENSING" sub="ONLY A GUESS" t={t - ev(54.57, s0)} size={46} accent />
      <Vig />
    </Cam>
  );
};

/** 56.46 "That is a guess, not a fact." TEXT: last card of the part. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.46;
  const ats = [56.46, 56.67, 56.89, 57.1, 57.47, 57.71, 57.95].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} bg="black" lines={dpWords('THAT IS A GUESS, / NOT A *FACT.', ats)} size={128} />
    </Cam>
  );
};
