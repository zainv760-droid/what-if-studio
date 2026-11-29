import React from 'react';
import {
  Hero, Pose, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, camT, LOOKS, LEG_LEN,
  Basement, BasementStage, Tally, Glow, stand, Foreground, Can,
  SCH, SchLabel, FONT, ShotProps, rnd,
} from '../../engine';
import { headOf } from '../wake-p01/shots';
import { full } from '../wake-p02/shots';
import { YOU, standAt, WheelShot, RED } from '../bunker-p01/shots';
import { Card, SchFrame } from '../bunker-p05/shots';
import { Lock } from '../bunker-p04/shots';
import { R, GP, Rm, YC, BigCan, INK, SKIN, LIVED } from '../bunker-p08/shots';
import { GrantFig } from '../bunker-p09/shots';
import { Hand } from '../bunker-p11/shots';
import { DoorLight, Cart, Silhouette, DOOR_C, LIGHT } from '../bunker-p12/shots';

// "bunker" part 13 (the ending): "Mr. Grant steps inside". p12 ended on Grant in the doorway with two men + carts. Now he
// walks in, his men tear open the rice and stack the cans onto carts, Mom pulls Lily close, "You can't" / "Of course I can",
// you opened everything. Lily squeezes your hand (sorry), Mom is angry at HIM. He picks up Gary ("Cute"), walks to the steel
// door and pulls it shut: click, the lock only works from the inside and he is on the inside. "Sealed." (stamp). Then the CTA
// (comments: opened the door or stayed sealed? subscribe, bell) and the dark last line: the lock still works, you are not
// holding the key, how long can this much food feed this many mouths. Ends on the closed door.

const ST: BasementStage = { ...LIVED, tally: 170 };
const OP: BasementStage = { ...ST, open: 1 };
const MOMLOOK = LOOKS.mom;
const LILYLOOK = LOOKS.sis;
const SUITLOOK = LOOKS.suit;
const GRAY = '#2B2F3A';
const LK = 0.62 * 0.7;

// where everybody stands
const YP = stand(R, 0.64, 0.5);
const MP = stand(R, 0.5, 0.58);
const LP = stand(R, 0.575, 0.62, LK);
const hd = (p: { x: number; y: number; scale: number }) => headOf({ x: p.x, y: p.y, scale: p.scale });
const feetOf = (p: { y: number; scale: number }) => p.y + LEG_LEN * p.scale;

type W = { look: typeof YOU; pose: Partial<Pose>; face: [number, any][]; o?: number };
/** you + Lily + Mom in the huddle (Mom's arms round Lily). */
const huddle = (t: number, o: { you?: [number, any][]; mom?: [number, any][]; lil?: [number, any][]; yaw?: number } = {}): W[] => [
  { look: YOU, pose: standAt(YP, { yaw: o.yaw ?? -0.55, look: -0.8, armL: { a: 12, b: 4 }, armR: { a: 12, b: 4 } }), face: o.you ?? [[0, 'shock']] },
  { look: MOMLOOK, pose: standAt(MP, { yaw: 0.1, look: -0.5, tilt: 3, armL: { a: -38, b: 10 }, armR: { a: 40, b: -2 } }), face: o.mom ?? [[0, 'worried']] },
  { look: LILYLOOK, pose: standAt(LP, { yaw: -0.2, look: -0.4, headTilt: 3, armL: { a: 30, b: 20 }, armR: { a: 30, b: 20 } }), face: o.lil ?? [[0, 'worried']] },
];

const GrantAt: React.FC<{ t: number; u: number; w: number; grin?: number; tilt?: number; yaw?: number; k?: number; arm?: Partial<Pose> }> = ({ t, u, w, grin = 1, tilt = 0, yaw = 0, k = 0.62, arm }) => {
  const g = stand(R, u, w, k);
  return <GrantFig t={t} x={g.x} s={g.scale} feet={feetOf(g)} grin={grin} tilt={tilt} yaw={yaw} arm={arm} />;
};

const Sack: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 180 Q -170 -40 -120 -170 L -90 -200 L 90 -200 L 120 -170 Q 170 -40 150 180 Z" fill="#EDE6D6" stroke={INK} strokeWidth={8} />
    <text y={40} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={90} fill="#C0392B">RICE</text>
  </g>
);

const CAN_S = GP.s * 1.1;
const CANCOL = ['#C2563E', '#E9C46A', '#6AA84F', '#3E6E9C'];

