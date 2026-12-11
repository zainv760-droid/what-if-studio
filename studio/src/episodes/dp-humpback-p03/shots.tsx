import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpGrayWhale, DpHumpback, DpLabelChip, DpMonterey, DpOcean, DpOrca, DpSeal, DpSoundWave, DpTextCard, dpWords, MONTEREY,
} from '../../engine/dp';
import {
  Cam, ChipSeq, Dark, Dolphin, DottedSpan, EncounterDots, HourClock, HumpbackRing, KmScale, SLUG, SoundRace, SwitchIcon, ev, popIn,
} from './common';

// dp-humpback-p03 (2:23-3:36): Monterey Bay, May 2012: the calf dies, 16 humpbacks stay 6+ hours, 48 of 115 encounters, orcas hunt in near silence, sound carries.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p03/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p03.md. Script words are never changed.
// Hedges stay hedged on screen: APPARENTLY / AT LEAST / STUDIES SUGGEST / TEND TO / NEAR SILENCE / ROUGHLY 4X. Humpbacks are not heroes. The calf dies without gore.

/** 0.26 "And sometimes the cost is enormous." TEXT (black card, PUSH_IN 100 -> 105%). */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / Math.max(1, len));
  const a = (sec: number) => ev(sec, 0) - 2;
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('SOMETIMES THE COST / IS *ENORMOUS', [a(0.54), a(1.41), a(1.69), a(2.04), a(2.31)])}
      />
    </g>
  );
};

/** 3.40 "In May 2012, in Monterey Bay, California," FOOT+LABEL: Monterey coast (stand-in), big MAY 2012 + sub line. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 3.4;
  const n = popIn(t, ev(3.66, s0), 9);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S02" want="Monterey Bay coast, kelp and grey-green water, aerial or from the water (place stand-in), dark green-teal grade" search="california coast ocean" t={t} len={len} />
      <g opacity={clamp(n)} transform={`translate(960 ${470 - (1 - clamp(n)) * 30})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={250} fill={DP.white} stroke={DP.ink} strokeWidth={9} paintOrder="stroke" letterSpacing={6}>
          MAY <tspan fill={DP.orange}>2012</tspan>
        </text>
      </g>
      <DpLabelChip x={960} y={640} text="MONTEREY BAY, CALIFORNIA" t={t - ev(4.91, s0)} size={58} />
    </g>
  );
};

/** 6.75 "orcas attacked a gray whale and her calf," ANIM+LABEL: Monterey sea, the gray whale and her calf flee left, two orcas close in. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 6.75;
  const k = easeOut(clamp(t / Math.max(1, len)));
  const ox = lerp(1960, 1330, k);
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={560} dx={90}>
      <DpMonterey t={t} canyon={false}>
        <DpGrayWhale uid="mom" adult flip x={lerp(760, 640, k)} y={600} scale={0.5} t={t} fear={0.6} />
        <DpGrayWhale uid="calf" flip x={lerp(1010, 880, k)} y={700} scale={0.72} t={t + 5} fear={1} />
        <DpOrca uid="o1" flip x={ox} y={560 + Math.sin(t / 16) * 14} scale={0.62} t={t} mouth={0.25} />
        <DpOrca uid="o2" flip x={ox + 230} y={760 + Math.sin(t / 18) * 14} scale={0.55} t={t + 11} male={false} mouth={0.2} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(6.75, s0), text: 'ORCAS ATTACKED', x: 1450, y: 190, tx: 1360, ty: 520, accent: true },
          { at: ev(7.92, s0), text: 'A GRAY WHALE AND HER CALF', x: 760, y: 190, tx: 700, ty: 560 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 9.52 "and the calf died." ANIM+LABEL: dim water, the calf drifts still and sinks slowly, the mother circles; the orcas are dashed ghosts. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.52;
  const k = easeInOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={900} cy={640}>
      <DpMonterey t={t} dim={0.45}>
        <DpOrca uid="g1" flip ghost x={1500} y={470} scale={0.6} t={t} opacity={0.4} />
        <DpOrca uid="g2" flip ghost x={1700} y={640} scale={0.52} t={t + 9} male={false} opacity={0.4} />
        <DpGrayWhale uid="mom" adult flip x={1130 - 60 * k} y={600 + Math.sin(t / 30) * 14} scale={0.5} t={t} swim={0.35} />
        <DpGrayWhale uid="calf" flip x={860} y={lerp(560, 770, k)} scale={0.72} t={t} swim={0.04} rot={lerp(-8, -42, k)} />
      </DpMonterey>
      <DpLabelChip x={860} y={250} text="THE CALF DIED" t={t - ev(10.12, s0)} size={60} accent />
      <DpGrade vignette={false} tint={0.12} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 11.16 - 23.45: two humpbacks, fourteen more, six hours around the orcas

/** The scene the ring surrounds: the calf's still body on the seabed side, two orcas close by. Shared by S06 / S07 so the drawing never changes. */
const Centre: React.FC<{ t: number; spread?: number; mouth?: number }> = ({ t, spread = 0, mouth = 0.15 }) => (
  <g>
    <DpGrayWhale uid="calf" flip x={960} y={800} scale={0.6} t={t} swim={0.04} rot={-12} />
    <DpOrca uid="c1" x={880 - spread} y={620 + Math.sin(t / 20) * 8} scale={0.5} t={t} mouth={mouth} />
    <DpOrca uid="c2" flip x={1060 + spread} y={668 + Math.sin(t / 23) * 8} scale={0.46} t={t + 9} male={false} mouth={mouth} />
  </g>
);

