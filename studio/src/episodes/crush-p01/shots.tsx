import React from 'react';
import {
  LightVeil,
  Hero, Pose, basePose, poseAt, faceAt, kf, clamp, easeOut, rnd, camT, LOOKS, LEG_LEN, HEAD, joints, toWorld, reachAngle, walkPose,
  Grocery, GroceryAisle, GROCERY, aisleTop, stand, Tabletop, Schematic, SCH, SchLabel, CountUp, DrawOn,
  Cookie, Foreground, Sparkle, DizzyStars, TitleCard, Glow, ShotProps, FONT,
} from '../../engine';

// "What if your crush said, eat an entire grocery store and I'll marry you?" One-minute demo: the dare, the
// aisles, the stomach fact, the manager, the sister, the cliffhanger. New set: Grocery. New look: crush.

const PIP = LOOKS.pipHood;
const CRUSH = LOOKS.crush;
const SUIT = LOOKS.suit;
const SIS = LOOKS.sis;

const pipAt = (u: number) => stand(GROCERY, u, 0.4);
const crushAt = (u: number) => stand(GROCERY, u, 0.4);
const suitAt = (u: number) => stand(GROCERY, u, 0.4);

// ---------- local props (bunker precedent: props that live in shots.tsx only) ----------
const ChipBag: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={58} rx={52} ry={10} fill="#000" opacity={0.35} />
    <path d="M -44 -52 L 44 -52 L 38 52 L -38 52 Z" fill="#D9534F" stroke="#1A1622" strokeWidth={4} />
    <path d="M -44 -52 L 44 -52 L 40 -66 L -40 -66 Z" fill="#B93A36" stroke="#1A1622" strokeWidth={4} />
    <rect x={-30} y={-30} width={60} height={34} rx={6} fill="#F6EFE3" />
    <text x={0} y={-6} textAnchor="middle" fontFamily={FONT.ui} fontSize={17} fontWeight={700} fill="#D9534F">CHIPS</text>
    <path d="M -44 -52 L 44 -52" stroke="#FFB46A" strokeWidth={3} opacity={0.6} />
  </g>
);

const ChocBar: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-22} width={140} height={44} rx={8} fill="#5A3226" stroke="#1A1622" strokeWidth={4} />
    <rect x={-70} y={-22} width={140} height={14} rx={7} fill="#7A4632" />
    {[0, 1, 2, 3].map((i) => (
      <rect key={i} x={-58 + i * 32} y={-8} width={24} height={24} rx={4} fill="#8A5A3A" stroke="#3A2620" strokeWidth={2} />
    ))}
  </g>
);

const IceCreamTub: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={26} rx={46} ry={9} fill="#000" opacity={0.3} />
    <path d="M -42 -18 L 42 -18 L 36 26 L -36 26 Z" fill="#F2C9D8" stroke="#1A1622" strokeWidth={4} />
    <ellipse cx={0} cy={-18} rx={42} ry={10} fill="#F6EFE3" stroke="#1A1622" strokeWidth={4} />
    <ellipse cx={0} cy={-18} rx={30} ry={6} fill="#E8A8C0" />
    <text x={0} y={12} textAnchor="middle" fontFamily={FONT.ui} fontSize={15} fontWeight={700} fill="#8A4A5A">ICE CREAM</text>
  </g>
);

const CheeseWheel: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={40} rx={86} ry={16} fill="#000" opacity={0.35} />
    <ellipse cx={0} cy={0} rx={84} ry={52} fill="#E9C46A" stroke="#1A1622" strokeWidth={5} />
    <ellipse cx={0} cy={-8} rx={84} ry={44} fill="#F2D488" />
    <circle cx={-30} cy={-12} r={10} fill="#D9A83A" />
    <circle cx={24} cy={6} r={13} fill="#D9A83A" />
    <circle cx={40} cy={-22} r={8} fill="#D9A83A" />
    <circle cx={-6} cy={16} r={7} fill="#D9A83A" />
  </g>
);

