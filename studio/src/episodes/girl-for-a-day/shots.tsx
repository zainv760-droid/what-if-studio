import React from 'react';
import {
  Hero, Look, Pose, basePose, poseAt, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, rnd, settle, shake, camT, LOOKS, LEG_LEN, joints, toWorld, reachAngle, walkPose,
  Bedroom, BedDuvet, BEDROOM, bedSit, LAMP, Kitchen, KitchenIsland, KITCHEN, stand, Study, Desk, Rooftop, Schematic, SCH, DrawOn, Arrow, SchLabel, CountUp,
  Phone, AlarmClock, Tabletop, Foreground, Glow, LightVeil, FocusRings, DizzyStars, Tag, Toast, TitleCard, FONT, ShotProps,
} from '../../engine';

// "What if you woke up as a girl for one day?" Fifteen shots on four sets (bedroom, study, kitchen, rooftop) and the
// schematic. Pip wakes up in the pipLong costume (the same hoodie, long hair): the best friend hangs up, Mum walks past,
// then the turn: the smell centre, and the gym bag. Each shot is a pure function of its own clock t.

const PIP = LOOKS.pipLong;
const MO = LOOKS.mo;
const MUM = LOOKS.mom;
const GREEN = '#9BE36A';

// ---------- small pieces ----------
const Sleeve: React.FC<{ d: string; w: number; look?: Look }> = ({ d, w, look = PIP }) => (
  <g>
    <path d={d} stroke={look.line} strokeWidth={w + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={look.limb} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Mitt: React.FC<{ x: number; y: number; rot: number; s: number; look?: Look }> = ({ x, y, rot, s, look = PIP }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={10} cy={3} rx={5.5} ry={9} transform="rotate(-28 10 3)" fill={look.hand} stroke={look.line} strokeWidth={2.8} />
    <ellipse cx={0} cy={10} rx={11} ry={15} fill={look.hand} stroke={look.line} strokeWidth={2.8} />
  </g>
);

/** Where the head's centre is for a pose (the rig's head sits 176 units above the hips, sliding a little with yaw). */
const shk = (t: number, from: number, len?: number, amp?: number) => {
  const o = shake(t, from, len, amp);
  return `translate(${o.x} ${o.y})`;
};
const headOf = (p: { x: number; y: number; scale: number; yaw?: number }) => ({ x: p.x + (p.yaw ?? 0) * 6 * p.scale, y: p.y - 176 * p.scale });

/** A gym bag on the floor, side view: a navy duffel with a zip along the top; `open` pulls the zip back and a sock pokes out. */
const GymBag: React.FC<{ x: number; y: number; s?: number; open?: number }> = ({ x, y, s = 1, open = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={170} ry={18} fill="#000" opacity={0.4} />
    <path d="M -150 0 Q -170 -60 -140 -110 L 140 -110 Q 170 -60 150 0 Z" fill="#33405E" stroke="#121019" strokeWidth={5} />
    <path d="M 40 -110 Q 160 -100 150 0 L 120 0 Q 128 -70 40 -104 Z" fill="#26304A" opacity={0.8} />
    <ellipse cx={-150} cy={-55} rx={22} ry={52} fill="#2A3552" stroke="#121019" strokeWidth={4} />
    <path d="M -110 -112 Q -60 -190 0 -190 Q 60 -190 110 -112" stroke="#1C2236" strokeWidth={14} fill="none" strokeLinecap="round" />
    <path d="M -126 -60 L 126 -60" stroke="#F2B33D" strokeWidth={6} opacity={0.8} />
    <path d="M -140 -110 L 140 -110" stroke="#9AA6C4" strokeWidth={4} strokeDasharray="8 6" />
    {open > 0 ? (
      <g>
        <path d={`M ${-120} -112 Q 0 ${-112 - 40 * open} ${-120 + 240 * open} -112 Q 0 ${-112 + 22 * open} -120 -112 Z`} fill="#0B0A10" />
        <path d={`M -40 -112 Q -50 ${-150 - 30 * open} -10 ${-170 - 30 * open} Q 20 ${-176 - 30 * open} 24 ${-150 - 30 * open} L 6 -114 Z`} fill="#E8E2D2" stroke="#121019" strokeWidth={4} opacity={clamp(open * 2)} />
        <path d={`M -38 ${-150 - 26 * open} L 14 ${-158 - 26 * open}`} stroke="#E06A5A" strokeWidth={6} opacity={clamp(open * 2)} />
      </g>
    ) : null}
  </g>
);

/** Smell, the cartoon way: green wavy lines rising and swaying from (x, y). `o` fades them, `n` how many. */
const Stink: React.FC<{ x: number; y: number; t: number; s?: number; o?: number; n?: number; spread?: number }> = ({ x, y, t, s = 1, o = 1, n = 3, spread = 70 }) => (
  <g opacity={o} style={{ filter: `drop-shadow(0 0 ${10 * s}px ${GREEN})` }}>
    {Array.from({ length: n }).map((_, i) => {
      const ph = (t * 0.035 + i / n) % 1;
      const xx = x + (i - (n - 1) / 2) * spread * s + Math.sin(t / 6 + i) * 10 * s;
      const yy = y - ph * 160 * s;
      const a = 1 - ph;
      return (
        <path
          key={i}
          d={`M ${xx} ${yy} q ${22 * s} ${-28 * s} 0 ${-56 * s} q ${-22 * s} ${-28 * s} 0 ${-56 * s} q ${22 * s} ${-28 * s} 0 ${-56 * s}`}
          stroke={GREEN}
          strokeWidth={9 * s}
          fill="none"
          strokeLinecap="round"
          opacity={a}
        />
      );
    })}
  </g>
);

/** A green, screen-blended pool of light: the turn's colour. */
const GreenGlow: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <circle cx={x} cy={y} r={r} fill={GREEN} opacity={o} style={{ mixBlendMode: 'screen', filter: `blur(${r * 0.35}px)` }} />
);

// ---------- the bedroom placements ----------
const SIT = bedSit(0.24);
const sitBase: Partial<Pose> = { x: SIT.x, y: SIT.y, scale: SIT.scale, yaw: 0.35, look: 0.4, legL: { a: 80, b: -80 }, legR: { a: 84, b: -84 } };
const FLOOR = stand(BEDROOM, 0.62, 0.58);
const BAG = BEDROOM.P(0.79, 1, 0.6);
const BAG_S = BEDROOM.s(0.6) / BEDROOM.s(0.05) * 0.42;

// ---------- S1: wide, the bedroom: Pip sits up in bed and stretches; the hair is long ----------
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, tilt: -16, headTilt: -12, blink: 1, armL: { a: 10, b: -4 }, armR: { a: 10, b: -4 } } },
    { f: 8, p: { tilt: -4, headTilt: -4, blink: 1, squash: 0.04 }, ease: easeOut },
    { f: 16, p: { tilt: 2, headTilt: 6, blink: 0.6, armL: { a: 160, b: 18 }, armR: { a: 160, b: 18 }, squash: -0.04 }, ease: easeOut },
    { f: 26, p: { tilt: 0, headTilt: 2, blink: 0, armL: { a: 150, b: 24 }, armR: { a: 150, b: 24 }, squash: 0 } },
    { f: 36, p: { armL: { a: 20, b: -10 }, armR: { a: 20, b: -10 }, look: 0.1 } },
  ]);
  const face = faceAt(t, [[0, 'tired'], [22, 'happy']]);
  return (
    <g transform={camT(kf(t, [[0, 760], [len, 740]]), 560, kf(t, [[0, 1.55], [len, 1.65]]))}>
      <Bedroom t={t + 30} id="b1" duvet={false} clock="07:02" crossed={0} veil={0.4} />
      <Hero look={PIP} pose={{ ...pose, ...face, sway: Math.sin(t / 5) * 4 }} rimId="rimL" shadow={0} />
      <BedDuvet knees={0.7} />
      <Foreground blur={10}>
        <path d="M 1500 1100 Q 1460 860 1560 700 Q 1640 860 1700 1100 Z" fill="#0B0A14" />
      </Foreground>
    </g>
  );
};