// ---------------------------------------------------------------- S1: Mr. Grant steps inside (wide)
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / len));
  return (
    <Rm t={t} len={len} id="r1" stage={OP} cx={960} cy={560} z={[1.0, 1.06]} back={<DoorLight k={1} open={1} />} who={huddle(t)}>
      <GrantAt t={t} u={lerp(0.17, 0.25, k)} w={lerp(0.04, 0.13, k)} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S2: his clean shoes step onto the floor (insert)
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const g = stand(R, 0.25, 0.14, 0.62);
  const f = feetOf(g);
  const sw = Math.sin(t * 0.32);
  return (
    <Rm t={t} len={len} id="r2" stage={OP} cx={g.x} cy={f - 70} z={[4.4, 4.8]} back={<DoorLight k={1} open={1} />}>
      <GrantFig t={t} x={g.x - 10 + t * 0.8} s={g.scale} feet={f} grin={0} arm={{ legL: { a: 22 * sw, b: -6 }, legR: { a: -22 * sw, b: -6 } }} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S3: his men follow with carts (wide)
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 2)));
  const a = stand(R, lerp(0.15, 0.3, k), lerp(0.02, 0.12, k), 0.58);
  const b = stand(R, lerp(0.12, 0.21, k), lerp(0.0, 0.06, k), 0.58);
  return (
    <Rm t={t} len={len} id="r3" stage={OP} cx={960} cy={570} z={[1.15, 1.3]} back={<DoorLight k={1} open={1} />} who={huddle(t)}>
      <Silhouette t={t} x={b.x} feet={feetOf(b)} s={b.scale} yaw={0.4} />
      <Cart x={b.x + 80} y={feetOf(b) + 6} s={0.34} />
      <Silhouette t={t} x={a.x} feet={feetOf(a)} s={a.scale} yaw={0.4} />
      <Cart x={a.x + 80} y={feetOf(a) + 6} s={0.34} />
      <GrantAt t={t} u={0.3} w={0.2} yaw={0.3} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S4: they tear open the rice (insert)
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / 20));
  const sx = (n: number) => 960 + n * 2.3;
  const sy = (n: number) => 640 + n * 2.3;
  return (
    <Card t={t} len={len} bg="#2A1A1E" glow="#FFB39A">
      <g transform="translate(960 640)"><Sack s={2.3} /></g>
      {/* the rip along the top */}
      <path d={`M ${sx(-100)} ${sy(-200)} L ${sx(-100 + 200 * k)} ${sy(-200 + (k > 0 ? 18 : 0))}`} stroke="#0E0A10" strokeWidth={22} strokeLinecap="round" />
      <path d={`M ${sx(-100)} ${sy(-200)} L ${sx(-100 + 200 * k)} ${sy(-186)}`} stroke="#FFF6E0" strokeWidth={7} strokeDasharray="22 14" strokeLinecap="round" />
      {/* rice pouring out */}
      {Array.from({ length: 70 }).map((_, i) => {
        const sp = 5 + rnd(3, i) * 5;
        const y = 330 + ((t * sp + rnd(5, i) * 700) % 640);
        const x = 960 + (rnd(7, i) - 0.5) * 280 * (0.4 + (y - 330) / 640) + Math.sin(t * 0.1 + i) * 6;
        return <ellipse key={i} cx={x} cy={y} rx={13} ry={5} transform={`rotate(${rnd(9, i) * 180} ${x} ${y})`} fill="#FFFBEF" stroke="#7A6A52" strokeWidth={2} opacity={clamp((t - 6) / 5)} />;
      })}
      <ellipse cx={960} cy={1000} rx={lerp(120, 460, clamp(t / 40))} ry={lerp(20, 80, clamp(t / 40))} fill="#FFFBEF" stroke="#7A6A52" strokeWidth={4} />
      {/* two dark sleeves pull the top open */}
      <Hand x={lerp(870, 700, k)} y={lerp(230, 250, k)} s={0.8} rot={180 + lerp(8, 22, k)} sleeve="#1C1A24" />
      <Hand x={lerp(1050, 1220, k)} y={lerp(230, 250, k)} s={0.8} rot={180 - lerp(8, 22, k)} sleeve="#1C1A24" />
    </Card>
  );
};

// ---------------------------------------------------------------- S5: they stack the cans (medium, snack wall)
const WALL = R.P(0.97, 0.55, 0.3);
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const m1 = stand(R, 0.88, 0.5, 0.58);
  const m2 = stand(R, 0.8, 0.62, 0.58);
  const ct = stand(R, 0.72, 0.52, 0.58);
  const cx0 = ct.x;
  const cy0 = feetOf(ct) + 6;
  return (
    <Rm t={t} len={len} id="r5" stage={{ ...OP, snacks: lerp(0.7, 0.4, clamp(t / len)) }} cx={WALL.x - 200} cy={WALL.y - 20} z={[1.5, 1.75]} back={<DoorLight k={1} open={1} />}>
      <Cart x={cx0} y={cy0} s={0.4} />
      <Silhouette t={t} x={m1.x} feet={feetOf(m1)} s={m1.scale} yaw={0.7} />
      <Silhouette t={t} x={m2.x} feet={feetOf(m2)} s={m2.scale} yaw={0.7} />
      {[0, 1, 2, 3].map((i) => {
        const ph = (t * 0.06 + i / 4) % 1;
        const x = lerp(WALL.x - 40, cx0, ph);
        const y = lerp(WALL.y - 40, cy0 - 90, ph) - Math.sin(Math.PI * ph) * 150;
        return <Can key={i} x={x} y={y} s={CAN_S * 0.9} label={CANCOL[i]} />;
      })}
    </Rm>
  );
};

