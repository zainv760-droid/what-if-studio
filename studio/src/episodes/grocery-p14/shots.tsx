import React from 'react';
import { Hero, faceAt, kf, clamp, easeOut, rnd, Schematic, SCH, ShotProps, FONT } from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, Cam, Pip, Vignette, Chip, BigWord,
  DOCTOR, KID, DUNKLEY, EMMA, INK, GOLD, RED, CREAM, handOf,
} from '../grocery-common';
import { Puff } from '../grocery-common/extra';
import { Porch, Flowers } from '../grocery-p15/shots';

// Grocery full video, part 14: day 30 on Emma's porch. "I finished. Every item. Every aisle." The flowers, "will you marry me?",
// the long silence, she steps back, "No," the word hits harder than any stomachache, "I said it was a challenge", the rewards / the hour /
// the kiss were for fun, "someone who looks like..." (never finished), the crowd goes quiet, a phone drops, "not my type anymore",
// click, a hundred pounds heavier, small flowers, "It was never really about the groceries." Belly k = 1.06.

const K = 1.06;
const GRD = 900;
const DOORX = 560;

const standing = (x: number, s: number, ground: number, extra: Record<string, unknown> = {}) =>
  P(x, groundY(s, ground), s, { yaw: 0.3, look: 0.4, ...ARMS, ...extra } as any);

const mk = (b: any, j: string, js: string, h: string, acc: string = CREAM) => ({ ...b, jacket: j, jacketShade: js, hair: h, accent: acc });
const CR = [
  mk(DOCTOR, '#C4542E', '#9A3E20', '#2E2E36'), mk(DUNKLEY, '#3E6FA3', '#2F5580', '#3A3A44', GOLD), mk(KID, '#7A9A52', '#5C7A3C', '#3A2620'),
  mk(DOCTOR, '#2F8E86', '#206A64', '#5A3A28'), mk(DUNKLEY, '#8E7AB5', '#6E5A95', '#1A1A22'), mk(KID, '#B8403C', '#8A2E2C', '#4A3426'),
  mk(DOCTOR, '#7A6A5A', '#5A4A3C', '#2A2A32'),
];
const CX: [number, number][] = [[1250, 1.12], [1410, 1.2], [1570, 1.1], [1730, 1.18], [1860, 1.1], [1330, 0.95], [1650, 0.95]];

// ---------- local props ----------

const Emma: React.FC<{ x: number; s?: number; t: number; face?: [number, string][]; extra?: Record<string, unknown>; ground?: number; look?: any }> = ({ x, s = 1.5, t, face = [[0, 'neutral']], extra = {}, ground = GRD, look = EMMA }) => (
  <Hero look={look} pose={{ ...standing(x, s, ground, { yaw: 0.5, look: 0.8, ...extra }), ...faceAt(t, face as any) } as any} rimId="rimSoft" shadow={0.7} />
);

const EmmaClose: React.FC<{ x?: number; t: number; face: [number, string][]; yaw?: number; look?: number; y?: number }> = ({ x = 960, t, face, yaw = 0.1, look = 0, y = 540 }) => (
  <Hero look={EMMA} pose={{ ...close(x, y, 3.1, { yaw, look }), ...faceAt(t, face as any) } as any} rimId="rimSoft" shadow={0} />
);

const Crowd: React.FC<{ t: number; hush?: number; phones?: boolean; drop?: number }> = ({ t, hush = 0, phones = true, drop = 0 }) => (
  <g>
    {CX.map(([x, s], i) => {
      const raise = phones ? 118 - hush * 100 : 14;
      const p = standing(x, s, (i >= 5 ? GRD - 24 : GRD + 40), { yaw: -0.4, look: -0.6, armR: { a: raise, b: 40 - hush * 40 }, sway: 3 } as any);
      const h = handOf(p as any, 'R');
      const dropped = drop > 0 && i === 3;
      return (
        <g key={i}>
          <Hero look={CR[i]} pose={{ ...p, ...faceAt(t, [[0, hush > 0.5 ? 'worried' : 'happy']] as any) } as any} rimId="rimSoft" shadow={0.6} />
          {phones && !dropped ? <rect x={h.x - 12} y={h.y - 30 + hush * 20} width={26} height={44} rx={5} fill="#1E2A40" stroke={INK} strokeWidth={3} transform={`rotate(-14 ${h.x} ${h.y})`} /> : null}
        </g>
      );
    })}
  </g>
);