// ---------- S2: close-up: the realisation. Shock, focus rings, the hair ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, armL: { a: 20, b: -10 }, armR: { a: 20, b: -10 }, look: 0.2 } },
    { f: 3, p: { squash: -0.05, headTilt: -8, tilt: -4 }, ease: easeOut },
    { f: 7, p: { squash: 0, headTilt: -4, tilt: -2 } },
  ]);
  const face = faceAt(t, [[0, 'neutral'], [3, 'shock']]);
  const h = headOf(pose);
  return (
    <g transform={`${shk(t, 3, 6, 6)} ${camT(h.x + 10, h.y + 30, kf(t, [[0, 3.0], [len, 3.25]]))}`}>
      <Bedroom t={t + 75} id="b2" duvet={false} clock="07:02" crossed={0} />
      <Hero look={PIP} pose={{ ...pose, ...face, sway: settle(t - 3, 10, 1.2, 6) }} rimId="rimL" shadow={0} />
      <BedDuvet knees={0.7} />
      <g transform={`translate(${h.x} ${h.y}) scale(0.32) translate(${-h.x} ${-h.y})`}>
        <FocusRings x={h.x} y={h.y} t={t - 3} />
      </g>
    </g>
  );
};

// ---------- S3: insert, high angle over the duvet: the phone, calling MO ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const py = 560 + Math.sin(t / 9) * 4;
  const dots = '.'.repeat(1 + (Math.floor(t / 8) % 3));
  return (
    <g transform={camT(960, kf(t, [[0, 560], [len, 540]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
      {/* the duvet from above, lit from the lamp on the left */}
      <rect x={-400} y={-400} width={2720} height={1880} fill="#3E4C7A" />
      {[180, 420, 660, 900].map((y, i) => (
        <path key={i} d={`M -200 ${y} Q 960 ${y + 40} 2120 ${y - 20}`} stroke="#34406A" strokeWidth={10} fill="none" />
      ))}
      <path d="M -200 980 Q 600 860 2200 1040 L 2200 1400 L -200 1400 Z" fill="#4E5E92" />
      <LightVeil id="s3veil" lights={[[700, 420, 900]]} o={0.5} />
      <Glow x={300} y={200} r={900} o={0.45} />
      <Phone x={960} y={py} w={330} rot={-8} on={1} caller="MO" />
      <text x={960} y={py + 120} transform={`rotate(-8 960 ${py})`} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fill="#CFE6FF" letterSpacing={6}>
        {`CALLING${dots}`}
      </text>
      {/* Pip's hand round the phone, from the bottom right */}
      <g filter="url(#rimL)">
        <Sleeve d={`M 1150 ${py + 110} Q 1380 ${py + 360} 1640 1300`} w={130} />
        <Mitt x={1112} y={py + 50} rot={-20} s={5} />
      </g>
      <Foreground blur={16}>
        <path d="M -300 -300 L 420 -300 Q 260 60 -300 260 Z" fill="#141A2E" />
      </Foreground>
    </g>
  );
};

// ---------- S4: medium, Mo at his desk: he looks at the phone, frowns, hangs up ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const base: Partial<Pose> = { x: 930, y: 712, scale: 1, yaw: 0.5, look: 0.9, armL: { a: 12, b: -8 } };
  const p0 = { ...basePose, ...base };
  const aim = reachAngle(p0, { x: 1060, y: 520 });
  const pose = poseAt(t, [
    { f: 0, p: { ...base, armR: { a: aim, b: 20 }, headTilt: 6 } },
    { f: 8, p: { headTilt: 10, tilt: 3 } },
    { f: 14, p: { armR: { a: aim + 6, b: 26 }, headTilt: -6, tilt: -2 }, ease: easeOut },
    { f: 22, p: { armR: { a: 30, b: 10 }, headTilt: 0, tilt: 0 }, ease: easeIn },
  ]);
  const face = faceAt(t, [[0, 'worried'], [12, 'oops']]);
  const hand = toWorld(pose, joints(pose).armR.end);
  return (
    <g>
      <g transform={camT(kf(t, [[0, 990], [len, 1000]]), 590, kf(t, [[0, 1.75], [len, 1.85]]))}>
        <Study t={t + 140} id="st4" />
        <Hero look={MO} pose={{ ...pose, ...face }} rimId="rimR" shadow={0} />
        <Phone x={hand.x + 6} y={hand.y - 18} w={44} rot={-14 + (t > 14 ? 10 : 0)} on={t < 14 ? 1 : 0} caller="" />
        <Desk x0={560} x1={1360} y={700} />
        <Foreground blur={10}>
          <path d="M 1450 1000 Q 1360 800 1420 600 Q 1470 800 1560 980 Z" fill="#0E1610" />
        </Foreground>
      </g>
      <Toast x={1440} y={190} t={t - 13} text="CALL ENDED" hold={30} color="#E4544A" />
    </g>
  );
};

// ---------- S5: close-up, low angle: Pip in bed, the phone's light on the face. Oops ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { ...sitBase, yaw: 0.2, look: 0.1, headTilt: 4, armL: { a: 20, b: -10 }, armR: { a: 20, b: -10 } } },
    { f: 8, p: { headTilt: 10, tilt: 2 }, ease: easeOut },
    { f: 16, p: { headTilt: 8 } },
  ]);
  const face = faceAt(t, [[0, 'worried'], [7, 'oops']]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 70, kf(t, [[0, 2.7], [len, 2.85]]))}>
      <Bedroom t={t + 110} id="b5" duvet={false} clock="07:03" crossed={0} />
      <Hero look={PIP} pose={{ ...pose, ...face }} rimId="rimBlue" shadow={0} />
      <BedDuvet knees={0.7} />
      <Glow x={h.x + 40} y={h.y + 170} r={260} kind="cool" o={0.55} />
      <Phone x={h.x + 70} y={h.y + 205} w={70} rot={18} on={1} caller="" />
      <Foreground blur={16}>
        <path d={`M ${h.x - 300} ${h.y + 400} Q ${h.x - 220} ${h.y + 200} ${h.x - 120} ${h.y + 400} Z`} fill="#121630" />
      </Foreground>
    </g>
  );
};