// ---------------------------------------------------------------- S6: cans drop into the cart (insert)
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#26202C" glow="#FFD59A">
    <rect x={-400} y={980} width={2720} height={400} fill="#14101A" />
    <Cart x={960} y={1010} s={3.0} />
    {Array.from({ length: 6 }).map((_, i) => {
      const row = Math.floor(i / 3);
      const col = i % 3;
      const target = 1010 - 510 - row * 140;
      const at = i * 4;
      const k = easeIn(clamp((t - at) / 7));
      return <Can key={i} x={960 + (col - 1) * 112} y={lerp(-200, target, k)} s={2.3} label={CANCOL[i % 4]} />;
    })}
  </Card>
);

// ---------------------------------------------------------------- S7: Mom pulls Lily close (medium)
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 8)));
  const lil = stand(R, lerp(0.6, 0.53, k), 0.62, LK);
  const mom = stand(R, 0.47, 0.6);
  return (
    <Rm t={t} len={len} id="r7" stage={OP} cx={(mom.x + lil.x) / 2 + 40} cy={mom.y - 40} z={[1.9, 2.1]} back={<DoorLight k={1} open={1} />}
      who={[
        { look: YOU, pose: standAt(YP, { yaw: -0.55, look: -0.8, armL: { a: 12, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'shock']] },
        { look: MOMLOOK, pose: standAt(mom, { yaw: 0.2, look: 0.3, tilt: 5 * k, armL: { a: lerp(10, -38, k), b: 10 }, armR: { a: lerp(10, 40, k), b: -2 } }), face: [[0, 'worried']] },
        { look: LILYLOOK, pose: standAt(lil, { yaw: -0.15, look: -0.3, headTilt: 3 * k, armL: { a: lerp(8, 30, k), b: lerp(0, 20, k) }, armR: { a: lerp(8, 30, k), b: lerp(0, 20, k) } }), face: [[0, 'worried']] },
      ]} />
  );
};

// ---------------------------------------------------------------- S8: "You can't," you say
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r8" stage={OP} z={[3.2, 3.5]} dx={-30} face={[[0, 'worried'], [20, 'shock']]}
    pose={{ yaw: -0.45, look: -0.9, headTilt: -3 }}
    over={<rect x={0} y={0} width={1920} height={1080} fill={LIGHT} opacity={0.1} style={{ mixBlendMode: 'screen' }} />} />
);

// ---------------------------------------------------------------- S9: "Of course I can" (Grant close-up)
const GC = stand(R, 0.3, 0.2, 0.62);
const GCH = { x: GC.x, y: GC.y - 176 * GC.scale };
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r9" stage={OP} cx={GCH.x} cy={GCH.y + 40} z={[3.4, 3.7]} back={<DoorLight k={1} open={1} />}>
    <GrantAt t={t} u={0.3} w={0.2} grin={kf(t, [[0, 0.6], [10, 1]])} tilt={kf(t, [[0, -2], [len, 3]])} />
  </Rm>
);

// ---------------------------------------------------------------- S10: "he says gently" (you and Grant)
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const you = stand(R, 0.66, 0.48);
  return (
    <Rm t={t} len={len} id="r10" stage={OP} cx={lerp(GC.x, you.x, 0.5)} cy={you.y - 60} z={[1.9, 2.1]} back={<DoorLight k={1} open={1} />}
      who={[{ look: YOU, pose: standAt(you, { yaw: -0.6, look: -0.9, armL: { a: 12, b: 4 }, armR: { a: 12, b: 4 } }), face: [[0, 'shock']] }]}>
      <GrantAt t={t} u={0.3} w={0.2} yaw={0.45} tilt={kf(t, [[0, 0], [len, 4]])} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S11: "You opened the door."
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r11" stage={OP} z={[3.4, 3.7]} dx={-40} dark={0.05} face={[[0, 'shock'], [20, 'worried']]}
    pose={{ yaw: -0.5, look: -0.9, headTilt: kf(t, [[0, 0], [len, -4]]) }} />
);

// ---------------------------------------------------------------- S12: "Your stomach drops" (medium, self-hug, sink)
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const sp = stand(R, 0.55, 0.55);
  const k = easeOut(clamp((t - 10) / 14));
  return (
    <Rm t={t} len={len} id="r12" stage={{ ...OP, snacks: 0.4 }} cx={sp.x} cy={lerp(sp.y - 90, sp.y - 50, k)} z={[2.0, 2.2]}
      back={<DoorLight k={1} open={1} />}
      who={[{ look: YOU, pose: standAt(sp, { y: sp.y + LEG_LEN * sp.scale * 0.1 * k, yaw: -0.2, look: -0.4, tilt: 4 * k, headTilt: -6 * k, squash: 0.07 * k, armL: { a: lerp(12, -15, k), b: lerp(4, -80, k) }, armR: { a: lerp(12, -15, k), b: lerp(4, -80, k) } }), face: [[0, 'shock'], [14, 'tired']] }]}
      over={<rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.35 * k} />} />
  );
};

// ---------------------------------------------------------------- S13: "You didn't just open a door" (the open door, light)
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r13" stage={{ ...OP, snacks: 0.4 }} cx={DOOR_C.x + 20} cy={DOOR_C.y + 10} z={[2.1, 2.5]} back={<DoorLight k={1} open={1} />}
    over={
      <Foreground blur={10}>
        <g fill="#14101C">
          <circle cx={1500} cy={780} r={120} />
          <path d="M 1250 1100 Q 1330 930 1500 930 Q 1680 930 1760 1100 Z" />
        </g>
      </Foreground>
    }>
    <GrantAt t={t} u={0.2} w={0.1} yaw={0.4} />
  </Rm>
);

