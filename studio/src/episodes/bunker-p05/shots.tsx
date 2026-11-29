import React from 'react';
import {
  Hero, Pose, LEG_LEN, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS,
  Basement, BASEMENT, BasementStage, Barrel, Can, BaseMug, stand, Glow, Tag, Schematic, SCH, SchLabel, CountUp, FONT, ShotProps, Expr,
  FloatLabel, DizzyStars,
} from '../../engine';
import { shk, headOf, ChapterCard } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { YOU, STAGE, SPOT, standAt, DayCard } from '../bunker-p01/shots';
import { Room, YouClose } from '../bunker-p04/shots';

// "bunker" part 05: "Four: the thirsty week". Day 9: you count the water barrels (almost seven: 365 gal / 55 = 6.6),
// one gallon a day per person (Ready.gov), a year = 365 gallons, a gallon weighs about 8 lb, a full 55-gallon barrel
// about 480 lb. "That's real." Rationing: no showers, no laundry, a splash for teeth and face. You smell like a wet
// dog in a gym sock, even the canned corn looks away, you sniff your armpit, regret it, "It's fine". You'd trade the
// snack wall for one hot shower. The barrels creak.
// Cast: YOU = pip. Reusable water props are exported (Jug, LbScale, ShowerHead, Cross, Stink, SchFrame).

const R = BASEMENT;
const WATER: BasementStage = { ...STAGE.sealed, tally: 9 };
const GREEN = '#9BD36A';
const BLUE = '#6FB8E8';

/** Position of the i-th barrel's base on the back wall (see Basement) and its on-screen scale. */
const barrelAt = (i: number) => {
  const p = R.P(0.6 + i * 0.052, 1, 0.07);
  return { x: p.x, y: p.y, s: 0.5 * R.s(0.07) };
};
const BARREL_C = R.P(0.75, 0.75, 0.07);

// ---------------------------------------------------------------- shared props

/** A gallon jug (milk-jug shape with a handle), centred on x = 0, base at y = 200. `fill` 0..1 water level. */
export const Jug: React.FC<{ s?: number; fill?: number; id?: string; text?: string }> = ({ s = 1, fill = 0.8, id = 'jug', text = '1 GAL' }) => {
  const body = 'M -120 200 L -120 -60 Q -120 -110 -70 -130 L -40 -140 L -40 -190 L 40 -190 L 40 -140 L 70 -130 Q 120 -110 120 -60 L 120 200 Z';
  return (
    <g transform={`scale(${s})`}>
      <ellipse cx={8} cy={204} rx={150} ry={20} fill="#000" opacity={0.3} />
      <clipPath id={`${id}clip`}><path d={body} /></clipPath>
      <path d={body} fill="#CFE6F2" fillOpacity={0.3} />
      <g clipPath={`url(#${id}clip)`}>
        <rect x={-130} y={200 - fill * 400} width={260} height={fill * 400 + 6} fill={BLUE} opacity={0.85} />
        <rect x={-130} y={200 - fill * 400} width={260} height={10} fill="#BFE6FF" opacity={0.8} />
      </g>
      <path d={body} fill="none" stroke="#1A1622" strokeWidth={8} strokeLinejoin="round" />
      <path d="M 120 -70 Q 200 -70 200 -10 L 200 100 Q 200 150 120 150" fill="none" stroke="#1A1622" strokeWidth={10} strokeLinecap="round" />
      <rect x={-50} y={-216} width={100} height={30} rx={8} fill="#E9C46A" stroke="#1A1622" strokeWidth={6} />
      <rect x={-92} y={30} width={184} height={110} rx={8} fill="#F6EFE3" stroke="#1A1622" strokeWidth={5} />
      <text y={104} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={text.length > 5 ? 44 : 50} fill="#2E6FB0">{text}</text>
      <rect x={-104} y={-110} width={14} height={240} fill="#FFFFFF" opacity={0.25} />
    </g>
  );
};

/** A bathroom-style scale: a platform with a round dial. `v` 0..1 is the needle, `max` the full-scale label. Things sit
 *  on the platform at y = 180 (children). */