const SodaBottle: React.FC<{ x: number; y: number; s?: number; color?: string; label?: string }> = ({ x, y, s = 1, color = '#8A2A2A', label = 'COLA' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={150} rx={52} ry={11} fill="#000" opacity={0.35} />
    <path d="M -34 -90 L -30 -140 Q -28 -158 0 -158 Q 28 -158 30 -140 L 34 -90 Q 44 -40 44 40 L 44 120 Q 44 150 0 150 Q -44 150 -44 120 L -44 40 Q -44 -40 -34 -90 Z" fill={color} stroke="#1A1622" strokeWidth={4} opacity={0.95} />
    <path d="M -34 -90 L -30 -140 Q -28 -158 0 -158 Q 28 -158 30 -140 L 34 -90" fill="none" stroke="#FFFFFF" strokeWidth={5} opacity={0.35} />
    <rect x={-14} y={-178} width={28} height={22} rx={5} fill="#E9C46A" stroke="#1A1622" strokeWidth={3} />
    <rect x={-46} y={-10} width={92} height={64} rx={6} fill="#F6EFE3" stroke="#1A1622" strokeWidth={3} />
    <text x={0} y={32} textAnchor="middle" fontFamily={FONT.ui} fontSize={22} fontWeight={700} fill={color}>{label}</text>
  </g>
);

/** The stomach on the schematic: outline draws on, then fills to `fill` (0..1 of the sac). */
const Stomach: React.FC<{ t: number; fill?: number; stretch?: number; id: string }> = ({ t, fill = 0, stretch = 1, id }) => {
  const d = 'M 640 330 C 780 310 860 390 840 490 C 820 590 720 650 640 610 C 580 575 580 490 620 440 C 640 415 630 370 640 330 Z';
  return (
    <g transform={`translate(960 540) scale(${stretch}) translate(-960 -540)`}>
      <defs>
        <clipPath id={id}>
          <path d={d} />
        </clipPath>
      </defs>
      <DrawOn d={d} t={t - 4} dur={28} color={SCH.live} width={10} />
      <g clipPath={`url(#${id})`}>
        <rect x={520} y={640 - 300 * fill} width={440} height={300 * fill} fill={SCH.live} opacity={0.45} style={{ transition: 'none' }} />
      </g>
      <path d="M 660 300 L 660 345" stroke={SCH.live} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

// ---------- S1: wide, the store: Crush points down the aisle, Pip beside her ----------
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const cs = crushAt(0.62);
  const ps = pipAt(0.38);
  const p0 = { ...basePose, x: cs.x, y: cs.y, scale: cs.scale, yaw: 0.4, look: 0.9 };
  const aim = reachAngle(p0, { x: 1250, y: 480 });
  const crush = poseAt(t, [
    { f: 0, p: { ...p0, armR: { a: 20, b: -10 }, armL: { a: 12, b: -8 } } },
    { f: 6, p: { armR: { a: aim, b: 0 }, handR: 'point', headTilt: 3 }, ease: easeOut },
  ]);
  const pip = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: -0.3, look: -0.6, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } },
    { f: 10, p: { armR: { a: 60, b: 20 } }, ease: easeOut },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 950]]), 560, kf(t, [[0, 1.0], [len, 1.04]]))}>
      <Grocery t={t + 40} id="g1" />
      <Hero look={CRUSH} pose={{ ...crush, ...faceAt(t, [[0, 'smug']]) }} rimId="rimR" shadow={0} />
      <Hero look={PIP} pose={{ ...pip, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle />
    </g>
  );
};

