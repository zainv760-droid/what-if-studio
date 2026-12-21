import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import {
  DP, DPFONT, DpDeepsea, DpFootageSlot, DpLabelChip, DpPovFrame, DpTextCard, dpWords, DpTrieste,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { foot, Vig, Water } from '../dp-bigfin-p05/common';

// dp-bigfin-p06 (landing, half century gap, 2012, 2019). Shot list: channels/danger-professor/parts/dp-bigfin-p06.md.
const SLUG = 'dp-bigfin-p06';

const Floor: React.FC<{ y?: number; c?: string }> = ({ y = 900, c = '#2A3038' }) => (
  <path d={`M -300 ${y + 20} L 500 ${y} L 1200 ${y + 14} L 2220 ${y - 6} V 1400 H -300 Z`} fill={c} stroke={DP.ink} strokeWidth={10} />
);
/** brown sediment puffs from the floor; k 0..1 = how much of the view is filled */
const Silt: React.FC<{ t: number; k: number; y?: number }> = ({ t, k, y = 900 }) => (
  <g filter="url(#dpSoft)">
    {Array.from({ length: 70 }, (_, i) => {
      const x = rnd(81, i) * 2200 - 140 + Math.sin(t / 40 + i) * 40;
      const cy = y - rnd(82, i) * 900 * k + Math.cos(t / 50 + i) * 30;
      return <circle key={i} cx={x} cy={cy} r={(60 + rnd(83, i) * 130) * (0.4 + 0.6 * k)} fill={i % 3 ? '#6B4F32' : '#8A6A45'} opacity={clamp(k * 1.4) * 0.6} />;
    })}
  </g>
);

/** "When they finally touched the bottom of Challenger Deep," */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} fall={-4} />
    <g transform={camT(t, len, 1, 1.1, 960, 700)}>
      <Floor />
      <DpTrieste x={960} y={lerp(300, 680, easeOut(clamp(t / Math.max(1, len - 8))))} scale={0.95} t={t} />
    </g>
    <DpLabelChip x={960} y={150} text="CHALLENGER DEEP" t={t - ev(1.91, 0.07)} size={56} />
    <Vig />
  </g>
);

const Window: React.FC<{ t: number; k: number }> = ({ t, k }) => (
  <DpPovFrame t={t} kind="window">
    <Water t={t} />
    <Floor y={820} />
    <rect x={-100} y={-100} width={2120} height={1280} fill="#5A4129" opacity={0.85 * k} />
    <Silt t={t} k={k} />
  </DpPovFrame>
);

/** "the landing threw up so much loose sediment that the view outside turned into thick brown soup." */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(t, len, 1, 1.06)}><Window t={t} k={easeInOut(clamp((t - ev(3.41, 2.82)) / (ev(6.9, 2.82) - ev(3.41, 2.82))))} /></g>
    <DpLabelChip x={960} y={990} text="THICK BROWN SOUP" t={t - ev(6.9, 2.82)} size={48} accent />
  </g>
);

/** "They stayed for around twenty minutes, staring out into cloudiness," */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(t, len, 1.06, 1.14)}><Window t={t} k={1} /></g>
    {t >= ev(8.94, 8.48) ? (
      <g transform="translate(960 440)" stroke={DP.white} strokeWidth={14} fill="none" strokeLinecap="round">
        <circle r={150} fill="#000" fillOpacity={0.55} />
        <path d="M 0 -150 V -190 M -35 -195 H 35" />
        <path d="M 0 0 V -105" stroke={DP.orange} transform={`rotate(${clamp((t - ev(8.94, 8.48)) / 80) * 120})`} />
      </g>
    ) : null}
    <DpLabelChip x={960} y={720} text="AROUND 20 MIN" t={t - ev(9.18, 8.48)} size={60} />
  </g>
);

