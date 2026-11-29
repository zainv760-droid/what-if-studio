import React from 'react';
import {
  Hero, Pose, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS, LEG_LEN,
  Basement, BASEMENT, BasementStage, BULB, Can, Gary, SteelDoorFace, Tally, Glow, stand,
  Tag, SCH, SchLabel, CountUp, FONT, ShotProps, Expr, rnd,
} from '../../engine';
import { shk, headOf, ChapterCard, Waves } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { STAGE, YOU, standAt, DayCard, RED } from '../bunker-p01/shots';
import { YOUSPOT } from '../bunker-p04/shots';
import { Card, SchFrame, Cross } from '../bunker-p05/shots';

// "bunker" part 08: "Seven: the long quiet". Day 150: the silence has a sound (a low hum, your heartbeat). You talk to a
// can of beans and name him Gary (he never answers). Science: Mars-500, six men, a windowless capsule, 520 days, four of
// six developed sleep problems (Basner et al., PNAS 2013): one slept less and less, one's body clock drifted. You have
// no crew, you have Gary. Nights: the ceiling, footsteps, Lily's voice (imagined), you can't remember her laugh. You mark
// every day with a pen, the wall is almost full: Day 170. Then you hear a tap.
// Cast: YOU = pip; Lily only as a ghost (look sis, kid scale 0.45). Gary = a can of beans with a face (first seen here).
// Stage: STAGE.lived (gary drawn by us so he can change faces) with tally 150..168.

export const R = BASEMENT;
export const LIVED: BasementStage = { ...STAGE.lived, gary: false, tally: 150 };
export const LATE: BasementStage = { ...STAGE.lived, gary: false, tally: 168 };
export const LILY = LOOKS.sis;
export const INK = '#1A1622';
export const SKIN = '#F2C9A5';
export const BULB_COL = '#FFE3A0';

// where Gary stands on the crate (same maths as the set)
export const GP = (() => {
  const m = R.P(0.585, 0.86, 0.41);
  const s = R.s(0.41);
  return { x: m.x - 32 * s, y: m.y, s: 0.5 * s };
})();
export const GaryAt: React.FC<{ face?: 'calm' | 'smile' | 'side'; plain?: boolean }> = ({ face = 'calm', plain }) => (
  plain
    ? (
      <g>
        <Can x={GP.x} y={GP.y} s={GP.s} label="#B5642E" />
        <text x={GP.x} y={GP.y - 14 * GP.s} textAnchor="middle" fontFamily={FONT.ui} fontSize={8 * GP.s} fill="#F6EFE3" letterSpacing={1 * GP.s}>BEANS</text>
      </g>
    )
    : <Gary x={GP.x} y={GP.y} s={GP.s} face={face} />
);

export type Who = { look: typeof YOU; pose: Partial<Pose>; face: [number, Expr][]; o?: number };
/** The basement with a camera, people, a flickering bulb and an optional shake. */
export const Rm: React.FC<{ t: number; len: number; id: string; stage: BasementStage; cx: number; cy: number; z: [number, number]; who?: Who[]; bulb?: number; shakeT?: number; dark?: number; children?: React.ReactNode; over?: React.ReactNode; back?: React.ReactNode }> = ({
  t, len, id, stage, cx, cy, z, who = [], bulb = 1, shakeT = 999, dark = 0, children, over, back,
}) => (
  <g transform={shk(t, shakeT, 7, 6)}>
    <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>
      <Basement t={t + 1200} id={id} stage={stage} bulb={bulb} />
      {back}
      {who.map((w, i) => (
        <g key={i} opacity={w.o ?? 1}>
          <Hero look={w.look} pose={{ ...full(t, w.pose), ...faceAt(t, w.face) } as Pose} rimId="rimR" shadow={1} />
        </g>
      ))}
      {children}
    </g>
    <rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={dark} />
    {over}
  </g>
);

/** A head close-up of you (same framing as the earlier parts), with our own shake / bulb / ghosts. */
export const YC: React.FC<{ t: number; len: number; id: string; stage?: BasementStage; z: [number, number]; face: [number, Expr][]; pose?: Partial<Pose>; dx?: number; bulb?: number; shakeT?: number; dark?: number; children?: React.ReactNode; over?: React.ReactNode }> = ({
  t, len, id, stage = LIVED, z, face, pose = {}, dx = 0, bulb, shakeT, dark, children, over,
}) => {
  const p = standAt(YOUSPOT, { yaw: 0, look: 0, ...pose });
  const h = headOf(p as { x: number; y: number; scale: number; yaw?: number });
  return (
    <Rm t={t} len={len} id={id} stage={stage} cx={h.x + dx} cy={h.y + 30} z={z} who={[{ look: YOU, pose: p, face }]} bulb={bulb} shakeT={shakeT} dark={dark} over={over}>
      {children}
    </Rm>
  );
};

