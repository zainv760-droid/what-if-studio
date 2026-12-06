import React from 'react';
import { backOut, camT, clamp, easeInOut, easeOut, kf, rnd } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs } from '../../engine/dp';

// dp-megalodon-p08 + p09 helpers (claude-E). p09/common.tsx re-exports this file. Own file: nothing is imported from other Claudes' common files.

/** local frame of a voice moment: the shot starts 2 frames before its first word (plan.py LEAD), so t = 2 at the first word. */
export const ev = (sec: number, s0: number) => Math.round((sec - s0) * 30) + 2;

/** One continuous camera move: scale (and drift) around a point, over the shot's own length. */
export const Cam: React.FC<{ t: number; len: number; from?: number; to?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  t, len, from = 1, to = 1.1, cx = 960, cy = 540, dx = 0, dy = 0, children,
}) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return <g transform={`translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

/** A camera that travels between key positions: keys = [frame, cx, cy, scale]. One continuous move, eased between keys. */
export const Cam2: React.FC<{ t: number; keys: [number, number, number, number][]; children: React.ReactNode }> = ({ t, keys, children }) => {
  const cx = kf(t, keys.map((k) => [k[0], k[1]] as [number, number]));
  const cy = kf(t, keys.map((k) => [k[0], k[2]] as [number, number]));
  const s = kf(t, keys.map((k) => [k[0], k[3]] as [number, number]));
  return <g transform={camT(cx, cy, s)}>{children}</g>;
};

export const Dark: React.FC<{ c?: string }> = ({ c = '#050A12' }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill={c} />
  </g>
);

export const Vig: React.FC = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;

export const Dust: React.FC<{ t: number; n?: number; seed?: number; opacity?: number }> = ({ t, n = 26, seed = 5, opacity = 0.4 }) => (
  <DpBubbles t={t} n={n} seed={seed} rise={0.12} opacity={opacity} />
);

/** Yellow short caption (STYLE.md: short facts inside animation). t = frames since it appears. */
export const Cap: React.FC<{ x?: number; y?: number; text: string; t: number; size?: number }> = ({ x = 960, y = 960, text, t, size = 58 }) => {
  const k = easeOut(clamp(t / 10));
  const common = { x, y: y + (1 - k) * 14, textAnchor: 'middle' as const, fontFamily: DPFONT, fontWeight: 900, fontSize: size, letterSpacing: 4, opacity: k };
  return (
    <g>
      <text {...common} fill={DP.ink} stroke={DP.ink} strokeWidth={12} strokeLinejoin="round">{text}</text>
      <text {...common} fill={DP.yellow}>{text}</text>
    </g>
  );
};

// ---------------------------------------------------------------- small props

/** A small flat fish (dark outline), facing right. Origin = centre. */
export const Fish: React.FC<{ x: number; y: number; s?: number; flip?: boolean; t?: number; c?: string }> = ({ x, y, s = 1, flip = false, t = 0, c = '#8FB5C4' }) => {
  const w = Math.sin(t / 5) * 6;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`} stroke={DP.ink} strokeWidth={5} strokeLinejoin="round">
      <path d={`M -40 0 L -70 ${-22 + w} L -66 0 L -70 ${22 - w} Z`} fill={c} />
      <ellipse cx={0} cy={0} rx={44} ry={24} fill={c} />
      <circle cx={24} cy={-5} r={5} fill={DP.ink} stroke="none" />
    </g>
  );
};