// ---------- S6: wide, the kitchen: Pip waves behind the island; Mum walks straight past ----------
const S6_PIP = stand(KITCHEN, 0.3, 0.4);
const S6_MUM = stand(KITCHEN, 0.5, 0.8);
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const wave = Math.sin(t / 2.6) * 18;
  const pose = poseAt(t, [
    { f: 0, p: { x: S6_PIP.x, y: S6_PIP.y, scale: S6_PIP.scale, yaw: 0.3, look: 0.8, armL: { a: 12, b: -6 }, armR: { a: 20, b: -6 } } },
    { f: 6, p: { armR: { a: 150, b: 20 } }, ease: easeOut },
    { f: 40, p: { armR: { a: 150, b: 20 } } },
    { f: 50, p: { armR: { a: 40, b: 10 }, look: -0.6 } },
  ]);
  const armR = t > 6 && t < 42 ? { a: pose.armR.a, b: pose.armR.b + wave } : pose.armR;
  const mx = lerp(1660, 260, t / len);
  const mum = walkPose(mx, t * 0.6, S6_MUM.y, S6_MUM.scale, { yaw: -0.7, look: -0.6 }, -1);
  return (
    <g transform={camT(960, kf(t, [[0, 570], [len, 575]]), kf(t, [[0, 0.98], [len, 1.02]]))}>
      <Kitchen t={t + 60} id="k6" veil={0.36} />
      <Hero look={PIP} pose={{ ...pose, armR, ...faceAt(t, [[0, 'happy'], [44, 'worried']]) }} rimId="rimR" shadow={0} />
      <KitchenIsland />
      <Hero look={MUM} pose={{ ...mum, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimR" shadow={0.8} />
    </g>
  );
};

// ---------- S7: close-up behind the island: Pip, worried; Mum soft, walking out of frame ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: S6_PIP.x, y: S6_PIP.y, scale: S6_PIP.scale, yaw: -0.3, look: -0.9, armL: { a: 30, b: -6 }, armR: { a: 30, b: -6 } } },
    { f: 10, p: { headTilt: -6 } },
    { f: 20, p: { headTilt: -8, look: -0.4 } },
  ]);
  const h = headOf(pose);
  const mumX = kf(t, [[0, h.x - 40], [len, h.x - 230]], (x) => x);
  const mum = walkPose(mumX, t * 0.6 + 30, h.y + 60, S6_PIP.scale * 1.6, { yaw: -0.7, look: -0.8 }, -1);
  return (
    <g transform={camT(h.x - 10, h.y + 40, kf(t, [[0, 2.8], [len, 3.0]]))}>
      <Kitchen t={t + 115} id="k7" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'worried']]) }} rimId="rimR" shadow={0} />
      <KitchenIsland />
      <Foreground blur={10}>
        <Hero look={MUM} pose={{ ...mum }} rimId="rimR" shadow={0} />
      </Foreground>
    </g>
  );
};

