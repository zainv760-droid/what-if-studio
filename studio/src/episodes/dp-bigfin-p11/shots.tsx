import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import { DP, DpBigfin, DpFootageSlot, DpMarineSnow, DpPovFrame, DpSquid, DpSubmersible, DpTextCard, dpWords } from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';
import { StillBigfin, stillPoint } from '../dp-bigfin-common/still';

// dp-bigfin-p11 (Shell rig 2007, size, 1988, why that shape). Shot list: channels/danger-professor/parts/dp-bigfin-p11.md.
const SLUG = 'dp-bigfin-p11';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />;

/** drill pipes + cross braces (the site's underwater hardware) */
const Pipes: React.FC<{ x: number }> = ({ x }) => (
  <g stroke={DP.ink} strokeLinecap="round">
    {[0, 260].map((dx) => (
      <g key={dx}>
        <line x1={x + dx} y1={-900} x2={x + dx} y2={2000} strokeWidth={70} />
        <line x1={x + dx} y1={-900} x2={x + dx} y2={2000} strokeWidth={48} stroke="#3D4C5C" />
      </g>
    ))}
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i}>
        <line x1={x} y1={-500 + i * 340} x2={x + 260} y2={-330 + i * 340} strokeWidth={30} />
        <line x1={x} y1={-500 + i * 340} x2={x + 260} y2={-330 + i * 340} strokeWidth={16} stroke="#33414F" />
      </g>
    ))}
  </g>
);

export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S01" want="Offshore oil drilling rig at sea, moody (stand-in)" search="offshore oil rig ocean" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(0.7, 0.43), text: 'NOVEMBER 2007', x: 960, y: 880, size: 72, accent: true },
      { at: ev(4.35, 0.43), text: 'SHELL OIL DRILLING SITE', x: 960, y: 880, size: 58 },
      { at: ev(5.72, 0.43), text: 'GULF OF MEXICO', x: 960, y: 880, size: 66 },
    ]} />
  </g>
);

/** one move: the camera goes down its cable beside the pipes, the water turns black */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp(t / len));
  return (
    <g>
      <Water t={t} depth={lerp(400, 3000, k)} fall={-5} />
      <g transform={`translate(0 ${-700 * k})`}><Pipes x={1350} /></g>
      <line x1={760} y1={-20} x2={760} y2={lerp(330, 560, k)} stroke="#7FB8CC" strokeWidth={6} />
      <g transform={`translate(760 ${lerp(330, 560, k)})`} stroke={DP.ink} strokeWidth={9}>
        <rect x={-90} y={0} width={180} height={110} rx={20} fill="#C9A23A" />
        <circle cx={50} cy={55} r={34} fill="#0D2233" />
        <circle cx={-45} cy={55} r={18} fill="#EAF6FF" />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(7.64, 6.7), text: 'ROUGHLY 2.5 KM DOWN', x: 620, y: 880, size: 62, accent: true }]} />
      <Vig />
    </g>
  );
};

/** through the camera: the pipes stand still, the bigfin drifts slowly past (drawing, not footage) */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpPovFrame t={t} kind="window">
      <Water t={t} depth={3000} />
      <Pipes x={1380} />
      <StillBigfin t={t} water={false} vignette={false} snow={false} x={760} y={420} scale={0.55} cam={`translate(${lerp(-230, 230, clamp(t / len))} 0)`} />
    </DpPovFrame>
    <ChipSeq t={t} chips={[{ at: ev(9.54, 9.12), text: 'ONE, DRIFTING PAST', x: 960, y: 1010, size: 50, accent: true }]} />
  </g>
);

export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S04" want="Person watching a video on a phone in a dark room" search="watching phone video dark room" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(14.27, 14.07), text: 'THE CLIP SPREAD', x: 960, y: 880, size: 66 },
      { at: ev(16.02, 14.07), text: 'DIDN’T LOOK REAL', x: 960, y: 880, size: 66, accent: true },
    ]} />
  </g>
);

