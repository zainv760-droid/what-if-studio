import React from 'react';
import { clamp, easeIn, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import { DP, DPFONT, DpBeam, DpBigfin, DpFootageSlot, DpLabelChip, DpTextCard, dpWords } from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';

// dp-bigfin-p12 (unknowns, the record sighting). Shot list: channels/danger-professor/parts/dp-bigfin-p12.md.
// HONESTY: no squid is confirmed at the bottom of the MARIANA Trench; the 6,212 m record is the PHILIPPINE Trench.
const SLUG = 'dp-bigfin-p12';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />;
const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; children: React.ReactNode }> = ({ x, y, s = 40, c = DP.white, o = 1, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={DPFONT} fontWeight={800} fontSize={s} fill={c} opacity={o} letterSpacing={2}>{children}</text>
);

export const S01: React.FC<ShotProps> = ({ t }) => card(t, 0.53, 'NOTICE THE WORD *MAY.', [0.53, 0.92, 1.16, 1.57], 140);

export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S02" want="Black deep water with faint particles" search="dark underwater particles" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="NOT ENOUGH TO BE SURE" t={t - ev(3.28, 2.6)} size={60} />
  </g>
);

export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.11;
  const items: [number, number, string, number][] = [
    [400, 300, 'BREEDING', 6.36], [1520, 300, 'LIFESPAN', 7.49], [400, 780, 'SPEED WHEN STARTLED', 9.05], [1520, 780, 'FULL ADULT SIZE', 11.53],
  ];
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1.07)}>
        <DpBigfin x={960} y={400} scale={0.55} t={t} dim={0.35} />
        {items.map(([x, y, label, at], i) => {
          const k = easeOut(clamp((t - ev(at, s0)) / 10));
          return (
            <g key={label} opacity={k}>
              <Txt x={x} y={y} s={150} c={DP.orange}>?</Txt>
              <DpLabelChip x={x} y={y + 90} text={label} t={t - ev(at, s0)} size={i === 2 ? 36 : 42} />
            </g>
          );
        })}
      </g>
      <Vig />
    </g>
  );
};

export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S04" want="Marine specimen jars in a museum collection (stand-in)" search="specimen jars museum collection" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(14.15, 13.72), text: 'VERY FEW SPECIMENS', x: 960, y: 880, size: 62 },
      { at: ev(17.22, 13.72), text: 'MOSTLY YOUNG JUVENILES', x: 960, y: 880, size: 62, accent: true },
    ]} />
  </g>
);

/** a small juvenile is carried up; its threads shorten and bits drift off (no gore) */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.61;
  const k = easeInOut(clamp((t - ev(20.23, s0)) / Math.max(1, len - ev(20.23, s0))));
  const y = lerp(600, 280, k);
  return (
    <g>
      <Water t={t} depth={lerp(6000, 600, k)} fall={6 * k} />
      <DpBigfin x={960} y={y} scale={0.36} t={t * (1 + k)} threadLen={lerp(1100, 420, k)} rot={8 * k} drift={1 + k * 2} />
      {Array.from({ length: 10 }, (_, i) => {
        const q = clamp(k * 1.6 - i * 0.07);
        const x = 900 + rnd(5, i) * 120;
        return q > 0 && q < 1 ? <path key={i} d={`M ${x + (rnd(6, i) - 0.5) * 260 * q} ${y + 160 + q * 300} q 10 30 -4 62`} fill="none" stroke="#D9C3CC" strokeWidth={4} opacity={1 - q} /> : null;
      })}
      {[0, 1].map((i) => <path key={i} d={`M ${1400 + i * 220} 800 V 320 m -34 40 l 34 -46 l 34 46`} fill="none" stroke={DP.cyan} strokeWidth={9} opacity={0.6 * clamp((t - ev(20.66, s0)) / 12)} />)}
      <ChipSeq t={t} chips={[
        { at: ev(18.79, s0), text: 'DELICATE', x: 480, y: 540, size: 62 },
        { at: ev(19.74, s0), text: 'DAMAGED ON THE WAY UP', x: 480, y: 540, size: 52, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

// very rough land shapes on a 1920x1080 frame (schematic world map)
const LAND = [
  'M 140 230 L 330 170 L 520 210 L 560 300 L 470 370 L 420 470 L 340 430 L 250 380 L 200 300 Z',
  'M 460 530 L 570 520 L 660 590 L 620 700 L 550 850 L 500 760 L 470 640 Z',
  'M 860 330 L 1010 300 L 1120 360 L 1150 480 L 1080 560 L 1040 720 L 970 640 L 940 520 L 850 460 Z',
  'M 880 200 L 1100 150 L 1500 160 L 1700 250 L 1610 360 L 1520 470 L 1420 430 L 1330 540 L 1270 420 L 1130 320 L 900 290 Z',
  'M 1520 680 L 1650 650 L 1730 730 L 1670 810 L 1540 790 Z',
];
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 23.38;
  // Gulf of Mexico, off northern Brazil, Philippine Trench: the only places the script names
  const dots: [number, number, number][] = [[410, 420, 24.84], [665, 560, 26.22], [1575, 490, 27.59]];
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1, 1.1)}>
        {LAND.map((d) => <path key={d} d={d} fill="#17324A" stroke="#3C6A8A" strokeWidth={6} strokeLinejoin="round" />)}
        {dots.map(([x, y, at]) => {
          const q = t - ev(at, s0);
          return q >= 0 ? (
            <g key={x}>
              <circle cx={x} cy={y} r={18} fill={DP.yellow} stroke={DP.ink} strokeWidth={5} />
              <circle cx={x} cy={y} r={20 + (q % 36) * 1.6} fill="none" stroke={DP.yellow} strokeWidth={4} opacity={1 - (q % 36) / 36} />
            </g>
          ) : null;
        })}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(25.89, s0), text: 'A HANDFUL OF TIMES', x: 960, y: 960, size: 62, accent: true },
        { at: ev(27.06, s0), text: 'SCATTERED ACROSS OCEANS', x: 960, y: 960, size: 56 },
      ]} />
      <Vig />
    </g>
  );
};

