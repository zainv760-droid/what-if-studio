import React from 'react';
import {
  kf, clamp, lerp, easeOut, backOut, camT, Basement, BASEMENT, BasementStage, Glow, Tag, SCH, SchLabel, CountUp, FONT, ShotProps,
  FloatLabel, DizzyStars, Dial,
} from '../../engine';
import { headOf, ChapterCard } from '../wake-p01/shots';
import { STAGE, SPOT, YOU, standAt, DayCard, RED } from '../bunker-p01/shots';
import { Room, YouClose, YOUSPOT } from '../bunker-p04/shots';
import { Card, SchFrame, Cross, Jug } from '../bunker-p05/shots';
import { stand } from '../../engine';

// "bunker" part 06: "Five: the stuffy air". Day 20: head pounds, sweaty hands, racing heart, breathing the same air over
// and over, a shut car on a hot day. Every breath adds carbon dioxide; OSHA limit 5,000 ppm (8-h average), 40,000 ppm is
// immediately dangerous to life (NIOSH IDLH). "That's real." The walls tilt, the same can label again and again, no
// window, one thin vent pipe, you crank the little fan (it squeaks), hold your breath, laugh, cough, stop laughing;
// the headache isn't boredom, the room is talking: open a door. You don't.
// Cast: YOU = pip. Stage: STAGE.sealed with tally 20.

const R = BASEMENT;
const AIR: BasementStage = { ...STAGE.sealed, tally: 20 };
const INK = '#1A1622';
const BLUE = '#6FB8E8';
const AIRC = '#BFE6FF';
const VENT = R.P(0.965, 0.25, 0.03);

// ---------------------------------------------------------------- S1 - S2
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="5" name="THE STUFFY AIR" bg={<g transform={camT(VENT.x - 120, VENT.y + 60, 1.9)}><Basement t={t + 1200} id="a1" stage={AIR} /></g>} />
);
export const S2: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={20} marks={20} />;

// ---------------------------------------------------------------- S3: your head pounds
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const beat = (t % 9) / 9;
  return (
    <YouClose t={t} len={len} id="a3" stage={AIR} z={[3.2, 3.5]} dx={-60} face={[[0, 'worried'], [14, 'tired']]} pose={{ yaw: 0.25, look: 0.3, headTilt: Math.sin(t / 4.5) * 5 }}
      over={
        <g>
          {[0, 1, 2].map((i) => {
            const p = ((t + i * 3) % 9) / 9;
            return <ellipse key={i} cx={940} cy={470} rx={260 + p * 190 + i * 44} ry={300 + p * 190 + i * 44} fill="none" stroke={RED} strokeWidth={14 * (1 - p)} opacity={0.85 * (1 - p) * clamp(t / 4)} />;
          })}
          <rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={0.1 * (1 - beat)} style={{ mixBlendMode: 'screen' }} />
        </g>
      } />
  );
};

