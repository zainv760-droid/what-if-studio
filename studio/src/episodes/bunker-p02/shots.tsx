import React from 'react';
import {
  Hero, Pose, poseAt, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS,
  Basement, BASEMENT, BasementStage, TapeRoll, stand, Glow, Tag, DrawOn, FONT, ShotProps, Expr,
} from '../../engine';
import { shk, headOf, ChapterCard } from '../wake-p01/shots';
import { Stamp, full } from '../wake-p02/shots';
import { YOU, MOM, STAGE, SPOT, standAt } from '../bunker-p01/shots';

// "bunker" part 02: "One: the secret room". Day 1: clear the basement, tape the crack and both windows (each one
// "Sealed"), Max walks in, tape on his sleeve, Mom ("science project"), Lily and the KEEP OUT sign; day 2: couch,
// rug, mini fridge, the password, the best clubhouse ever. Cast: YOU = pip, MAX = mo, MOM = mom, LILY = sis.

const MAX = LOOKS.mo;
const LILY = LOOKS.sis;
const R = BASEMENT;

/** The doorway spot (someone standing in the open door) and a kid-sized one. */
const DOORWAY = stand(R, 0.155, 0.04);
const DOORKID = stand(R, 0.155, 0.04, 0.45);
const MAXSPOT = stand(R, 0.38, 0.4);

type Who = { look: typeof YOU; pose: Partial<Pose>; face: [number, Expr][] };
const People: React.FC<{ t: number; who: Who[] }> = ({ t, who }) => (
  <g>
    {who.map((w, i) => <Hero key={i} look={w.look} pose={{ ...full(t, w.pose), ...faceAt(t, w.face) } as Pose} rimId="rimR" shadow={1} />)}
  </g>
);

/** A basement shot: the set at `stage`, the camera at (cx, cy, zoom from..to), people, extras, a SEALED stamp. */
const Room: React.FC<{ t: number; len: number; id: string; stage: BasementStage; cx: number; cy: number; z: [number, number]; who?: Who[]; stampT?: number; stampAt?: [number, number]; children?: React.ReactNode; over?: React.ReactNode }> = ({ t, len, id, stage, cx, cy, z, who = [], stampT = 999, stampAt = [960, 540], children, over }) => (
  <g transform={shk(t, stampT, 6, 6)}>
    <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>
      <Basement t={t + 900} id={id} stage={stage} />
      <People t={t} who={who} />
      {children}
    </g>
    {over}
    <Stamp x={stampAt[0]} y={stampAt[1]} t={t - stampT} text="SEALED" size={100} />
  </g>
);

const CRACK = R.P(0.34, 0.38, 0);
const TINY = R.P(0.505, 0.13, 0);
const BIG = R.P(1, 0.2, 0.38);

// ---------- S1: chapter card ----------
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="1" name="THE SECRET ROOM" bg={<g transform={camT(960, 560, 1.3)}><Basement t={t + 900} id="c1" stage={STAGE.day1} /></g>} />
);

// ---------- S2: DAY 1: you push boxes ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, SPOT.mid.x + 160], [len, SPOT.mid.x + 60]]);
  return (
    <Room t={t} len={len} id="c2" stage={STAGE.day1} cx={960} cy={560} z={[1.15, 1.22]}
      who={[{ look: YOU, pose: standAt(SPOT.mid, { x, tilt: -14, yaw: -0.7, look: -0.7, armL: { a: 85, b: 10 }, armR: { a: 80, b: 10 } }), face: [[0, 'tired']] }]}
      over={<Tag x={300} y={170} t={t - 2} text="DAY 1" w={220} />}
    />
  );
};

// ---------- S3: you carry an old box ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const x = kf(t, [[0, sp.x - 60], [len, sp.x + 60]]);
  const h = headOf({ x, y: sp.y, scale: sp.scale });
  return (
    <Room t={t} len={len} id="c3" stage={{ clutter: false }} cx={sp.x} cy={sp.y - 110 * sp.scale} z={[1.9, 2.0]}
      who={[{ look: YOU, pose: standAt(sp, { x, yaw: 0.6, look: 0.5, armL: { a: 70, b: 70 }, armR: { a: 70, b: 70 }, sway: Math.sin(t / 2) * 4 }), face: [[0, 'tired']] }]}>
      <rect x={h.x - 70 * sp.scale} y={h.y + 90 * sp.scale} width={140 * sp.scale} height={110 * sp.scale} fill="#8A6A4A" stroke="#5A4630" strokeWidth={4} />
      <path d={`M ${h.x - 70 * sp.scale} ${h.y + 110 * sp.scale} L ${h.x + 70 * sp.scale} ${h.y + 110 * sp.scale}`} stroke="#C9B98A" strokeWidth={8} />
    </Room>
  );
};