/** A fish crate: slatted box with a fish icon. Origin = bottom centre. */
export const Crate: React.FC<{ x: number; y: number; s?: number; k?: number }> = ({ x, y, s = 1, k = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={k} stroke={DP.ink} strokeWidth={6} strokeLinejoin="round">
    <rect x={-80} y={-84} width={160} height={84} rx={6} fill="#3A4652" />
    <line x1={-80} y1={-56} x2={80} y2={-56} />
    <line x1={-80} y1={-28} x2={80} y2={-28} />
    <ellipse cx={0} cy={-44} rx={34} ry={14} fill="#CFE3EA" strokeWidth={4} />
    <path d="M 30 -44 L 50 -56 L 50 -32 Z" fill="#CFE3EA" strokeWidth={4} />
  </g>
);

/** Simple box truck, side view, facing left, ground y = 0, rear door open to the right. Origin = bottom centre of the box. */
export const Truck: React.FC<{ x: number; y: number; s?: number; t?: number; door?: number; crates?: number }> = ({ x, y, s = 1, t = 0, door = 1, crates = 1 }) => {
  const spin = (t * 9) % 360;
  const Wheel = ({ cx }: { cx: number }) => (
    <g transform={`translate(${cx} -34)`}>
      <circle r={44} fill="#0A0F18" stroke={DP.ink} strokeWidth={6} />
      <circle r={20} fill="#2A313A" stroke={DP.ink} strokeWidth={4} />
      <g transform={`rotate(${spin})`}>
        <line x1={-20} y1={0} x2={20} y2={0} stroke={DP.white} strokeOpacity={0.6} strokeWidth={4} />
      </g>
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} strokeLinejoin="round">
      {/* cargo box */}
      <rect x={-300} y={-300} width={560} height={240} rx={10} fill="#2C3A48" stroke={DP.ink} strokeWidth={8} />
      <rect x={-290} y={-290} width={540} height={220} rx={6} fill="#0B1118" opacity={0.8 * door} />
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={crates}>
          <Crate x={-210 + i * 160} y={-70} s={0.8} />
          {i < 2 ? <Crate x={-130 + i * 160} y={-134} s={0.8} /> : null}
        </g>
      ))}
      {/* open door swung out at the rear */}
      <polygon points={`260,-300 ${260 + 90 * door},-310 ${260 + 90 * door},-70 260,-60`} fill="#34414F" stroke={DP.ink} strokeWidth={7} />
      {/* cab */}
      <path d="M -300 -60 L -300 -230 L -390 -230 L -450 -140 L -450 -60 Z" fill="#364554" stroke={DP.ink} strokeWidth={8} />
      <path d="M -380 -216 L -330 -216 L -330 -140 L -432 -140 Z" fill="#9FD8EA" opacity={0.35} stroke={DP.ink} strokeWidth={5} />
      <rect x={-460} y={-76} width={730} height={22} rx={6} fill="#10161E" stroke={DP.ink} strokeWidth={6} />
      <Wheel cx={-370} />
      <Wheel cx={120} />
      <Wheel cx={210} />
    </g>
  );
};

/** A whale silhouette used only as a dashed GHOST (what is NOT on the truck). Origin = centre, ~760 long, faces right. */
export const WhaleGhost: React.FC<{ x: number; y: number; s?: number; k?: number; t?: number }> = ({ x, y, s = 1, k = 1, t = 0 }) => {
  const sway = Math.sin(t / 26) * 6;
  return (
    <g transform={`translate(${x} ${y + sway}) scale(${s})`} opacity={k} fill="#fff" fillOpacity={0.08} stroke="#fff" strokeOpacity={0.8} strokeWidth={6} strokeDasharray="18 12" strokeLinejoin="round">
      <path d="M 380 20 C 380 -50 300 -110 160 -118 C 0 -126 -180 -90 -300 -30 L -350 -90 L -380 -110 L -366 -10 L -380 90 L -350 70 L -300 30 C -180 100 0 120 160 96 C 300 80 380 70 380 20 Z" />
      <path d="M 120 70 C 80 130 10 170 -50 180 C -30 130 0 100 30 80 Z" />
    </g>
  );
};

/** Orange X ("not"): two strokes that draw on. p = 0..1. */
export const NoX: React.FC<{ x: number; y: number; r?: number; p: number }> = ({ x, y, r = 130, p }) => {
  const a = easeOut(clamp(p * 2));
  const b = easeOut(clamp(p * 2 - 1));
  return (
    <g stroke={DP.orange} strokeWidth={26} strokeLinecap="round" opacity={clamp(p * 6)}>
      <line x1={x - r} y1={y - r} x2={x - r + 2 * r * a} y2={y - r + 2 * r * a} />
      <line x1={x + r} y1={y - r} x2={x + r - 2 * r * b} y2={y - r + 2 * r * b} />
    </g>
  );
};

