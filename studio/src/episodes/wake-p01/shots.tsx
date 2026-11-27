import React from 'react';
import {
  Hero, Pose, poseAt, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, settle, shake, camT, LOOKS,
  Bedroom, BedDuvet, BEDROOM, bedSit, stand, Rooftop, LEG_LEN, Schematic, SCH, DrawOn, SchLabel,
  AlarmClock, Tabletop, Foreground, Glow, LightVeil, FocusRings, Tag, TitleCard, FONT, ShotProps,
} from '../../engine';

// "wake" part 01 (of 4): Jake goes to sleep; someone else wakes up in his bed with his... no, HER voice. The title,
// the six-ways promise, then "One: the voice". Cast: jake (beard), jakeLong (the morning after: same tee, long hair).
// Later parts reuse SIT / STAND and the looks; keep them identical.

const JAKE = LOOKS.jake;
const HER = LOOKS.jakeLong;
export const PINK = '#FF8FB8';

export const SIT = bedSit(0.24);
export const sitBase: Partial<Pose> = { x: SIT.x, y: SIT.y, scale: SIT.scale, yaw: 0.35, look: 0.4, legL: { a: 80, b: -80 }, legR: { a: 84, b: -84 }, armL: { a: 18, b: -8 }, armR: { a: 18, b: -8 } };
export const STAND = stand(BEDROOM, 0.56, 0.52);

export const shk = (t: number, from: number, len?: number, amp?: number) => {
  const o = shake(t, from, len, amp);
  return `translate(${o.x} ${o.y})`;
};
export const headOf = (p: { x: number; y: number; scale: number; yaw?: number }) => ({ x: p.x + (p.yaw ?? 0) * 6 * p.scale, y: p.y - 176 * p.scale });

/** Pink sound arcs leaving a mouth at (x, y), heading right (dir 1) or left (-1). */
export const Waves: React.FC<{ x: number; y: number; t: number; s?: number; dir?: number; o?: number }> = ({ x, y, t, s = 1, dir = 1, o = 1 }) => (
  <g opacity={o} style={{ filter: `drop-shadow(0 0 ${8 * s}px ${PINK})` }}>
    {[0, 1, 2].map((i) => {
      const ph = (t * 0.06 + i / 3) % 1;
      const r = (20 + ph * 90) * s;
      return (
        <path
          key={i}
          d={`M ${x + dir * r * 0.5} ${y - r * 0.8} Q ${x + dir * r * 1.1} ${y} ${x + dir * r * 0.5} ${y + r * 0.8}`}
          stroke={PINK}
          strokeWidth={7 * s}
          fill="none"
          strokeLinecap="round"
          opacity={1 - ph}
        />
      );
    })}
  </g>
);

/** A four-point sparkle. */
export const Sparkle: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <path
    d={`M ${x} ${y - r} Q ${x + r * 0.15} ${y - r * 0.15} ${x + r} ${y} Q ${x + r * 0.15} ${y + r * 0.15} ${x} ${y + r} Q ${x - r * 0.15} ${y + r * 0.15} ${x - r} ${y} Q ${x - r * 0.15} ${y - r * 0.15} ${x} ${y - r} Z`}
    fill="#FFF3C4"
    opacity={o}
    style={{ filter: 'drop-shadow(0 0 8px #FFE27A)' }}
  />
);

/** Morning: a warm wash from the window side (the bedroom set itself is a night room). */
export const Morning: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g style={{ mixBlendMode: 'screen' }} opacity={o}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#FFB36B" opacity={0.08} />
    <Glow x={1500} y={300} r={900} o={0.35} />
  </g>
);

// ---------- S1: wide, night: Jake in bed, the lamp on; a yawn ----------
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, headTilt: 2 } },
    { f: 14, p: { headTilt: -8, tilt: -4, armL: { a: 150, b: 30 }, armR: { a: 150, b: 30 }, squash: -0.04 }, ease: easeOut },
    { f: 30, p: { headTilt: -4, tilt: -2, armL: { a: 140, b: 34 }, armR: { a: 140, b: 34 }, squash: 0 } },
    { f: 44, p: { headTilt: 2, tilt: 0, armL: { a: 18, b: -8 }, armR: { a: 18, b: -8 } } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 780], [len, 760]]), 560, kf(t, [[0, 1.5], [len, 1.6]]))}>
      <Bedroom t={t} id="w1" duvet={false} clock="23:47" crossed={0} veil={0.4} />
      <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [12, 'tired'], [38, 'happy']]) }} rimId="rimL" shadow={0} />
      <BedDuvet knees={0.7} />
    </g>
  );
};