// ---------- S8: title, wide: the premise over the dusk city; Pip on the roof ----------
const ROOF_FEET = 840;
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 960, y: ROOF_FEET - LEG_LEN * 0.62, scale: 0.62, yaw: 0, armL: { a: 20, b: 6 }, armR: { a: 20, b: 6 } } },
    { f: 26, p: {} },
    { f: 34, p: { armL: { a: 70, b: 30 }, armR: { a: 70, b: 30 }, headTilt: -6 }, ease: easeOut },
    { f: 60, p: { armL: { a: 64, b: 34 }, armR: { a: 64, b: 34 }, headTilt: 6 } },
  ]);
  return (
    <g transform={camT(960, kf(t, [[0, 520], [len, 545]]), kf(t, [[0, 1.0], [len, 1.07]]))}>
      <Rooftop t={t} sunX={960} sunY={690 - 40 * easeOut(clamp(t / 40))} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [34, 'oops']]), sway: Math.sin(t / 7) * 6 }} rimId="rimR" shadow={0.6} />
      <TitleCard t={t} lines={['WHAT IF YOU WOKE UP', 'AS A GIRL FOR 1 DAY?']} accent="1" accentT={60} size={96} y={170} />
    </g>
  );
};

// ---------- S9: medium, the bedroom floor: Pip unzips the gym bag; the smell hits ----------
const HIT = 31;
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const p0 = { ...basePose, x: FLOOR.x, y: FLOOR.y, scale: FLOOR.scale, yaw: 0.55 };
  const aim = reachAngle({ ...p0, tilt: 22 }, { x: BAG.x - 40 * BAG_S, y: BAG.y - 110 * BAG_S });
  const pose = poseAt(t, [
    { f: 0, p: { x: FLOOR.x, y: FLOOR.y, scale: FLOOR.scale, yaw: 0.55, look: 0.7, tilt: 14, headTilt: 10, armL: { a: 12, b: -6 }, armR: { a: aim - 10, b: 6 } } },
    { f: 18, p: { tilt: 22, armR: { a: aim, b: 0 } } },
    { f: 24, p: { tilt: 20, armR: { a: aim + 6, b: 0 } }, ease: easeOut },
    { f: HIT, p: { tilt: 20 } },
    { f: HIT + 3, p: { tilt: -14, headTilt: -14, squash: -0.06, armL: { a: 120, b: 30 }, armR: { a: 130, b: 30 }, x: FLOOR.x - 30 }, ease: easeOut },
    { f: HIT + 8, p: { tilt: -10, headTilt: -10, squash: 0, armL: { a: 110, b: 36 }, armR: { a: 118, b: 36 } } },
  ]);
  const open = clamp((t - 18) / 8);
  return (
    <g transform={`${shk(t, HIT, 8, 8)} ${camT(kf(t, [[0, 1150], [len, 1130]]), 640, kf(t, [[0, 1.6], [len, 1.72]]))}`}>
      <Bedroom t={t + 160} id="b9" clock="19:40" crossed={0} />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [HIT + 1, 'shock']]), sway: settle(t - HIT, 12, 1.2, 6) }} rimId="rimL" shadow={1} />
      <GymBag x={BAG.x} y={BAG.y} s={BAG_S} open={open} />
      {t > 22 ? <Stink x={BAG.x} y={BAG.y - 100 * BAG_S} t={t} s={BAG_S * 1.4} o={clamp((t - 22) / 6)} n={4} /> : null}
      {t > HIT - 2 ? (
        <path
          d={`M ${BAG.x - 30} ${BAG.y - 140 * BAG_S} Q ${lerp(BAG.x, headOf(pose).x, 0.5)} ${headOf(pose).y + 80} ${headOf(pose).x + 40} ${headOf(pose).y}`}
          stroke={GREEN}
          strokeWidth={14}
          fill="none"
          strokeLinecap="round"
          opacity={clamp(1 - (t - HIT) / 14)}
          style={{ filter: `drop-shadow(0 0 12px ${GREEN})` }}
        />
      ) : null}
      <GreenGlow x={BAG.x} y={BAG.y - 80} r={260} o={0.25 * open} />
    </g>
  );
};

