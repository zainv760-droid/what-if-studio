import React from 'react';
import { ShotProps } from '../../engine/episode';
import { backOut, clamp, easeInOut, easeOut } from '../../engine/anim';
import {
  DP, DpAquariumHallway, DpBus, DpDirector, DpFootageSlot, DpGhostCompare, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { Boss, Cam, Dark, DimLine, Dust, DpToothArt, GhostHand, Vig, ev } from './common';

// dp-megalodon-p02 (1:16-2:13): you are the director, the boss drops the tooth, the size. 18 shots, one per cut.
// Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.
// Look: channels/danger-professor/STYLE.md. Shot list: channels/danger-professor/parts/dp-megalodon-p02.md. Script words are never changed.

const SLUG = 'dp-megalodon-p02';

/** 0.43 "If you want the real answer, and not the movie version," FOOT: dark water, a fin cutting the surface. */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S01" want="Dark ocean at dusk, a shark fin cutting the surface, movie mood (modern stand-in)" search="shark fin dark water surface" t={t} len={len} />
);

/** 3.35 "you are in the right place." ANIM+LABEL: the tiny director walks into the aquarium hallway. */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 3.35;
  return (
    <g>
      <DpAquariumHallway t={t} push={t / len}>
        <DpShark kind="meg" uid="m" x={960} y={540} scale={0.7} t={t} opacity={0.4} />
      </DpAquariumHallway>
      <DpDirector x={520 + t * 4.4} y={1050} scale={0.95} t={t} pose="walk" />
      {t >= ev(4.26, s0) ? <DpLabelChip x={1360} y={250} text="THE RIGHT PLACE" t={t - ev(4.26, s0)} size={46} accent /> : null}
    </g>
  );
};

