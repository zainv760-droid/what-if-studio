import React from 'react';
import { clamp, easeInOut, easeOut, lerp, rnd } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import { DP, DpBeam, DpBigfin, DpFootageSlot, DpLabelChip, DpTextCard, dpWords } from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';
import { StillBigfin } from '../dp-bigfin-common/still';

// dp-bigfin-p14 (bottom bias, missed bigfin, tools, mapping). Shot list: channels/danger-professor/parts/dp-bigfin-p14.md.
// HONESTY: S08-S11 is a "COULD HAVE" scene, not a real sighting. No percentage for seafloor mapping.
const SLUG = 'dp-bigfin-p14';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const card = (t: number, s0: number, spec: string, ats: number[], size = 130) => <DpTextCard t={t} lines={dpWords(spec, ats.map((a) => ev(a, s0)))} size={size} />;

const Bed: React.FC = () => <path d="M -200 880 L 400 850 L 1000 890 L 1500 860 L 2120 885 V 1300 H -200 Z" fill="#232C36" stroke={DP.ink} strokeWidth={10} />;

// S01 starts at frame 0, so its base is 2 frames (not the first word)
export const S01: React.FC<ShotProps> = ({ t }) => card(t, 2 / 30, 'THE *WORST PLACE / TO SEARCH', [1.176, 1.407, 2.158, 2.961, 3.192], 130);