export const LbScale: React.FC<{ v: number; max: number; children?: React.ReactNode }> = ({ v, max, children }) => (
  <g>
    <ellipse cx={0} cy={262} rx={420} ry={24} fill="#000" opacity={0.3} />
    <rect x={-60} y={-100} width={120} height={290} fill="#6E7682" stroke="#1A1622" strokeWidth={6} />
    <circle cx={0} cy={-260} r={170} fill="#E9E2D2" stroke="#1A1622" strokeWidth={10} />
    {Array.from({ length: 11 }).map((_, i) => {
      const a = (lerp(-125, 125, i / 10) - 90) * (Math.PI / 180);
      return <path key={i} d={`M ${Math.cos(a) * 138} ${-260 + Math.sin(a) * 138} L ${Math.cos(a) * 156} ${-260 + Math.sin(a) * 156}`} stroke="#1A1622" strokeWidth={i % 5 === 0 ? 7 : 4} strokeLinecap="round" />;
    })}
    <text y={-300} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fill="#5A616C" letterSpacing={3}>LB</text>
    <text x={-118} y={-200} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fill="#5A616C">0</text>
    <text x={118} y={-200} textAnchor="middle" fontFamily={FONT.ui} fontSize={26} fill="#5A616C">{max}</text>
    <g transform={`translate(0 -260) rotate(${lerp(-125, 125, v)})`}>
      <path d="M -8 0 L 0 -140 L 8 0 Z" fill="#C0392B" stroke="#1A1622" strokeWidth={3} />
    </g>
    <circle cx={0} cy={-260} r={14} fill="#1A1622" />
    <rect x={-380} y={190} width={760} height={70} rx={24} fill="#8A929E" stroke="#1A1622" strokeWidth={8} />
    <rect x={-360} y={196} width={720} height={16} rx={8} fill="#B9C0CA" opacity={0.7} />
    {children}
  </g>
);

/** A shower head on a pipe, centred x = 0, the head's face at y = 0; water streaks fall when `on` > 0. */
export const ShowerHead: React.FC<{ t: number; on?: number; warm?: number }> = ({ t, on = 1, warm = 0 }) => (
  <g>
    <path d="M 120 -900 L 120 -260 Q 120 -200 60 -190" fill="none" stroke="#7A808A" strokeWidth={34} strokeLinecap="round" />
    <path d="M 120 -900 L 120 -260 Q 120 -200 60 -190" fill="none" stroke="#FFFFFF" strokeWidth={8} strokeLinecap="round" opacity={0.2} />
    <path d="M -190 -60 L 190 -60 L 120 -150 L -120 -150 Z" fill="#9AA0AA" stroke="#1A1622" strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={0} cy={-60} rx={190} ry={22} fill="#C3C8D0" stroke="#1A1622" strokeWidth={8} />
    {Array.from({ length: 9 }).map((_, i) => <circle key={i} cx={-150 + i * 37.5} cy={-60} r={4} fill="#4A505C" />)}
    {on > 0 ? Array.from({ length: 9 }).map((_, i) => (
      <path key={i} d={`M ${-150 + i * 37.5} ${-50 - 0} l ${(i - 4) * 4} 800`} stroke={BLUE} strokeWidth={7} strokeLinecap="round" strokeDasharray="60 70" strokeDashoffset={-(t * 26 + i * 23)} opacity={0.85 * on} />
    )) : null}
    {warm > 0 ? [0, 1, 2, 3].map((i) => {
      const ph = ((t * 0.9 + i * 11) % 44) / 44;
      return <circle key={i} cx={-120 + i * 80 + Math.sin(ph * 6 + i) * 20} cy={620 - ph * 520} r={40 + ph * 50} fill="#FFE3C0" opacity={0.35 * (1 - ph) * warm} />;
    }) : null}
  </g>
);

/** A red cross drawing on from t = 0 over a box of half-size `r` at (x, y). */
export const Cross: React.FC<{ x: number; y: number; r: number; t: number; w?: number }> = ({ x, y, r, t, w = 26 }) => {
  const a = clamp(t / 4);
  const b = clamp((t - 4) / 4);
  if (a <= 0) return null;
  return (
    <g stroke="#E0463A" strokeWidth={w} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 12px #7A1A14)' }}>
      <path d={`M ${x - r} ${y - r} L ${lerp(x - r, x + r, a)} ${lerp(y - r, y + r, a)}`} />
      {b > 0 ? <path d={`M ${x + r} ${y - r} L ${lerp(x + r, x - r, b)} ${lerp(y - r, y + r, b)}`} /> : null}
    </g>
  );
};