/** A little round-headed person icon for the schematic (feet at y). */
export const Man: React.FC<{ x: number; y: number; s?: number; color?: string; o?: number }> = ({ x, y, s = 1, color = SCH.line, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o} stroke={color} strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" fill="none">
    <circle cx={0} cy={-150} r={34} />
    <path d="M -50 -40 Q -52 -100 0 -104 Q 52 -100 50 -40" />
    <path d="M -24 -40 L -24 0 M 24 -40 L 24 0" />
  </g>
);
export const Moon: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = '#BFD0FF' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 -50 A 50 50 0 1 0 50 0 A 38 38 0 1 1 0 -50 Z" fill={color} stroke={INK} strokeWidth={5} />
  </g>
);
export const pulse = (t: number, at: number, dur = 10) => (t < at ? 0 : Math.exp(-(t - at) / (dur / 3)));

// ---------------------------------------------------------------- S1 - S2: chapter card, DAY 150
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="7" name="THE LONG QUIET" bg={<g transform={camT(R.P(0.5, 0.5, 0.35).x, R.P(0.5, 0.5, 0.35).y, 1.8)}><Basement t={t + 1500} id="h1" stage={LIVED} /></g>} />
);
export const S2: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={150} marks={150} />;

// ---------------------------------------------------------------- S3: the silence has a sound (wide, you alone)
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.42, 0.62);
  return (
    <Rm t={t} len={len} id="h3" stage={LIVED} cx={960} cy={560} z={[1.0, 1.1]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.5, look: 0.3, tilt: 2, headTilt: -4, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'tired']] }]}>
      <g fill="none" stroke={BULB_COL} strokeWidth={3} opacity={0.5}>
        {[0, 1, 2].map((i) => {
          const ph = (t * 0.03 + i / 3) % 1;
          return <circle key={i} cx={BULB.x} cy={BULB.y} r={30 + ph * 150} opacity={1 - ph} />;
        })}
      </g>
      <GaryAt plain />
    </Rm>
  );
};

// ---------------------------------------------------------------- S4: a low hum (the bare bulb, rings)
export const BigBulb: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
    <path d="M 0 -700 L 0 -170" stroke="#1A1622" strokeWidth={12} />
    <rect x={-46} y={-190} width={92} height={80} rx={14} fill="#7A808C" />
    <path d="M -46 -160 L 46 -160 M -46 -135 L 46 -135" strokeWidth={5} />
    <path d="M -70 -110 Q -150 0 -90 100 Q -50 160 0 160 Q 50 160 90 100 Q 150 0 70 -110 Z" fill={BULB_COL} />
    <path d="M -34 -100 L -34 -10 L -14 20 L 0 -20 L 14 20 L 34 -10 L 34 -100" fill="none" stroke="#E9983A" strokeWidth={7} />
    <path d="M -80 -30 Q -100 40 -66 90" fill="none" stroke="#FFFFFF" strokeWidth={10} opacity={0.5} />
  </g>
);
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1E2028" glow="#FFE3A0">
    <circle cx={960} cy={560} r={520} fill={BULB_COL} opacity={0.1 + Math.sin(t / 2) * 0.01} />
    {[0, 1, 2, 3].map((i) => {
      const ph = (t * 0.035 + i / 4) % 1;
      return <circle key={i} cx={960} cy={560} r={150 + ph * 560} fill="none" stroke={BULB_COL} strokeWidth={8 - ph * 6} opacity={(1 - ph) * 0.65} />;
    })}
    <BigBulb x={960} y={760} s={1.7} t={t} />
  </Card>
);

