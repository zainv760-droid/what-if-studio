import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DPFONT, DpAmphipod, DpBeam, DpBubbles, DpDeepWater, DpFootageSlot, DpLabelChip, DpMarineSnow, DpOcean, DpPovFrame,
  DpSubmersible, DpTextCard, dpWords,
} from '../../engine/dp';
import { StillBigfin, stillPoint } from '../dp-bigfin-common/still';
import { camT, ChipSeq, ev } from './common';

// dp-bigfin-p01 (hook). Shot list: channels/danger-professor/parts/dp-bigfin-p01.md. One export per shot.
const SLUG = 'dp-bigfin-p01';

const Water: React.FC<{ depth: number; t: number; snow?: number }> = ({ depth, t, snow = 80 }) => (
  <g>
    <DpDeepWater depth={depth} />
    <DpMarineSnow t={t} n={snow} seed={9} fall={0.4} opacity={0.35} size={0.8} />
  </g>
);

/** Trench cross-section: two dark walls, V down to a floor at y = 960. */
const Trench: React.FC = () => (
  <g stroke="#1E5872" strokeWidth={8} strokeLinejoin="round">
    <path d="M -300 250 L 330 290 L 520 470 L 640 700 L 800 960 L 800 1400 L -300 1400 Z" fill="#08151F" />
    <path d="M 2220 250 L 1590 290 L 1400 470 L 1280 700 L 1120 960 L 1120 1400 L 2220 1400 Z" fill="#08151F" />
    <path d="M 800 960 L 1120 960 L 1120 1400 L 800 1400 Z" fill="#061019" />
  </g>
);

/** "Somewhere below you right now," : from the sunlit surface the camera plunges straight down. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp(t / len));
  return (
    <g>
      <DpDeepWater depth={lerp(0, 5000, k)} />
      <g transform={`translate(0 ${-k * 1500})`}>
        <rect x={-200} y={-200} width={2320} height={560} fill="#7FC4DD" />
        <path d={`M -100 360 ${Array.from({ length: 12 }, (_, i) => `q 90 ${i % 2 ? 26 : -26} 180 0`).join(' ')}`} fill="none" stroke="#E8F7FF" strokeWidth={10} />
      </g>
      <DpBubbles t={t * 5} n={60} rise={2} />
      <DpLabelChip x={960} y={880} text="BELOW YOU, RIGHT NOW" t={t - ev(1.17, 0.01)} size={52} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "there is a squid holding perfectly still." : the motif, far and small. */
export const S02: React.FC<ShotProps> = ({ t, len }) => <StillBigfin t={t} y={430} scale={0.42} cam={camT(t, len, 1, 1.22, 960, 500)} />;

/** "Its arms stick out sideways, then bend sharply downward," : hero pose, chips on the elbows. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.95;
  const l = stillPoint('elbowL');
  const r = stillPoint('elbowR');
  return (
    <g>
      <StillBigfin t={t} cam={camT(t, len, 1, 1.06, 960, 390)} />
      <ChipSeq
        t={t}
        chips={[
          { at: ev(5.71, s0), text: 'ARMS OUT SIDEWAYS', x: 430, y: 190, tx: l.x, ty: l.y },
          { at: ev(7.59, s0), text: 'THEN SHARPLY DOWN', x: 1490, y: 190, tx: r.x, ty: r.y, accent: true },
        ]}
      />
    </g>
  );
};

/** "like someone broke them and it never noticed." : PUSH_FAST onto the right elbow. */
export const S04: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(clamp(t / 18));
  const r = stillPoint('elbowR');
  const s = lerp(1.06, 2.5, k) + t * 0.002;
  return <StillBigfin t={t} cam={`translate(${lerp(r.x, 960, k)} ${lerp(r.y, 500, k)}) scale(${s}) translate(${-r.x} ${-r.y})`} />;
};