/** Green stink lines rising (wavy), centred on x, from y upward. */
export const Stink: React.FC<{ x: number; y: number; t: number; s?: number; n?: number }> = ({ x, y, t, s = 1, n = 4 }) => (
  <g fill="none" stroke={GREEN} strokeWidth={9 * s} strokeLinecap="round">
    {Array.from({ length: n }).map((_, i) => {
      const ph = ((t * 0.045 + i / n) % 1);
      const px = x + (i - (n - 1) / 2) * 60 * s;
      const py = y - ph * 260 * s;
      return <path key={i} d={`M ${px} ${py} q ${22 * s} ${-30 * s} 0 ${-60 * s} q ${-22 * s} ${-30 * s} 0 ${-60 * s}`} opacity={Math.sin(ph * Math.PI) * 0.9} />;
    })}
  </g>
);

/** A schematic ground with a slow push-in (all the facts in this part sit on it). */
export const SchFrame: React.FC<{ t: number; len: number; id: string; z?: [number, number]; children?: React.ReactNode }> = ({ t, len, id, z = [1.0, 1.06], children }) => (
  <g transform={camT(960, 540, kf(t, [[0, z[0]], [len, z[1]]]))}>
    <Schematic t={t + 300} id={id} />
    {children}
  </g>
);

/** A dark coloured card with a slow push-in (inserts that are not on the schematic). */
export const Card: React.FC<{ t: number; len: number; bg: string; glow?: string; children?: React.ReactNode }> = ({ t, len, bg, glow = '#FFFFFF', children }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.07]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill={bg} />
    <circle cx={960} cy={520} r={430} fill={glow} opacity={0.08} />
    {children}
  </g>
);

/** A concrete wall and floor with a bulb glow (inserts that sit in the bunker). */
export const FloorCard: React.FC<{ t: number; len: number; children?: React.ReactNode }> = ({ t, len, children }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <rect x={-400} y={-400} width={2720} height={1130} fill="#3E424C" />
    {Array.from({ length: 8 }).map((_, i) => <path key={i} d={`M -400 ${i * 100} L 2320 ${i * 100}`} stroke="#34373F" strokeWidth={3} />)}
    <rect x={-400} y={720} width={2720} height={760} fill="#2C2C33" />
    <path d="M -400 720 L 2320 720" stroke="#1A1A20" strokeWidth={8} />
    <Glow x={960} y={200} r={900} o={0.5} />
    {children}
  </g>
);

// ---------------------------------------------------------------- S1 - S2: chapter card, DAY 9

export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="4" name="THE THIRSTY WEEK" bg={<g transform={camT(BARREL_C.x, BARREL_C.y, 1.8)}><Basement t={t + 1200} id="w1" stage={WATER} /></g>} />
);
export const S2: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={9} marks={9} />;

// ---------------------------------------------------------------- S3: you count your water

export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.26);
  const sweep = kf(t, [[0, 80], [len, 128]]);
  const lab = [0, 1, 2, 3, 4, 5, 6].map((i) => {
    const b = barrelAt(i);
    return <FloatLabel key={i} x={b.x} y={b.y - 150 * b.s - 30} t={t - 5 - i * 5} text={`${i + 1}`} size={64} />;
  });
  return (
    <Room t={t} len={len} id="w3" stage={WATER} cx={(sp.x + BARREL_C.x) / 2 + 20} cy={sp.y - 20} z={[1.75, 1.85]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.65, look: 0.7, handR: 'point', armR: { a: sweep, b: 6 }, armL: { a: 14, b: -6 } }), face: [[0, 'neutral']] }]}>
      {lab}
    </Room>
  );
};

// ---------------------------------------------------------------- S4: barrels line the wall (wide)

export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.36, 0.62);
  return (
    <Room t={t} len={len} id="w4" stage={WATER} cx={1060} cy={560} z={[1.05, 1.18]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.55, look: 0.7, armL: { a: 10, b: -6 }, armR: { a: 14, b: -6 } }), face: [[0, 'neutral']] }]} />
  );
};

// ---------------------------------------------------------------- S5: almost seven (six full, a seventh at 0.6)

export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1F3350" glow="#6FB8E8">
    <clipPath id="w5clip"><rect x={-60} y={-72} width={120} height={90} /></clipPath>
    {Array.from({ length: 7 }).map((_, i) => {
      const x = 330 + i * 210;
      const k = backOut(clamp((t - i * 3) / 5));
      return (
        <g key={i} transform={`translate(${x} 720) scale(${k})`}>
          {i < 6 ? <Barrel x={0} y={0} s={1.9} /> : (
            <g>
              <Barrel x={0} y={0} s={1.9} o={0.22} />
              <g clipPath="url(#w5clip)" transform="scale(1.9)"><Barrel x={0} y={0} s={1} /></g>
              <path d="M -80 -137 L 80 -137" stroke="#F6EFE3" strokeWidth={5} strokeDasharray="14 10" />
            </g>
          )}
        </g>
      );
    })}
    <Tag x={960} y={190} t={t - 26} text="ALMOST 7" />
  </Card>
);