/** "and then dropped their weights to float back up." */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeIn(clamp((t - ev(13.09, 12.12)) / Math.max(1, len - ev(13.09, 12.12))));
  return (
    <g>
      <Water t={t} fall={up * 6} />
      <g transform={camT(t, len, 1, 1.06, 960, 700)}>
        <Floor />
        <Silt t={t} k={0.3} y={960} />
        <DpTrieste x={960} y={lerp(680, 250, up)} scale={0.95} t={t} drop={clamp((t - ev(12.46, 12.12)) / 40)} />
      </g>
      <Vig />
    </g>
  );
};

/** "Humanity's first visit to the deepest place on Earth," */
export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S05" want="Cloud of mud stirred up on a deep seafloor" search="deep seafloor sediment cloud ROV" t={t} len={len} />
    <DpLabelChip x={960} y={780} text="FIRST VISIT" sub="DEEPEST PLACE ON EARTH" t={t - ev(15.44, 14.68)} size={60} />
  </g>
);

/** "and the weather was bad." */
export const S06: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('AND THE WEATHER / WAS *BAD.', [17.71, 17.86, 18.0, 18.24, 18.39].map((s) => ev(s, 17.71)))} size={140} />
);

/** "Then, for more than half a century, no human went back." Timeline with an empty gap. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - ev(20.05, 19.84)) / 45));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1.04, 1.1)} fontFamily={DPFONT} fontWeight={900} textAnchor="middle">
        <path d="M 360 540 H 1560" stroke="#fff" strokeOpacity={0.2} strokeWidth={10} />
        <path d={`M 360 540 H ${360 + 1200 * k}`} stroke={DP.cyan} strokeWidth={10} strokeDasharray="4 26" strokeLinecap="round" />
        <circle cx={360} cy={540} r={30} fill={DP.orange} stroke={DP.ink} strokeWidth={8} />
        <text x={360} y={450} fontSize={70} fill={DP.white}>1960</text>
        <circle cx={360 + 1200 * k} cy={540} r={18} fill={DP.white} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(20.48, 19.84), text: 'MORE THAN HALF A CENTURY', x: 960, y: 760, size: 52 },
        { at: ev(21.62, 19.84), text: 'NO HUMAN WENT BACK', x: 960, y: 760, size: 58, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "In 2012, the film director James Cameron went down alone" */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S08" want="Research ship on the open ocean (stand-in)" search="research vessel open ocean" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(23.75, 23.5), text: '2012', x: 960, y: 880, size: 90, accent: true },
      { at: ev(25.65, 23.5), text: 'JAMES CAMERON', sub: 'FILM DIRECTOR', x: 960, y: 860, size: 58 },
    ]} />
  </g>
);

/** "in a bright green vertical craft called Deepsea Challenger." */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.4, 1)}><DpDeepsea x={960} y={530} scale={1.35} t={t} /></g>
    <DpLabelChip x={460} y={540} tx={880} ty={540} text="DEEPSEA CHALLENGER" t={t - ev(29.27, 27.26)} size={44} accent />
    <Vig />
  </g>
);

/** "He broke the silence, made it to the bottom," */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} fall={-4} />
    <g transform={camT(t, len, 1, 1.08, 960, 750)}>
      <Floor y={930} />
      <DpDeepsea x={960} y={lerp(150, 690, easeInOut(clamp(t / Math.max(1, len - 4))))} scale={0.8} t={t} />
    </g>
    <Vig />
  </g>
);

/** "and found a flat, pale, almost empty landscape stretching out into the dark." One long pull out. */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.5, 1, 700, 700)}>
      <path d="M -300 640 H 2220 V 1400 H -300 Z" fill="#A9ADA6" stroke={DP.ink} strokeWidth={10} />
      {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={rnd(91, i) * 1920} cy={670 + rnd(92, i) ** 2 * 380} rx={14 + rnd(93, i) * 26} ry={4} fill="#858A84" />)}
      <linearGradient id="dpP6Dark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#01040A" />
        <stop offset="1" stopColor="#01040A" stopOpacity={0} />
      </linearGradient>
      <rect x={-300} y={636} width={2520} height={320} fill="url(#dpP6Dark)" />
      <DpDeepsea x={560} y={680} scale={0.55} t={t} />
    </g>
    <ChipSeq t={t} chips={[
      { at: ev(34.76, 33.93), text: 'FLAT', x: 1300, y: 250, size: 60 },
      { at: ev(35.35, 33.93), text: 'PALE', x: 1300, y: 250, size: 60 },
      { at: ev(36.1, 33.93), text: 'ALMOST EMPTY', x: 1300, y: 250, size: 56, accent: true },
    ]} />
    <Vig />
  </g>
);

