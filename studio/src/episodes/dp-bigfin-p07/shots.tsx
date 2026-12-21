import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import {
  DP, DPFONT, DpFootageSlot, DpLabelChip, DpPovFrame, DpROV, DpSoundWave, DpSubmersible, DpTextCard, dpWords,
} from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';
import { Sea, Ship } from './common';

// dp-bigfin-p07 (one parking space, the trench, robots, radio, acoustic lag).
// Shot list: channels/danger-professor/parts/dp-bigfin-p07.md.
const SLUG = 'dp-bigfin-p07';
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => (
  <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />
);
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const pop = (t: number, at: number) => backOut(clamp((t - at) / 8));

/** "So yes, we've been there." */
export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S01" want="Deep seafloor seen from a submersible or ROV (stand-in)" search="ROV deep seafloor view" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="WE’VE BEEN THERE" t={t - ev(0.81, 0.07)} size={56} />
  </g>
);

/** "But think about what there actually means." */
export const S02: React.FC<ShotProps> = ({ t }) => card(t, 2.31, 'WHAT *THERE / ACTUALLY MEANS', [3.54, 3.82, 4.36, 5.0]);

const TRENCH = 'M 1330 190 C 1070 260 880 380 790 540 C 720 670 640 790 480 900';
const OceanMap: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <rect x={-1400} y={-900} width={4720} height={2880} fill="#061526" />
    {Array.from({ length: 25 }, (_, i) => <path key={i} d={`M ${-480 + i * 120} -400 V 1500 M -500 ${-400 + i * 90} H 2400`} stroke="#0E2A44" strokeWidth={2} />)}
    {/* islands, not to scale */}
    <path d="M 260 210 l 80 -36 l 90 30 l -40 66 l -86 8 Z M 1500 760 l 130 -20 l 60 70 l -120 60 Z" fill="#1F2E2C" stroke={DP.ink} strokeWidth={8} />
    <g fill="none" strokeLinecap="round">
      <path d={TRENCH} stroke="#01060D" strokeWidth={54} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
      <path d={TRENCH} stroke={DP.cyan} strokeWidth={7} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
    </g>
  </g>
);

/** "The Mariana Trench curves across the Pacific for about two and a half thousand kilometers." */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const m = easeInOut(clamp((t - ev(8.35, 5.95)) / 50));
  return (
    <g>
      <g transform={camT(t, len, 1, 1.1)}>
        <OceanMap k={easeInOut(clamp((t - ev(6.16, 5.95)) / 55))} />
        <g stroke={DP.yellow} strokeWidth={6} strokeLinecap="round" fill="none" opacity={clamp(m * 8)}>
          <path d="M 1390 240 C 1140 310 950 430 860 580 C 790 710 700 840 545 950" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - m} />
          <path d="M 1360 205 L 1420 275" />
          {m > 0.98 ? <path d="M 515 915 L 575 985" /> : null}
        </g>
      </g>
      <DpLabelChip x={1360} y={440} tx={900} ty={430} text="MARIANA TRENCH" t={t - ev(6.64, 5.95)} size={48} />
      <DpLabelChip x={1280} y={760} text="ABOUT 2,500 KM" t={t - ev(9.0, 5.95)} size={60} accent />
      <Vig />
    </g>
  );
};

/** "A dive gives you a few hours in one tiny patch of it," */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const z = easeInOut(clamp((t - ev(13.05, 11.4)) / Math.max(1, len - ev(13.05, 11.4))));
  const s = lerp(1, 4.2, z);
  return (
    <g>
      <g transform={`translate(960 540) scale(${s}) translate(${-lerp(960, 790, easeOut(z))} ${-lerp(540, 540, z)})`}>
        <OceanMap k={1} />
        <rect x={772} y={522} width={36} height={36} fill={DP.orange} fillOpacity={0.25} stroke={DP.orange} strokeWidth={lerp(8, 3, z)} opacity={clamp((t - ev(13.55, 11.4)) / 5)} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(12.55, 11.4), text: 'A FEW HOURS', x: 960, y: 900, size: 56 },
        { at: ev(13.55, 11.4), text: 'ONE TINY PATCH', x: 960, y: 900, size: 60, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "looking through a small window, at whatever your lamps can reach." */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const on = clamp((t - ev(17.89, 15.11)) / 6);
  const sway = Math.sin(t / 30) * 90;
  return (
    <g>
      <g transform={camT(t, len, 1, 1.12)}>
        <DpPovFrame t={t} kind="window">
          <rect width={1920} height={1080} fill="#01040A" />
          <g opacity={0.35 + 0.65 * on}>
            <ellipse cx={960 + sway} cy={760} rx={440} ry={150} fill="#3E4A52" filter="url(#dpSoft)" />
            <ellipse cx={960 + sway} cy={750} rx={250} ry={85} fill="#7D898C" filter="url(#dpSoft)" />
            {[0, 1, 2, 3, 4].map((i) => <ellipse key={i} cx={760 + i * 100 + sway} cy={735 + rnd(5, i) * 60} rx={16 + rnd(6, i) * 20} ry={8} fill="#262E35" />)}
            <path d={`M 940 150 L ${700 + sway} 750 H ${1220 + sway} L 980 150 Z`} fill="#DCEBFF" opacity={0.08} />
          </g>
        </DpPovFrame>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(16.07, 15.11), text: 'A SMALL WINDOW', x: 960, y: 990, size: 46 },
        { at: ev(17.63, 15.11), text: 'WHAT YOUR LAMPS REACH', x: 960, y: 990, size: 46, accent: true },
      ]} />
    </g>
  );
};