/** 5.65 "Let me explain your job." TEXT. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.65;
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpTextCard t={t} bg="black" lines={dpWords('LET ME EXPLAIN / YOUR *JOB.', [ev(5.65, s0), ev(5.86, s0), ev(6.07, s0), ev(6.4, s0), ev(6.61, s0)])} size={170} />
    </Cam>
  );
};

/** 7.46 "You just got hired as director of" ANIM+LABEL: one small person in front of a huge tank. PULL_OUT. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 7.46;
  const dir = ev(8.79, s0);
  return (
    <Cam t={t} len={len} from={1.45} to={1} cx={960} cy={780}>
      <Dark c="#060B12" />
      <DpTankWindow x={160} y={110} w={1600} h={640} t={t} tone="deep" id="s4">
        <DpShark kind="white" uid="w4" x={500 + t * 2.4} y={520} scale={0.35} t={t} />
      </DpTankWindow>
      <rect x={0} y={800} width={1920} height={280} fill="#0F1822" />
      <polygon points="800,750 1120,750 1300,1080 620,1080" fill="#CFEFFF" opacity={0.05} style={{ mixBlendMode: 'screen' }} />
      <DpDirector x={960} y={900} scale={1.05} t={t} pose="stand" />
      {t < dir ? <DpLabelChip x={640} y={560} tx={930} ty={700} text="YOU" t={t} /> : <DpLabelChip x={1290} y={560} tx={990} ty={700} text="DIRECTOR" t={t - dir} accent />}
      <Vig />
    </Cam>
  );
};

/** 9.32 "the biggest aquarium on Earth." FOOT+LABEL. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.32;
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S05" want="Giant aquarium hall, huge tank wall, visitors tiny in front of the glass, dark grade" search="giant aquarium tank wall visitors" t={t} len={len} zoom={[1.12, 1]} />
      <DpLabelChip x={960} y={880} text="BIGGEST AQUARIUM ON EARTH" t={t - ev(9.87, s0)} size={50} accent />
    </g>
  );
};

/** 11.98 "On your first morning, your boss drops a giant tooth on your desk and says," ANIM+LABEL: the boss's arm drops the tooth on the desk. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.98;
  const arm = easeOut(clamp((t - ev(13.1, s0)) / 12));
  const f0 = ev(13.69, s0);
  const f1 = ev(14.75, s0);
  const fall = clamp((t - f0) / (f1 - f0));
  const retract = easeInOut(clamp((t - f0 - 3) / 16));
  const armUp = (1 - arm) * 330 + retract * 330;
  const held = t < f0;
  const tx = held ? 1280 : 1280 + 40 * fall;
  const ty = held ? 190 - (1 - arm) * 330 : 190 + (700 - 190) * fall * fall;
  const rot = held ? 0 : 82 * easeOut(fall);
  const dt = t - f1;
  const shake = dt > 0 && dt < 16 ? Math.sin(dt * 1.7) * 10 * (1 - dt / 16) : 0;
  const landed = t >= f1;
  const c2 = ev(13.43, s0);
  const c3 = ev(14.44, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={1100} cy={620}>
      <g transform={`translate(0 ${shake})`}>
        <Dark c="#080E15" />
        <rect x={0} y={780} width={1920} height={300} fill="#0E151E" />
        <rect x={140} y={110} width={380} height={440} rx={10} fill="#C9D8E2" stroke={DP.ink} strokeWidth={10} />
        <path d="M 330 110 V 550 M 140 330 H 520" stroke={DP.ink} strokeWidth={8} />
        <polygon points="140,550 520,550 900,1000 380,1000" fill="#FFE9B8" opacity={0.08} style={{ mixBlendMode: 'screen' }} />
        <Dust t={t} />
        <DpDirector x={640} y={830} scale={1.22} t={t} pose={landed ? 'look' : 'stand'} />
        <polygon points="360,730 1760,730 1860,790 260,790" fill="#3A2F27" stroke={DP.ink} strokeWidth={9} strokeLinejoin="round" />
        <rect x={300} y={790} width={1520} height={290} fill="#2B231E" stroke={DP.ink} strokeWidth={9} />
        {/* the boss: only a sleeve and a hand ever reach the frame */}
        <g transform={`translate(1280 ${-armUp})`} strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={9}>
          <rect x={-46} y={-200} width={92} height={330} rx={30} fill="#1B2638" />
          <rect x={-52} y={120} width={104} height={28} rx={8} fill="#E8EEF1" strokeWidth={6} />
          <rect x={-34} y={140} width={68} height={56} rx={22} fill={DP.skin} />
        </g>
        <DpToothArt x={tx} y={ty} s={0.55} rot={rot} />
        {t >= ev(12.39, s0) && t < c2 ? <DpLabelChip x={420} y={640} text="FIRST MORNING" t={t - ev(12.39, s0)} size={44} /> : null}
        {t >= c2 && t < c3 ? <DpLabelChip x={1560} y={190} tx={1330} ty={90} text="YOUR BOSS" t={t - c2} size={44} /> : null}
        {t >= c3 ? <DpLabelChip x={1290} y={470} tx={1290} ty={640} text="A GIANT TOOTH" t={t - c3} size={44} accent /> : null}
        <Vig />
      </g>
    </Cam>
  );
};