/** Seven day tiles in a row; tile i flips on at frame start + i * gap. Plain tiles, no numbers. */
export const DayTiles: React.FC<{ t: number; start: number; gap?: number; x?: number; y?: number }> = ({ t, start, gap = 5, x = 960, y = 970 }) => (
  <g transform={`translate(${x} ${y})`}>
    {Array.from({ length: 7 }, (_, i) => {
      const k = backOut(clamp((t - start - i * gap) / 8));
      return (
        <g key={i} transform={`translate(${(i - 3) * 118} 0) scale(1 ${k})`} opacity={clamp(k * 2)}>
          <rect x={-48} y={-40} width={96} height={80} rx={12} fill={DP.chip} stroke={DP.white} strokeOpacity={0.7} strokeWidth={5} />
          <rect x={-48} y={-40} width={96} height={22} rx={10} fill={DP.orange} />
          <circle cx={0} cy={14} r={12} fill={DP.white} fillOpacity={0.85} />
        </g>
      );
    })}
  </g>
);

/** A long grocery receipt: unrolls from the top (p 0..1), rows are bars (no numbers), a TOTAL row of question marks at the end. */
export const Receipt: React.FC<{ x?: number; y?: number; p: number; t: number }> = ({ x = 960, y = -200, p, t }) => {
  const len = 1900 * easeOut(clamp(p));
  const rows = 30;
  const flutter = Math.sin(t / 3.2) * 3 * clamp(p);
  return (
    <g transform={`translate(${x + flutter} ${y})`}>
      <rect x={-210} y={0} width={420} height={len} fill="#E9EEF2" stroke={DP.ink} strokeWidth={7} />
      {Array.from({ length: rows }, (_, i) => {
        const yy = 70 + i * 58;
        if (yy > len - 160) return null;
        const w = 120 + rnd(4, i) * 150;
        return (
          <g key={i}>
            <rect x={-170} y={yy} width={w} height={16} rx={4} fill="#3A4652" />
            <rect x={110} y={yy} width={60} height={16} rx={4} fill="#3A4652" />
          </g>
        );
      })}
      {len > 700 ? (
        <text x={0} y={len - 60} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={64} letterSpacing={4} fill={DP.orange}>
          TOTAL ???
        </text>
      ) : null}
    </g>
  );
};

/** A menu board with question marks (the menu is unknown). k = 0..1 draw on. */
export const MenuBoard: React.FC<{ x?: number; y?: number; k: number; t: number }> = ({ x = 960, y = 520, k, t }) => {
  const rows = [0, 1, 2, 3];
  return (
    <g transform={`translate(${x} ${y}) scale(${0.8 + 0.2 * easeOut(k)})`} opacity={clamp(k * 3)}>
      <rect x={-380} y={-300} width={760} height={620} rx={24} fill="#0E151E" stroke={DP.white} strokeOpacity={0.8} strokeWidth={8} />
      <rect x={-352} y={-272} width={704} height={564} rx={14} fill="none" stroke={DP.white} strokeOpacity={0.25} strokeWidth={3} />
      <text x={0} y={-170} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={96} letterSpacing={14} fill={DP.white}>MENU</text>
      <line x1={-250} y1={-130} x2={250} y2={-130} stroke={DP.orange} strokeWidth={8} strokeLinecap="round" />
      {rows.map((i) => {
        const a = clamp((k * 6 - i) / 1.4);
        const wob = Math.sin(t / 9 + i * 1.7) * 4;
        return (
          <g key={i} opacity={a} transform={`translate(0 ${-50 + i * 90})`}>
            <line x1={-250} y1={36} x2={-60} y2={36} stroke={DP.white} strokeOpacity={0.35} strokeWidth={4} strokeDasharray="4 12" strokeLinecap="round" />
            <text x={200} y={26 + wob} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={76} fill={DP.yellow}>?</text>
          </g>
        );
      })}
    </g>
  );
};

