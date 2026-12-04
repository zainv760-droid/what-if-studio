import React from 'react';
import { makeRoom, Box, S3, pts } from '../room';
import { RoomShell, BackWindow, FloorShadow } from '../furnish';
import { Glow, LightVeil, Dust } from '../light';
import { rnd } from '../anim';

// The grocery store at dusk, built with the room kit: a big front window on the left with the low sun, tall
// shelf runs along the back wall on the right, freezer cases down the right side, and a centre aisle shelf
// characters stand behind (stand(GROCERY, u, 0.4), then draw <GroceryAisle /> after them so it hides their
// legs). Fluorescent tubes hang from the ceiling; the dusk light does the warm work. Aisle top is v 0.62.

export const GROCERY = makeRoom({ x: 960, y: 500 }, { x0: 420, x1: 1500, y0: 320, y1: 750 }, 3.4);
const K = { wall: '#3A4048', side: '#2F343B', floor: '#2A282E', shelf: '#6A4E40', shelfDark: '#543D31', top: '#B9AE9C', topEdge: '#8E8474', freezer: '#7C8894', freezerDark: '#5E6873' };
export const GROCERY_TOP = 0.62; // the aisle shelf's v

const PRODUCT_COLOURS = ['#C98E58', '#9FB49A', '#D9C69A', '#B9705A', '#8FA6B9', '#D9534F', '#E9C46A', '#4A9A7A', '#7A6AA0', '#E8E0D0'];

/** One row of products standing on a shelf board: small boxes and cans, deterministic scatter. */
const Products: React.FC<{ u0: number; u1: number; v: number; w: number; n: number; seed: number; s?: number }> = ({ u0, u1, v, w, n, seed, s = 1 }) => {
  const R = GROCERY;
  const out: React.ReactNode[] = [];
  for (let k = 0; k < n; k++) {
    const u = u0 + ((u1 - u0) * (k + 0.5)) / n;
    const p = R.P(u, v, w);
    const h = (30 + rnd(seed, k) * 26) * R.s(w) * s;
    const wd = (20 + rnd(seed + 5, k) * 10) * R.s(w) * s;
    const c = PRODUCT_COLOURS[Math.floor(rnd(seed + 9, k) * PRODUCT_COLOURS.length)];
    out.push(
      <g key={k}>
        <rect x={p.x - wd / 2} y={p.y - h} width={wd} height={h} rx={3} fill={c} opacity={0.92} />
        <rect x={p.x - wd / 2} y={p.y - h} width={wd} height={6} rx={3} fill="#000" opacity={0.25} />
        <rect x={p.x - wd / 2 + 2} y={p.y - h + 8} width={4} height={h - 14} rx={2} fill="#FFFFFF" opacity={0.22} />
      </g>,
    );
  }
  return <g>{out}</g>;
};

/** Shelf boards on the back wall with products on them. */
const BackShelves: React.FC = () => {
  const R = GROCERY;
  const { P, Q } = R;
  const rows = [0.28, 0.44, 0.6];
  return (
    <g>
      {rows.map((v, i) => (
        <g key={i}>
          <polygon points={Q([[0.47, v, 0], [0.99, v, 0], [0.99, v, 0.03], [0.47, v, 0.03]])} fill={K.shelf} />
          <polygon points={Q([[0.47, v, 0.03], [0.99, v, 0.03], [0.99, v + 0.015, 0.03], [0.47, v + 0.015, 0.03]])} fill={K.shelfDark} />
          <Products u0={0.48} u1={0.98} v={v} w={0.012} n={12} seed={20 + i * 7} />
        </g>
      ))}
      {/* price tags under the middle row */}
      {Array.from({ length: 8 }).map((_, i) => {
        const p = P(0.5 + i * 0.06, 0.455, 0.02);
        return <rect key={i} x={p.x - 10} y={p.y} width={20} height={10} rx={2} fill="#E9E6DF" opacity={0.85} />;
      })}
    </g>
  );
};