const Car: React.FC<{ x: number; y: number; c?: string; rot?: number }> = ({ x, y, c = '#34465C', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`} stroke={DP.ink} strokeWidth={6}>
    <rect x={-42} y={-78} width={84} height={156} rx={26} fill={c} />
    <rect x={-30} y={-40} width={60} height={36} rx={9} fill="#0D2233" />
    <rect x={-30} y={22} width={60} height={24} rx={8} fill="#0D2233" />
  </g>
);

/** "That's like landing in one parking space at midnight," top-down, pull out. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeInOut(clamp((t - ev(20.5, 19.4)) / Math.max(1, len - ev(20.5, 19.4))));
  const s = lerp(2.6, 0.62, k);
  return (
    <g>
      <rect width={1920} height={1080} fill="#07090D" />
      <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
        {Array.from({ length: 9 }, (_, r) => (
          <path key={r} d={`M -600 ${-460 + r * 250} H 2520 ${Array.from({ length: 22 }, (_, i) => `M ${-540 + i * 150} ${-460 + r * 250} v 190`).join(' ')}`} stroke="#3B4552" strokeWidth={8} fill="none" />
        ))}
        <rect x={885} y={290} width={150} height={190} fill="#F5E663" opacity={0.16} />
        <rect x={885} y={290} width={150} height={190} fill="none" stroke={DP.yellow} strokeWidth={8} />
        <Car x={960} y={lerp(120, 385, easeOut(clamp(t / 26)))} c="#C6D1D7" />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(20.74, 19.4), text: 'ONE PARKING SPACE', x: 960, y: 900, size: 56, accent: true },
        { at: ev(21.6, 19.4), text: 'AT MIDNIGHT', x: 960, y: 900, size: 56 },
      ]} />
      <Vig />
    </g>
  );
};

/** "shining a phone torch around," */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const a = -8 + Math.sin(t / 9) * 22;
  return (
    <g>
      <rect width={1920} height={1080} fill="#03060B" />
      <g transform={camT(t, len, 1.02, 1.12, 700, 700)}>
        <path d="M -200 870 H 2200 V 1300 H -200 Z" fill="#10151C" stroke={DP.ink} strokeWidth={10} />
        <path d="M 1200 871 l 40 120 M 1500 871 l 60 120" stroke="#3B4552" strokeWidth={8} />
        <g transform={`translate(700 640) rotate(${a})`}>
          <path d="M 0 0 L 900 -190 L 900 190 Z" fill="#DCEBFF" opacity={0.14} filter="url(#dpSoft)" />
          <rect x={-14} y={-28} width={26} height={52} rx={6} fill="#C6D1D7" stroke={DP.ink} strokeWidth={6} />
        </g>
        <g stroke={DP.ink} strokeWidth={8} fill={DP.jacket}>
          <path d="M 580 870 L 596 730 H 640 L 660 870 H 628 L 618 780 L 612 870 Z" />
          <rect x={570} y={580} width={96} height={160} rx={30} />
          <circle cx={618} cy={530} r={48} fill={DP.skin} />
          <path d="M 640 620 L 696 650" stroke={DP.jacket} strokeWidth={28} strokeLinecap="round" />
        </g>
      </g>
      <DpLabelChip x={960} y={180} text="A PHONE TORCH" t={t - ev(23.01, 22.17)} size={48} />
      <Vig />
    </g>
  );
};

/** "and announcing that you now understand the whole country." */
export const S08: React.FC<ShotProps> = ({ t }) => card(t, 23.62, 'YOU NOW UNDERSTAND / THE WHOLE *COUNTRY', [24.6, 24.84, 25.07, 25.59, 25.82, 26.2], 120);

/** "And if sending humans is slow, cramped, and dangerous," */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S09" want="Cramped dark submersible cockpit interior (stand-in)" search="submersible cockpit interior dark" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(28.93, 27.31), text: 'SLOW', x: 960, y: 880, size: 80 },
      { at: ev(29.28, 27.31), text: 'CRAMPED', x: 960, y: 880, size: 80 },
      { at: ev(30.06, 27.31), text: 'DANGEROUS', x: 960, y: 880, size: 80, accent: true },
    ]} />
  </g>
);

/** "the obvious question comes right behind it." */
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1.25, 1)}>
      <g transform={`translate(1180 430) scale(${pop(t, ev(31.39, 30.85))})`}>
        <text textAnchor="middle" y={150} fontFamily={DPFONT} fontWeight={900} fontSize={440} fill={DP.orange} stroke={DP.ink} strokeWidth={14}>?</text>
      </g>
      <DpSubmersible x={680} y={620} scale={1} t={t} beam={500} />
    </g>
    <Vig />
  </g>
);

/** "Fine, you say. Forget people." */
export const S11: React.FC<ShotProps> = ({ t }) => card(t, 33.18, 'FINE. FORGET / *PEOPLE.', [33.18, 34.06, 34.35], 150);

/** "Send robots." */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S12" want="ROV (underwater robot) on a ship deck (stand-in)" search="ROV on ship deck" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="SEND ROBOTS" t={t - ev(35.36, 35.0)} size={70} accent />
  </g>
);

/** "Send a thousand of them and drive them safely from a ship." */
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(t, len, 1.3, 1, 960, 260)}>
      <Sea t={t} y={260} />
      {Array.from({ length: 44 }, (_, i) => {
        const x = 130 + (i % 11) * 166 + (rnd(31, i) - 0.5) * 70;
        const d = easeOut(clamp((t - ev(36.56, 36.18) - rnd(32, i) * 28) / 40));
        const y = lerp(270, 430 + Math.floor(i / 11) * 165 + (rnd(33, i) - 0.5) * 60, d);
        return (
          <g key={i} opacity={clamp(d * 4)}>
            <path d={`M 960 250 Q ${(960 + x) / 2} ${y * 0.4 + 120} ${x} ${y - 26}`} fill="none" stroke={DP.cyan} strokeWidth={2.5} strokeDasharray="6 12" strokeDashoffset={-t} opacity={t >= ev(37.43, 36.18) ? 0.7 : 0.15} />
            <DpROV x={x} y={y} scale={0.3} t={t + i * 9} flip={x > 960} lights={0.6} />
          </g>
        );
      })}
      <Ship x={960} y={260} />
    </g>
    <ChipSeq t={t} chips={[
      { at: ev(36.56, 36.18), text: 'A THOUSAND', x: 420, y: 130, size: 56, accent: true },
      { at: ev(38.61, 36.18), text: 'FROM A SHIP', x: 420, y: 130, size: 56 },
    ]} />
    <Vig />
  </g>
);

/** "Here's the problem." */
export const S14: React.FC<ShotProps> = ({ t }) => card(t, 39.53, 'HERE’S THE / *PROBLEM.', [39.53, 39.78, 39.93], 160);

/** "Seawater swallows radio waves." arcs die just under the surface */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(t, len, 1, 1.14, 960, 480)}>
      <Sea t={t} y={480} />
      <Ship x={960} y={480} />
      <g fill="none" stroke={DP.yellow} strokeWidth={8} strokeLinecap="round">
        {[0, 1, 2, 3].map((i) => {
          const k = ((t / 28 + i / 4) % 1 + 1) % 1;
          const r = 40 + k * 330;
          return (
            <g key={i}>
              <path d={`M ${925 - r * 0.8} ${280 - r * 0.2} A ${r} ${r} 0 0 1 ${925 + r * 0.8} ${280 - r * 0.2}`} opacity={1 - k} />
              <path d={`M ${925 - r * 0.6} ${280 + r * 0.75} A ${r} ${r} 0 0 0 ${925 + r * 0.6} ${280 + r * 0.75}`} opacity={clamp((560 - 280 - r * 0.75) / 120) * (1 - k)} />
            </g>
          );
        })}
      </g>
      <DpROV x={960} y={860} scale={0.8} t={t} lights={0.5} />
    </g>
    <DpLabelChip x={960} y={1000} text="SEAWATER SWALLOWS RADIO" t={t - ev(41.23, 40.61)} size={50} accent />
    <Vig />
  </g>
);

const icons = [
  <g key="gps"><path d="M 0 90 C -50 20 -80 -10 -80 -45 A 80 80 0 0 1 80 -45 C 80 -10 50 20 0 90 Z" /><circle cy={-45} r={28} /></g>,
  <g key="wifi"><path d="M -100 -30 Q 0 -120 100 -30 M -64 14 Q 0 -44 64 14 M -30 56 Q 0 30 30 56" /><circle cy={88} r={10} /></g>,
  <g key="rc"><rect x={-90} y={-20} width={180} height={110} rx={26} /><path d="M 40 -20 L 70 -100 M -45 15 V 55 M -65 35 H -25" /><circle cx={45} cy={35} r={14} /></g>,
];
/** "No GPS, no Wi-Fi, no remote control signal reaching kilometers down." */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} />
    <g transform={camT(t, len, 1, 1.07)} fontFamily={DPFONT} fontWeight={800} textAnchor="middle">
      {[{ n: 'GPS', at: 42.97 }, { n: 'WI-FI', at: 44.05 }, { n: 'REMOTE SIGNAL', at: 44.99 }].map(({ n, at }, i) => (
        <g key={n} transform={`translate(${460 + i * 500} 430) scale(${pop(t, ev(at, 42.97))})`}>
          <g fill="none" stroke={DP.white} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round">{icons[i]}</g>
          <path d="M -120 -120 L 120 120" stroke={DP.orange} strokeWidth={24} strokeLinecap="round" pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - clamp((t - ev(at, 42.97) - 6) / 8)} />
          <text y={220} fontSize={46} fill={DP.white}>{`NO ${n}`}</text>
        </g>
      ))}
      <g opacity={clamp((t - ev(46.39, 42.97)) / 8)}>
        <path d={`M 960 730 V ${730 + 150 * easeOut(clamp((t - ev(46.39, 42.97)) / 20))}`} stroke={DP.cyan} strokeWidth={10} strokeDasharray="6 18" strokeLinecap="round" />
        <text x={960} y={960} fontSize={52} fill={DP.yellow}>KILOMETERS DOWN</text>
      </g>
    </g>
    <Vig />
  </g>
);

/** "The moment your drone slides under the surface," */
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <Slot id="S17" want="ROV or underwater drone slipping below the water surface (stand-in)" search="underwater drone submerging surface" t={t} len={len} />
);

/** "the ocean cuts it off from the modern world." */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const cut = clamp((t - ev(51.33, 50.78)) / 10);
  return (
    <g>
      <g transform={camT(t, len, 1.18, 1)}>
        <Sea t={t} y={250} />
        <Ship x={620} y={250} />
        <g stroke={DP.cyan} strokeWidth={8} fill="none" strokeDasharray="14 20" strokeDashoffset={-t * 2} strokeLinecap="round">
          <path d={`M 640 280 L ${lerp(900, 810, cut)} ${lerp(530, 440, cut)}`} opacity={1 - cut * 0.7} />
          <path d={`M ${lerp(900, 1000, cut)} ${lerp(530, 630, cut)} L 1170 800`} opacity={1 - cut * 0.7} />
        </g>
        <path d="M 870 500 L 930 560 M 930 500 L 870 560" stroke={DP.orange} strokeWidth={18} strokeLinecap="round" opacity={cut} />
        <DpROV x={1240} y={850} t={t} />
      </g>
      <DpLabelChip x={1420} y={450} text="CUT OFF" t={t - ev(51.76, 50.78)} size={70} accent />
      <Vig />
    </g>
  );
};

/** "You can try talking to it with sound, sending acoustic pings through the water." */
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(t, len, 1, 1.1, 960, 600)}>
      <Sea t={t} y={220} />
      <Ship x={560} y={220} />
      <DpROV x={1350} y={820} t={t} flip />
      <DpSoundWave x={580} y={260} angle={36} spread={22} len={950} life={70} rings={5} t={t} start={ev(54.18, 53.6)} target={{ x: 1330, y: 805 }} />
    </g>
    <ChipSeq t={t} chips={[
      { at: ev(55.07, 53.6), text: 'SOUND', x: 1350, y: 400, size: 60 },
      { at: ev(55.82, 53.6), text: 'ACOUSTIC PINGS', x: 1350, y: 400, size: 56, accent: true },
    ]} />
    <Vig />
  </g>
);

/** "But sound carries very little data and takes several seconds just to make the round trip." */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const a = ev(60.17, 57.86);
  const k = clamp((t - a) / Math.max(1, len - a - 6));
  const down = k < 0.5 ? k * 2 : 2 - k * 2;
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.06)}>
        {/* a thin pipe, a few bits trickling through */}
        <path d="M 300 300 H 1620 M 300 360 H 1620" stroke={DP.cyan} strokeWidth={6} opacity={0.6} />
        {[0, 1, 2].map((i) => <rect key={i} x={300 + ((t * 5 + i * 470) % 1290)} y={315} width={28} height={30} rx={5} fill={DP.white} />)}
        {/* the round trip */}
        <Ship x={420} y={640} scale={0.7} />
        <DpROV x={1500} y={640} scale={0.7} t={t} flip />
        <path d="M 560 640 H 1370" stroke="#fff" strokeOpacity={0.25} strokeWidth={6} strokeDasharray="6 20" />
        {t >= a ? <circle cx={lerp(560, 1370, down)} cy={640} r={22} fill={DP.orange} stroke={DP.ink} strokeWidth={6} /> : null}
        <g transform="translate(960 850)" fill="none" stroke={DP.white} strokeWidth={10} strokeLinecap="round" opacity={clamp((t - a) / 6)}>
          <circle r={80} fill="#000" fillOpacity={0.5} />
          <path d="M 0 -80 V -104 M -20 -106 H 20" />
          <path d="M 0 0 V -55" stroke={DP.orange} transform={`rotate(${k * 300})`} />
        </g>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(58.57, 57.86), text: 'VERY LITTLE DATA', x: 960, y: 170, size: 54 },
        { at: ev(60.17, 57.86), text: 'SEVERAL SECONDS, ROUND TRIP', x: 960, y: 170, size: 54, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "Imagine driving a car down a mountain road" */
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <Slot id="S21" want="Car driving down a narrow mountain road at night (stand-in)" search="car mountain road night" t={t} len={len} />
);

/** "where you see the wall, turn the wheel, and the car finds out several seconds later." top-down */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.27;
  const turn = ev(66.68, s0);
  const found = ev(68.54, s0);
  const y = lerp(1000, 430, clamp(t / Math.max(1, found + 30)));
  const veer = easeInOut(clamp((t - found - 8) / 30));
  const wheel = easeOut(clamp((t - turn) / 12)) * -80;
  return (
    <g>
      <rect width={1920} height={1080} fill="#0A0F14" />
      <g transform={camT(t, len, 1, 1.08, 960, 500)}>
        <rect x={720} y={-100} width={480} height={1300} fill="#1C232C" />
        <path d={`M 960 ${-100 + ((t * 9) % 120)} V 1200`} stroke={DP.yellow} strokeWidth={10} strokeDasharray="60 60" />
        <path d="M 660 -100 H 1260 V 250 L 1180 285 L 1080 250 L 970 300 L 850 255 L 750 290 L 660 260 Z" fill="#4A3F36" stroke={DP.ink} strokeWidth={12} />
        <Car x={lerp(1080, 800, veer)} y={y} c="#C6D1D7" rot={-28 * Math.sin(veer * Math.PI)} />
      </g>
      <g transform="translate(340 720)" fill="none" stroke={DP.white} strokeLinecap="round">
        <g transform={`rotate(${wheel})`}>
          <circle r={130} strokeWidth={26} />
          <path d="M -125 0 H 125 M 0 0 V 125" strokeWidth={18} />
        </g>
      </g>
      {/* the signal that is still on its way */}
      {t >= turn && t < found ? <circle cx={lerp(480, 1080, clamp((t - turn) / (found - turn)))} cy={lerp(720, y, clamp((t - turn) / (found - turn)))} r={20} fill={DP.cyan} /> : null}
      <ChipSeq t={t} chips={[
        { at: ev(65.5, s0), text: 'YOU SEE THE WALL', x: 1560, y: 420, size: 46 },
        { at: turn, text: 'YOU TURN', x: 1560, y: 420, size: 56 },
        { at: ev(69.16, s0), text: 'SECONDS LATER', x: 1560, y: 420, size: 52, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** "Good luck steering past an underwater cliff like that." */
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / Math.max(1, len));
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.14, 1200, 540)}>
        <path d="M 1420 -100 L 1330 170 L 1430 330 L 1300 560 L 1390 720 L 1280 900 L 1340 1200 H 2100 V -100 Z" fill="#161D27" stroke={DP.ink} strokeWidth={14} strokeLinejoin="round" />
        <DpROV x={lerp(320, 1150, k)} y={560} scale={1.2} t={t} />
      </g>
      <DpLabelChip x={520} y={220} text="GOOD LUCK" t={t - ev(70.96, 70.96)} size={60} accent />
      <Vig />
    </g>
  );
};
