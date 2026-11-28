import React from 'react';
import {
  Hero, Pose, poseAt, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, camT, LOOKS, LEG_LEN,
  Stairwell, hipGround, walkPose, Basement, BASEMENT, BasementStage, BULB, BASE_DOOR, SteelDoorFace, Tally, TapeRoll,
  stand, Schematic, SCH, SchLabel, DrawOn, Glow, Tag, TitleCard, FONT, ShotProps,
} from '../../engine';
import { shk, headOf, Waves } from '../wake-p01/shots';
import { Stamp, Mono, full } from '../wake-p02/shots';

// "bunker" part 01 (of 13): the cold open (sirens, day 60, day 170 and the knock that sounds like Mom), the title,
// the rules. Cast: YOU = pip, MOM = mom. The power word is "Sealed": its look is the wheel lock spinning shut + a
// SEALED stamp, its sound a heavy clunk. Shared bits for later parts are exported (stages, WheelShot, DayCard, ...).

export const YOU = LOOKS.pip;
export const MOM = LOOKS.mom;
export const RED = '#E0463A';

/** Basement stages over the story (spread and override per shot). */
export const STAGE: Record<string, BasementStage> = {
  day1: { clutter: true },
  club: { tape: 3, sign: true, couch: true },
  stocked: { tape: 3, sign: true, couch: true, snacks: 1, barrels: 7 },
  sealed: { tape: 3, sign: true, couch: true, snacks: 1, barrels: 7, door: 'steel', bed: true, monitor: true },
  lived: { tape: 3, couch: true, snacks: 0.7, barrels: 5, door: 'steel', bed: true, monitor: true, gary: true },
};

/** Where people stand in the basement. */
export const SPOT = {
  door: stand(BASEMENT, 0.3, 0.32),
  mid: stand(BASEMENT, 0.5, 0.5),
  right: stand(BASEMENT, 0.68, 0.45),
  front: stand(BASEMENT, 0.45, 0.72),
};

export const standAt = (sp: { x: number; y: number; scale: number }, p: Partial<Pose> = {}): Partial<Pose> => ({
  x: sp.x, y: sp.y, scale: sp.scale, yaw: 0, look: 0, armL: { a: 12, b: -6 }, armR: { a: 12, b: -6 }, ...p,
});

/** The steel door filling the frame with its wheel; `spin` deg, `shakeT` start of a shake, `stampT` when SEALED lands. */
export const WheelShot: React.FC<{ t: number; len: number; spin?: number; stampT?: number; cut?: number; dark?: number; hand?: React.ReactNode }> = ({ t, len, spin = 0, stampT = 999, cut = 0, dark = 0, hand }) => (
  <g transform={shk(t, stampT, 6, 7)}>
    <g transform={camT(960, 520, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2C34" />
      <SteelDoorFace x={560} y={-80} w={800} h={1300} wheel={spin} cut={cut} t={t} />
      <Glow x={960} y={-60} r={700} o={0.35} />
      {hand}
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={dark} />
    </g>
    <Stamp x={960} y={560} t={t - stampT} text="SEALED" size={110} />
  </g>
);

/** DAY N on the tally wall. */
export const DayCard: React.FC<{ t: number; len: number; day: number; marks: number }> = ({ t, len, day, marks }) => {
  const n = Math.round(lerp(Math.max(0, marks - 12), marks, clamp(t / 14)));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.08], [len, 1.0]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#4A4E58" />
      {Array.from({ length: 14 }).map((_, i) => <path key={i} d={`M -400 ${i * 90} L 2320 ${i * 90}`} stroke="#3E424C" strokeWidth={4} />)}
      <Tally x={260} y={210} n={n} s={1.8} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="url(#g3cool)" opacity={0.08} />
      <g transform={`translate(960 900) scale(${backOut(clamp((t - 2) / 7))})`}>
        <rect x={-260} y={-90} width={520} height={130} rx={18} fill="#1A1622" opacity={0.85} />
        <text y={10} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={96} fill="#FFE27A">{`DAY ${day}`}</text>
      </g>
    </g>
  );
};