// ---------------------------------------------------------------- S4: your hands feel sweaty
const Palm: React.FC<{ x: number; y: number; rot: number; flip?: boolean; s?: number }> = ({ x, y, rot, flip, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${flip ? -s : s} ${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    {[[-110, -150, -8], [-40, -190, -2], [30, -190, 3], [100, -160, 9]].map(([fx, fy, r], i) => (
      <rect key={i} x={fx - 30} y={fy} width={60} height={150} rx={30} fill="#F2C9A5" transform={`rotate(${r} ${fx} ${fy + 120})`} />
    ))}
    <rect x={-62} y={-30} width={64} height={190} rx={32} fill="#F2C9A5" transform="translate(-150 -10) rotate(52)" />
    <path d="M -150 -40 Q -150 160 0 170 Q 150 160 150 -40 Z" fill="#F2C9A5" />
    <path d="M -90 -10 Q 0 30 90 -10" fill="none" stroke="#B88E6A" strokeWidth={6} />
  </g>
);
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#4A4062" glow="#FFE3C0">
    <Palm x={640} y={640} rot={-8} s={1.5} />
    <Palm x={1280} y={640} rot={8} flip s={1.5} />
    {Array.from({ length: 12 }).map((_, i) => {
      const ph = ((t * 0.035 + i * 0.37) % 1);
      const bx = [520, 700, 600, 760, 440, 640, 1200, 1340, 1280, 1420, 1160, 1260][i];
      const by = 640 + (i % 3) * 36 - 60;
      return <path key={i} d={`M ${bx} ${by + ph * 360} q 14 34 0 52 q -14 -18 0 -52 Z`} fill={BLUE} stroke={INK} strokeWidth={4} opacity={clamp(t / 6) * (1 - ph * 0.7)} />;
    })}
  </Card>
);

// ---------------------------------------------------------------- S5: your heart races
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const beat = Math.max(0, Math.sin((t / 7) * Math.PI * 2));
  const k = 1 + 0.16 * beat * beat;
  const pts: string[] = [];
  for (let x = 0; x <= 1920; x += 8) {
    const u = ((x + t * 34) % 300) / 300;
    const y = u < 0.55 ? 0 : u < 0.6 ? -70 : u < 0.65 ? 150 : u < 0.7 ? -30 : 0;
    pts.push(`${x} ${900 + y}`);
  }
  return (
    <Card t={t} len={len} bg="#4A2230" glow="#FF6A5A">
      <g transform={`translate(960 470) scale(${k * 2.1})`}>
        <path d="M 0 150 C -190 20 -190 -120 -80 -130 C -30 -135 0 -100 0 -70 C 0 -100 30 -135 80 -130 C 190 -120 190 20 0 150 Z" fill="#E0463A" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <path d="M -110 -80 Q -150 -50 -140 -10" fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" opacity={0.35} />
      </g>
      <path d={`M ${pts.join(' L ')}`} fill="none" stroke="#FFD6C8" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" />
    </Card>
  );
};

// ---------------------------------------------------------------- S6: breathing the same air
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.45);
  const h = headOf(standAt(sp, { yaw: 0.3 }) as { x: number; y: number; scale: number; yaw?: number });
  const ring = (rot: number) => (
    <g transform={`translate(${h.x + 20} ${h.y - 10}) rotate(${rot})`} fill="none" stroke={AIRC} strokeWidth={9} strokeLinecap="round" opacity={0.85}>
      <path d="M -190 0 A 190 150 0 0 1 150 -90" /><path d="M 190 0 A 190 150 0 0 1 -150 90" />
      <path d="M 150 -90 l -34 -2 M 150 -90 l -8 30 M -150 90 l 34 2 M -150 90 l 8 -30" />
    </g>
  );
  return (
    <Room t={t} len={len} id="a6" stage={AIR} cx={sp.x} cy={sp.y - 150} z={[2.0, 2.2]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.3, look: 0.4, tilt: Math.sin(t / 7) * 2, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), face: [[0, 'tired']] }]}>
      {ring(t * 7)}
    </Room>
  );
};

// ---------------------------------------------------------------- S7: over and over
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2B3E58" glow={AIRC}>
    <g transform={`translate(960 540) rotate(${t * 9})`} fill="none" stroke={AIRC} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round">
      <path d="M -330 0 A 330 330 0 0 1 250 -216" /><path d="M 330 0 A 330 330 0 0 1 -250 216" />
      <path d="M 250 -216 l -96 -10 M 250 -216 l -28 90 M -250 216 l 96 10 M -250 216 l 28 -90" />
    </g>
    <g transform={`translate(960 540) scale(${1 + Math.sin(t / 5) * 0.05})`}>
      {[[-70, 20, 90], [20, -20, 110], [110, 24, 85], [30, 50, 100], [-30, 50, 80]].map(([cx, cy, r], i) => <circle key={i} cx={cx} cy={cy} r={r} fill="#E8F3FB" />)}
    </g>
    <FloatLabel x={1460} y={260} t={t - 4} text="x1" /><FloatLabel x={1500} y={330} t={t - 14} text="x2" /><FloatLabel x={1460} y={400} t={t - 24} text="x3" />
  </Card>
);