// ---------------------------------------------------------------- S6: Why so many?

export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="w6" stage={WATER} z={[3.2, 3.5]} dx={-120} face={[[0, 'worried'], [14, 'oops']]} pose={{ yaw: 0.3, look: 0.5, headTilt: 8 }}
    over={<text x={860} y={460} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={360} fill="#FFE27A" stroke="#1A1230" strokeWidth={14} paintOrder="stroke" transform={`rotate(${Math.sin(t / 4) * 4} 860 360) translate(860 460) scale(${backOut(clamp((t - 4) / 7))}) translate(-860 -460)`}>?</text>} />
);

// ---------------------------------------------------------------- S7: one gallon a day

export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const sunK = backOut(clamp((t - 56) / 7));
  return (
    <Card t={t} len={len} bg="#2E5A86" glow="#BFE6FF">
      <g transform={`translate(760 600) scale(${backOut(clamp(t / 6))}) rotate(${Math.sin(t / 5) * 2})`}><Jug s={1.5} id="w7" /></g>
      <text x={1260} y={560} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={420} fill="#F6EFE3" stroke="#1A1230" strokeWidth={14} paintOrder="stroke" opacity={clamp((t - 30) / 3)} transform={`translate(1260 560) scale(${backOut(clamp((t - 30) / 6))}) translate(-1260 -560)`}>1</text>
      <g transform={`translate(1500 330) scale(${sunK}) rotate(${t * 2})`} opacity={sunK > 0 ? 1 : 0}>
        <circle r={54} fill="#FFD84A" stroke="#1A1230" strokeWidth={6} />
        {Array.from({ length: 10 }).map((_, i) => <path key={i} d="M 0 -78 L 0 -104" stroke="#FFD84A" strokeWidth={12} strokeLinecap="round" transform={`rotate(${i * 36})`} />)}
      </g>
      <Tag x={960} y={930} t={t - 60} text="A DAY" />
    </Card>
  );
};

// ---------------------------------------------------------------- S8 - S11: Ready.gov, the least, drinking, washing

export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="w8">
    <g transform={`translate(960 520) scale(${backOut(clamp(t / 7))})`}>
      <rect x={-470} y={-130} width={940} height={260} rx={30} fill="#101A2A" stroke={SCH.line} strokeWidth={8} />
      <path d="M -430 -90 L 430 -90" stroke={SCH.dim} strokeWidth={4} />
      <circle cx={-420} cy={-110} r={8} fill={SCH.live} /><circle cx={-392} cy={-110} r={8} fill={SCH.dim} /><circle cx={-364} cy={-110} r={8} fill={SCH.dim} />
      <text y={50} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fill={SCH.line} letterSpacing={4}>READY.GOV</text>
    </g>
    <SchLabel x={960} y={800} t={t - 12} text="THE OFFICIAL LINE" size={44} color={SCH.live} />
  </SchFrame>
);

/** A stick person icon (line art) for the schematic. */
const PersonIcon: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke={SCH.line} strokeWidth={9} strokeLinecap="round">
    <circle cx={0} cy={-110} r={44} />
    <path d="M 0 -66 L 0 60 M -70 -20 L 0 -40 L 70 -20 M 0 60 L -50 160 M 0 60 L 50 160" />
  </g>
);

export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="w9">
    <PersonIcon x={640} y={560} s={2.2} />
    <g transform={`translate(1280 600) scale(${backOut(clamp((t - 6) / 7)) * 0.9})`}><Jug id="w9j" /></g>
    <SchLabel x={960} y={210} t={t - 10} text="THE LEAST A PERSON NEEDS" size={52} color={SCH.live} />
  </SchFrame>
);

export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3E6A8A" glow="#BFE6FF">
    <g transform="translate(960 800) scale(7)"><BaseMug x={0} y={0} /></g>
    <path d="M 960 -50 L 960 560" stroke={BLUE} strokeWidth={22} strokeLinecap="round" strokeDasharray="50 40" strokeDashoffset={-(t * 18)} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={960 + ((i * 47) % 9 - 4) * 16} cy={540 - ((t * 3 + i * 9) % 40) * 3} r={9} fill={BLUE} />)}
    <Tag x={960} y={190} t={t - 2} text="DRINKING" />
  </Card>
);