// ---------- S2: close-up: Crush, the dare ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.4 * (1 + 0.03 * clamp(t / len));
  const head = { x: 880, y: 660 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: -0.25, look: 0.8, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [10, 4]]), ...faceAt(t, [[0, 'smug'], [14, 'happy']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 60} id="g2" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={CRUSH} pose={pose} rimId="rimR" shadow={0} />
      {/* her pointing arm, drawn after her: sleeve from the right edge, mitten pointing left */}
      <g filter="url(#rimR)">
        <path d="M 1560 1080 Q 1420 900 1300 800" stroke={CRUSH.line} strokeWidth={118} fill="none" strokeLinecap="round" />
        <path d="M 1560 1080 Q 1420 900 1300 800" stroke={CRUSH.limb} strokeWidth={100} fill="none" strokeLinecap="round" />
        <g transform="translate(1280 780) rotate(-70) scale(4.4)">
          <rect x={-4} y={10} width={8} height={24} rx={4} fill={CRUSH.hand} stroke={CRUSH.line} strokeWidth={2.4} />
          <path d="M -11 -2 Q -14 14 -6 18 L 7 18 Q 14 14 11 -2 Z" fill={CRUSH.hand} stroke={CRUSH.line} strokeWidth={2.6} strokeLinejoin="round" />
          <ellipse cx={-10} cy={6} rx={4.5} ry={7} fill={CRUSH.hand} stroke={CRUSH.line} strokeWidth={2.4} />
        </g>
      </g>
    </g>
  );
};

// ---------- S3: two-shot: Pip laughs, Crush beside him, deadpan ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.36);
  const cs = crushAt(0.6);
  const pip = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: -0.2, look: 0.5, armL: { a: 20, b: 10 }, armR: { a: 20, b: 10 } } },
    { f: 8, p: { armL: { a: 120, b: 30 }, armR: { a: 120, b: 30 }, tilt: -4 }, ease: easeOut },
    { f: 14, p: { armL: { a: 100, b: 20 }, armR: { a: 100, b: 20 } } },
  ]);
  const crush = poseAt(t, [
    { f: 0, p: { x: cs.x, y: cs.y, scale: cs.scale, yaw: 0.3, look: -0.7, armL: { a: 12, b: -8 }, armR: { a: 12, b: -8 } } },
    { f: 20, p: { look: -1, headTilt: -3 } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 920], [len, 930]]), 600, kf(t, [[0, 1.7], [len, 1.76]]))}>
      <Grocery t={t + 90} id="g3" />
      <Hero look={CRUSH} pose={{ ...crush, ...faceAt(t, [[0, 'smug'], [22, 'neutral']]) }} rimId="rimR" shadow={0} />
      <Hero look={PIP} pose={{ ...pip, ...faceAt(t, [[0, 'happy']]) }} rimId="rimL" shadow={0} />
      <GroceryAisle />
    </g>
  );
};

// ---------- S4: the title, wide on the store at dusk ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.5);
  const pose = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: 0.62, yaw: 0, armL: { a: 20, b: 6 }, armR: { a: 20, b: 6 } } },
    { f: 18, p: {} },
    { f: 24, p: { armL: { a: 150, b: 10 }, armR: { a: 150, b: 10 } }, ease: easeOut },
  ]);
  return (
    <g transform={camT(960, kf(t, [[0, 520], [len, 545]]), kf(t, [[0, 1.0], [len, 1.07]]))}>
      <Grocery t={t} id="g4" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={0.6} />
      <GroceryAisle />
      <TitleCard t={t} lines={['WHAT IF YOUR CRUSH SAID', 'EAT A WHOLE STORE?']} accent="WHOLE" accentT={42} size={100} y={170} />
    </g>
  );
};

// ---------- S5: wide, the rules: shelves stretch away ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.3);
  const cs = crushAt(0.44);
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 940]]), 560, kf(t, [[0, 0.95], [len, 1.0]]))}>
      <Grocery t={t + 130} id="g5" />
      <Hero look={CRUSH} pose={{ ...basePose, x: cs.x, y: cs.y, scale: cs.scale, yaw: 0.4, look: 0.9, armL: { a: 12, b: -8 }, armR: { a: 60, b: 0 }, handR: 'point', ...faceAt(t, [[0, 'smug']]) }} rimId="rimR" shadow={0} />
      <Hero look={PIP} pose={{ ...basePose, x: ps.x, y: ps.y, scale: ps.scale, yaw: -0.3, look: -0.6, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle />
    </g>
  );
};

