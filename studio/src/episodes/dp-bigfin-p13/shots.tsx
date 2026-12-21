import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import { DP, DPFONT, DpBigfin, DpFootageSlot, DpLabelChip, DpTextCard, dpWords } from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';

// dp-bigfin-p13 (pressure, TMAO, fish limit, midwater column). Shot list: channels/danger-professor/parts/dp-bigfin-p13.md.
// HONESTY: hedges stay on screen (PROBABLY, APPEAR TO, IF). No squid is confirmed in the Mariana Trench: dashed outline only.
const SLUG = 'dp-bigfin-p13';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />;
const Txt: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number; children: React.ReactNode }> = ({ x, y, s = 40, c = DP.white, o = 1, children }) => (
  <text x={x} y={y} textAnchor="middle" fontFamily={DPFONT} fontWeight={800} fontSize={s} fill={c} opacity={o} letterSpacing={2}>{children}</text>
);

export const S01: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S01" want="Black deep water with marine snow, no animal (stand-in)" search="deep sea marine snow" t={t} len={len} />
  </g>
);

/** dashed path goes down and stops well short of the floor */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 2.221;
  const k = easeInOut(clamp((t - ev(2.904, s0)) / Math.max(1, ev(4.979, s0) - ev(2.904, s0))));
  const end = lerp(340, 700, k);
  return (
    <g>
      <Water t={t} depth={lerp(6000, 11000, k)} />
      <g transform={camT(t, len, 1, 1.05, 960, 540, 0, -60)}>
        <DpBigfin x={960} y={210} scale={0.18} t={t} />
        <line x1={960} y1={340} x2={960} y2={end} stroke={DP.cyan} strokeWidth={8} strokeDasharray="24 18" />
        <path d="M -200 960 L 500 935 L 1100 965 L 2120 940 V 1300 H -200 Z" fill="#232C36" stroke={DP.ink} strokeWidth={10} />
        {k >= 1 ? <Txt x={960} y={820} s={130} c={DP.orange}>?</Txt> : null}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(2.221, s0), text: 'PROBABLY NOT', x: 1440, y: 540, size: 62, accent: true },
        { at: ev(4.165, s0), text: 'PROBABLY NOT DOWN TO 11,000 M', x: 1440, y: 540, size: 44, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S03" want="Real deep trench or abyssal seafloor from an ROV (stand-in)" search="NOAA hadal trench ROV" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="EXTREME HADAL DEPTHS" t={t - ev(6.345, 5.96)} size={60} />
  </g>
);

export const S04: React.FC<ShotProps> = ({ t }) =>
  card(t, 7.96, 'PHYSICS STOPS ATTACKING STEEL / STARTS ATTACKING *BIOLOGY', [7.96, 8.398, 8.667, 9.273, 9.812, 10.082, 10.688], 100);

export const S05: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S05" want="Submersible or ROV hull in very dark water (stand-in)" search="submersible deep dive" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="CRUSHING PRESSURE" t={t - ev(13.045, 12.64)} size={60} />
  </g>
);

// ---- schematic cell, shared by S06, S08, S12 ----
const CHAINS: [number, number][] = [[700, 420], [1180, 390], [930, 690]];
const FOLD: [number, number][] = [[-120, 20], [-80, -60], [-30, 40], [10, -70], [55, 30], [95, -45], [125, 35], [60, 85], [-40, 80]];
const chain = (cx: number, cy: number, seed: number, bend: number) =>
  'M ' + FOLD.map(([x, y], i) => `${cx + x + (rnd(seed, i) - 0.5) * 170 * bend} ${cy + y * (1 - 0.55 * bend) + (rnd(seed + 9, i) - 0.5) * 130 * bend}`).join(' L ');

/** bend 0..1 = protein distorted, brace 0..1 = TMAO pieces in place, dim 0..1 */
const Cell: React.FC<{ t: number; bend: number; brace?: number; dim?: number }> = ({ t, bend, brace = 0, dim = 0 }) => (
  <g>
    <ellipse cx={960} cy={540} rx={620 + Math.sin(t / 20) * 6} ry={390 - Math.sin(t / 20) * 4} fill="#14344A" stroke="#4E86A8" strokeWidth={14} />
    {CHAINS.map(([cx, cy], c) => (
      <g key={c}>
        <path d={chain(cx, cy, 3 + c, bend)} fill="none" stroke={DP.ink} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" />
        <path d={chain(cx, cy, 3 + c, bend)} fill="none" stroke={bend > 0.5 ? '#8D8594' : DP.yellow} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        {Array.from({ length: 6 }, (_, i) => {
          const q = easeOut(clamp(brace * 2 - i * 0.12 - c * 0.15));
          if (q <= 0) return null;
          const a = (i * Math.PI) / 3;
          const r = lerp(520, 160, q);
          return (
            <g key={i} transform={`translate(${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r * 0.75}) rotate(${(a * 180) / Math.PI})`} opacity={q}>
              <line x1={-42} y1={0} x2={26} y2={0} stroke={DP.cyan} strokeWidth={14} strokeLinecap="round" />
              <circle cx={32} cy={0} r={15} fill={DP.cyan} stroke={DP.ink} strokeWidth={5} />
            </g>
          );
        })}
      </g>
    ))}
    <ellipse cx={960} cy={540} rx={628} ry={398} fill="#02070D" opacity={0.65 * dim} />
  </g>
);