// ---------- S2: medium: Jake, 25, pleased with himself ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, yaw: 0.2, look: 0.1 } },
    { f: 8, p: { headTilt: 6, armL: { a: 40, b: 60 }, armR: { a: 40, b: 60 } }, ease: easeOut },
  ]);
  const h = headOf(pose);
  return (
    <g>
      <g transform={camT(h.x, h.y + 90, kf(t, [[0, 2.3], [len, 2.45]]))}>
        <Bedroom t={t + 53} id="w2" duvet={false} clock="23:48" crossed={0} />
        <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimL" shadow={0} />
        <BedDuvet knees={0.7} />
      </g>
      <Tag x={1380} y={300} t={t - 4} text="JAKE, 25" />
    </g>
  );
};

// ---------- S3: close-up: the beard. Smug; a sparkle ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [{ f: 0, p: { ...sitBase, yaw: 0.25, look: 0.3, headTilt: 8 } }, { f: 10, p: { headTilt: 12 } }]);
  const h = headOf(pose);
  const sp = clamp(t / 6) * clamp((len - t) / 6);
  return (
    <g transform={camT(h.x + 5, h.y + 40, kf(t, [[0, 4.2], [len, 4.5]]))}>
      <Bedroom t={t + 94} id="w3" duvet={false} clock="23:48" crossed={0} />
      <Hero look={JAKE} pose={{ ...pose, ...faceAt(t, [[0, 'smug']]) }} rimId="rimL" shadow={0} />
      <Sparkle x={h.x + 34 * SIT.scale} y={h.y + 70 * SIT.scale} r={14 * (0.6 + 0.4 * Math.sin(t / 2))} o={sp} />
    </g>
  );
};

// ---------- S4: wide: Jake flops back; the lamp clicks off ----------
const OFF = 20;
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const flop = easeIn(clamp(t / 10));
  const pose = poseAt(t, [{ f: 0, p: { ...sitBase, tilt: 0, headTilt: 4 } }, { f: 10, p: { tilt: -22, headTilt: -10, squash: 0.04 }, ease: easeIn }, { f: 16, p: { squash: 0 } }]);
  const dark = t >= OFF ? 0.55 : 0;
  return (
    <g transform={camT(kf(t, [[0, 780], [len, 790]]), 560, kf(t, [[0, 1.45], [len, 1.5]]))}>
      <Bedroom t={t + 114} id="w4" duvet={false} clock="23:48" crossed={0} lamp={t >= OFF ? 0 : 1} veil={0.4} />
      <Hero look={JAKE} pose={{ ...pose, y: pose.y + 8 * flop, ...faceAt(t, [[0, 'happy']]), blink: t > 12 ? 1 : 0 }} rimId="rimL" shadow={0} />
      <BedDuvet knees={0.7} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#05040B" opacity={dark} />
    </g>
  );
};

// ---------- S5: macro insert: the clock, 07:03 ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.14]]))}>
    <Tabletop edge={860} />
    <LightVeil id="w5veil" lights={[[1500, 360, 700]]} o={0.55} />
    <Glow x={1600} y={260} r={760} o={0.5} />
    <AlarmClock x={1000} y={760} s={2.6} text="07:03" />
    <Foreground blur={16}>
      <ellipse cx={180} cy={980} rx={320} ry={260} fill="#0B0A14" />
    </Foreground>
  </g>
);

// ---------- S6: medium, morning: someone sits up in Jake's bed. Long hair. Clears the throat ----------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, tilt: -14, headTilt: -8, blink: 1 } },
    { f: 8, p: { tilt: 0, headTilt: 2, blink: 1, squash: -0.03 }, ease: easeOut },
    { f: 12, p: { squash: 0.04, headTilt: 6 } },
    { f: 16, p: { squash: 0 } },
  ]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 120, kf(t, [[0, 2.1], [len, 2.2]]))}>
      <Bedroom t={t + 300} id="w6" day duvet={false} clock="07:03" crossed={0} />
      <Morning />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'tired']]) }} rimId="rimR" shadow={0} />
      <BedDuvet knees={0.7} />
    </g>
  );
};