/** "Below those bends hang threads so long that the camera can't fit them all in the frame." : one long tilt down the threads, viewfinder corners. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.74;
  const k = easeInOut(clamp((t - 6) / (len - 16)));
  return (
    <g>
      <StillBigfin t={t} cam={`translate(0 ${-k * 760})`} />
      <g fill="none" stroke={DP.white} strokeWidth={7} strokeLinecap="round" opacity={clamp((t - ev(14.23, s0)) / 8)}>
        <path d="M 110 230 V 110 H 230 M 1690 110 H 1810 V 230 M 1810 850 V 970 H 1690 M 230 970 H 110 V 850" />
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(12.94, s0), text: 'THREADS', x: 440, y: 300, size: 46 },
          { at: ev(14.82, s0), text: "CAN'T FIT THEM ALL", x: 960, y: 900, size: 46, accent: true },
        ]}
      />
    </g>
  );
};

/** "It isn't chasing anything. It isn't hiding." : a small amphipod drifts past; the squid does nothing. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.38;
  return (
    <g>
      <StillBigfin t={t} scale={0.75} cam={camT(t, len, 1.04, 1)}>
        <DpAmphipod x={lerp(300, 1650, clamp(t / len))} y={700 + Math.sin(t / 14) * 24} scale={1.6} t={t} />
      </StillBigfin>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(17.79, s0), text: 'NOT CHASING', x: 430, y: 300, size: 46 },
          { at: ev(19.18, s0), text: 'NOT HIDING', x: 1490, y: 300, size: 46 },
        ]}
      />
    </g>
  );
};

/** "It is just waiting." : slow push on the head and eyes. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StillBigfin t={t} cam={camT(t, len, 1.7, 1.95, 960, 390, 0, 110)} />
    <DpLabelChip x={960} y={930} text="JUST WAITING" t={t - ev(20.94, 20.03)} size={56} accent />
  </g>
);

/** "We call it the bigfin squid." : TITLE CARD (only in p01). Title = PLAN proposal, owner confirm pending. */
export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StillBigfin t={t} dim={0.72} cam={camT(t, len, 1, 1.05)} />
    <DpTextCard
      t={t}
      bg="clear"
      y={560}
      lines={dpWords("THE SQUID WE CAN'T FIND / EVEN THOUGH WE'VE REACHED THE *BOTTOM", Array.from({ length: 11 }, (_, i) => 2 + i * 2))}
      size={96}
      sub="THE BIGFIN SQUID"
      subAt={ev(23.26, 22.27)}
    />
  </g>
);

/** "It has been filmed deeper than any other squid on Earth," FOOT. */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S09" want="Deep-sea ROV camera view in black water, marine snow in the lights (stand-in)" search="deep sea ROV footage" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="FILMED DEEPER THAN ANY OTHER SQUID" t={t - ev(25.37, 24.5)} size={46} />
  </g>
);

/** "more than six thousand meters down." DATA: cyan depth line runs down to 6000+ M. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - 2) / ev(29.11, 27.64)));
  const y = lerp(130, 850, k);
  return (
    <g>
      <Water depth={6000} t={t} />
      <g stroke={DP.cyan} strokeWidth={6} strokeLinecap="round">
        <line x1={260} y1={130} x2={1660} y2={130} strokeOpacity={0.5} />
        <line x1={560} y1={130} x2={560} y2={y} strokeDasharray="4 22" />
        <path d={`M 535 ${y - 30} L 560 ${y} L 585 ${y - 30}`} fill="none" />
      </g>
      <text x={262} y={100} fontFamily={DPFONT} fontWeight={700} fontSize={30} letterSpacing={6} fill={DP.white}>SURFACE</text>
      <DpSubmersible x={560} y={y + 60} scale={0.35} t={t} beam={0} />
      <g transform={`translate(1190 600) scale(${1 + 0.06 * clamp(t / len)})`} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} opacity={clamp((t - ev(28.24, 27.64)) / 6)}>
        <text fontSize={190} fill={DP.white}>6000 M</text>
        <text y={-190} fontSize={40} letterSpacing={10} fill={DP.yellow}>MORE THAN</text>
      </g>
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "And we have never collected a single adult." FOOT: specimen jars (stand-in, no fake squid). */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S11" want="Museum specimen jars on a shelf / marine collection, moody light (stand-in)" search="specimen jars museum collection" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="NEVER A SINGLE ADULT" t={t - ev(30.78, 30.23)} size={54} accent />
  </g>
);

