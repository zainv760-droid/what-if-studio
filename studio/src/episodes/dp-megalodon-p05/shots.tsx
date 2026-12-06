import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeIn, easeInOut, easeOut } from '../../engine/anim';
import { DP, DPFONT, DpAquariumHallway, DpDirector, DpFootageSlot, DpGhostCompare, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords } from '../../engine/dp';
import { Cam, Dark, DimLine, Dust, Person, Vig, ev } from '../dp-megalodon-p04/common';

// dp-megalodon-p05 (4:30-5:38): the knowledge gap, your shark is far bigger, Georgia Aquarium ~6 million gallons vs the ocean, the 15 meter shark in a hallway tank. 19 shots, one per cut.
// Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.
// Look: channels/danger-professor/STYLE.md. Shot list: channels/danger-professor/parts/dp-megalodon-p05.md. Script words are never changed.
// Hedges kept on screen: ABOUT 6 MILLION GALLONS, ABOUT A SEMI TRAILER, and the closing card "reasoning, not a study".

const SLUG = 'dp-megalodon-p05';

/** 0.43 "Here is the part I find wild." ANIM: a long aquarium hallway, the director small in the foreground. PUSH_IN (hallway push). */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpAquariumHallway t={t} push={t / len}>
      <DpShark kind="white" uid="w" x={960 + 260 * Math.sin(t / 50)} y={560} scale={0.42} t={t} flip={Math.cos(t / 50) < 0} />
    </DpAquariumHallway>
    <DpDirector x={640} y={1060} scale={0.8} t={t} pose="look" />
  </g>
);

/** 3.03 "We are great at building tanks." FOOT: a huge glass panel lifted by a crane. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Huge glass or acrylic tank panel lifted by a crane, construction site, dark grade" search="aquarium tank construction" t={t} len={len} />
);

/** 5.45 "We are not so great at knowing what a wild hunter needs from one." FOOT: a big shark circling inside an aquarium tank. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S03" want="A large shark circling inside an aquarium tank, turning at the glass (modern stand-in)" search="shark in aquarium tank" t={t} len={len} />
);

/** 9.57 "That gap is where your job gets hard." ANIM+LABEL: a solid built column, a dashed empty column, the director at the gap. PUSH_IN. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.57;
  const dash = { fill: '#fff', fillOpacity: 0.05, stroke: '#fff', strokeOpacity: 0.7, strokeWidth: 6, strokeDasharray: '18 12' } as const;
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={700}>
      <Dark c="#060B12" />
      <rect x={0} y={900} width={1920} height={180} fill="#0E151E" />
      <Dust t={t} />
      {/* left: built (solid) */}
      <rect x={400} y={300} width={320} height={600} rx={14} fill="#17283A" stroke={DP.ink} strokeWidth={10} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={440} y={340 + i * 140} width={240} height={90} rx={8} fill="#2C86A8" fillOpacity={0.35} stroke={DP.ink} strokeWidth={5} />
      ))}
      {/* right: unknown (dashed) */}
      <rect x={1200} y={300} width={320} height={600} rx={14} {...dash} />
      <text x={1360} y={680} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={300} fill="#fff" opacity={0.18}>?</text>
      <DpDirector x={960} y={900} scale={1.1} t={t} pose="stand" clipboard />
      <DpLabelChip x={560} y={190} tx={560} ty={300} text="TANKS" t={t - ev(9.87, s0)} size={52} />
      <DpLabelChip x={1360} y={190} tx={1360} ty={300} text="WHAT A HUNTER NEEDS" t={t - ev(10.56, s0)} size={44} accent />
      <Vig />
    </Cam>
  );
};

