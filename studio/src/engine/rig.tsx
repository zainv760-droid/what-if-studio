import React from 'react';
import { lerp, easeInOut } from './anim';

// The cast, drawn entirely in code: one rig, and a costume (a Look) per character. Every character is built
// once here, so they look identical in every shot: that's the "drawn, not guessed" point. Original
// characters only: never a channel's own hero or anything that resembles a famous cartoon character.

export const C = {
  skin: '#F6EFE3',
  skinShade: '#E2D3BE',
  ink: '#1D2033',
  jacket: '#F2B33D',
  jacketShade: '#D4922A',
  shoe: '#2FB7A6',
  orange: '#FF8A3D',
  limb: '#EFE2CC',
};

/** A costume for the rig: the same body and animation, different colours and one optional extra piece. */
export type Look = {
  skin: string;
  skinShade: string;
  hand: string;
  jacket: string;
  jacketShade: string;
  accent: string;
  limb: string;
  line: string;
  shoe: string;
  face: string;
  hair: string;
  extra?: 'hood' | 'curls' | 'bunches' | 'bob' | 'suit' | 'long' | 'beard' | 'survivron';
};
export type CastName = 'pip' | 'pipHood' | 'pipInk' | 'mo' | 'sis' | 'mom' | 'suit' | 'pipLong' | 'jake' | 'jakeLong' | 'crush' | 'survivron';
export const LOOKS: Record<CastName, Look> = {
  // A: Pip as built
  pip: { skin: C.skin, skinShade: C.skinShade, hand: C.skin, jacket: C.jacket, jacketShade: C.jacketShade, accent: C.jacketShade, limb: C.limb, line: C.ink, shoe: C.shoe, face: C.ink, hair: C.ink },
  // B: Pip in a dark hoodie with mustard drawstrings: the body goes dark and catches the rim light, the head stays the brightest thing
  pipHood: { skin: C.skin, skinShade: C.skinShade, hand: C.skin, jacket: '#2E2B3D', jacketShade: '#24212F', accent: C.jacket, limb: '#2E2B3D', line: '#121019', shoe: C.shoe, face: C.ink, hair: C.ink, extra: 'hood' },
  // C: a dark head with light features, the genre's high-contrast convention, in Pip's mustard
  pipInk: { skin: '#26232F', skinShade: '#1C1A24', hand: '#26232F', jacket: C.jacket, jacketShade: C.jacketShade, accent: C.jacketShade, limb: '#26232F', line: '#121019', shoe: C.shoe, face: '#F6EFE3', hair: '#26232F' },
  // Mo, Pip's friend: a second recurring character with his own costume (curly hair, headphones round his neck)
  mo: { skin: '#C98E68', skinShade: '#B07A58', hand: '#C98E68', jacket: '#5E6E46', jacketShade: '#4C5A38', accent: '#E9C46A', limb: '#3A3446', line: '#1A1622', shoe: '#D9534F', face: C.ink, hair: '#2A1C18', extra: 'curls' },
  // the formula's recurring cast (beats 5 and 6): Pip's little sister (draw her at about 0.7 of Pip's scale), his mum,
  // and the man in a suit who notices the power. All three are ours: plain shapes, no famous silhouettes.
  sis: { skin: C.skin, skinShade: C.skinShade, hand: C.skin, jacket: '#3E8C86', jacketShade: '#2F6E69', accent: '#F28C6A', limb: '#3A3446', line: '#14121C', shoe: '#F28C6A', face: C.ink, hair: '#3A2620', extra: 'bunches' },
  mom: { skin: C.skin, skinShade: C.skinShade, hand: C.skin, jacket: '#8A5A6A', jacketShade: '#704858', accent: '#E9C46A', limb: '#3A3446', line: '#14121C', shoe: '#5A4A6A', face: C.ink, hair: '#5A3226', extra: 'bob' },
  // Pip the morning after the switch (girl-for-a-day): the same dark hoodie and teal shoes, the hood down, long chestnut hair
  pipLong: { skin: C.skin, skinShade: C.skinShade, hand: C.skin, jacket: '#2E2B3D', jacketShade: '#24212F', accent: C.jacket, limb: '#2E2B3D', line: '#121019', shoe: C.shoe, face: C.ink, hair: '#7A4632', extra: 'long' },
  // the crush (crush-p01): long dark hair, a plum sweater; plain shapes, nobody famous
  crush: { skin: C.skin, skinShade: C.skinShade, hand: C.skin, jacket: '#7A4A6E', jacketShade: '#5E3856', accent: '#F2B33D', limb: '#3A3446', line: '#14121C', shoe: '#E9E6DF', face: C.ink, hair: '#2A1C18', extra: 'long' },
  // Jake (the "wake" long video): 25, short dark hair, a full beard, a slate-blue tee and grey joggers, white socks
  jake: { skin: '#E8C9A6', skinShade: '#D2AF8A', hand: '#E8C9A6', jacket: '#4A6A9A', jacketShade: '#3B5680', accent: '#F2B33D', limb: '#565C6B', line: '#141620', shoe: '#E9E6DF', face: C.ink, hair: '#3A2A22', extra: 'beard' },
  // Jake the morning after: the same tee, joggers and socks; long hair, no beard
  jakeLong: { skin: '#E8C9A6', skinShade: '#D2AF8A', hand: '#E8C9A6', jacket: '#4A6A9A', jacketShade: '#3B5680', accent: '#F2B33D', limb: '#565C6B', line: '#141620', shoe: '#E9E6DF', face: C.ink, hair: '#5A3A2A', extra: 'long' },
  // Survivron (owner-locked sheet): white face/hands, mustard raincoat + hood always up, brown boots, crow on the left shoulder
  survivron: { skin: '#FFFFFF', skinShade: '#EFEFEF', hand: '#FFFFFF', jacket: '#C99A2E', jacketShade: '#A97E1F', accent: '#E9B93A', limb: '#C99A2E', line: '#161616', shoe: '#7A4A2A', face: '#161616', hair: '#3A2A22', extra: 'survivron' },
  suit: { skin: '#D9C6AE', skinShade: '#C2AE96', hand: '#D9C6AE', jacket: '#2B2F3A', jacketShade: '#20232C', accent: '#A8323E', limb: '#2B2F3A', line: '#0E0F14', shoe: '#14151A', face: C.ink, hair: '#17141A', extra: 'suit' },
};