export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2E5A86" glow="#BFE6FF">
    <g transform={`translate(960 620) scale(${backOut(clamp(t / 6))})`} stroke="#1A1622" strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
      <path d="M -60 -330 L -60 -200 Q -60 -150 -10 -150 L 90 -150 L 90 -110 L 50 -110 L 50 -130 L -30 -130" fill="#C3C8D0" />
      <path d="M -300 60 L 300 60 L 220 260 L -220 260 Z" fill="#E9E2D2" />
      <path d="M -300 60 L 300 60" stroke="#8A929E" strokeWidth={12} />
      <path d="M 70 -100 L 70 50" stroke={BLUE} strokeWidth={14} strokeDasharray="30 24" strokeDashoffset={-(t * 14)} />
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={-160 + i * 80 + Math.sin(t / 5 + i) * 10} cy={100 - ((t * 1.3 + i * 11) % 44)} r={16 + (i % 3) * 8} fill="#FFFFFF" fillOpacity={0.55} strokeWidth={4} />)}
    </g>
    <Tag x={960} y={190} t={t - 2} text="WASHING" />
  </Card>
);

// ---------------------------------------------------------------- S12 - S13: a full year = 365 gallons

export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.round(365 * easeOut(clamp(t / (len - 4))));
  const cols = 25;
  return (
    <SchFrame t={t} len={len} id="w12">
      {Array.from({ length: 365 }).map((_, i) => {
        const c = i % cols;
        const r = Math.floor(i / cols);
        return <rect key={i} x={460 + c * 40} y={300 + r * 40} width={30} height={30} rx={5} fill={i < n ? SCH.live : 'none'} stroke={i < n ? SCH.live : SCH.dim} strokeWidth={2.5} opacity={i < n ? 0.95 : 0.5} />;
      })}
      <SchLabel x={960} y={200} t={t - 2} text="A FULL YEAR" size={72} />
      <SchLabel x={960} y={940} t={t - 6} text="365 DAYS" size={44} color={SCH.dim} />
    </SchFrame>
  );
};

export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="w13">
    <g transform={`translate(420 640) scale(${backOut(clamp(t / 7)) * 0.9})`}><Jug id="w13j" /></g>
    <CountUp x={1080} y={640} t={t} to={365} dur={38} size={300} />
    <SchLabel x={1080} y={760} t={t - 10} text="GALLONS" size={72} color={SCH.line} />
  </SchFrame>
);

// ---------------------------------------------------------------- S14 - S16: eight pounds a gallon, 480 a barrel

export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const v = easeOut(clamp((t - 4) / 20)) * 0.8;
  return (
    <FloorCard t={t} len={len}>
      <g transform="translate(800 650) scale(1.1)">
        <LbScale v={v} max={10}>
          <g transform={`translate(0 ${lerp(-300, 80, easeOut(clamp(t / 8)))})`}><g transform="scale(0.55)"><Jug id="w14j" /></g></g>
        </LbScale>
      </g>
      <CountUp x={1500} y={450} t={t - 4} to={8} dur={20} size={190} suffix=" LB" />
    </FloorCard>
  );
};

export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const v = easeOut(clamp((t - 8) / 44)) * 0.96;
  const sink = easeOut(clamp((t - 8) / 14)) * 6;
  return (
    <FloorCard t={t} len={len}>
      <g transform="translate(960 650) scale(1.1)">
        <LbScale v={v} max={500}>
          <g transform={`translate(0 ${lerp(-420, sink, easeOut(clamp(t / 9)))})`}><Barrel x={0} y={186} s={1.9} /></g>
        </LbScale>
      </g>
      <Tag x={960} y={120} t={t - 4} text="55 GALLONS" />
    </FloorCard>
  );
};

export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="w16">
    <SchLabel x={960} y={330} t={t - 1} text="ABOUT" size={64} color={SCH.dim} />
    <CountUp x={960} y={620} t={t} to={480} dur={24} size={340} suffix=" LB" />
  </SchFrame>
);

// ---------------------------------------------------------------- S17: That's real.