// ---------- S4: you toss the broken bike ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const p = clamp((t - 6) / 20);
  const bx = lerp(sp.x + 80, sp.x + 520, p);
  const by = lerp(sp.y - 40, sp.y + 60, p) - Math.sin(p * Math.PI) * 160;
  const s = sp.scale * 0.8;
  return (
    <Room t={t} len={len} id="c4" stage={{}} cx={sp.x + 160} cy={sp.y - 80} z={[1.6, 1.7]}
      who={[{ look: YOU, pose: poseAt(t, [{ f: 0, p: standAt(sp, { yaw: 0.6, look: 0.5, armR: { a: 60, b: 30 }, armL: { a: 50, b: 30 } }) }, { f: 8, p: { armR: { a: 140, b: 0 }, tilt: 8 }, ease: easeOut }]), face: [[0, 'neutral'], [8, 'happy']] }]}>
      <g transform={`translate(${bx} ${by}) rotate(${p * 200})`} stroke="#2A2C34" strokeWidth={7 * s} fill="none">
        <circle cx={-60 * s} cy={0} r={40 * s} />
        <ellipse cx={60 * s} cy={0} rx={28 * s} ry={40 * s} />
        <path d={`M ${-60 * s} 0 L ${-10 * s} ${-50 * s} L ${40 * s} ${-50 * s} L ${60 * s} 0`} stroke="#B0423A" />
      </g>
      {p >= 1 ? <Tag x={bx} y={by - 120} t={t - 26} text="BROKEN" w={200} /> : null}
    </Room>
  );
};

// ---------- S5: Mom's ugly lamp at arm's length ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const pose = full(t, standAt(sp, { yaw: 0.3, look: 0.5, armR: { a: 95, b: 6 }, headTilt: -8 }));
  const h = headOf(pose);
  const L = { x: h.x + 170 * sp.scale, y: h.y + 40 * sp.scale };
  const s = sp.scale;
  return (
    <Room t={t} len={len} id="c5" stage={{}} cx={h.x + 80 * s} cy={h.y + 40 * s} z={[2.8, 3.0]} who={[{ look: YOU, pose: standAt(sp, { yaw: 0.3, look: 0.5, armR: { a: 95, b: 6 }, headTilt: -8 }), face: [[0, 'oops']] }]}>
      <g transform={`translate(${L.x} ${L.y}) rotate(${Math.sin(t / 3) * 4})`}>
        <path d={`M 0 0 L 0 ${-60 * s}`} stroke="#5A4A3A" strokeWidth={6 * s} />
        <path d={`M ${-30 * s} ${-56 * s} L ${30 * s} ${-56 * s} L ${20 * s} ${-100 * s} L ${-20 * s} ${-100 * s} Z`} fill="#D07A9A" />
        {[0, 1, 2, 3].map((i) => <circle key={i} cx={(-21 + i * 14) * s} cy={-56 * s} r={4.5 * s} fill="#7AC9A0" />)}
        <ellipse cx={0} cy={4 * s} rx={22 * s} ry={7 * s} fill="#C9A44A" />
      </g>
      <Tag x={L.x + 40 * s} y={L.y - 150 * s} t={t - 8} text="UGLY" w={150} />
    </Room>
  );
};