// ---------- S7: close-up: her face; pink sound waves leave the mouth ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [{ f: 0, p: { ...sitBase, yaw: 0.15, look: 0, headTilt: 4 } }, { f: 30, p: { headTilt: 0 } }]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x + 60, h.y + 20, kf(t, [[0, 3.3], [len, 3.5]]))}>
      <Bedroom t={t + 320} id="w7" day duvet={false} clock="07:03" crossed={0} />
      <Morning />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [26, 'worried']]) }} rimId="rimR" shadow={0} />
      <Waves x={h.x + 30 * SIT.scale} y={h.y + 28 * SIT.scale} t={t} s={SIT.scale * 0.8} o={clamp((t - 4) / 6)} />
    </g>
  );
};

// ---------- S8: extreme close-up: OH NO. Shock, focus rings ----------
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [{ f: 0, p: { ...sitBase, yaw: 0.1, look: 0, headTilt: 0 } }, { f: 3, p: { headTilt: -8, squash: -0.05 }, ease: easeOut }, { f: 8, p: { squash: 0 } }]);
  const h = headOf(pose);
  return (
    <g transform={`${shk(t, 2, 6, 6)} ${camT(h.x, h.y, kf(t, [[0, 4.4], [len, 4.8]]))}`}>
      <Bedroom t={t + 368} id="w8" day duvet={false} clock="07:03" crossed={0} />
      <Morning />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [2, 'shock']]), sway: settle(t - 2, 8, 1.2, 6) }} rimId="rimR" shadow={0} />
      <g transform={`translate(${h.x} ${h.y}) scale(0.26) translate(${-h.x} ${-h.y})`}>
        <FocusRings x={h.x} y={h.y} t={t - 2} />
      </g>
    </g>
  );
};

// ---------- S9: wide: who said that? She looks left, right, behind ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const look = kf(t, [[0, -0.9], [10, -0.9], [14, 0.9], [26, 0.9], [30, -0.2], [len, -0.2]]);
  const yaw = kf(t, [[0, -0.5], [10, -0.5], [14, 0.6], [26, 0.6], [30, 0.1], [len, 0.1]]);
  const pose = poseAt(t, [{ f: 0, p: { ...sitBase, armL: { a: 30, b: 20 }, armR: { a: 30, b: 20 } } }]);
  return (
    <g transform={camT(kf(t, [[0, 800], [len, 790]]), 580, kf(t, [[0, 1.55], [len, 1.62]]))}>
      <Bedroom t={t + 394} id="w9" day duvet={false} clock="07:04" crossed={0} veil={0.4} />
      <Morning />
      <Hero look={HER} pose={{ ...pose, look, yaw, ...faceAt(t, [[0, 'worried'], [32, 'oops']]) }} rimId="rimR" shadow={0} />
      <BedDuvet knees={0.7} />
    </g>
  );
};

// ---------- S10: title, wide: the premise over the morning roof; a 03:00 timer ----------
const ROOF_FEET = 840;
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: ROOF_FEET - LEG_LEN * 0.62, scale: 0.62, yaw: 0, armL: { a: 20, b: 6 }, armR: { a: 20, b: 6 } } },
    { f: 14, p: { armL: { a: 60, b: 30 }, armR: { a: 60, b: 30 }, headTilt: -6 }, ease: easeOut },
  ]);
  return (
    <g>
      <g transform={camT(960, kf(t, [[0, 530], [len, 545]]), kf(t, [[0, 1.0], [len, 1.05]]))}>
        <Rooftop t={t} sunX={1100} sunY={640} />
        <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'oops']]), sway: Math.sin(t / 7) * 5 }} rimId="rimR" shadow={0.6} />
        <TitleCard t={t} lines={['WHAT IF YOU WOKE UP', 'AS A WOMAN?']} accent="WOMAN?" accentT={16} size={104} y={170} />
      </g>
      <g opacity={clamp((t - 10) / 6)}>
        <rect x={1650} y={40} width={230} height={70} rx={14} fill="#120E1C" opacity={0.8} />
        <text x={1765} y={88} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fill="#FF6B5A" letterSpacing={4}>{`03:00`}</text>
      </g>
    </g>
  );
};