/** A crossed-out schematic icon box. */
const CrossIcon: React.FC<{ x: number; y: number; t: number; label: string; children: React.ReactNode }> = ({ x, y, t, label, children }) => {
  if (t < 0) return null;
  const k = backOut(clamp(t / 7));
  const a = clamp((t - 8) / 5);
  return (
    <g transform={`translate(${x} ${y}) scale(${k})`}>
      <circle r={150} fill="none" stroke={SCH.line} strokeWidth={7} />
      {children}
      <path d={`M -106 -106 L ${-106 + 212 * a} ${-106 + 212 * a}`} stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={a > 0 ? 1 : 0} />
      <text y={230} textAnchor="middle" fontFamily={FONT.ui} fontSize={46} fill={SCH.line} letterSpacing={3}>{label}</text>
    </g>
  );
};

// ---------- S1: the stairwell top, red siren light pulsing ----------
const SIREN = (t: number) => 0.5 + 0.5 * Math.sin(t / 3.2);
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(kf(t, [[0, 700], [len, 760]]), 480, kf(t, [[0, 1.25], [len, 1.35]]))}>
    <Stairwell t={t} id="b1" />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.45} />
    <rect x={-400} y={-400} width={2720} height={1880} fill={RED} opacity={0.28 * SIREN(t)} style={{ mixBlendMode: 'screen' }} />
    <Glow x={300} y={300} r={700} kind="red" o={0.7 * SIREN(t)} />
    {[0, 1, 2].map((i) => {
      const ph = ((t + i * 9) % 27) / 27;
      return <circle key={i} cx={300} cy={300} r={80 + ph * 500} fill="none" stroke="#FF6A5A" strokeWidth={8 * (1 - ph)} opacity={1 - ph} />;
    })}
  </g>
);