// ---------- S6 / S7: tape the crack, SEALED ----------
const tapePose = (sp: { x: number; y: number; scale: number }, x: number, t: number) =>
  poseAt(t, [{ f: 0, p: standAt(sp, { x, yaw: -0.8, look: -0.9, headTilt: -10, armR: { a: 150, b: 20 }, armL: { a: 140, b: 30 } }) }, { f: 10, p: { armR: { a: 160, b: 10 } } }, { f: 20, p: { armR: { a: 145, b: 25 } } }]);
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.42, 0.12);
  return (
    <Room t={t} len={len} id="c6" stage={{ tape: t > 22 ? 1 : 0 }} cx={CRACK.x + 60} cy={CRACK.y + 40} z={[2.4, 2.6]}
      who={[{ look: YOU, pose: tapePose(sp, sp.x, t), face: [[0, 'neutral']] }]}>
      <TapeRoll x={CRACK.x + 10} y={CRACK.y + 20} s={0.35} rot={t * 6} />
    </Room>
  );
};
export const S7: React.FC<ShotProps> = ({ t, len }) => <Room t={t} len={len} id="c7" stage={{ tape: 1 }} cx={CRACK.x} cy={CRACK.y + 30} z={[3.2, 3.3]} stampT={4} />;

// ---------- S8 / S9: tape the tiny window, SEALED ----------
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.56, 0.1);
  return (
    <Room t={t} len={len} id="c8" stage={{ tape: t > 22 ? 2 : 1 }} cx={TINY.x} cy={TINY.y + 80} z={[2.4, 2.6]}
      who={[{ look: YOU, pose: poseAt(t, [{ f: 0, p: standAt(sp, { yaw: -0.4, look: -0.3, headTilt: -16, armR: { a: 170, b: 10 }, armL: { a: 160, b: 10 } }) }]), face: [[0, 'neutral']] }]}>
      <TapeRoll x={TINY.x + 30} y={TINY.y + 10} s={0.3} rot={t * 6} />
    </Room>
  );
};
export const S9: React.FC<ShotProps> = ({ t, len }) => <Room t={t} len={len} id="c9" stage={{ tape: 2 }} cx={TINY.x} cy={TINY.y + 10} z={[3.4, 3.5]} stampT={4} />;

// ---------- S10 / S11: the big window on tiptoe, SEALED ----------
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.86, 0.38);
  return (
    <Room t={t} len={len} id="c10" stage={{ tape: t > 26 ? 3 : 2 }} cx={sp.x - 60} cy={sp.y - 200 * sp.scale} z={[1.6, 1.7]}
      who={[{ look: YOU, pose: poseAt(t, [{ f: 0, p: standAt(sp, { y: sp.y - 14 * sp.scale, yaw: 0.8, look: 0.9, headTilt: -16, armR: { a: 168, b: 6 }, armL: { a: 160, b: 6 } }) }]), face: [[0, 'tired']] }]}
    />
  );
};
export const S11: React.FC<ShotProps> = ({ t, len }) => <Room t={t} len={len} id="c11" stage={{ tape: 3 }} cx={BIG.x - 40} cy={BIG.y} z={[2.6, 2.7]} stampT={4} />;

// ---------- S12: Max walks in through the door ----------
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const open = kf(t, [[0, 0], [8, 1]]);
  const x = kf(t, [[6, DOORWAY.x], [len, DOORWAY.x + 90]]);
  return (
    <Room t={t} len={len} id="c12" stage={{ tape: 3, open }} cx={DOORWAY.x + 200} cy={DOORWAY.y - 80} z={[1.6, 1.65]}
      who={t > 5 ? [{ look: MAX, pose: { ...standAt(DOORWAY, { x, yaw: 0.6, look: 0.5, sway: Math.sin(t / 2) * 5 }) }, face: [[0, 'neutral'], [14, 'oops']] }] : []}
    />
  );
};

// ---------- S13: two-shot: Max: that's a lot of tape ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const you = stand(R, 0.62, 0.42);
  return (
    <Room t={t} len={len} id="c13" stage={{ tape: 3 }} cx={(MAXSPOT.x + you.x) / 2} cy={MAXSPOT.y - 140 * MAXSPOT.scale} z={[1.8, 1.9]}
      who={[
        { look: MAX, pose: standAt(MAXSPOT, { yaw: 0.6, look: 0.6, armR: { a: 70, b: 50 } }), face: [[0, 'oops']] },
        { look: YOU, pose: standAt(you, { yaw: -0.6, look: -0.6 }), face: [[0, 'happy']] },
      ]}>
      <TapeRoll x={you.x - 50 * you.scale} y={you.y - 10 * you.scale} s={0.3} />
    </Room>
  );
};

