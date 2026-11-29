import React from 'react';
import { rnd } from '../anim';
import { makeRoom, Box, Pt } from '../room';
import { Glow, Cone, LightVeil, Dust } from '../light';
import { RoomShell, FloorShadow } from '../furnish';
import { FONT } from '../fonts';

// The basement that becomes the bunker ("bunker" video). Concrete-block walls, a slab floor, one bare bulb on a cord
// (the main light), a tiny window high on the back wall and a bigger one high on the right wall, a vent pipe in the
// back right corner with a little fan. The door to the stairs is in the back wall on the left: wooden at first, then
// the steel door (inside-only lock, a wheel, rivets) which can swing open and can show the torch cut.
// Everything that changes over the build week and the year is a flag in `stage`, so one set covers day 1 to day 365.
// Standing spots: stand(BASEMENT, u, w). Free floor: u 0.3..0.75, w 0.25..0.8.
export const BASEMENT = makeRoom({ x: 960, y: 500 }, { x0: 480, x1: 1440, y0: 320, y1: 742 }, 3.4);

const C = { wall: '#4A4E58', side: '#3D414B', floor: '#36363D', ceiling: '#1E2028', lines: '#2C2C33', block: '#3E424C', tape: '#C9B98A' };
export const BASE_DOOR = { u0: 0.06, u1: 0.25, v0: 0.3 };
export const TINY_WIN = { u0: 0.44, u1: 0.57, v0: 0.06, v1: 0.19 };
/** The bulb (for glows, rims and veils). */
export const BULB: Pt = (() => BASEMENT.P(0.5, 0.2, 0.35))();

export type BasementStage = {
  clutter?: boolean; // day 1: boxes, a broken bike, Mom's ugly lamp
  tape?: number; // 0..3: how many of crack / tiny window / big window are taped
  sign?: boolean; // "LILY KEEP OUT" sign with a skull on the door
  couch?: boolean; // couch + rug + mini fridge (the clubhouse)
  snacks?: number; // 0..1: how full the snack wall (right wall) is, bottom up
  barrels?: number; // 0..7 blue water barrels along the back wall
  door?: 'wood' | 'steel';
  open?: number; // 0..1 the door swung open
  cut?: number; // 0..1 the torch's white-hot line across the steel
  bed?: boolean; // ONE bed, ONE chair, ONE mug (+ crate table with radio and banana flashlight)
  tally?: number; // day tally marks on the back wall
  monitor?: boolean; // the baby monitor by the door
  gary?: boolean; // Gary the can of beans on the crate
};

// ---------------------------------------------------------------- props (also used alone in inserts)