// ---------------------------------------------------------------- S5: your own heartbeat
export const HEART = 'M 0 20 C -40 -10 -34 -42 -10 -42 C 0 -42 0 -30 0 -30 C 0 -30 0 -42 10 -42 C 34 -42 40 -10 0 20 Z';
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const beats = [6, 18, 30];
  const pp = beats.reduce((m, b) => Math.max(m, pulse(t, b)), 0);
  const x0 = 140;
  const x1 = 1780;
  const prog = clamp(t / 34);
  const pts: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const f = i / 120;
    const x = lerp(x0, x1, f);
    const tt = f * 34 + 0; // position in time
    let y = 880;
    beats.forEach((b) => { const d = tt - b; if (d > -1 && d < 5) y -= [0, 160, -90, 40, 0, 0][Math.max(0, Math.min(5, Math.round(d + 1)))] * 1.0; });
    if (f <= prog) pts.push(`${i ? 'L' : 'M'} ${x.toFixed(1)} ${y}`);
  }
  return (
    <Card t={t} len={len} bg="#3A1E2E" glow="#FF7A9A">
      <g transform={`translate(960 440) scale(${(9 + pp * 1.5)})`} stroke={INK} strokeWidth={1.2} strokeLinejoin="round">
        <path d={HEART} fill="#E0463A" />
        <path d="M -22 -26 Q -28 -40 -10 -40" fill="none" stroke="#FFC0C8" strokeWidth={2.4} opacity={0.7} strokeLinecap="round" />
      </g>
      <path d={pts.join(' ')} fill="none" stroke="#FF9AA8" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
    </Card>
  );
};

// ---------------------------------------------------------------- S6: you start talking to a can of beans
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.46);
  const head = headOf({ x: sp.x, y: sp.y, scale: sp.scale, yaw: 0.85 });
  return (
    <Rm t={t} len={len} id="h6" stage={LIVED} cx={(head.x + GP.x) / 2 + 10} cy={(head.y + GP.y) / 2 - 20} z={[2.2, 2.4]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.85, look: 0.9, tilt: 3, armL: { a: 14, b: 4 }, armR: { a: 22, b: 10 }, headTilt: Math.sin(t / 5) * 3 }), face: [[0, 'neutral'], [18, 'happy']] }]}>
      <GaryAt plain />
      <Waves x={head.x + 46 * sp.scale} y={head.y + 16 * sp.scale} t={t} s={sp.scale * 1.4} dir={1} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S7 - S8: a can of beans; you name him Gary
export const BigCan: React.FC<{ x: number; y: number; s: number; face?: 'calm' | 'smile' | 'side' }> = ({ x, y, s, face }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <Can x={0} y={0} s={1} label="#B5642E" face={face} />
    <text y={-14} textAnchor="middle" fontFamily={FONT.ui} fontSize={8} fill="#F6EFE3" letterSpacing={1}>BEANS</text>
  </g>
);
export const Table: React.FC<{ y?: number }> = ({ y = 820 }) => (
  <g>
    <rect x={-400} y={y} width={2720} height={40} fill="#8A6A4A" />
    <rect x={-400} y={y + 40} width={2720} height={640} fill="#2A2026" />
  </g>
);
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2B2A33" glow="#FFE3C0">
    <Table />
    <BigCan x={960} y={820} s={backOut(clamp(t / 6)) * 7.2} />
    {Array.from({ length: 10 }).map((_, i) => <circle key={i} cx={620 + rnd(3, i) * 700} cy={280 + ((rnd(5, i) * 420 + t * 0.5) % 420)} r={3} fill="#FFE3C0" opacity={0.45} />)}
  </Card>
);
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3A2A3A" glow="#FFB15A">
    <Table />
    <BigCan x={640} y={820} s={7.6} face={t >= 16 ? 'calm' : undefined} />
    {t >= 16 && t < 22 ? (
      <circle cx={640} cy={470} r={80 + (t - 16) * 30} fill="none" stroke="#FFE3C0" strokeWidth={8} opacity={1 - (t - 16) / 6} />
    ) : null}
    <Tag x={1330} y={400} t={t - 27} text="GARY" />
  </Card>
);

// ---------------------------------------------------------------- S9: Gary never answers
export const Dots: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const k = backOut(clamp(t / 6));
  return (
    <g transform={`translate(${x} ${y}) scale(${k * s})`} opacity={clamp(t / 3)}>
      <rect x={-64} y={-34} width={128} height={64} rx={32} fill="#F6EFE3" stroke={INK} strokeWidth={5} />
      <path d="M -10 28 L -2 52 L 14 28 Z" fill="#F6EFE3" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      {[0, 1, 2].map((i) => <circle key={i} cx={-30 + i * 30} cy={-2} r={8} fill={INK} opacity={clamp((t - 8 - i * 6) / 3)} />)}
    </g>
  );
};
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.46);
  const head = headOf({ x: sp.x, y: sp.y, scale: sp.scale, yaw: 0.85 });
  return (
    <Rm t={t} len={len} id="h9" stage={LIVED} cx={(head.x + GP.x) / 2 + 10} cy={(head.y + GP.y) / 2 - 40} z={[2.6, 2.75]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.85, look: 0.9, tilt: 6 + Math.sin(t / 6) * 1.5, armL: { a: 14, b: 4 }, armR: { a: 14, b: 4 } }), face: [[0, 'neutral'], [26, 'tired']] }]}>
      <GaryAt face="calm" />
      <Dots x={GP.x + 6} y={GP.y - 60 * GP.s - 62} t={t - 8} s={0.8} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S10: that's good, honestly
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="h10" z={[3.5, 3.7]} dx={40} face={[[0, 'neutral'], [14, 'smug']]}
    pose={{ yaw: 0.4, look: 0.5, headTilt: kf(t, [[0, 0], [12, -6], [22, 4]]) }} />
);