/** 12.91 "Great, you say. At least we learned something." TEXT. PUSH_IN. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.91;
  const ats = [12.91, 13.42, 13.63, 14.22, 14.38, 14.55, 14.72, 15.0].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <DpTextCard t={t} bg="black" lines={dpWords('GREAT, YOU SAY. / AT LEAST WE LEARNED *SOMETHING.', ats)} size={140} />
    </Cam>
  );
};

/** 15.89 "But here is the catch. Your shark is not a great white. It is far, far bigger." ANIM+LABEL: a small great white, the frame pulls out, a far bigger dark shape slides in. PULL_OUT. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.89;
  const slide = easeOut(clamp((t - ev(19.39, s0)) / (ev(21.44, s0) - ev(19.39, s0))));
  return (
    <Cam t={t} len={len} from={1.45} to={1} cx={700} cy={640}>
      <DpOcean t={t} tone="mid" floor />
      <DpShark kind="meg" uid="m" x={2700 - slide * 1760} y={400} scale={1.3} t={t} opacity={0.92} />
      <DpShark kind="white" uid="w" x={640 + t * 0.8} y={730} scale={0.5} t={t} />
      <DpLabelChip x={650} y={920} tx={700} ty={760} text="GREAT WHITE" t={t - ev(19.08, s0)} size={46} />
      <DpLabelChip x={1300} y={150} tx={1100} ty={330} text="YOUR SHARK" t={t - ev(21.44, s0)} size={58} accent />
      <Vig />
    </Cam>
  );
};

/** 22.46 "Whatever went wrong with the small ones, expect it to get bigger too. Much bigger." ANIM: the same problems grow with the shark and fill the glass. PUSH_FAST on "Much bigger". */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.46;
  const g = easeInOut(clamp((t - ev(24.51, s0)) / (ev(26.12, s0) - ev(24.51, s0))));
  const g2 = easeIn(clamp((t - ev(26.81, s0)) / 24));
  const fast = easeOut(clamp((t - ev(26.81, s0)) / 20));
  const sc = 1 + 0.03 * clamp(t / len) + 0.25 * fast;
  const marks: [number, number, number, number][] = [[50, 330, 18, 120], [1850, 700, 18, 120], [560, 50, 120, 18], [1400, 1030, 120, 18]];
  const grow = 1 + 2.6 * g + 1.4 * g2;
  const whiteOp = 1 - clamp(g * 2);
  const megOp = clamp(g * 2 - 0.3);
  return (
    <g transform={`translate(960 540) scale(${sc}) translate(-960 -540)`}>
      <Dark c="#050A11" />
      <DpTankWindow x={260} y={160} w={1400} h={720} t={t} tone="mid" id="p5s7">
        {marks.map(([mx, my, mw, mh], i) => (
          <rect key={i} x={mx - (mw * grow) / 2} y={my - (mh * grow) / 2} width={mw * grow} height={mh * grow} rx={8} fill={DP.orange} opacity={0.35 + 0.6 * Math.abs(Math.sin(t / 7 + i * 1.7))} />
        ))}
        <DpShark kind="white" uid="w" x={960} y={560} scale={0.32} t={t} opacity={whiteOp} />
        <DpShark kind="meg" uid="m" x={960} y={560} scale={0.3 + 0.28 * g + 0.45 * g2} t={t} opacity={megOp} />
      </DpTankWindow>
      <Vig />
    </g>
  );
};

/** 28.51 "So let us talk about the tank." FOOT: divers inside a very large aquarium tank. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="Divers working inside a very large aquarium tank, dark teal grade" search="aquarium divers cleaning large tank" t={t} len={len} />
);

/** 30.82 "The biggest aquarium exhibit on Earth holds millions of gallons of water." ANIM+LABEL: a giant tank window fills with water, tiny people at its foot. PUSH_IN. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.82;
  const fill = easeOut(clamp((t - 8) / 90));
  const top = 60 + 760 * (1 - fill);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={700}>
      <Dark c="#050A11" />
      <DpTankWindow x={160} y={60} w={1600} h={760} t={t} tone="mid" id="p5s9">
        <DpShark kind="white" uid="w" x={800 + 320 * Math.sin(t / 60)} y={720} scale={0.4} t={t} flip={Math.cos(t / 60) < 0} />
      </DpTankWindow>
      {/* the water level rising: dark above it, a thin cyan surface line */}
      <rect x={160} y={60} width={1600} height={top - 60} fill="#050A12" />
      <line x1={160} y1={top} x2={1760} y2={top} stroke={DP.cyan} strokeWidth={5} opacity={fill < 0.98 ? 0.8 : 0} />
      <rect x={0} y={880} width={1920} height={200} fill="#0B121B" />
      {[640, 780, 900, 1030, 1150, 1290].map((px, i) => (
        <Person key={i} x={px} y={1020} s={0.26} />
      ))}
      <DpLabelChip x={960} y={440} text="MILLIONS OF GALLONS" t={t - ev(33.41, s0)} size={68} accent />
      <Vig />
    </Cam>
  );
};