/** 16.43 "we want a megalodon." TEXT: the boss's line. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 16.43;
  return (
    <Cam t={t} len={len} from={1} to={1.22}>
      <DpTextCard t={t} bg="black" lines={dpWords('WE WANT A / *MEGALODON.', [ev(16.43, s0), ev(16.66, s0), ev(16.9, s0), ev(17.21, s0)])} size={200} />
    </Cam>
  );
};

/** 18.78 "Let us look at that tooth." FOOT: macro of a fossil tooth. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S08" want="Large fossil shark tooth macro close-up, slowly turning, dark background (modern stand-in)" search="fossil shark tooth macro" t={t} len={len} zoom={[1, 1.16]} />
);

const Desk: React.FC = () => (
  <g>
    <rect x={0} y={800} width={1920} height={280} fill="#241C17" />
    <rect x={0} y={796} width={1920} height={10} fill="#3A2F27" />
  </g>
);

/** 20.57 "Megalodon means big tooth, and this one earns the name." ANIM+LABEL: the tooth, big. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 20.57;
  const c2 = ev(21.93, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={620}>
      <Dark c="#070C13" />
      <polygon points="700,0 1220,0 1500,800 420,800" fill="#FFE9B8" opacity={0.07} style={{ mixBlendMode: 'screen' }} />
      <Desk />
      <Dust t={t} n={34} />
      <DpToothArt x={960} y={660} s={1.9} rot={-10 + Math.sin(t / 40) * 1.2} />
      {t < c2 ? <DpLabelChip x={520} y={250} tx={850} ty={420} text="MEGALODON" t={t - ev(20.57, s0)} /> : <DpLabelChip x={1440} y={250} tx={1080} ty={380} text="BIG TOOTH" t={t - c2} accent />}
      <Vig />
    </Cam>
  );
};

/** 25.12 "The biggest teeth reached about seven inches," ANIM+LABEL: a dimension line down the tooth. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.12;
  const c2 = ev(26.82, s0);
  const p = clamp((t - ev(26.02, s0)) / (ev(27.1, s0) - ev(26.02, s0)));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={900} cy={540}>
      <Dark c="#070C13" />
      <Desk />
      <Dust t={t} />
      <DpToothArt x={800} y={640} s={1.5} rot={-4} />
      <DimLine x1={1170} y1={200} x2={1170} y2={780} p={p} />
      {t >= ev(25.37, s0) && t < c2 ? <DpLabelChip x={800} y={920} text="THE BIGGEST TEETH" t={t - ev(25.37, s0)} size={46} /> : null}
      {t >= c2 ? <DpLabelChip x={1500} y={490} text="ABOUT 7 INCHES" t={t - c2} size={50} accent /> : null}
      <Vig />
    </Cam>
  );
};

/** 27.88 "close to the length of your hand." ANIM+LABEL: the tooth beside a ghost hand of the same length. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 27.88;
  const k = easeOut(clamp((t - ev(28.48, s0)) / 14));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={920} cy={620}>
      <Dark c="#070C13" />
      <Desk />
      <Dust t={t} />
      <DpToothArt x={640} y={742} s={1} rot={0} />
      <line x1={520} y1={442} x2={1340} y2={442} stroke="#fff" strokeOpacity={0.35 * k} strokeWidth={4} strokeDasharray="14 12" />
      <GhostHand x={1180} y={840} s={1.18} opacity={k} />
      {t >= ev(28.89, s0) ? <DpLabelChip x={1180} y={940} text="YOUR HAND" t={t - ev(28.89, s0)} size={46} accent /> : null}
      <Vig />
    </Cam>
  );
};

/** 30.03 "Scientists think the shark lived from roughly twenty three million years ago" FOOT+LABEL. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 30.03;
  const c2 = ev(32.01, s0);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S12" want="Natural history museum hall with old fossil skeletons and shark jaw displays, dark moody grade" search="natural history museum fossil hall" t={t} len={len} />
      {t < c2 ? <DpLabelChip x={420} y={130} text="SCIENTISTS THINK" t={t} size={46} /> : <DpLabelChip x={960} y={890} text="ROUGHLY 23 MILLION YEARS AGO" t={t - c2} size={50} accent />}
    </g>
  );
};

/** 33.18 "until about three and a half million years ago." DATA: the timeline bar from 23 to 3.5 million years ago. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.18;
  const axis = easeOut(clamp(t / 18));
  const c2 = ev(34.5, s0);
  const p = easeInOut(clamp((t - ev(33.54, s0)) / (ev(35.2, s0) - ev(33.54, s0))));
  const xl = 480;
  const xr = 1180;
  const head = xl + (xr - xl) * p;
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <Dark c="#050A12" />
      <g stroke={DP.cyan} fill="none" strokeLinecap="round">
        <line x1={200} y1={560} x2={200 + 1520 * axis} y2={560} strokeWidth={6} strokeOpacity={0.8} />
        {[xl, xr, 1720].map((x, i) => (
          <line key={i} x1={x} y1={520} x2={x} y2={600} strokeWidth={6} strokeOpacity={axis > 0.95 ? 0.9 : 0} />
        ))}
        <line x1={xl} y1={560} x2={head} y2={560} stroke={DP.cyan} strokeWidth={30} strokeOpacity={0.85} />
      </g>
      <circle cx={xl} cy={560} r={16} fill={DP.orange} stroke={DP.ink} strokeWidth={6} />
      {t >= c2 - 4 ? <circle cx={xr} cy={560} r={16} fill={DP.orange} stroke={DP.ink} strokeWidth={6} /> : null}
      <DpShark kind="meg" uid="tl" x={head} y={450} scale={0.14} t={t} />
      {t < c2 ? <DpLabelChip x={xl} y={340} tx={xl} ty={545} text="ROUGHLY 23 MILLION YEARS AGO" t={t} size={42} /> : <DpLabelChip x={xr} y={740} tx={xr} ty={575} text="ABOUT 3.5 MILLION YEARS AGO" t={t - c2} size={42} accent />}
      <Vig />
    </Cam>
  );
};

/** 37.24 "Now the size." TEXT. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 37.24;
  return (
    <Cam t={t} len={len} from={1} to={1.12}>
      <DpTextCard t={t} bg="black" lines={dpWords('NOW THE *SIZE.', [ev(37.24, s0), ev(37.58, s0), ev(37.92, s0)])} size={260} />
    </Cam>
  );
};

/** 38.88 "Scientists estimate it was around fifteen meters long, about fifty feet." ANIM+LABEL: the megalodon full length with a dimension line. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 38.88;
  const sc = 0.82;
  const c2 = ev(40.92, s0);
  const p = clamp((t - ev(40.5, s0)) / (ev(42.2, s0) - ev(40.5, s0)));
  const fifty = ev(42.77, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.1} dx={-90}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={960} y={470} scale={sc} t={t} />
      <DimLine x1={960 + 500 * sc} y1={790} x2={960 - 540 * sc} y2={790} p={p} />
      {t < c2 ? <DpLabelChip x={960} y={180} text="SCIENTISTS ESTIMATE" t={t} size={46} /> : <DpLabelChip x={950} y={900} text="ABOUT 15 METERS" sub={t >= fifty ? 'ABOUT 50 FEET' : undefined} t={t - c2} size={56} accent />}
    </Cam>
  );
};

/** 44.00 "That is as long as a big semi truck trailer." FOOT+LABEL. */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S16" want="Big semi truck with a long trailer driving on a highway, side-on, dark teal grade" search="semi truck trailer highway" t={t} len={len} />
    <DpLabelChip x={960} y={890} text="A BIG SEMI TRUCK TRAILER" t={t - ev(45.46, 44.0)} size={50} accent />
  </g>
);