// ---------- S10: schematic: a head in profile, the scent goes in, the smell centre lights ----------
const HEAD_D = 'M 700 900 L 712 760 Q 600 690 610 520 Q 630 300 860 270 Q 1070 260 1110 450 L 1120 520 L 1180 600 Q 1186 618 1166 624 L 1128 630 L 1134 690 Q 1124 740 1062 742 L 1050 830 L 940 850 L 944 900';
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const lit = clamp((t - 22) / 8);
  return (
    <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.05]])}) translate(-960 -540)`}>
      <Schematic t={t} id="sch10" />
      <DrawOn d={HEAD_D} t={t + 4} dur={14} width={6} />
      {/* the nasal passage up to the bulb */}
      <DrawOn d="M 1150 610 Q 1100 580 1070 545" t={t - 8} dur={8} color={SCH.dim} width={5} />
      {[0, 1, 2].map((i) => (
        <path
          key={i}
          d={`M ${1440 - i * 40 - ((t * 6) % 120)} ${600 + i * 26} q -30 -20 -60 0 q -30 20 -60 0`}
          stroke={GREEN}
          strokeWidth={7}
          fill="none"
          strokeLinecap="round"
          opacity={clamp((t - 6) / 6) * 0.9}
        />
      ))}
      <ellipse cx={1040} cy={530} rx={54 + 8 * lit} ry={22 + 4 * lit} fill={SCH.live} opacity={0.25 + 0.75 * lit} style={{ filter: `drop-shadow(0 0 ${24 * lit}px ${SCH.glow})` }} />
      <Arrow x0={1040} y0={480} x1={1240} y1={300} t={t - 26} />
      <SchLabel x={1260} y={270} t={t - 30} text="SMELL CENTRE" size={54} anchor="start" color={SCH.live} />
      <SchLabel x={1260} y={326} t={t - 34} text="(OLFACTORY BULB)" size={32} anchor="start" color={SCH.dim} />
    </g>
  );
};

// ---------- S11: schematic: the count. 3.5 million vs 6.9 million neurons, +49% ----------
export const S11: React.FC<ShotProps> = ({ t }) => {
  const g = (d: number) => easeOut(clamp((t - d) / 18));
  const H = 520;
  const fmt = (v: number) => `${(v / 1e6).toFixed(1)}M`;
  return (
    <g>
      <Schematic t={t + 53} id="sch11" />
      <SchLabel x={960} y={150} t={t} text="NEURONS IN THE SMELL CENTRE" size={50} />
      <path d="M 520 880 L 1400 880" stroke={SCH.line} strokeWidth={5} />
      <rect x={600} y={880 - H * (3.5 / 6.9) * g(2)} width={240} height={H * (3.5 / 6.9) * g(2)} fill={SCH.dim} opacity={0.85} />
      <rect x={1080} y={880 - H * g(4)} width={240} height={H * g(4)} fill={SCH.live} style={{ filter: `drop-shadow(0 0 18px ${SCH.glow})` }} />
      <CountUp x={720} y={880 - H * (3.5 / 6.9) * g(2) - 30} t={t - 2} to={3.5e6} dur={18} size={56} color={SCH.line} format={fmt} />
      <CountUp x={1200} y={880 - H * g(4) - 30} t={t - 4} to={6.9e6} dur={18} size={64} format={fmt} />
      <SchLabel x={720} y={940} t={t - 2} text="MEN" size={40} color={SCH.dim} />
      <SchLabel x={1200} y={940} t={t - 4} text="WOMEN" size={40} color={SCH.dim} />
      <g transform={`translate(1560 520) scale(${backOut(clamp((t - 24) / 8))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill="#FFE27A" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">+49%</text>
      </g>
      <SchLabel x={960} y={1030} t={t - 30} text="OLIVEIRA-PINTO ET AL., PLOS ONE, 2014" size={24} color={SCH.dim} />
    </g>
  );
};

