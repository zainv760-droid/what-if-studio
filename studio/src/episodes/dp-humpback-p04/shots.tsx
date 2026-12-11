import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpFootageSlot, DpGrade, DpGrayWhale, DpHumpback, DpMonterey, DpOrca, DpSeal, DpSoundWave, DpTextCard, dpWords,
} from '../../engine/dp';
import {
  Cam, CallTimeline, ChipSeq, CommentBubbles, CrackCard, Dark, DegLabel, MotherTrack, QuestionMark, SLUG, Sunfish, Vig, ev, popIn,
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

/** 30.09 "You start running toward it before you know who is screaming." ANIM+LABEL: a humpback turns and swims fast toward a distant call ring. PUSH_IN. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.09;
  const k = easeOut(clamp(t / Math.max(1, len)));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={lerp(500, 900, k)} y={620} scale={0.6} t={t} swim={1.2} />
      </DpMonterey>
      <DpSoundWave x={1650} y={600} t={t} angle={180} spread={30} len={800} life={120} kind="call" target={{ x: 900, y: 620 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(30.3, s0), text: 'START RUNNING TOWARD IT', x: 960, y: 170 },
          { at: ev(31.48, s0), text: 'BEFORE YOU KNOW WHO IS SCREAMING', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 33.43 "Here's a question for you." ICON+LABEL: a big orange question mark, a ghost humpback behind it. PUSH_IN. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.43;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpMonterey t={t} dim={0.35}>
        <DpHumpback uid="g" ghost x={960} y={650} scale={0.7} t={t} opacity={0.3} />
      </DpMonterey>
      <QuestionMark x={960} y={540} t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(33.43, s0), text: "HERE'S A QUESTION FOR YOU", x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 34.87 "If a whale saves a seal by accident, does that still count as a rescue?" TEXT, CTA card (comment CTA). PUSH_IN. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 34.87;
  const k = clamp(t / Math.max(1, len));
  return (
    <g transform={`translate(960 540) scale(${1 + 0.05 * k}) translate(-960 -540)`}>
      <DpTextCard
        t={t}
        bg="black"
        size={150}
        lines={dpWords('IF A WHALE SAVES A SEAL BY ACCIDENT, / DOES THAT STILL COUNT AS A *RESCUE?', [ev(34.87, s0), ev(35.09, s0), ev(35.31, s0), ev(35.67, s0), ev(36.02, s0), ev(36.24, s0), ev(36.46, s0), ev(36.68, s0), ev(37.4, s0), ev(37.64, s0), ev(37.88, s0), ev(38.12, s0), ev(38.36, s0), ev(38.6, s0), ev(38.84, s0)])}
      />
    </g>
  );
};

/** 39.48 "Tell me where you land in the comments." ANIM+LABEL: comment bubbles rise, a humpback below. PUSH_IN. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 39.48;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h" x={960} y={800} scale={0.5} t={t} swim={0.4} />
      </DpMonterey>
      <CommentBubbles t={t} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(39.48, s0), text: 'TELL ME WHERE YOU LAND', x: 960, y: 170 },
          { at: ev(40.48, s0), text: 'IN THE COMMENTS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 41.59 "But that explanation has a problem." ANIM+LABEL: the proposal card cracks, an orca call ring fades unanswered, the humpbacks hold. PUSH_IN. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 41.59;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.3}>
        <DpHumpback uid="h1" x={700} y={820} scale={0.55} t={t} swim={0.2} />
        <DpHumpback uid="h2" x={1220} y={820} scale={0.55} t={t + 12} swim={0.2} />
      </DpMonterey>
      <DpSoundWave x={500} y={700} t={t} angle={0} spread={50} len={800} life={140} kind="call" opacity={0.4} source={false} />
      <CrackCard t={t} x={960} y={480} crackAt={ev(42.7, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(41.59, s0), text: 'BUT THAT EXPLANATION', x: 960, y: 170 },
          { at: ev(42.7, s0), text: 'HAS A PROBLEM', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 43.85 "If humpbacks sprinted toward every orca sound, they'd be reckless." FOOT+LABEL: humpbacks sprinting at the surface toward every orca sound (stand-in), dark teal grade, PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 43.85;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S14" want="humpbacks sprinting at the surface toward every orca sound (place stand-in), dark teal grade" search="humpback whales sprinting surface" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(44.52, s0), text: 'SPRINTED TOWARD EVERY ORCA SOUND', x: 960, y: 170 },
          { at: ev(46.73, s0), text: "THEY'D BE RECKLESS", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 47.98 "And the evidence says they aren't." ANIM+LABEL: humpbacks hold their ground, orca call rings pass, they do not sprint. PUSH_IN. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.98;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25}>
        <DpHumpback uid="h1" x={700} y={620} scale={0.6} t={t} swim={0.15} />
        <DpHumpback uid="h2" x={1100} y={760} scale={0.55} t={t + 12} swim={0.15} />
      </DpMonterey>
      <DpSoundWave x={1700} y={620} t={t} angle={180} spread={30} len={1400} life={120} kind="call" opacity={0.5} source={false} target={{ x: 300, y: 620 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(48.36, s0), text: 'THE EVIDENCE SAYS', x: 960, y: 170 },
          { at: ev(48.98, s0), text: "THEY AREN'T", x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 49.83 "In the northeast Atlantic, researchers fitted humpbacks with tags" FOOT+LABEL: a tagging boat in the northeast Atlantic, researchers tagging a humpback (stand-in), dark teal grade, PUSH_IN. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.83;
  return (
    <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S16" want="tagging boat in the northeast Atlantic, researchers tagging a humpback (place stand-in), dark teal grade" search="whale tagging research boat" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(50.29, s0), text: 'IN THE NORTHEAST ATLANTIC', x: 960, y: 170 },
          { at: ev(51.37, s0), text: 'FITTED HUMPBACKS WITH TAGS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 53.36 "and played them recordings of killer whale calls." ANIM+LABEL: a speaker underwater plays a killer whale call, rings rise, a tagged humpback listens. PUSH_IN. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 53.36;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.3}>
        <g stroke={DP.white} strokeWidth={6} strokeLinecap="round">
          <path d="M 700 770 C 700 700 650 680 620 620" fill="none" strokeOpacity={0.7} />
          <rect x={650} y={770} width={100} height={60} rx={15} fill={DP.chip} />
        </g>
        <DpHumpback uid="h" x={1250} y={600} scale={0.6} t={t} swim={0.4} />
        <line x1={1230} y1={520} x2={1270} y2={520} stroke={DP.orange} strokeWidth={10} strokeLinecap="round" />
      </DpMonterey>
      <DpSoundWave x={700} y={760} t={t} angle={0} spread={42} len={800} life={120} kind="call" target={{ x: 1200, y: 600 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(53.62, s0), text: 'PLAYED THEM RECORDINGS', x: 960, y: 170 },
          { at: ev(55.09, s0), text: 'OF KILLER WHALE CALLS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 56.51 "The whales stopped feeding, changed how they dove, and" FOOT+LABEL: a humpback stops feeding and dives differently (stand-in), dark green-teal grade, PUSH_IN. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.51;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S18" want="humpback stops feeding and dives differently (place stand-in), dark green-teal grade" search="humpback whale diving deep" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(57.17, s0), text: 'STOPPED FEEDING', x: 960, y: 170 },
          { at: ev(58.25, s0), text: 'CHANGED HOW THEY DOVE', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 59.97 "swam rapidly away from the speaker." FOOT+LABEL: a humpback swims rapidly away from the speaker (stand-in), dark teal grade, PUSH_FAST on "swam". */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 59.97;
  return (
    <Cam t={t} len={len} from={1} to={1.16} cx={960} cy={540}>
      <DpFootageSlot slug={SLUG} id="S19" want="humpback swims rapidly away from the speaker (place stand-in), dark teal grade" search="humpback whale swimming away" t={t} len={len} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(59.97, s0), text: 'SWAM RAPIDLY AWAY', x: 960, y: 170 },
          { at: ev(61.17, s0), text: 'FROM THE SPEAKER', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 62.44 "Mothers with young calves moved in a strange pattern," ANIM+LABEL: a mother humpback and her calf move along a dotted track in a strange pattern. PUSH_IN. */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 62.44;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MotherTrack t={t} points={[{ x: 400, y: 700 }, { x: 700, y: 620 }, { x: 1000, y: 700 }, { x: 1300, y: 620 }, { x: 1500, y: 700 }]} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(62.44, s0), text: 'MOTHERS WITH YOUNG CALVES', x: 960, y: 170 },
          { at: ev(64.79, s0), text: 'A STRANGE PATTERN', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 65.72 "with sharp ninety-degree turns, which the researchers" ANIM+LABEL: the mother and calf move along the track and turn sharply 90 degrees, the turn pops in big and orange. PUSH_IN. */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.72;
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.25} />
      <MotherTrack t={t} points={[{ x: 400, y: 700 }, { x: 700, y: 620 }, { x: 1000, y: 700 }, { x: 1300, y: 620 }, { x: 1500, y: 700 }]} />
      <DegLabel x={1000} y={450} t={t} at={ev(65.97, s0)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(65.85, s0), text: 'SHARP NINETY-DEGREE TURNS', x: 960, y: 170, accent: true },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};

/** 68.99 "suggested could help them track the threat or stay stealthy." ANIM+LABEL: the mother and calf fade into the dark, only their ear stays lit, one faint sound ring reaches it. PUSH_OUT. */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 68.99;
  return (
    <Cam t={t} len={len} from={1.08} to={1} cx={960} cy={620}>
      <DpMonterey t={t} dim={0.45} />
      <g opacity={clamp(1 - popIn(t, ev(70.36, s0), 30))}>
        <MotherTrack t={t} points={[{ x: 400, y: 700 }, { x: 700, y: 620 }, { x: 1000, y: 700 }, { x: 1300, y: 620 }, { x: 1500, y: 700 }]} />
      </g>
      <DpSoundWave x={300} y={660} t={t} angle={0} spread={40} len={1200} life={140} kind="silent" opacity={0.3} source={false} target={{ x: 1000, y: 650 }} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(68.99, s0), text: 'RESEARCHERS SUGGESTED', x: 960, y: 170, accent: true },
          { at: ev(70.36, s0), text: 'TRACK THE THREAT OR STAY STEALTHY', x: 960, y: 170 },
        ]}
      />
      <DpGrade vignette={false} tint={0.1} />
    </Cam>
  );
};
