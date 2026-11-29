import React from 'react';
import {
  kf, clamp, lerp, easeOut, backOut, camT, Basement, BASEMENT, BasementStage, Tag, SCH, SchLabel, CountUp, DrawOn, Gauge, Can, FONT, ShotProps,
  stand, joints, toWorld, LEG_LEN, Pose,
} from '../../engine';
import { headOf, ChapterCard } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { STAGE, YOU, standAt, DayCard, RED } from '../bunker-p01/shots';
import { Room, YouClose } from '../bunker-p04/shots';
import { Card, SchFrame, Cross } from '../bunker-p05/shots';
import * as P03 from '../bunker-p03/shots';

// "bunker" part 07: "Six: the sore gums". Day 60: the brush turns pink, gums bleed, joints ache, a tiny scratch won't
// heal. Day 61: the knee swells, the scrape from the door is still open weeks on. Pantry = rice, beans, pasta, almost no
// vitamin C. Science: below ~10 mg a day for many weeks you can get scurvy (NIH ODS); tired, bleeding gums, spots on the
// skin, aching joints, wounds that won't heal. "That's real." Sailors got it, now a basement, no ship, no parrot. Mom would
// have shoved an orange in your hand. One lonely can of fruit, eaten like a king, thanked out loud.
// Cast: YOU = pip (Mom only as a sleeve + hand in S31). Stage: STAGE.sealed with tally 60 / 61.

const R = BASEMENT;
const S60: BasementStage = { ...STAGE.sealed, tally: 60 };
const S61: BasementStage = { ...STAGE.sealed, tally: 61 };
const INK = '#1A1622';
const SKIN = '#F2C9A5';
const BLOOD = '#C8344A';
const BLUE = '#6FB8E8';