// ---------- S12: extreme close-up: Pip's face in green light, disgusted. REAL ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: FLOOR.x - 30, y: FLOOR.y, scale: FLOOR.scale, yaw: 0.45, look: 0.6, tilt: -10, headTilt: -10, armL: { a: 30, b: 10 }, armR: { a: 30, b: 10 } } },
    { f: 10, p: { headTilt: -16, tilt: -12 } },
    { f: 30, p: { headTilt: -12 } },
  ]);
  const h = headOf({ ...pose, x: pose.x + Math.sin((pose.tilt * Math.PI) / 180) * 176 * pose.scale });
  return (
    <g>
      <g transform={camT(h.x + 20, h.y + 10, kf(t, [[0, 4.0], [len, 4.4]]))}>
        <Bedroom t={t + 210} id="b12" clock="19:41" crossed={0} />
        <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'shock'], [6, 'dizzy']]), sway: Math.sin(t / 4) * 4 }} rimId="rimL" shadow={0} />
        <Stink x={h.x + 120} y={h.y + 120} t={t + 40} s={0.5} n={3} spread={60} />
        <GreenGlow x={h.x + 80} y={h.y + 60} r={160} o={0.3} />
      </g>
      <Tag x={1460} y={220} t={t - 20} text="REAL" mark="check" markT={14} />
    </g>
  );
};