// ---------- S14: you hold the tape like a trophy: TAPE IS LIFE ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.62, 0.42);
  const pose = poseAt(t, [{ f: 0, p: standAt(sp, { yaw: -0.2, look: -0.2 }) }, { f: 6, p: { armR: { a: 165, b: 8 }, squash: -0.04 }, ease: backOut }, { f: 12, p: { squash: 0 } }]);
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="c14" stage={{ tape: 3 }} cx={h.x} cy={h.y} z={[2.7, 2.9]} who={[{ look: YOU, pose, face: [[0, 'cool']] }]}>
      {t >= 6 ? <TapeRoll x={h.x + 70 * sp.scale} y={h.y - 150 * sp.scale} s={0.32} /> : null}
      {t >= 6 ? <Glow x={h.x + 70 * sp.scale} y={h.y - 150 * sp.scale} r={140} o={0.5} /> : null}
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 2.8})`}><Tag x={-360} y={-260} t={t - 10} text="TAPE IS LIFE" w={380} /></g>
    </Room>
  );
};

// ---------- S15 / S16: you tape Max's sleeve to the wall, SEALED ----------
const MAXWALL = stand(R, 0.4, 0.06);
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const you = stand(R, 0.55, 0.14);
  return (
    <Room t={t} len={len} id="c15" stage={{ tape: 3 }} cx={(MAXWALL.x + you.x) / 2} cy={MAXWALL.y - 130 * MAXWALL.scale} z={[2.0, 2.1]}
      who={[
        { look: MAX, pose: standAt(MAXWALL, { yaw: 0.3, look: 0.6, armR: { a: 110, b: 10 } }), face: [[0, 'oops']] },
        { look: YOU, pose: poseAt(t, [{ f: 0, p: standAt(you, { yaw: -0.7, look: -0.7, armR: { a: 100, b: 20 }, armL: { a: 90, b: 30 } }) }, { f: 12, p: { armR: { a: 110, b: 10 } } }]), face: [[0, 'smug']] },
      ]}>
      {t > 18 ? [0, 1].map((i) => <path key={i} d={`M ${MAXWALL.x + 110 * MAXWALL.scale + i * 16} ${MAXWALL.y - 240 * MAXWALL.scale} l 10 70`} stroke="#C9B98A" strokeWidth={14} />) : null}
    </Room>
  );
};
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="c16" stage={{ tape: 3 }} cx={MAXWALL.x + 110 * MAXWALL.scale} cy={MAXWALL.y - 220 * MAXWALL.scale} z={[3.0, 3.1]} stampT={4}
    who={[{ look: MAX, pose: standAt(MAXWALL, { yaw: 0.3, look: 0.6, armR: { a: 110, b: 10 } }), face: [[0, 'oops']] }]}>
    {[0, 1].map((i) => <path key={i} d={`M ${MAXWALL.x + 110 * MAXWALL.scale + i * 16} ${MAXWALL.y - 240 * MAXWALL.scale} l 10 70`} stroke="#C9B98A" strokeWidth={14} />)}
  </Room>
);

// ---------- S17: Max, not amused ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(MAXWALL, { yaw: 0, look: 0, armR: { a: 110, b: 10 } }));
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="c17" stage={{ tape: 3 }} cx={h.x} cy={h.y + 20} z={[3.6, 3.7]} who={[{ look: MAX, pose: standAt(MAXWALL, { yaw: 0, look: 0, armR: { a: 110, b: 10 } }), face: [[0, 'tired']] }]}>
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 3.6})`}><Tag x={330} y={-200} t={t - 10} text="NOT AMUSED" w={340} /></g>
    </Room>
  );
};

// ---------- S18: Mom in the doorway ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="c18" stage={{ tape: 3, open: 1 }} cx={DOORWAY.x + 60} cy={DOORWAY.y - 150 * DOORWAY.scale} z={[2.4, 2.5]}
    who={[{ look: MOM, pose: standAt(DOORWAY, { yaw: 0.5, look: 0.5, armL: { a: 30, b: 120 }, armR: { a: 30, b: 120 } }), face: [[0, 'neutral'], [10, 'worried']] }]}>
    <g transform={`translate(${DOORWAY.x} ${DOORWAY.y}) scale(${1 / 2.4})`}><Tag x={300} y={-520} t={t - 8} text="WHAT ARE YOU DOING?" w={520} /></g>
  </Room>
);

