import React from 'react';
import {
  Hero, Pose, LEG_LEN, faceAt, kf, clamp, lerp, easeOut, backOut, camT, LOOKS,
  Basement, BASEMENT, BasementStage, BaseMug, stand, Glow, Tag, Schematic, SCH, SchLabel, FONT, ShotProps, Expr,
} from '../../engine';
import { shk, headOf, ChapterCard } from '../wake-p01/shots';
import { Stamp, full } from '../wake-p02/shots';
import { YOU, MOM, STAGE, SPOT, standAt, WheelShot } from '../bunker-p01/shots';
import { ItemPop } from '../bunker-p03/shots';

// "bunker" part 04: "Three: the one-person door". Day 5: the steel door (you, Max and a brave delivery guy carry it;
// Max tries alone and lies on the floor), bolted in, "Sealed", locks from the inside only. Day 6: ONE bed, ONE chair,
// ONE mug ... "One." Day 7: Mom takes Lily to the store, you alone, the sirens, no signal, door or stairs, you close
// the door. Click. Sealed. Across town, Lily is humming.
// Cast: YOU = pip, MAX = mo, MOM = mom, LILY = sis, delivery guy = jake.

const MAX = LOOKS.mo;
const LILY = LOOKS.sis;
const GUY = LOOKS.jake;
const R = BASEMENT;

export type Who = { look: typeof YOU; pose: Partial<Pose>; face: [number, Expr][] };
export const Room: React.FC<{ t: number; len: number; id: string; stage: BasementStage; cx: number; cy: number; z: [number, number]; who?: Who[]; stampT?: number; children?: React.ReactNode; over?: React.ReactNode; dark?: number }> = ({ t, len, id, stage, cx, cy, z, who = [], stampT = 999, children, over, dark = 0 }) => (
  <g transform={shk(t, stampT, 6, 6)}>
    <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>
      <Basement t={t + 1200} id={id} stage={stage} />
      {who.map((w, i) => <Hero key={i} look={w.look} pose={{ ...full(t, w.pose), ...faceAt(t, w.face) } as Pose} rimId="rimR" shadow={1} />)}
      {children}
    </g>
    <rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={dark} />
    {over}
    <Stamp x={960} y={540} t={t - stampT} text="SEALED" size={100} />
  </g>
);

const BEFORE: BasementStage = { ...STAGE.stocked, door: 'wood', open: 1 };
const STEEL: BasementStage = { ...STAGE.stocked, door: 'steel' };
const ROOM1: BasementStage = { ...STAGE.sealed };
const DOOR_C = R.P(0.155, 0.65, 0);
const DOORWAY = stand(R, 0.155, 0.06);

/** A grey steel slab drawn flat (for carrying / lying on the floor). */
export const Slab: React.FC<{ x: number; y: number; w: number; h: number; rot?: number }> = ({ x, y, w, h, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill="#7A808C" stroke="#1A1622" strokeWidth={5} />
    <rect x={-w / 2 + 10} y={-h / 2 + 6} width={w - 20} height={h * 0.25} fill="#9AA0AA" opacity={0.6} />
    {[0.15, 0.5, 0.85].map((f) => <circle key={f} cx={-w / 2 + w * f} cy={0} r={h * 0.12} fill="#5A606C" />)}
  </g>
);

/** A deadbolt close-up: `bolt` 0..1 slides home. */
export const Lock: React.FC<{ t: number; len: number; bolt: number; children?: React.ReactNode }> = ({ t, len, bolt, children }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#5A606C" />
    {Array.from({ length: 6 }).map((_, i) => <circle key={i} cx={260 + (i % 3) * 700} cy={i < 3 ? 140 : 940} r={18} fill="#4A505C" stroke="#2A2E36" strokeWidth={4} />)}
    <rect x={1240} y={-400} width={1080} height={1880} fill="#3A3E46" />
    <rect x={520} y={380} width={560} height={320} rx={30} fill="#8A909C" stroke="#1A1622" strokeWidth={8} />
    <rect x={lerp(760, 1180, bolt)} y={470} width={300} height={140} rx={16} fill="#C9CCD2" stroke="#1A1622" strokeWidth={8} />
    <rect x={1220} y={450} width={120} height={180} rx={10} fill="#2A2C34" stroke="#1A1622" strokeWidth={6} />
    <g transform={`translate(800 540) rotate(${lerp(0, 90, bolt)})`}>
      <rect x={-30} y={-110} width={60} height={220} rx={26} fill="#E9C46A" stroke="#1A1622" strokeWidth={8} />
    </g>
    {children}
  </g>
);

/** Close-up of you with optional overlay (tags in screen space). */
export const YOUSPOT = stand(R, 0.5, 0.5);
export const YouClose: React.FC<{ t: number; len: number; id: string; stage: BasementStage; z: [number, number]; face: [number, Expr][]; pose?: Partial<Pose>; over?: React.ReactNode; dark?: number; children?: React.ReactNode; dx?: number }> = ({ t, len, id, stage, z, face, pose = {}, over, dark, children, dx = 0 }) => {
  const p = standAt(YOUSPOT, { yaw: 0, look: 0, ...pose });
  const h = headOf(p as { x: number; y: number; scale: number; yaw?: number });
  return (
    <Room t={t} len={len} id={id} stage={stage} cx={h.x + dx} cy={h.y + 30} z={z} who={[{ look: YOU, pose: p, face }]} over={over} dark={dark}>
      {children}
    </Room>
  );
};

// ---------- S1: chapter card ----------
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="3" name="THE ONE-PERSON DOOR" bg={<g transform={camT(DOOR_C.x, DOOR_C.y, 1.8)}><Basement t={t + 1200} id="d1" stage={STEEL} /></g>} />
);