// ---------------------------------------------------------------- S11 - S15: Mars-500
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="h11">
    <SchLabel x={960} y={210} t={t - 2} text="MARS-500" size={64} />
    {Array.from({ length: 6 }).map((_, i) => {
      const on = backOut(clamp((t - 4 - i * 6) / 6));
      return <Man key={i} x={330 + i * 252} y={720} s={on * 1.55} />;
    })}
    <SchLabel x={960} y={850} t={t - 38} text="SIX MEN" size={56} color={SCH.dim} />
  </SchFrame>
);
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const k = backOut(clamp(t / 8));
  return (
    <SchFrame t={t} len={len} id="h12">
      <g transform={`translate(960 560) scale(${k})`}>
        <rect x={-640} y={-210} width={1280} height={420} rx={210} fill="#13182A" stroke={SCH.line} strokeWidth={10} />
        {[-3, -2, -1, 0, 1, 2].map((i) => <Man key={i} x={i * 190 + 95} y={150} s={0.9} />)}
        {[-1, 0, 1].map((i) => <circle key={i} cx={i * 330} cy={-120} r={50} fill="none" stroke={SCH.dim} strokeWidth={6} strokeDasharray="12 14" opacity={0.8} />)}
      </g>
      <Cross x={630} y={440} r={46} t={t - 12} w={14} />
      <Cross x={960} y={440} r={46} t={t - 15} w={14} />
      <Cross x={1290} y={440} r={46} t={t - 18} w={14} />
      <SchLabel x={960} y={250} t={t - 10} text="NO WINDOWS" size={64} />
    </SchFrame>
  );
};
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="h13">
    <CountUp x={720} y={620} t={t - 2} to={520} dur={36} size={340} color={SCH.live} />
    <SchLabel x={1370} y={600} t={t - 8} text="DAYS" size={120} color={SCH.line} />
    <rect x={260} y={800} width={1400} height={30} rx={15} fill="none" stroke={SCH.dim} strokeWidth={5} />
    <rect x={266} y={806} width={Math.max(0, 1388 * clamp((t - 2) / 36))} height={18} rx={9} fill={SCH.live} />
  </SchFrame>
);
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const f = clamp((t - 4) / 36);
  const ax = lerp(300, 1260, f);
  const ay = 760 - Math.sin(f * Math.PI) * 340;
  return (
    <Card t={t} len={len} bg="#241A32" glow="#FF9A5A">
      {Array.from({ length: 28 }).map((_, i) => <circle key={i} cx={rnd(2, i) * 1920} cy={rnd(7, i) * 1080} r={2 + rnd(9, i) * 3} fill="#F6EFE3" opacity={0.5 + Math.sin(t / 5 + i) * 0.3} />)}
      <circle cx={1360} cy={560} r={300} fill="#C8502E" stroke={INK} strokeWidth={10} />
      <circle cx={1260} cy={470} r={58} fill="#A83E22" /><circle cx={1480} cy={650} r={42} fill="#A83E22" /><circle cx={1390} cy={380} r={30} fill="#A83E22" />
      <path d="M 1110 400 Q 1200 330 1300 300" fill="none" stroke="#FF9A7A" strokeWidth={14} opacity={0.4} strokeLinecap="round" />
      <circle cx={300} cy={780} r={80} fill="#3E7CC8" stroke={INK} strokeWidth={8} />
      <path d="M 250 760 q 30 -30 60 0 q -10 30 30 40" fill="#4CC774" stroke="none" opacity={0.9} />
      <path d="M 300 780 Q 760 80 1360 560" fill="none" stroke="#F6EFE3" strokeWidth={6} strokeDasharray="4 22" strokeLinecap="round" opacity={0.7} />
      <g transform={`translate(${ax} ${ay}) rotate(${lerp(-40, 40, f)})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
        <rect x={-46} y={-24} width={92} height={48} rx={24} fill="#E9E2D2" />
        <circle cx={14} cy={0} r={12} fill="#3E7CC8" />
      </g>
      <Tag x={960} y={170} t={t - 22} text="ALL PRETEND" />
    </Card>
  );
};
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="h15">
    <SchLabel x={960} y={210} t={t - 2} text="4 OF 6" size={96} color={SCH.live} />
    {Array.from({ length: 6 }).map((_, i) => {
      const lit = i < 4 ? clamp((t - 16 - i * 7) / 5) : 0;
      return (
        <g key={i}>
          <Man x={330 + i * 252} y={760} s={1.45} color={lit > 0.5 ? '#FF9A5A' : SCH.dim} />
          {lit > 0 ? <g transform={`translate(${330 + i * 252 + 90} ${490 - lit * 20}) scale(${backOut(lit)})`}><Moon x={0} y={0} s={1.2} /></g> : null}
        </g>
      );
    })}
    <SchLabel x={960} y={900} t={t - 44} text="SLEEP PROBLEMS" size={56} color={SCH.dim} />
  </SchFrame>
);

// ---------------------------------------------------------------- S16: that's real
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="h16">
    <g transform="translate(960 520) scale(2.4) translate(-960 -540)"><Tag x={960} y={540} t={t - 2} text="THAT'S REAL" mark="check" markT={12} /></g>
    <SchLabel x={960} y={800} t={t - 14} text="PNAS 2013" size={44} color={SCH.dim} />
  </SchFrame>
);

// ---------------------------------------------------------------- S17: one slept less and less
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const hours = [8, 7, 6, 5, 3.8, 2.8];
  return (
    <SchFrame t={t} len={len} id="h17">
      <SchLabel x={960} y={200} t={t - 2} text="HOURS OF SLEEP" size={60} />
      <path d="M 280 860 L 1640 860" stroke={SCH.line} strokeWidth={8} strokeLinecap="round" />
      {hours.map((h, i) => {
        const g = easeOut(clamp((t - 4 - i * 6) / 8));
        const hh = h * 70 * g;
        const bad = i >= 4;
        return <rect key={i} x={340 + i * 220} y={860 - hh} width={140} height={hh} rx={14} fill={bad ? RED : SCH.live} stroke={INK} strokeWidth={6} />;
      })}
      <g transform="translate(1560 360)"><Moon x={0} y={0} s={2.2} /></g>
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S18: body clock out of sync
export const Clock: React.FC<{ x: number; y: number; s?: number; hand: number; color?: string; label?: string }> = ({ x, y, s = 1, hand, color = SCH.line }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={color} strokeWidth={9} strokeLinecap="round" fill="none">
    <circle r={200} fill="#13182A" />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d={`M 0 -176 L 0 -${i % 3 ? 160 : 148}`} transform={`rotate(${i * 30})`} strokeWidth={i % 3 ? 5 : 9} />)}
    <path d="M 0 0 L 0 -150" transform={`rotate(${hand})`} />
    <path d="M 0 0 L 0 -92" transform={`rotate(${hand / 12})`} strokeWidth={13} />
    <circle r={10} fill={color} />
  </g>
);
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const base = t * 4;
  const drift = easeOut(clamp((t - 10) / 50)) * 130;
  return (
    <SchFrame t={t} len={len} id="h18">
      <SchLabel x={560} y={250} t={t - 2} text="THE CREW" size={52} color={SCH.dim} />
      <SchLabel x={1360} y={250} t={t - 6} text="HIM" size={52} color={SCH.dim} />
      <Clock x={560} y={590} s={1.35} hand={base} />
      <Clock x={1360} y={590} s={1.35} hand={base + drift} color={drift > 60 ? '#FF9A5A' : SCH.line} />
      <path d="M 860 590 L 1060 590" stroke={SCH.dim} strokeWidth={8} strokeDasharray="10 16" strokeLinecap="round" />
      <Tag x={960} y={930} t={t - 44} text="OUT OF SYNC" mark="x" markT={10} />
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S19: you have no crew
export const Ghost: React.FC<{ u: number; w: number; o: number }> = ({ u, w, o }) => {
  const sp = stand(R, u, w);
  const sc = sp.scale;
  const hy = sp.y - 176 * sc;
  return (
    <g opacity={o} stroke="#CFE6F2" strokeWidth={5} strokeDasharray="12 12" fill="none" strokeLinecap="round">
      <circle cx={sp.x} cy={hy} r={34 * sc} />
      <path d={`M ${sp.x - 52 * sc} ${sp.y + 20 * sc} Q ${sp.x - 56 * sc} ${hy + 70 * sc} ${sp.x} ${hy + 66 * sc} Q ${sp.x + 56 * sc} ${hy + 70 * sc} ${sp.x + 52 * sc} ${sp.y + 20 * sc}`} />
      <path d={`M ${sp.x - 22 * sc} ${sp.y + 20 * sc} L ${sp.x - 22 * sc} ${sp.y + LEG_LEN * sc} M ${sp.x + 22 * sc} ${sp.y + 20 * sc} L ${sp.x + 22 * sc} ${sp.y + LEG_LEN * sc}`} />
    </g>
  );
};
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.42, 0.62);
  const g = clamp((t - 3) / 8) * (1 - clamp((t - 24) / 8));
  return (
    <Rm t={t} len={len} id="h19" stage={LIVED} cx={960} cy={560} z={[1.05, 1.15]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.2, look: 0.2, tilt: 2, headTilt: -5, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'tired']] }]}
      over={<Tag x={1560} y={200} t={t - 12} text="CREW: 0" mark="x" markT={6} />}>
      <GaryAt plain />
      {[[0.66, 0.6], [0.78, 0.74], [0.2, 0.82], [0.62, 0.9], [0.86, 0.55]].map(([u, w], i) => <Ghost key={i} u={u} w={w} o={g * 0.55} />)}
    </Rm>
  );
};

// ---------------------------------------------------------------- S20: you have Gary
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.46);
  const head = headOf({ x: sp.x, y: sp.y, scale: sp.scale, yaw: 0.85 });
  return (
    <Rm t={t} len={len} id="h20" stage={LIVED} cx={(head.x + GP.x) / 2 + 10} cy={(head.y + GP.y) / 2 - 40} z={[2.6, 2.75]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.85, look: 0.9, tilt: 5, armL: { a: 14, b: 4 }, armR: { a: 24, b: 12 } }), face: [[0, 'tired'], [10, 'happy']] }]}>
      <g transform={`translate(0 ${-Math.abs(Math.sin(t / 6)) * 2 * GP.s})`}><GaryAt face="smile" /></g>
    </Rm>
  );
};

// ---------------------------------------------------------------- S21: at night you stare at the ceiling
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const blink = t % 60 > 52 ? 1 : 0;
  const eye = (cx: number) => (
    <g>
      <ellipse cx={cx} cy={930} rx={150} ry={112} fill="#8E7AA0" opacity={0.5} />
      <ellipse cx={cx} cy={900} rx={128} ry={90} fill="#F6EFE3" stroke={INK} strokeWidth={8} />
      <circle cx={cx + 8} cy={868 + Math.sin(t / 20) * 3} r={44} fill="#3A2E24" /><circle cx={cx + 8} cy={868 + Math.sin(t / 20) * 3} r={20} fill={INK} />
      <circle cx={cx - 8} cy={852} r={9} fill="#FFFFFF" />
      <path d={`M ${cx - 140} 880 Q ${cx} ${770 + blink * 120} ${cx + 140} 880 L ${cx + 140} ${810 + blink * 100} Q ${cx} ${690 + blink * 130} ${cx - 140} ${810 + blink * 100} Z`} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d={`M ${cx - 130} 770 Q ${cx} 700 ${cx + 130} 760`} fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
    </g>
  );
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.12]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#22232A" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M ${-400 + i * 360} -400 L ${-400 + i * 360} 1480`} stroke="#1A1B21" strokeWidth={6} />)}
      <rect x={-400} y={250} width={2720} height={70} fill="#4A505C" stroke={INK} strokeWidth={6} />
      <path d="M 1500 -400 L 1440 100 L 1480 200 L 1410 380 L 1450 560" fill="none" stroke="#14151A" strokeWidth={9} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M 440 -400 L 440 150" stroke="#14151A" strokeWidth={14} />
      <g transform="translate(440 150)">
        <rect x={-30} y={0} width={60} height={50} rx={10} fill="#7A808C" stroke={INK} strokeWidth={6} />
        <path d="M -50 50 Q -80 150 0 160 Q 80 150 50 50 Z" fill="#3A3D48" stroke={INK} strokeWidth={6} />
      </g>
      <circle cx={440} cy={200} r={540} fill={BULB_COL} opacity={0.07} />
      <rect x={0} y={640} width={1920} height={500} fill="#14121C" opacity={0.55} />
      {eye(700)}{eye(1220)}
    </g>
  );
};