// ---------------------------------------------------------------- shared little props
/** A row of six teeth under a gum band; `bleed` 0..1 reddens the gums and drips. Centred on x, gum line at y. */
const Teeth: React.FC<{ x: number; y: number; s?: number; bleed?: number; t: number }> = ({ x, y, s = 1, bleed = 0, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    {Array.from({ length: 6 }).map((_, i) => <rect key={i} x={-330 + i * 110} y={0} width={104} height={190} rx={34} fill="#F6EFE3" />)}
    <path d="M -352 -140 L 352 -140 L 352 20 Q 300 70 250 10 Q 200 70 150 10 Q 100 70 50 10 Q 0 70 -50 10 Q -100 70 -150 10 Q -200 70 -250 10 Q -300 70 -352 20 Z" fill={bleed > 0 ? '#D4465C' : '#D86A7A'} />
    {bleed > 0 ? [0, 1, 2, 3].map((i) => {
      const ph = ((t * 0.03 + i * 0.27) % 1);
      const bx = -240 + i * 160;
      return <path key={i} d={`M ${bx} ${40 + ph * 300} q 18 44 0 66 q -18 -22 0 -66 Z`} fill={BLOOD} strokeWidth={4} opacity={bleed * (1 - ph * 0.6)} />;
    }) : null}
  </g>
);
/** A toothbrush lying at an angle; `pink` 0..1 tints the bristles. */
const Brush: React.FC<{ x: number; y: number; rot?: number; s?: number; pink?: number }> = ({ x, y, rot = 0, s = 1, pink = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <rect x={-420} y={-24} width={640} height={48} rx={22} fill="#6EC7B4" />
    <rect x={-380} y={-20} width={520} height={14} fill="#FFFFFF" opacity={0.25} stroke="none" />
    <rect x={190} y={-58} width={190} height={116} rx={14} fill="#F6EFE3" />
    {Array.from({ length: 7 }).map((_, i) => <path key={i} d={`M ${210 + i * 25} -54 l 0 -50`} stroke={pink > 0.5 ? '#F28AA2' : '#F6EFE3'} strokeWidth={11} />)}
    {pink > 0 ? <rect x={190} y={-110} width={190} height={52} fill="#F28AA2" opacity={pink} stroke="none" /> : null}
  </g>
);
/** A forearm from the left (sleeve + skin) ending in a hand at x1, centre line y. */
const Arm: React.FC<{ x0: number; x1: number; y: number; h?: number }> = ({ x0, x1, y, h = 200 }) => (
  <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <rect x={x0} y={y - h / 2} width={x1 - x0} height={h} rx={h / 2.4} fill={SKIN} />
    <rect x={x0 + 150} y={y - h / 2 + 10} width={x1 - x0 - 330} height={h * 0.09} rx={10} fill="#FFFFFF" opacity={0.22} stroke="none" />
    <path d={`M ${x1 - 60} ${y - h * 0.5} Q ${x1 + 150} ${y - h * 0.62} ${x1 + 170} ${y} Q ${x1 + 150} ${y + h * 0.62} ${x1 - 60} ${y + h * 0.5} Z`} fill={SKIN} />
    <path d={`M ${x1 + 70} ${y - h * 0.3} l 80 0 M ${x1 + 80} ${y} l 80 0 M ${x1 + 70} ${y + h * 0.3} l 80 0`} fill="none" strokeWidth={6} opacity={0.6} />
    <rect x={x0 - 40} y={y - h / 2 - 18} width={300} height={h + 36} fill="#E9A33A" />
    <rect x={x0 + 230} y={y - h / 2 - 22} width={50} height={h + 44} fill="#C98A28" />
  </g>
);
/** A wall-calendar-like page of 4 weeks; `n` days crossed. */
const Weeks: React.FC<{ n: number }> = ({ n }) => (
  <g>
    <rect x={360} y={200} width={1200} height={720} rx={26} fill="#F6EFE3" stroke={INK} strokeWidth={9} />
    <rect x={360} y={200} width={1200} height={110} rx={26} fill="#C0392B" stroke={INK} strokeWidth={9} />
    <text x={960} y={282} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={72} fill="#F6EFE3" letterSpacing={6}>WEEKS</text>
    {Array.from({ length: 28 }).map((_, i) => {
      const c = i % 7;
      const r = Math.floor(i / 7);
      const x = 440 + c * 152;
      const y = 350 + r * 140;
      return (
        <g key={i}>
          <rect x={x} y={y} width={120} height={104} rx={12} fill="none" stroke="#8A8290" strokeWidth={4} />
          {i < n ? <path d={`M ${x + 14} ${y + 14} L ${x + 106} ${y + 90} M ${x + 106} ${y + 14} L ${x + 14} ${y + 90}`} stroke={RED} strokeWidth={10} strokeLinecap="round" /> : null}
        </g>
      );
    })}
  </g>
);
/** A sailing ship, hull base at y = 0, centred on x = 0. */
const Ship: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => (
  <g transform={`translate(0 ${Math.sin(t / 9) * 14}) rotate(${Math.sin(t / 11) * 2.5}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M -300 -40 L 300 -40 L 230 80 L -230 80 Z" fill="#7A4A2E" />
    <path d="M -280 -10 L 280 -10" stroke="#C99A5A" strokeWidth={8} fill="none" />
    <rect x={-8} y={-420} width={16} height={380} fill="#5A3A24" />
    <path d="M 0 -400 Q 150 -300 140 -120 L 0 -110 Z" fill="#F6EFE3" />
    <path d="M 0 -400 Q -150 -300 -140 -120 L 0 -110 Z" fill="#EDE6D6" />
    <path d="M 0 -420 L 70 -440 L 0 -460 Z" fill="#C0392B" />
    {[-120, -60, 0, 60, 120].map((x) => <circle key={x} cx={x} cy={20} r={10} fill="#2A2630" />)}
  </g>
);
const Sea: React.FC<{ t: number; y: number }> = ({ t, y }) => (
  <g>
    <rect x={-400} y={y} width={2720} height={900} fill="#1E3A5A" />
    {[0, 1, 2].map((r) => (
      <path key={r} d={`M -400 ${y + 40 + r * 70} ${Array.from({ length: 16 }).map((_, i) => `q 80 ${(i % 2 ? 22 : -22) + Math.sin(t / 8 + r) * 6} 160 0`).join(' ')}`} fill="none" stroke={r === 0 ? '#8EC9E8' : '#4A7AA6'} strokeWidth={9 - r * 2} opacity={0.8} />
    ))}
  </g>
);
const Parrot: React.FC<{ t: number }> = ({ t }) => (
  <g stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round" transform={`rotate(${Math.sin(t / 6) * 2} 0 200)`}>
    <path d="M -330 330 L 330 330" stroke="#7A5A44" strokeWidth={26} />
    <path d="M -40 120 L -190 340 L -90 330 L -150 420" fill="none" stroke="#2E86C1" strokeWidth={34} />
    <path d="M -40 120 L -150 330 L -60 320 L -100 400" fill="none" stroke="#E0463A" strokeWidth={18} />
    <ellipse cx={20} cy={30} rx={130} ry={210} fill="#4CC774" />
    <path d="M -60 -10 Q 60 40 40 200 Q -60 140 -60 -10 Z" fill="#2E86C1" />
    <circle cx={40} cy={-200} r={100} fill="#E0463A" />
    <path d="M 120 -220 Q 220 -200 190 -110 Q 150 -150 110 -150 Z" fill="#FFD84A" />
    <circle cx={50} cy={-224} r={26} fill="#F6EFE3" /><circle cx={58} cy={-224} r={12} fill={INK} stroke="none" />
    <path d="M 120 330 l -10 -50 M 150 330 l 0 -50" stroke="#FFD84A" strokeWidth={10} />
  </g>
);

// ---------------------------------------------------------------- S1 - S2
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="6" name="THE SORE GUMS" bg={<g transform={camT(R.P(0.5, 0.5, 0.35).x, R.P(0.5, 0.5, 0.35).y, 1.8)}><Basement t={t + 1200} id="g1" stage={S60} /></g>} />
);
export const S2: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={60} marks={60} />;

// ---------------------------------------------------------------- S3 - S5: brush, pink brush, bleeding gums
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3E6A8A" glow="#BFE6FF">
    <Teeth x={960} y={600} s={1.55} t={t} />
    <Brush x={1080 + Math.sin(t / 2.2) * 160} y={640} rot={-3} s={1.0} />
  </Card>
);
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp((t - 6) / 24));
  return (
    <Card t={t} len={len} bg="#2E5A86" glow="#FFD6E0">
      <g transform={`translate(560 620) rotate(-14) scale(${backOut(clamp(t / 6)) * 1.9})`}>
        <Brush x={0} y={0} s={1} pink={k} />
      </g>
      {k > 0.3 ? [0, 1, 2].map((i) => <circle key={i} cx={1300 + i * 70} cy={380 - ((t * 2 + i * 14) % 50)} r={10 + i * 4} fill="#F28AA2" opacity={0.7} />) : null}
    </Card>
  );
};
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#4A2230" glow="#FF8A9A">
    <Teeth x={960} y={420} s={1.5} bleed={clamp(t / 8)} t={t} />
  </Card>
);

// ---------------------------------------------------------------- S6: your joints ache
const Burst: React.FC<{ x: number; y: number; t: number; r?: number }> = ({ x, y, t, r = 60 }) => {
  const k = backOut(clamp(t / 5));
  return (
    <g transform={`translate(${x} ${y}) scale(${k}) rotate(${Math.sin(t / 3) * 6})`}>
      <path d={Array.from({ length: 16 }).map((_, i) => { const a = (i / 16) * Math.PI * 2; const rr = i % 2 ? r * 0.55 : r; return `${i ? 'L' : 'M'} ${Math.cos(a) * rr} ${Math.sin(a) * rr}`; }).join(' ') + ' Z'} fill="#FFD84A" stroke={RED} strokeWidth={7} strokeLinejoin="round" />
    </g>
  );
};
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.45);
  const knee = { x: sp.x + 8 * sp.scale, y: sp.y + LEG_LEN * sp.scale * 0.5 };
  return (
    <Room t={t} len={len} id="g6" stage={S60} cx={sp.x} cy={sp.y - 60} z={[1.85, 1.95]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.35, look: 0.3, tilt: 3, legL: { a: 8, b: -14 }, legR: { a: 10, b: -8 }, armL: { a: 20, b: 40 }, armR: { a: 18, b: -6 } }), face: [[0, 'worried'], [14, 'tired']] }]}>
      <Burst x={knee.x - 20} y={knee.y} t={t - 8} r={70} />
      <Burst x={sp.x + 78 * sp.scale} y={sp.y - 70 * sp.scale} t={t - 18} r={46} />
    </Room>
  );
};

// ---------------------------------------------------------------- S7: a tiny scratch won't heal
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#4A4062" glow="#FFE3C0">
    <Arm x0={140} x1={1450} y={560} h={300} />
    <path d="M 900 470 q 40 20 70 -10 q 50 40 90 10" fill="none" stroke={BLOOD} strokeWidth={14} strokeLinecap="round" opacity={clamp((t - 6) / 6)} />
    <g transform={`translate(1000 460) scale(${backOut(clamp((t - 24) / 7))})`} opacity={clamp((t - 24) / 3)}>
      <rect x={-130} y={-44} width={260} height={88} rx={20} fill="#E8C49A" stroke={INK} strokeWidth={7} transform="rotate(-18)" />
      <rect x={-34} y={-44} width={68} height={88} fill="#F2DABA" stroke={INK} strokeWidth={5} transform="rotate(-18)" />
    </g>
    <Cross x={1000} y={460} r={190} t={t - 46} w={26} />
  </Card>
);

// ---------------------------------------------------------------- S8: day sixty-one
export const S8: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={61} marks={61} />;

// ---------------------------------------------------------------- S9: your knee swells
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const k = 1 + easeOut(clamp((t - 6) / 24)) * 0.38;
  return (
    <Card t={t} len={len} bg="#3A3550" glow="#E9A0C0">
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
        <path d="M 200 380 L 760 360 L 1100 470 L 1760 450 L 1760 700 L 1100 740 L 760 640 L 200 660 Z" fill={SKIN} />
        <g transform={`translate(930 560) scale(${k})`}>
          <ellipse cx={0} cy={0} rx={200} ry={170} fill="#E8A8A0" />
          <ellipse cx={-20} cy={10} rx={120} ry={100} fill="#B070A8" opacity={0.7 * clamp((t - 10) / 14)} stroke="none" />
          <path d="M -120 -110 q 40 -30 100 -20" fill="none" stroke="#FFFFFF" strokeWidth={14} opacity={0.3} />
        </g>
      </g>
      <FloatPain t={t - 22} x={1200} y={330} />
    </Card>
  );
};
const FloatPain: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => <Burst x={x} y={y} t={t} r={60} />;

// ---------------------------------------------------------------- S10: the scrape from the door is still open
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3E3A4A" glow="#FFB0A0">
    <Arm x0={140} x1={1450} y={560} h={340} />
    <g transform="translate(960 560)">
      <path d="M -300 -30 Q -100 -70 100 -20 Q 260 30 380 -10" fill="none" stroke="#8A1E2E" strokeWidth={46} strokeLinecap="round" />
      <path d="M -300 -30 Q -100 -70 100 -20 Q 260 30 380 -10" fill="none" stroke={BLOOD} strokeWidth={26} strokeLinecap="round" />
      <path d="M -260 -34 Q -100 -64 80 -26" fill="none" stroke="#FF9AA8" strokeWidth={8} strokeLinecap="round" opacity={0.6 + 0.3 * Math.sin(t / 5)} />
    </g>
    <Tag x={960} y={180} t={t - 18} text="STILL OPEN" />
  </Card>
);

// ---------------------------------------------------------------- S11: it should have healed weeks ago
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3A3550" glow="#F6EFE3">
    <Weeks n={Math.min(28, Math.floor(t / 1.5))} />
  </Card>
);

// ---------------------------------------------------------------- S12 - S15: the pantry (rice, beans, pasta)
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.6, 0.55);
  return (
    <Room t={t} len={len} id="g12" stage={S60} cx={1180} cy={540} z={[1.35, 1.5]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.8, look: 0.8, armL: { a: 12, b: -6 }, armR: { a: 14, b: -6 } }), face: [[0, 'neutral'], [14, 'tired']] }]} />
  );
};
export const S13 = P03.S3;
export const S14 = P03.S4;
export const S15 = P03.S5;

// ---------------------------------------------------------------- S16: almost no vitamin C
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#5A3A1E" glow="#FFB15A">
    <g transform={`translate(960 470) scale(${backOut(clamp(t / 6))})`}>
      <circle r={230} fill="#F08A24" stroke={INK} strokeWidth={12} />
      <circle r={200} fill="none" stroke="#FFD08A" strokeWidth={8} opacity={0.6} />
      <text y={90} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={300} fill="#FFF2D8" stroke={INK} strokeWidth={10} paintOrder="stroke">C</text>
    </g>
    <g transform="translate(960 880) scale(1.6) translate(-960 -880)"><Gauge x={640} y={880} w={640} p={0.04 + Math.sin(t / 6) * 0.01} label="VITAMIN C" /></g>
  </Card>
);

// ---------------------------------------------------------------- S17 - S20: the science
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1F3350" glow="#FFB15A">
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 7)) * 1.5})`} stroke={INK} strokeWidth={9} strokeLinejoin="round">
      <path d="M -70 -300 L -70 -90 L -230 190 Q -250 250 -190 250 L 190 250 Q 250 250 230 190 L 70 -90 L 70 -300 Z" fill="#CFE6F2" fillOpacity={0.35} />
      <path d="M -150 100 Q -70 70 0 100 Q 80 130 150 100 L 230 190 Q 250 250 190 250 L -190 250 Q -250 250 -230 190 Z" fill={SCH.live} />
      <rect x={-96} y={-320} width={192} height={36} rx={12} fill="#E9E2D2" />
      {[0, 1, 2].map((i) => <circle key={i} cx={-40 + i * 42} cy={150 - ((t * 2 + i * 13) % 70)} r={10 + i * 3} fill="#FFE3C0" stroke="none" opacity={0.8} />)}
    </g>
    <Tag x={960} y={170} t={t - 4} text="THE SCIENCE" />
  </Card>
);
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="g18">
    <SchLabel x={960} y={230} t={t - 2} text="BELOW ABOUT" size={64} color={SCH.dim} />
    <CountUp x={800} y={600} t={t - 4} to={10} dur={20} size={330} color={SCH.live} />
    <SchLabel x={1260} y={560} t={t - 10} text="MG" size={110} color={SCH.line} />
    <SchLabel x={1260} y={680} t={t - 14} text="A DAY" size={80} color={SCH.line} />
    <g opacity={clamp((t - 18) / 5)} stroke={RED} strokeWidth={22} strokeLinecap="round" fill="none"><path d="M 960 760 L 960 900 M 900 850 L 960 910 L 1020 850" /></g>
  </SchFrame>
);
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E3A58" glow="#9AA8D0">
    {Array.from({ length: 12 }).map((_, i) => {
      const on = clamp((t - 4 - i * 3) / 5);
      const c = i % 6;
      const r = Math.floor(i / 6);
      return (
        <g key={i} transform={`translate(${400 + c * 220} ${420 + r * 230}) scale(${backOut(on)})`} opacity={on > 0 ? 1 : 0}>
          <rect x={-90} y={-90} width={180} height={190} rx={16} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
          <rect x={-90} y={-90} width={180} height={52} rx={16} fill="#C0392B" stroke={INK} strokeWidth={7} />
          <text y={70} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={74} fill="#2A2630">{`W${i + 1}`}</text>
        </g>
      );
    })}
    <Tag x={960} y={170} t={t - 2} text="MANY WEEKS" />
  </Card>
);
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp((t - 2) / 8));
  return (
    <SchFrame t={t} len={len} id="g20">
      <g transform={`translate(960 560) scale(${k})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={290} fill={SCH.live} stroke="#1A1230" strokeWidth={10} paintOrder="stroke">SCURVY</text>
        <path d="M -520 90 L 520 90" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeDasharray="1040" strokeDashoffset={1040 * (1 - clamp((t - 16) / 10))} />
      </g>
      <SchLabel x={960} y={250} t={t - 12} text="YOU CAN GET" size={60} color={SCH.dim} />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S21 - S25: tired, bleeding gums, spots, aching joints, wounds
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E3A58" glow="#9AA8D0">
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 6))})`} stroke={INK} strokeWidth={10} strokeLinejoin="round">
      <rect x={-300} y={-160} width={560} height={320} rx={40} fill="#E9E2D2" />
      <rect x={260} y={-70} width={50} height={140} rx={14} fill="#E9E2D2" />
      <rect x={-270} y={-130} width={Math.max(10, 60 - t * 0.5)} height={260} rx={22} fill={RED} stroke="none" />
    </g>
    {[0, 1, 2].map((i) => <text key={i} x={1360 + i * 90} y={420 - i * 80 - ((t * 1.4) % 30)} fontFamily={FONT.title} fontWeight={800} fontSize={90 - i * 14} fill="#BFD0FF" stroke="#1A1230" strokeWidth={6} paintOrder="stroke" opacity={0.9 - i * 0.2}>Z</text>)}
  </Card>
);
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="g22">
    <g stroke={SCH.line} strokeWidth={9} strokeLinejoin="round" fill="none" transform="translate(960 560) scale(1.9)">
      <path d="M -90 -120 Q -120 -20 -70 120 Q -40 160 -20 100 Q 0 60 20 100 Q 40 160 70 120 Q 120 -20 90 -120 Q 40 -150 0 -130 Q -40 -150 -90 -120 Z" />
    </g>
    {[0, 1, 2].map((i) => {
      const ph = ((t * 0.04 + i * 0.33) % 1);
      return <path key={i} d={`M ${860 + i * 100} ${700 + ph * 180} q 14 34 0 52 q -14 -18 0 -52 Z`} fill={RED} opacity={1 - ph * 0.6} />;
    })}
    <SchLabel x={960} y={210} t={t - 2} text="BLEEDING GUMS" size={64} />
  </SchFrame>
);
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#4A3A52" glow="#C890D0">
    <rect x={240} y={180} width={1440} height={720} rx={90} fill={SKIN} stroke={INK} strokeWidth={9} />
    {Array.from({ length: 11 }).map((_, i) => {
      const x = 400 + ((i * 331) % 1200);
      const y = 300 + ((i * 197) % 500);
      return <circle key={i} cx={x} cy={y} r={34 + (i % 3) * 10} fill="#8E3E9A" opacity={0.85 * clamp((t - 3 - i * 2) / 5)} stroke={INK} strokeWidth={4} />;
    })}
  </Card>
);
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="g24">
    <g stroke={SCH.line} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" fill="none" transform="translate(960 560)">
      <path d="M -330 -70 L -90 -20 M -330 70 L -90 20 M 330 -70 L 90 -20 M 330 70 L 90 20" />
      <circle cx={-360} cy={-70} r={46} /><circle cx={-360} cy={70} r={46} /><circle cx={360} cy={-70} r={46} /><circle cx={360} cy={70} r={46} />
      <circle r={100} />
    </g>
    <Burst x={960} y={560} t={t - 6} r={120} />
    <SchLabel x={960} y={210} t={t - 2} text="ACHING JOINTS" size={64} />
  </SchFrame>
);
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3E3A4A" glow="#FFB0A0">
    <Arm x0={140} x1={1450} y={600} h={300} />
    <path d="M 760 560 q 100 -40 200 0 q 100 40 200 -10" fill="none" stroke={BLOOD} strokeWidth={26} strokeLinecap="round" />
    <g transform="translate(1520 260)">
      <circle r={110} fill="#F6EFE3" stroke={INK} strokeWidth={9} />
      <path d="M 0 0 L 0 -66" stroke={INK} strokeWidth={9} strokeLinecap="round" />
      <path d="M 0 0 L 46 0" stroke={RED} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 14})`} />
    </g>
    <Cross x={960} y={560} r={150} t={t - 24} w={24} />
  </Card>
);

// ---------------------------------------------------------------- S26: That's real.
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="g26">
    <g transform="translate(960 540) scale(2.4) translate(-960 -540)"><Tag x={960} y={540} t={t - 2} text="THAT'S REAL" mark="check" markT={14} /></g>
  </SchFrame>
);

// ---------------------------------------------------------------- S27: sailors got it centuries ago
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#5A3A5E" glow="#FFB15A">
    <circle cx={1500} cy={330} r={120} fill="#FFD08A" opacity={0.9} />
    <Sea t={t} y={760} />
    <g transform="translate(900 800)"><Ship t={t} /></g>
  </Card>
);

// ---------------------------------------------------------------- S28: now you've got it in a basement
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  return (
    <Room t={t} len={len} id="g28" stage={S61} cx={sp.x} cy={sp.y - 70} z={[1.8, 1.95]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.25, look: 0.3, tilt: 3, headTilt: -5, armL: { a: 18, b: 6 }, armR: { a: 16, b: 4 } }), face: [[0, 'tired']] }]}
      over={<Tag x={1500} y={330} t={t - 12} text="SCURVY" />} />
  );
};

// ---------------------------------------------------------------- S29 - S30: without the ship, or the parrot
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E3A58" glow="#8EC9E8">
    <Sea t={t} y={800} />
    <g transform="translate(960 860) scale(0.8)"><Ship t={t} /></g>
    <Cross x={960} y={560} r={290} t={t - 12} w={34} />
  </Card>
);
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E5A4E" glow="#9BD36A">
    <g transform={`translate(960 520) scale(${backOut(clamp(t / 6)) * 1.15})`}><Parrot t={t} /></g>
    <Cross x={960} y={520} r={320} t={t - 14} w={34} />
  </Card>
);

// ---------------------------------------------------------------- S31: Mom would have shoved an orange in your hand
const Orange: React.FC<{ r?: number }> = ({ r = 200 }) => (
  <g stroke={INK} strokeWidth={9}>
    <circle r={r} fill="#F08A24" />
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={Math.cos(i * 2.4) * r * 0.62} cy={Math.sin(i * 2.4) * r * 0.62} r={5} fill="#C86A10" stroke="none" />)}
    <path d={`M -70 ${-r + 10} q 60 -70 130 -10 q -40 30 -130 10 Z`} fill="#4CC774" />
    <path d={`M ${-r * 0.6} ${-r * 0.5} q 30 -50 90 -66`} fill="none" stroke="#FFD08A" strokeWidth={16} strokeLinecap="round" opacity={0.7} />
  </g>
);
export const S31: React.FC<ShotProps> = ({ t, len }) => {
  const push = easeOut(clamp(t / 12)) + Math.sin(t / 2.2) * 0.02;
  const x = lerp(-60, 900, push);
  return (
    <Card t={t} len={len} bg="#6A4A3A" glow="#FFB15A">
      <g transform={`translate(${x + 330} 560)`}><Orange /></g>
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round">
        <rect x={x - 760} y={420} width={760} height={300} rx={130} fill="#D98AA0" />
        <rect x={x - 770} y={400} width={160} height={340} fill="#C2788E" />
        <circle cx={x + 30} cy={570} r={120} fill={SKIN} />
        <rect x={x + 40} y={510} width={220} height={70} rx={35} fill={SKIN} transform={`rotate(-10 ${x} 570)`} />
      </g>
      {[0, 1, 2].map((i) => <path key={i} d={`M ${x - 240 - i * 90} ${300 + i * 30} l -130 0`} stroke="#F6EFE3" strokeWidth={10} strokeLinecap="round" opacity={0.5 * (1 - push)} />)}
      <Tag x={960} y={170} t={t - 16} text="MOM" />
    </Card>
  );
};

// ---------------------------------------------------------------- S32: one lonely can of fruit
export const S32: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#26262E" glow="#FFE3C0">
    <rect x={-400} y={800} width={2720} height={40} fill="#5A4436" />
    <rect x={-400} y={840} width={2720} height={640} fill="#1E1E24" />
    <g transform={`translate(960 800) scale(${backOut(clamp(t / 7)) * 7})`}>
      <Can x={0} y={0} s={1} label="#E9A15A" />
      <text y={-14} textAnchor="middle" fontFamily={FONT.ui} fontSize={7.5} fill="#7A3E12" letterSpacing={0.6}>PEACHES</text>
    </g>
    {Array.from({ length: 14 }).map((_, i) => <circle key={i} cx={760 + ((i * 97) % 400)} cy={300 + ((i * 53 + t * 0.6) % 420)} r={3} fill="#FFE3C0" opacity={0.5} />)}
  </Card>
);

// ---------------------------------------------------------------- S33: you eat it like a king
export const S33: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  const lift = easeOut(clamp(t / 12));
  const pose = full(t, standAt(sp, { yaw: 0.2, look: 0.2, headTilt: -8, armR: { a: lerp(14, 150, lift), b: lerp(-6, 20, lift) }, armL: { a: 20, b: 6 } }));
  const h = headOf(pose as { x: number; y: number; scale: number; yaw?: number });
  const hand = toWorld(pose, joints(pose).armR.end);
  return (
    <Room t={t} len={len} id="g33" stage={S61} cx={sp.x} cy={sp.y - 110} z={[1.85, 1.95]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.2, look: 0.2, headTilt: -8, armR: { a: lerp(14, 150, lift), b: lerp(-6, 20, lift) }, armL: { a: 20, b: 6 } }), face: [[0, 'happy']] }]}>
      <g transform={`translate(${h.x - 6} ${h.y - 60 * sp.scale - 4}) rotate(-8) scale(${sp.scale})`} stroke={INK} strokeWidth={5} strokeLinejoin="round">
        <path d="M -42 28 L -48 -26 L -24 0 L 0 -40 L 24 0 L 48 -26 L 42 28 Z" fill="#FFD84A" />
        <rect x={-42} y={22} width={84} height={14} rx={4} fill="#E9A33A" />
        {[-48, 0, 48].map((x) => <circle key={x} cx={x} cy={x === 0 ? -42 : -28} r={6} fill="#E0463A" />)}
      </g>
      <Can x={hand.x} y={hand.y + 8} s={0.8} label="#E9A15A" />
    </Room>
  );
};

// ---------------------------------------------------------------- S34: you thank the can out loud
export const S34: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="g34" stage={S61} z={[3.4, 3.6]} dx={80} face={[[0, 'happy']]} pose={{ yaw: -0.35, look: -0.5, headTilt: 6 + Math.sin(t / 5) * 2 }}
    over={
      <g>
        <g transform="translate(1480 900) scale(5.5)"><Can x={0} y={0} s={1} label="#E9A15A" /></g>
        {[0, 1, 2].map((i) => {
          const ph = clamp((t - 6 - i * 9) / 24);
          return ph > 0 && ph < 1 ? <path key={i} transform={`translate(${1300 + i * 90} ${560 - ph * 150}) scale(${0.9 - i * 0.1})`} d="M 0 20 C -40 -10 -34 -42 -10 -42 C 0 -42 0 -30 0 -30 C 0 -30 0 -42 10 -42 C 34 -42 40 -10 0 20 Z" fill="#FF6A8A" opacity={1 - ph} /> : null;
        })}
      </g>
    } />
);