// ---------- S2: DAY 5: the steel door arrives ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={`translate(0 ${lerp(-260, 0, easeOut(clamp(t / 14)))})`}>
      <WheelShot t={t} len={len} />
    </g>
    <Tag x={300} y={170} t={t - 2} text="DAY 5" />
    <Tag x={1500} y={170} t={t - 30} text="STEEL" />
  </g>
);

// ---------- S3: you, Max and the brave delivery guy carry it ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const wob = Math.sin(t / 3.2) * 18;
  const sps = [stand(R, 0.3, 0.55), stand(R, 0.5, 0.55), stand(R, 0.7, 0.55)];
  const looks = [MAX, YOU, GUY];
  const faces: Expr[] = ['tired', 'worried', 'shock'];
  const top = sps[1].y - 230 * sps[1].scale;
  return (
    <Room t={t} len={len} id="d3" stage={BEFORE} cx={960 + wob * 0.5} cy={top + 160} z={[1.55, 1.6]}
      over={<Tag x={1500} y={160} t={t - 70} text="VERY BRAVE" />}>
      <g transform={`translate(${wob} ${Math.abs(Math.sin(t / 3.2)) * 10})`}>
        {sps.map((sp, i) => (
          <Hero key={i} look={looks[i]} pose={{ ...full(t, standAt(sp, { x: sp.x + wob * 0.3, yaw: 0.5, look: 0.4, squash: 0.06, armL: { a: 168, b: 10 }, armR: { a: 172, b: 6 }, tilt: Math.sin(t / 3.2 + i) * 6 })), ...faceAt(t, [[0, faces[i]]]) } as Pose} rimId="rimR" shadow={1} />
        ))}
        <Slab x={sps[1].x} y={top} w={(sps[2].x - sps[0].x) + 120} h={60} rot={Math.sin(t / 3.2) * 3} />
      </g>
    </Room>
  );
};

// ---------- S4: Max tries to lift it alone ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.mid;
  const strain = Math.sin(t * 1.6) * 3;
  const pose = standAt(sp, { yaw: 0.4, look: 0.5, tilt: 34 + strain, squash: 0.1, armL: { a: 150, b: 20 }, armR: { a: 145, b: 25 }, legL: { a: 18, b: -30 }, legR: { a: -18, b: 30 } });
  const floor = sp.y + LEG_LEN * sp.scale;
  return (
    <Room t={t} len={len} id="d4" stage={STEEL} cx={sp.x + 80} cy={sp.y + 20} z={[2.3, 2.4]}
      who={[{ look: MAX, pose: { ...pose, x: sp.x + strain }, face: [[0, 'tired']] }]}
      over={<Tag x={960} y={150} t={t - 6} text="ALONE" />}>
      <Slab x={sp.x + 150 * sp.scale} y={floor - 8 * sp.scale} w={260 * sp.scale} h={22 * sp.scale} rot={-Math.max(0, strain) * 0.6} />
    </Room>
  );
};