// ---------- S11 / S12: schematic: six ways (circles 1-6); then number 6 alone ----------
const CX = (i: number) => 360 + i * 240;
const Circle: React.FC<{ i: number; s: number; o: number; live?: boolean }> = ({ i, s, o, live }) => (
  <g transform={`translate(${CX(i)} 560) scale(${s})`} opacity={o}>
    <circle r={80} fill="none" stroke={live ? SCH.live : SCH.line} strokeWidth={6} style={live ? { filter: `drop-shadow(0 0 18px ${SCH.glow})` } : undefined} />
    <text y={34} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={96} fill={live ? SCH.live : SCH.line}>{i + 1}</text>
  </g>
);
export const S11: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="w11" />
    <SchLabel x={960} y={250} t={t - 2} text="6 WAYS YOUR DAY GETS WORSE" size={52} />
    {[0, 1, 2, 3, 4, 5].map((i) => {
      const k = backOut(clamp((t - 8 - i * 9) / 8));
      return <Circle key={i} i={i} s={k} o={clamp((t - 8 - i * 9) / 4)} />;
    })}
  </g>
);
export const S12: React.FC<ShotProps> = ({ t }) => {
  const m = easeOut(clamp(t / 24));
  const q = backOut(clamp((t - 54) / 10));
  return (
    <g>
      <Schematic t={t + 92} id="w12" />
      {[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(0 ${170 * m})`}><Circle i={i} s={lerp(1, 0.6, m)} o={lerp(1, 0.15, m)} /></g>)}
      <g transform={`translate(${lerp(0, 960 - CX(5), m)} 0)`}>
        <g transform={`translate(${CX(5)} 560) scale(${1 + 0.5 * m}) translate(${-CX(5)} -560)`}>
          <Circle i={5} s={1} o={1} live />
        </g>
      </g>
      <SchLabel x={960} y={250} t={t - 10} text="THE LAST ONE" size={52} color={SCH.live} />
      <g transform={`translate(1160 470) scale(${q})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={160} fill="#FFE27A" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">?</text>
      </g>
    </g>
  );
};

// ---------- S13: chapter card: 1 / THE VOICE ----------
export const ChapterCard: React.FC<{ t: number; n: string; name: string; bg: React.ReactNode }> = ({ t, n, name, bg }) => (
  <g>
    <g filter="url(#blur10)">{bg}</g>
    <rect x={0} y={0} width={1920} height={1080} fill="#0B0816" opacity={0.55} />
    <TitleCard t={t} lines={[n, name]} accent={n} accentT={2} size={150} y={380} />
  </g>
);
export const S13: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="1" name="THE VOICE" bg={<g transform={camT(800, 560, 1.4)}><Bedroom t={t + 500} id="w13" day duvet={false} clock="07:05" crossed={0} /></g>} />
);

// ---------- S14: schematic: vocal cords. The long pair shortens; the wave speeds up ----------
export const S14: React.FC<ShotProps> = ({ t }) => {
  const sh = easeOut(clamp((t - 34) / 20));
  const L = lerp(260, 170, sh);
  const freq = lerp(2.2, 5, sh);
  const wave = Array.from({ length: 61 }).map((_, i) => {
    const x = 1060 + i * 10;
    const y = 560 + Math.sin(i / 60 * Math.PI * 2 * freq - t * 0.35) * 70;
    return `${i ? 'L' : 'M'} ${x} ${y.toFixed(1)}`;
  }).join(' ');
  return (
    <g>
      <Schematic t={t + 200} id="w14" />
      <SchLabel x={560} y={230} t={t - 2} text="VOCAL CORDS" size={48} />
      {/* the two folds, seen from above, meeting at the front of the throat */}
      <DrawOn d="M 560 320 L 560 800" t={t + 10} dur={10} color={SCH.dim} width={3} />
      <path d={`M 560 ${360} L ${560 - 70} ${360 + L * 1.6}`} stroke={SCH.live} strokeWidth={22} strokeLinecap="round" opacity={clamp(t / 8)} style={{ filter: `drop-shadow(0 0 10px ${SCH.glow})` }} />
      <path d={`M 560 ${360} L ${560 + 70} ${360 + L * 1.6}`} stroke={SCH.live} strokeWidth={22} strokeLinecap="round" opacity={clamp(t / 8)} style={{ filter: `drop-shadow(0 0 10px ${SCH.glow})` }} />
      <SchLabel x={560} y={900} t={t - 40} text="SHORTER" size={44} color={SCH.live} />
      <path d={wave} stroke={PINK} strokeWidth={7} fill="none" strokeLinecap="round" opacity={clamp((t - 6) / 8)} style={{ filter: `drop-shadow(0 0 10px ${PINK})` }} />
      <SchLabel x={1360} y={300} t={t - 8} text="PITCH" size={44} />
      <SchLabel x={1360} y={820} t={t - 50} text="HIGHER, LIGHTER" size={44} color={PINK} />
    </g>
  );
};

// ---------- S15: schematic: the neck in profile; the Adam's apple shrinks flat. I QUIT ----------
export const S15: React.FC<ShotProps> = ({ t }) => {
  const bump = 1 - easeOut(clamp((t - 18) / 16));
  const d = `M 760 180 Q 720 320 800 430 L 860 470 Q 870 520 ${880 + 46 * bump} ${560} Q ${872 + 10 * bump} 600 860 640 L 840 900`;
  return (
    <g>
      <Schematic t={t + 316} id="w15" />
      <DrawOn d={d} t={t + 30} dur={10} width={7} />
      <path d="M 980 180 Q 1000 500 1020 900" stroke={SCH.dim} strokeWidth={5} fill="none" opacity={0.6} />
      <SchLabel x={1240} y={420} t={t - 4} text="ADAM'S APPLE" size={44} anchor="start" />
      <g opacity={clamp((t - 4) / 6)}>
        <path d={`M 1230 430 Q 1100 470 ${905 + 40 * bump} 556`} stroke={SCH.line} strokeWidth={4} fill="none" strokeDasharray="10 8" />
      </g>
      <Tag x={1360} y={660} t={t - 34} text="I QUIT" />
    </g>
  );
};

// ---------- S16: wide: she waves hello to the empty room ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const wave = Math.sin(t / 2.4) * 20;
  const pose = poseAt(t, [
    { f: 0, p: { x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: -0.2, look: -0.5, armL: { a: 12, b: -6 }, armR: { a: 20, b: -6 } } },
    { f: 6, p: { armR: { a: 150, b: 20 } }, ease: easeOut },
  ]);
  const armR = t > 6 ? { a: pose.armR.a, b: pose.armR.b + wave } : pose.armR;
  const h = headOf(pose);
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 950]]), 560, kf(t, [[0, 1.05], [len, 1.1]]))}>
      <Bedroom t={t + 450} id="w16" day clock="07:06" crossed={0} veil={0.36} />
      <Morning o={0.8} />
      <Hero look={HER} pose={{ ...pose, armR, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={1} />
      <Waves x={h.x - 30 * STAND.scale} y={h.y + 28 * STAND.scale} t={t} s={STAND.scale * 0.8} dir={-1} o={clamp((t - 8) / 6) * clamp((40 - t) / 6)} />
    </g>
  );
};

// ---------- S17: medium: the answer: she spins round, shock. It was her own voice ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: -0.4, look: -0.8, armL: { a: 12, b: -6 }, armR: { a: 40, b: 10 } } },
    { f: 8, p: { yaw: 0.6, look: 0.9, squash: -0.06, armL: { a: 70, b: 40 }, armR: { a: 70, b: 40 } }, ease: easeOut },
    { f: 14, p: { squash: 0, yaw: 0.2, look: 0 } },
  ]);
  const h = headOf(pose);
  return (
    <g transform={`${shk(t, 8, 8, 6)} ${camT(h.x, h.y + 130 * STAND.scale, kf(t, [[0, 2.0], [len, 2.15]]))}`}>
      <Bedroom t={t + 506} id="w17" day clock="07:06" crossed={0} />
      <Morning o={0.8} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [8, 'shock']]), sway: settle(t - 8, 10, 1.2, 6) }} rimId="rimR" shadow={1} />
      <Waves x={h.x + 30 * STAND.scale} y={h.y + 28 * STAND.scale} t={t} s={STAND.scale * 0.8} o={clamp((t - 2) / 4) * clamp((20 - t) / 6)} />
    </g>
  );
};