// ---------------------------------------------------------------- S14: "You opened everything" (wide, the room being emptied)
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / len));
  const a = stand(R, 0.88, 0.5, 0.58);
  const b = stand(R, 0.8, 0.62, 0.58);
  const ct = stand(R, 0.72, 0.52, 0.58);
  const c1 = stand(R, 0.26, 0.2, 0.58);
  return (
    <Rm t={t} len={len} id="r14" stage={{ ...OP, snacks: lerp(0.4, 0.08, k), barrels: 3 }} cx={960} cy={560} z={[1.0, 1.0]} back={<DoorLight k={1} open={1} />} who={huddle(t)}
      over={<rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.28 * k} />}>
      <Cart x={ct.x} y={feetOf(ct) + 6} s={0.4} />
      <Silhouette t={t} x={a.x} feet={feetOf(a)} s={a.scale} yaw={0.7} />
      <Silhouette t={t} x={b.x} feet={feetOf(b)} s={b.scale} yaw={0.7} />
      <Cart x={c1.x + 60} y={feetOf(c1) + 6} s={0.34} />
      <GrantAt t={t} u={0.3} w={0.2} yaw={0.3} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S15: Lily squeezes your hand (insert)
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const sq = easeOut(clamp((t - 14) / 8));
  return (
    <Card t={t} len={len} bg="#2A2430" glow="#FFB7A0">
      <Hand x={lerp(760, 800, sq)} y={680} s={1.3} rot={-12} sleeve={YOU.jacket} />
      <Hand x={lerp(1260, 1000, easeOut(clamp(t / 14)))} y={lerp(740, 720, sq)} s={0.95 + 0.04 * sq} rot={lerp(16, 8, sq)} sleeve={LILYLOOK.jacket} />
      <circle cx={900} cy={470} r={lerp(30, 150, sq)} fill="none" stroke="#FFD7A0" strokeWidth={8} opacity={(1 - sq) * clamp((t - 14) / 3) * 0.7} />
    </Card>
  );
};

// ---------------------------------------------------------------- S16: Lily looks sorry (close-up)
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const h = hd(LP);
  return (
    <Rm t={t} len={len} id="r16" stage={OP} cx={h.x + 10} cy={h.y + 14} z={[5.4, 5.8]} back={<DoorLight k={1} open={1} />}
      who={[{ look: LILYLOOK, pose: standAt(LP, { yaw: -0.3, look: kf(t, [[0, -0.8], [len, -0.3]]), headTilt: 7, armL: { a: 20, b: 20 }, armR: { a: 20, b: 20 } }), face: [[0, 'worried']] }]} />
  );
};

// ---------------------------------------------------------------- S17: Mom looks angry (close-up)
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const h = hd(MP);
  return (
    <Rm t={t} len={len} id="r17" stage={OP} cx={h.x} cy={h.y + 30} z={[3.4, 3.7]} back={<DoorLight k={1} open={1} />}
      who={[{ look: MOMLOOK, pose: standAt(MP, { yaw: -0.35, look: -0.9, headTilt: kf(t, [[0, 0], [len, 7]]), armL: { a: 8, b: 2 }, armR: { a: 8, b: 2 } }), face: [[0, 'angry']] }]}
      over={<rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={0.16 * clamp(t / 14)} style={{ mixBlendMode: 'multiply' }} />} />
  );
};

// ---------------------------------------------------------------- S18: "Not at you" (you, a glance to Mom)
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <YC t={t} len={len} id="r18" stage={OP} z={[3.3, 3.6]} dx={-30} face={[[0, 'worried'], [10, 'neutral']]}
    pose={{ yaw: kf(t, [[0, -0.2], [10, 0.5]], easeOut), look: kf(t, [[0, -0.2], [10, 0.9]], easeOut), headTilt: 2 }} />
);

// ---------------------------------------------------------------- S19: "At him" (Mom glares at Grant)
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const h = hd(MP);
  const k = easeOut(clamp(t / len));
  return (
    <Rm t={t} len={len} id="r19" stage={OP} cx={lerp(h.x, GCH.x + 110, k * 0.6)} cy={h.y + 70} z={[2.4, 2.8]} back={<DoorLight k={1} open={1} />}
      who={[{ look: MOMLOOK, pose: standAt(MP, { yaw: -0.5, look: -1, headTilt: 7, armL: { a: 8, b: 2 }, armR: { a: 8, b: 2 } }), face: [[0, 'angry']] }]}
      over={<rect x={0} y={0} width={1920} height={1080} fill={RED} opacity={0.2} style={{ mixBlendMode: 'multiply' }} />}>
      <GrantAt t={t} u={0.3} w={0.2} yaw={0.5} grin={1} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S20: he picks up Gary (insert)
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp((t - 6) / 16));
  const y = lerp(760, 560, k);
  return (
    <Card t={t} len={len} bg="#2A2430" glow="#FFD59A">
      <rect x={-400} y={840} width={2720} height={600} fill="#4A3A34" />
      <BigCan x={900} y={y} s={7} face="calm" />
      <Hand x={lerp(1330, 1160, clamp(t / 8))} y={y - 140} s={1.0} rot={-90} sleeve={GRAY} />
    </Card>
  );
};