// ---------- S5: Max lies on the floor for a while ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.front;
  const floor = sp.y + LEG_LEN * sp.scale;
  const pose = standAt(sp, { spin: -90, y: floor - 25 * sp.scale + 90 * sp.scale, armL: { a: 30, b: 0 }, armR: { a: 170, b: 0 }, yaw: 0 });
  return (
    <Room t={t} len={len} id="d5" stage={STEEL} cx={sp.x} cy={floor - 40 * sp.scale} z={[2.4, 2.5]}
      who={[{ look: MAX, pose, face: [[0, 'dizzy']] }]}
      over={<Tag x={960} y={150} t={t - 14} text="FOR A WHILE" />}>
      <text x={sp.x - 130 * sp.scale} y={floor - 120 * sp.scale - (t % 30)} fontFamily={FONT.title} fontWeight={800} fontSize={40 * sp.scale} fill="#F6EFE3" opacity={0.8 * (1 - (t % 30) / 30)}>z</text>
    </Room>
  );
};

// ---------- S6 / S7: you bolt it in, SEALED ----------
const Arm: React.FC<{ a: number }> = ({ a }) => {
  const r = 300;
  const hx = 960 + Math.cos(a) * r;
  const hy = 570 + Math.sin(a) * r;
  return (
    <g>
      <path d={`M 1700 1300 L ${hx} ${hy}`} stroke={YOU.jacket} strokeWidth={70} strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={44} fill={YOU.hand} stroke="#1A1622" strokeWidth={6} />
    </g>
  );
};
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const spin = easeOut(clamp(t / (len - 2))) * 160;
  return <WheelShot t={t} len={len} spin={spin} hand={<Arm a={(-20 + spin) * (Math.PI / 180)} />} />;
};
export const S7: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={160} stampT={3} />;

// ---------- S8: the lock: INSIDE ONLY ----------
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <Lock t={t} len={len} bolt={easeOut(clamp(t / 10))}>
    <text x={600} y={300} fontFamily={FONT.title} fontWeight={800} fontSize={64} fill="#F6EFE3" stroke="#1A1230" strokeWidth={8} paintOrder="stroke" opacity={clamp((t - 18) / 4)}>INSIDE</text>
    <text x={1300} y={300} fontFamily={FONT.title} fontWeight={800} fontSize={64} fill="#8A909C" stroke="#1A1230" strokeWidth={8} paintOrder="stroke" opacity={clamp((t - 30) / 4)}>OUTSIDE</text>
    <Tag x={960} y={880} t={t - 36} text="INSIDE ONLY" />
  </Lock>
);

// ---------- S9: DAY 6: you build a bed ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.22, 0.62);
  const ham = Math.abs(Math.sin(t / 2.4));
  const bedIn = t > len * 0.55;
  return (
    <Room t={t} len={len} id="d9" stage={{ ...STEEL, bed: bedIn }} cx={sp.x - 60} cy={sp.y - 20} z={[1.8, 1.9]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.6, look: -0.6, tilt: -12, armR: { a: 90 + ham * 70, b: 30 }, armL: { a: 50, b: 40 } }), face: [[0, 'happy']] }]}
      over={<Tag x={300} y={170} t={t - 2} text="DAY 6" />}>
      {!bedIn ? [0, 1, 2].map((i) => <rect key={i} x={sp.x - 260 * sp.scale + i * 40} y={sp.y + 160 * sp.scale - i * 14} width={220 * sp.scale} height={16 * sp.scale} fill="#A08060" stroke="#1A1622" strokeWidth={3} />) : null}
    </Room>
  );
};

// ---------- S10-S12: ONE BED, ONE CHAIR, ONE MUG ----------
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#3E4E6E" label="ONE BED">
    <rect x={-300} y={-40} width={600} height={140} rx={12} fill="#3A3442" stroke="#1A1622" strokeWidth={8} />
    <rect x={-290} y={-90} width={580} height={70} rx={14} fill="#6E7E9E" stroke="#1A1622" strokeWidth={6} />
    <rect x={-280} y={-140} width={170} height={60} rx={20} fill="#F2ECDE" stroke="#1A1622" strokeWidth={6} />
    <rect x={-300} y={100} width={30} height={60} fill="#2E2836" /><rect x={270} y={100} width={30} height={60} fill="#2E2836" />
  </ItemPop>
);
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#5A4A6E" label="ONE CHAIR">
    <g stroke="#2A2026" strokeWidth={22} strokeLinecap="round" fill="none">
      <path d="M -110 -260 L -110 160" /><path d="M 110 -40 L 110 160" /><path d="M -110 -40 L 110 -40" /><path d="M -110 -260 L -40 -260" />
    </g>
    <rect x={-130} y={-60} width={260} height={40} rx={10} fill="#8A6A4A" stroke="#1A1622" strokeWidth={6} />
  </ItemPop>
);
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <ItemPop t={t} len={len} bg="#6E4E3E" label="ONE MUG"><BaseMug x={0} y={160} s={6} /></ItemPop>
);