// ---------- S13: wide, the bedroom: green fumes flood out of the bag; Pip tumbles back onto the rug ----------
const FALL = 30;
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const st = stand(BEDROOM, 0.58, 0.5);
  const fallP = easeIn(clamp((t - FALL) / 10));
  const pose = poseAt(t, [
    { f: 0, p: { x: st.x, y: st.y, scale: st.scale, yaw: 0.5, look: 0.6, tilt: -8, armL: { a: 100, b: 30 }, armR: { a: 110, b: 30 } } },
    { f: FALL - 6, p: { tilt: -14, x: st.x - 10, legR: { a: -20, b: 10 } } },
    { f: FALL, p: { tilt: -18, squash: 0.05 } },
  ]);
  const posed = { ...pose, spin: -82 * fallP, y: pose.y + 40 * fallP * st.scale, x: pose.x - 60 * fallP * st.scale, squash: t > FALL + 10 ? settle(t - FALL - 10, 0.08, 1.6, 4) : pose.squash };
  const head = { x: posed.x - 150 * st.scale, y: posed.y + 10 * st.scale };
  const fume = clamp(t / 30);
  return (
    <g transform={`${shk(t, FALL + 10, 10, 10)} ${camT(960, kf(t, [[0, 560], [len, 570]]), kf(t, [[0, 1.0], [len, 1.04]]))}`}>
      <Bedroom t={t + 260} id="b13" clock="19:41" crossed={0} veil={0.36} />
      <GymBag x={BAG.x} y={BAG.y} s={BAG_S} open={1} />
      {/* the fumes: green clouds swelling out of the bag and across the floor */}
      <g filter="url(#blur6)" opacity={0.75 * fume}>
        {Array.from({ length: 9 }).map((_, i) => {
          const a = rnd(13, i);
          const grow = clamp((t - i * 2.5) / 20);
          return <ellipse key={i} cx={BAG.x - 40 - i * 70 * grow - a * 40} cy={BAG.y - 60 - a * 160 * grow} rx={(70 + a * 60) * grow} ry={(40 + a * 30) * grow} fill="#6FBF4A" opacity={0.55} />;
        })}
      </g>
      <Hero look={PIP} pose={{ ...posed, ...faceAt(t, [[0, 'shock'], [FALL + 10, 'dizzy']]), sway: Math.sin(t / 3) * 8 }} rimId="rimL" shadow={1 - fallP * 0.5} />
      <Stink x={BAG.x} y={BAG.y - 100 * BAG_S} t={t} s={BAG_S * 1.6} n={5} spread={60} />
      <GreenGlow x={BAG.x - 120} y={BAG.y - 120} r={420} o={0.3 * fume} />
      {t > FALL + 12 ? <DizzyStars x={head.x} y={head.y - 70 * st.scale} t={t - FALL - 12} rx={70 * st.scale} ry={30 * st.scale} /> : null}
      <Foreground blur={10}>
        <path d="M -200 1100 Q -120 860 60 760 Q 40 900 120 1100 Z" fill="#0B0A14" />
      </Foreground>
    </g>
  );
};