export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.574;
  const bend = easeInOut(clamp((t - ev(14.574, s0)) / 50));
  const dim = easeInOut(clamp((t - ev(17.5, s0)) / 24));
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={camT(t, len, 1, 1.12)}>
        <Cell t={t} bend={bend} dim={dim} />
        {[[180, 540, 0], [1740, 540, 180], [960, 60, 90], [960, 1020, 270]].map(([x, y, r]) => (
          <path key={r} d="M -90 0 H 70 m -46 -44 l 46 44 l -46 44" transform={`translate(${x} ${y}) rotate(${r}) translate(${40 * bend} 0)`} fill="none" stroke={DP.white} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" opacity={0.75} />
        ))}
      </g>
      <ChipSeq t={t} chips={[{ at: ev(14.574, s0), text: 'PROTEINS BENT OUT OF SHAPE', x: 960, y: 960, size: 56, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S07" want="Real deep-sea animals seen by an ROV (stand-in)" search="NOAA deep sea creatures ROV" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="THEY FIGHT BACK" t={t - ev(20.718, 18.453)} size={60} />
  </g>
);

export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.301;
  const brace = easeInOut(clamp((t - ev(23.468, s0)) / Math.max(1, ev(26.256, s0) - ev(23.468, s0))));
  const bend = 1 - easeInOut(clamp((t - ev(25.068, s0)) / Math.max(1, ev(27.384, s0) - ev(25.068, s0))));
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={camT(t, len, 1.12, 1)}>
        <Cell t={t} bend={bend} brace={brace} dim={0.65 * (1 - brace)} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(23.468, s0), text: 'TMAO', x: 960, y: 960, size: 76, accent: true },
        { at: ev(24.671, s0), text: 'TINY SCAFFOLDING', x: 960, y: 960, size: 60 },
        { at: ev(26.988, s0), text: 'PROTEINS STABLE', x: 960, y: 960, size: 60 },
      ]} />
      <Vig />
    </g>
  );
};

/** shield made of scaffold bars; a crack spreads */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 28.59;
  const at = ev(29.99, s0);
  const k = clamp((t - at) / 20);
  const s = lerp(1, 1.18, easeOut(clamp((t - at) / Math.max(1, len - at))));
  const shield = 'M 960 200 L 1290 320 C 1290 620 1160 800 960 900 C 760 800 630 620 630 320 Z';
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
        <path d={shield} fill="#173A52" stroke={DP.ink} strokeWidth={28} strokeLinejoin="round" />
        <path d={shield} fill="none" stroke={DP.cyan} strokeWidth={12} strokeLinejoin="round" />
        <path d="M 760 360 L 1160 680 M 1160 360 L 760 680 M 960 250 V 850 M 660 480 H 1260" fill="none" stroke={DP.cyan} strokeWidth={10} opacity={0.55} />
        {k > 0 ? (
          <g fill="none" stroke={DP.white} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round">
            {['M 960 500 L 1010 420 L 990 340 L 1060 250', 'M 960 500 L 880 580 L 910 680 L 850 790', 'M 960 500 L 1070 540 L 1120 620 L 1230 630', 'M 960 500 L 850 450 L 720 470'].map((d) => (
              <path key={d} d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - k} />
            ))}
          </g>
        ) : null}
      </g>
      <DpLabelChip x={960} y={980} text="A BREAKING POINT" t={t - at} size={64} accent />
      <Vig />
    </g>
  );
};

export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S10" want="Real deep-sea fish, snailfish or cusk eel (stand-in)" search="snailfish deep sea" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="FISH APPEAR TO HIT A LIMIT" t={t - ev(31.526, 31.26)} size={60} />
  </g>
);

/** depth line drops to a hedged limit just below the 8,000 tick */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.883;
  const k = easeInOut(clamp(t / Math.max(1, ev(35.277, s0))));
  const y = lerp(120, 660, k);
  const lab = ev(34.48, s0);
  return (
    <g>
      <Water t={t} depth={lerp(6000, 8000, k)} fall={-4 * (1 - k)} />
      <g transform={camT(t, len, 1, 1, 960, 540, 0, -50)}>
        <line x1={760} y1={-100} x2={760} y2={y} stroke={DP.cyan} strokeWidth={8} />
        <circle cx={760} cy={y} r={20} fill={DP.yellow} stroke={DP.ink} strokeWidth={6} />
        {t >= lab ? (
          <g>
            <line x1={720} y1={620} x2={800} y2={620} stroke={DP.white} strokeWidth={6} />
            <Txt x={610} y={634} s={40}>8,000 M</Txt>
          </g>
        ) : null}
        {k >= 1 ? <line x1={560} y1={664} x2={1360} y2={664} stroke={DP.orange} strokeWidth={7} strokeDasharray="20 14" /> : null}
      </g>
      <DpLabelChip x={960} y={900} text="APPEARS TO BE JUST PAST 8,000 M" sub="FISH LIMIT" t={t - lab} size={52} accent />
      <Vig />
    </g>
  );
};