// ---------- S2: you sprint down the stairs ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const x = lerp(380, 1380, easeIn(clamp(t / len)) * 0.3 + clamp(t / len) * 0.7);
  const pose = { ...walkPose(x, t * 0.95, hipGround, 0.9, { tilt: 14, armL: { a: 60, b: 70 }, armR: { a: -40, b: 70 } }), ...faceAt(t, [[0, 'shock']]) } as Pose;
  return (
    <g transform={camT(x + 60, kf(t, [[0, 520], [len, 700]]), 1.3)}>
      <Stairwell t={t + 50} id="b2" />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.45} />
      <rect x={-400} y={-400} width={2720} height={1880} fill={RED} opacity={0.25 * SIREN(t + 48)} style={{ mixBlendMode: 'screen' }} />
      <Hero look={YOU} pose={pose} rimId="rimR" shadow={1} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${x - 130 - i * 40} ${pose.y - 140 + i * 50} l -90 0`} stroke="#F6EFE3" strokeWidth={6} strokeLinecap="round" opacity={0.5} />)}
    </g>
  );
};

// ---------- S3: basement: you slam the steel door ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const open = kf(t, [[0, 1], [8, 1], [16, 0]]);
  const pose = poseAt(t, [
    { f: 0, p: standAt(SPOT.door, { x: SPOT.door.x + 40, yaw: -0.8, look: -0.8, armL: { a: 80, b: 10 }, armR: { a: 70, b: 10 } }) },
    { f: 14, p: { tilt: -10, armL: { a: 95, b: 0 }, armR: { a: 90, b: 0 } }, ease: easeOut },
    { f: 22, p: { tilt: 0 } },
  ]);
  return (
    <g transform={`${shk(t, 16, 8, 10)} ${camT(SPOT.door.x + 40, SPOT.door.y - 120, kf(t, [[0, 1.7], [len, 1.8]]))}`}>
      <Basement t={t} id="b3" stage={{ ...STAGE.sealed, open, sign: false }} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'shock']]) } as Pose} rimId="rimR" shadow={1} />
      <rect x={-400} y={-400} width={2720} height={1880} fill={RED} opacity={open * 0.2} style={{ mixBlendMode: 'screen' }} />
    </g>
  );
};

// ---------- S4 / S8 / S13: the wheel spins shut: SEALED ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={kf(t, [[0, 0], [10, 300]], easeOut)} stampT={9} />;
export const S8: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={kf(t, [[0, 300], [10, 600]], easeOut)} stampT={9} dark={0.35} />;

// ---------- S5 / S9: DAY 60, DAY 170 ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={60} marks={60} />;
export const S9: React.FC<ShotProps> = ({ t, len }) => <DayCard t={t} len={len} day={170} marks={170} />;

// ---------- S6: close-up: brushing teeth, the brush turns pink ----------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const scrub = Math.sin(t * 1.3) * 6;
  const pose = full(t, standAt(sp, { yaw: 0.2, headTilt: 4, armR: { a: 128 + scrub, b: 118 } }));
  const h = headOf(pose);
  const pink = clamp((t - 14) / 10);
  return (
    <g transform={camT(h.x + 20, h.y + 40 * sp.scale, kf(t, [[0, 3.0], [len, 3.3]]))}>
      <Basement t={t + 400} id="b6" stage={STAGE.lived} bulb={0.8} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [16, 'worried']]) } as Pose} rimId="rimR" shadow={0} />
      <g transform={`translate(${h.x + 30 * sp.scale} ${h.y + 42 * sp.scale + scrub * 0.3})`}>
        <rect x={0} y={-4 * sp.scale} width={60 * sp.scale} height={8 * sp.scale} rx={3} fill="#5AA0E0" />
        <rect x={-10 * sp.scale} y={-8 * sp.scale} width={14 * sp.scale} height={10 * sp.scale} fill={pink > 0 ? `rgb(${lerp(240, 230, pink)},${lerp(240, 120, pink)},${lerp(240, 150, pink)})` : '#F0F0F0'} />
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.2} />
    </g>
  );
};

// ---------- S7: wide: the bulb flickers ----------
const flick = (t: number) => (Math.floor(t / 2) % 5 === 1 || Math.floor(t / 3) % 7 === 4 ? 0.15 : 1);
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const b = flick(t);
  const pose = full(t, standAt(SPOT.mid, { yaw: 0.1, look: 0.2, headTilt: -14 }));
  return (
    <g transform={camT(BULB.x, 560, kf(t, [[0, 1.12], [len, 1.18]]))}>
      <Basement t={t + 420} id="b7" stage={STAGE.lived} bulb={b} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'worried']]) } as Pose} rimId="rimR" shadow={b} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.55 * (1 - b)} />
    </g>
  );
};

// ---------- S10: the steel door from inside: KNOCK x3 ----------
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const knocks = [28, 44, 58];
  const hit = knocks.reduce((m, k) => (t >= k && t < k + 6 ? 1 - (t - k) / 6 : m), 0);
  const D = BASEMENT.P((BASE_DOOR.u0 + BASE_DOOR.u1) / 2, 0.65, 0);
  return (
    <g transform={`translate(${hit * 6 * Math.sin(t * 5)} ${hit * 4})`}>
      <g transform={camT(D.x + 120, D.y, kf(t, [[0, 2.3], [len, 2.6]]))}>
        <Basement t={t + 500} id="b10" stage={STAGE.lived} bulb={0.6} />
        {knocks.map((k, i) => (t >= k ? (
          <g key={i} opacity={clamp(1 - (t - k) / 14)}>
            <circle cx={D.x} cy={D.y - 40} r={30 + (t - k) * 9} fill="none" stroke="#F6EFE3" strokeWidth={5} />
            <text x={D.x + 120 + i * 30} y={D.y - 140 + i * 70} fontFamily={FONT.title} fontWeight={800} fontSize={58} fill="#FFE27A" stroke="#1A1230" strokeWidth={6} paintOrder="stroke">KNOCK</text>
          </g>
        ) : null))}
        <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.3} />
      </g>
    </g>
  );
};

// ---------- S11: close-up: you in the dark; a voice through the door ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(SPOT.mid, { yaw: -0.6, look: -0.7, headTilt: 6 }));
  const h = headOf(pose);
  return (
    <g transform={camT(h.x - 120, h.y + 30 * SPOT.mid.scale, kf(t, [[0, 2.8], [len, 3.1]]))}>
      <Basement t={t + 560} id="b11" stage={STAGE.lived} bulb={0.4} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'shock']]) } as Pose} rimId="rimR" shadow={0} />
      <g transform={`translate(${h.x - 330} ${h.y - 20}) scale(-1 1)`}><Waves x={0} y={0} t={t} s={1.6} dir={-1} /></g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.35} />
    </g>
  );
};

// ---------- S12: macro: your hand trembles on the wheel ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const tr = Math.sin(t * 3.7) * 6;
  const hand = (
    <g transform={`translate(${1040 + tr} ${560 + Math.cos(t * 4.1) * 4})`}>
      <path d="M 320 220 Q 200 150 120 90" stroke={YOU.limb} strokeWidth={60} strokeLinecap="round" fill="none" />
      <ellipse cx={90} cy={60} rx={70} ry={58} fill={YOU.hand} stroke={YOU.line} strokeWidth={8} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${40 + i * 22} ${20} q -14 -40 -2 -70`} stroke={YOU.line} strokeWidth={22} strokeLinecap="round" fill="none" />)}
      {[0, 1, 2, 3].map((i) => <path key={`f${i}`} d={`M ${40 + i * 22} ${20} q -14 -40 -2 -70`} stroke={YOU.hand} strokeWidth={13} strokeLinecap="round" fill="none" />)}
    </g>
  );
  return <WheelShot t={t} len={len} spin={300 + tr * 0.4} dark={0.3} hand={hand} />;
};
export const S13: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={300} stampT={6} dark={0.4} />;