/** Two vertical bars on one baseline (sliver vs huge), NO numbers on the bars; chips carry the number. g 0..1 grows the big one. */
export const Bars: React.FC<{ g: number; baseY?: number }> = ({ g, baseY = 900 }) => (
  <g>
    <line x1={420} y1={baseY} x2={1500} y2={baseY} stroke={DP.white} strokeOpacity={0.4} strokeWidth={4} />
    <rect x={560} y={baseY - 14} width={170} height={14} fill={DP.white} stroke={DP.ink} strokeWidth={4} />
    <rect x={1010} y={baseY - 720 * g} width={230} height={720 * g} rx={6} fill={DP.cyan} fillOpacity={0.9} stroke={DP.ink} strokeWidth={6} />
  </g>
);

// ---------------------------------------------------------------- THE AQUARIUM CUTAWAY (S19-S21): pumps, lights, heater, cables, all electric

export const CUT = {
  pump: { x: 250, y: 600 },
  lights: { x: 960, y: 150 },
  heater: { x: 1340, y: 470 },
  cableFloor: { x: 900, y: 770 },
  cableGlass: { x: 1500, y: 430 },
  box: { x: 90, y: 400 },
};
// cable routes (world coordinates): power box -> floor channel -> up behind the glass at the right -> lights and heater
const CAB_FLOOR = 'M 120 470 L 120 770 L 1500 770';
const CAB_GLASS = 'M 1500 770 L 1500 120 L 1160 120';
const CAB_PUMP = 'M 120 700 L 250 700';
const CAB_HEAT = 'M 1500 470 L 1340 470';

/** One cable with a pulse of light travelling along it. power 0..1 = how bright; hl 0..1 = highlighted (thicker, orange). */
const Cable: React.FC<{ d: string; t: number; power: number; hl: number; phase?: number }> = ({ d, t, power, hl, phase = 0 }) => (
  <g fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d={d} stroke={DP.ink} strokeWidth={22} />
    <path d={d} stroke="#3A4652" strokeWidth={12} />
    {power > 0 ? (
      <path d={d} stroke={hl > 0.3 ? DP.orange : DP.cyan} strokeWidth={6 + 6 * hl} strokeOpacity={0.9 * power} strokeDasharray="26 54" strokeDashoffset={-((t * 5 + phase) % 80)} />
    ) : null}
  </g>
);

/**
 * AQUARIUM CUTAWAY, side view. Children go inside the water. hl = highlights {pump, lights, heater, cable}, 0..1 each; power 0..1 turns the cable pulses on.
 * Everything is a function of t. The chip targets are in CUT.
 */