// ---------- S14: macro insert, the nightstand: the clock flips to midnight ----------
const MIDNIGHT = 34;
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const txt = t < MIDNIGHT ? '23:59' : '00:00';
  const pulse = t >= MIDNIGHT ? 1 + 0.06 * Math.exp(-(t - MIDNIGHT) / 4) * Math.cos((t - MIDNIGHT) * 1.4) : 1;
  return (
    <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.12]]))}>
      <Tabletop edge={860} />
      <LightVeil id="s14veil" lights={[[380, 380, 620]]} o={0.6} />
      <Glow x={300} y={300} r={700} o={0.4} />
      <g transform={`translate(1000 760) scale(${pulse}) translate(-1000 -760)`}>
        <AlarmClock x={1000} y={760} s={2.6} text={txt} />
      </g>
      <Foreground blur={16}>
        <ellipse cx={1820} cy={980} rx={320} ry={260} fill="#0B0A14" />
      </Foreground>
    </g>
  );
};

// ---------- S15: medium: Pip looks down at herself. Nothing changed. The light turns red, then black ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const st = stand(BEDROOM, 0.6, 0.5);
  const pose = poseAt(t, [
    { f: 0, p: { x: st.x, y: st.y, scale: st.scale, yaw: 0.2, look: 0.1, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } },
    { f: 10, p: { headTilt: 10, look: 0, armL: { a: 40, b: 70 }, armR: { a: 40, b: 70 } }, ease: easeOut },
    { f: 30, p: { headTilt: 14 } },
    { f: 44, p: { headTilt: 4, look: 0.5, armL: { a: 20, b: 20 }, armR: { a: 20, b: 20 } }, ease: easeOut },
  ]);
  const red = clamp((t - 30) / 36);
  const black = clamp((t - (len - 14)) / 10);
  const h = headOf(pose);
  return (
    <g>
      <g transform={camT(h.x, h.y + 140 * st.scale, kf(t, [[0, 1.9], [len, 2.25]]))}>
        <Bedroom t={t + 320} id="b15" clock="00:00" crossed={0} lamp={1 - 0.6 * red} />
        <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [44, 'shock']]), sway: Math.sin(t / 8) * 3 }} rimId={red > 0.4 ? 'rimRed' : 'rimL'} shadow={1} />
        <Glow x={h.x} y={h.y} r={900} kind="red" o={0.55 * red} />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#000" opacity={black} />
    </g>
  );
};