// ---------------------------------------------------------------- S22: you hear footsteps
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.5);
  const steps = [6, 18, 30];
  const hit = steps.reduce((m, b) => Math.max(m, pulse(t, b, 8)), 0);
  const dust = steps.flatMap((b, k) => Array.from({ length: 7 }).map((_, i) => ({ b, k, i })));
  return (
    <Rm t={t} len={len} id="h22" stage={LIVED} cx={sp.x - 10} cy={sp.y - 150} z={[1.8, 1.95]} bulb={1 - hit * 0.55}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.1, look: -0.2, tilt: 2, headTilt: -10 + hit * -3, armL: { a: 10, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'worried']] }]}>
      <GaryAt face="calm" />
      {dust.map(({ b, k, i }) => {
        const d = t - b;
        if (d < 0 || d > 22) return null;
        const x = 560 + rnd(k + 3, i) * 800;
        return <circle key={`${k}${i}`} cx={x} cy={BULB.y - 130 + d * (5 + rnd(k, i) * 5)} r={4 + rnd(i, k) * 4} fill="#E6E0D0" opacity={0.95 * (1 - d / 22)} />;
      })}
    </Rm>
  );
};

// ---------------------------------------------------------------- S23: you hear Lily's voice
export const LilyGhost: React.FC<{ t: number; u: number; w: number; o: number; expr?: Expr }> = ({ t, u, w, o, expr = 'happy' }) => {
  const sp = stand(R, u, w, 0.45);
  const h = headOf({ x: sp.x, y: sp.y, scale: sp.scale, yaw: 0.6 });
  return (
    <g>
      <circle cx={sp.x} cy={sp.y - 90 * sp.scale} r={190 * sp.scale} fill="#FFFFFF" opacity={o * 0.16} filter="url(#blur10)" />
      <g opacity={o}>
        <Hero look={LILY} pose={{ ...full(t, standAt(sp, { yaw: 0.6, look: 0.5, armL: { a: 12, b: -6 }, armR: { a: 14, b: -6 } })), ...faceAt(t, [[0, expr]]) } as Pose} rimId="rimR" shadow={0} />
      </g>
      <Waves x={h.x + 40 * sp.scale} y={h.y + 20 * sp.scale} t={t} s={sp.scale * 2} dir={1} o={o} />
    </g>
  );
};
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.62, 0.5);
  const o = 0.7 * clamp((t - 4) / 10);
  return (
    <Rm t={t} len={len} id="h23" stage={LIVED} cx={(sp.x + 760) / 2} cy={sp.y - 50} z={[1.55, 1.7]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.7, look: -0.9, tilt: -2, headTilt: 4, armL: { a: 14, b: 4 }, armR: { a: 14, b: 4 } }), face: [[0, 'worried']] }]}>
      <GaryAt face="calm" />
      <LilyGhost t={t} u={0.3} w={0.42} o={o} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S24: you're not sure it's real
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const fl = (Math.floor(t / 3) % 4 === 2 || Math.floor(t / 5) % 7 === 4) ? 0.15 : 1;
  return (
    <YC t={t} len={len} id="h24" z={[3.3, 3.5]} dx={-110} face={[[0, 'worried']]}
      pose={{ yaw: -0.4, look: -0.8, headTilt: Math.sin(t / 5) * 5 }}>
      <LilyGhost t={t} u={0.38} w={0.5} o={0.55 * fl} />
    </YC>
  );
};