// ---------- the hero ----------
/** Mitten hands: open (a palm and a thumb) or pointing (a fist with the index finger out). */
export type HandKind = 'open' | 'point';
export type Expr = 'neutral' | 'happy' | 'smug' | 'shock' | 'worried' | 'oops' | 'cool' | 'dizzy' | 'tired' | 'angry' | 'scared' | 'shocked' | 'suspicious';
export type Limb = { a: number; b: number }; // a: upper segment angle, b: bend of the lower segment (degrees)
export type Pose = {
  x: number;
  y: number; // hip point
  scale: number;
  facing: 1 | -1;
  tilt: number; // torso lean around the hips, degrees, + leans screen-right
  spin: number; // whole-body rotation around the chest (tumbles)
  headTilt: number;
  armL: Limb;
  armR: Limb;
  legL: Limb;
  legR: Limb;
  expr: Expr;
  blink: number; // 0 open, 1 shut
  look: number; // -1..1 eye offset
  glasses: number; // 0..1
  yaw: number; // -1 profile facing screen-left, 0 front, 1 profile facing screen-right
  squash: number; // + squashes (landing), - stretches (jump), about the feet
  handL: HandKind;
  handR: HandKind;
  sway: number; // secondary motion: how far loose things (the hood's drawstrings) swing, degrees-ish
  glint?: number; // 0..1 the eyes light up in the power's colour (set it after poseAt: it isn't interpolated)
  glintColor?: string;
  back?: boolean; // survivron only: draw the back of the hood/coat (no face), for the sheet's BACK view
};

export const basePose: Pose = {
  x: 960,
  y: 700,
  scale: 1,
  facing: 1,
  tilt: 0,
  spin: 0,
  headTilt: 0,
  armL: { a: 10, b: -8 },
  armR: { a: 10, b: -8 },
  legL: { a: 5, b: 0 },
  legR: { a: -5, b: 0 },
  expr: 'neutral',
  blink: 0,
  look: 0,
  glasses: 0,
  yaw: 0,
  squash: 0,
  handL: 'open',
  handR: 'open',
  sway: 0,
  back: false,
};

type Key = { f: number; p: Partial<Pose>; ease?: (t: number) => number };

const mixLimb = (a: Limb, b: Limb, t: number): Limb => ({ a: lerp(a.a, b.a, t), b: lerp(a.b, b.b, t) });

/** Interpolates every numeric part of a pose between keys; the face swaps (never morphs) at its key. */
export const poseAt = (f: number, keys: Key[], from: Pose = basePose): Pose => {
  // resolve each key into a full pose, carrying values forward
  const full: { f: number; p: Pose; ease?: (t: number) => number }[] = [];
  let cur = from;
  for (const k of keys) {
    cur = { ...cur, ...k.p };
    full.push({ f: k.f, p: cur, ease: k.ease });
  }
  if (f <= full[0].f) return full[0].p;
  for (let i = 0; i < full.length - 1; i++) {
    const A = full[i];
    const B = full[i + 1];
    if (f <= B.f) {
      const t = (B.ease ?? easeInOut)((f - A.f) / Math.max(1e-6, B.f - A.f));
      return {
        x: lerp(A.p.x, B.p.x, t),
        y: lerp(A.p.y, B.p.y, t),
        scale: lerp(A.p.scale, B.p.scale, t),
        facing: t < 0.5 ? A.p.facing : B.p.facing,
        tilt: lerp(A.p.tilt, B.p.tilt, t),
        spin: lerp(A.p.spin, B.p.spin, t),
        headTilt: lerp(A.p.headTilt, B.p.headTilt, t),
        armL: mixLimb(A.p.armL, B.p.armL, t),
        armR: mixLimb(A.p.armR, B.p.armR, t),
        legL: mixLimb(A.p.legL, B.p.legL, t),
        legR: mixLimb(A.p.legR, B.p.legR, t),
        expr: A.p.expr, // a face swaps when its own key lands, so hold the earlier one
        handL: A.p.handL,
        handR: A.p.handR,
        blink: lerp(A.p.blink, B.p.blink, t),
        look: lerp(A.p.look, B.p.look, t),
        glasses: lerp(A.p.glasses, B.p.glasses, t),
        yaw: lerp(A.p.yaw, B.p.yaw, t),
        squash: lerp(A.p.squash, B.p.squash, t),
        sway: lerp(A.p.sway, B.p.sway, t),
        back: t < 0.5 ? A.p.back : B.p.back,
      };
    }
  }
  return full[full.length - 1].p;
};

// body measurements (local space: hips at 0,0, y down)
const UPPER_ARM = 62;
const FORE_ARM = 58;
const THIGH = 72;
const SHIN = 68;
const SHOULDER = { x: 42, y: -108 };
const HIP = { x: 17, y: 0 };
export const HEAD = { x: 0, y: -176, r: 62 };
export const LEG_LEN = THIGH + SHIN;

const rad = (d: number) => (d * Math.PI) / 180;
type P = { x: number; y: number };
const rot = (p: P, deg: number, c: P = { x: 0, y: 0 }): P => {
  const r = rad(deg);
  const dx = p.x - c.x;
  const dy = p.y - c.y;
  return { x: c.x + dx * Math.cos(r) - dy * Math.sin(r), y: c.y + dx * Math.sin(r) + dy * Math.cos(r) };
};

/** Joint positions in local space (before the hip translate/scale), so scenes can attach props to hands. */
export const joints = (pose: Pose) => {
  const side = (s: 1 | -1, limb: Limb, root: P, l1: number, l2: number, isLeg: boolean) => {
    // arms swing outward (away from the body) on their own side; legs swing forward in the facing direction
    const dir = isLeg ? pose.facing : s;
    const d1 = { x: dir * Math.sin(rad(limb.a)), y: Math.cos(rad(limb.a)) };
    const mid = { x: root.x + d1.x * l1, y: root.y + d1.y * l1 };
    const a2 = limb.a + limb.b;
    const d2 = { x: dir * Math.sin(rad(a2)), y: Math.cos(rad(a2)) };
    return { root, mid, end: { x: mid.x + d2.x * l2, y: mid.y + d2.y * l2 } };
  };
  const torsoRot = (p: P) => rot(p, pose.tilt);
  const sp = limbSpread(pose.yaw);
  const shL = { x: -SHOULDER.x * sp + pose.yaw * 6, y: SHOULDER.y };
  const shR = { x: SHOULDER.x * sp + pose.yaw * 6, y: SHOULDER.y };
  const armL = side(-1, pose.armL, shL, UPPER_ARM, FORE_ARM, false);
  const armR = side(1, pose.armR, shR, UPPER_ARM, FORE_ARM, false);
  const legL = side(-1, pose.legL, { x: -HIP.x * sp, y: 0 }, THIGH, SHIN, true);
  const legR = side(1, pose.legR, { x: HIP.x * sp, y: 0 }, THIGH, SHIN, true);
  const r = (o: { root: P; mid: P; end: P }) => ({ root: torsoRot(o.root), mid: torsoRot(o.mid), end: torsoRot(o.end) });
  return { armL: r(armL), armR: r(armR), legL, legR, head: torsoRot(HEAD) };
};

/** How wide the body reads as it turns: full width face-on, about 60% in profile. */
export const turnWidth = (yaw: number) => 1 - 0.4 * Math.min(1, Math.abs(yaw));
/** Shoulders and hips close up as he turns, so in profile the limbs overlap the body. */
export const limbSpread = (yaw: number) => 1 - 0.85 * Math.min(1, Math.abs(yaw));