// ---------- S6: insert, the freezer cases ----------
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(kf(t, [[0, 1300], [len, 1290]]), kf(t, [[0, 540], [len, 550]]), kf(t, [[0, 2.15], [len, 2.2]]))}>
    <Grocery t={t + 160} id="g6" />
    <Sparkle x={1180} y={600} t={t - 10} s={1.1} />
    <Sparkle x={1420} y={620} t={t - 22} s={0.8} />
  </g>
);

// ---------- S7: close-up: Pip, determined ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.6 * (1 + 0.03 * clamp(t / len));
  const head = { x: 960, y: 700 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: 0.12, look: 0.1, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [12, -4], [24, 2]]), ...faceAt(t, [[0, 'neutral'], [10, 'cool']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 190} id="g7" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={PIP} pose={pose} rimId="rimR" shadow={0} />
    </g>
  );
};

// ---------- S8: medium, aisle one: Pip grabs the chips ----------
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.48);
  const bag = aisleTop(0.56, 0.5);
  const p0 = { ...basePose, x: ps.x, y: ps.y, scale: ps.scale, yaw: 0.35, look: 0.8 };
  const aim = reachAngle(p0, { x: bag.x, y: bag.y - 40 });
  const pose = poseAt(t, [
    { f: 0, p: { ...p0, armL: { a: 14, b: -6 }, armR: { a: 20, b: -10 } } },
    { f: 5, p: { armR: { a: aim, b: -4 } }, ease: easeOut },
    { f: 9, p: { armR: { a: aim + 3, b: 0 } } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 950], [len, 960]]), 600, kf(t, [[0, 1.8], [len, 1.86]]))}>
      <Grocery t={t + 220} id="g8" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle />
      <ChipBag x={bag.x} y={bag.y - 30} s={0.8} rot={-4} />
    </g>
  );
};

// ---------- S9: macro insert, the chips: a bag on the counter, his mitten reaching in ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const hand = { x: kf(t, [[0, 1300], [7, 1225], [11, 1210], [15, 1250]]), y: kf(t, [[0, 60], [7, 128], [11, 140], [15, 112]]) };
  return (
    <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.06]]))}>
      <Tabletop edge={900} wood="#A89C8A" grain="#968A78" lip="#8E8474" kind="stone" floor="#2C2A30" floorLines="#232127" />
      <LightVeil id="s9veil" lights={[[930, 430, 760]]} o={0.55} />
      <Glow x={930} y={400} r={620} o={0.35} />
      <ChipBag x={930} y={520} s={2.4} rot={-6} />
      {[[760, 640], [1120, 660], [980, 720]].map(([x, y], i) => (
        <path key={i} d={`M ${x} ${y} L ${x + 34} ${y - 8} L ${x + 44} ${y + 22} Z`} fill="#E9C46A" stroke="#1A1622" strokeWidth={3} />
      ))}
      {/* Pip's arm comes in from the top right, reaching for the bag */}
      <g filter="url(#rimR)">
        <path d={`M ${hand.x + 40} ${hand.y - 40} Q ${hand.x + 160} ${hand.y - 220} ${hand.x + 380} -360`} stroke={PIP.line} strokeWidth={118} fill="none" strokeLinecap="round" />
        <path d={`M ${hand.x + 40} ${hand.y - 40} Q ${hand.x + 160} ${hand.y - 220} ${hand.x + 380} -360`} stroke={PIP.limb} strokeWidth={100} fill="none" strokeLinecap="round" />
        <g transform={`translate(${hand.x} ${hand.y}) rotate(40) scale(4.6)`}>
          <rect x={-4} y={10} width={8} height={24} rx={4} fill={PIP.hand} stroke={PIP.line} strokeWidth={2.4} />
          <path d="M -11 -2 Q -14 14 -6 18 L 7 18 Q 14 14 11 -2 Z" fill={PIP.hand} stroke={PIP.line} strokeWidth={2.6} strokeLinejoin="round" />
          <ellipse cx={-10} cy={6} rx={4.5} ry={7} fill={PIP.hand} stroke={PIP.line} strokeWidth={2.4} />
        </g>
      </g>
    </g>
  );
};