/** below the limit the bracing runs thin and the cell goes dim */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 36.75;
  const fail = easeInOut(clamp((t - ev(38.146, s0)) / Math.max(1, ev(40.249, s0) - ev(38.146, s0))));
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={camT(t, len, 1, 1.05, 960, 540, 0, -70)}>
        <line x1={-200} y1={120} x2={2120} y2={120} stroke={DP.orange} strokeWidth={6} strokeDasharray="20 14" />
        <g transform="translate(0 50)">
          <Cell t={t} bend={fail} brace={0.9 * (1 - fail)} dim={fail} />
        </g>
      </g>
      <ChipSeq t={t} chips={[{ at: ev(38.362, s0), text: 'NOT ENOUGH SCAFFOLDING', x: 960, y: 970, size: 58, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S13" want="Real muddy deep seafloor from an ROV (stand-in, not Challenger Deep)" search="deep sea mud floor ROV" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="SQUID ZONE: NOT THE MUDDY FLOOR" t={t - ev(42.646, 41.45)} size={56} accent />
  </g>
);

// ---- trench cross-section, one continuous scene across S14-S16 ----
const G15 = 103; // S15 start, frames after S14 start
const G16 = 174; // S16 start
const GEND = 348;

/** hypothetical squid: dashed outline only, never a confirmed animal */
const DashSquid: React.FC<{ x: number; y: number; s: number; o: number }> = ({ x, y, s, o }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} fill="none" stroke={DP.white} strokeWidth={6 / Math.max(0.4, s)} strokeDasharray="14 10" strokeLinecap="round" strokeLinejoin="round">
    <path d="M 0 -150 C 55 -110 60 -20 34 30 H -34 C -60 -20 -55 -110 0 -150 Z" />
    <path d="M -38 -105 C -150 -150 -165 -40 -48 -35 M 38 -105 C 150 -150 165 -40 48 -35" />
    <path d="M -28 32 L -110 55 L -118 250 M -9 32 L -55 80 L -48 290 M 9 32 L 55 80 L 48 290 M 28 32 L 110 55 L 118 250" />
  </g>
);

const Trench: React.FC<{ g: number }> = ({ g }) => {
  const s0 = 45.47;
  const scale = g < G16 ? lerp(1, 1.1, easeInOut(clamp(g / G16))) : lerp(1.1, 1, easeInOut(clamp((g - G16) / (GEND - G16))));
  const lift = easeInOut(clamp((g - ev(49.128, s0)) / 60));
  const col = easeOut(clamp((g - ev(51.27, s0)) / 45));
  const tiny = easeInOut(clamp((g - G16) / 70));
  return (
    <g>
      <Water t={g} depth={6000} />
      <g transform={`translate(960 560) scale(${scale}) translate(-960 -560)`}>
        <path d="M 440 230 H 1480 L 1260 560 L 1130 850 H 790 L 660 560 Z" fill={DP.cyan} opacity={0.24 * col} />
        <path d="M -200 200 L 420 230 L 660 560 L 790 870 H 1130 L 1260 560 L 1500 230 L 2120 200 V 1300 H -200 Z" fill="#232C36" stroke={DP.ink} strokeWidth={12} strokeLinejoin="round" />
        <DashSquid x={960} y={lerp(lerp(700, 480, lift), 470, tiny)} s={lerp(0.55, 0.3, tiny)} o={clamp((g - ev(46.074, s0)) / 20)} />
      </g>
      <DpLabelChip x={300} y={960} text="IF THEY LIVE HERE" t={g - ev(45.47, s0)} size={50} accent />
      <DpLabelChip x={960} y={120} text="MARIANA TRENCH" t={g - ev(47.789, s0)} size={56} />
      <ChipSeq t={g} chips={[
        { at: ev(50.049, s0), text: 'ABOVE THE FLOOR', x: 1550, y: 960, size: 52, accent: true },
        { at: ev(54.032, s0), text: 'MIDWATER COLUMN', x: 1550, y: 960, size: 56, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S14: React.FC<ShotProps> = ({ t }) => <Trench g={t} />;
export const S15: React.FC<ShotProps> = ({ t }) => <Trench g={t + G15} />;
export const S16: React.FC<ShotProps> = ({ t }) => <Trench g={t + G16} />;