const Scene: React.FC<{ t: number; id: string; open?: number; dim?: number; emmaX?: number; emmaFace?: [number, string][]; heroFace?: [number, string][]; crowd?: boolean; hush?: number; flowers?: boolean; heroX?: number; emmaExtra?: Record<string, unknown>; heroExtra?: Record<string, unknown>; hideEmma?: boolean; droop?: number }> = ({
  t, id, open = 1, dim = 0, emmaX = 680, emmaFace = [[0, 'neutral']], heroFace = [[0, 'neutral']], crowd = true, hush = 0, flowers = true, heroX = 1010, emmaExtra = {}, heroExtra = {}, hideEmma = false, droop = 0.2,
}) => (
  <g>
    <Porch t={t} id={id} dim={dim} open={open} />
    {crowd ? <Crowd t={t} hush={hush} /> : null}
    {hideEmma ? null : <Emma x={emmaX} t={t} face={emmaFace} extra={emmaExtra} />}
    <Pip pose={{ ...standing(heroX, 1.5, GRD, { yaw: -0.6, look: -0.9, armR: { a: 40, b: -10 }, ...heroExtra }), ...faceAt(t, heroFace as any) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    {flowers ? <Flowers x={heroX - 90} y={GRD - 120} s={1.0} t={t} droop={droop} /> : null}
  </g>
);


const Star: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M 0 -110 L 32 -34 L 112 -30 L 50 22 L 70 100 L 0 56 L -70 100 L -50 22 L -112 -30 L -32 -34 Z" fill={GOLD} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
);

const Clock: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={120} fill={CREAM} stroke={INK} strokeWidth={9} />
    {Array.from({ length: 12 }).map((_, i) => <path key={i} d="M 0 -104 V -88" stroke={INK} strokeWidth={5} transform={`rotate(${i * 30})`} />)}
    <path d="M 0 0 V -78" stroke={INK} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 18})`} />
    <path d="M 0 0 V -50" stroke={RED} strokeWidth={9} strokeLinecap="round" transform={`rotate(${t * 1.5})`} />
    <circle r={9} fill={INK} />
  </g>
);

const Lips: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 0 Q -60 -70 0 -36 Q 60 -70 110 0 Q 60 80 0 70 Q -60 80 -110 0 Z" fill="#D9534F" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -100 -2 Q 0 24 100 -2" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <path d="M -50 -26 Q -24 -44 -6 -30" fill="none" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.45} />
  </g>
);

const Check: React.FC<{ x: number; y: number; t: number; at?: number; s?: number }> = ({ x, y, t, at = 0, s = 1 }) => {
  const k = easeOut(seg(t, at, at + 12));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <rect x={-70} y={-70} width={140} height={140} rx={24} fill="#FFFFFF" stroke={INK} strokeWidth={9} />
      <path d="M -40 4 L -10 36 L 44 -40" fill="none" stroke="#3E9A5A" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={200} strokeDashoffset={200 * (1 - k)} />
    </g>
  );
};

const LineCard: React.FC<{ t: number; id: string; lines: [string, string?][]; size?: number; step?: number }> = ({ t, id, lines, size = 150, step = 10 }) => (
  <g>
    <Schematic t={t} id={id} />
    {lines.map(([txt, c], i) => {
      const k = pop(t, i * step, 8);
      return (
        <g key={i} transform={`translate(960 ${540 + (i - (lines.length - 1) / 2) * size * 1.25 + (1 - k) * 24})`} opacity={k}>
          <text textAnchor="middle" y={size * 0.34} fontFamily={FONT.ui} fontSize={size} fontWeight={800} letterSpacing={6} fill={c || SCH.line}>{txt}</text>
        </g>
      );
    })}
  </g>
);

const PhoneDrop: React.FC<{ t: number }> = ({ t }) => {
  const k = seg(t, 0, 16);
  const y = 120 + 760 * k * k;
  const cr = seg(t, 16, 22);
  return (
    <g>
      <ellipse cx={960} cy={940} rx={150} ry={16} fill="#000" opacity={0.3} />
      <g transform={`translate(960 ${Math.min(y, 880)}) rotate(${(1 - cr) * 200 * k + cr * 12})`}>
        <rect x={-90} y={-170} width={180} height={340} rx={26} fill="#22262E" stroke={INK} strokeWidth={8} />
        <rect x={-76} y={-150} width={152} height={300} rx={16} fill="#1E2A40" />
        {cr > 0 ? <path d="M -70 -120 L -10 -10 L -50 60 M -10 -10 L 60 40 M -10 -10 L 40 -100" stroke="#FFFFFF" strokeWidth={4} fill="none" opacity={0.8} /> : null}
      </g>
      {cr > 0 ? <Puff x={960} y={880} t={t} at={16} /> : null}
    </g>
  );
};

const Knob: React.FC<{ t: number }> = ({ t }) => {
  const k = easeOut(seg(t, 6, 14));
  return (
    <g>
      <rect width={1920} height={1080} fill="#6E2E2A" />
      <rect x={560} y={0} width={800} height={1080} fill="#B5463C" stroke={INK} strokeWidth={10} />
      <rect x={640} y={80} width={260} height={360} rx={14} fill="#9A362F" stroke={INK} strokeWidth={6} /><rect x={1020} y={80} width={260} height={360} rx={14} fill="#9A362F" stroke={INK} strokeWidth={6} />
      <circle cx={1180} cy={640} r={80} fill={GOLD} stroke={INK} strokeWidth={9} /><circle cx={1180} cy={640} r={50} fill="#D4B04E" stroke={INK} strokeWidth={5} />
      <rect x={1130} y={760} width={100} height={170} rx={30} fill="#8A8F98" stroke={INK} strokeWidth={8} />
      <rect x={1160} y={800} width={40} height={90} rx={10} fill="#4A4F58" transform={`rotate(${k * 90} 1180 845)`} />
    </g>
  );
};

const NightDim: React.FC<{ o: number }> = ({ o }) => <rect width={1920} height={1080} fill="#14101E" opacity={o} />;

// ---------- shots ----------

// "I finished."
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14a" open={0} hush={0} hideEmma heroFace={[[0, 'tired'], [18, 'happy']]} heroExtra={{ armL: { a: -50, b: -10 } }} />
  </Cam>
);

// "Every item."
const S2: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p14s2" />
    <Check x={560} y={500} t={t} at={2} s={2.4} />
    <text x={1200} y={560} textAnchor="middle" fontFamily={FONT.ui} fontSize={170} fontWeight={800} letterSpacing={6} fill={SCH.line}>EVERY</text>
    <text x={1200} y={730} textAnchor="middle" fontFamily={FONT.ui} fontSize={170} fontWeight={800} letterSpacing={6} fill={SCH.live}>ITEM</text>
  </g>
);

// "Every aisle."
const S3: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p14s3" />
    <Check x={560} y={500} t={t} at={2} s={2.4} />
    <text x={1200} y={560} textAnchor="middle" fontFamily={FONT.ui} fontSize={170} fontWeight={800} letterSpacing={6} fill={SCH.line}>EVERY</text>
    <text x={1200} y={730} textAnchor="middle" fontFamily={FONT.ui} fontSize={170} fontWeight={800} letterSpacing={6} fill={SCH.live}>AISLE</text>
  </g>
);

// "Just like you said."
const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14b" dim={0.14} open={0.6} />
    <Pip pose={{ ...close(960, 520, 3.0, { yaw: -0.2, look: -0.5 }), ...faceAt(t, [[0, 'happy'], [30, 'neutral']]) } as any} k={K * 0.4} />
    <Vignette id="p14s4" o={0.5} />
  </g>
);

// "You hold out the flowers."
const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14c" dim={0.34} open={1} />
    <Cam z={1.0} x={960} y={540}>
      <Flowers x={960} y={640 + 20 * (1 - easeOut(seg(t, 0, 14)))} s={4.2} t={t} droop={0.0} />
    </Cam>
    <Vignette id="p14s5" o={0.55} />
  </g>
);

// "So... will you marry me?"
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14d" crowd hush={0} emmaFace={[[0, 'neutral']]} heroFace={[[0, 'happy'], [30, 'worried']]} heroExtra={{ armR: { a: 80, b: 20 } }} droop={0} />
  </Cam>
);

// "She stares at you."
const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14e" dim={0.3} open={1} />
    <EmmaClose x={960} t={t} yaw={0.1} look={0} face={[[0, 'neutral'], [26, 'suspicious']]} />
    <Vignette id="p14s7" o={0.55} />
  </g>
);

// "Long."
const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14f" dim={0.3} open={1} />
    <Pip pose={{ ...close(960, 540, 3.0, { yaw: 0.1, look: 0.2 }), ...faceAt(t, [[0, 'worried'], [14, 'scared']]) } as any} k={K * 0.4} />
    <Vignette id="p14s8" o={0.55} />
  </g>
);

// "Silent."
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14g" hush={1} dim={0.12} emmaFace={[[0, 'neutral']]} heroFace={[[0, 'scared']]} droop={0.3} />
    {Array.from({ length: 4 }).map((_, i) => <path key={i} d="M 0 0 q 12 -10 24 0 q -12 14 -24 0" fill="#8A7A4A" transform={`translate(${(300 + i * 480 + t * 3) % 2000 - 100} ${620 + Math.sin(t / 9 + i) * 40 + i * 50}) rotate(${t * 4 + i * 60})`} opacity={0.8} />)}
  </Cam>
);

// "Then she takes a step back."
const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14h" hush={1} emmaX={kf(t, [[0, 700], [len, 590]])} emmaFace={[[0, 'neutral'], [20, 'smug']]} heroFace={[[0, 'worried']]} droop={0.3} emmaExtra={{ yaw: 0.2 }} />
  </Cam>
);

// "No,"
const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14i" dim={0.28} open={1} />
    <EmmaClose x={800} t={t} yaw={0.2} look={0.4} face={[[0, 'neutral'], [8, 'smug']]} />
    <BigWord x={1500} y={460} t={t - 2} text="NO." size={300} color={RED} rot={-6} />
    <Vignette id="p14s11" o={0.55} />
  </g>
);

// "she says."
const S12: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14j" hush={1} emmaX={620} emmaFace={[[0, 'neutral']]} heroFace={[[0, 'shocked']]} droop={0.7} heroExtra={{ armR: { a: 20, b: -6 } }} />
  </Cam>
);

// "The word hits harder than any stomachache."
const S13: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 4, 18));
  return (
    <g>
      <Porch t={t} id="p14k" dim={0.2} open={1} />
      <g transform={`translate(0 ${k * 14})`}>
        <Pip pose={{ ...close(960, 520, 3.0, { yaw: 0, look: 0, headTilt: -4 * k }), ...faceAt(t, [[0, 'neutral'], [8, 'shocked'], [34, 'worried']]) } as any} k={K * 0.4} />
      </g>
      {[0, 1, 2].map((i) => <circle key={i} cx={960} cy={760} r={20 + seg(t, 4 + i * 5, 30) * 520} fill="none" stroke={RED} strokeWidth={10} opacity={0.5 * (1 - seg(t, 4 + i * 5, 30))} />)}
      <Vignette id="p14s13" o={0.55} />
    </g>
  );
};

// "...than any stomachache."
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={600}>
    <Porch t={t} id="p14l" dim={0.2} open={1} />
    <Pip pose={{ ...standing(960, 1.7, GRD, { yaw: 0.0, look: 0, armR: { a: 70, b: 80 }, armL: { a: 70, b: 80 }, tilt: 6, headTilt: -4 }), ...faceAt(t, [[0, 'worried'], [20, 'scared']]) } as any} k={K} wob={Math.sin(t * 0.5) * 0.04} />
    <Chip x={1380} y={420} t={t - 4} text="OUCH" size={110} bg={RED} fg="#FFFFFF" rot={5} />
  </Cam>
);

// "What?" you whisper.
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14m" dim={0.26} open={1} />
    <Pip pose={{ ...close(960, 540, 3.1, { yaw: 0.1, look: 0 }), ...faceAt(t, [[0, 'shocked']]) } as any} k={K * 0.4} />
    <Vignette id="p14s15" o={0.55} />
  </g>
);

// "Emma, you said..."
const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14n" dim={0.26} open={1} />
    <Pip pose={{ ...close(960, 520, 3.1, { yaw: -0.2, look: -0.5 }), ...faceAt(t, [[0, 'worried'], [30, 'scared']]) } as any} k={K * 0.4} />
    <Vignette id="p14s16" o={0.55} />
  </g>
);

// "I said it was a challenge."
const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14o" dim={0.28} open={1} />
    <EmmaClose x={960} t={t} yaw={0.1} look={0} face={[[0, 'smug']]} />
    <Vignette id="p14s17" o={0.55} />
  </g>
);

// "she says. I never said I'd actually do it."
const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14p" hush={1} emmaX={640} emmaFace={[[0, 'neutral'], [30, 'smug']]} heroFace={[[0, 'shocked']]} droop={0.8} emmaExtra={{ armL: { a: 60, b: 20 }, armR: { a: 60, b: 20 } }} />
  </Cam>
);

// "But the rewards..."
const S19: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p14s19" />
    <Star x={960} y={500} s={2.6 * (0.7 + 0.3 * pop(t, 0, 8))} rot={Math.sin(t / 6) * 6} />
    <text x={960} y={900} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={8} fill={SCH.line}>REWARDS</text>
  </g>
);

// "the hour..."
const S20: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p14s20" />
    <Clock x={960} y={500} s={2.4 * (0.7 + 0.3 * pop(t, 0, 8))} t={t} />
    <text x={960} y={900} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={8} fill={SCH.line}>THE HOUR</text>
  </g>
);

// "the kiss..."
const S21: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="p14s21" />
    <Lips x={960} y={500} s={2.6 * (0.7 + 0.3 * pop(t, 0, 8))} />
    <text x={960} y={900} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={8} fill={SCH.line}>THE KISS</text>
  </g>
);

// "Those were for fun,"
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14q" dim={0.28} open={1} />
    <EmmaClose x={1000} t={t} yaw={-0.1} look={-0.3} face={[[0, 'smug']]} />
    <Vignette id="p14s22" o={0.55} />
  </g>
);

// "she says. You didn't actually think I'd marry someone who looks like..."
const S23: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.04 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14r" hush={1} emmaX={660} emmaFace={[[0, 'smug'], [40, 'suspicious']]} heroFace={[[0, 'worried'], [40, 'scared']]} droop={0.9} emmaExtra={{ armR: { a: 20, b: -6 } }} />
  </Cam>
);

// "...someone who looks like..."
const S24: React.FC<ShotProps> = ({ t, len }) => {
  const sc = Math.max(0, easeOut(seg(t, 0, 30)));
  return (
    <g>
      <Porch t={t} id="p14s" dim={0.3} open={1} />
      <EmmaClose x={960} t={t} yaw={0.1} look={0.4} face={[[0, 'suspicious']]} />
      <rect width={1920} height={1080} fill="#000" opacity={0.12 * sc} />
      <Vignette id="p14s24" o={0.6} />
    </g>
  );
};

// "She waves a hand at you."
const S25: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
    <Scene t={t} id="p14t" hush={1} emmaX={650} emmaFace={[[0, 'suspicious']]} heroFace={[[0, 'worried']]} droop={0.9} emmaExtra={{ armR: { a: 80 + Math.sin(t / 3) * 14, b: 14 } }} />
  </Cam>
);

// "She doesn't finish the sentence."
const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14u" dim={0.32} open={1} />
    <EmmaClose x={860} t={t} yaw={-0.4} look={-0.9} face={[[0, 'neutral']]} />
    <Vignette id="p14s26" o={0.6} />
  </g>
);

// "She doesn't have to."
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14v" dim={0.34} open={1} />
    <Pip pose={{ ...close(960, 560, 3.1, { yaw: 0.0, look: -0.4, headTilt: 4 }), ...faceAt(t, [[0, 'worried'], [20, 'tired']]) } as any} k={K * 0.4} />
    <Vignette id="p14s27" o={0.6} />
  </g>
);

// "Behind you, the crowd goes quiet."
const S28: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.02 - 0.02 * clamp(t / len)} x={960} y={540}>
    <Porch t={t} id="p14w" open={1} dim={0.1} />
    <Crowd t={t} hush={easeOut(seg(t, 4, 40))} />
    <Pip pose={{ ...standing(920, 1.5, GRD, { yaw: 0.2, look: 0.6, armR: { a: 20, b: -6 } }), ...faceAt(t, [[0, 'worried']]) } as any} k={K} />
    <NightDim o={0.16 * seg(t, 0, 40)} />
  </Cam>
);

// "Somebody's phone drops."
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14x" dim={0.5} open={1} />
    <PhoneDrop t={t} />
    <Vignette id="p14s29" o={0.55} />
  </g>
);

// "Emma shrugs."
const S30: React.FC<ShotProps> = ({ t, len }) => {
  const sh = easeOut(seg(t, 4, 14));
  return (
    <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
      <Scene t={t} id="p14y" hush={1} emmaX={650} emmaFace={[[0, 'neutral'], [8, 'smug']]} heroFace={[[0, 'tired']]} droop={1} emmaExtra={{ armL: { a: 30 + 30 * sh, b: 30 * sh }, armR: { a: 30 + 30 * sh, b: 30 * sh } }} />
    </Cam>
  );
};

// "Sorry."
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14z" dim={0.3} open={1} />
    <EmmaClose x={920} t={t} yaw={0.1} look={0.2} face={[[0, 'neutral']]} />
    <Vignette id="p14s31" o={0.55} />
  </g>
);

// "But you're just not my type anymore."
const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14aa" dim={0.3} open={1} />
    <EmmaClose x={920} t={t} yaw={0.1} look={0.3} face={[[0, 'smug']]} />
    <Vignette id="p14s32" o={0.6} />
  </g>
);

// "...not my type anymore."
const S33: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14ab" dim={0.4} open={1} />
    <Pip pose={{ ...close(960, 560, 3.1, { yaw: 0.0, look: -0.3 }), ...faceAt(t, [[0, 'shocked'], [16, 'tired']]) } as any} k={K * 0.4} />
    <Vignette id="p14s33" o={0.65} />
  </g>
);

// "She closes the door."
const S34: React.FC<ShotProps> = ({ t, len }) => {
  const o = 1 - easeOut(seg(t, 4, 32));
  return (
    <Cam z={1.0 + 0.03 * clamp(t / len)} x={960} y={560}>
      <Porch t={t} id="p14ac" open={o} />
      <Crowd t={t} hush={1} />
      <Emma x={kf(t, [[0, 680], [32, 690]])} t={t} face={[[0, 'neutral']]} extra={{ yaw: 0.1 }} look={EMMA} />
      <rect x={DOORX} y={440} width={240} height={470} fill="#B5463C" opacity={0} />
      <Pip pose={{ ...standing(1010, 1.5, GRD, { yaw: -0.6, look: -0.9, armR: { a: 20, b: -6 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} />
      <Flowers x={920} y={GRD - 120} s={1.0} t={t} droop={1} />
    </Cam>
  );
};

// "Click."
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Knob t={t} />
    <BigWord x={640} y={820} t={t - 8} text="CLICK" size={220} color={CREAM} rot={-6} />
    <Vignette id="p14s35" o={0.5} />
  </g>
);

// "And you stand on her porch."
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <Cam z={1.0 + 0.05 * clamp(t / len)} x={960} y={560}>
    <Porch t={t} id="p14ad" dim={0.2} open={0} />
    <Pip pose={{ ...standing(960, 1.5, GRD, { yaw: -0.2, look: -0.4, armR: { a: 20, b: -6 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.2) * 0.02} />
    <Flowers x={880} y={GRD - 120} s={1.0} t={t} droop={1} />
    <NightDim o={0.14} />
  </Cam>
);

// "A hundred pounds heavier."
const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14ae" dim={0.3} open={0} />
    <Pip pose={{ ...standing(960, 2.2, 1130, { yaw: 0.0, look: 0, armR: { a: 20, b: -6 } }), ...faceAt(t, [[0, 'tired']]) } as any} k={K} wob={Math.sin(t * 0.3) * 0.03} />
    <Chip x={1450} y={460} t={t - 4} text="100 LB" size={150} bg={GOLD} rot={4} />
    <Vignette id="p14s37" o={0.55} />
  </g>
);

// "Holding flowers"
const S38: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14af" dim={0.4} open={0} />
    <Flowers x={960} y={620} s={3.4} t={t} droop={1} />
    <Vignette id="p14s38" o={0.6} />
  </g>
);

// "that suddenly feel very, very small."
const S39: React.FC<ShotProps> = ({ t, len }) => {
  const s = kf(t, [[0, 3.0], [len, 0.45]]);
  return (
    <g>
      <Porch t={t} id="p14ag" dim={0.5} open={0} />
      <Flowers x={960} y={640} s={s} t={t} droop={1} />
      <Vignette id="p14s39" o={0.7} />
    </g>
  );
};

// "Here's the thing."
const S40: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Porch t={t} id="p14ah" dim={0.4} open={0} />
    <Pip pose={{ ...close(960, 540, 3.0, { yaw: 0.0, look: 0 }), ...faceAt(t, [[0, 'tired'], [14, 'neutral']]) } as any} k={K * 0.4} />
    <Vignette id="p14s40" o={0.6} />
  </g>
);

// "It was never really about the groceries."
const S41: React.FC<ShotProps> = ({ t }) => (
  <LineCard t={t} id="p14s41" size={130} step={22} lines={[['IT WAS NEVER', SCH.line], ['REALLY ABOUT', SCH.line], ['THE GROCERIES', SCH.live]]} />
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25,
  S26, S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41,
};