/** a lander sinks through empty midwater to the floor */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 3.983;
  const k = easeInOut(clamp(t / Math.max(1, ev(5.918, s0))));
  const y = lerp(120, 780, k);
  return (
    <g>
      <Water t={t} depth={lerp(2000, 11000, k)} fall={-5 * (1 - k)} />
      <g transform={camT(t, len, 1, 1.08, 960, 700)}>
        <Bed />
        <g transform={`translate(960 ${y})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
          <path d="M -70 20 L -130 100 M 70 20 L 130 100 M 0 30 V 100" fill="none" stroke="#8FA3B3" strokeWidth={16} />
          <rect x={-90} y={-70} width={180} height={100} rx={16} fill="#6F7C89" />
          <circle cx={0} cy={-90} r={34} fill={DP.orange} />
        </g>
        <path d="M 1360 240 V 700 m -55 -60 l 55 62 l 55 -62" fill="none" stroke={DP.cyan} strokeWidth={14} strokeLinecap="round" opacity={clamp((t - ev(4.572, s0)) / 12)} />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(5.245, s0), text: 'STRAIGHT TO THE BOTTOM', x: 500, y: 420, size: 52, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S03" want="Real submersible diving (stand-in)" search="submersible diving underwater" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="AIMING FOR THE BOTTOM" t={t - ev(8.336, 6.753)} size={60} accent />
  </g>
);

/** sonar rings skip the midwater and bounce off the floor */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 10.083;
  const hit = ev(10.771, s0);
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1, 960, 540, 0, -60)}>
        <Bed />
        <path d="M 850 110 H 1070 L 1030 170 H 890 Z" fill="#6F7C89" stroke={DP.ink} strokeWidth={8} />
        {[0, 1, 2].map((i) => {
          const q = clamp((t - i * 8) / Math.max(1, hit));
          return q > 0 && q < 1 ? <path key={i} d={`M ${960 - 90 - q * 250} ${190 + q * 660} q ${90 + q * 250} ${90} ${180 + q * 500} 0`} fill="none" stroke={DP.cyan} strokeWidth={10} opacity={0.9} /> : null;
        })}
        {[0, 1].map((i) => {
          const q = clamp((t - hit - i * 7) / 24);
          return q > 0 && q < 1 ? <path key={i} d={`M ${620 - q * 120} ${860 - q * 420} q ${340 + q * 120} -110 ${680 + q * 240} 0`} fill="none" stroke={DP.yellow} strokeWidth={8} opacity={1 - q} /> : null;
        })}
      </g>
      <ChipSeq t={t} chips={[{ at: ev(10.438, s0), text: 'SONAR: BOTTOM', x: 1520, y: 420, size: 56, accent: true }]} />
      <Vig />
    </g>
  );
};

/** flag and trophy on a floor line; no fake newspapers */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.113;
  const flag = easeOut(clamp(t / 10));
  const cup = easeOut(clamp((t - ev(12.679, s0)) / 10));
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={camT(t, len, 1, 1.1, 960, 700)}>
        <Bed />
        <g opacity={flag} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
          <line x1={680} y1={866} x2={680} y2={420} stroke={DP.white} strokeWidth={16} />
          <path d="M 688 425 L 920 490 L 688 560 Z" fill={DP.orange} />
        </g>
        <g opacity={cup} transform="translate(1250 640)" fill={DP.yellow} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
          <path d="M -110 -140 H 110 C 110 0 60 60 0 60 C -60 60 -110 0 -110 -140 Z" />
          <path d="M -20 58 H 20 V 150 H 90 V 210 H -90 V 150 H -20 Z" />
        </g>
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(12.113, s0), text: 'RECORDS.', x: 960, y: 200, size: 66 },
        { at: ev(12.679, s0), text: 'HEADLINES.', x: 960, y: 200, size: 66 },
        { at: ev(14.407, s0), text: 'THE BOTTOM.', x: 960, y: 200, size: 76, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** the huge band between surface and floor lights up */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 15.523;
  const k = easeOut(clamp((t - ev(16.451, s0)) / 30));
  return (
    <g>
      <Water t={t} depth={4000} />
      <g transform={camT(t, len, 1.12, 1)}>
        <path d="M -200 170 q 120 -40 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0" fill="none" stroke={DP.white} strokeWidth={8} />
        <rect x={-200} y={200} width={2320} height={650} fill={DP.cyan} opacity={0.2 * k} />
        <Bed />
        <path d="M 420 230 V 830 m -34 -40 l 34 42 l 34 -42 M 386 270 l 34 -42 l 34 42" fill="none" stroke={DP.cyan} strokeWidth={10} opacity={k} />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(18.087, s0) - 12, text: 'THE PART IN BETWEEN', x: 1060, y: 530, size: 62, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S07" want="Real dark midwater, particles moving upward (stand-in)" search="marine snow descent" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="JUST PASSING THROUGH" t={t - ev(20.345, 18.442)} size={60} accent />
  </g>
);

// ---- MOTIF: one continuous scene across S08-S11 ----
const G9 = 129; // frames after S08 start
const G10 = 184;
const G11 = 234;
const GEND = 327;

/** the sub: a lit metal ball */
const Ball: React.FC = () => (
  <g stroke={DP.ink} strokeWidth={9} strokeLinejoin="round">
    <path d="M -130 -20 H -90 M 90 -20 H 130" stroke="#8FA3B3" strokeWidth={30} />
    <circle cx={0} cy={0} r={96} fill="#A9B4BD" />
    <circle cx={20} cy={8} r={34} fill="#F4F7FA" />
    <path d="M -62 -40 A 76 76 0 0 1 -6 -72" fill="none" stroke="#fff" strokeWidth={12} />
  </g>
);

const Motif: React.FC<{ g: number }> = ({ g }) => {
  const s0 = 22.963;
  const drift = clamp(g / G11);
  const sink = easeInOut(clamp((g - G11) / (GEND - G11)));
  const bx = lerp(lerp(180, 660, drift), 800, sink);
  const by = lerp(300, 1120, sink);
  const bs = lerp(1, 0.3, sink);
  const zoom = g < G10 ? 1 : g < G11 ? lerp(1, 1.08, easeInOut((g - G10) / (G11 - G10))) : lerp(1.08, 0.98, sink);
  const pan = lerp(50, -50, clamp(g / GEND));
  const line = clamp((g - G9) / 18) * (1 - clamp((g - G10) / 12));
  return (
    <g>
      <StillBigfin
        t={g}
        x={1470}
        y={400}
        scale={0.35}
        dim={0.7}
        opacity={clamp((g - G9) / 24)}
        cam={`translate(${960 + pan} 540) scale(${zoom}) translate(-960 -540)`}
      >
        <g opacity={1 - 0.5 * sink}>
          <DpBeam x={bx} y={by + 40 * bs} angle={90} len={760 * bs} spread={17} o={0.85} />
        </g>
        <g transform={`translate(${bx} ${by}) scale(${bs})`}><Ball /></g>
        {line > 0 ? <path d="M 900 560 H 1390 M 900 530 V 590 M 1390 530 V 590" fill="none" stroke={DP.cyan} strokeWidth={7} opacity={line} /> : null}
      </StillBigfin>
      <ChipSeq t={g} chips={[
        { at: ev(23.165, s0), text: 'WE COULD HAVE DRIFTED PAST', x: 960, y: 960, size: 56 },
        { at: ev(27.273, s0), text: 'COULD HAVE BEEN: 10 M OUTSIDE THE LIGHT', x: 960, y: 960, size: 50, accent: true },
        { at: ev(29.103, s0), text: 'COULD HAVE BEEN: HOLDING STILL', x: 960, y: 960, size: 56 },
        { at: ev(30.783, s0), text: 'COULD HAVE BEEN WATCHING', x: 960, y: 960, size: 56 },
      ]} />
    </g>
  );
};

export const S08: React.FC<ShotProps> = ({ t }) => <Motif g={t} />;
export const S09: React.FC<ShotProps> = ({ t }) => <Motif g={t + G9} />;
export const S10: React.FC<ShotProps> = ({ t }) => <Motif g={t + G10} />;
export const S11: React.FC<ShotProps> = ({ t }) => <Motif g={t + G11} />;

export const S12: React.FC<ShotProps> = ({ t }) => card(t, 33.853, 'ENOUGH *MONEY?', [34.623, 34.873], 150);

export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S13" want="Real research ship at sea (stand-in)" search="oceanographic research vessel" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(35.663, 35.663), text: 'SOME OF IT', x: 960, y: 880, size: 62 },
      { at: ev(37.073, 35.663), text: 'SOME OF IT, YES', x: 960, y: 880, size: 62, accent: true },
    ]} />
  </g>
);

export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S14" want="Real ROV with visible thrusters, deployment or underwater (stand-in)" search="ROV thrusters underwater" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(37.38, 37.38), text: 'MORE SHIPS', x: 960, y: 880, size: 62 },
      { at: ev(38.494, 37.38), text: 'QUIETER THRUSTERS', x: 960, y: 880, size: 62, accent: true },
    ]} />
  </g>
);

/** dim red camera; the squid nearby does not react */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 39.733;
  const glow = 0.12 + 0.04 * Math.sin(t / 8);
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1.1)}>
        <path d="M 560 540 L 1500 260 V 820 Z" fill="#C4342B" opacity={glow} />
        <g stroke={DP.ink} strokeWidth={10} strokeLinejoin="round">
          <rect x={300} y={460} width={230} height={160} rx={22} fill="#3A4553" />
          <circle cx={545} cy={540} r={52} fill="#7A1F1B" />
        </g>
        <DpBigfin x={1450} y={430} scale={0.3} t={t} dim={0.5} />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(39.945, s0), text: 'DIM RED CAMERAS', x: 640, y: 880, size: 62, accent: true }]} />
      <Vig />
    </g>
  );
};

/** sensor floats hang in midwater while days pass */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 42.173;
  return (
    <g>
      <Water t={t} depth={4000} />
      <rect width={1920} height={1080} fill={DP.cyan} opacity={0.06 * (1 + Math.sin(t / 9))} />
      <g transform={camT(t, len, 1.05, 1.05, 960, 540, -80, 0)}>
        {[[420, 420], [960, 620], [1500, 380]].map(([x, y], i) => (
          <g key={x} transform={`translate(${x + Math.sin(t / 24 + i * 2) * 14} ${y + Math.sin(t / 17 + i) * 18})`} stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
            <path d="M 0 80 V 170" stroke="#8FA3B3" strokeWidth={10} />
            <rect x={-38} y={-80} width={76} height={160} rx={36} fill="#6F7C89" />
            <circle cx={0} cy={-98} r={18} fill={DP.yellow} />
          </g>
        ))}
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(42.537, s0), text: 'DRIFTING SENSORS', x: 960, y: 940, size: 62 },
        { at: ev(44.301, s0), text: 'WEEKS IN MIDWATER', x: 960, y: 940, size: 62, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S17" want="Real water sampling: CTD rosette, sample bottles or lab filtering (stand-in)" search="CTD rosette water sampling" t={t} len={len} />
    <ChipSeq t={t} chips={[
      { at: ev(47.587, 45.683), text: 'ENVIRONMENTAL DNA', x: 960, y: 880, size: 62 },
      { at: ev(49.2, 45.683), text: 'FROM THE WATER', x: 960, y: 880, size: 62, accent: true },
    ]} />
  </g>
);

/** camera, sensor and bottle icons move slowly down */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.543;
  const y = lerp(260, 620, easeInOut(clamp(t / len)));
  return (
    <g>
      <Water t={t} depth={lerp(2000, 6000, clamp(t / len))} fall={-3} />
      <path d="M 260 -40 V 1120 M 1660 -40 V 1120" stroke={DP.cyan} strokeWidth={5} strokeDasharray="22 18" opacity={0.5} />
      <g stroke={DP.ink} strokeWidth={8} strokeLinejoin="round">
        <g transform={`translate(560 ${y})`}><rect x={-90} y={-60} width={180} height={120} rx={18} fill="#3A4553" /><circle r={36} fill="#7A1F1B" /></g>
        <g transform={`translate(960 ${y + 80})`}><rect x={-36} y={-80} width={72} height={160} rx={34} fill="#6F7C89" /><circle cy={-98} r={18} fill={DP.yellow} /></g>
        <g transform={`translate(1360 ${y + 30})`}><path d="M -24 -90 H 24 V -60 L 48 -30 V 90 H -48 V -30 L -24 -60 Z" fill="#8FA3B3" /><rect x={-40} y={20} width={80} height={62} fill={DP.cyan} /></g>
      </g>
      <ChipSeq t={t} chips={[{ at: ev(50.968, s0), text: 'ALL OF THAT HELPS', x: 960, y: 960, size: 62, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Slot id="S19" want="Real research ship at dusk or in heavy sea (stand-in)" search="research vessel dusk" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="EXPEDITIONS COST FORTUNES" t={t - ev(55.235, 54.041)} size={60} accent />
  </g>
);

/** fragile squid beside a blank invoice that drifts away (not the motif) */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.723;
  const k = easeInOut(clamp((t - ev(58.793, s0)) / Math.max(1, len - ev(58.793, s0))));
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1.15, 1)}>
        <DpBigfin x={720} y={360} scale={0.4} t={t} dim={0.45} />
        <g transform={`translate(${lerp(1300, 1620, k)} ${lerp(520, 800, k)}) rotate(${lerp(-4, 22, k)})`} opacity={1 - 0.75 * k}>
          <rect x={-140} y={-190} width={280} height={380} rx={12} fill="#DDE5EC" stroke={DP.ink} strokeWidth={10} />
          {Array.from({ length: 6 }, (_, i) => <line key={i} x1={-90} y1={-120 + i * 48} x2={-90 + 110 + rnd(7, i) * 70} y2={-120 + i * 48} stroke="#7D8B99" strokeWidth={14} strokeLinecap="round" />)}
        </g>
      </g>
      <ChipSeq t={t} chips={[{ at: ev(58.433, s0), text: 'A SQUID DOESN’T PAY THE BILL', x: 960, y: 970, size: 56, accent: true }]} />
      <Vig />
    </g>
  );
};

// ---- seafloor grid, shared by S21 and S22 (schematic, deliberately well under a third) ----
const G22 = 103;
const COLS = 12;
const ROWS = 6;
const MAPPED = 18;
const Grid: React.FC<{ g: number }> = ({ g }) => {
  const s0 = 60.923;
  const fill = easeInOut(clamp((g - ev(61.643, s0)) / 60));
  const n = Math.round(MAPPED * fill);
  return (
    <g>
      {Array.from({ length: COLS * ROWS }, (_, i) => {
        const c = Math.floor(i / ROWS);
        const r = i % ROWS;
        return <rect key={i} x={360 + c * 100} y={240 + r * 100} width={100} height={100} fill={i < n ? DP.cyan : '#0B1622'} fillOpacity={i < n ? 0.55 : 0.7} stroke="#3C6A8A" strokeWidth={3} />;
      })}
      {fill > 0 && fill < 1 ? <line x1={360 + (n / ROWS) * 100} y1={220} x2={360 + (n / ROWS) * 100} y2={860} stroke={DP.yellow} strokeWidth={8} /> : null}
    </g>
  );
};

export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} depth={6000} />
    <g transform={camT(t, len, 1, 1, 960, 540, -50, 0)}>
      <Grid g={t} />
    </g>
    <DpLabelChip x={960} y={970} text="LESS THAN A THIRD MAPPED" t={t - ev(61.643, 60.923)} size={62} accent />
    <Vig />
  </g>
);

export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t + G22} depth={6000} />
    <g transform={`translate(-50 0) ${camT(t, len, 1, 0.92)}`}>
      <Grid g={t + G22} />
    </g>
    <DpLabelChip x={960} y={970} text="MODERN HIGH-RESOLUTION STANDARDS" t={t - ev(64.59, 64.377)} size={52} />
    <Vig />
  </g>
);