// ---------------------------------------------------------------- S25: you can't remember her laugh
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const fade = easeOut(clamp((t - 10) / 50));
  const hy = 500;
  const sc = 2.3;
  const pose = full(t, { x: 960, y: hy + 176 * sc, scale: sc, yaw: 0.15, look: 0.1, armL: { a: 10, b: -4 }, armR: { a: 10, b: -4 } });
  return (
    <Card t={t} len={len} bg="#2D2A3C" glow="#E9C0FF">
      <circle cx={960} cy={480} r={420} fill="#FFFFFF" opacity={0.08} />
      <g opacity={1 - fade * 0.55} style={{ filter: `blur(${fade * 8}px)` }}>
        <Hero look={LILY} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [22, 'neutral']]) } as Pose} rimId="rimR" shadow={0} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2D2A3C" opacity={fade * 0.3} />
      {[0, 1, 2].map((i) => <text key={i} x={560 + i * 400} y={310 - i * 30} fontFamily={FONT.title} fontWeight={800} fontSize={120} fill="#E9C0FF" opacity={clamp((t - 30 - i * 5) / 6) * 0.8} textAnchor="middle">?</text>)}
    </Card>
  );
};

// ---------------------------------------------------------------- S26: that scares you most
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const pp = Math.max(pulse(t, 10), pulse(t, 24), pulse(t, 40));
  return (
    <YC t={t} len={len} id="h26" z={[3.7, 4.2]} dx={30} face={[[0, 'worried'], [20, 'shock']]} dark={0.1 + clamp(t / 40) * 0.12}
      pose={{ yaw: 0.2, look: 0.1, headTilt: -3 }}
      over={<rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={pp * 0.14} style={{ mixBlendMode: 'screen' }} />} />
  );
};