export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.5;
  const cg = ev(23.5, s0);
  const flick = t >= cg && Math.floor((t - cg) / 4) % 3 !== 2 && t < cg + 40;
  const s = 0.85;
  const eL = stillPoint('elbowL', 960, 390, s);
  const eR = stillPoint('elbowR', 960, 390, s);
  return (
    <g>
      <StillBigfin t={t} scale={s} cam={camT(t, len, 1, 1.08, 960, 450)}>
        {flick ? <DpBigfin x={978} y={390} scale={s} t={t} ghost drift={0.7} opacity={0.8} /> : null}
      </StillBigfin>
      <ChipSeq t={t} chips={[
        { at: ev(18.89, s0), text: 'THE ELBOWS', x: 1600, y: 180, tx: eR.x + 12, ty: eR.y, size: 54 },
        { at: ev(19.58, s0), text: 'THE HANGING THREADS', x: 330, y: 760, tx: eL.x - 14, ty: 720, size: 48 },
        { at: ev(20.9, s0), text: 'THE STILLNESS', x: 330, y: 180, size: 58 },
        { at: ev(23.5, s0), text: 'COMPUTER GRAPHICS?', x: 960, y: 960, size: 58, accent: true },
      ]} />
    </g>
  );
};

/** full length with a measuring bracket */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.36;
  const s = 0.56;
  const hy = 340;
  const top = hy - 330 * s;
  const bot = hy + 1100 * s;
  const g = easeInOut(clamp((t - ev(28.05, s0)) / 60));
  return (
    <g>
      <StillBigfin t={t} x={760} y={hy} scale={s} cam={camT(t, len, 1.1, 1, 960, 540)}>
        <g stroke={DP.cyan} strokeWidth={6} strokeLinecap="round" opacity={g > 0 ? 1 : 0}>
          <line x1={1080} y1={top} x2={1080} y2={lerp(top, bot, g)} />
          <line x1={1050} y1={top} x2={1110} y2={top} />
          <line x1={1050} y1={lerp(top, bot, g)} x2={1110} y2={lerp(top, bot, g)} />
        </g>
      </StillBigfin>
      <ChipSeq t={t} chips={[
        { at: ev(27.68, s0), text: 'LARGEST OBSERVED', x: 1470, y: 520, size: 52 },
        { at: ev(29.49, s0), text: 'ESTIMATED', x: 1470, y: 520, size: 62 },
        { at: ev(30.39, s0), text: 'UP TO 6–7 METERS', sub: 'ESTIMATED', x: 1470, y: 520, size: 60, accent: true },
      ]} />
    </g>
  );
};

export const S07: React.FC<ShotProps> = ({ t }) => card(t, 33.03, 'AND THE *WILDEST PART?', [33.03, 33.2, 33.36, 33.62], 130);

export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S08" want="Old research ship at sea, black-and-white archive style (stand-in)" search="vintage black white research ship" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(34.83, 34.48), text: 'EARLIER SIGHTINGS', x: 960, y: 880, size: 62 },
      { at: ev(37.25, 34.48), text: '1988', x: 960, y: 880, size: 100, accent: true },
    ]} />
  </g>
);

/** sub light finds it (1988); then the 2007 one beside it: the same pose */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 38.09;
  const k = easeInOut(clamp((t - ev(41.62, s0)) / 30));
  return (
    <g>
      <Water t={t} depth={3000} />
      <g transform={camT(t, len, 1, 1.06)}>
        <g opacity={1 - k}>
          <DpSubmersible x={lerp(200, 330, clamp(t / 90))} y={430} t={t} scale={1} beam={900} />
        </g>
        <DpBigfin x={lerp(1350, 540, k)} y={420} scale={0.55} t={t} dim={0.7 * (1 - easeOut(clamp((t - ev(39.6, s0)) / 30)))} drift={0.5} />
        <g opacity={k}><DpBigfin x={1380} y={420} scale={0.55} t={t} drift={0.5} uid="b" /></g>
      </g>
      {k > 0.9 ? (
        <g>
          <DpLabelPair />
        </g>
      ) : null}
      <ChipSeq t={t} chips={[
        { at: ev(38.61, s0), text: 'FRENCH SUBMERSIBLE', x: 960, y: 140, size: 56 },
        { at: ev(40.53, s0), text: 'OFF NORTHERN BRAZIL', x: 960, y: 140, size: 56 },
        { at: ev(42.55, s0), text: 'SAME HAUNTING POSTURE', x: 960, y: 140, size: 58, accent: true },
      ]} />
      <Vig />
    </g>
  );
};
const DpLabelPair: React.FC = () => (
  <g fontFamily="Montserrat" fontWeight={900} fontSize={64} textAnchor="middle" fill={DP.white}>
    <text x={540} y={1010}>1988</text>
    <text x={1380} y={1010}>2007</text>
  </g>
);

export const S10: React.FC<ShotProps> = ({ t }) =>
  card(t, 45.08, 'WHY WOULD AN ANIMAL / BE SHAPED LIKE *THAT?', [45.08, 45.23, 45.39, 45.55, 45.9, 46.06, 46.31, 46.47], 120);