// ---------- S19: you, innocent: SCIENCE PROJECT ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.5, 0.45);
  const pose = full(t, standAt(sp, { yaw: -0.3, look: -0.6, armL: { a: -20, b: 40 }, armR: { a: -20, b: 40 }, headTilt: 8 }));
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="c19" stage={{ tape: 3 }} cx={h.x} cy={h.y + 60 * sp.scale} z={[2.6, 2.8]} who={[{ look: YOU, pose: standAt(sp, { yaw: -0.3, look: -0.6, armL: { a: -20, b: 40 }, armR: { a: -20, b: 40 }, headTilt: 8 }), face: [[0, 'happy']] }]}>
      <TapeRoll x={h.x + 60 * sp.scale} y={h.y + 220 * sp.scale} s={0.3} />
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 2.7})`}><Tag x={-360} y={-240} t={t - 6} text="SCIENCE PROJECT" w={460} /></g>
    </Room>
  );
};

// ---------- S20: Mom, flat: of course ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(DOORWAY, { yaw: 0.2, look: 0.3, armL: { a: 30, b: 120 }, armR: { a: 30, b: 120 } }));
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="c20" stage={{ tape: 3, open: 1 }} cx={h.x} cy={h.y + 20} z={[4.4, 4.6]} who={[{ look: MOM, pose: standAt(DOORWAY, { yaw: 0.2, look: 0.3, armL: { a: 30, b: 120 }, armR: { a: 30, b: 120 } }), face: [[0, 'tired']] }]}>
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 4.5})`}><Tag x={340} y={-200} t={t - 8} text="OF COURSE" w={320} /></g>
    </Room>
  );
};

// ---------- S21: Lily peeks in ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const peek = kf(t, [[0, -40], [12, 0]], easeOut);
  return (
    <Room t={t} len={len} id="c21" stage={{ tape: 3, open: 0.6 }} cx={DOORKID.x + 40} cy={DOORKID.y - 100 * DOORKID.scale} z={[3.0, 3.2]}
      who={[{ look: LILY, pose: standAt(DOORKID, { x: DOORKID.x + peek, yaw: 0.5, look: 0.6, tilt: 12, headTilt: 10 }), face: [[0, 'happy']] }]}
    />
  );
};

// ---------- S22 / S23: the sign, then Lily's skull ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.3, 0.12);
  return (
    <Room t={t} len={len} id="c22" stage={{ tape: 3, sign: t > 30 }} cx={R.P(0.16, 0.5, 0).x + 80} cy={R.P(0.16, 0.5, 0).y} z={[2.2, 2.3]}
      who={[{ look: YOU, pose: poseAt(t, [{ f: 0, p: standAt(sp, { yaw: -0.8, look: -0.8, armR: { a: 130, b: 20 }, armL: { a: 120, b: 30 } }) }, { f: 30, p: { armR: { a: 40, b: 20 }, armL: { a: 30, b: 20 } }, ease: easeOut }]), face: [[0, 'neutral'], [30, 'smug']] }]}
    />
  );
};
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.05]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#6A4A3A" />
    <g transform="translate(960 520) rotate(-4)">
      <rect x={-460} y={-260} width={920} height={500} fill="#F6EFE3" stroke="#1A1622" strokeWidth={8} />
      <text y={-60} textAnchor="middle" fontFamily={FONT.ui} fontSize={150} fill="#C0392B" fontWeight={700}>LILY</text>
      <text y={110} textAnchor="middle" fontFamily={FONT.ui} fontSize={120} fill="#1A1622" fontWeight={700}>KEEP OUT</text>
      <g transform="translate(320 150) scale(5)">
        <DrawOn d="M -7 -4 a 7 7 0 1 1 14 0 a 7 7 0 1 1 -14 0" t={t - 4} dur={12} width={1.8} color="#3A6ACC" />
        <DrawOn d="M -3 3 L -3 6 M 0 3 L 0 6 M 3 3 L 3 6" t={t - 16} dur={8} width={1.8} color="#3A6ACC" />
        {t > 24 ? <g fill="#3A6ACC"><circle cx={-3} cy={-5} r={1.6} /><circle cx={3} cy={-5} r={1.6} /></g> : null}
      </g>
    </g>
    {(() => {
      const p = clamp((t - 4) / 24);
      return <g transform={`translate(${1280 + Math.sin(p * 9) * 40} ${600 + p * 30}) rotate(30)`}><rect x={-12} y={-150} width={24} height={160} fill="#3A6ACC" /><path d="M -12 10 L 12 10 L 0 40 Z" fill="#F2D2A0" /></g>;
    })()}
  </g>
);