export const Grocery: React.FC<{ t: number; id?: string; veil?: number }> = ({ t, id = 'gr', veil = 0.42 }) => {
  const R = GROCERY;
  const { P, Q } = R;
  return (
    <g>
      <RoomShell r={R} id={id} floor="tiles" wall={K.wall} side={K.side} floorC={K.floor} lines="#232127" />
      {/* the front window, left on the back wall: dusk sun low, the store's warm light */}
      <BackWindow r={R} id={`${id}w`} t={t} x0={470} x1={800} y0={360} y1={560} sun={{ x: 690, y: 520 }} cols={3} curtains={false} />
      {/* a hanging sign over the entrance */}
      {(() => {
        const a = P(0.08, 0.16, 0);
        return (
          <g>
            <rect x={a.x - 130} y={a.y} width={260} height={54} rx={8} fill="#2B2F3A" stroke="#E9C46A" strokeWidth={3} />
            <text x={a.x} y={a.y + 36} textAnchor="middle" fontFamily="monospace" fontSize={30} fontWeight={700} letterSpacing={3} fill="#F6EFE3">GROCERY</text>
          </g>
        );
      })()}
      <BackShelves />
      {/* freezer cases down the right side: low white cases with glass tops */}
      <FloorShadow r={R} u={[0.74, 0.99]} w={[0.02, 0.22]} />
      <Box r={R} u={[0.75, 0.98]} v={[0.62, 1]} w={[0.02, 0.2]} front={K.freezer} side={K.freezerDark} top="#C9D6DE" />
      <polygon points={Q([[0.75, 0.62, 0.2], [0.98, 0.62, 0.2], [0.98, 0.62, 0.02], [0.75, 0.62, 0.02]])} fill="#DCE8EF" opacity={0.85} />
      <polygon points={Q([[0.75, 0.62, 0.2], [0.98, 0.62, 0.2], [0.98, 0.62, 0.02], [0.75, 0.62, 0.02]])} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />
      {/* tubs of ice cream visible through the glass */}
      {Array.from({ length: 6 }).map((_, i) => {
        const p = P(0.77 + i * 0.035, 0.62, 0.12);
        const c = ['#F2C9D8', '#C9D6A8', '#E8D9A8', '#B9C9E8', '#F2C9D8', '#C9D6A8'][i];
        return <ellipse key={i} cx={p.x} cy={p.y - 4} rx={16} ry={7} fill={c} opacity={0.9} />;
      })}
      {/* fluorescent tubes on the ceiling */}
      {[0.32, 0.68].map((u, i) => {
        const a = P(u - 0.09, 0.02, 0.5);
        const b = P(u + 0.09, 0.02, 0.5);
        return (
          <g key={i}>
            <rect x={a.x} y={a.y - 8} width={b.x - a.x} height={16} rx={8} fill="#E8F0F2" />
            <rect x={a.x} y={a.y - 8} width={b.x - a.x} height={16} rx={8} fill="none" stroke="#9AA8B0" strokeWidth={2} />
          </g>
        );
      })}
      <LightVeil id={`${id}veil`} lights={[[640, 470, 380], [P(0.32, 0.02, 0.5).x, P(0.32, 0.02, 0.5).y + 120, 300], [P(0.68, 0.02, 0.5).x, P(0.68, 0.02, 0.5).y + 120, 300], [930, 900, 420]]} o={veil} />
      <circle cx={690} cy={520} r={280} fill="url(#kitBloom)" opacity={0.3} />
      <Glow x={690} y={500} r={260} o={0.3} />
      <Dust t={t} seed={47} x0={480} y0={380} w={360} h={380} n={30} />
    </g>
  );
};

/**
 * The centre aisle shelf: draw it after the characters standing behind it (w 0.4). Its top is at v 0.62,
 * with products along it; `freezer` swaps the top row for the open freezer look (ice cream tubs).
 */
export const GroceryAisle: React.FC<{ u?: [number, number]; freezer?: boolean }> = ({ u = [0.16, 0.86], freezer = false }) => {
  const R = GROCERY;
  const T = GROCERY_TOP;
  const a = R.P(u[0] + 0.01, T, 0.6);
  const b = R.P(u[1] - 0.01, 1, 0.6);
  return (
    <g>
      <FloorShadow r={R} u={[u[0] + 0.01, u[1]]} w={[0.47, 0.62]} o={0.45} />
      <Box r={R} u={[u[0] + 0.01, u[1] - 0.01]} v={[T, 1]} w={[0.47, 0.6]} front={K.shelf} side={K.shelfDark} />
      <polygon points={R.Q([[u[0] + 0.01, T + 0.14, 0.6], [u[1] - 0.01, T + 0.14, 0.6], [u[1] - 0.01, T + 0.16, 0.6], [u[0] + 0.01, T + 0.16, 0.6]])} fill={K.shelfDark} />
      <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill="url(#g3fadeDown)" />
      <Box r={R} u={u} v={[T - 0.025, T]} w={[0.45, 0.62]} front={K.topEdge} top={K.top} side={K.topEdge} rim />
      {freezer ? (
        <polygon points={R.Q([[u[0] + 0.02, T - 0.025, 0.62], [u[1] - 0.02, T - 0.025, 0.62], [u[1] - 0.02, T - 0.025, 0.45], [u[0] + 0.02, T - 0.025, 0.45]])} fill="#DCE8EF" opacity={0.9} />
      ) : null}
      <Products u0={u[0] + 0.04} u1={u[1] - 0.04} v={T - 0.025} w={0.52} n={10} seed={freezer ? 77 : 55} s={1.15} />
    </g>
  );
};
/** A point on the aisle shelf's top, for putting things on it: u across, d 0 (back edge) to 1 (front edge). */
export const aisleTop = (u: number, d: number) => GROCERY.P(u, GROCERY_TOP - 0.025, 0.45 + 0.17 * d);