// ---------- S10: medium, aisle two: Pip holds up the chocolate ----------
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.5);
  const pose = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: -0.3, look: -0.5, armL: { a: 14, b: -6 }, armR: { a: 30, b: 20 } } },
    { f: 6, p: { armR: { a: 150, b: 10 }, headTilt: -4 }, ease: easeOut },
    { f: 10, p: { armR: { a: 142, b: 14 } } },
  ]);
  const j = joints(pose);
  const h = toWorld(pose, j.armR.end);
  return (
    <g transform={camT(kf(t, [[0, 950], [len, 960]]), 600, kf(t, [[0, 1.8], [len, 1.86]]))}>
      <Grocery t={t + 250} id="g10" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle />
      <ChocBar x={h.x + 10} y={h.y + 20} s={0.9} rot={-14} />
    </g>
  );
};

// ---------- S11: close-up: Pip blissful, eyes shut, chocolate ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.8 * (1 + 0.03 * clamp(t / len));
  const head = { x: 960, y: 700 };
  const face = faceAt(t, [[0, 'happy']]);
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: 0.1, look: 0.2, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, expr: face.expr, blink: kf(t, [[0, 0], [8, 0.85], [20, 0.85], [26, 0]]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 280} id="g11" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={PIP} pose={pose} rimId="rimR" shadow={0} />
      <Sparkle x={1240} y={480} t={t - 8} s={1.2} />
    </g>
  );
};

// ---------- S12: medium, aisle three: Pip at the open freezer, tub in hand ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.5);
  const pose = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: 0.3, look: 0.7, armL: { a: 14, b: -6 }, armR: { a: 40, b: 20 } } },
    { f: 8, p: { armR: { a: 110, b: 40 }, headTilt: 4 }, ease: easeOut },
  ]);
  const j = joints(pose);
  const h = toWorld(pose, j.armR.end);
  return (
    <g transform={camT(kf(t, [[0, 950], [len, 960]]), 600, kf(t, [[0, 1.8], [len, 1.86]]))}>
      <Grocery t={t + 310} id="g12" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'happy'], [14, 'neutral']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle freezer />
      <IceCreamTub x={h.x + 8} y={h.y + 14} s={0.9} />
    </g>
  );
};

// ---------- S13: close-up: Pip winces, brain freeze ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.8 * (1 + 0.03 * clamp(t / len));
  const head = { x: 960, y: 700 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: -0.1, look: -0.2, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [8, -8], [18, -4]]), ...faceAt(t, [[0, 'oops'], [8, 'worried']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 340} id="g13" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={PIP} pose={pose} rimId="rimR" shadow={0} />
      <DizzyStars x={head.x} y={head.y - 260} t={t - 6} />
    </g>
  );
};

// ---------- S14: medium, aisle four: Pip frozen mid-chew in the cheese aisle ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.46);
  const wheel = aisleTop(0.62, 0.5);
  const pose = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: 0.35, look: 0.8, armL: { a: 14, b: -6 }, armR: { a: 50, b: 30 } } },
    { f: 10, p: { armR: { a: 30, b: 10 }, tilt: 2 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 950], [len, 940]]), 600, kf(t, [[0, 1.75], [len, 1.82]]))}>
      <Grocery t={t + 370} id="g14" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [12, 'shock']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle />
      <CheeseWheel x={wheel.x} y={wheel.y - 60} s={0.85} />
    </g>
  );
};