// ---------- S24: DAY 2: you drag in a couch ----------
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const p = clamp(t / len);
  const sp = stand(R, lerp(0.75, 0.62, p), 0.3);
  return (
    <Room t={t} len={len} id="c24" stage={{ tape: 3, sign: true, couch: p > 0.8 }} cx={960} cy={560} z={[1.15, 1.2]}
      who={[{ look: YOU, pose: standAt(sp, { tilt: 16, yaw: -0.8, look: -0.6, armL: { a: 80, b: 10 }, armR: { a: 75, b: 10 }, sway: Math.sin(t) * 3 }), face: [[0, 'tired']] }]}
      over={<Tag x={300} y={170} t={t - 2} text="DAY 2" w={220} />}>
      {p <= 0.8 ? (() => {
        const a = R.P(lerp(0.56, 0.42, p), 1, 0.3);
        return <rect x={a.x - 200} y={a.y - 110} width={260} height={110} rx={18} fill="#557366" stroke="#3E554B" strokeWidth={6} />;
      })() : null}
    </Room>
  );
};

// ---------- S25: a rug unrolls ----------
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const p = easeOut(clamp(t / 16));
  return (
    <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.05]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#36363D" />
      {Array.from({ length: 10 }).map((_, i) => <path key={i} d={`M ${i * 220 - 100} -100 L ${i * 220 - 300} 1200`} stroke="#2C2C33" strokeWidth={4} />)}
      <rect x={300} y={420} width={1320 * p} height={360} fill="#6A3E4E" />
      <rect x={330} y={450} width={Math.max(0, 1320 * p - 60)} height={300} fill="none" stroke="#8A5A6A" strokeWidth={8} />
      <circle cx={300 + 1320 * p} cy={600} r={lerp(150, 40, p)} fill="#7A4A5A" stroke="#5A3444" strokeWidth={6} />
    </g>
  );
};

// ---------- S26: the mini fridge, unplugged: NO POWER ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 560, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#4A4E58" />
    <rect x={-400} y={800} width={2720} height={600} fill="#36363D" />
    <rect x={720} y={300} width={420} height={500} rx={24} fill="#D8D4CC" stroke="#1A1622" strokeWidth={6} />
    <path d="M 720 470 L 1140 470" stroke="#1A1622" strokeWidth={5} />
    <rect x={1080} y={340} width={20} height={90} rx={8} fill="#8A8680" />
    <path d="M 1140 740 Q 1300 760 1320 860 Q 1340 900 1440 880" stroke="#1A1622" strokeWidth={10} fill="none" />
    <g transform="translate(1450 878)"><rect x={0} y={-16} width={44} height={32} rx={6} fill="#2A2632" /><path d="M 44 -8 l 20 0 M 44 8 l 20 0" stroke="#C9A44A" strokeWidth={6} /></g>
    <rect x={1640} y={700} width={90} height={130} rx={8} fill="#E9E2D2" stroke="#1A1622" strokeWidth={4} />
    <Tag x={930} y={220} t={t - 8} text="NO POWER" mark="x" markT={6} w={300} />
  </g>
);