/** 35.56 "The Georgia Aquarium holds about six million." FOOT+LABEL. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.56;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S10" want="Georgia Aquarium style giant tank wall with whale shark and fish (real place, real footage is fine), dark teal grade" search="Georgia Aquarium Atlanta" t={t} len={len} />
      <DpLabelChip x={960} y={120} text="GEORGIA AQUARIUM" t={t - ev(36.19, s0)} size={54} />
      <DpLabelChip x={960} y={900} text="ABOUT 6 MILLION GALLONS" t={t - ev(37.38, s0)} size={64} accent />
    </g>
  );
};

/** 38.47 "That sounds like a lot, and it is." FOOT: visitors tiny at a giant aquarium window. */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S11" want="Visitors tiny in front of a giant aquarium window, dark grade" search="giant aquarium window visitors" t={t} len={len} />
);

/** 40.87 "But compared to the ocean, it is tiny, like a bathtub next to a lake." DATA: a tank window becomes a bathtub next to a vast dark lake. PULL_OUT. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.87;
  const k = easeInOut(clamp(t / len));
  const sc = 3.4 - 2.4 * k;
  const tub = easeOut(clamp((t - ev(43.62, s0)) / 10));
  return (
    <g>
      <g transform={`translate(960 680) scale(${sc}) translate(-960 -680)`}>
        <DpOcean t={t} tone="deep" bubbles={14} />
        {/* far shores so the water reads as a lake */}
        <path d="M -200 130 C 200 60 500 150 900 90 C 1300 40 1700 140 2100 70 L 2100 -200 L -200 -200 Z" fill="#02060B" stroke={DP.ink} strokeWidth={6} />
        <path d="M -200 960 C 300 1010 700 940 1100 990 C 1500 1030 1800 960 2100 1000 L 2100 1300 L -200 1300 Z" fill="#02060B" stroke={DP.ink} strokeWidth={6} />
        <g opacity={1 - tub}>
          <DpTankWindow x={870} y={620} w={180} h={100} t={t} tone="mid" frame={6} id="p5s12" />
        </g>
        <g opacity={tub} transform="translate(960 670)" stroke={DP.ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
          <circle cx={-80} cy={82} r={12} fill="#9AA6AE" />
          <circle cx={80} cy={82} r={12} fill="#9AA6AE" />
          <path d="M -110 -30 H 110 L 92 40 Q 82 72 44 72 H -44 Q -82 72 -92 40 Z" fill="#D8E0E6" />
          <rect x={-120} y={-44} width={240} height={22} rx={10} fill="#EEF3F6" />
          <path d="M -90 -44 V -100 Q -90 -124 -62 -124 H -40" fill="none" stroke="#9AA6AE" />
        </g>
      </g>
      <DpLabelChip x={640} y={380} tx={940} ty={650} text="BATHTUB" t={t - ev(44.07, s0)} size={56} />
      <DpLabelChip x={1460} y={380} tx={1460} ty={560} text="LAKE" t={t - ev(45.11, s0)} size={56} accent />
      <Vig />
    </g>
  );
};

/** 45.99 "Now put your shark in it." ANIM: the megalodon pushed into a tank window, nose and tail cut by the glass edges. PUSH_IN. */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.07}>
    <Dark c="#050A11" />
    <DpTankWindow x={380} y={240} w={1160} h={600} t={t} tone="mid" id="p5s13">
      <DpShark kind="meg" uid="m" x={960} y={560} scale={2.0} t={t} />
    </DpTankWindow>
    <Vig />
  </Cam>
);