export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S07" want="Deep-sea ROV camera view in black water (stand-in)" search="deep sea ROV camera dark" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(31.22, 29.42), text: 'A FEW STOLEN MINUTES', x: 960, y: 880, size: 62 },
      { at: ev(33.3, 29.42), text: 'ALMOST NOTHING KNOWN', x: 960, y: 880, size: 62, accent: true },
    ]} />
  </g>
);

export const S08: React.FC<ShotProps> = ({ t }) => card(t, 35.16, 'THE PART MOST VIDEOS / *LEAVE *OUT.', [35.58, 35.79, 36.01, 36.22, 36.56, 36.77], 130);

const trench = 'M -100 330 L 520 380 L 820 620 L 930 900 L 990 900 L 1120 640 L 1420 420 L 2020 360 V 1200 H -100 Z';
/** Mariana cross-section: the very bottom stays an empty question */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 37.78;
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1.18, 960, 860)}>
        <path d={trench} fill="#232C36" stroke={DP.ink} strokeWidth={12} strokeLinejoin="round" />
        <circle cx={960} cy={830} r={52} fill="none" stroke={DP.orange} strokeWidth={7} strokeDasharray="16 12" />
        <Txt x={960} y={854} s={68} c={DP.orange}>?</Txt>
      </g>
      <ChipSeq t={t} chips={[{ at: ev(40.84, s0), text: 'MARIANA TRENCH', x: 960, y: 150, size: 62 }]} />
      <DpLabelChip x={960} y={300} text="NO SQUID CONFIRMED AT THE BOTTOM" t={t - ev(38.45, s0)} size={52} accent />
      <Vig />
    </g>
  );
};