// ---------- S14: schematic cross-section: ash world up there, the bunker below ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const ash = Array.from({ length: 40 }).map((_, i) => ({ x: (i * 97) % 1920, y: ((i * 53 + t * (2 + (i % 3))) % 520) }));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Schematic t={t + 100} id="b14" />
      <rect x={0} y={0} width={1920} height={560} fill="#5A5A60" opacity={0.35} />
      {ash.map((a, i) => <circle key={i} cx={a.x} cy={a.y} r={3} fill="#C8C8CC" opacity={0.6} />)}
      <DrawOn d="M 0 560 L 1920 560" t={t} dur={8} width={6} />
      <DrawOn d="M 760 560 L 760 400 L 960 300 L 1160 400 L 1160 560" t={t - 2} dur={12} width={6} />
      <DrawOn d="M 820 640 L 1100 640 L 1100 820 L 820 820 Z" t={t - 8} dur={12} width={6} color={SCH.live} />
      <circle cx={960} cy={700} r={14} fill="none" stroke={SCH.live} strokeWidth={5} opacity={clamp((t - 18) / 6)} />
      <path d="M 960 714 L 960 770 M 960 790 L 945 815 M 960 770 L 975 815 M 940 735 L 980 735" stroke={SCH.live} strokeWidth={5} opacity={clamp((t - 18) / 6)} />
      <SchLabel x={1500} y={260} t={t - 10} text="UP THERE" size={52} />
    </g>
  );
};