export const Cutaway: React.FC<{ t: number; power?: number; hl?: { pump?: number; lights?: number; heater?: number; cable?: number }; children?: React.ReactNode }> = ({ t, power = 0.35, hl = {}, children }) => {
  const h = { pump: 0, lights: 0, heater: 0, cable: 0, ...hl };
  const glowL = 0.35 + 0.65 * h.lights;
  return (
    <g>
      <DpDefs />
      <rect width={1920} height={1080} fill="#060B12" />
      {/* back wall + concrete floor slab with the cable channel */}
      <rect x={0} y={800} width={1920} height={280} fill="#0B121B" />
      <rect x={0} y={730} width={1920} height={70} fill="#18222D" stroke={DP.ink} strokeWidth={6} />
      <rect x={60} y={752} width={1500} height={36} rx={8} fill="#0A0F16" stroke={DP.ink} strokeWidth={4} />
      {/* lights: bar above the tank + cones */}
      <g>
        <polygon points="700,130 1220,130 1400,640 520,640" fill="#CFEFFF" opacity={0.05 + 0.1 * glowL} style={{ mixBlendMode: 'screen' }} />
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={700 + i * 180} y={110} width={140} height={34} rx={10} fill={h.lights > 0.3 ? '#FFF3B8' : '#9AA7B2'} stroke={DP.ink} strokeWidth={6} />
            <ellipse cx={770 + i * 180} cy={150} rx={80} ry={14} fill="#FFF3B8" opacity={0.2 + 0.6 * h.lights} style={{ mixBlendMode: 'screen' }} />
          </g>
        ))}
      </g>
      {/* tank */}
      <rect x={510} y={230} width={900} height={500} rx={10} fill="#0B2F55" stroke={DP.ink} strokeWidth={10} />
      <svg x={520} y={240} width={880} height={480} viewBox="0 0 1920 1080" preserveAspectRatio="xMidYMid slice">
        <rect width={1920} height={1080} fill="url(#dpOcean-mid)" />
        <DpBubbles t={t} n={14} />
        {children}
      </svg>
      <rect x={520} y={240} width={880} height={480} fill="none" stroke="#9FD8EA" strokeOpacity={0.4} strokeWidth={4} />
      {/* heater: slim tube in the water with a red glowing tip */}
      <g transform={`translate(${CUT.heater.x} ${CUT.heater.y})`} stroke={DP.ink} strokeWidth={6}>
        <rect x={-14} y={-210} width={28} height={420} rx={12} fill="#6E7C88" />
        <rect x={-14} y={90} width={28} height={120} rx={12} fill={h.heater > 0.2 ? DP.orange : '#8A4A2A'} />
        <circle cx={0} cy={150} r={70 * (0.5 + h.heater)} fill={DP.orange} opacity={0.14 + 0.3 * h.heater} stroke="none" style={{ mixBlendMode: 'screen' }} />
      </g>
      {/* pump room at the left: pump with a pipe into the tank */}
      <g>
        <rect x={40} y={560} width={420} height={170} rx={14} fill="#0E151E" stroke={DP.ink} strokeWidth={8} />
        <g transform={`translate(${CUT.pump.x} ${CUT.pump.y + 20})`} stroke={DP.ink} strokeWidth={7}>
          <rect x={-90} y={-30} width={180} height={90} rx={14} fill={h.pump > 0.3 ? '#4A6A82' : '#34414F'} />
          <circle cx={-40} cy={15} r={34} fill="#1A2530" />
          <g transform={`translate(-40 15) rotate(${(t * 14) % 360})`}>
            {[0, 120, 240].map((a) => <rect key={a} x={-5} y={-30} width={10} height={30} fill={DP.white} fillOpacity={0.7} transform={`rotate(${a})`} stroke="none" />)}
          </g>
          <path d="M 90 10 H 140 V -90 H 270" fill="none" stroke="#6E7C88" strokeWidth={26} />
          <path d="M 90 10 H 140 V -90 H 270" fill="none" stroke={DP.ink} strokeWidth={6} />
          <path d="M 120 -70 V -90" stroke={DP.cyan} strokeWidth={5} strokeDasharray="12 16" strokeDashoffset={-(t * 3)} />
        </g>
      </g>
      {/* power box */}
      <g transform={`translate(${CUT.box.x} ${CUT.box.y})`} stroke={DP.ink} strokeWidth={7}>
        <rect x={-50} y={-70} width={100} height={150} rx={10} fill="#2A313A" />
        <path d="M 6 -44 L -20 6 H 4 L -8 52 L 26 -8 H 2 Z" fill={DP.yellow} stroke="none" />
      </g>
      {/* cables on top of everything else */}
      <Cable d={CAB_FLOOR} t={t} power={power} hl={h.cable} />
      <Cable d={CAB_GLASS} t={t} power={power} hl={h.cable} phase={30} />
      <Cable d={CAB_PUMP} t={t} power={power} hl={h.pump} phase={10} />
      <Cable d={CAB_HEAT} t={t} power={power} hl={h.heater} phase={50} />
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};