// ---------------------------------------------------------------- S21: he studies the label (insert)
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const turn = Math.sin(t * 0.07) * 0.2;
  return (
    <Card t={t} len={len} bg="#2A2430" glow="#FFD59A">
      <g transform={`translate(960 520) scale(${1 + turn * 0.04}) rotate(${turn * 14})`}>
        <BigCan x={0} y={300} s={8} />
      </g>
      <Hand x={1400} y={620} s={1.05} rot={-90} sleeve={GRAY} />
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.15} />
    </Card>
  );
};

// ---------------------------------------------------------------- S22: he sets him down (insert, on the crate)
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeIn(clamp(t / 10));
  const dy = lerp(-30, 0, k) - Math.max(0, Math.sin(clamp((t - 10) / 6) * Math.PI)) * 2;
  const away = easeOut(clamp((t - 14) / 12));
  return (
    <Rm t={t} len={len} id="r22" stage={{ ...OP, gary: false }} cx={GP.x} cy={GP.y - 26} z={[7.4, 7.8]}>
      <g transform={`translate(0 ${dy})`}>
        <Can x={GP.x} y={GP.y} s={GP.s} label="#B5642E" face="side" />
      </g>
      <Hand x={GP.x + 28 + away * 40} y={GP.y - 38 + dy - away * 24} s={0.16} rot={-90} sleeve={GRAY} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S23: "Cute," he says (Grant close-up)
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r23" stage={OP} cx={GCH.x + 10} cy={GCH.y + 36} z={[4.0, 4.4]} back={<DoorLight k={1} open={1} />}>
    <GrantAt t={t} u={0.3} w={0.2} grin={1} tilt={kf(t, [[0, 2], [len, 7]])} />
  </Rm>
);

// ---------------------------------------------------------------- S24: he walks to the steel door (wide, pan)
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp(t / (len - 2)));
  const a = stand(R, 0.88, 0.5, 0.58);
  const ct = stand(R, 0.72, 0.52, 0.58);
  return (
    <Rm t={t} len={len} id="r24" stage={{ ...OP, snacks: 0.08 }} cx={lerp(960, DOOR_C.x + 360, k * 0.7)} cy={570} z={[1.15, 1.45]} back={<DoorLight k={1} open={1} />} who={huddle(t)}>
      <Cart x={ct.x} y={feetOf(ct) + 6} s={0.4} />
      <Silhouette t={t} x={a.x} feet={feetOf(a)} s={a.scale} yaw={0.7} />
      <GrantAt t={t} u={lerp(0.3, 0.19, k)} w={lerp(0.2, 0.08, k)} yaw={-0.5} arm={{ legL: { a: 20 * Math.sin(t * 0.3), b: -6 }, legR: { a: -20 * Math.sin(t * 0.3), b: -6 } }} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S25: he pulls it shut (medium; light dies)
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const o = 1 - easeIn(clamp((t - 6) / 24));
  const gx = 0.19;
  return (
    <Rm t={t} len={len} id="r25" stage={{ ...ST, snacks: 0.08, open: o }} cx={DOOR_C.x + 110} cy={DOOR_C.y + 30} z={[1.9, 2.1]} back={<DoorLight k={o} open={o} />}
      over={<rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.45 * (1 - o)} />}>
      <GrantAt t={t} u={gx} w={0.08} yaw={-0.5} grin={0.4} arm={{ armL: { a: -50, b: 10 } }} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S26: click (the lock)
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <Lock t={t} len={len} bolt={easeOut(clamp((t - 4) / 5))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.15} />
  </Lock>
);

// ---------------------------------------------------------------- S27: the lock works from the inside only (schematic)
export const S27: React.FC<ShotProps> = ({ t, len }) => {
  const lk = backOut(clamp((t - 14) / 8));
  return (
    <SchFrame t={t} len={len} id="r27">
      {/* the wall, the door gap, the lock on the inside */}
      <rect x={930} y={100} width={60} height={300} fill="#1E2A44" stroke={SCH.line} strokeWidth={6} />
      <rect x={930} y={680} width={60} height={300} fill="#1E2A44" stroke={SCH.line} strokeWidth={6} />
      <rect x={930} y={400} width={60} height={280} fill="#3A4A6A" stroke={SCH.line} strokeWidth={6} />
      <g transform={`translate(1090 540) scale(${lk})`}>
        <rect x={-46} y={-34} width={92} height={68} rx={10} fill="#E9C46A" stroke={INK} strokeWidth={6} />
        <path d="M -26 -34 L -26 -70 Q -26 -100 0 -100 Q 26 -100 26 -70 L 26 -34" fill="none" stroke={SCH.line} strokeWidth={10} />
      </g>
      <SchLabel x={560} y={300} t={t - 2} text="OUTSIDE" size={64} color="#9AA6C0" />
      <SchLabel x={1370} y={300} t={t - 8} text="INSIDE" size={64} color="#7CE0A0" />
      <SchLabel x={1370} y={780} t={t - 22} text="ONLY" size={90} color="#FF9A5A" />
      <path d="M 700 540 L 880 540" stroke="#FF9A5A" strokeWidth={10} strokeLinecap="round" strokeDasharray="20 18" opacity={clamp((t - 24) / 6) * 0.9} />
      <g opacity={clamp((t - 24) / 6)}><path d="M 700 500 L 660 580 M 660 500 L 700 580" stroke={RED} strokeWidth={14} strokeLinecap="round" transform="translate(130 0)" /></g>
    </SchFrame>
  );
};