// ---------- S15: close-up: Pip staring at the cheese ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 4.2 * (1 + 0.02 * clamp(t / len));
  const head = { x: 960, y: 700 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: 0, look: 0, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, ...faceAt(t, [[0, 'shock']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 400} id="g15" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={PIP} pose={pose} rimId="rimR" shadow={0} />
    </g>
  );
};

// ---------- S16: over-shoulder: Crush filming Pip on her phone ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.34);
  const pose = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: -0.25, look: -0.6, armL: { a: 14, b: -6 }, armR: { a: 40, b: 30 } } },
    { f: 12, p: { armR: { a: 60, b: 20 } }, ease: easeOut },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 900], [len, 910]]), 600, kf(t, [[0, 1.65], [len, 1.7]]))}>
      <Grocery t={t + 430} id="g16" />
      <Hero look={PIP} pose={{ ...pose, ...faceAt(t, [[0, 'oops']]) }} rimId="rimL" shadow={0} />
      <GroceryAisle />
      {/* Crush, big in the right foreground, phone glowing: light fill + a warm rim so she reads on the dark set.
          Her head sits around screen x 1600: world x ~1290 at this camera, so the shape stays in frame. */}
      <Foreground blur={10}>
        <path d="M 1050 1080 Q 1100 760 1190 660 Q 1280 580 1380 640 Q 1460 700 1480 1080 Z" fill="#3A2C46" />
        <circle cx={1290} cy={560} r={110} fill="#3A2C46" />
        <path d="M 1200 520 Q 1230 420 1310 420 Q 1390 420 1410 520 Q 1390 470 1310 470 Q 1230 470 1200 520 Z" fill="#241A2E" />
        <path d="M 1190 500 Q 1210 400 1300 395" stroke="#FFB46A" strokeWidth={6} fill="none" opacity={0.5} />
        <rect x={1150} y={700} width={170} height={280} rx={18} fill="#121019" stroke="#3A3446" strokeWidth={6} transform="rotate(-8 1235 840)" />
        <rect x={1170} y={724} width={130} height={216} rx={10} fill="#BFE8FF" opacity={0.95} transform="rotate(-8 1235 840)" />
        <circle cx={1235} cy={810} r={38} fill="#7A4A6E" opacity={0.85} transform="rotate(-8 1235 840)" />
      </Foreground>
    </g>
  );
};

// ---------- S17: schematic: the stomach draws on, 1 litre fills in ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.04]])}) translate(-960 -540)`}>
    <Schematic t={t} id="sch17" />
    <SchLabel x={960} y={150} t={t - 2} text="YOUR STOMACH" size={56} />
    <Stomach t={t} fill={0.25 * clamp((t - 34) / 24)} id="st17" />
    <SchLabel x={960} y={760} t={t - 52} text="1 LITRE, AFTER A NORMAL MEAL" size={44} />
    <SchLabel x={960} y={830} t={t - 60} text="ABOUT A QUART" size={34} color={SCH.dim} />
  </g>
);

// ---------- S18: schematic: stretch it to the limit, the count-up runs 1 to 4 litres ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={`translate(960 540) scale(${kf(t, [[0, 1], [len, 1.04]])}) translate(-960 -540)`}>
    <Schematic t={t + 40} id="sch18" />
    <SchLabel x={960} y={150} t={t - 2} text="STRETCHED TO THE LIMIT" size={56} />
    <Stomach t={t} fill={0.25 + 0.75 * clamp((t - 6) / 36)} stretch={1 + 0.12 * clamp((t - 6) / 36)} id="st18" />
    <CountUp x={960} y={800} t={t - 6} to={4} dur={36} size={120} />
    <SchLabel x={960} y={890} t={t - 10} text="LITRES, MAXIMUM" size={40} color={SCH.dim} />
  </g>
);