/** 47.32 "Park a city bus next to it, and the bus looks short." ANIM+LABEL: a ghost city bus beside the megalodon. PULL_OUT. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.32;
  const c1 = ev(47.7, s0);
  const short = ev(49.88, s0);
  return (
    <Cam t={t} len={len} from={1.12} to={1} cx={960} cy={560}>
      <DpOcean t={t} tone="mid" floor />
      <DpShark kind="meg" uid="m" x={960} y={380} scale={1.1} t={t} />
      <DpGhostCompare kind="bus" x={816} y={930} scale={1.5} tag={t < short ? 'CITY BUS' : 'THE BUS LOOKS SHORT'} t={t - c1} tagDy={80} />
    </Cam>
  );
};

/** 51.01 "The weight is estimated in the tens of tons, about like a few buses together." ANIM+LABEL: three ghost buses beside the megalodon. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.01;
  const c2 = ev(53.15, s0);
  const c3 = ev(54.25, s0);
  const bus = (i: number, sec: number) => easeOut(clamp((t - ev(sec, s0)) / 12));
  return (
    <Cam t={t} len={len} from={1} to={1.08} dx={-40}>
      <DpOcean t={t} tone="mid" floor />
      <DpShark kind="meg" uid="m" x={960} y={400} scale={0.62} t={t} />
      {[[560, 54.97], [960, 55.17], [1360, 55.49]].map(([bx, sec], i) => (
        <g key={i} opacity={bus(i, sec)}>
          <DpBus x={bx} y={930} scale={0.62} ghost />
        </g>
      ))}
      {t < c2 ? <DpLabelChip x={960} y={150} text="WEIGHT: ESTIMATED" t={t - ev(51.27, s0)} size={48} /> : null}
      {t >= c2 && t < c3 ? <DpLabelChip x={960} y={150} text="TENS OF TONS" t={t - c2} size={56} accent /> : null}
      {t >= c3 ? <DpLabelChip x={960} y={150} text="ABOUT A FEW BUSES TOGETHER" t={t - c3} size={46} /> : null}
    </Cam>
  );
};