// ---------------------------------------------------------------- S28: and he's on the inside (wide, door shut)
export const S28: React.FC<ShotProps> = ({ t, len }) => {
  const a = stand(R, 0.88, 0.5, 0.58);
  const ct = stand(R, 0.72, 0.52, 0.58);
  return (
    <Rm t={t} len={len} id="r28" stage={{ ...ST, snacks: 0.08 }} cx={960} cy={560} z={[1.0, 1.1]} bulb={0.85} dark={0.1} who={huddle(t, { you: [[0, 'worried']] })}>
      <Cart x={ct.x} y={feetOf(ct) + 6} s={0.4} />
      <Silhouette t={t} x={a.x} feet={feetOf(a)} s={a.scale} yaw={0.7} dim={0.3} />
      <GrantAt t={t} u={0.19} w={0.1} yaw={0.5} grin={kf(t, [[0, 0], [24, 1]])} />
    </Rm>
  );
};

// ---------------------------------------------------------------- S29: Mr. Grant smiles (close-up, door shut)
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r29" stage={{ ...ST, snacks: 0.08 }} cx={GCH.x - 80} cy={GCH.y + 40} z={[3.4, 3.8]} bulb={0.85} dark={0.12}>
    <GrantAt t={t} u={0.3} w={0.2} grin={kf(t, [[0, 0.3], [16, 1]])} tilt={kf(t, [[0, 0], [len, 5]])} />
  </Rm>
);

// ---------------------------------------------------------------- S30: Sealed (the stamp)
export const S30: React.FC<ShotProps> = ({ t, len }) => <WheelShot t={t} len={len} spin={200} stampT={4} dark={0.1} />;

// ---------------------------------------------------------------- CTA cards
const Avatar: React.FC<{ x: number; y: number; c: string }> = ({ x, y, c }) => (
  <g><circle cx={x} cy={y} r={42} fill={c} stroke={INK} strokeWidth={6} /><circle cx={x} cy={y - 8} r={14} fill="#FFFFFF" opacity={0.85} /><path d={`M ${x - 24} ${y + 30} Q ${x} ${y + 4} ${x + 24} ${y + 30}`} fill="#FFFFFF" opacity={0.85} /></g>
);
const Comment: React.FC<{ y: number; t: number; at: number; c: string; w1: number; w2: number }> = ({ y, t, at, c, w1, w2 }) => {
  const k = backOut(clamp((t - at) / 6));
  return (
    <g transform={`translate(${lerp(-120, 0, k)} 0)`} opacity={clamp((t - at) / 4)}>
      <rect x={380} y={y - 70} width={1160} height={150} rx={26} fill="#2A3350" stroke="#46557F" strokeWidth={4} />
      <Avatar x={470} y={y + 5} c={c} />
      <rect x={560} y={y - 28} width={w1} height={26} rx={13} fill="#C9D3F0" />
      <rect x={560} y={y + 18} width={w2} height={22} rx={11} fill="#7C89B0" />
    </g>
  );
};
const Door: React.FC<{ open: number; col: string }> = ({ open, col }) => (
  <g stroke={INK} strokeWidth={10} strokeLinejoin="round">
    <rect x={720} y={190} width={480} height={680} rx={10} fill={open > 0 ? '#FFF3D2' : '#14121C'} />
    {open > 0 ? <Glow x={960} y={540} r={520} o={0.8} /> : null}
    <path d={`M 720 190 L ${720 + 480 * (1 - open * 0.8)} ${190 + open * 24} L ${720 + 480 * (1 - open * 0.8)} ${870 - open * 24} L 720 870 Z`} fill={col} />
    {open === 0 ? <circle cx={960} cy={530} r={80} fill="none" stroke="#C9CCD2" strokeWidth={14} /> : <circle cx={720 + 480 * (1 - open * 0.8) - 40} cy={540} r={14} fill="#E9C46A" />}
  </g>
);