/** "A leak in his hydraulic system cut his planned exploration short," */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.18)}><DpDeepsea x={960} y={540} scale={1.4} t={t} leak={clamp((t - ev(40.53, 40.28)) / 12)} /></g>
    <ChipSeq t={t} chips={[
      { at: ev(41.29, 40.28), text: 'HYDRAULIC LEAK', x: 430, y: 420, tx: 790, ty: 680, size: 50, accent: true },
      { at: ev(43.26, 40.28), text: 'DIVE CUT SHORT', x: 430, y: 420, size: 50 },
    ]} />
    <Vig />
  </g>
);

/** "and once again, the trench only gave up a quick look." */
export const S13: React.FC<ShotProps> = ({ t }) => (
  <DpTextCard t={t} lines={dpWords('THE TRENCH / ONLY GAVE UP / A *QUICK *LOOK', [45.22, 45.47, 45.72, 46.12, 46.37, 46.62, 46.98, 47.23].map((s) => ev(s, 44.35)))} size={120} />
);

/** "Starting in 2019, the explorer Victor Vescovo began making repeated dives" */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S14" want="Submersible launched from a ship (stand-in)" search="submersible launch ship crane" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(48.96, 48.28), text: '2019', x: 960, y: 880, size: 90, accent: true },
      { at: ev(50.65, 48.28), text: 'VICTOR VESCOVO', sub: 'EXPLORER', x: 960, y: 860, size: 58 },
    ]} />
  </g>
);

/** "in a far more modern titanium sub called Limiting Factor," */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.15)}><DpDeepsea kind="limiting" x={960} y={540} scale={1.4} t={t} /></g>
    <ChipSeq t={t} chips={[
      { at: ev(54.63, 53.32), text: 'TITANIUM SUB', x: 420, y: 250, size: 50 },
      { at: ev(55.76, 53.32), text: 'LIMITING FACTOR', x: 420, y: 250, size: 56, accent: true },
    ]} />
    <Vig />
  </g>
);

const DIVES = [620, 960, 1300];
/** "mapping parts of the trench and proving we could return more than once." */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.84;
  const map = clamp(t / Math.max(1, ev(58.13, s0) + 20));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.08, 960, 640)}>
        <path d="M -200 420 H 300 L 620 800 L 960 900 L 1300 820 L 1620 420 H 2120 V 1300 H -200 Z" fill="#1B232B" stroke={DP.ink} strokeWidth={12} />
        <path d="M 300 420 L 620 800 L 960 900 L 1300 820 L 1620 420" fill="none" stroke={DP.cyan} strokeWidth={10} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - map} />
        {DIVES.map((x, i) => {
          const k = easeInOut(clamp((t - ev(58.69, s0) - i * 16) / 24));
          const y = lerp(160, [730, 830, 750][i], k);
          return (
            <g key={x} opacity={clamp((t - ev(58.69, s0) - i * 16) / 6)}>
              <path d={`M ${x} 140 V ${y - 60}`} stroke={DP.yellow} strokeWidth={6} strokeDasharray="6 18" strokeLinecap="round" />
              <DpDeepsea kind="limiting" x={x} y={y} scale={0.25} t={t} lights={0} />
            </g>
          );
        })}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(56.84, s0), text: 'MAPPING THE TRENCH', x: 960, y: 990, size: 46 },
        { at: ev(60.17, s0), text: 'MORE THAN ONCE', x: 960, y: 990, size: 52, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S17 = foot(SLUG, 'S17', 'Submersible coming back aboard at sea (stand-in)', 'submersible recovery ship deck');