// ---------- S13: you step back and look at it ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const sp = SPOT.front;
  const back = easeOut(clamp(t / 14));
  return (
    <Room t={t} len={len} id="d13" stage={ROOM1} cx={760} cy={560} z={[1.35, 1.25]}
      who={[{ look: YOU, pose: standAt(sp, { y: sp.y + back * 30, yaw: -0.5, look: -0.7, armL: { a: 20, b: 60 }, armR: { a: 20, b: 60 } }), face: [[0, 'neutral']] }]} />
  );
};

// ---------- S14: ONE ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.1]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#14121C" />
    <Glow x={960} y={540} r={500} o={0.5} />
    <text x={960} y={760} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={560} fill="#FF8A3D" stroke="#1A1230" strokeWidth={14} paintOrder="stroke" transform={`translate(960 540) scale(${backOut(clamp(t / 5))}) translate(-960 -540)`}>1</text>
  </g>
);

// ---------- S15 / S16: you didn't plan it like that. Or did you? ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="d15" stage={ROOM1} z={[3.3, 3.5]} face={[[0, 'oops']]} pose={{ headTilt: -8, look: -0.4, armL: { a: 70, b: 80 } }} />
);
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="d16" stage={ROOM1} z={[3.8, 4.4]} face={[[0, 'neutral'], [12, 'smug']]} pose={{ look: t > 12 ? 0.9 : 0, headTilt: 4 }} dark={0.25}
    over={<Tag x={960} y={150} t={t - 16} text="OR DID YOU?" />} />
);

// ---------- S17: DAY 7: Mom takes Lily to the store ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const go = clamp((t - len * 0.6) / (len * 0.4));
  const wave = Math.sin(t / 2) * 25;
  return (
    <Room t={t} len={len} id="d17" stage={{ ...ROOM1, open: 1 }} cx={760} cy={520} z={[1.6, 1.65]}
      over={<Tag x={300} y={170} t={t - 2} text="DAY 7" />}
      who={[
        { look: MOM, pose: standAt(DOORWAY, { x: DOORWAY.x + 10, y: DOORWAY.y - go * 30, yaw: go > 0 ? -0.8 : 0.3, armR: { a: 150 + wave, b: 20 } }), face: [[0, 'happy']] },
        { look: LILY, pose: standAt(stand(R, 0.25, 0.1, 0.45), { yaw: 0.2, armL: { a: 150 - wave, b: 20 } }), face: [[0, 'happy']] },
        { look: YOU, pose: standAt(SPOT.front, { x: SPOT.front.x + 120, yaw: -0.6, look: -0.7, armL: { a: 140 + wave, b: 30 } }), face: [[0, 'neutral']] },
      ]} />
  );
};

// ---------- S18: you stand alone in the basement ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="d18" stage={{ ...ROOM1, open: 1 }} cx={960} cy={540} z={[1.15, 1.25]} dark={0.2}
    who={[{ look: YOU, pose: standAt(SPOT.mid, { armL: { a: 8, b: 0 }, armR: { a: 8, b: 0 } }), face: [[0, 'neutral']] }]} />
);

// ---------- S19: the sirens scream ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const pulse = (Math.sin(t / 3) + 1) / 2;
  const pose = standAt(SPOT.mid, { headTilt: -14, look: 0.3, armL: { a: 150, b: 120 }, armR: { a: 150, b: 120 } });
  const h = headOf(pose as { x: number; y: number; scale: number });
  return (
    <g transform={shk(t, 0, len, 4)}>
      <Room t={t} len={len} id="d19" stage={{ ...ROOM1, open: 1 }} cx={h.x} cy={h.y + 80} z={[2.0, 2.2]} who={[{ look: YOU, pose, face: [[0, 'shock']] }]} />
      <rect x={0} y={0} width={1920} height={1080} fill="#E0463A" opacity={0.12 + pulse * 0.25} style={{ mixBlendMode: 'multiply' }} />
      <text x={960} y={190} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#F6EFE3" stroke="#7A1A14" strokeWidth={12} paintOrder="stroke" transform={`rotate(${Math.sin(t) * 2} 960 190)`}>WEEOOO</text>
    </g>
  );
};