// S31: COMMENTS
export const S31: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#1B2036" glow="#8FA8FF">
    <text x={380} y={150} fontFamily={FONT.ui} fontSize={52} fill="#C9D3F0" letterSpacing={8} opacity={clamp(t / 4)}>COMMENTS</text>
    <Comment y={330} t={t} at={2} c="#E9A33A" w1={620} w2={380} />
    <Comment y={560} t={t} at={7} c="#6AA84F" w1={480} w2={700} />
    <Comment y={790} t={t} at={12} c="#C0508A" w1={700} w2={260} />
  </Card>
);
// S32: opened the door
export const S32: React.FC<ShotProps> = ({ t, len }) => {
  const o = easeOut(clamp(t / 10));
  return (
    <Card t={t} len={len} bg="#2A3A5A" glow="#FFF3D2">
      <Door open={o} col="#8A909C" />
      <text x={960} y={990} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={96} fill="#FFF3D2" stroke="#1A1230" strokeWidth={10} paintOrder="stroke" opacity={clamp((t - 4) / 4)}>OPENED IT</text>
    </Card>
  );
};
// S33: stayed sealed
export const S33: React.FC<ShotProps> = ({ t, len }) => (
  <Card t={t} len={len} bg="#2A3040" glow="#8FB8FF">
    <Door open={0} col="#8A909C" />
    <g transform={`rotate(${easeOut(clamp(t / 14)) * 120} 960 530)`}>
      {[0, 1, 2, 3].map((i) => <path key={i} d="M 960 530 L 960 460" stroke="#C9CCD2" strokeWidth={14} strokeLinecap="round" transform={`rotate(${i * 90} 960 530)`} />)}
    </g>
    <text x={960} y={990} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={96} fill="#CFE0FF" stroke="#1A1230" strokeWidth={10} paintOrder="stroke" opacity={clamp((t - 4) / 4)}>STAYED SEALED</text>
  </Card>
);
// S34: tell me why (typing)
export const S34: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / (len - 4));
  return (
    <Card t={t} len={len} bg="#1B2036" glow="#8FA8FF">
      <rect x={320} y={380} width={1280} height={300} rx={30} fill="#2A3350" stroke="#46557F" strokeWidth={5} />
      <Avatar x={420} y={470} c="#3E9CC0" />
      {[0, 1, 2].map((i) => <rect key={i} x={520} y={440 + i * 62} width={Math.max(0, lerp(0, [860, 980, 620][i], clamp(k * 3 - i)))} height={28} rx={14} fill="#C9D3F0" />)}
      <rect x={520 + lerp(0, 860, clamp(k * 3)) * (k < 0.33 ? 1 : 0) + (k >= 0.33 ? (k < 0.66 ? lerp(0, 980, clamp(k * 3 - 1)) : lerp(0, 620, clamp(k * 3 - 2))) : 0) + 14} y={Math.min(2, Math.floor(k * 3)) * 62 + 436} width={8} height={38} fill="#FFFFFF" opacity={Math.floor(t / 6) % 2 ? 0.2 : 1} />
      <g transform="translate(1500 640)"><circle r={44} fill="#4A6CF0" /><path d="M -16 -16 L 22 0 L -16 16 L -10 0 Z" fill="#FFFFFF" /></g>
    </Card>
  );
};
// S35: subscribe
export const S35: React.FC<ShotProps> = ({ t, len }) => {
  const press = clamp((t - 22) / 4);
  const done = t > 26;
  return (
    <Card t={t} len={len} bg="#1E1620" glow="#FF6A5A">
      <g transform={`translate(960 540) scale(${backOut(clamp(t / 6)) * (1 - 0.05 * Math.sin(press * Math.PI))})`}>
        <rect x={-420} y={-110} width={840} height={220} rx={110} fill={done ? '#4A4552' : '#E0302A'} stroke={INK} strokeWidth={10} />
        <text y={36} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={104} fill="#FFFFFF" letterSpacing={4}>{done ? 'SUBSCRIBED' : 'SUBSCRIBE'}</text>
      </g>
      <g transform={`translate(${lerp(1500, 1130, easeOut(clamp((t - 8) / 14)))} ${lerp(980, 620, easeOut(clamp((t - 8) / 14)))}) rotate(-20) scale(${1 - 0.1 * press})`}>
        <path d="M 0 0 L 0 120 L 34 92 L 62 150 L 88 138 L 60 82 L 104 78 Z" fill="#FFFFFF" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </g>
    </Card>
  );
};
// S36: the bell
export const S36: React.FC<ShotProps> = ({ t, len }) => {
  const swing = Math.sin(t * 0.45) * 16 * clamp(t / 10) * Math.exp(-t / 90);
  return (
    <Card t={t} len={len} bg="#1E1620" glow="#FFD59A">
      <g transform={`translate(960 330) rotate(${swing} 0 -200)`}>
        <path d="M -150 280 Q -140 40 0 20 Q 140 40 150 280 L 190 320 L -190 320 Z" fill="#E9C46A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <circle cx={0} cy={10} r={26} fill="#E9C46A" stroke={INK} strokeWidth={10} />
        <ellipse cx={0} cy={350} rx={44} ry={30} fill="#C79A3A" stroke={INK} strokeWidth={10} />
        <path d="M -100 250 Q -96 90 -30 70" fill="none" stroke="#FFF3D2" strokeWidth={14} strokeLinecap="round" opacity={0.6} />
      </g>
      {[0, 1].map((i) => <path key={i} d={`M ${760 - i * 90} 330 Q ${700 - i * 90} 440 ${760 - i * 90} 550 M ${1160 + i * 90} 330 Q ${1220 + i * 90} 440 ${1160 + i * 90} 550`} fill="none" stroke="#FFD59A" strokeWidth={12} strokeLinecap="round" opacity={clamp((t - 6 - i * 4) / 4) * (0.4 + 0.4 * Math.sin(t * 0.5 + i))} />)}
    </Card>
  );
};