/** Face swaps happen through a blink: two frames shut either side of each change, as in the genre. */
export const faceAt = (f: number, keys: [number, Expr][]): { expr: Expr; blink: number } => {
  let expr = keys[0][1];
  let blink = 0;
  for (let i = 0; i < keys.length; i++) {
    const [k, e] = keys[i];
    if (f >= k) expr = e;
    if (i > 0 && f >= k - 2 && f < k + 1) blink = 1;
  }
  return { expr, blink };
};

/** A local point to world space, for attaching props (the mug in Pip's hand). */
export const toWorld = (pose: Pose, p: P): P => {
  const spun = rot(p, pose.spin, { x: 0, y: -90 });
  return { x: pose.x + spun.x * pose.scale, y: pose.y + spun.y * pose.scale };
};

/** Straight-arm reach: the right arm angle (local) that points the hand at a world target. */
export const reachAngle = (pose: Pose, target: P) => {
  const sh = toWorld(pose, rot({ x: SHOULDER.x * limbSpread(pose.yaw) + pose.yaw * 6, y: SHOULDER.y }, pose.tilt));
  const world = (Math.atan2(target.x - sh.x, target.y - sh.y) * 180) / Math.PI; // 0 = straight down
  return world - pose.tilt;
};

const Face: React.FC<{ expr: Expr; blink: number; look: number; glasses: number; yaw?: number; ink?: string; glint?: number; glintColor?: string; tongue?: boolean }> = ({ expr, blink, look, glasses, yaw = 0, ink = C.ink, glint = 0, glintColor = '#8FF0FF', tongue = false }) => {
  const ex = look * 7;
  const ay = Math.min(1, Math.abs(yaw));
  const farHidden = ay > 0.72;
  const farSide = yaw > 0 ? -1 : 1; // facing screen-right hides the screen-left eye
  const eyeY = HEAD.y - 4;
  // heavy lids: half shut when smug or cool, more than half when tired (with dark rings under the eyes)
  const lid = expr === 'smug' || expr === 'cool' ? 0.45 : expr === 'tired' ? 0.58 : expr === 'suspicious' ? 0.5 : 0;
  const open = Math.max(0.08, 1 - Math.max(blink, lid));
  const eye = (cx: number) => {
    if (farHidden && Math.sign(cx) === farSide) return null;
    if (expr === 'happy') return <path d={`M ${cx - 10} ${eyeY + 3} Q ${cx} ${eyeY - 9} ${cx + 10} ${eyeY + 3}`} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" />;
    if (expr === 'oops') return <path d={`M ${cx - 9} ${eyeY - 6} L ${cx + 4} ${eyeY} L ${cx - 9} ${eyeY + 6}`} transform={cx > 0 ? `translate(${2 * cx},0) scale(-1,1)` : undefined} stroke={ink} strokeWidth={6} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
    if (expr === 'dizzy') return <g stroke={ink} strokeWidth={5} strokeLinecap="round"><path d={`M ${cx - 7} ${eyeY - 7} L ${cx + 7} ${eyeY + 7} M ${cx + 7} ${eyeY - 7} L ${cx - 7} ${eyeY + 7}`} /></g>;
    // shut (a blink's middle frame, or asleep): the closed lid's curve, with the tired rings kept
    if (blink >= 0.95)
      return (
        <g>
          <path d={`M ${cx - 12} ${eyeY + 1} Q ${cx} ${eyeY + 8} ${cx + 12} ${eyeY + 1}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />
          {expr === 'tired' ? <path d={`M ${cx - 12} ${eyeY + 15} Q ${cx} ${eyeY + 22} ${cx + 12} ${eyeY + 15}`} stroke="#8C7AA6" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.85} /> : null}
        </g>
      );
    const big = expr === 'shock' || expr === 'shocked' || expr === 'scared';
    const rx = expr === 'shocked' ? 12 : big ? 10 : 7;
    const ry = (expr === 'shocked' ? 14 : big ? 12 : 10) * open;
    return (
      <g>
        <ellipse cx={cx + ex} cy={eyeY + (lid ? 3 : 0)} rx={rx} ry={ry} fill={ink} />
        {big && open > 0.5 ? <circle cx={cx + ex + 3.5} cy={eyeY - 4} r={3.4} fill="#fff" /> : null}
        {lid ? <path d={expr === 'tired' ? `M ${cx - 13} ${eyeY - 1} Q ${cx} ${eyeY - 5} ${cx + 13} ${eyeY - 1}` : `M ${cx - 12} ${eyeY - 4} L ${cx + 12} ${eyeY - 2}`} stroke={ink} strokeWidth={4} strokeLinecap="round" fill="none" /> : null}
        {expr === 'tired' ? <path d={`M ${cx - 12} ${eyeY + 14} Q ${cx} ${eyeY + 21} ${cx + 12} ${eyeY + 14}`} stroke="#8C7AA6" strokeWidth={4.5} fill="none" strokeLinecap="round" opacity={0.85} /> : null}
      </g>
    );
  };
  const brows: Record<Expr, string> = {
    neutral: '',
    happy: '',
    smug: `M -34 ${eyeY - 22} L -12 ${eyeY - 20} M 12 ${eyeY - 26} L 34 ${eyeY - 30}`,
    shock: `M -32 ${eyeY - 28} Q -21 ${eyeY - 36} -10 ${eyeY - 29} M 10 ${eyeY - 29} Q 21 ${eyeY - 36} 32 ${eyeY - 28}`,
    worried: `M -32 ${eyeY - 18} L -12 ${eyeY - 26} M 12 ${eyeY - 26} L 32 ${eyeY - 18}`,
    oops: `M -32 ${eyeY - 20} L -12 ${eyeY - 16} M 12 ${eyeY - 16} L 32 ${eyeY - 20}`,
    cool: '',
    dizzy: '',
    tired: `M -33 ${eyeY - 17} Q -22 ${eyeY - 21} -11 ${eyeY - 19} M 11 ${eyeY - 19} Q 22 ${eyeY - 21} 33 ${eyeY - 17}`,
    angry: `M -36 ${eyeY - 30} L -9 ${eyeY - 14} M 9 ${eyeY - 14} L 36 ${eyeY - 30}`,
    scared: `M -34 ${eyeY - 20} L -10 ${eyeY - 30} M 10 ${eyeY - 30} L 34 ${eyeY - 20}`,
    shocked: `M -33 ${eyeY - 32} Q -21 ${eyeY - 42} -9 ${eyeY - 33} M 9 ${eyeY - 33} Q 21 ${eyeY - 42} 33 ${eyeY - 32}`,
    suspicious: `M -34 ${eyeY - 25} L -12 ${eyeY - 25} M 12 ${eyeY - 17} L 34 ${eyeY - 23}`,
  };
  const mY = HEAD.y + 28;
  const mouth: Record<Expr, React.ReactNode> = {
    neutral: <path d={`M -10 ${mY} Q 0 ${mY + 4} 10 ${mY}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
    happy: <path d={`M -18 ${mY - 4} Q 0 ${mY + 20} 18 ${mY - 4} Z`} fill={ink} />,
    smug: <path d={`M -12 ${mY + 2} Q 4 ${mY + 8} 16 ${mY - 6}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
    shock: <ellipse cx={0} cy={mY + 4} rx={10} ry={14} fill={ink} />,
    worried: <path d={`M -16 ${mY + 4} Q -8 ${mY - 4} 0 ${mY + 4} Q 8 ${mY + 12} 16 ${mY + 4}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
    oops: <g><rect x={-18} y={mY - 6} width={36} height={16} rx={6} fill={ink} /><path d={`M -14 ${mY + 2} L 14 ${mY + 2}`} stroke="#fff" strokeWidth={3} /></g>,
    cool: <path d={`M -12 ${mY + 2} Q 4 ${mY + 8} 16 ${mY - 6}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
    dizzy: <path d={`M -14 ${mY + 4} Q -7 ${mY - 4} 0 ${mY + 4} Q 7 ${mY + 12} 14 ${mY + 4}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
    tired: <path d={`M -11 ${mY + 4} Q 0 ${mY} 11 ${mY + 4}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
    angry: <path d={`M -14 ${mY + 8} Q 0 ${mY - 2} 14 ${mY + 8}`} stroke={ink} strokeWidth={5.5} fill="none" strokeLinecap="round" />,
    scared: <path d={`M -16 ${mY + 4} L -10 ${mY - 2} L -4 ${mY + 5} L 2 ${mY - 2} L 8 ${mY + 5} L 16 ${mY}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />,
    shocked: <g><ellipse cx={0} cy={mY + 6} rx={10} ry={16} fill={ink} /><ellipse cx={0} cy={mY + 15} rx={6} ry={5} fill="#F28C9A" /></g>,
    suspicious: <path d={`M -12 ${mY + 2} L 12 ${mY + 2}`} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" />,
  };
  return (
    <g transform={`translate(${yaw * 30} 0) scale(${1 - 0.28 * ay} 1)`}>
      {eye(-21)}
      {eye(21)}
      {brows[expr] ? <path d={brows[expr]} stroke={ink} strokeWidth={5} fill="none" strokeLinecap="round" /> : null}
      {expr === 'happy' && tongue ? (
        <g>
          <path d={`M -22 ${mY - 6} Q 0 ${mY + 30} 22 ${mY - 6} Z`} fill={ink} />
          <path d={`M -12 ${mY + 13} Q 0 ${mY + 24} 12 ${mY + 13} Q 0 ${mY + 18} -12 ${mY + 13} Z`} fill="#F28C9A" />
        </g>
      ) : (
        mouth[expr]
      )}
      {expr === 'shock' || expr === 'oops' ? <path d={`M 52 ${HEAD.y - 30} q 6 10 0 16 q -6 -6 0 -16 Z`} fill="#8FD3FF" /> : null}
      {expr === 'scared' ? <path d={`M -52 ${HEAD.y - 30} q 6 10 0 16 q -6 -6 0 -16 Z`} fill="#8FD3FF" /> : null}
      {/* a power lighting the eyes: a soft halo, a bright iris, a white catchlight (none while the lids are shut) */}
      {glint > 0.01 && blink < 0.95
        ? [-21, 21].map((cx) =>
            farHidden && Math.sign(cx) === farSide ? null : (
              <g key={`gl${cx}`} opacity={Math.min(1, glint)}>
                <circle cx={cx + ex} cy={eyeY} r={17} fill={glintColor} opacity={0.2} />
                <circle cx={cx + ex} cy={eyeY} r={12} fill={glintColor} opacity={0.28} />
                <ellipse cx={cx + ex} cy={eyeY + (lid ? 3 : 0)} rx={8} ry={Math.max(2, 11 * open)} fill={glintColor} />
                <circle cx={cx + ex + 2.5} cy={eyeY - 3} r={2.6} fill="#FFFFFF" />
              </g>
            ),
          )
        : null}
      {glasses > 0.01 ? (
        <g opacity={glasses} transform={`translate(0 ${(1 - glasses) * -60})`}>
          {/* classic shades: a full bar across, two big lenses, one bright glint so it reads at feed size */}
          <path d={`M -58 ${eyeY - 12} L 58 ${eyeY - 12}`} stroke={ink} strokeWidth={6} strokeLinecap="round" />
          <path d={`M -50 ${eyeY - 14} L -6 ${eyeY - 14} L -10 ${eyeY + 8} Q -28 ${eyeY + 18} -46 ${eyeY + 8} Z`} fill="#0D0F1C" stroke={ink} strokeWidth={3} />
          <path d={`M 6 ${eyeY - 14} L 50 ${eyeY - 14} L 46 ${eyeY + 8} Q 28 ${eyeY + 18} 10 ${eyeY + 8} Z`} fill="#0D0F1C" stroke={ink} strokeWidth={3} />
          <path d={`M -40 ${eyeY + 2} L -26 ${eyeY - 10} M 16 ${eyeY + 2} L 30 ${eyeY - 10}`} stroke="#ffffff" strokeWidth={4} strokeLinecap="round" opacity={0.85} />
        </g>
      ) : null}
    </g>
  );
};

export type CrowMood = 'neutral' | 'scared' | 'shocked' | 'happy' | 'suspicious';

/** Survivron's crow: a small black bird drawn at (x, y) in rig-local space, beak pointing +x unless flipped. */
export const Crow: React.FC<{ x: number; y: number; scale?: number; flip?: 1 | -1; mood?: CrowMood; t?: number }> = ({ x, y, scale = 1, flip = 1, mood = 'neutral', t = 0 }) => {
  const shiver = mood === 'scared' ? Math.sin(t * 1.7) * 1.6 : 0;
  const beak =
    mood === 'shocked' ? (
      <g stroke="#161616" strokeWidth={3.5} strokeLinejoin="round">
        <path d="M 30 -25 L 60 -18 L 30 -10 Z" fill="#E8862A" />
        <path d="M 30 -6 L 56 3 L 30 5 Z" fill="#E8862A" />
        <path d="M 33 -12 L 49 -10 L 35 -4 Z" fill="#3A1E16" stroke="none" />
      </g>
    ) : mood === 'scared' ? (
      <g stroke="#161616" strokeWidth={3.5} strokeLinejoin="round">
        <path d="M 31 -21 L 53 -16 L 31 -12 Z" fill="#E8862A" />
        <path d="M 31 -9 L 49 -5 L 31 -1 Z" fill="#E8862A" />
      </g>
    ) : mood === 'happy' ? (
      <g stroke="#161616" strokeWidth={3.5} strokeLinejoin="round">
        <path d="M 31 -20 L 55 -14 L 31 -8 Z" fill="#E8862A" />
        <path d="M 31 -6 Q 43 1 51 -4 Q 41 5 31 -1 Z" fill="#E8862A" />
      </g>
    ) : (
      <path d="M 31 -20 L 55 -13 L 31 -6 Z" fill="#E8862A" stroke="#161616" strokeWidth={3.5} strokeLinejoin="round" />
    );
  const eye =
    mood === 'happy' ? (
      <path d="M 18 -20 Q 24 -27 30 -20" stroke="#FFFFFF" strokeWidth={3.5} fill="none" strokeLinecap="round" />
    ) : mood === 'suspicious' ? (
      <g>
        <path d="M 17 -20 L 31 -20" stroke="#FFFFFF" strokeWidth={3.5} strokeLinecap="round" />
        <circle cx={28} cy={-19} r={2} fill="#FFFFFF" />
      </g>
    ) : (
      <g>
        <circle cx={24} cy={-20} r={mood === 'scared' ? 6.5 : 5} fill="#FFFFFF" />
        <circle cx={mood === 'shocked' ? 25 : 24} cy={-20} r={2.2} fill="#161616" />
      </g>
    );
  return (
    <g transform={`translate(${x + shiver} ${y}) scale(${flip * scale} ${scale})`}>
      <path d="M -24 10 L -40 22 L -34 6 L -42 -2 L -24 -2 Z" fill="#1E1E22" stroke="#161616" strokeWidth={3.5} strokeLinejoin="round" />
      {mood === 'scared' ? <path d="M -30 -20 L -22 -30 L -14 -21 L -4 -31 L 2 -20" fill="none" stroke="#161616" strokeWidth={3.5} strokeLinecap="round" strokeLinejoin="round" /> : null}
      <ellipse cx={0} cy={0} rx={30} ry={24} fill="#1E1E22" stroke="#161616" strokeWidth={4} />
      <ellipse cx={-4} cy={5} rx={18} ry={12} transform="rotate(-12 -4 5)" fill="#2C2C32" stroke="#161616" strokeWidth={3} />
      <path d="M -16 0 Q -4 6 8 2 M -14 8 Q -2 13 8 10" stroke="#45454E" strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <circle cx={18} cy={-16} r={17} fill="#1E1E22" stroke="#161616" strokeWidth={4} />
      {beak}
      {eye}
      <path d="M -7 22 L -9 33 M -14 33 L -4 33 M 8 22 L 10 33 M 5 33 L 15 33" stroke="#161616" strokeWidth={3} strokeLinecap="round" fill="none" />
      {mood === 'scared' ? (
        <g stroke="#161616" strokeWidth={3} strokeLinecap="round" fill="none" opacity={0.85}>
          <path d="M -42 -16 q -7 9 0 18 M 42 -30 q 7 8 0 16 M -38 18 q -6 7 0 14" />
        </g>
      ) : null}
    </g>
  );
};

export const Hero: React.FC<{ pose: Pose; shadow?: number; rimId?: string; look?: Look }> = ({ pose, shadow = 1, rimId = 'rimR', look = LOOKS.pipHood }) => {
  const j = joints(pose);
  const L = look;
  const isSurv = L.extra === 'survivron';
  const back = isSurv && !!pose.back;
  // limbs are light with a dark outline, so they read on the dark sets (navy limbs vanished on navy walls)
  const limb = (o: { root: P; mid: P; end: P }, w: number) => {
    const d = `M ${o.root.x} ${o.root.y} L ${o.mid.x} ${o.mid.y} L ${o.end.x} ${o.end.y}`;
    return (
      <g>
        <path d={d} stroke={L.line} strokeWidth={w + 7} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        <path d={d} stroke={L.limb} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    );
  };
  const shoe = (o: { root: P; mid: P; end: P }) => (
    <ellipse cx={o.end.x + pose.facing * 9} cy={o.end.y + 4} rx={22} ry={11} fill={L.shoe} stroke={L.line} strokeWidth={4} />
  );
  const thinLeg = (o: { root: P; mid: P; end: P }) => (
    <path d={`M ${o.root.x} ${o.root.y} L ${o.mid.x} ${o.mid.y} L ${o.end.x} ${o.end.y}`} stroke={L.line} strokeWidth={5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  );
  const boot = (o: { root: P; mid: P; end: P }, side: 1 | -1 = 1) => {
    const fx = o.end.x;
    const fy = o.end.y;
    const profile = Math.abs(pose.yaw) > 0.5;
    const toe = pose.facing * 30;
    const cx = fx + side * 10;
    return profile ? (
      <g>
        <path d={`M ${fx - 13} ${fy + 8} L ${fx - 13} ${fy - 25} Q ${fx - 13} ${fy - 36} ${fx + 1} ${fy - 36} L ${fx + 8} ${fy - 18} L ${fx + toe} ${fy - 5} Q ${fx + toe + 8} ${fy + 3} ${fx + toe} ${fy + 8} Z`} fill={L.shoe} stroke={L.line} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M ${fx - 13} ${fy + 2} L ${fx + toe} ${fy + 2}`} stroke="#5A3420" strokeWidth={4} strokeLinecap="round" />
      </g>
    ) : (
      <g>
        <path d={`M ${cx - 13} ${fy + 8} L ${cx - 13} ${fy - 24} Q ${cx - 13} ${fy - 35} ${cx} ${fy - 35} Q ${cx + 13} ${fy - 35} ${cx + 13} ${fy - 24} L ${cx + 13} ${fy + 8} Z`} fill={L.shoe} stroke={L.line} strokeWidth={4} strokeLinejoin="round" />
        <path d={`M ${cx - 13} ${fy + 2} L ${cx + 13} ${fy + 2}`} stroke="#5A3420" strokeWidth={4} strokeLinecap="round" />
      </g>
    );
  };
  // a mitten along the forearm: the palm, the thumb toward the body, two knuckle marks; or a pointing fist
  const hand = (o: { mid: P; end: P }, side: 1 | -1, kind: HandKind) => {
    const ang = (Math.atan2(o.end.x - o.mid.x, o.end.y - o.mid.y) * 180) / Math.PI;
    return (
      <g transform={`translate(${o.end.x} ${o.end.y}) rotate(${-ang})`}>
        {kind === 'point' ? (
          <g>
            <rect x={-4} y={10} width={8} height={24} rx={4} fill={L.hand} stroke={L.line} strokeWidth={3.5} />
            <path d="M -11 -2 Q -14 14 -6 18 L 7 18 Q 14 14 11 -2 Z" fill={L.hand} stroke={L.line} strokeWidth={4} strokeLinejoin="round" />
            <ellipse cx={side * 10} cy={6} rx={4.5} ry={7} fill={L.hand} stroke={L.line} strokeWidth={3.5} />
          </g>
        ) : (
          <g>
            <ellipse cx={side * 10} cy={3} rx={5.5} ry={9} transform={`rotate(${side * -28} ${side * 10} 3)`} fill={L.hand} stroke={L.line} strokeWidth={4} />
            <ellipse cx={0} cy={10} rx={11} ry={15} fill={L.hand} stroke={L.line} strokeWidth={4} />
            <path d="M -4 17 L -4 23 M 3 18 L 3 24" stroke={L.line} strokeWidth={2} opacity={0.45} strokeLinecap="round" />
          </g>
        )}
      </g>
    );
  };
  const kw = turnWidth(pose.yaw);
  const torso = isSurv ? (
    <g transform={`rotate(${pose.tilt}) translate(${pose.yaw * 6} 0) scale(${kw} 1)`}>
      <path d="M -54 -116 Q 0 -126 54 -116 L 76 8 Q 0 20 -76 8 Z" fill={L.jacket} stroke={L.line} strokeWidth={5} strokeLinejoin="round" />
      <path d="M 16 -118 Q 36 -116 54 -116 L 76 8 Q 48 16 18 12 Z" fill={L.jacketShade} opacity={0.45} />
      <path d="M -76 8 Q 0 20 76 8 L 72 -6 Q 0 6 -72 -6 Z" fill={L.jacketShade} opacity={0.3} />
      <path d="M -54 -104 Q -62 -40 -70 2 M 54 -104 Q 62 -40 70 2" stroke={L.jacketShade} strokeWidth={4} fill="none" opacity={0.55} />
      {back ? (
        <text x={0} y={-66} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={17} fontWeight={800} letterSpacing={1} fill={L.line}>SURVIVRON</text>
      ) : Math.abs(pose.yaw) < 0.6 ? (
        <g>
          <rect x={6} y={-86} width={52} height={17} rx={2} fill="#2A2418" stroke={L.line} strokeWidth={2.5} />
          <text x={32} y={-74} textAnchor="middle" fontFamily="Arial, sans-serif" fontSize={7.5} fontWeight={800} letterSpacing={0.4} fill="#E9B93A">SURVIVRON</text>
        </g>
      ) : null}
    </g>
  ) : (
    <g transform={`rotate(${pose.tilt}) translate(${pose.yaw * 6} 0) scale(${kw} 1)`}>
      <path d="M -46 -112 Q 0 -124 46 -112 L 40 2 Q 0 12 -40 2 Z" fill={L.jacket} stroke={L.line} strokeWidth={4} strokeLinejoin="round" />
      <path d="M 10 -116 Q 30 -114 46 -112 L 40 2 Q 26 8 12 9 Z" fill={L.jacketShade} opacity={0.55} />
      <path d="M 0 -112 L 0 4" stroke={L.jacketShade} strokeWidth={4} />
      {L.extra === 'suit' ? (
        // a white shirt in the V of the jacket and a tie in the accent colour
        <g>
          <path d="M -24 -116 L 0 -54 L 24 -116 Z" fill="#EDE8DE" />
          <path d="M -7 -112 L 7 -112 L 9 -100 L 5 -64 L 0 -56 L -5 -64 L -9 -100 Z" fill={L.accent} />
          <path d="M -26 -116 L 0 -54 M 26 -116 L 0 -54" stroke={L.line} strokeWidth={4} />
        </g>
      ) : (
        <path d="M -22 -118 Q 0 -100 22 -118" stroke={L.accent} strokeWidth={6} fill="none" strokeLinecap="round" />
      )}
    </g>
  );
  const head = (
    <g transform={`rotate(${pose.tilt}) rotate(${pose.headTilt} 0 ${HEAD.y + 40})`}>
      {L.extra === 'long' ? (
        // long hair falling past the shoulders, behind the head; it swings a little with sway
        <path
          transform={`translate(${-pose.yaw * 10} 0) rotate(${pose.sway * 0.4} 0 ${HEAD.y})`}
          d={`M -68 ${HEAD.y + 10} Q -82 ${HEAD.y - 78} 0 ${HEAD.y - 80} Q 82 ${HEAD.y - 78} 68 ${HEAD.y + 10} Q 76 ${HEAD.y + 70} 74 ${HEAD.y + 104} Q 50 ${HEAD.y + 116} 30 ${HEAD.y + 96} L -30 ${HEAD.y + 96} Q -50 ${HEAD.y + 116} -74 ${HEAD.y + 104} Q -76 ${HEAD.y + 70} -68 ${HEAD.y + 10} Z`}
          fill={L.hair}
          stroke={L.line}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ) : null}
      {isSurv ? (
        <path
          transform={`translate(${-pose.yaw * 8} 0)`}
          d={back ? `M -78 ${HEAD.y + 42} Q -88 ${HEAD.y - 78} 0 ${HEAD.y - 86} Q 88 ${HEAD.y - 78} 78 ${HEAD.y + 42} Q 40 ${HEAD.y + 58} 0 ${HEAD.y + 54} Q -40 ${HEAD.y + 58} -78 ${HEAD.y + 42} Z` : `M -76 ${HEAD.y + 28} Q -86 ${HEAD.y - 76} 0 ${HEAD.y - 84} Q 86 ${HEAD.y - 76} 76 ${HEAD.y + 28} Q 58 ${HEAD.y + 48} 0 ${HEAD.y + 44} Q -58 ${HEAD.y + 48} -76 ${HEAD.y + 28} Z`}
          fill={L.jacket}
          stroke={L.line}
          strokeWidth={5}
          strokeLinejoin="round"
        />
      ) : null}
      {back ? null : (
        <>
          <circle cx={HEAD.x} cy={HEAD.y} r={HEAD.r} fill={L.skin} stroke={L.line} strokeWidth={4} />
          <path d={`M ${HEAD.x + 14} ${HEAD.y + 58} A ${HEAD.r} ${HEAD.r} 0 0 0 ${HEAD.x + 60} ${HEAD.y + 14} A 70 70 0 0 1 ${HEAD.x + 14} ${HEAD.y + 58} Z`} fill={L.skinShade} />
          {isSurv ? <path d={`M 42 ${HEAD.y - 50} Q 64 ${HEAD.y} 42 ${HEAD.y + 50} Q 56 ${HEAD.y} 42 ${HEAD.y - 50} Z`} fill={L.jacketShade} opacity={0.38} /> : null}
        </>
      )}
      {L.extra === 'bunches' || L.extra === 'bob' || L.extra === 'suit' || L.extra === 'long' || L.extra === 'beard' || isSurv ? null : (
        <path transform={`translate(${-pose.yaw * 16} 0)`} d={`M -6 ${HEAD.y - 60} q 10 -26 30 -18 q -16 2 -14 16 q -8 -10 -16 2 Z`} fill={L.hair} />
      )}
      {L.extra === 'bunches' ? (
        // a fringe cap and two bunches tied with coral bands; the bunches swing a little with sway
        <g>
          {[-1, 1].map((sd) => (
            <g key={sd} transform={`rotate(${pose.sway * 0.5} ${sd * 58} ${HEAD.y - 30})`}>
              <circle cx={sd * 72 - pose.yaw * 10} cy={HEAD.y - 24} r={24} fill={L.hair} stroke={L.line} strokeWidth={4} />
              <circle cx={sd * 55 - pose.yaw * 10} cy={HEAD.y - 30} r={8} fill={L.accent} />
            </g>
          ))}
          <path transform={`translate(${-pose.yaw * 14} 0)`} d={`M -60 ${HEAD.y - 22} Q -62 ${HEAD.y - 66} 0 ${HEAD.y - 66} Q 62 ${HEAD.y - 66} 60 ${HEAD.y - 22} Q 40 ${HEAD.y - 46} 14 ${HEAD.y - 40} Q 0 ${HEAD.y - 50} -14 ${HEAD.y - 40} Q -40 ${HEAD.y - 46} -60 ${HEAD.y - 22} Z`} fill={L.hair} />
        </g>
      ) : null}
      {L.extra === 'bob' ? (
        // a chin-length bob framing the face, a side parting
        <path
          transform={`translate(${-pose.yaw * 12} 0)`}
          d={`M -74 ${HEAD.y + 34} Q -84 ${HEAD.y - 70} 0 ${HEAD.y - 72} Q 84 ${HEAD.y - 70} 74 ${HEAD.y + 34} L 56 ${HEAD.y + 34} Q 60 ${HEAD.y - 20} 40 ${HEAD.y - 40} Q 10 ${HEAD.y - 34} -16 ${HEAD.y - 48} Q -52 ${HEAD.y - 30} -56 ${HEAD.y + 34} Z`}
          fill={L.hair}
          stroke={L.line}
          strokeWidth={4}
          strokeLinejoin="round"
        />
      ) : null}
      {L.extra === 'long' ? (
        // a side-swept fringe and two strands framing the face
        <g transform={`translate(${-pose.yaw * 14} 0)`}>
          <path d={`M -64 ${HEAD.y - 4} Q -70 ${HEAD.y - 70} 0 ${HEAD.y - 70} Q 66 ${HEAD.y - 70} 64 ${HEAD.y - 6} Q 48 ${HEAD.y - 40} 6 ${HEAD.y - 42} Q -30 ${HEAD.y - 30} -46 ${HEAD.y - 50} Q -50 ${HEAD.y - 24} -64 ${HEAD.y - 4} Z`} fill={L.hair} stroke={L.line} strokeWidth={4} strokeLinejoin="round" />
          <path d={`M -64 ${HEAD.y - 10} Q -72 ${HEAD.y + 40} -64 ${HEAD.y + 92} L -50 ${HEAD.y + 88} Q -58 ${HEAD.y + 40} -52 ${HEAD.y - 6} Z`} fill={L.hair} stroke={L.line} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M 64 ${HEAD.y - 10} Q 72 ${HEAD.y + 40} 64 ${HEAD.y + 92} L 50 ${HEAD.y + 88} Q 58 ${HEAD.y + 40} 52 ${HEAD.y - 6} Z`} fill={L.hair} stroke={L.line} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M -30 ${HEAD.y - 62} Q 10 ${HEAD.y - 66} 40 ${HEAD.y - 52}`} stroke="#B07050" strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      ) : null}
      {L.extra === 'suit' ? (
        // short combed-back hair with a hard side parting
        <path transform={`translate(${-pose.yaw * 14} 0)`} d={`M -60 ${HEAD.y - 18} Q -64 ${HEAD.y - 70} 4 ${HEAD.y - 68} Q 64 ${HEAD.y - 64} 60 ${HEAD.y - 18} Q 52 ${HEAD.y - 44} 18 ${HEAD.y - 46} L 12 ${HEAD.y - 54} L 6 ${HEAD.y - 46} Q -44 ${HEAD.y - 46} -60 ${HEAD.y - 18} Z`} fill={L.hair} />
      ) : null}
      {L.extra === 'beard' ? (
        // Jake: short messy hair on top, and a full beard round the jaw that leaves the mouth clear
        <g transform={`translate(${-pose.yaw * 14} 0)`}>
          <path d={`M -62 ${HEAD.y - 14} Q -70 ${HEAD.y - 74} 2 ${HEAD.y - 72} Q 70 ${HEAD.y - 70} 62 ${HEAD.y - 14} Q 56 ${HEAD.y - 40} 34 ${HEAD.y - 44} L 22 ${HEAD.y - 54} L 12 ${HEAD.y - 44} L -4 ${HEAD.y - 56} L -16 ${HEAD.y - 44} Q -50 ${HEAD.y - 42} -62 ${HEAD.y - 14} Z`} fill={L.hair} stroke={L.line} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M -61 ${HEAD.y + 2} Q -62 ${HEAD.y + 74} 0 ${HEAD.y + 84} Q 62 ${HEAD.y + 74} 61 ${HEAD.y + 2} L 50 ${HEAD.y + 6} Q 46 ${HEAD.y + 50} 0 ${HEAD.y + 50} Q -46 ${HEAD.y + 50} -50 ${HEAD.y + 6} Z`} fill={L.hair} stroke={L.line} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M -24 ${HEAD.y + 18} Q 0 ${HEAD.y + 8} 24 ${HEAD.y + 18} Q 0 ${HEAD.y + 16} -24 ${HEAD.y + 18} Z`} fill={L.hair} stroke={L.line} strokeWidth={3} strokeLinejoin="round" />
        </g>
      ) : null}
      {isSurv && !back ? (
        <g transform={`translate(${-pose.yaw * 10} 0)`}>
          <path d={`M -58 ${HEAD.y - 18} Q -62 ${HEAD.y - 70} -10 ${HEAD.y - 66} L -2 ${HEAD.y - 88} L 10 ${HEAD.y - 64} Q 34 ${HEAD.y - 72} 58 ${HEAD.y - 30} Q 42 ${HEAD.y - 42} 24 ${HEAD.y - 34} Q 8 ${HEAD.y - 48} -8 ${HEAD.y - 34} Q -30 ${HEAD.y - 44} -58 ${HEAD.y - 18} Z`} fill={L.hair} stroke={L.line} strokeWidth={3.5} strokeLinejoin="round" />
          <path d={`M 52 ${HEAD.y - 38} q 14 -6 22 2 M 54 ${HEAD.y - 28} q 12 -2 18 6 M -54 ${HEAD.y - 34} q -10 -4 -16 2 M 30 ${HEAD.y - 58} q 8 -10 18 -10`} stroke={L.hair} strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ) : null}
      {back ? null : <Face expr={pose.expr} blink={pose.blink} look={pose.look} glasses={pose.glasses} yaw={pose.yaw} ink={L.face} glint={pose.glint} glintColor={pose.glintColor} tongue={isSurv} />}
      {L.extra === 'curls'
        ? [-150, -125, -100, -78, -55, -30].map((deg, k) => {
            const a = (deg * Math.PI) / 180;
            return <circle key={k} cx={Math.cos(a) * 54} cy={HEAD.y + Math.sin(a) * 54} r={24} fill={L.hair} />;
          })
        : null}
    </g>
  );
  const crowMood: CrowMood =
    pose.expr === 'scared' || pose.expr === 'worried'
      ? 'scared'
      : pose.expr === 'shocked' || pose.expr === 'shock' || pose.expr === 'oops'
        ? 'shocked'
        : pose.expr === 'happy'
          ? 'happy'
          : pose.expr === 'suspicious' || pose.expr === 'smug' || pose.expr === 'cool'
            ? 'suspicious'
            : 'neutral';
  const crowAy = Math.min(1, Math.abs(pose.yaw));
  const crowFlip: 1 | -1 = back || pose.yaw < -0.15 ? -1 : 1;
  const crowTurn = crowAy <= 0.35 ? 0 : Math.pow((crowAy - 0.35) / 0.65, 0.55);
  const crowX = back ? -86 : pose.yaw < -0.15 ? (crowAy <= 0.35 ? 90 - 30 * crowAy : lerp(80, 78, crowTurn)) : crowAy <= 0.35 ? 90 - 30 * crowAy : lerp(80, -78, crowTurn);
  const crowY = -154 + crowAy * 34;
  return (
    <g>
      {shadow > 0 ? <ellipse cx={pose.x} cy={pose.y + LEG_LEN * pose.scale + 10} rx={70 * pose.scale} ry={12 * pose.scale} fill="#000" opacity={0.25 * shadow} /> : null}
      <g transform={`translate(${pose.x} ${pose.y}) scale(${pose.scale}) rotate(${pose.spin} 0 -90)`} filter={`url(#${isSurv ? 'rimSoft' : rimId})`}>
        <g transform={`translate(0 ${LEG_LEN}) scale(${1 + 0.6 * pose.squash} ${1 - pose.squash}) translate(0 ${-LEG_LEN})`}>
          {/* the far side is drawn first, so a turned body overlaps itself the right way */}
          {isSurv ? (
            pose.yaw < 0 ? <>{thinLeg(j.legR)}{boot(j.legR, 1)}{thinLeg(j.legL)}{boot(j.legL, -1)}</> : <>{thinLeg(j.legL)}{boot(j.legL, -1)}{thinLeg(j.legR)}{boot(j.legR, 1)}</>
          ) : pose.yaw < 0 ? <>{limb(j.legR, 12)}{shoe(j.legR)}{limb(j.legL, 12)}{shoe(j.legL)}</> : <>{limb(j.legL, 12)}{shoe(j.legL)}{limb(j.legR, 12)}{shoe(j.legR)}</>}
          {isSurv ? (
            pose.yaw < 0 ? <>{limb(j.armR, 13)}{hand(j.armR, -1, pose.handR)}{limb(j.armL, 13)}{hand(j.armL, 1, pose.handL)}</> : <>{limb(j.armL, 13)}{hand(j.armL, 1, pose.handL)}{limb(j.armR, 13)}{hand(j.armR, -1, pose.handR)}</>
          ) : pose.yaw < 0 ? <>{limb(j.armR, 11)}{hand(j.armR, -1, pose.handR)}</> : <>{limb(j.armL, 11)}{hand(j.armL, 1, pose.handL)}</>}
          {torso}
          {isSurv ? null : pose.yaw < 0 ? <>{limb(j.armL, 11)}{hand(j.armL, 1, pose.handL)}</> : <>{limb(j.armR, 11)}{hand(j.armR, -1, pose.handR)}</>}
          {L.extra === 'hood' ? (
            <g transform={`rotate(${pose.tilt}) rotate(${pose.headTilt * 0.5} 0 ${HEAD.y + 40})`}>
              <path d={`M -70 ${HEAD.y + 14} Q -80 ${HEAD.y - 74} 0 ${HEAD.y - 80} Q 80 ${HEAD.y - 74} 70 ${HEAD.y + 14} Q 52 -100 0 -106 Q -52 -100 -70 ${HEAD.y + 14} Z`} fill={L.jacket} stroke={L.line} strokeWidth={4} />
              {(() => {
                const sw = pose.sway * 0.7 - pose.tilt * 0.6;
                return (
                  <g>
                    <path d={`M -12 -108 Q ${-14 + sw * 0.3} -88 ${-16 + sw} -66 M 12 -108 Q ${14 + sw * 0.3} -88 ${16 + sw} -66`} stroke={L.accent} strokeWidth={5} strokeLinecap="round" fill="none" />
                    <circle cx={-16 + sw} cy={-64} r={5} fill={L.accent} />
                    <circle cx={16 + sw} cy={-64} r={5} fill={L.accent} />
                  </g>
                );
              })()}
            </g>
          ) : null}
          {L.extra === 'curls' ? (
            <g transform={`rotate(${pose.tilt})`}>
              <path d="M -46 -110 Q 0 -86 46 -110" stroke="#E06A5A" strokeWidth={8} fill="none" strokeLinecap="round" />
              <rect x={-60} y={-126} width={20} height={32} rx={8} fill="#E06A5A" stroke={L.line} strokeWidth={4} />
              <rect x={40} y={-126} width={20} height={32} rx={8} fill="#E06A5A" stroke={L.line} strokeWidth={4} />
            </g>
          ) : null}
          {head}
          {isSurv ? <Crow x={crowX} y={crowY} scale={1 - crowAy * 0.28} flip={crowFlip} mood={crowMood} t={pose.sway * 10} /> : null}
        </g>
      </g>
    </g>
  );
};


/** A character is the rig in a costume: <Actor> is the same as <Hero>, named for scenes with more than one person. */
export const Actor = Hero;

/**
 * A walk in profile. `phase` advances about 0.6 a frame for a normal walk; `ground` is the floor height under the hips
 * (a number, or a function of x for stairs and slopes). Leans into the step, bobs the head, bends the elbows, swings
 * loose things (the drawstrings) a beat behind the body.
 */
export const walkPose = (x: number, phase: number, ground: number | ((x: number) => number), scale = 0.9, extra: Partial<Pose> = {}, facing: 1 | -1 = 1): Pose => {
  const s = Math.sin(phase);
  const g = typeof ground === 'number' ? ground : ground(x);
  return {
    ...basePose,
    x,
    y: g - LEG_LEN * scale - Math.abs(Math.cos(phase)) * 7,
    scale,
    facing,
    yaw: facing,
    tilt: 5 * facing,
    headTilt: 2 * Math.sin(phase * 2),
    sway: 10 * Math.sin(phase + 0.8),
    legL: { a: 28 * s, b: -Math.max(0, 40 * Math.sin(phase + 1.2)) },
    legR: { a: -28 * s, b: -Math.max(0, 40 * Math.sin(phase + 1.2 + Math.PI)) },
    armL: { a: 24 * s, b: 12 + 14 * Math.abs(s) },
    armR: { a: 24 * s, b: 12 + 14 * Math.abs(s) },
    ...extra,
  };
};

/** Where the feet are for a pose standing at hip y: use it to put a character on a floor (y = floor - feetBelowHips). */
export const feetBelowHips = (scale: number) => LEG_LEN * scale;