export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <SchFrame t={t} len={len} id="w17">
    <g transform="translate(960 540) scale(2.4) translate(-960 -540)"><Tag x={960} y={540} t={t - 2} text="THAT'S REAL" mark="check" markT={18} /></g>
  </SchFrame>
);

// ---------------------------------------------------------------- S18: so now you ration

export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.62, 0.3);
  const b = barrelAt(2);
  return (
    <Room t={t} len={len} id="w18" stage={WATER} cx={(sp.x + b.x) / 2} cy={sp.y - 30} z={[1.9, 2.0]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.5, look: 0.6, armR: { a: 70, b: 30 }, armL: { a: 20, b: 10 }, handR: 'point' }), face: [[0, 'neutral'], [20, 'worried']] }]}
      over={<Tag x={960} y={170} t={t - 14} text="RATION" />} />
  );
};

// ---------------------------------------------------------------- S19 - S22: no showers, no laundry, a splash, a splash

export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#28405E" glow="#BFE6FF">
    <g transform={`translate(900 700) scale(${backOut(clamp(t / 6)) * 1.1})`}><ShowerHead t={t} on={clamp(1 - (t - 24) / 4)} /></g>
    <Cross x={960} y={500} r={230} t={t - 18} />
  </Card>
);

export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#4A4062" glow="#FFE3C0">
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 6))}) rotate(${Math.sin(t / 5) * 3})`}>
      <path d="M -150 -170 L -60 -210 Q 0 -150 60 -210 L 150 -170 L 250 -40 L 170 10 L 130 -50 L 130 200 L -130 200 L -130 -50 L -170 10 L -250 -40 Z" fill="#C9C2B4" stroke="#1A1622" strokeWidth={8} strokeLinejoin="round" />
      <path d="M -90 40 Q -30 20 20 50 Q 70 70 100 40" fill="none" stroke="#8A6A4A" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
      <circle cx={-40} cy={110} r={22} fill="#8A6A4A" opacity={0.6} />
    </g>
    <Stink x={600} y={520} t={t} s={0.9} n={3} />
    <Cross x={960} y={540} r={250} t={t - 20} />
  </Card>
);

export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const d = clamp((t - 14) / 24);
  return (
    <Card t={t} len={len} bg="#3E6A8A" glow="#BFE6FF">
      <g transform={`translate(880 640) rotate(-28) scale(${backOut(clamp(t / 6))})`}>
        <rect x={-420} y={-24} width={640} height={48} rx={22} fill="#6EC7B4" stroke="#1A1622" strokeWidth={8} />
        <rect x={190} y={-60} width={170} height={120} rx={14} fill="#F6EFE3" stroke="#1A1622" strokeWidth={8} />
        {Array.from({ length: 6 }).map((_, i) => <path key={i} d={`M ${210 + i * 24} -56 l 0 -44`} stroke="#F6EFE3" strokeWidth={9} strokeLinecap="round" />)}
        <rect x={-380} y={-20} width={520} height={14} fill="#FFFFFF" opacity={0.25} />
      </g>
      {d > 0 && d < 1 ? <path d={`M 1210 ${160 + d * 380} q -14 40 0 56 q 14 -16 0 -56 Z`} fill={BLUE} stroke="#1A1622" strokeWidth={4} /> : null}
      <g opacity={d >= 1 ? 1 : 0}>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={1210 + (i - 2) * 38} cy={560 - Math.abs(i - 2) * -10 - clamp((t - 38) / 8) * 30} r={9} fill={BLUE} />)}</g>
    </Card>
  );
};

export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="w22" stage={WATER} z={[3.4, 3.6]} dx={-110} face={[[0, 'happy']]} pose={{ yaw: -0.3, look: -0.3, blink: t > 8 && t < 30 ? 1 : 0, headTilt: 5 }}
    over={
      <g>
        {Array.from({ length: 12 }).map((_, i) => {
          const ph = clamp((t - 6 - (i % 4)) / 14);
          const a = (-170 + i * 9) * (Math.PI / 180);
          return ph > 0 && ph < 1 ? <circle key={i} cx={900 + Math.cos(a) * (60 + ph * 380)} cy={560 + Math.sin(a) * (60 + ph * 380) + ph * ph * 120} r={11 * (1 - ph * 0.5)} fill={BLUE} opacity={1 - ph * 0.5} /> : null;
        })}
      </g>
    } />
);

// ---------------------------------------------------------------- S23 - S25: the smell

export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.45);
  const h = headOf(standAt(sp) as { x: number; y: number; scale: number });
  return (
    <Room t={t} len={len} id="w23" stage={WATER} cx={sp.x} cy={sp.y - 110} z={[2.5, 2.7]}
      who={[{ look: YOU, pose: standAt(sp, { tilt: 4, armL: { a: 22, b: 10 }, armR: { a: 22, b: 10 }, headTilt: -5 }), face: [[0, 'tired']] }]}>
      <Stink x={sp.x - 70} y={sp.y - 30} t={t} s={1.5} n={5} />
      <Stink x={sp.x + 90} y={sp.y - 60} t={t + 20} s={1.2} n={3} />
      {[0, 1, 2].map((i) => <circle key={i} cx={h.x + Math.cos(t / 4 + i * 2.1) * (90 + i * 20)} cy={h.y - 30 + Math.sin(t / 3 + i * 2.1) * 40} r={6} fill="#14121C" />)}
    </Room>
  );
};

/** A wet dog in a gym sock (line-light, flat fills). */
const Dog: React.FC<{ t: number }> = ({ t }) => (
  <g stroke="#1A1622" strokeWidth={7} strokeLinejoin="round" strokeLinecap="round">
    <ellipse cx={20} cy={226} rx={260} ry={22} fill="#000" opacity={0.3} stroke="none" />
    <path d={`M -200 20 Q -250 ${-20 + Math.sin(t / 3) * 20} -230 -70`} fill="none" strokeWidth={22} stroke="#7A5A44" />
    <ellipse cx={0} cy={50} rx={210} ry={110} fill="#8A6A52" />
    <path d="M -110 140 L -110 210 M 100 140 L 100 210 M 150 130 L 150 210" fill="none" strokeWidth={30} stroke="#7A5A44" />
    <path d="M -110 140 L -110 210" fill="none" strokeWidth={34} stroke="#7A5A44" />
    {/* the gym sock on the front leg */}
    <rect x={128} y={150} width={44} height={66} rx={10} fill="#F6EFE3" />
    <path d="M 128 168 L 172 168 M 128 184 L 172 184" stroke="#C0392B" strokeWidth={7} fill="none" />
    <circle cx={150} cy={218} r={26} fill="#7A5A44" />
    <circle cx={190} cy={-10} r={82} fill="#8A6A52" />
    <ellipse cx={270} cy={20} rx={52} ry={36} fill="#7A5A44" />
    <circle cx={314} cy={8} r={14} fill="#1A1622" />
    <path d="M 150 -60 Q 110 -30 128 40 Q 168 40 176 -30 Z" fill="#5A3E2E" />
    <circle cx={215} cy={-24} r={10} fill="#F6EFE3" /><circle cx={218} cy={-24} r={5} fill="#1A1622" stroke="none" />
    <path d="M 262 48 Q 280 70 300 52" fill="none" strokeWidth={6} />
    {[0, 1, 2, 3, 4].map((i) => {
      const ph = ((t * 0.05 + i * 0.2) % 1);
      return <path key={i} d={`M ${-120 + i * 80} ${150 + ph * 80} q 8 12 0 20 q -8 -8 0 -20 Z`} fill={BLUE} stroke="none" opacity={1 - ph} />;
    })}
  </g>
);

export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#3A5A5E" glow="#9BD36A">
    <g transform={`translate(900 600) scale(${backOut(clamp(t / 6)) * 1.05})`}><Dog t={t} /></g>
    <Stink x={1180} y={420} t={t} s={1.4} n={5} />
  </Card>
);

export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const turn = easeOut(clamp((t - 22) / 12));
  return (
    <Card t={t} len={len} bg="#5A5A6E" glow="#E9C46A">
      <rect x={-400} y={820} width={2720} height={600} fill="#3A3A4A" />
      <g transform={`translate(${960 + turn * 90} 860) rotate(${turn * 9}) scale(7)`}>
        <Can x={0} y={0} s={1} label="#E9C46A" face={turn > 0.3 ? 'side' : 'calm'} />
        <text y={-14} x={turn > 0.3 ? 4 : 0} textAnchor="middle" fontFamily={FONT.ui} fontSize={7} fill="#6A4A12" letterSpacing={0.6}>CORN</text>
      </g>
      <Stink x={560} y={760} t={t} s={1.5} n={5} />
    </Card>
  );
};

// ---------------------------------------------------------------- S26 - S28: the armpit, the regret, "It's fine"

export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.45);
  const lift = easeOut(clamp((t - 4) / 12));
  return (
    <Room t={t} len={len} id="w26" stage={WATER} cx={sp.x + 10} cy={sp.y - 80} z={[2.1, 2.3]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.25, look: 0.5, tilt: lift * 4, headTilt: lift * 20, armR: { a: lerp(14, 125, lift), b: lerp(-6, -10, lift) }, armL: { a: 16, b: 6 } }), face: [[0, 'neutral'], [16, 'shock']] }]}>
      <Stink x={sp.x + 70} y={sp.y - 140} t={t - 10} s={1.2} n={3} />
    </Room>
  );
};

export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const h = headOf(standAt(stand(R, 0.5, 0.5)) as { x: number; y: number; scale: number });
  return (
    <YouClose t={t} len={len} id="w27" stage={WATER} z={[3.5, 3.8]} face={[[0, 'dizzy']]} pose={{ headTilt: Math.sin(t / 3) * 8 }}
      over={<g><rect x={0} y={0} width={1920} height={1080} fill={GREEN} opacity={0.18} style={{ mixBlendMode: 'multiply' }} /><g transform={`translate(${960} ${540 - 250})`}><DizzyStars x={0} y={0} t={t} /></g></g>} />
  );
};

export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="w28" stage={WATER} z={[4.5, 4.9]} face={[[0, 'oops'], [22, 'happy']]} pose={{ look: Math.sin(t / 5) * 0.5, headTilt: Math.sin(t / 2.2) * 2 }}
    over={<path d={`M 1180 330 q 14 40 0 56 q -14 -16 0 -56 Z`} fill={BLUE} stroke="#1A1622" strokeWidth={4} transform={`translate(0 ${clamp((t - 8) / 30) * 120})`} opacity={clamp((t - 8) / 6)} />} />
);

// ---------------------------------------------------------------- S29 - S30: trade the snack wall for one hot shower

export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.62, 0.62);
  const s = backOut(clamp((t - 6) / 8));
  return (
    <Room t={t} len={len} id="w29" stage={WATER} cx={1080} cy={540} z={[1.2, 1.3]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0.5, look: 0.6, headTilt: -6 }), face: [[0, 'worried'], [24, 'happy']] }]}
      over={
        <g transform={`translate(560 330) scale(${s})`}>
          <circle cx={150} cy={330} r={16} fill="#F6EFE3" /><circle cx={190} cy={270} r={26} fill="#F6EFE3" />
          <ellipse cx={0} cy={0} rx={380} ry={220} fill="#F6EFE3" stroke="#1A1622" strokeWidth={6} />
          {[0, 1, 2].map((i) => <Can key={i} x={-250 + (i % 2) * 52} y={80 - Math.floor(i / 2) * 64} s={1.3} label={['#C2563E', '#E9C46A', '#5E8C4E'][i]} />)}
          <path d="M -140 0 L -40 0 M -70 -24 L -40 0 L -70 24 M -40 30 L -140 30 M -110 6 L -140 30 L -110 54" stroke="#1A1622" strokeWidth={9} strokeLinecap="round" fill="none" />
          <g transform="translate(150 -30) scale(0.3)"><ShowerHead t={t} on={1} warm={1} /></g>
        </g>
      } />
  );
};

export const S30: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#5A3A32" glow="#FFB15A">
    <g transform={`translate(960 330) scale(${backOut(clamp(t / 6)) * 0.9})`}><ShowerHead t={t} on={1} warm={1} /></g>
    <Glow x={960} y={700} r={520} o={0.45} />
  </Card>
);

// ---------------------------------------------------------------- S31: the barrels creak under their own weight

export const S31: React.FC<ShotProps> = ({ t, len }) => {
  const b = barrelAt(3);
  const creak = Math.sin(t / 4.5) * 0.35;
  return (
    <g transform={`rotate(${creak} 960 540)`}>
      <Room t={t} len={len} id="w31" stage={WATER} cx={BARREL_C.x - 40} cy={BARREL_C.y - 40} z={[1.5, 1.85]} dark={0.18}>
        {[0, 1, 2].map((i) => {
          const ph = clamp((t - 10 - i * 16) / 18);
          return ph > 0 && ph < 1 ? <path key={i} d={`M ${b.x + i * 80 - 40} ${b.y - 70 + ph * 70} q 6 10 0 16 q -6 -6 0 -16 Z`} fill={BLUE} opacity={1 - ph * 0.6} /> : null;
        })}
      </Room>
    </g>
  );
};