// ---------------------------------------------------------------- S37: the lock still works (close-up, dark)
export const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(760, 540, kf(t, [[0, 1.5], [len, 1.8]]))}>
    <Lock t={t} len={len} bolt={1}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#06040E" opacity={0.35} />
    </Lock>
  </g>
);

// ---------------------------------------------------------------- S38: not holding the key anymore (insert)
export const S38: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(clamp((t - 10) / 30));
  return (
    <Card t={t} len={len} bg="#1A1822" glow="#FFD59A">
      {/* your empty hand, outlined */}
      <g opacity={0.55}>
        <Hand x={620} y={660} s={1.0} rot={-8} sleeve={YOU.jacket} />
      </g>
      {/* the key leaves in his gray sleeve */}
      <g transform={`translate(${lerp(1220, 1420, k)} ${lerp(500, 380, k)}) rotate(${lerp(12, 24, k)})`}>
        <Hand x={0} y={160} s={0.8} rot={0} sleeve={GRAY} />
        <g transform="translate(0 -170) rotate(8)">
          <circle cx={0} cy={0} r={52} fill="none" stroke="#E9C46A" strokeWidth={22} />
          <path d="M 0 52 L 0 230 M 0 160 L 44 160 M 0 206 L 34 206" stroke="#E9C46A" strokeWidth={22} strokeLinecap="round" fill="none" />
        </g>
      </g>
    </Card>
  );
};

// ---------------------------------------------------------------- S39: how long (the room, in the dark)
const Finale: React.FC<{ t: number; len: number; id: string; z: [number, number]; cx?: number; cy?: number; dark?: number; row?: boolean }> = ({ t, len, id, z, cx = 960, cy = 560, dark = 0.2 }) => {
  const a = stand(R, 0.88, 0.5, 0.58);
  const ct = stand(R, 0.72, 0.52, 0.58);
  return (
    <Rm t={t} len={len} id={id} stage={{ ...ST, snacks: 0.08 }} cx={cx} cy={cy} z={z} bulb={0.8} dark={dark} who={huddle(t, { you: [[0, 'tired']], mom: [[0, 'tired']], lil: [[0, 'tired']] })}>
      <Cart x={ct.x} y={feetOf(ct) + 6} s={0.4} />
      <Silhouette t={t} x={a.x} feet={feetOf(a)} s={a.scale} yaw={0.7} dim={0.35} />
      <GrantAt t={t} u={0.2} w={0.1} yaw={0.5} />
    </Rm>
  );
};
export const S39: React.FC<ShotProps> = ({ t, len }) => <Finale t={t} len={len} id="r39" z={[1.0, 1.12]} dark={0.28} />;

// ---------------------------------------------------------------- S40: this much food (insert, the emptied wall + loaded cart)
export const S40: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r40" stage={{ ...ST, snacks: 0.08 }} cx={WALL.x - 120} cy={WALL.y + 20} z={[2.0, 2.3]} bulb={0.85} dark={0.2}>
    <Cart x={WALL.x - 260} y={WALL.y + 200} s={0.7} />
    {[0, 1, 2, 3, 4].map((i) => <Can key={i} x={WALL.x - 260 + (i % 3 - 1) * 38} y={WALL.y + 200 - 100 * 0.7 - Math.floor(i / 3) * 56} s={CAN_S * 1.4} label={CANCOL[i % 4]} />)}
  </Rm>
);

// ---------------------------------------------------------------- S41: this many mouths (six of them in a row)
export const S41: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / len);
  const xs = [0.16, 0.28, 0.4, 0.52, 0.64, 0.76];
  const ps = xs.map((u) => stand(R, u, 0.5, 0.6));
  const mid = ps[2].x * (1 - k) + ps[3].x * k;
  const looks = [SUITLOOK, SUITLOOK, SUITLOOK, MOMLOOK, LILYLOOK, YOU];
  const exps: any[] = ['smug', 'neutral', 'neutral', 'worried', 'worried', 'tired'];
  return (
    <Rm t={t} len={len} id="r41" stage={{ ...ST, snacks: 0.08 }} cx={mid + 130} cy={ps[0].y - 20} z={[1.9, 1.7]} bulb={0.85} dark={0.2}
      who={ps.map((p, i) => ({ look: looks[i], pose: standAt(p, { yaw: i < 3 ? 0.3 : -0.3, look: 0, armL: { a: 8, b: 2 }, armR: { a: 8, b: 2 } }), face: [[0, exps[i]]] as [number, any][], o: i === 1 || i === 2 ? 0.9 : 1 }))} />
  );
};

// ---------------------------------------------------------------- S42: the closed door, dark (end)
export const S42: React.FC<ShotProps> = ({ t, len }) => (
  <Rm t={t} len={len} id="r42" stage={{ ...ST, snacks: 0.08, tally: 172 }} cx={DOOR_C.x + 150} cy={DOOR_C.y + 30} z={[1.7, 1.95]} bulb={0.7} dark={0.2}
    over={<rect x={0} y={0} width={1920} height={1080} fill="#06040E" opacity={0.4 * clamp(t / 24)} />} />
);