// ---------------------------------------------------------------- S8: a shut car on a hot day
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const m = easeOut(clamp(t / (len - 8)));
  return (
    <Card t={t} len={len} bg="#7A4A2A" glow="#FFB15A">
      <g transform={`translate(1560 250) rotate(${t * 1.5})`}>
        <circle r={86} fill="#FFD84A" stroke={INK} strokeWidth={7} />
        {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -118 L 0 -158" stroke="#FFD84A" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
      </g>
      <g transform={`translate(900 700) scale(${backOut(clamp(t / 7)) * 1.9})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <ellipse cx={0} cy={118} rx={380} ry={16} fill="#000" opacity={0.3} stroke="none" />
        <path d="M -330 70 L -330 -10 Q -330 -40 -290 -48 L -170 -60 L -100 -140 Q -90 -155 -70 -155 L 130 -155 Q 150 -155 160 -140 L 230 -60 L 320 -48 Q 340 -45 340 -10 L 340 70 Z" fill="#C2563E" />
        <path d="M -90 -62 L -58 -132 L 120 -132 L 158 -62 Z" fill="#8EC9E8" fillOpacity={0.85} />
        <path d="M 30 -132 L 30 -62" />
        <path d="M -86 -62 L -52 -122" stroke="#FFFFFF" strokeWidth={9} opacity={0.4} />
        <circle cx={-190} cy={72} r={52} fill="#2A2630" /><circle cx={-190} cy={72} r={22} fill="#9AA0AA" />
        <circle cx={220} cy={72} r={52} fill="#2A2630" /><circle cx={220} cy={72} r={22} fill="#9AA0AA" />
      </g>
      {[0, 1, 2, 3].map((i) => {
        const ph = ((t * 0.03 + i * 0.25) % 1);
        const x = 640 + i * 190;
        return <path key={i} d={`M ${x} ${470 - ph * 150} q 26 -26 0 -52 q -26 -26 0 -52`} fill="none" stroke="#FFD9A0" strokeWidth={11} strokeLinecap="round" opacity={Math.sin(ph * Math.PI) * 0.85} />;
      })}
      <g transform="translate(250 560)">
        <rect x={-34} y={-250} width={68} height={420} rx={34} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
        <circle cy={170} r={56} fill="#E0463A" stroke={INK} strokeWidth={7} />
        <rect x={-14} y={lerp(120, -210, m)} width={28} height={lerp(50, 380, m)} rx={14} fill="#E0463A" />
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S9 - S10: every breath adds carbon dioxide
const Person: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={SCH.line} strokeWidth={9} strokeLinecap="round">
    <circle cx={0} cy={-110} r={44} /><path d="M 0 -66 L 0 60 M -70 -20 L 0 -40 L 70 -20 M 0 60 L -50 160 M 0 60 L 50 160" />
  </g>
);
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="a9">
    <Person x={620} y={560} s={2.3} />
    {Array.from({ length: 7 }).map((_, i) => {
      const ph = clamp((t - 6 - i * 3) / 22);
      return ph > 0 && ph < 1 ? <circle key={i} cx={760 + ph * 520 + (i % 2) * 30} cy={400 + Math.sin(i * 2 + ph * 5) * 40} r={16 + ph * 22} fill="none" stroke={SCH.live} strokeWidth={7} opacity={1 - ph * 0.5} /> : null;
    })}
    <SchLabel x={960} y={210} t={t - 4} text="EVERY BREATH" size={72} />
    <SchLabel x={1380} y={760} t={t - 18} text="+ CO2" size={90} color={SCH.live} />
  </SchFrame>
);

const Atom: React.FC<{ x: number; y: number; r: number; fill: string; ch: string; t: number }> = ({ x, y, r, fill, ch, t }) => (
  <g transform={`translate(${x} ${y}) scale(${backOut(clamp(t / 7))})`}>
    <circle r={r} fill={fill} stroke={INK} strokeWidth={8} />
    <text y={r * 0.34} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={r * 1.0} fill={INK}>{ch}</text>
  </g>
);
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="a10">
    <g stroke={SCH.line} strokeWidth={9} strokeLinecap="round" opacity={clamp((t - 8) / 4)}>
      <path d="M 740 520 L 850 520 M 740 560 L 850 560 M 1070 520 L 1180 520 M 1070 560 L 1180 560" />
    </g>
    <Atom x={700} y={540} r={100} fill="#E0463A" ch="O" t={t - 4} />
    <Atom x={960} y={540} r={110} fill="#9AA0AA" ch="C" t={t} />
    <Atom x={1220} y={540} r={100} fill="#E0463A" ch="O" t={t - 8} />
    <SchLabel x={960} y={250} t={t - 2} text="CARBON DIOXIDE" size={72} />
    <text x={960} y={860} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={190} fill={SCH.live} opacity={clamp((t - 14) / 3)}>CO<tspan fontSize={110} dy={30}>2</tspan></text>
  </SchFrame>
);

// ---------------------------------------------------------------- S11 - S13: 5,000 ppm limit, an 8 h average, 40,000 ppm
const BAR = { x0: 300, x1: 1620, y: 640 };
const barX = (ppm: number) => lerp(BAR.x0, BAR.x1, ppm / 40000);
const PpmBar: React.FC<{ t: number; fill: number; col: string }> = ({ t, fill, col }) => (
  <g opacity={clamp(t / 4)}>
    <rect x={BAR.x0} y={BAR.y - 40} width={BAR.x1 - BAR.x0} height={80} rx={40} fill="#0B1220" stroke={SCH.dim} strokeWidth={6} />
    <rect x={BAR.x0 + 6} y={BAR.y - 34} width={Math.max(0, barX(fill) - BAR.x0 - 12)} height={68} rx={34} fill={col} />
    {[0, 10000, 20000, 30000, 40000].map((v) => (
      <g key={v}>
        <path d={`M ${barX(v)} ${BAR.y + 56} l 0 22`} stroke={SCH.dim} strokeWidth={5} />
        <text x={barX(v)} y={BAR.y + 124} textAnchor="middle" fontFamily={FONT.ui} fontSize={38} fill={SCH.dim}>{v === 0 ? '0' : `${v / 1000}K`}</text>
      </g>
    ))}
  </g>
);
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const f = easeOut(clamp((t - 6) / 40)) * 5000;
  return (
    <SchFrame t={t} len={len} id="a11">
      <SchLabel x={960} y={200} t={t - 2} text="THE LEGAL LIMIT" size={72} />
      <PpmBar t={t} fill={f} col={SCH.live} />
      <g opacity={clamp((t - 26) / 4)} transform={`translate(${barX(5000)} ${BAR.y - 70})`}>
        <path d="M 0 0 L -18 -36 L 18 -36 Z" fill={SCH.live} />
        <path d="M 0 0 L 0 90" stroke={SCH.live} strokeWidth={6} strokeDasharray="10 8" />
      </g>
      <CountUp x={960} y={430} t={t - 44} to={5000} dur={22} size={210} color={SCH.live} />
      <SchLabel x={960} y={850} t={t - 66} text="PARTS PER MILLION" size={64} color={SCH.line} />
    </SchFrame>
  );
};
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const pts: string[] = [];
  for (let i = 0; i <= 60; i++) {
    const x = 330 + i * 21.5;
    pts.push(`${x} ${600 - 70 * Math.sin(i / 4.2) - 36 * Math.sin(i / 1.7)}`);
  }
  const d = `M ${pts.join(' L ')}`;
  const p = easeOut(clamp((t - 6) / 30));
  return (
    <SchFrame t={t} len={len} id="a12">
      <SchLabel x={960} y={220} t={t - 2} text="AVERAGED OVER A WORKDAY" size={64} />
      <path d={d} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - p} stroke={SCH.live} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 330 600 L 1620 600" stroke={SCH.line} strokeWidth={6} strokeDasharray="22 14" opacity={clamp((t - 26) / 4)} />
      <g opacity={clamp((t - 14) / 5)} stroke={SCH.dim} strokeWidth={6} fill="none" strokeLinecap="round">
        <path d="M 330 790 L 330 830 L 1620 830 L 1620 790" />
      </g>
      <SchLabel x={975} y={900} t={t - 14} text="8 HOURS" size={58} color={SCH.dim} />
      <g transform="translate(1700 300)" opacity={clamp((t - 8) / 5)}>
        <circle r={70} fill="none" stroke={SCH.line} strokeWidth={8} />
        <path d={`M 0 0 L 0 -46`} stroke={SCH.line} strokeWidth={8} strokeLinecap="round" />
        <path d="M 0 0 L 34 0" stroke={SCH.live} strokeWidth={8} strokeLinecap="round" transform={`rotate(${t * 6})`} />
      </g>
    </SchFrame>
  );
};
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const f = lerp(5000, 40000, easeOut(clamp((t - 2) / 26)));
  return (
    <SchFrame t={t} len={len} id="a13">
      <PpmBar t={t + 10} fill={f} col={f > 30000 ? RED : SCH.live} />
      <CountUp x={960} y={430} t={t - 2} to={40000} dur={26} size={230} color={RED} />
      <SchLabel x={960} y={200} t={t - 2} text="AT FORTY THOUSAND" size={72} />
      <SchLabel x={960} y={850} t={t - 14} text="PARTS PER MILLION" size={52} color={SCH.dim} />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S14: immediately dangerous to life
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp(t / 7));
  const blink = Math.floor(t / 6) % 2 ? 1 : 0.55;
  const shake = t > 20 ? Math.sin(t * 2.4) * 5 : 0;
  return (
    <Card t={t} len={len} bg="#4A1414" glow="#FF6A5A">
      <g transform={`translate(${960 + shake} 570) scale(${k * 2.2})`} strokeLinejoin="round" strokeLinecap="round">
        <path d="M 0 -210 L 200 130 L -200 130 Z" fill="#FFD84A" stroke={INK} strokeWidth={14} />
        <path d="M 0 -150 L 140 95 L -140 95 Z" fill="none" stroke={INK} strokeWidth={8} opacity={0.35} />
        <circle cx={0} cy={-26} r={50} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
        <rect x={-30} y={10} width={60} height={34} rx={8} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
        <circle cx={-18} cy={-28} r={13} fill={INK} /><circle cx={18} cy={-28} r={13} fill={INK} />
        <path d="M -12 12 L -12 40 M 0 12 L 0 40 M 12 12 L 12 40" stroke={INK} strokeWidth={5} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill={RED} opacity={0.12 * blink} style={{ mixBlendMode: 'screen' }} />
      <Tag x={960} y={950} t={t - 14} text="DANGER TO LIFE" />
    </Card>
  );
};

// ---------------------------------------------------------------- S15: That's real.
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="a15">
    <g transform="translate(960 540) scale(2.4) translate(-960 -540)"><Tag x={960} y={540} t={t - 2} text="THAT'S REAL" mark="check" markT={14} /></g>
  </SchFrame>
);

// ---------------------------------------------------------------- S16 - S17: the walls tilt, just a little
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  const tilt = easeOut(clamp(t / (len - 4))) * 7;
  return (
    <g transform={`rotate(${tilt} 960 540)`}>
      <Room t={t} len={len} id="a16" stage={AIR} cx={sp.x + 30} cy={sp.y - 110} z={[1.9, 2.0]}
        who={[{ look: YOU, pose: standAt(sp, { yaw: 0.3, look: 0.3, tilt: -tilt * 0.8, armL: { a: 24, b: -6 }, armR: { a: 22, b: -6 } }), face: [[0, 'worried'], [14, 'dizzy']] }]} />
    </g>
  );
};
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={`rotate(${3 + Math.sin(t / 4) * 1.5} 960 540)`}>
    <YouClose t={t} len={len} id="a17" stage={AIR} z={[3.9, 4.2]} face={[[0, 'dizzy']]} pose={{ yaw: -0.2, look: -0.4, headTilt: -8 }}
      over={<g transform="translate(960 250)"><DizzyStars x={0} y={0} t={t} rx={190} ry={60} /></g>} />
  </g>
);

// ---------------------------------------------------------------- S18 - S19: the same can label, again, and again
const CanLabel: React.FC<{ t: number; len: number; pass: number; scale: number; rot?: number; bg: string }> = ({ t, len, pass, scale, rot = 0, bg }) => {
  const cyc = 22;
  const u = (t % cyc) / cyc;
  const row = Math.floor((t / cyc) % 3);
  return (
    <Card t={t} len={len} bg={bg} glow="#E9C46A">
      <rect x={-400} y={880} width={2720} height={600} fill="#2E2E3A" />
      <g transform={`translate(960 900) rotate(${rot}) scale(${scale})`}>
        <ellipse cx={8} cy={4} rx={230} ry={24} fill="#000" opacity={0.35} />
        <rect x={-210} y={-560} width={420} height={560} rx={16} fill="#9AA0AA" stroke={INK} strokeWidth={8} />
        <ellipse cx={0} cy={-560} rx={210} ry={30} fill="#C3C8D0" stroke={INK} strokeWidth={8} />
        <rect x={-210} y={-500} width={420} height={400} fill="#B5642E" stroke={INK} strokeWidth={8} />
        <rect x={-180} y={-470} width={360} height={90} rx={10} fill="#F6EFE3" />
        <text y={-402} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill="#7A3A12" letterSpacing={4}>BEANS</text>
        {[0, 1, 2].map((i) => (
          <g key={i}>
            <rect x={-170} y={-340 + i * 70} width={340} height={14} rx={7} fill="#F6EFE3" opacity={0.85} />
            <rect x={-170} y={-316 + i * 70} width={230 - i * 40} height={10} rx={5} fill="#F6EFE3" opacity={0.55} />
          </g>
        ))}
        <rect x={-190 + u * 360} y={-352 + row * 70} width={80} height={52} rx={10} fill="#FFE27A" opacity={0.55} style={{ mixBlendMode: 'screen' }} />
        <rect x={-200} y={-90} width={22} height={86} fill="#FFFFFF" opacity={0.18} />
      </g>
      <FloatLabel x={1500} y={300} t={t - 8} text={`READ x${pass}`} size={64} />
    </Card>
  );
};
export const S18: React.FC<ShotProps> = ({ t, len }) => <CanLabel t={t} len={len} pass={1} scale={1.55} bg="#5A5A6E" />;
export const S19: React.FC<ShotProps> = ({ t, len }) => <CanLabel t={t + 40} len={len} pass={3} scale={2.4} rot={-5} bg="#4A3A52" />;

// ---------------------------------------------------------------- S20: your basement has no window
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const w = R.P(0.505, 0.125, 0);
  const sp = stand(R, 0.38, 0.62);
  return (
    <Room t={t} len={len} id="a20" stage={AIR} cx={960} cy={500} z={[1.25, 1.4]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.2, look: 0.3, armL: { a: 12, b: -6 }, armR: { a: 12, b: -6 } }), face: [[0, 'neutral'], [26, 'worried']] }]}>
      <Cross x={w.x} y={w.y} r={44} t={t - 14} w={14} />
      <Tag x={w.x + 380} y={w.y + 10} t={t - 6} text="NO WINDOW" />
    </Room>
  );
};

// ---------------------------------------------------------------- S21: just one thin vent pipe
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="a21" stage={AIR} cx={VENT.x - 30} cy={VENT.y + 20} z={[2.7, 3.0]}
    over={<Tag x={960} y={170} t={t - 4} text="ONE THIN PIPE" />}>
    <circle cx={VENT.x} cy={VENT.y - 20} r={120 + Math.sin(t / 5) * 6} fill="none" stroke="#FFE27A" strokeWidth={7} strokeDasharray="16 12" opacity={clamp((t - 8) / 5) * 0.9} />
  </Room>
);

// ---------------------------------------------------------------- S22: you crank the little fan
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.86, 0.22);
  const c = Math.sin(t / 2.3);
  return (
    <Room t={t} len={len} id="a22" stage={AIR} cx={(sp.x + VENT.x) / 2} cy={sp.y - 70} z={[2.0, 2.2]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.8, look: 0.7, tilt: c * 3, armR: { a: 70 + c * 45, b: 30 - c * 25 }, armL: { a: 16, b: -6 } }), face: [[0, 'neutral'], [18, 'tired']] }]} />
  );
};

// ---------------------------------------------------------------- S23: it squeaks
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3A3E46" glow="#C3C8D0">
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 6)) * 1.35})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
      <rect x={-250} y={-250} width={500} height={500} rx={60} fill="#4A505A" />
      <circle r={210} fill="#2E323A" />
      <g transform={`rotate(${t * 40 + Math.sin(t / 2) * 6})`}>
        {[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-100} rx={52} ry={110} fill="#9AA0AA" transform={`rotate(${a})`} />)}
      </g>
      <circle r={34} fill="#E9C46A" />
    </g>
    {[0, 1].map((s) => (
      <g key={s} transform={`translate(${s ? 1500 : 420} 380) scale(${s ? 1 : -1} 1)`} fill="none" stroke="#FFE27A" strokeWidth={12} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(t / 1.6 + s)}>
        <path d="M 0 0 q 36 -20 60 10 M 10 60 q 50 -10 70 30 M 0 120 q 36 10 50 50" />
      </g>
    ))}
  </Card>
);

// ---------------------------------------------------------------- S24 - S27: hold your breath, laugh, cough, stop laughing
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="a24" stage={AIR} z={[3.6, 3.9]} face={[[0, 'worried']]} pose={{ yaw: 0.15, look: 0.1, headTilt: Math.sin(t / 3) * 1.5 }}
    over={
      <g>
        <rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={0.2 * clamp(t / len)} style={{ mixBlendMode: 'multiply' }} />
        <Dial x={1700} y={170} p={clamp(t / 40)} readout={`${Math.min(9, Math.floor(t / 4))}s`} />
      </g>
    } />
);
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="a25" stage={AIR} z={[3.6, 3.9]} face={[[0, 'happy']]} pose={{ yaw: -0.2, look: -0.2, headTilt: Math.sin(t * 1.3) * 6, squash: Math.abs(Math.sin(t * 1.3)) * 0.05 }}
    over={
      <g>
        {[-1, 1].map((s) => {
          const ph = ((t * 0.07) % 1);
          return <path key={s} d={`M ${960 + s * 180} ${420 + ph * 40} q ${s * 20} 40 0 60 q ${-s * 20} -20 0 -60 Z`} fill={BLUE} stroke={INK} strokeWidth={4} opacity={1 - ph} />;
        })}
      </g>
    } />
);
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp((t - 4) / 14);
  return (
    <YouClose t={t} len={len} id="a26" stage={AIR} z={[3.5, 3.7]} face={[[0, 'oops'], [10, 'shock']]} pose={{ yaw: 0.45, look: 0.5, headTilt: Math.sin(t * 1.8) * 8 }}
      over={
        <g>
          {[0, 1, 2, 3].map((i) => (
            <circle key={i} cx={1120 + k * (120 + i * 60)} cy={600 + i * 14 + k * 30} r={20 + k * (28 + i * 8)} fill="#C9C2B4" opacity={(1 - k) * 0.8 * clamp(k * 6)} />
          ))}
        </g>
      } />
  );
};
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="a27" stage={AIR} z={[4.2, 4.5]} face={[[0, 'happy'], [14, 'neutral'], [32, 'worried']]} pose={{ yaw: 0.05, look: 0, headTilt: 0 }} dark={clamp(t / len) * 0.25} />
);

// ---------------------------------------------------------------- S28: the headache isn't boredom
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const beat = Math.max(0, Math.sin((t / 8) * Math.PI * 2));
  return (
    <Card t={t} len={len} bg="#3A1E2E" glow="#FF6A5A">
      <g transform={`translate(1080 600) scale(${backOut(clamp(t / 7)) * 1.2})`}>
        <circle r={260} fill="#E9D8C8" stroke={INK} strokeWidth={10} />
        <rect x={-70} y={220} width={140} height={150} fill="#E9D8C8" stroke={INK} strokeWidth={10} />
        <circle r={260 + beat * 40} fill="none" stroke={RED} strokeWidth={16} opacity={0.5 * (1 - beat)} />
        <path d="M -90 -250 L -30 -130 L -90 -110 L -10 20" fill="none" stroke={RED} strokeWidth={26} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 110 -230 L 60 -110 L 120 -90 L 50 40" fill="none" stroke="#FFD84A" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -150 -60 q 30 -50 70 -20 M 140 -60 q -30 -50 -70 -20" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <circle cx={-90} cy={0} r={18} fill={INK} /><circle cx={90} cy={0} r={18} fill={INK} />
        <path d="M -70 110 Q 0 60 70 110" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      </g>
      <g transform="translate(380 620)">
        <circle r={170} fill="#F2D472" stroke={INK} strokeWidth={9} />
        <path d="M -80 -40 L -30 -40 M 30 -40 L 80 -40 M -70 70 L 70 70" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        <Cross x={0} y={0} r={190} t={t - 16} w={26} />
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S29: the room is talking to you
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.72, 0.62);
  const b = R.P(0.4, 0.3, 0);
  const k = backOut(clamp((t - 8) / 8));
  return (
    <Room t={t} len={len} id="a29" stage={AIR} cx={960} cy={540} z={[1.2, 1.32]} dark={0.12}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.1, look: 0.2, headTilt: -6 }), face: [[0, 'worried'], [20, 'shock']] }]}>
      <g transform={`translate(${b.x} ${b.y}) scale(${k})`}>
        <ellipse cx={0} cy={0} rx={150} ry={86} fill="#F6EFE3" stroke={INK} strokeWidth={5} />
        <path d="M -30 80 L -50 130 L 20 84 Z" fill="#F6EFE3" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        {[-60, 0, 60].map((x, i) => <circle key={i} cx={x} cy={Math.sin(t / 3 + i) * 5} r={13} fill={INK} />)}
      </g>
    </Room>
  );
};

// ---------------------------------------------------------------- S30: and it says, open a door
const DOORC = R.P(0.155, 0.62, 0);
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="a30" stage={AIR} cx={DOORC.x + 90} cy={DOORC.y - 10} z={[1.9, 2.15]}
    over={<Tag x={1300} y={300} t={t - 14} text="OPEN A DOOR" />}>
    <Glow x={DOORC.x} y={DOORC.y} r={260 + Math.sin(t / 5) * 20} o={0.35 + 0.15 * Math.sin(t / 5)} />
  </Room>
);

// ---------------------------------------------------------------- S31: you don't
export const S31: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.3, 0.38);
  return (
    <Room t={t} len={len} id="a31" stage={AIR} cx={sp.x + 90} cy={sp.y - 110} z={[1.9, 2.25]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.6, look: 0.6, armL: { a: 10, b: -4 }, armR: { a: 12, b: -4 }, headTilt: -3 }), face: [[0, 'tired'], [16, 'neutral']] }]} />
  );
};