/** 11.16 "Two humpbacks were already nearby." FOOT+LABEL: two humpbacks swimming together (stand-in). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.16;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S05" want="two humpbacks surfacing or swimming together (modern stand-in), dark green-teal grade" search="humpback whale surfacing" t={t} len={len} />
      <g transform="translate(0 0)">
        <ChipSeq
          t={t}
          chips={[
            { at: ev(11.46, s0), text: 'TWO HUMPBACKS', x: 960, y: 860 },
            { at: ev(12.23, s0), text: 'ALREADY NEARBY', x: 960, y: 860, accent: true },
          ]}
        />
      </g>
    </g>
  );
};

/** 13.66 "At least fourteen more arrived." ANIM+LABEL: the two stay, fourteen more swim in from both edges, one every couple of frames. PULL_OUT. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 13.66;
  return (
    <Cam t={t} len={len} from={1.14} to={1} cx={960} cy={640}>
      <DpMonterey t={t}>
        <HumpbackRing t={t} baseScale={0.3} arrive={{ at: 2, stagger: 2, dur: 34, first: 2 }}>
          <Centre t={t} />
        </HumpbackRing>
      </DpMonterey>
      <DpLabelChip x={960} y={170} text="AT LEAST FOURTEEN MORE" t={t - ev(14.29, s0)} size={58} accent />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 16.07 "Together, they stayed around the orcas for more than six hours," ANIM+LABEL: all 16 in a slow ring around the orcas and the calf, a clock sweeps. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 16.07;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={640}>
      <DpMonterey t={t}>
        <HumpbackRing t={t} baseScale={0.3} spin={t * 0.004}>
          <Centre t={t} />
        </HumpbackRing>
      </DpMonterey>
      <HourClock x={1700} y={330} p={t / Math.max(1, len)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(16.07, s0), text: 'TOGETHER', x: 960, y: 170 },
          { at: ev(18.83, s0), text: 'MORE THAN 6 HOURS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 20.18 "apparently trying to stop them from feeding on the body." ANIM+LABEL: humpbacks crowd between the orcas and the calf's body, the orcas keep their distance. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 20.18;
  const k = easeInOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={680}>
      <DpMonterey t={t}>
        <DpGrayWhale uid="calf" flip x={600} y={830} scale={0.7} t={t} swim={0.04} rot={-12} />
        <DpOrca uid="e1" flip x={1560 + 50 * k} y={560 + Math.sin(t / 18) * 10} scale={0.55} t={t} mouth={0.3} />
        <DpOrca uid="e2" flip x={1700 + 40 * k} y={760 + Math.sin(t / 21) * 10} scale={0.48} t={t + 12} male={false} mouth={0.2} />
        <DpHumpback uid="w1" x={lerp(900, 960, k)} y={520} scale={0.56} t={t} opacity={0.85} />
        <DpHumpback uid="w2" x={lerp(1040, 1100, k)} y={640} scale={0.6} t={t + 14} />
        <DpHumpback uid="w3" x={lerp(960, 1020, k)} y={780} scale={0.62} t={t + 27} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(20.18, s0), text: 'APPARENTLY TRYING TO STOP THEM', x: 1100, y: 170 },
          { at: ev(21.7, s0), text: 'FROM FEEDING ON THE BODY', x: 700, y: 170, tx: 600, ty: 790, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 23.45 - 35.73: sixteen humpbacks, another species' calf, nothing to gain, 48 of 115

/** 23.45 "Sixteen humpbacks." FOOT+LABEL: a group of humpbacks at the surface (stand-in), big 16. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 23.45;
  const n = popIn(t, ev(23.45, s0), 8);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S09" want="several humpbacks together at the surface, a group (a different clip from S05), dark green-teal grade" search="humpback whales ocean" t={t} len={len} />
      <g opacity={clamp(n)} transform={`translate(960 ${520 - (1 - clamp(n)) * 24})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={360} fill={DP.orange} stroke={DP.ink} strokeWidth={10} paintOrder="stroke" letterSpacing={6}>16</text>
      </g>
      <DpLabelChip x={960} y={700} text="HUMPBACKS" t={t - ev(24.26, s0)} size={64} />
    </g>
  );
};

/** 25.42 "A calf from a different species." ANIM+LABEL: the small gray whale calf beside a big humpback. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.42;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.15}>
        <DpHumpback uid="h" x={600} y={620} scale={0.72} t={t} swim={0.6} />
        <DpGrayWhale uid="calf" flip x={1330} y={720} scale={0.62} t={t} swim={0.5} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(25.42, s0), text: 'A CALF', x: 1330, y: 230, tx: 1330, ty: 650 },
          { at: ev(26.39, s0), text: 'A DIFFERENT SPECIES', x: 960, y: 230, tx: 700, ty: 560, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 27.67 "An afternoon with nothing to gain." TEXT (black card with grid, slow PUSH_IN). */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.67;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="grid"
        size={160}
        lines={dpWords('AN AFTERNOON / WITH *NOTHING TO GAIN', [ev(27.67, s0), ev(27.97, s0), ev(28.64, s0), ev(28.94, s0), ev(29.42, s0), ev(29.72, s0)])}
      />
    </g>
  );
};