// ---------- S19: macro insert: two big soda bottles on the shelf ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.06]]))}>
    <Tabletop edge={900} wood="#A89C8A" grain="#968A78" lip="#8E8474" kind="stone" floor="#2C2A30" floorLines="#232127" />
    <LightVeil id="s19veil" lights={[[930, 430, 760]]} o={0.55} />
    <Glow x={930} y={400} r={620} o={0.35} />
    <SodaBottle x={820} y={420} s={1.5} color="#8A2A2A" label="COLA" />
    <SodaBottle x={1120} y={420} s={1.5} color="#D97A2A" label="ORANGE" />
    <Sparkle x={1060} y={300} t={t - 14} s={1.1} />
  </g>
);

// ---------- S20: wide, endless shelves: the 33,000 tag pops on ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const pop = (d: number) => {
    const k = clamp((t - d) / 9);
    return k <= 0 ? 0 : 1 + 0.25 * Math.sin(k * Math.PI) * (1 - k) + 0.0 * k;
  };
  const s = pop(28);
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 940]]), 560, kf(t, [[0, 0.95], [len, 1.02]]))}>
      <Grocery t={t + 460} id="g20" veil={0.36} />
      <GroceryAisle />
      {s > 0 ? (
        <g transform={`translate(960 300) scale(${s})`}>
          <rect x={-210} y={-52} width={420} height={104} rx={14} fill="#121019" stroke="#E9C46A" strokeWidth={4} />
          <text x={0} y={16} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={700} fill="#F6EFE3">33,000 ITEMS</text>
        </g>
      ) : null}
    </g>
  );
};

// ---------- S21: medium, the manager watches from the end of the aisle ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const ss = suitAt(0.68);
  return (
    <g transform={camT(kf(t, [[0, 1050], [len, 1040]]), 600, kf(t, [[0, 1.8], [len, 1.86]]))}>
      <Grocery t={t + 490} id="g21" />
      <Hero look={SUIT} pose={{ ...basePose, x: ss.x, y: ss.y, scale: ss.scale, yaw: -0.4, look: -0.9, armL: { a: 30, b: 30 }, armR: { a: 30, b: 30 }, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimL" shadow={0} />
      <GroceryAisle />
    </g>
  );
};

// ---------- S22: close-up, the manager, unimpressed ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.6 * (1 + 0.03 * clamp(t / len));
  const head = { x: 960, y: 700 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: -0.15, look: -0.6, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [14, -3]]), ...faceAt(t, [[0, 'neutral']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 520} id="g22" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={SUIT} pose={pose} rimId="rimL" shadow={0} />
    </g>
  );
};

// ---------- S23: low angle, the manager walks toward them, slowly ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const ss = suitAt(0.6);
  const x = kf(t, [[0, ss.x + 180], [len, ss.x - 60]]);
  const pose = walkPose(x, t * 0.6, ss.y, ss.scale * 1.15, { yaw: -0.3, look: -0.8 }, -1);
  return (
    <g transform={camT(kf(t, [[0, 1000], [len, 980]]), 640, kf(t, [[0, 1.5], [len, 1.6]]))}>
      <Grocery t={t + 550} id="g23" />
      <Hero look={SUIT} pose={{ ...pose, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimL" shadow={0} />
      <GroceryAisle />
    </g>
  );
};

// ---------- S24: two-shot, little sister tugs Pip's sleeve ----------
// No aisle in this shot: the sister is small, and the aisle hid her whole head. Both stand in the open floor,
// framed waist-up, so the tug reads.
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.38);
  const ss = stand(GROCERY, 0.56, 0.4);
  const sisScale = ss.scale * 0.7;
  const sisY = ss.y + LEG_LEN * ss.scale - LEG_LEN * sisScale;
  const p0 = { ...basePose, x: ss.x, y: sisY, scale: sisScale, yaw: -0.35, look: -0.8 };
  const aim = reachAngle(p0, { x: ps.x + 60, y: ps.y + 40 });
  const sis = poseAt(t, [
    { f: 0, p: { ...p0, armL: { a: 14, b: -6 }, armR: { a: 20, b: -10 } } },
    { f: 8, p: { armR: { a: aim, b: -4 } }, ease: easeOut },
    { f: 14, p: { armR: { a: aim + 6, b: 0 } } },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 920], [len, 930]]), 560, kf(t, [[0, 1.85], [len, 1.9]]))}>
      <Grocery t={t + 580} id="g24" />
      <Hero look={SIS} pose={{ ...sis, ...faceAt(t, [[0, 'worried']]) }} rimId="rimR" shadow={0} />
      <Hero look={PIP} pose={{ ...basePose, x: ps.x, y: ps.y, scale: ps.scale, yaw: 0.3, look: 0.7, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, ...faceAt(t, [[0, 'neutral'], [20, 'oops']]) }} rimId="rimL" shadow={0} />
    </g>
  );
};

