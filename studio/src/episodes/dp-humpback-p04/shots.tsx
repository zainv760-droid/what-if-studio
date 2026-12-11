import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpGrayWhale, DpHumpback, DpMonterey, DpOrca, DpSeal, DpSoundWave, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, CallTimeline, ChipSeq, Dark, SLUG, Sunfish, Vig, ev, popIn,
} from './common';

// dp-humpback-p04: Pitman's team noticed a pattern, hydrophones recorded the orcas calling before any humpbacks had arrived, the proposal: humpbacks may first respond to the sound of an attacking orca.
// Times in the comments are the voice's word starts (studio/out/dp-humpback-p04/words_raw.json); plan.py cuts 2 frames before each cue word,
// so a shot's local clock t is 2 at its first word. ev(sec, shotStartSec) = local frame of a voice moment (S01 starts at frame 0: use ev(sec, 0) - 2).
// Look: channels/danger-professor/STYLE.md (OCEAN, Monterey set = greener water). Shot list: channels/danger-professor/parts/dp-humpback-p04.md. Script words are never changed.
// Hedges stay hedged on screen: MAY / ONE PROPOSAL / RESEARCHERS SUGGESTED. Humpbacks are not heroes. The CTA question is a question, not an answer.

/** 0.20 "Pitman's team noticed a pattern." FOOT+LABEL: research vessel at sea (stand-in), dark teal grade, PUSH_IN. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.2;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S01" want="research vessel at sea (place stand-in), dark teal grade" search="research vessel at sea" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(0.2, s0), text: "PITMAN'S TEAM", x: 960, y: 170 },
          { at: ev(0.82, s0), text: 'NOTICED A PATTERN', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 2.30 "In some cases, hydrophones recorded the orcas calling" ANIM+LABEL: a hydrophone on the seabed, orca call rings rise from it, no humpbacks yet, slow PUSH_IN. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.3;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={640}>
      <DpMonterey t={t} dim={0.35}>
        <g stroke={DP.white} strokeWidth={6} strokeLinecap="round">
          <path d="M 960 820 C 960 700 860 680 820 600" fill="none" strokeOpacity={0.7} />
          <rect x={880} y={820} width={160} height={90} rx={20} fill={DP.chip} />
          <line x1={900} y1={850} x2={1020} y2={850} stroke={DP.cyan} strokeWidth={5} />
          <line x1={900} y1={880} x2={1020} y2={880} stroke={DP.cyan} strokeWidth={5} />
        </g>
      </DpMonterey>
      <DpSoundWave x={960} y={800} t={t} angle={-90} spread={50} len={700} life={120} kind="call" opacity={0.7} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(3.46, s0), text: 'HYDROPHONES RECORDED', x: 960, y: 170 },
          { at: ev(4.91, s0), text: 'ORCAS CALLING', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 5.68 "before any humpbacks had arrived." DATA+LABEL: a timeline — an orca-call tick, then a long gap, then a humpback-arrival tick. PUSH_IN. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.68;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.45} />
      <CallTimeline t={t} callAt={ev(5.68, s0)} arriveAt={ev(7.18, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(5.68, s0), text: 'BEFORE ANY HUMPBACKS', x: 960, y: 170 },
          { at: ev(7.18, s0), text: 'HUMPBACKS ARRIVED LATER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 8.05 "So their proposal was this: the humpbacks may first respond to the sound of an attacking orca, without knowing what is being attacked." ANIM+LABEL: humpbacks turn toward the sound of an attacking orca, an orca silhouette ahead, the humpback cannot see the victim, slow PUSH_IN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.05;
  const k = easeInOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h1" x={lerp(500, 600, k)} y={620} scale={0.6} t={t} swim={0.5} />
        <DpHumpback uid="h2" x={lerp(650, 750, k)} y={760} scale={0.55} t={t + 12} swim={0.5} />
        <DpOrca uid="o1" flip x={lerp(1650, 1550, k)} y={600 + Math.sin(t / 16) * 12} scale={0.6} t={t} mouth={0.2} opacity={0.5} />
      </DpMonterey>
      <DpSoundWave x={1460} y={600} t={t} angle={180} spread={42} len={1150} life={120} start={ev(12.01, s0)} kind="call" target={{ x: 650, y: 600 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(8.6, s0), text: 'THEIR PROPOSAL', x: 960, y: 170 },
          { at: ev(10.71, s0), text: 'MAY FIRST RESPOND', x: 960, y: 170, accent: true },
          { at: ev(13.79, s0), text: 'WITHOUT KNOWING WHAT IS BEING ATTACKED', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 16.32 "Read that again, because it changes the whole story." TEXT (black card, slow PUSH_IN). */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 16.32;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords('READ THAT AGAIN / IT CHANGES THE *WHOLE STORY', [ev(16.32, s0), ev(16.59, s0), ev(16.85, s0), ev(17.83, s0), ev(18.06, s0), ev(18.42, s0), ev(18.65, s0), ev(19.02, s0)])}
      />
    </g>
  );
};

/** 19.79 "When a humpback charges into a hunt, it may have no idea whether the victim is a" FOOT+LABEL: a humpback charging / lunging fast (stand-in), dark teal grade, PUSH_FAST on "charges". */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 19.79;
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S06" want="humpback charging / lunging fast (place stand-in), dark teal grade" search="humpback whale lunging fast" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(20.25, s0), text: 'A HUMPBACK CHARGES INTO A HUNT', x: 960, y: 170 },
          { at: ev(22.27, s0), text: 'MAY HAVE NO IDEA', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 24.73 "seal, a sunfish, or its own calf." ANIM+LABEL: three possible victims in a row — a seal, a sunfish, its own calf; the humpback pauses between them. PUSH_IN. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 24.73;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={960} y={420} scale={0.62} t={t} swim={0.3} />
        <DpSeal uid="seal" x={500} y={750} scale={0.6} t={t} pose="swim" opacity={clamp(popIn(t, ev(24.73, s0), 8))} />
        <Sunfish x={960} y={750} scale={0.9} t={t} opacity={clamp(popIn(t, ev(25.44, s0), 8))} />
        <DpGrayWhale uid="calf" x={1420} y={750} scale={0.35} t={t} swim={0.5} opacity={clamp(popIn(t, ev(26.42, s0), 8))} />
      </DpMonterey>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(24.73, s0), text: 'A SEAL', x: 500, y: 170, tx: 500, ty: 700 },
          { at: ev(25.44, s0), text: 'A SUNFISH', x: 960, y: 170, tx: 960, ty: 700, accent: true },
          { at: ev(26.42, s0), text: 'OR ITS OWN CALF', x: 1420, y: 170, tx: 1420, ty: 700 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 27.66 "It's like hearing a scream down your street." TEXT (black card, slow PUSH_IN). */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.66;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={170}
        lines={dpWords("IT'S LIKE HEARING / A *SCREAM DOWN YOUR STREET", [ev(27.66, s0), ev(27.92, s0), ev(28.17, s0), ev(28.58, s0), ev(28.83, s0), ev(29.08, s0), ev(29.33, s0), ev(29.58, s0)])}
      />
    </g>
  );
};