/** 30.40 "Monterey Bay alone accounts for 48 of the 115 recorded encounters," DATA+LABEL: 115 dots, 48 turn orange. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.4;
  const tNum = ev(32.53, s0);
  const num = easeOut(clamp((t - tNum) / 8));
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.45} />
      <EncounterDots t={t} p={(t - 2) / 98} litAt={tNum} />
      <g opacity={num} transform={`translate(960 ${520 - (1 - num) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke">
          <tspan fontSize={280} fill={DP.orange}>48</tspan>
          <tspan fontSize={150} fill={DP.white} dx={28}>OF 115</tspan>
        </text>
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(30.4, s0), text: 'MONTEREY BAY ALONE', x: 960, y: 170 },
          { at: ev(34.2, s0), text: 'RECORDED ENCOUNTERS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 35.73 - 45.55: more than anywhere else, something switches them on, from a distance, the best clue

/** 35.73 "more than anywhere else." FOOT+LABEL: Monterey Bay coastline, fishing boats or kelp aerial stand-in, dark grade, PUSH_IN. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.73;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S13" want="Monterey Bay coastline, fishing boats or kelp, aerial (place stand-in), dark green-teal grade" search="monterey bay coast fishing boats" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(35.73, s0), text: 'MORE THAN ANYWHERE ELSE', x: 960, y: 860 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 37.51 "So something is switching these whales on," ICON+LABEL: a big toggle switch, OFF flips to ON (orange) on "switching"; ghost humpbacks behind it; PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 37.51;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="g1" x={420} y={760} scale={0.5} t={t} opacity={0.35} />
        <DpHumpback uid="g2" flip x={1500} y={760} scale={0.5} t={t + 12} opacity={0.35} />
      </DpMonterey>
      <SwitchIcon x={960} y={500} t={t} flipAt={ev(38.65, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(38.65, s0), text: 'SOMETHING IS SWITCHING THEM ON', x: 960, y: 860, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 40.34 "and it works from a distance." ANIM+LABEL: far left orcas, far right a lone humpback, a dotted distance line between them; PAN right, slow. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.34;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.05} cx={960} cy={620} dx={-90}>
      <DpMonterey t={t}>
        <DpOrca uid="o1" x={lerp(180, 300, k)} y={560 + Math.sin(t / 16) * 12} scale={0.55} t={t} mouth={0.1} />
        <DpOrca uid="o2" x={lerp(360, 480, k)} y={740 + Math.sin(t / 19) * 12} scale={0.48} t={t + 10} male={false} mouth={0.1} />
        <DpHumpback uid="h" flip x={1620} y={620} scale={0.6} t={t} swim={0.4} />
      </DpMonterey>
      <DottedSpan x0={520} x1={1480} y={620} p={clamp(t / Math.max(1, len))} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(41.51, s0), text: 'FROM A DISTANCE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 42.23 "The best clue is hiding in how orcas hunt." ANIM+LABEL: dark water, a pod of orcas glides toward a seal at the surface, almost silhouettes; slow PUSH_IN. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.23;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.45}>
        <DpSeal uid="seal" x={1560} y={340} scale={0.55} t={t} />
        <DpOrca uid="o1" x={lerp(420, 820, k)} y={620 + Math.sin(t / 16) * 12} scale={0.58} t={t} mouth={0.15} />
        <DpOrca uid="o2" x={lerp(560, 960, k)} y={760 + Math.sin(t / 19) * 12} scale={0.52} t={t + 10} male={false} mouth={0.15} />
        <DpOrca uid="o3" x={lerp(300, 700, k)} y={480 + Math.sin(t / 21) * 12} scale={0.48} t={t + 20} male={false} mouth={0.1} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(42.23, s0), text: 'THE BEST CLUE', x: 960, y: 170 },
          { at: ev(44.46, s0), text: 'HOW ORCAS HUNT', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 45.55 - 58.87: mammal-eating orcas have a problem, excellent listeners, near silence, then noisy

/** 45.55 "Mammal-eating killer whales have a problem." FOOT+LABEL: killer whale pod at sea, dark teal grade, PUSH_IN. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 45.55;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S17" want="killer whale pod at sea, surfacing (place stand-in), dark teal grade" search="killer whale pod ocean" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(45.55, s0), text: 'MAMMAL-EATING KILLER WHALES', x: 960, y: 170 },
          { at: ev(47.58, s0), text: 'A PROBLEM', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 48.31 "Seals and dolphins are excellent listeners." ANIM+LABEL: a seal and a dolphin in murky water; faint rings arrive at their heads. PUSH_IN. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 48.31;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.3}>
        <DpSeal uid="seal" x={600} y={620} scale={0.6} t={t} pose="swim" fear={0.2} />
        <Dolphin x={1300} y={600} scale={0.85} t={t} />
      </DpMonterey>
      <DpSoundWave x={180} y={560} t={t} angle={0} spread={30} len={900} life={120} kind="call" opacity={0.4} source={false} target={{ x: 560, y: 600 }} />
      <DpSoundWave x={180} y={560} t={t} angle={0} spread={30} len={1400} life={120} start={ev(49.65, s0)} kind="call" opacity={0.4} source={false} target={{ x: 1260, y: 580 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(48.31, s0), text: 'SEALS AND DOLPHINS', x: 960, y: 170 },
          { at: ev(49.65, s0), text: 'EXCELLENT LISTENERS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 51.41 "So studies suggest these pods tend to hunt in near silence," ANIM+LABEL: orca pod closing on a seal, only faint dashed 'silent' rings, no noise; slow PUSH_IN. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.41;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.35}>
        <DpSeal uid="seal" x={1560} y={340} scale={0.55} t={t} pose="swim" fear={0.4} />
        <DpOrca uid="o1" x={lerp(500, 900, k)} y={620 + Math.sin(t / 16) * 12} scale={0.58} t={t} mouth={0.1} />
        <DpOrca uid="o2" x={lerp(620, 1020, k)} y={760 + Math.sin(t / 19) * 12} scale={0.52} t={t + 10} male={false} mouth={0.1} />
        <DpOrca uid="o3" x={lerp(380, 780, k)} y={480 + Math.sin(t / 21) * 12} scale={0.48} t={t + 20} male={false} mouth={0.1} />
      </DpMonterey>
      <DpSoundWave x={780} y={620} t={t} angle={0} spread={120} len={600} life={140} kind="silent" source={false} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(51.73, s0), text: 'STUDIES SUGGEST', x: 960, y: 170 },
          { at: ev(54.15, s0), text: 'HUNT IN NEAR SILENCE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 55.83 "and get noisy only once the attack begins," ANIM+LABEL: same set as S19: the orcas open their mouths, bright call rings burst, the seal bolts; PUSH_FAST on "attack". */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 55.83;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.16} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.35}>
        <DpSeal uid="seal" x={lerp(1560, 1850, k)} y={lerp(340, 260, k)} scale={0.55} t={t} pose="swim" fear={1} />
        <DpOrca uid="o1" x={lerp(900, 1150, k)} y={620 + Math.sin(t / 16) * 12} scale={0.58} t={t} mouth={lerp(0.15, 0.7, k)} />
        <DpOrca uid="o2" x={lerp(1020, 1270, k)} y={760 + Math.sin(t / 19) * 12} scale={0.52} t={t + 10} male={false} mouth={lerp(0.15, 0.65, k)} />
        <DpOrca uid="o3" x={lerp(780, 1030, k)} y={480 + Math.sin(t / 21) * 12} scale={0.48} t={t + 20} male={false} mouth={lerp(0.1, 0.6, k)} />
      </DpMonterey>
      <DpSoundWave x={1050} y={600} t={t} angle={0} spread={42} len={1150} life={90} kind="call" target={{ x: 1700, y: 300 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(56.34, s0), text: 'NOISY ONLY ONCE THE ATTACK BEGINS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

// ---------------------------------------------------------------- 58.87 - 72.55: the chase breaks open, sound travels roughly 4x faster, for kilometres, it can hear one begin

/** 58.87 "calling to each other as the chase breaks open." FOOT+LABEL: orcas surfacing in a fast chase (stand-in), dark teal grade, PUSH_IN. */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 58.87;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S21" want="orcas surfacing in a fast chase (place stand-in), dark teal grade" search="orcas chasing surfacing" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(58.87, s0), text: 'CALLING TO EACH OTHER', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 61.70 "Underwater, sound travels roughly four times faster than it does in air," DATA+LABEL: two tracks AIR and WATER, a pulse races on each; the WATER pulse is ahead, ROUGHLY 4X. PUSH_IN. */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.7;
  const n = popIn(t, ev(63.67, s0), 8);
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpOcean t={t} tone="deep" dim={0.45} />
      <SoundRace t={t} />
      <g opacity={clamp(n)} transform={`translate(960 ${360 - (1 - clamp(n)) * 22})`}>
        <text textAnchor="middle" fontFamily={DPFONT} fontWeight={900} stroke={DP.ink} strokeWidth={8} paintOrder="stroke" letterSpacing={4}>
          <tspan fontSize={110} fill={DP.white}>ROUGHLY </tspan>
          <tspan fontSize={200} fill={DP.orange}>4X</tspan>
          <tspan fontSize={110} fill={DP.white}> FASTER</tspan>
        </text>
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(61.7, s0), text: 'UNDERWATER', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 66.31 "and it can carry for kilometres." ANIM+LABEL: very wide sea: an orca call travels as long rings across a scale bar of kilometres to a far humpback; PAN right. */
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 66.31;
  return (
    <Cam t={t} len={len} from={1} to={1.05} cx={960} cy={620} dx={-90}>
      <DpMonterey t={t}>
        <DpOrca uid="o1" x={260} y={600 + Math.sin(t / 16) * 12} scale={0.55} t={t} mouth={0.3} />
        <DpHumpback uid="h" flip x={1640} y={620} scale={0.6} t={t} swim={0.4} />
      </DpMonterey>
      <DpSoundWave x={360} y={600} t={t} angle={0} spread={30} len={1400} life={120} kind="call" target={{ x: 1600, y: 600 }} />
      <KmScale t={t} at={ev(67.58, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(67.58, s0), text: 'KILOMETRES', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 68.59 "A humpback doesn't need to see a hunt." FOOT+LABEL: humpback underwater in dark murky green water, nothing else in sight (stand-in), PUSH_IN. */
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 68.59;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S24" want="humpback underwater in dark murky green water, nothing else in sight (place stand-in), dark green-teal grade" search="humpback whale underwater dark" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(69.98, s0), text: "DOESN'T NEED TO SEE A HUNT", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 71.03 "It can hear one begin." ANIM+LABEL: a humpback head close in the dark; a ring from far away reaches it, a yellow ping lights at the ear; PUSH_FAST on "hear". Tails into p04. */
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 71.03;
  return (
    <Cam t={t} len={len} from={1} to={1.16} cx={1100} cy={620}>
      <DpMonterey t={t} dim={0.5}>
        <DpHumpback uid="h" flip x={1150} y={620} scale={0.95} t={t} swim={0.2} />
      </DpMonterey>
      <DpSoundWave x={150} y={600} t={t} angle={0} spread={30} len={1500} life={110} kind="call" target={{ x: 1050, y: 600 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(71.58, s0), text: 'IT CAN HEAR ONE BEGIN', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