// ---------- S27 / S29: the secret password note ----------
const Note: React.FC<{ t: number; reveal: number }> = ({ t, reveal }) => (
  <g transform="translate(960 540) rotate(3)">
    <rect x={-380} y={-240} width={760} height={460} fill="#F6E9A0" stroke="#1A1622" strokeWidth={6} />
    <text y={-110} textAnchor="middle" fontFamily={FONT.ui} fontSize={70} fill="#1A1622" fontWeight={700}>SECRET PASSWORD:</text>
    <text y={60} textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fill="#C0392B" fontWeight={700}>{reveal > 0 ? 'password' : '* * * * *'}</text>
  </g>
);
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const hand = kf(t, [[0, 900], [14, 120]], easeOut);
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.05]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#5A4436" />
      <Note t={t} reveal={0} />
      <g transform={`translate(${960 + hand} 640)`}>
        <rect x={-40} y={-60} width={1200} height={150} rx={70} fill={YOU.limb} />
        <ellipse cx={-40} cy={10} rx={110} ry={90} fill={YOU.hand} stroke={YOU.line} strokeWidth={8} />
      </g>
    </g>
  );
};
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={`${shk(t, 4, 5, 5)} ${camT(960, 540, kf(t, [[0, 1.1], [len, 1.15]]))}`}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#5A4436" />
    <Note t={t} reveal={1} />
    <Tag x={960} y={880} t={t - 6} text="REALLY?" w={260} />
  </g>
);

// ---------- S28: Lily at the door, smug: one try ----------
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, standAt(DOORKID, { yaw: 0.3, look: 0.4, armR: { a: 150, b: 20 } }));
  const h = headOf(pose);
  return (
    <Room t={t} len={len} id="c28" stage={{ tape: 3, sign: true, couch: true, open: 1 }} cx={h.x + 30} cy={h.y + 40} z={[3.4, 3.6]}
      who={[{ look: LILY, pose: standAt(DOORKID, { yaw: 0.3, look: 0.4, armR: { a: 150, b: 20 } }), face: [[0, 'smug']] }]}>
      <g transform={`translate(${h.x} ${h.y}) scale(${1 / 3.5})`}>
        <g transform={`translate(260 -260) scale(${backOut(clamp((t - 8) / 6))})`}>
          <circle r={70} fill="#FFE27A" stroke="#1A1230" strokeWidth={6} />
          <text y={30} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={88} fill="#1A1230">1</text>
        </g>
        <Tag x={260} y={-120} t={t - 14} text="ONE TRY" w={240} />
      </g>
    </Room>
  );
};

// ---------- S30: the clubhouse: BEST CLUBHOUSE EVER ----------
export const S30: React.FC<ShotProps> = ({ t, len }) => {
  const a = stand(R, 0.38, 0.1);
  const b = stand(R, 0.5, 0.1);
  const sit = (sp: { x: number; y: number; scale: number }, p: Partial<Pose>) => standAt(sp, { y: sp.y + 30 * sp.scale, legL: { a: 80, b: -80 }, legR: { a: 70, b: -80 }, ...p });
  return (
    <Room t={t} len={len} id="c30" stage={STAGE.club} cx={960} cy={560} z={[1.25, 1.32]}
      who={[
        { look: MAX, pose: sit(a, { yaw: 0.3, look: 0.4, armR: { a: 140, b: 20 } }), face: [[0, 'happy']] },
        { look: YOU, pose: sit(b, { yaw: -0.2, look: -0.2, armL: { a: 150, b: 20 } }), face: [[0, 'happy']] },
      ]}
      over={<Tag x={960} y={160} t={t - 8} text="BEST CLUBHOUSE EVER" w={560} />}
    />
  );
};

// ---------- S31: the clubhouse door shuts: SEALED ----------
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="c31" stage={{ ...STAGE.club, open: kf(t, [[0, 0.6], [5, 0]]) }} cx={R.P(0.155, 0.6, 0).x} cy={R.P(0.155, 0.6, 0).y} z={[2.8, 2.9]} stampT={5} />
);

// ---------- S32: you at the door, arms crossed: nobody else allowed in ----------
export const S32: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.32, 0.22);
  return (
    <Room t={t} len={len} id="c32" stage={STAGE.club} cx={sp.x + 40} cy={sp.y - 140 * sp.scale} z={[2.1, 2.25]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: 0, look: 0, armL: { a: 60, b: 120 }, armR: { a: 60, b: 120 } }), face: [[0, 'smug']] }]}>
      <g transform={`translate(${sp.x} ${sp.y}) scale(${1 / 2.2})`}><Tag x={420} y={-560} t={t - 10} text="MEMBERS ONLY" w={400} /></g>
    </Room>
  );
};