/** A tin can standing at (x, y = its base), height 60*s. `label` colour; `face` gives it Gary's face. */
export const Can: React.FC<{ x: number; y: number; s?: number; label?: string; face?: 'calm' | 'smile' | 'side'; o?: number }> = ({ x, y, s = 1, label = '#C2563E', face, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={3} cy={1} rx={24} ry={5} fill="#000" opacity={0.3} />
    <rect x={-20} y={-60} width={40} height={60} rx={4} fill="#9AA0AA" />
    <rect x={-20} y={-50} width={40} height={38} fill={label} />
    <ellipse cx={0} cy={-60} rx={20} ry={5} fill="#C3C8D0" />
    <path d="M -20 -50 L 20 -50 M -20 -12 L 20 -12" stroke="#00000030" strokeWidth={2} />
    <rect x={-20} y={-58} width={7} height={56} fill="#FFFFFF" opacity={0.18} />
    {face ? (
      <g>
        <circle cx={face === 'side' ? -2 : -7} cy={-36} r={3} fill="#1A1622" />
        <circle cx={face === 'side' ? 10 : 7} cy={-36} r={3} fill="#1A1622" />
        <path d={face === 'smile' ? 'M -7 -26 Q 0 -20 7 -26' : 'M -6 -25 L 6 -25'} stroke="#1A1622" strokeWidth={2.4} fill="none" strokeLinecap="round" />
      </g>
    ) : null}
  </g>
);

/** Gary: the can of beans the hero talks to (a can with a bean label and a face). */
export const Gary: React.FC<{ x: number; y: number; s?: number; face?: 'calm' | 'smile' | 'side' }> = ({ x, y, s = 1, face = 'calm' }) => (
  <g>
    <Can x={x} y={y} s={s} label="#B5642E" face={face} />
    <text x={x} y={y - 14 * s} textAnchor="middle" fontFamily={FONT.ui} fontSize={8 * s} fill="#F6EFE3" letterSpacing={1 * s}>BEANS</text>
  </g>
);

/** A blue 55-gallon barrel, base at (x, y), 120*s tall. */
export const Barrel: React.FC<{ x: number; y: number; s?: number; o?: number }> = ({ x, y, s = 1, o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={4} cy={2} rx={46} ry={9} fill="#000" opacity={0.35} />
    <path d="M -40 0 L -42 -60 L -40 -120 L 40 -120 L 42 -60 L 40 0 Z" fill="#2E6FB0" />
    <path d="M -42 -40 L 42 -40 M -42 -80 L 42 -80" stroke="#245A92" strokeWidth={5} />
    <ellipse cx={0} cy={-120} rx={40} ry={9} fill="#3C82C6" />
    <circle cx={-16} cy={-121} r={5} fill="#245A92" />
    <rect x={-38} y={-116} width={10} height={112} fill="#FFFFFF" opacity={0.12} />
  </g>
);

/** A roll of tape (side view), centre (x, y). */
export const TapeRoll: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <circle r={30} fill={C.tape} />
    <circle r={14} fill="#3A3442" />
    <circle r={30} fill="none" stroke="#A8996C" strokeWidth={3} />
    <path d="M 26 14 L 70 30 L 66 40 L 22 22 Z" fill={C.tape} opacity={0.9} />
  </g>
);

/** The banana-shaped flashlight, centre (x, y). `on` lights its beam. */
export const BananaLight: React.FC<{ x: number; y: number; s?: number; rot?: number; on?: number }> = ({ x, y, s = 1, rot = 0, on = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {on > 0 ? <path d="M 46 -10 L 260 -70 L 260 60 L 46 6 Z" fill="#FFF2B0" opacity={0.3 * on} style={{ mixBlendMode: 'screen' }} /> : null}
    <path d="M -50 -8 Q 0 26 46 -10 L 48 4 Q 0 44 -54 6 Z" fill="#F2CF3D" stroke="#1A1622" strokeWidth={3} />
    <path d="M -54 6 L -62 0 L -50 -8" fill="#5A4A22" stroke="#1A1622" strokeWidth={3} />
    <ellipse cx={47} cy={-3} rx={4} ry={8} fill={on > 0 ? '#FFFBE0' : '#D9D2B0'} stroke="#1A1622" strokeWidth={2} />
  </g>
);

/** The hand-crank radio, centre (x, y). `crank` = handle angle (deg). */
export const CrankRadio: React.FC<{ x: number; y: number; s?: number; crank?: number }> = ({ x, y, s = 1, crank = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-60} y={-40} width={120} height={70} rx={10} fill="#C2563E" stroke="#1A1622" strokeWidth={3} />
    <rect x={-48} y={-28} width={56} height={46} rx={6} fill="#2A2632" />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M -44 ${-20 + i * 10} L 4 ${-20 + i * 10}`} stroke="#4A4452" strokeWidth={3} />)}
    <circle cx={34} cy={-8} r={12} fill="#E9E2D2" stroke="#1A1622" strokeWidth={3} />
    <path d="M -40 -40 L -30 -70" stroke="#1A1622" strokeWidth={4} />
    <g transform={`translate(62 0) rotate(${crank})`}>
      <path d="M 0 0 L 0 -26 L 18 -26" stroke="#1A1622" strokeWidth={6} fill="none" strokeLinecap="round" />
      <circle cx={18} cy={-26} r={6} fill="#E9C46A" stroke="#1A1622" strokeWidth={2} />
    </g>
  </g>
);

/** A mug, base at (x, y). */
export const BaseMug: React.FC<{ x: number; y: number; s?: number; color?: string }> = ({ x, y, s = 1, color = '#E9C46A' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 18 -34 Q 34 -30 30 -18 Q 28 -10 18 -10" stroke="#1A1622" strokeWidth={4} fill="none" />
    <rect x={-18} y={-40} width={36} height={40} rx={5} fill={color} stroke="#1A1622" strokeWidth={3} />
    <ellipse cx={0} cy={-40} rx={18} ry={4} fill="#3A2A22" />
  </g>
);

/** The steel door's face, drawn flat (for close-ups too): w x h at (x, y = top left). `cut` 0..1 torch line, `wheel` deg. */
export const SteelDoorFace: React.FC<{ x: number; y: number; w: number; h: number; cut?: number; wheel?: number; sign?: boolean; t?: number }> = ({ x, y, w, h, cut = 0, wheel = 0, sign, t = 0 }) => {
  const k = w / 180;
  const rivets: Pt[] = [];
  for (let i = 0; i < 6; i++) rivets.push({ x: x + 12 * k, y: y + (20 + i * (h - 40) / 5) }, { x: x + w - 12 * k, y: y + (20 + i * (h - 40) / 5) });
  // the cut: up the right edge from the floor, then across the top
  const L1 = h * 0.85;
  const L2 = w * 0.8;
  const run = cut * (L1 + L2);
  const a = Math.min(run, L1);
  const b = Math.max(0, run - L1);
  const cx0 = x + w - 26 * k;
  const tip = b > 0 ? { x: cx0 - b, y: y + h - L1 } : { x: cx0, y: y + h - a };
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} fill="#6E7682" stroke="#2A2E36" strokeWidth={5 * k} />
      <rect x={x + 22 * k} y={y + 24 * k} width={w - 44 * k} height={h * 0.42} fill="none" stroke="#5A616C" strokeWidth={4 * k} />
      <rect x={x + 22 * k} y={y + h * 0.52} width={w - 44 * k} height={h * 0.42} fill="none" stroke="#5A616C" strokeWidth={4 * k} />
      {rivets.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r={3.5 * k} fill="#8A929E" />)}
      {/* the wheel lock */}
      <g transform={`translate(${x + w * 0.5} ${y + h * 0.5}) rotate(${wheel})`}>
        <circle r={30 * k} fill="none" stroke="#C9A44A" strokeWidth={7 * k} />
        {[0, 60, 120].map((r) => <path key={r} d={`M ${-30 * k} 0 L ${30 * k} 0`} transform={`rotate(${r})`} stroke="#C9A44A" strokeWidth={5 * k} />)}
        <circle r={8 * k} fill="#8A6A2A" />
      </g>
      <rect x={x + 4 * k} y={y} width={10 * k} height={h} fill="#FFFFFF" opacity={0.08} />
      {sign ? (
        <g transform={`translate(${x + w * 0.5} ${y + h * 0.24}) rotate(-4)`}>
          <rect x={-58 * k} y={-30 * k} width={116 * k} height={62 * k} fill="#F6EFE3" stroke="#1A1622" strokeWidth={2 * k} />
          <text y={-8 * k} textAnchor="middle" fontFamily={FONT.ui} fontSize={15 * k} fill="#C0392B" fontWeight={700}>LILY</text>
          <text y={12 * k} textAnchor="middle" fontFamily={FONT.ui} fontSize={13 * k} fill="#1A1622" fontWeight={700}>KEEP OUT</text>
          {/* Lily's skull doodle */}
          <g transform={`translate(${40 * k} ${18 * k}) scale(${k})`} stroke="#3A6ACC" strokeWidth={1.8} fill="none">
            <circle cx={0} cy={-4} r={7} />
            <circle cx={-3} cy={-5} r={1.6} fill="#3A6ACC" />
            <circle cx={3} cy={-5} r={1.6} fill="#3A6ACC" />
            <path d="M -3 3 L -3 6 M 0 3 L 0 6 M 3 3 L 3 6" />
          </g>
        </g>
      ) : null}
      {cut > 0 ? (
        <g>
          <path d={b > 0 ? `M ${cx0} ${y + h} L ${cx0} ${y + h - L1} L ${tip.x} ${tip.y}` : `M ${cx0} ${y + h} L ${tip.x} ${tip.y}`} stroke="#FF8A3A" strokeWidth={6 * k} fill="none" strokeLinecap="round" />
          <path d={b > 0 ? `M ${cx0} ${y + h} L ${cx0} ${y + h - L1} L ${tip.x} ${tip.y}` : `M ${cx0} ${y + h} L ${tip.x} ${tip.y}`} stroke="#FFF1C8" strokeWidth={2 * k} fill="none" strokeLinecap="round" />
          <circle cx={tip.x} cy={tip.y} r={10 * k * (1 + 0.3 * Math.sin(t * 2.1))} fill="#FFFBE8" style={{ filter: `drop-shadow(0 0 ${14 * k}px #FF9A3A)` }} />
          {[0, 1, 2, 3, 4].map((i) => {
            const ph = ((t * 1.7 + i * 7) % 12) / 12;
            const ang = (-40 - i * 30) * (Math.PI / 180);
            return <circle key={i} cx={tip.x + Math.cos(ang) * 60 * k * ph} cy={tip.y + Math.sin(ang) * 60 * k * ph + 40 * k * ph * ph} r={3 * k * (1 - ph)} fill="#FFD27A" />;
          })}
        </g>
      ) : null}
    </g>
  );
};