// ---------------------------------------------------------------- S27: you mark every day with a pen
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const s = 3.6;
  const gx = 240 + 5 * 34 * s;
  const gy = 330 + 2 * 30 * s;
  const a = { x: gx - 3 * s, y: gy + 18 * s };
  const b = { x: gx + 24 * s, y: gy + 4 * s };
  const f = easeOut(clamp((t - 20) / 16));
  const tip = { x: lerp(a.x, b.x, f), y: lerp(a.y, b.y, f) };
  const mv = clamp((t - 4) / 14);
  const px = lerp(tip.x + 420, tip.x, easeOut(mv));
  const py = lerp(tip.y - 420, tip.y, easeOut(mv));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#4A4E58" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M -400 ${i * 90} L 2320 ${i * 90}`} stroke="#3E424C" strokeWidth={4} />)}
      <Tally x={240} y={330} n={149} s={s} />
      <path d={`M ${a.x} ${a.y} L ${tip.x} ${tip.y}`} stroke="#1E1C24" strokeWidth={2.4 * s} strokeLinecap="round" />
      <Glow x={960} y={120} r={900} o={0.35} />
      <g stroke={INK} strokeWidth={9} strokeLinejoin="round" strokeLinecap="round">
        <path d={`M ${px + 1000} ${py - 1000} L ${px + 240} ${py - 240}`} stroke="#E9A33A" strokeWidth={230} />
        <path d={`M ${px + 240} ${py - 240} L ${px + 70} ${py - 70}`} stroke="#E9C46A" strokeWidth={22} />
        <path d={`M ${px + 70} ${py - 70} L ${px} ${py}`} stroke="#1E1C24" strokeWidth={14} />
        <circle cx={px + 250} cy={py - 250} r={100} fill={SKIN} />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- S28: the wall is almost full
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(kf(t, [[0, 700], [len, 960]]), kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.5], [len, 1.0]], easeOut))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#3E424C" />
    {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M -400 ${i * 90} L 2320 ${i * 90}`} stroke="#34373F" strokeWidth={4} />)}
    <rect x={222} y={290} width={1500} height={345} rx={22} fill="none" stroke="#8A8290" strokeWidth={5} strokeDasharray="18 16" opacity={0.6} />
    <Tally x={240} y={330} n={168} s={3.6} />
    <Glow x={640} y={60} r={1000} o={0.45} />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.18} />
  </g>
);

// ---------------------------------------------------------------- S29: day one hundred seventy
export const S29: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={170} marks={170} />;

// ---------------------------------------------------------------- S30: then you hear...
export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="h30" stage={{ ...LATE, tally: 170 }} z={[3.2, 3.7]} dx={-20} dark={0.2} bulb={t > 8 ? 0.7 : 1} shakeT={3}
    face={[[0, 'neutral'], [3, 'shock']]}
    pose={{ yaw: kf(t, [[0, 0.3], [6, -0.7]], easeOut), look: kf(t, [[0, 0.2], [6, -1]], easeOut), headTilt: kf(t, [[0, 0], [6, 6]]) }} />
);

// ---------------------------------------------------------------- S31: a tap (the steel door)
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={shk(t, 3, 6, 5)}>
    <g transform={camT(960, 520, kf(t, [[0, 1.02], [len, 1.12]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2C34" />
      <SteelDoorFace x={560} y={-80} w={800} h={1300} wheel={0} cut={0} t={t} />
      <Glow x={960} y={-60} r={700} o={0.3} />
      {[2, 12].map((b, i) => {
        const d = t - b;
        if (d < 0) return null;
        const k = clamp(d / 14);
        return (
          <g key={b} fill="none" stroke="#FFE3C0">
            <circle cx={960} cy={420} r={30 + k * 260} strokeWidth={14 - k * 10} opacity={(1 - k) * (i ? 0.55 : 0.95)} />
            <circle cx={960} cy={420} r={10 + k * 120} strokeWidth={8} opacity={(1 - k) * (i ? 0.4 : 0.8)} />
          </g>
        );
      })}
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.3} />
    </g>
  </g>
);