export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.22;
  const k = easeInOut(clamp((t - ev(44.79, s0)) / Math.max(1, ev(46.79, s0) - ev(44.79, s0))));
  const y = lerp(150, 800, k);
  return (
    <g>
      <Water t={t} depth={lerp(1000, 6212, k)} fall={-5 * (1 - k)} />
      <g transform={camT(t, len, 1, 1.08, 960, 700)}>
        <line x1={960} y1={-100} x2={960} y2={y} stroke={DP.cyan} strokeWidth={8} />
        <circle cx={960} cy={y} r={20} fill={DP.yellow} stroke={DP.ink} strokeWidth={6} />
        {k >= 1 ? <line x1={760} y1={800} x2={1160} y2={800} stroke={DP.cyan} strokeWidth={4} strokeDasharray="18 14" /> : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(42.63, s0), text: 'THE WORLD-RECORD SIGHTING', x: 480, y: 420, size: 46 },
        { at: ev(45.32, s0), text: '6,212 METERS', x: 1420, y: 820, size: 76, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

// western Pacific schematic: lon/lat -> screen
const P = (lon: number, lat: number) => [200 + (lon - 115) * 42, 1000 - (lat - 2) * 37] as const;
const path = (pts: [number, number][]) => 'M ' + pts.map(([a, b]) => P(a, b).join(' ')).join(' L ');
const ISLES: [number, number, number, number][] = [[121, 16.5, 62, 105], [122.5, 11.5, 70, 36], [125, 11.5, 30, 46], [125.3, 8, 58, 80], [118.8, 10, 14, 80]];
const PHIL: [number, number][] = [[124.8, 13.5], [126.4, 11], [127, 8.5], [127.2, 6]];
const MARI: [number, number][] = [[143.5, 23.5], [146.5, 20.5], [147.8, 17], [147.2, 14], [144.8, 11.8], [142, 11.2], [139.5, 11.5]];
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.66;
  const hi = easeOut(clamp((t - ev(50.63, s0)) / 20));
  const [mx, my] = P(143, 15.5);
  const [px, py] = P(127, 9);
  return (
    <g>
      <Water t={t} />
      <g transform={camT(t, len, 1.06, 1, 960, 540)}>
        {ISLES.map(([lo, la, rx, ry]) => { const [x, y] = P(lo, la); return <ellipse key={lo + la} cx={x} cy={y} rx={rx} ry={ry} fill="#17324A" stroke="#3C6A8A" strokeWidth={6} />; })}
        <path d={path(MARI)} fill="none" stroke={hi > 0 ? '#5C7183' : DP.cyan} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <path d={path(PHIL)} fill="none" stroke={hi > 0 ? DP.orange : '#5C7183'} strokeWidth={14 + 8 * hi} strokeLinecap="round" strokeLinejoin="round" />
        <Txt x={mx - 40} y={my} s={34} o={0.9}>MARIANA TRENCH</Txt>
        <Txt x={mx - 40} y={my + 46} s={28} c={DP.yellow}>SQUID NOT CONFIRMED</Txt>
        <Txt x={px + 260} y={py + 60} s={34} o={hi}>PHILIPPINE TRENCH</Txt>
        <Txt x={px + 260} y={py + 106} s={28} c={DP.orange} o={hi}>THE 6,212 M RECORD</Txt>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(49.0, s0), text: 'NOT THE MARIANA TRENCH', x: 960, y: 110, size: 54 },
        { at: ev(51.33, s0), text: 'DECEMBER 2021', x: 960, y: 110, size: 62 },
        { at: ev(53.01, s0), text: 'PHILIPPINE TRENCH', x: 960, y: 110, size: 66, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S12" want="Research ship deck at night, crew working (stand-in)" search="research vessel deck night" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="NOT A MONSTER HUNT" t={t - ev(55.51, 54.36)} size={60} />
  </g>
);

const Bed: React.FC = () => <path d="M -200 850 L 400 820 L 1000 860 L 1500 830 L 2120 855 V 1300 H -200 Z" fill="#232C36" stroke={DP.ink} strokeWidth={10} />;
/** the wreck: a quiet silhouette, one sweeping light */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 57.22;
  const k = easeInOut(clamp(t / len));
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1.05, 1.15, 960, 760)}>
        <Bed />
        <g transform="translate(980 800) rotate(-4)" fill="#121B26" stroke="#3C5366" strokeWidth={6} strokeLinejoin="round">
          <path d="M -430 -40 L 440 -70 L 380 50 L -360 55 Z" />
          <path d="M -180 -50 V -140 H -40 V -55 M 30 -58 V -190 H 100 V -60 M 160 -60 V -120 H 250 V -64 M 65 -190 V -290" />
          <path d="M -300 -45 l -110 -40 M 310 -66 l 110 -46" fill="none" />
        </g>
        <DpBeam x={lerp(300, 1500, k)} y={120} angle={90} len={820} spread={17} o={0.8} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(58.5, s0), text: 'SEARCHING FOR A WRECK', x: 960, y: 140, size: 54 },
        { at: ev(60.45, s0), text: 'WORLD WAR TWO DESTROYER', x: 960, y: 140, size: 54 },
        { at: ev(62.1, s0), text: 'USS JOHNSTON', x: 960, y: 140, size: 70, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** review frame: a pale shape crosses the edge of the light */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 63.64;
  const a = ev(66.36, s0);
  const k = clamp((t - a) / Math.max(1, len - a));
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1.1, 1100, 560)}>
        <Bed />
        <DpBeam x={-60} y={300} angle={16} len={1900} spread={18} o={0.85} />
        {t >= a ? <DpBigfin x={lerp(1820, 1330, easeOut(k))} y={300} scale={0.3} t={t} dim={0.25} opacity={0.85 * clamp((t - a) / 25)} /> : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(65.42, s0), text: 'JUST ABOVE THE FLOOR', x: 520, y: 960, size: 52 },
        { at: ev(66.36, s0), text: 'SOMETHING PALE', x: 520, y: 960, size: 62, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** young bigfin below the earlier squid limit */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 71.21;
  const g = easeInOut(clamp((t - ev(73.62, s0)) / 45));
  return (
    <g>
      <Water t={t} depth={6212} />
      <g transform={camT(t, len, 1.12, 1, 960, 540)}>
        <line x1={260} y1={260} x2={1660} y2={260} stroke={DP.white} strokeWidth={5} strokeDasharray="20 16" opacity={0.7} />
        <Txt x={620} y={235} s={32} o={0.85}>DEEPEST SQUID SEEN BEFORE</Txt>
        <line x1={1140} y1={260} x2={1140} y2={lerp(260, 760, g)} stroke={DP.cyan} strokeWidth={8} />
        {g >= 1 ? <line x1={1100} y1={760} x2={1180} y2={760} stroke={DP.cyan} strokeWidth={8} /> : null}
        <DpBigfin x={760} y={760} scale={0.4} t={t} threadLen={650} />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(71.95, s0), text: 'A YOUNG BIGFIN', x: 1550, y: 930, size: 52 }, { at: ev(77.19, s0) - 12, text: '6,212 M · PHILIPPINE TRENCH', x: 1420, y: 930, size: 46, accent: true }]} />
      <DpLabelChip x={1530} y={510} text="ROUGHLY 1.5 KM DEEPER" t={t - ev(73.62, s0)} size={44} accent />
      <Vig />
    </g>
  );
};