export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const fill = easeOut(clamp((t - ev(48.89, 47.65)) / 20));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.12, 960, 480)} stroke={DP.ink} strokeWidth={14} strokeLinejoin="round">
        <rect x={760} y={340} width={380} height={220} rx={30} fill="#1A2838" />
        <rect x={1140} y={400} width={44} height={100} rx={10} fill="#1A2838" />
        {[0, 1, 2].map((i) => <rect key={i} x={790 + i * 113} y={370} width={94} height={160} rx={12} fill={DP.orange} opacity={clamp(fill * 3 - i) * 0.95 + 0.08} strokeWidth={6} />)}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(47.84, 47.65), text: 'THE LEADING IDEA', x: 960, y: 760, size: 62 },
        { at: ev(48.89, 47.65), text: 'LEADING IDEA: ENERGY', x: 960, y: 760, size: 70, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S12" want="Sparse marine snow in black deep water" search="marine snow deep sea dark" t={t} len={len} />
    <ChipSeq t={t} chips={[{ at: ev(51.61, 50.23), text: 'FOOD IS SCARCE', x: 960, y: 880, size: 70, accent: true }]} />
  </g>
);

/** a dart squid chases one crumb of prey; the energy bar drains */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / len);
  return (
    <g>
      <Water t={t} />
      <DpSquid x={lerp(250, 1150, easeOut(k))} y={560} t={t * 2} scale={0.9} />
      <circle cx={lerp(250, 1150, easeOut(k)) + lerp(470, 700, k)} cy={540 + Math.sin(t / 6) * 30} r={14} fill={DP.yellow} />
      <g stroke={DP.ink} strokeWidth={10}>
        <rect x={560} y={890} width={800} height={60} rx={20} fill="#1A2838" />
        <rect x={570} y={900} width={lerp(780, 70, k)} height={40} rx={14} fill={DP.orange} stroke="none" />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(52.4, 52.19), text: 'CHASING BURNS CALORIES', x: 960, y: 180, size: 56 },
        { at: ev(53.84, 52.19), text: 'MIGHT NEVER GET BACK', x: 960, y: 180, size: 60, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StillBigfin t={t} cam={camT(t, len, 0.92, 1.06, 960, 390)} />
    <ChipSeq t={t} chips={[
      { at: ev(56.28, 55.53), text: 'NO RACING', x: 340, y: 800, size: 58 },
      { at: ev(58.42, 55.53), text: 'MAY HANG ALMOST MOTIONLESS', x: 960, y: 960, size: 54, accent: true },
    ]} />
  </g>
);

// thread x positions (screen) used by the prey in S15; prey drift in from a side and stop on a thread
const PREY: [number, number, number][] = [[620, 420, 0], [1310, 560, 20], [690, 760, 45], [1250, 330, 70], [1340, 820, 95], [610, 620, 115]];
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 60.65;
  const k = easeInOut(clamp(t / (len * 0.6)));
  return (
    <g>
      <StillBigfin t={t} y={lerp(390, 120, k)} />
      {PREY.map(([x, y, d], i) => {
        const a = ev(64.0, s0) - 40 + d * 0.7;
        const p = easeOut(clamp((t - a) / 45));
        const from = x < 960 ? x - 420 : x + 420;
        return t > a ? (
          <g key={i} transform={`translate(${lerp(from, x, p)} ${y + Math.sin(t / 9 + i) * 8 * (1 - p)}) scale(${x < 960 ? 1 : -1} 1)`}>
            <path d="M -22 4 Q 0 -18 22 -2 Q 6 8 -10 6 L -26 14 Z" fill={i % 2 ? '#E8A08A' : DP.yellow} stroke={DP.ink} strokeWidth={4} />
            {p >= 1 ? <circle cx={22} r={14 + rnd(3, i) * 6} fill="none" stroke={DP.white} strokeWidth={3} opacity={0.35 + 0.25 * Math.sin(t / 5 + i)} /> : null}
          </g>
        ) : null;
      })}
      <DpMarineSnow t={t} n={30} seed={7} opacity={0.4} size={0.6} />
      <ChipSeq t={t} chips={[
        { at: ev(61.97, s0), text: 'STICKY THREADS', x: 340, y: 180, size: 54 },
        { at: ev(63.08, s0), text: 'MAY WORK LIKE A NET', x: 340, y: 180, size: 48, accent: true },
        { at: ev(65.33, s0), text: 'SHRIMP OR PLANKTON', x: 1610, y: 250, size: 36 },
      ]} />
      <Vig />
    </g>
  );
};