/** 48.15 "A fifteen meter animal." ANIM+LABEL: the megalodon side-on, a dimension line draws along its whole length. PUSH_IN. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 48.15;
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpOcean t={t} tone="deep" floor />
      <DpShark kind="meg" uid="m" x={960} y={470} scale={1.55} t={t} />
      <DimLine x1={123} y1={860} x2={1735} y2={860} p={(t - ev(48.4, s0)) / 30} />
      <DpLabelChip x={960} y={970} text="15 METERS" t={t - ev(48.4, s0)} size={62} accent />
      <Vig />
    </Cam>
  );
};

/** 50.13 "Longer than a city bus. About as long as a semi truck trailer." ANIM+LABEL: a ghost city bus beside the megalodon, then a ghost semi trailer. PUSH_IN. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.13;
  const c1 = ev(51.02, s0);
  const c2 = ev(51.98, s0);
  const c3 = ev(53.2, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpOcean t={t} tone="mid" floor />
      <DpShark kind="meg" uid="m" x={960} y={460} scale={1.1} t={t} />
      {t < c2 ? <DpGhostCompare kind="bus" x={816} y={930} scale={1.5} tag="CITY BUS" t={t - c1} tagDy={80} /> : <DpGhostCompare kind="semi" x={1050} y={930} scale={1.9} tag="ABOUT A SEMI TRAILER" t={t - c3} tagDy={80} />}
      <Vig />
    </Cam>
  );
};

/** 54.60 "A tank can hold millions of gallons and still be shaped like a hallway." FOOT: a long dark aquarium tunnel. */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S16" want="Long dark aquarium tunnel or corridor with glass tanks along the walls (stand-in for a hallway)" search="aquarium tunnel corridor" t={t} len={len} />
);

/** 59.37 "And a shark that long needs room to turn around." ANIM: top down, a long narrow tank, the shark tries to turn and hits the walls (they flash orange). PUSH_IN. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const turn = Math.sin(t / 11) * (8 + clamp(t / 60) * 30);
  const hits = [28, 52, 74, 96, 116];
  const flash = (at: number) => Math.max(0, 1 - Math.abs(t - at) / 9) * (t >= at - 2 ? 1 : 0);
  const f = Math.max(...hits.map(flash));
  const wallSide = Math.floor(t / 22) % 3;
  const wall = (k: number) => (k === wallSide ? f : 0);
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <Dark c="#04080E" />
      {/* long narrow tank seen from above */}
      <rect x={200} y={400} width={1520} height={290} rx={10} fill="#0B2A44" stroke={DP.ink} strokeWidth={12} />
      <rect x={200} y={400} width={1520} height={290} rx={10} fill="url(#dpOcean-deep)" opacity={0.7} />
      <DpShark kind="meg" uid="m" x={920 + 8 * Math.sin(t / 15)} y={545} scale={0.78} rot={turn} t={t} />
      <rect x={188} y={394} width={1544} height={14} fill={DP.orange} opacity={wall(0)} />
      <rect x={188} y={682} width={1544} height={14} fill={DP.orange} opacity={wall(1)} />
      <rect x={1712} y={394} width={14} height={302} fill={DP.orange} opacity={wall(2)} />
      <Vig />
    </Cam>
  );
};

/** 62.82 "Nobody has tested this with a megalodon, of course, so" ANIM+LABEL: a dashed ghost megalodon in a tank, an empty checklist with a question mark. PUSH_IN. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 62.82;
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <Dark c="#050A11" />
      <DpTankWindow x={120} y={250} w={1060} h={560} t={t} tone="mid" id="p5s18">
        <DpShark kind="meg" uid="g" x={960} y={560} scale={1.3} t={t} ghost />
      </DpTankWindow>
      {/* an empty checklist with a big question mark */}
      <g>
        <rect x={1330} y={230} width={440} height={600} rx={20} fill={DP.chip} stroke={DP.white} strokeOpacity={0.8} strokeWidth={5} />
        {[0, 1, 2, 3].map((i) => (
          <g key={i}>
            <rect x={1380} y={300 + i * 110} width={54} height={54} rx={8} fill="none" stroke={DP.white} strokeWidth={5} strokeOpacity={0.8} />
            <line x1={1470} y1={327 + i * 110} x2={1720} y2={327 + i * 110} stroke={DP.white} strokeWidth={6} strokeOpacity={0.35} strokeDasharray="14 12" />
          </g>
        ))}
        <text x={1550} y={800} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={300} fill={DP.orange} opacity={0.9 * easeOut(clamp((t - 20) / 14))}>?</text>
      </g>
      <DpLabelChip x={650} y={150} tx={650} ty={410} text="MEGALODON" t={t - ev(64.41, s0)} size={52} />
      <Vig />
    </Cam>
  );
};

/** 65.79 "this part is reasoning, not a study." TEXT: the hedge card, last card of the part. PUSH_IN. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.79;
  const ats = [65.79, 66.02, 66.25, 66.48, 67.18, 67.36, 67.55].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <DpTextCard t={t} bg="black" lines={dpWords('THIS PART IS / *REASONING, NOT A STUDY.', ats)} size={150} />
    </Cam>
  );
};