/** Tally marks: `n` marks in groups of five, starting at (x, y), rows of 12 groups. */
export const Tally: React.FC<{ x: number; y: number; n: number; s?: number; color?: string }> = ({ x, y, n, s = 1, color = '#1E1C24' }) => {
  const out: React.ReactNode[] = [];
  const gw = 34 * s;
  const rh = 30 * s;
  for (let i = 0; i < n; i++) {
    const g = Math.floor(i / 5);
    const j = i % 5;
    const gx = x + (g % 12) * gw;
    const gy = y + Math.floor(g / 12) * rh;
    if (j < 4) out.push(<path key={i} d={`M ${gx + j * 6 * s} ${gy} L ${gx + j * 6 * s + rnd(i, 3) * 2} ${gy + 22 * s}`} stroke={color} strokeWidth={2.4 * s} strokeLinecap="round" />);
    else out.push(<path key={i} d={`M ${gx - 3 * s} ${gy + 18 * s} L ${gx + 24 * s} ${gy + 4 * s}`} stroke={color} strokeWidth={2.4 * s} strokeLinecap="round" />);
  }
  return <g>{out}</g>;
};

// ---------------------------------------------------------------- the set

/** The basement. `bulb` 0..1 (flicker it), `veil` the contrast pass. Everything else is in `stage`. */
export const Basement: React.FC<{ t: number; id?: string; veil?: number; bulb?: number; stage?: BasementStage }> = ({ t, id = 'bsm', veil = 0.5, bulb = 1, stage = {} }) => {
  const r = BASEMENT;
  const { P, Q } = r;
  const B = r.back;
  const st = { tape: 0, snacks: 0, barrels: 0, door: 'wood', open: 0, cut: 0, tally: 0, ...stage } as Required<BasementStage>;
  const D = BASE_DOOR;
  const dTL = P(D.u0, D.v0, 0);
  const dBR = P(D.u1, 1, 0);
  // concrete blocks on the back wall
  const blocks: React.ReactNode[] = [];
  for (let i = 1; i < 11; i++) {
    const y = B.y0 + (i * (B.y1 - B.y0)) / 11;
    blocks.push(<path key={`bh${i}`} d={`M ${B.x0} ${y} L ${B.x1} ${y}`} stroke={C.block} strokeWidth={2} />);
    for (let j = 0; j < 8; j++) {
      const x = B.x0 + ((j + (i % 2) * 0.5) * (B.x1 - B.x0)) / 8;
      blocks.push(<path key={`bv${i}-${j}`} d={`M ${x} ${y - (B.y1 - B.y0) / 11} L ${x} ${y}`} stroke={C.block} strokeWidth={2} />);
    }
  }
  const tapeStrip = (a: Pt, b: Pt, w = 12, key?: string) => (
    <path key={key} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke={C.tape} strokeWidth={w} strokeLinecap="butt" opacity={0.92} />
  );
  // the snack wall: shelves on the right wall, w 0.06..0.5
  const shelfRows = 6;
  const snackRows = Math.round(st.snacks * shelfRows);
  const bulbOn = Math.max(0, Math.min(1, bulb));
  return (
    <g>
      <RoomShell r={r} id={id} floor="tiles" wall={C.wall} side={C.side} floorC={C.floor} ceiling={C.ceiling} lines={C.lines} />
      {blocks}
      {/* ceiling joists */}
      {[0.15, 0.35, 0.55, 0.75].map((w, i) => (
        <polygon key={`j${i}`} points={Q([[0, 0, w], [1, 0, w], [1, 0, w + 0.04], [0, 0, w + 0.04]])} fill="#15161C" />
      ))}
      {/* a crack in the back wall (taped when tape >= 1) */}
      {(() => {
        const a = P(0.33, 0.28, 0);
        return (
          <g>
            <path d={`M ${a.x} ${a.y} l 14 26 l -10 22 l 18 30 l -6 24`} stroke="#25262E" strokeWidth={3} fill="none" />
            {st.tape >= 1 ? [0, 1, 2].map((i) => tapeStrip({ x: a.x - 18, y: a.y + 14 + i * 34 }, { x: a.x + 34, y: a.y + 24 + i * 34 }, 12, `tc${i}`)) : null}
          </g>
        );
      })()}
      {/* the tiny window high on the back wall */}
      {(() => {
        const W = TINY_WIN;
        const a = P(W.u0, W.v0, 0);
        const b = P(W.u1, W.v1, 0);
        return (
          <g>
            <rect x={a.x - 8} y={a.y - 8} width={b.x - a.x + 16} height={b.y - a.y + 16} fill="#2A2C34" />
            <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill="#4C5A7A" />
            <rect x={a.x} y={a.y + (b.y - a.y) * 0.6} width={b.x - a.x} height={(b.y - a.y) * 0.4} fill="#3A4630" />
            <path d={`M ${(a.x + b.x) / 2} ${a.y} L ${(a.x + b.x) / 2} ${b.y}`} stroke="#2A2C34" strokeWidth={5} />
            {st.tape >= 2 ? (
              <g>
                {tapeStrip(a, b, 14)}
                {tapeStrip({ x: b.x, y: a.y }, { x: a.x, y: b.y }, 14)}
                {tapeStrip({ x: a.x - 6, y: a.y + 4 }, { x: b.x + 6, y: a.y + 4 }, 10)}
                {tapeStrip({ x: a.x - 6, y: b.y - 4 }, { x: b.x + 6, y: b.y - 4 }, 10)}
              </g>
            ) : null}
          </g>
        );
      })()}
      {/* the big window high on the right wall */}
      <polygon points={Q([[1, 0.08, 0.26], [1, 0.08, 0.5], [1, 0.32, 0.5], [1, 0.32, 0.26]])} fill="#2A2C34" />
      <polygon points={Q([[1, 0.1, 0.27], [1, 0.1, 0.49], [1, 0.3, 0.49], [1, 0.3, 0.27]])} fill="#4C5A7A" />
      {st.tape >= 3 ? (
        <g>
          {tapeStrip(P(1, 0.1, 0.27), P(1, 0.3, 0.49), 16)}
          {tapeStrip(P(1, 0.1, 0.49), P(1, 0.3, 0.27), 16)}
          {tapeStrip(P(1, 0.12, 0.26), P(1, 0.12, 0.5), 12)}
          {tapeStrip(P(1, 0.28, 0.26), P(1, 0.28, 0.5), 12)}
        </g>
      ) : null}
      {/* the vent pipe in the back right corner, a little fan on it */}
      {(() => {
        const top = P(0.965, 0, 0.03);
        const bot = P(0.965, 0.42, 0.03);
        return (
          <g>
            <rect x={top.x - 9} y={top.y} width={18} height={bot.y - top.y} fill="#7A808A" />
            <rect x={top.x - 9} y={top.y} width={5} height={bot.y - top.y} fill="#FFFFFF" opacity={0.15} />
            <rect x={bot.x - 26} y={bot.y} width={52} height={44} rx={6} fill="#3A3E46" />
            <g transform={`translate(${bot.x} ${bot.y + 22}) rotate(${t * 40})`}>
              {[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-9} rx={5} ry={10} fill="#9AA0AA" transform={`rotate(${a})`} />)}
            </g>
          </g>
        );
      })()}
      {/* the door to the stairs */}
      {(() => {
        const w = dBR.x - dTL.x;
        const h = dBR.y - dTL.y;
        const opening = (
          <g>
            <rect x={dTL.x} y={dTL.y} width={w} height={h} fill="#14131A" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <path key={i} d={`M ${dTL.x + 6} ${dBR.y - 16 - i * h * 0.13} L ${dBR.x - 6} ${dBR.y - 16 - i * h * 0.13}`} stroke="#3A2E2A" strokeWidth={6} />
            ))}
            <rect x={dTL.x} y={dTL.y} width={w} height={h} fill="url(#g3cool)" opacity={0.25} />
          </g>
        );
        const leafW = w * (1 - st.open * 0.85);
        const leaf = st.door === 'steel'
          ? <SteelDoorFace x={dTL.x} y={dTL.y} w={leafW} h={h} cut={st.cut} sign={st.sign && st.open < 0.3} t={t} />
          : (
            <g>
              <rect x={dTL.x} y={dTL.y} width={leafW} height={h} fill="#6A4A3A" stroke="#3A2820" strokeWidth={4} />
              <rect x={dTL.x + leafW * 0.14} y={dTL.y + h * 0.08} width={leafW * 0.72} height={h * 0.36} fill="none" stroke="#54392C" strokeWidth={4} />
              <rect x={dTL.x + leafW * 0.14} y={dTL.y + h * 0.52} width={leafW * 0.72} height={h * 0.36} fill="none" stroke="#54392C" strokeWidth={4} />
              <circle cx={dTL.x + leafW * 0.86} cy={dTL.y + h * 0.5} r={6} fill="#C9A44A" />
              {st.sign ? (
                <g transform={`translate(${dTL.x + leafW * 0.5} ${dTL.y + h * 0.24}) rotate(-4)`}>
                  <rect x={-44} y={-24} width={88} height={48} fill="#F6EFE3" stroke="#1A1622" strokeWidth={2} />
                  <text y={-4} textAnchor="middle" fontFamily={FONT.ui} fontSize={12} fill="#C0392B" fontWeight={700}>LILY</text>
                  <text y={13} textAnchor="middle" fontFamily={FONT.ui} fontSize={10} fill="#1A1622" fontWeight={700}>KEEP OUT</text>
                </g>
              ) : null}
            </g>
          );
        return (
          <g>
            <rect x={dTL.x - 10} y={dTL.y - 10} width={w + 20} height={h + 10} fill="#2A2C34" />
            {st.open > 0 ? opening : null}
            {st.open > 0 && st.open >= 0.98 ? null : leaf}
            {st.open > 0 ? <polygon points={`${dTL.x + leafW},${dTL.y} ${dTL.x + leafW + 10},${dTL.y + 6} ${dTL.x + leafW + 10},${dBR.y} ${dTL.x + leafW},${dBR.y}`} fill="#3A3E46" /> : null}
          </g>
        );
      })()}
      {/* the baby monitor on a bracket right of the door */}
      {st.monitor ? (() => {
        const m = P(0.28, 0.5, 0);
        return (
          <g>
            <rect x={m.x - 4} y={m.y + 18} width={30} height={6} fill="#2A2C34" />
            <rect x={m.x} y={m.y - 22} width={34} height={40} rx={5} fill="#E9E2D2" stroke="#1A1622" strokeWidth={2} />
            <rect x={m.x + 4} y={m.y - 18} width={26} height={22} fill="#7FA6C9" />
            <circle cx={m.x + 17} cy={m.y + 11} r={3} fill="#4CC774" />
          </g>
        );
      })() : null}
      {/* tally marks on the back wall over the couch */}
      {st.tally > 0 ? <Tally x={P(0.31, 0.42, 0).x} y={P(0.31, 0.42, 0).y} n={st.tally} s={0.55} /> : null}
      {/* water barrels along the back wall, right of centre */}
      {Array.from({ length: Math.min(7, Math.ceil(st.barrels)) }).map((_, i) => {
        const p = P(0.6 + i * 0.052, 1, 0.07);
        return <Barrel key={`br${i}`} x={p.x} y={p.y} s={0.5 * r.s(0.07)} o={Math.min(1, st.barrels - i)} />;
      })}
      {/* day 1 clutter: boxes, a broken bike, Mom's ugly lamp */}
      {st.clutter ? (
        <g>
          <FloorShadow r={r} u={[0.3, 0.5]} w={[0, 0.14]} />
          <Box r={r} u={[0.3, 0.4]} v={[0.82, 1]} w={[0.02, 0.12]} front="#8A6A4A" top="#A08060" side="#6E5238" rim />
          <Box r={r} u={[0.32, 0.39]} v={[0.68, 0.82]} w={[0.03, 0.1]} front="#9A7A56" top="#B09070" side="#7A5E40" />
          <Box r={r} u={[0.41, 0.49]} v={[0.86, 1]} w={[0.02, 0.1]} front="#7E6044" top="#94765A" side="#644A32" />
          {(() => {
            const b = P(0.52, 1, 0.16);
            const s = r.s(0.16) * 0.55;
            return (
              <g stroke="#2A2C34" strokeWidth={6 * s} fill="none">
                <circle cx={b.x - 60 * s} cy={b.y - 40 * s} r={40 * s} />
                <ellipse cx={b.x + 60 * s} cy={b.y - 40 * s} rx={28 * s} ry={40 * s} />
                <path d={`M ${b.x - 60 * s} ${b.y - 40 * s} L ${b.x - 10 * s} ${b.y - 90 * s} L ${b.x + 40 * s} ${b.y - 90 * s} L ${b.x + 60 * s} ${b.y - 40 * s} M ${b.x - 10 * s} ${b.y - 90 * s} L ${b.x - 14 * s} ${b.y - 110 * s}`} stroke="#B0423A" />
              </g>
            );
          })()}
          {(() => {
            const l = P(0.46, 0.86, 0.06);
            return (
              <g>
                <path d={`M ${l.x} ${l.y} L ${l.x} ${l.y - 60}`} stroke="#5A4A3A" strokeWidth={5} />
                <path d={`M ${l.x - 28} ${l.y - 56} L ${l.x + 28} ${l.y - 56} L ${l.x + 18} ${l.y - 96} L ${l.x - 18} ${l.y - 96} Z`} fill="#D07A9A" />
                {[0, 1, 2, 3].map((i) => <circle key={i} cx={l.x - 20 + i * 13} cy={l.y - 56} r={4} fill="#7AC9A0" />)}
              </g>
            );
          })()}
        </g>
      ) : null}
      {/* the clubhouse: rug, couch, mini fridge */}
      {st.couch ? (
        <g>
          <polygon points={Q([[0.32, 1, 0.22], [0.7, 1, 0.22], [0.7, 1, 0.6], [0.32, 1, 0.6]])} fill="#6A3E4E" />
          <polygon points={Q([[0.34, 1, 0.24], [0.68, 1, 0.24], [0.68, 1, 0.58], [0.34, 1, 0.58]])} fill="none" stroke="#8A5A6A" strokeWidth={5} />
          <FloorShadow r={r} u={[0.3, 0.56]} w={[0, 0.14]} />
          <Box r={r} u={[0.3, 0.56]} v={[0.66, 1]} w={[0, 0.05]} front="#4E6A5E" top="#5E7E70" side="#3E554B" rim />
          <Box r={r} u={[0.3, 0.56]} v={[0.84, 1]} w={[0.05, 0.14]} front="#557366" top="#678A7A" side="#435C51" rim />
          <Box r={r} u={[0.29, 0.32]} v={[0.76, 1]} w={[0, 0.14]} front="#48635A" top="#5A766A" side="#3A5048" />
          <Box r={r} u={[0.54, 0.57]} v={[0.76, 1]} w={[0, 0.14]} front="#48635A" top="#5A766A" side="#3A5048" />
          <FloorShadow r={r} u={[0.26, 0.3]} w={[0.18, 0.26]} />
          <Box r={r} u={[0.255, 0.3]} v={[0.8, 1]} w={[0.17, 0.25]} front="#D8D4CC" top="#E6E2DA" side="#B8B4AC" rim />
        </g>
      ) : null}
      {/* the snack wall on the right wall: shelves filling bottom up */}
      {st.snacks > 0 ? (
        <g>
          {Array.from({ length: shelfRows }).map((_, i) => {
            const v = 1 - (i + 1) * 0.135;
            return <polygon key={`sh${i}`} points={Q([[0.99, v, 0.06], [0.99, v, 0.5], [0.94, v, 0.5], [0.94, v, 0.06]])} fill="#5A4436" />;
          })}
          {Array.from({ length: snackRows }).map((_, i) => {
            const v = 1 - i * 0.135 - 0.005;
            const items: React.ReactNode[] = [];
            for (let j = 0; j < 9; j++) {
              const w = 0.08 + j * 0.047;
              const p = P(0.965, v, w);
              const s = r.s(w) * 0.42;
              if (i === 0 && j % 3 === 0) {
                items.push(<rect key={`rb${i}-${j}`} x={p.x - 22 * s} y={p.y - 70 * s} width={44 * s} height={70 * s} rx={8 * s} fill="#E9E2D2" stroke="#B8B0A0" strokeWidth={2} />);
              } else {
                const lab = ['#C2563E', '#E9C46A', '#5E8C4E', '#B5642E', '#3E6E9C'][(i * 3 + j) % 5];
                items.push(<Can key={`cn${i}-${j}`} x={p.x} y={p.y} s={s} label={lab} />);
              }
            }
            return <g key={`row${i}`}>{items}</g>;
          })}
        </g>
      ) : null}
      {/* the one-person room: ONE bed along the left wall, ONE chair, a crate table with ONE mug, the radio, the banana */}
      {st.bed ? (
        <g>
          <FloorShadow r={r} u={[0, 0.16]} w={[0.3, 0.7]} />
          <Box r={r} u={[0.005, 0.15]} v={[0.86, 1]} w={[0.3, 0.7]} front="#3A3442" top="#4A4252" side="#2E2836" rim />
          <Box r={r} u={[0.01, 0.145]} v={[0.8, 0.86]} w={[0.31, 0.69]} front="#6E7E9E" top="#8090B0" side="#5A6A88" />
          <Box r={r} u={[0.02, 0.13]} v={[0.76, 0.8]} w={[0.32, 0.4]} front="#E6E0D2" top="#F2ECDE" side="#C9C2B4" />
          {/* crate table */}
          <FloorShadow r={r} u={[0.56, 0.66]} w={[0.36, 0.46]} />
          <Box r={r} u={[0.56, 0.66]} v={[0.86, 1]} w={[0.36, 0.46]} front="#8A6A4A" top="#A08060" side="#6E5238" rim />
          {(() => {
            const m = P(0.585, 0.86, 0.41);
            const rd = P(0.63, 0.86, 0.4);
            const s = r.s(0.41);
            return (
              <g>
                <BaseMug x={m.x} y={m.y} s={0.42 * s} />
                <CrankRadio x={rd.x} y={rd.y - 13 * s} s={0.3 * s} />
                {st.gary ? <Gary x={m.x - 32 * s} y={m.y} s={0.5 * s} face="calm" /> : null}
              </g>
            );
          })()}
          {/* ONE chair */}
          {(() => {
            const c = P(0.48, 1, 0.42);
            const s = r.s(0.42) * 0.5;
            return (
              <g stroke="#2A2026" strokeWidth={7 * s} strokeLinecap="round">
                <ellipse cx={c.x + 6} cy={c.y + 2} rx={60 * s} ry={10 * s} fill="#000" stroke="none" opacity={0.3} />
                <path d={`M ${c.x - 40 * s} ${c.y} L ${c.x - 40 * s} ${c.y - 90 * s} M ${c.x + 40 * s} ${c.y} L ${c.x + 40 * s} ${c.y - 90 * s} M ${c.x - 40 * s} ${c.y - 90 * s} L ${c.x - 40 * s} ${c.y - 190 * s}`} />
                <rect x={c.x - 48 * s} y={c.y - 100 * s} width={96 * s} height={14 * s} fill="#7A5A44" stroke="none" />
                <rect x={c.x - 46 * s} y={c.y - 190 * s} width={14 * s} height={96 * s} fill="#7A5A44" stroke="none" />
              </g>
            );
          })()}
        </g>
      ) : null}
      {/* the bare bulb on its cord */}
      {(() => {
        const top = P(0.5, 0, 0.35);
        const sw = Math.sin(t / 30) * 1.5;
        return (
          <g transform={`rotate(${sw} ${top.x} ${top.y})`}>
            <path d={`M ${top.x} ${top.y} L ${BULB.x} ${BULB.y - 18}`} stroke="#120E16" strokeWidth={3} />
            <rect x={BULB.x - 7} y={BULB.y - 22} width={14} height={10} fill="#3A3442" />
            <circle cx={BULB.x} cy={BULB.y} r={13} fill={bulbOn > 0.3 ? '#FFF2C8' : '#6A6458'} />
            <Cone d={`M ${BULB.x - 12} ${BULB.y + 6} L ${BULB.x + 12} ${BULB.y + 6} L ${BULB.x + 420} ${P(0.5, 1, 0.6).y} L ${BULB.x - 420} ${P(0.5, 1, 0.6).y} Z`} o={0.32 * bulbOn} />
          </g>
        );
      })()}
      <LightVeil
        id={`${id}veil`}
        lights={[
          [BULB.x, BULB.y + 60, 520 * (0.2 + 0.8 * bulbOn)],
          [P(0.5, 0.12, 0).x, P(0.5, 0.12, 0).y, 160],
          [P(1, 0.2, 0.38).x, P(1, 0.2, 0.38).y, 240],
          [(dTL.x + dBR.x) / 2, (dTL.y + dBR.y) / 2, st.open > 0 ? 260 : 120],
        ]}
        o={veil}
      />
      <Glow x={BULB.x} y={BULB.y} r={340} o={0.65 * bulbOn} />
      <Glow x={BULB.x} y={BULB.y} r={90} o={0.7 * bulbOn} />
      {st.cut > 0 ? <Glow x={dBR.x - 20} y={dBR.y - 120} r={260} o={0.55} /> : null}
      <Dust t={t} seed={23} x0={BULB.x - 260} y0={BULB.y} w={520} h={420} n={22} o={0.4 * bulbOn} />
    </g>
  );
};