// ---------- S25: close-up, sister, worried ----------
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.2 * (1 + 0.03 * clamp(t / len));
  const head = { x: 960, y: 720 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: 0.15, look: 0.4, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [10, 5]]), ...faceAt(t, [[0, 'worried']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 610} id="g25" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={SIS} pose={pose} rimId="rimR" shadow={0} />
    </g>
  );
};

// ---------- S26: close-up, Crush smiles: one bite at a time ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.4 * (1 + 0.03 * clamp(t / len));
  const head = { x: 960, y: 680 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: -0.2, look: 0.6, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [12, 4]]), ...faceAt(t, [[0, 'happy']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 640} id="g26" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={CRUSH} pose={pose} rimId="rimR" shadow={0} />
      <Sparkle x={1220} y={480} t={t - 10} s={1.0} />
    </g>
  );
};

// ---------- S27: medium, Pip looks at Crush, then at the shelves ----------
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const ps = pipAt(0.42);
  const cs = crushAt(0.64);
  const pip = poseAt(t, [
    { f: 0, p: { x: ps.x, y: ps.y, scale: ps.scale, yaw: 0.4, look: 0.9, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } },
    { f: 30, p: { yaw: -0.4, look: -0.9, headTilt: -3 }, ease: easeOut },
  ]);
  return (
    <g transform={camT(kf(t, [[0, 940], [len, 930]]), 600, kf(t, [[0, 1.7], [len, 1.76]]))}>
      <Grocery t={t + 670} id="g27" />
      <Hero look={CRUSH} pose={{ ...basePose, x: cs.x, y: cs.y, scale: cs.scale, yaw: -0.3, look: -0.8, armL: { a: 12, b: -8 }, armR: { a: 12, b: -8 }, ...faceAt(t, [[0, 'smug']]) }} rimId="rimL" shadow={0} />
      <Hero look={PIP} pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [34, 'worried']]) }} rimId="rimR" shadow={0} />
      <GroceryAisle />
    </g>
  );
};

// ---------- S28: close-up, Pip to camera: would you even try? ----------
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const sc = 3.8 * (1 + 0.04 * clamp(t / len));
  const head = { x: 960, y: 700 };
  const pose: Pose = { ...basePose, x: head.x, y: head.y - HEAD.y * sc, scale: sc, yaw: 0, look: 0, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [20, 3]]), ...faceAt(t, [[0, 'smug'], [30, 'happy']]) };
  return (
    <g>
      <g filter="url(#blur16)">
        <g transform="translate(-600 -560) scale(2)">
          <Grocery t={t + 700} id="g28" />
        </g>
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill="#07040C" opacity={0.22} />
      <Hero look={PIP} pose={pose} rimId="rimR" shadow={0} />
    </g>
  );
};