// ---------- S20: your phone: NO SIGNAL ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2632" />
    <rect x={-400} y={-400} width={2720} height={1880} fill="#E0463A" opacity={0.08 + 0.08 * Math.sin(t / 3)} />
    <g transform={`translate(960 560) rotate(-6)`}>
      <rect x={-230} y={-420} width={460} height={840} rx={60} fill="#1A1622" />
      <rect x={-200} y={-370} width={400} height={740} rx={30} fill="#3A4A6A" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-150 + i * 60} y={-60 - i * 50} width={40} height={60 + i * 50} rx={6} fill="#7E8DA6" opacity={0.35} />)}
      <path d="M -170 -230 L 90 30 M 90 -230 L -170 30" stroke="#E0463A" strokeWidth={30} strokeLinecap="round" opacity={clamp((t - 6) / 4)} />
      <text y={220} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={56} fill="#F6EFE3" opacity={clamp((t - 10) / 4)}>NO SIGNAL</text>
    </g>
  </g>
);

// ---------- S21: the open door, the stairs: RUN UP? ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <Room t={t} len={len} id="d21" stage={{ ...ROOM1, open: 1 }} cx={DOOR_C.x} cy={DOOR_C.y} z={[2.8, 3.2]}
    over={<Tag x={1400} y={200} t={t - 10} text="RUN UP?" />}>
    <Glow x={DOOR_C.x} y={DOOR_C.y - 120} r={90} o={0.5} />
  </Room>
);

// ---------- S22: go find them: a thought bubble of Mom and Lily ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s = backOut(clamp((t - 4) / 8));
  return (
    <g>
      <YouClose t={t} len={len} id="d22" stage={{ ...ROOM1, open: 1 }} z={[3.0, 3.1]} dx={-120} face={[[0, 'worried']]} pose={{ look: 0.6, headTilt: 8 }} />
      <g transform={`translate(1380 420) scale(${s})`}>
        <circle cx={-330} cy={260} r={18} fill="#F6EFE3" /><circle cx={-280} cy={200} r={28} fill="#F6EFE3" />
        <ellipse cx={0} cy={0} rx={300} ry={230} fill="#F6EFE3" stroke="#1A1622" strokeWidth={6} />
        <g clipPath="none">
          <Hero look={MOM} pose={{ ...full(t, standAt({ x: -60, y: -10, scale: 0.55 }, { armR: { a: 150, b: 20 } })), ...faceAt(t, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={0} />
          <Hero look={LILY} pose={{ ...full(t, standAt({ x: 90, y: 40, scale: 0.32 }, { armL: { a: 150, b: 20 } })), ...faceAt(t, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={0} />
        </g>
      </g>
      <Tag x={1380} y={110} t={t - 14} text="GO FIND THEM?" />
    </g>
  );
};

// ---------- S23 / S24: you look at the door. You look at the stairs. ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="d23" stage={{ ...ROOM1, open: 1 }} z={[3.2, 3.3]} face={[[0, 'worried']]} pose={{ yaw: -0.5, look: -0.9 }}
    over={<Tag x={360} y={180} t={t - 6} text="DOOR" />} />
);
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="d24" stage={{ ...ROOM1, open: 1 }} z={[3.2, 3.3]} face={[[0, 'worried']]} pose={{ yaw: 0.5, look: 0.9, headTilt: -6 }}
    over={<Tag x={1560} y={180} t={t - 6} text="STAIRS" />} />
);

// ---------- S25: you make a choice ----------
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <YouClose t={t} len={len} id="d25" stage={{ ...ROOM1, open: 1 }} z={[4.4, 5.0]} face={[[0, 'neutral']]} pose={{ headTilt: 0, look: 0, blink: t > 10 && t < 14 ? 1 : 0 }} dark={0.35} />
);

// ---------- S26: you close the door ----------
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const shut = easeOut(clamp((t - 6) / (len - 10)));
  const sp = stand(R, 0.3, 0.12);
  return (
    <Room t={t} len={len} id="d26" stage={{ ...ROOM1, open: 1 - shut }} cx={DOOR_C.x + 80} cy={DOOR_C.y + 20} z={[2.0, 2.1]}
      who={[{ look: YOU, pose: standAt(sp, { yaw: -0.8, look: -0.9, tilt: -10, armL: { a: 95, b: 10 }, armR: { a: 85, b: 15 } }), face: [[0, 'neutral']] }]} />
  );
};

// ---------- S27: CLICK ----------
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <Lock t={t} len={len} bolt={easeOut(clamp(t / 4))}>
    <text x={960} y={260} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={150} fill="#F6EFE3" stroke="#1A1230" strokeWidth={12} paintOrder="stroke" transform={`translate(960 220) scale(${backOut(clamp((t - 3) / 5))}) translate(-960 -220)`}>CLICK</text>
  </Lock>
);