/** "So you'd think the next step is obvious." FOOT. */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S12" want="Research ship deck at sea, crew preparing equipment" search="research vessel deck ocean" t={t} len={len} />
);

/** "Go to the deepest place on the planet, the Mariana Trench," ANIM: push down into the trench. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.21;
  return (
    <g>
      <Water depth={4000} t={t} />
      <g transform={camT(t, len, 1, 1.3, 960, 760)}>
        <Trench />
        <path d="M 960 180 V 900 M 930 860 L 960 910 L 990 860" fill="none" stroke={DP.yellow} strokeWidth={8} strokeDasharray="6 24" strokeLinecap="round" opacity={clamp((t - ev(35.85, s0)) / 8)} />
      </g>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(35.85, s0), text: 'DEEPEST PLACE ON THE PLANET', x: 960, y: 140, size: 44 },
          { at: ev(37.71, s0), text: 'MARIANA TRENCH', x: 960, y: 140, size: 60, accent: true },
        ]}
      />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "turn on the lights, and look for it." ANIM: the sub in the trench, lights on at "lights", beam searches. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 38.92;
  const on = clamp((t - ev(39.53, s0)) / 4);
  const sweep = Math.sin((t - ev(40.05, s0)) / 11) * 14 * clamp((t - ev(40.05, s0)) / 10);
  return (
    <g>
      <Water depth={11000} t={t} />
      <g transform={camT(t, len, 1.02, 1.12)}>
        <DpBeam x={750} y={600} angle={8 + sweep} len={1200} o={on * 2.2} />
        <DpSubmersible x={560} y={540} scale={1.2} t={t} lights={on} beam={0} />
      </g>
      <DpMarineSnow t={t} n={60} seed={31} opacity={0.5} glare={{ x: 750, y: 600, angle: 8 + sweep, len: 900, k: 0.5 * on }} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "People have been to the bottom of that trench. They made it back." FOOT: submersible recovery. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S15" want="Submersible or ROV being lifted out of the sea onto a ship (stand-in)" search="submersible recovery ship" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="THEY MADE IT BACK" t={t - ev(43.38, 41.11)} size={52} />
  </g>
);

/** "And they still can't tell you what's living across most of it." ANIM: PULL_OUT, one tiny lit patch on a long black floor. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.72;
  return (
    <g>
      <Water depth={11000} t={t} snow={50} />
      <g transform={camT(t, len, 2.4, 1, 420, 800)}>
        <path d="M -200 850 Q 300 800 700 860 T 1500 850 T 2200 870 V 1300 H -200 Z" fill="#07121B" stroke="#1E5872" strokeWidth={6} />
        <ellipse cx={420} cy={848} rx={170} ry={34} fill="#DCEBFF" opacity={0.3} />
        <DpBeam x={420} y={720} angle={90} len={135} spread={42} o={2.5} />
        <DpSubmersible x={420} y={690} scale={0.3} t={t} beam={0} />
      </g>
      {[760, 1120, 1450, 1720].map((x, i) => (
        <text key={x} x={x} y={770 + (i % 2) * 70} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={90} fill={DP.white} opacity={0.4 * clamp((t - ev(45.86, s0) - i * 5) / 8)}>?</text>
      ))}
      <DpLabelChip x={960} y={220} text="MOST OF IT: WHAT LIVES THERE?" t={t - ev(46.05, s0)} size={48} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "Because down there, the ocean doesn't care how advanced we are." FOOT: black heavy water. */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S17" want="Dark heavy ocean water, underwater, ominous, almost black" search="dark underwater ocean abyss" t={t} len={len} zoom={[1, 1.18]} />
);