// ---------- S15: NO SUN, NO SIGNAL, NO PEOPLE ----------
export const S15: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t + 140} id="b15" />
    <CrossIcon x={460} y={460} t={t} label="SUN">
      <circle r={50} fill="none" stroke={SCH.live} strokeWidth={8} />
      {Array.from({ length: 8 }).map((_, i) => <path key={i} d="M 0 -70 L 0 -95" stroke={SCH.live} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 45})`} />)}
    </CrossIcon>
    <CrossIcon x={960} y={460} t={t - 18} label="SIGNAL">
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-66 + i * 36} y={40 - i * 30} width={24} height={30 + i * 30} fill={SCH.live} />)}
    </CrossIcon>
    <CrossIcon x={1460} y={460} t={t - 38} label="PEOPLE">
      {[-40, 40].map((dx) => (
        <g key={dx} stroke={SCH.live} strokeWidth={8} fill="none" strokeLinecap="round">
          <circle cx={dx} cy={-40} r={22} />
          <path d={`M ${dx - 34} 70 Q ${dx - 34} 0 ${dx} 0 Q ${dx + 34} 0 ${dx + 34} 70`} />
        </g>
      ))}
    </CrossIcon>
  </g>
);

// ---------- S16: under the door gap: a shadow of two feet ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const feet = clamp((t - 6) / 8);
  return (
    <g transform={camT(960, 640, kf(t, [[0, 1.0], [len, 1.1]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#1A1A20" />
      <SteelDoorFace x={260} y={-500} w={1400} h={1240} wheel={300} t={t} />
      <rect x={-400} y={740} width={2720} height={600} fill="#2A2A30" />
      <rect x={260} y={732} width={1400} height={18} fill="#FFE2B0" opacity={0.75} />
      <g opacity={feet}>
        <rect x={760} y={732} width={150} height={18} fill="#0A0A0E" />
        <rect x={1010} y={732} width={150} height={18} fill="#0A0A0E" />
      </g>
      <polygon points="260,750 1660,750 1900,1000 20,1000" fill="#FFE2B0" opacity={0.08} />
      <Tag x={960} y={880} t={t - 12} text="?" w={110} />
    </g>
  );
};

// ---------- S17: you, shock; Mom's face in a ghost cloud ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(SPOT.mid, { yaw: -0.3, look: -0.4, headTilt: 4 }));
  const h = headOf(pose);
  const m = clamp((t - 14) / 12);
  return (
    <g transform={camT(h.x + 160, h.y + 20, kf(t, [[0, 2.6], [len, 2.85]]))}>
      <Basement t={t + 620} id="b17" stage={STAGE.lived} bulb={0.45} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [16, 'shock']]) } as Pose} rimId="rimR" shadow={0} />
      <g opacity={m * 0.85} transform={`translate(${h.x + 330} ${h.y - 60})`}>
        {[[-60, 10, 70], [0, -30, 90], [70, 0, 75], [20, 50, 80]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#C9D4F0" opacity={0.35} />)}
        <g transform="scale(0.55) translate(0 200)">
          <Hero look={MOM} pose={{ ...full(0, { x: 0, y: 0, scale: 1, yaw: 0, look: 0 }), ...faceAt(0, [[0, 'worried']]) } as Pose} rimId="rimR" shadow={0} />
        </g>
      </g>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.3} />
    </g>
  );
};

// ---------- S18: title ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={camT(960, 560, kf(t, [[0, 1.05], [len, 1.12]]))}>
      <Basement t={t + 700} id="b18" stage={STAGE.day1} />
    </g>
    <rect x={0} y={0} width={1920} height={1080} fill="#0B0816" opacity={0.45} />
    <TitleCard t={t} lines={['WHAT IF YOU HAD 7 DAYS', 'TO BUILD A BUNKER?']} accent="BUNKER?" accentT={30} size={100} y={200} />
  </g>
);

// ---------- S19: the day counter 1 → 365 ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.max(1, Math.round(365 * easeIn(clamp((t - 30) / (len - 40)))));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Schematic t={t + 180} id="b19" />
      <rect x={660} y={260} width={600} height={520} rx={30} fill="#0B1220" stroke={SCH.line} strokeWidth={8} />
      <rect x={660} y={260} width={600} height={110} rx={30} fill={RED} />
      <text x={960} y={340} textAnchor="middle" fontFamily={FONT.ui} fontSize={56} fill="#F6EFE3" letterSpacing={6}>DAY</text>
      <text x={960} y={650} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={230} fill={n >= 365 ? '#FFE27A' : SCH.line}>{n}</text>
      <SchLabel x={960} y={900} t={t - 70} text="INSIDE. THE WHOLE TIME." size={50} />
    </g>
  );
};

// ---------- S20-S25: the rules ----------
const RuleBoard: React.FC<{ t: number; n?: string; title: string; children?: React.ReactNode; id: string }> = ({ t, n, title, children, id }) => (
  <g>
    <Schematic t={t + 220} id={id} />
    {n ? (
      <g transform={`translate(260 170) scale(${backOut(clamp(t / 6))})`}>
        <rect x={-120} y={-60} width={240} height={110} rx={16} fill={RED} />
        <text y={20} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={64} fill="#F6EFE3">{n}</text>
      </g>
    ) : null}
    <SchLabel x={n ? 1080 : 960} y={190} t={t - 2} text={title} size={62} color={SCH.live} />
    {children}
  </g>
);
export const S20: React.FC<ShotProps> = ({ t }) => (
  <RuleBoard t={t} title="THE RULES" id="b20">
    <g transform={`translate(960 600) rotate(-3) scale(${backOut(clamp(t / 8))})`}>
      <rect x={-220} y={-280} width={440} height={560} rx={20} fill="none" stroke={SCH.line} strokeWidth={8} />
      <rect x={-80} y={-310} width={160} height={60} rx={14} fill="none" stroke={SCH.line} strokeWidth={8} />
      {[0, 1, 2].map((i) => (
        <g key={i} opacity={clamp((t - 6 - i * 5) / 4)}>
          <text x={-170} y={-140 + i * 150} fontFamily={FONT.title} fontWeight={800} fontSize={64} fill={SCH.live}>{i + 1}</text>
          <path d={`M -100 ${-160 + i * 150} L 170 ${-160 + i * 150}`} stroke={SCH.dim} strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
    </g>
  </RuleBoard>
);
export const S21: React.FC<ShotProps> = ({ t }) => (
  <RuleBoard t={t} n="RULE 1" title="7 DAYS TO BUILD" id="b21">
    {Array.from({ length: 7 }).map((_, i) => {
      const k = backOut(clamp((t - 8 - i * 4) / 6));
      return (
        <g key={i} transform={`translate(${330 + i * 210} 600) scale(${k})`}>
          <rect x={-85} y={-110} width={170} height={210} rx={14} fill="#0B1220" stroke={i === 6 ? SCH.live : SCH.line} strokeWidth={7} />
          <rect x={-85} y={-110} width={170} height={50} rx={14} fill={i === 6 ? RED : SCH.dim} />
          <text y={50} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill={i === 6 ? SCH.live : SCH.line}>{i + 1}</text>
        </g>
      );
    })}
  </RuleBoard>
);
export const S22: React.FC<ShotProps> = ({ t }) => (
  <RuleBoard t={t} n="RULE 2" title="SIRENS = SEAL THE DOOR" id="b22">
    <g transform={`translate(560 620) scale(${backOut(clamp((t - 6) / 7))})`}>
      <path d="M -90 60 L -90 -10 Q -90 -100 0 -100 Q 90 -100 90 -10 L 90 60 Z" fill="none" stroke={RED} strokeWidth={9} />
      <rect x={-120} y={60} width={240} height={40} rx={8} fill="none" stroke={SCH.line} strokeWidth={8} />
      {[0, 1].map((i) => <path key={i} d={`M ${-150 - i * 40} ${-60 - i * 30} q -30 50 0 100 M ${150 + i * 40} ${-60 - i * 30} q 30 50 0 100`} stroke={RED} strokeWidth={8} fill="none" opacity={0.5 + 0.5 * Math.sin(t / 3 + i)} />)}
    </g>
    <DrawOn d="M 800 620 L 1080 620 M 1040 590 L 1080 620 L 1040 650" t={t - 30} dur={10} width={9} />
    <g transform={`translate(1360 620) scale(${backOut(clamp((t - 44) / 7))})`}>
      <rect x={-110} y={-190} width={220} height={350} fill="none" stroke={SCH.line} strokeWidth={9} />
      <circle r={44} fill="none" stroke={SCH.live} strokeWidth={9} />
      <path d="M -44 0 L 44 0 M 0 -44 L 0 44" stroke={SCH.live} strokeWidth={7} />
    </g>
  </RuleBoard>
);
export const S23: React.FC<ShotProps> = ({ t }) => {
  const sweep = clamp((t - 10) / 60) * 360;
  return (
    <RuleBoard t={t} title="OFFICIALS SAY: STAY IN 24 HOURS" id="b23">
      <g transform={`translate(960 610) scale(${backOut(clamp((t - 4) / 8))})`}>
        <circle r={230} fill="none" stroke={SCH.line} strokeWidth={10} />
        <path d={`M 0 0 L 0 -230 A 230 230 0 ${sweep > 180 ? 1 : 0} 1 ${230 * Math.sin((sweep * Math.PI) / 180)} ${-230 * Math.cos((sweep * Math.PI) / 180)} Z`} fill={SCH.live} opacity={0.3} />
        <path d={`M 0 0 L ${180 * Math.sin((sweep * Math.PI) / 180)} ${-180 * Math.cos((sweep * Math.PI) / 180)}`} stroke={SCH.live} strokeWidth={12} strokeLinecap="round" />
        <text y={110} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={110} fill={SCH.line}>24 H</text>
      </g>
    </RuleBoard>
  );
};
export const S24: React.FC<ShotProps> = ({ t }) => {
  const x = clamp((t - 4) / 5);
  return (
    <RuleBoard t={t + 30} title="YOU'RE STAYING" id="b24">
      <g transform="translate(560 620)">
        <text textAnchor="middle" y={40} fontFamily={FONT.title} fontWeight={800} fontSize={150} fill={SCH.dim}>24 H</text>
        <path d={`M -200 -80 L ${-200 + 400 * x} ${-80 + 160 * x}`} stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={x > 0 ? 1 : 0} />
      </g>
      <g transform={`translate(1340 620) scale(${backOut(clamp((t - 12) / 8))})`}>
        <text textAnchor="middle" y={30} fontFamily={FONT.title} fontWeight={800} fontSize={170} fill="#FFE27A">365</text>
        <text textAnchor="middle" y={120} fontFamily={FONT.ui} fontSize={56} fill={SCH.line} letterSpacing={8}>DAYS</text>
      </g>
    </RuleBoard>
  );
};
export const S25: React.FC<ShotProps> = ({ t }) => {
  const a = clamp((t - 10) / 14);
  const b = clamp((t - 50) / 14);
  return (
    <RuleBoard t={t} n="RULE 3" title="NOTHING IN. NOBODY OUT." id="b25">
      <rect x={900} y={360} width={120} height={520} fill="none" stroke={SCH.line} strokeWidth={10} />
      <circle cx={960} cy={620} r={32} fill="none" stroke={SCH.live} strokeWidth={8} />
      <path d={`M 360 560 L ${360 + 470 * a} 560`} stroke={SCH.line} strokeWidth={12} strokeLinecap="round" />
      <path d={`M ${340 + 470 * a} 530 L ${380 + 470 * a} 560 L ${340 + 470 * a} 590`} stroke={SCH.line} strokeWidth={12} fill="none" strokeLinecap="round" opacity={a > 0 ? 1 : 0} />
      <path d={`M 1560 690 L ${1560 - 470 * b} 690`} stroke={SCH.line} strokeWidth={12} strokeLinecap="round" opacity={b > 0 ? 1 : 0} />
      <path d={`M ${1580 - 470 * b} 660 L ${1540 - 470 * b} 690 L ${1580 - 470 * b} 720`} stroke={SCH.line} strokeWidth={12} fill="none" strokeLinecap="round" opacity={b > 0 ? 1 : 0} />
      {a >= 1 ? <path d="M 800 520 L 860 600 M 860 520 L 800 600" stroke={RED} strokeWidth={14} strokeLinecap="round" /> : null}
      {b >= 1 ? <path d="M 1060 650 L 1120 730 M 1120 650 L 1060 730" stroke={RED} strokeWidth={14} strokeLinecap="round" /> : null}
    </RuleBoard>
  );
};

// ---------- S26: you in the cluttered basement: thumbs up... then unsure ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const pose = poseAt(t, [
    { f: 0, p: standAt(sp, { yaw: 0, look: 0 }) },
    { f: 6, p: { armR: { a: 110, b: 120 } }, ease: easeOut },
    { f: 36, p: { armR: { a: 110, b: 120 }, headTilt: 0 } },
    { f: 46, p: { armR: { a: 40, b: 60 }, headTilt: 10, look: -0.3 }, ease: easeOut },
  ]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 130 * sp.scale, kf(t, [[0, 1.9], [len, 2.0]]))}>
      <Basement t={t + 760} id="b26" stage={STAGE.day1} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [38, 'oops']]) } as Pose} rimId="rimR" shadow={1} />
      {t > 6 && t < 38 ? (
        <g transform={`translate(${h.x + 108 * sp.scale} ${h.y + 40 * sp.scale})`}>
          <circle r={12 * sp.scale} fill={YOU.hand} stroke={YOU.line} strokeWidth={3} />
          <path d={`M 0 ${-10 * sp.scale} L 0 ${-26 * sp.scale}`} stroke={YOU.line} strokeWidth={9 * sp.scale} strokeLinecap="round" />
          <path d={`M 0 ${-10 * sp.scale} L 0 ${-26 * sp.scale}`} stroke={YOU.hand} strokeWidth={5 * sp.scale} strokeLinecap="round" />
        </g>
      ) : null}
    </g>
  );
};

// ---------- S27: you roll up your sleeves, a tape roll: LET'S BUILD ----------
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const pose = poseAt(t, [
    { f: 0, p: standAt(sp, { yaw: 0.2, look: 0.2 }) },
    { f: 8, p: { armR: { a: 150, b: 30 }, armL: { a: 30, b: 60 }, squash: -0.05 }, ease: backOut },
    { f: 14, p: { squash: 0 } },
  ]);
  const h = headOf(pose);
  const hand = { x: h.x + 90 * sp.scale, y: h.y - 90 * sp.scale };
  return (
    <g transform={camT(h.x, h.y + 120 * sp.scale, kf(t, [[0, 2.0], [len, 1.9]]))}>
      <Basement t={t + 800} id="b27" stage={STAGE.day1} />
      <Hero look={YOU} pose={{ ...pose, ...faceAt(t, [[0, 'smug']]) } as Pose} rimId="rimR" shadow={1} />
      {t >= 8 ? <TapeRoll x={hand.x} y={hand.y} s={0.5 * sp.scale} rot={-20} /> : null}
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 2})`}>
        <Tag x={-420} y={-160} t={t - 10} text="LET'S BUILD" w={360} />
      </g>
    </g>
  );
};