// ---------- S28: SEALED ----------
export const S28: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={160} stampT={4} dark={0.3} />;

// ---------- S29: somewhere across town ----------
export const S29: React.FC<ShotProps> = ({ t, len }) => {
  const run = easeOut(clamp((t - 4) / 24));
  const a = { x: 460, y: 700 };
  const b = { x: 1460, y: 380 };
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.05]]))}>
      <Schematic t={t + 300} id="d29" />
      {Array.from({ length: 9 }).map((_, i) => <rect key={i} x={200 + i * 180} y={520 + ((i * 37) % 3) * 60 - 200} width={120} height={160 + ((i * 53) % 4) * 60} fill="none" stroke={SCH.dim} strokeWidth={3} opacity={0.5} />)}
      <path d={`M ${a.x} ${a.y} Q 960 760 ${lerp(a.x, b.x, run)} ${lerp(a.y, b.y, run)}`} stroke={SCH.live} strokeWidth={8} strokeDasharray="20 14" fill="none" />
      <circle cx={a.x} cy={a.y} r={22} fill={SCH.line} />
      <SchLabel x={a.x} y={a.y + 80} t={t - 2} text="YOU" />
      <circle cx={b.x} cy={b.y} r={26} fill={SCH.live} opacity={run} />
      <SchLabel x={b.x} y={b.y - 60} t={t - 22} text="STORE" color={SCH.live} />
      <SchLabel x={960} y={170} t={t - 6} text="ACROSS TOWN" size={56} />
    </g>
  );
};

// ---------- S30: Lily is humming ----------
export const S30: React.FC<ShotProps> = ({ t, len }) => {
  const lp = { x: 900, y: 640, scale: 0.75 };
  const mp = { x: 1180, y: 560, scale: 1.0 };
  const sway = Math.sin(t / 5) * 6;
  return (
    <g transform={camT(980, 520, kf(t, [[0, 1.15], [len, 1.25]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#5A6A7A" />
      {Array.from({ length: 6 }).map((_, i) => [0, 1, 2].map((j) => <rect key={`${i}${j}`} x={-280 + i * 420} y={150 + j * 110} width={320} height={70} fill={['#C2563E', '#E9C46A', '#5E8C4E'][(i + j) % 3]} opacity={0.5} />))}
      <rect x={-400} y={820} width={2720} height={600} fill="#8A8E96" />
      <Hero look={MOM} pose={{ ...full(t, standAt(mp, { yaw: -0.4, look: -0.3, armR: { a: 40, b: 30 } })), ...faceAt(t, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={1} />
      <Hero look={LILY} pose={{ ...full(t, standAt(lp, { tilt: sway, headTilt: sway, armL: { a: 30 + sway * 3, b: 30 }, armR: { a: 30 - sway * 3, b: 30 } })), ...faceAt(t, [[0, 'happy']]), blink: 1 } as Pose} rimId="rimR" shadow={1} />
      {[0, 1, 2].map((i) => {
        const ph = ((t + i * 14) % 42) / 42;
        return <text key={i} x={lp.x + 80 + ph * 160 + i * 20} y={lp.y - 220 - ph * 160} fontFamily={FONT.title} fontSize={70} fill="#F6EFE3" stroke="#1A1230" strokeWidth={6} paintOrder="stroke" opacity={Math.sin(ph * Math.PI)}>{i % 2 ? '♫' : '♪'}</text>;
      })}
    </g>
  );
};