/** "One crack, one snag, one wrong drop, and you don't return." ICON: three symbols on their words, then dip to black. */
export const S18: React.FC<ShotProps> = ({ t }) => {
  const s0 = 51.55;
  const items = [
    { at: ev(51.87, s0), label: 'ONE CRACK', x: 400, art: <path d="M -20 -130 L 14 -60 L -30 -10 L 20 40 L -8 128 M 14 -60 L 70 -84 M -30 -10 L -94 4 M 20 40 L 84 66" /> },
    { at: ev(52.8, s0), label: 'ONE SNAG', x: 960, art: <path d="M -130 -110 Q -20 -10 30 40 A 50 50 0 1 0 100 10 M -90 70 L 6 22" /> },
    { at: ev(54.21, s0), label: 'ONE WRONG DROP', x: 1520, art: <path d="M 0 -130 V 100 M -64 40 L 0 110 L 64 40 M -90 140 H 90" /> },
  ];
  const black = clamp((t - ev(55.75, s0)) / 10);
  return (
    <g>
      <Water depth={11000} t={t} snow={40} />
      {items.map((it) => {
        const k = easeOut(clamp((t - it.at + 8) / 8));
        return (
          <g key={it.label} transform={`translate(${it.x} 470) scale(${0.7 + 0.3 * k + t * 0.0006})`} opacity={k}>
            <circle r={190} fill={DP.chip} stroke={DP.white} strokeWidth={6} />
            <g fill="none" stroke={DP.orange} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">{it.art}</g>
            <text y={290} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={42} fill={DP.white}>{it.label}</text>
          </g>
        );
      })}
      <rect width={1920} height={1080} fill="#000" opacity={black} />
    </g>
  );
};

/** "The question isn't whether we can reach the trench." ANIM: the sub settles onto the trench floor. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.99;
  const k = easeInOut(clamp(t / ev(58.88, s0)));
  return (
    <g>
      <Water depth={11000} t={t} />
      <g transform={camT(t, len, 1, 1.12, 960, 800)}>
        <Trench />
        <DpSubmersible x={940} y={lerp(260, 875, k)} scale={0.55} t={t} beam={320} />
      </g>
      <DpLabelChip x={960} y={140} text="CAN WE REACH IT?" t={t - ev(58.26, s0)} size={52} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

/** "The question is why reaching it tells us almost nothing." TEXT. */
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(t, len, 1, 1.08)}>
    <DpTextCard
      t={t}
      bg="grid"
      lines={dpWords('WHY REACHING IT / TELLS US ALMOST *NOTHING', [60.26, 60.47, 60.83, 61.04, 61.35, 61.56, 61.92].map((s) => ev(s, 59.47)))}
      size={130}
    />
  </g>
);

/** "Let's take the trip." FOOT: sub launch. */
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S21" want="Submersible being lowered from a ship into the sea (stand-in)" search="submersible launch ocean" t={t} len={len} zoom={[1, 1.1]} />
);

/** "You're inside a small submersible, and the surface is about to become a memory." ANIM: POV window, the surface slides away above. */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 64.66;
  const k = easeInOut(clamp((t - 8) / (len - 8)));
  return (
    <g>
      <DpPovFrame t={t} kind="window">
        <DpOcean t={t} tone="surface" rays={k < 0.7} bubbles={0} vignette={false} />
        <rect x={-100} y={-100} width={2120} height={1280} fill="#010814" opacity={k * 0.85} />
        <g transform={`translate(0 ${-k * 620})`} opacity={1 - k * 0.6}>
          <rect x={-100} y={-300} width={2120} height={650} fill="#9AD8EC" />
          <path d={`M -100 350 ${Array.from({ length: 12 }, (_, i) => `q 90 ${i % 2 ? 24 : -24} 180 0`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={9} />
        </g>
        <circle cx={960} cy={lerp(330, 190, k)} r={lerp(330, 45, k)} fill="url(#dpGlowCyan)" opacity={lerp(0.7, 0.45, k)} />
        <DpBubbles t={t * 2} n={50} rise={1.8} />
      </DpPovFrame>
      <ChipSeq
        t={t}
        chips={[
          { at: ev(65.68, s0), text: 'INSIDE A SMALL SUBMERSIBLE', x: 960, y: 1000, size: 40 },
          { at: ev(66.87, s0), text: 'GOODBYE, SURFACE', x: 960, y: 1000, size: 40, accent: true },
        ]}
      />
    </g>
  );
};
