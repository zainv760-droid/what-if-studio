import React from 'react';
import { makeRoom, Box, S3, pts } from '../room';
import { RoomShell, FloorShadow, WallClock } from '../furnish';
import { Glow, LightVeil, Dust, SkyView } from '../light';
import { rnd } from '../anim';
import { FONT } from '../fonts';

// The grocery store ("Fairmart") at dusk, built with the room kit and dressed in layers so it reads as deep:
//   far:  back wall with the storefront window, dense product shelves (price rails, sale tags), produce crates,
//         wall clock, poster, exit sign, freezer wall on the right, shelf runs down both side walls
//   mid:  ceiling grid with light panels, hanging aisle signs, floor sheen + light reflections
//   near: the centre aisle gondola (draw <GroceryAisle /> after the characters standing behind it), with product
//         rows on its face, a floor reflection, a wet-floor sign and a stack of baskets in the foreground.
// Characters stand behind the aisle (stand(GROCERY, u, 0.4)). Aisle top is v 0.62. Glow / bloom stay <= 0.08 and
// the LightVeil <= 0.3 (owner: less blush). Everything is a pure function of t.

export const GROCERY = makeRoom({ x: 960, y: 500 }, { x0: 420, x1: 1500, y0: 320, y1: 750 }, 3.4);
const K = {
  wall: '#3A4048', side: '#2F343B', floor: '#2A282E', shelf: '#6A4E40', shelfDark: '#543D31', top: '#B9AE9C', topEdge: '#8E8474',
  freezer: '#7C8894', freezerDark: '#5E6873', ink: '#1A1622', panel: '#262A33', post: '#3B3F4A',
};
export const GROCERY_TOP = 0.62; // the aisle shelf's v

const PRODUCT_COLOURS = ['#C98E58', '#9FB49A', '#D9C69A', '#B9705A', '#8FA6B9', '#D9534F', '#E9C46A', '#4A9A7A', '#7A6AA0', '#E8E0D0', '#E07A3C', '#5B86B8'];
const LABELS = ['#F2EBDD', '#F6E7B0', '#F2D0C4', '#D6E6EE'];

/** One product on a shelf, front-on, bottom at y. kind: 0 box, 1 can, 2 bottle, 3 bag, 4 jar. */
const Item: React.FC<{ x: number; y: number; h: number; wd: number; kind: number; c: string; lab: string }> = ({ x, y, h, wd, kind, c, lab }) => {
  const st = { stroke: K.ink, strokeWidth: 1.6, strokeOpacity: 0.55 } as const;
  if (kind === 1) {
    return (
      <g>
        <rect x={x - wd / 2} y={y - h} width={wd} height={h} rx={wd * 0.18} fill={c} {...st} />
        <rect x={x - wd / 2} y={y - h * 0.68} width={wd} height={h * 0.36} fill={lab} opacity={0.88} />
        <ellipse cx={x} cy={y - h} rx={wd / 2} ry={wd * 0.12} fill="#D8DCE0" {...st} />
        <rect x={x - wd / 2 + 2} y={y - h + 5} width={3} height={h - 10} rx={1.5} fill="#FFFFFF" opacity={0.3} />
        <rect x={x + wd / 2 - 6} y={y - h + 4} width={4} height={h - 8} rx={2} fill="#000" opacity={0.18} />
      </g>
    );
  }
  if (kind === 2) {
    const nw = wd * 0.4;
    return (
      <g>
        <rect x={x - nw / 2} y={y - h} width={nw} height={h * 0.28} rx={2} fill={c} {...st} />
        <rect x={x - nw / 2 - 1} y={y - h - 4} width={nw + 2} height={6} rx={2} fill="#2A2630" />
        <rect x={x - wd / 2} y={y - h * 0.74} width={wd} height={h * 0.74} rx={wd * 0.2} fill={c} {...st} />
        <rect x={x - wd / 2} y={y - h * 0.5} width={wd} height={h * 0.3} fill={lab} opacity={0.9} />
        <rect x={x - wd / 2 + 3} y={y - h * 0.7} width={3} height={h * 0.5} rx={1.5} fill="#FFFFFF" opacity={0.3} />
      </g>
    );
  }
  if (kind === 3) {
    return (
      <g>
        <path d={`M ${x - wd / 2} ${y} L ${x - wd / 2 - 2} ${y - h * 0.9} L ${x - wd / 4} ${y - h} L ${x} ${y - h * 0.92} L ${x + wd / 4} ${y - h} L ${x + wd / 2 + 2} ${y - h * 0.9} L ${x + wd / 2} ${y} Z`} fill={c} {...st} />
        <ellipse cx={x} cy={y - h * 0.46} rx={wd * 0.3} ry={h * 0.2} fill={lab} opacity={0.88} />
        <path d={`M ${x - wd / 2 + 3} ${y - h * 0.85} L ${x - wd / 2 + 3} ${y - 6}`} stroke="#FFFFFF" strokeWidth={3} opacity={0.22} />
      </g>
    );
  }
  if (kind === 4) {
    return (
      <g>
        <rect x={x - wd / 2} y={y - h * 0.86} width={wd} height={h * 0.86} rx={wd * 0.2} fill="#CFE0E4" opacity={0.7} {...st} />
        <rect x={x - wd / 2 + 2} y={y - h * 0.56} width={wd - 4} height={h * 0.5} rx={wd * 0.14} fill={c} />
        <rect x={x - wd / 2 - 1} y={y - h} width={wd + 2} height={h * 0.16} rx={3} fill={lab} stroke={K.ink} strokeWidth={1.4} strokeOpacity={0.55} />
      </g>
    );
  }
  return (
    <g>
      <rect x={x - wd / 2} y={y - h} width={wd} height={h} rx={3} fill={c} {...st} />
      <rect x={x - wd / 2} y={y - h} width={wd} height={Math.max(5, h * 0.12)} rx={3} fill="#000" opacity={0.22} />
      <rect x={x - wd / 2 + 4} y={y - h * 0.68} width={wd - 8} height={h * 0.36} rx={2} fill={lab} opacity={0.9} />
      <circle cx={x} cy={y - h * 0.5} r={Math.min(wd, h) * 0.1} fill={c} />
      <rect x={x - wd / 2 + 2} y={y - h + 8} width={3} height={h - 16} rx={1.5} fill="#FFFFFF" opacity={0.26} />
      <rect x={x + wd / 2 - 5} y={y - h + 3} width={4} height={h - 6} rx={2} fill="#000" opacity={0.16} />
    </g>
  );
};

/** One row of products standing on a shelf board: deterministic mix of boxes, cans, bottles, bags and jars. */
const Products: React.FC<{ u0: number; u1: number; v: number; w: number; n: number; seed: number; s?: number }> = ({ u0, u1, v, w, n, seed, s = 1 }) => {
  const R = GROCERY;
  const out: React.ReactNode[] = [];
  for (let k = 0; k < n; k++) {
    const u = u0 + ((u1 - u0) * (k + 0.5)) / n;
    const p = R.P(u, v, w);
    const h = (30 + rnd(seed, k) * 24) * R.s(w) * s;
    const wd = (20 + rnd(seed + 5, k) * 12) * R.s(w) * s;
    const c = PRODUCT_COLOURS[Math.floor(rnd(seed + 9, k) * PRODUCT_COLOURS.length)];
    const lab = LABELS[Math.floor(rnd(seed + 13, k) * LABELS.length)];
    const kind = Math.floor(rnd(seed + 17, k) * 5);
    out.push(<Item key={k} x={p.x} y={p.y} h={h} wd={wd} kind={kind} c={c} lab={lab} />);
  }
  return <g>{out}</g>;
};

/** A shelf edge rail with little price tags (some red sale tags). */
const PriceRail: React.FC<{ u0: number; u1: number; v: number; w: number; seed: number; n?: number; th?: number }> = ({ u0, u1, v, w, seed, n = 9, th = 7 }) => {
  const R = GROCERY;
  const a = R.P(u0, v, w);
  const b = R.P(u1, v, w);
  const sc = R.s(w);
  return (
    <g>
      <rect x={a.x} y={a.y} width={b.x - a.x} height={th * sc} fill="#D9D3C6" stroke={K.ink} strokeWidth={1.4} strokeOpacity={0.5} />
      {Array.from({ length: n }).map((_, i) => {
        const p = R.P(u0 + ((u1 - u0) * (i + 0.5)) / n, v, w);
        const sale = rnd(seed, i) > 0.7;
        return <rect key={i} x={p.x - 9 * sc} y={p.y + 1 * sc} width={18 * sc} height={(th - 2) * sc} fill={sale ? '#D9534F' : rnd(seed + 1, i) > 0.5 ? '#F6E7B0' : '#FFFFFF'} opacity={0.95} />;
      })}
    </g>
  );
};

/** Shelf board: a lit front edge and a dark underside, in perspective. */
const Board: React.FC<{ u0: number; u1: number; v: number; w0: number; w1: number }> = ({ u0, u1, v, w0, w1 }) => (
  <g>
    <polygon points={GROCERY.Q([[u0, v, w0], [u1, v, w0], [u1, v, w1], [u0, v, w1]])} fill={K.shelf} />
    <polygon points={GROCERY.Q([[u0, v, w1], [u1, v, w1], [u1, v + 0.014, w1], [u0, v + 0.014, w1]])} fill={K.shelfDark} />
  </g>
);

/** Shelf runs on a side wall: perspective strips of colour (products seen at an angle) with boards between. */
const SideRun: React.FC<{ u: number; w0: number; w1: number; rows: number[]; seed: number; v0?: number }> = ({ u, w0, w1, rows, seed, v0 = 0.12 }) => {
  const R = GROCERY;
  const n = 11;
  const out: React.ReactNode[] = [];
  const edges = [v0, ...rows];
  rows.forEach((vb, r) => {
    const va = edges[r] + 0.02;
    const hb = vb - 0.012;
    for (let k = 0; k < n; k++) {
      const a = w0 + ((w1 - w0) * k) / n;
      const b = w0 + ((w1 - w0) * (k + 1)) / n;
      const hh = 0.04 + rnd(seed + r, k) * 0.05;
      const c = PRODUCT_COLOURS[Math.floor(rnd(seed + 3 + r, k) * PRODUCT_COLOURS.length)];
      out.push(<polygon key={`${r}-${k}`} points={R.Q([[u, hb - hh - 0.02, a + 0.004], [u, hb - hh - 0.02, b - 0.004], [u, hb, b - 0.004], [u, hb, a + 0.004]])} fill={c} stroke={K.ink} strokeWidth={1.2} strokeOpacity={0.45} />);
      out.push(<polygon key={`l${r}-${k}`} points={R.Q([[u, hb - hh * 0.55 - 0.01, a + 0.004], [u, hb - hh * 0.55 - 0.01, b - 0.004], [u, hb - 0.012, b - 0.004], [u, hb - 0.012, a + 0.004]])} fill="#F2EBDD" opacity={0.55} />);
    }
    out.push(<polygon key={`bd${r}`} points={R.Q([[u, hb, w0], [u, hb, w1], [u, hb + 0.014, w1], [u, hb + 0.014, w0]])} fill={K.shelfDark} />);
  });
  return <g>{out}</g>;
};

/** Shelf boards on the back wall with dense products on them, uprights, price rails and a header banner. */
const BackShelves: React.FC<{ id: string }> = ({ id }) => {
  const R = GROCERY;
  const { P, Q } = R;
  const rows = [0.2, 0.34, 0.48, 0.62, 0.76, 0.9];
  const a = P(0.47, 0.1, 0);
  const b = P(0.99, 0.97, 0);
  return (
    <g>
      <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill={K.panel} />
      <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill={`url(#${id}shelfShade)`} />
      {rows.map((v, i) => (
        <g key={i}>
          <Products u0={0.482} u1={0.978} v={v} w={0.012} n={16} seed={20 + i * 7} s={0.82} />
          <polygon points={Q([[0.47, v, 0], [0.99, v, 0], [0.99, v, 0.03], [0.47, v, 0.03]])} fill={K.shelf} />
          <polygon points={Q([[0.47, v, 0.03], [0.99, v, 0.03], [0.99, v + 0.016, 0.03], [0.47, v + 0.016, 0.03]])} fill={K.shelfDark} />
          <PriceRail u0={0.485} u1={0.975} v={v + 0.016} w={0.03} seed={40 + i} n={10} th={6} />
        </g>
      ))}
      {[0.47, 0.6, 0.73, 0.86, 0.985].map((u, i) => {
        const p = P(u, 0.1, 0);
        const q = P(u, 0.97, 0);
        return <rect key={i} x={p.x - 4} y={p.y} width={8} height={q.y - p.y} fill={K.post} stroke={K.ink} strokeWidth={1.4} strokeOpacity={0.5} />;
      })}
      {/* header banner over the shelves */}
      {(() => {
        const h0 = P(0.47, 0.02, 0);
        const h1 = P(0.99, 0.09, 0);
        return (
          <g>
            <rect x={h0.x} y={h0.y} width={h1.x - h0.x} height={h1.y - h0.y} rx={5} fill="#2E5A4A" stroke={K.ink} strokeWidth={3} />
            <text x={(h0.x + h1.x) / 2} y={h1.y - 9} textAnchor="middle" fontFamily={FONT.ui} fontSize={24} fontWeight={800} letterSpacing={6} fill="#F6EFE3">CEREAL  ·  SNACKS  ·  CANS</text>
          </g>
        );
      })()}
    </g>
  );
};

/** Produce crates standing in front of the back wall under the window: apples, oranges, greens, bananas. */
const ProduceStand: React.FC = () => {
  const R = GROCERY;
  const { P } = R;
  const crate = (u0: number, u1: number, kind: number, seed: number) => {
    const top = P(u0, 0.84, 0.08);
    const topR = P(u1, 0.84, 0.08);
    const bot = P(u0, 1, 0.08);
    const sc = R.s(0.08);
    const nx = Math.round((topR.x - top.x) / (22 * sc));
    const fruit: React.ReactNode[] = [];
    for (let row = 0; row < 3; row++) {
      for (let k = 0; k < nx - row; k++) {
        const x = top.x + (k + 0.5 + row * 0.5) * ((topR.x - top.x) / nx);
        const y = top.y - 8 * sc - row * 15 * sc;
        const rr = (11 + rnd(seed, k + row * 9) * 3) * sc;
        if (kind === 0) fruit.push(<g key={`${row}${k}`}><circle cx={x} cy={y} r={rr} fill={rnd(seed + 1, k) > 0.5 ? '#C9473F' : '#D9604A'} stroke={K.ink} strokeWidth={1.6} strokeOpacity={0.6} /><path d={`M ${x} ${y - rr} l 2 -5`} stroke="#3E5A34" strokeWidth={2} /><circle cx={x - rr * 0.35} cy={y - rr * 0.35} r={rr * 0.22} fill="#FFFFFF" opacity={0.35} /></g>);
        else if (kind === 1) fruit.push(<g key={`${row}${k}`}><circle cx={x} cy={y} r={rr} fill="#E98A33" stroke={K.ink} strokeWidth={1.6} strokeOpacity={0.6} /><circle cx={x - rr * 0.3} cy={y - rr * 0.3} r={rr * 0.2} fill="#FFFFFF" opacity={0.35} /></g>);
        else if (kind === 2) fruit.push(<g key={`${row}${k}`}><circle cx={x} cy={y} r={rr * 1.15} fill={rnd(seed + 2, k) > 0.5 ? '#5E9A4C' : '#4C8440'} stroke={K.ink} strokeWidth={1.6} strokeOpacity={0.6} /><path d={`M ${x - rr * 0.6} ${y} q ${rr * 0.6} ${-rr * 0.7} ${rr * 1.2} 0`} stroke="#2E5A2E" strokeWidth={2} fill="none" /></g>);
        else fruit.push(<path key={`${row}${k}`} d={`M ${x - rr * 1.2} ${y} q ${rr * 1.2} ${rr * 1.3} ${rr * 2.4} 0 q ${-rr * 1.2} ${rr * 0.5} ${-rr * 2.4} 0 Z`} fill="#E9C84A" stroke={K.ink} strokeWidth={1.6} strokeOpacity={0.6} />);
      }
    }
    return (
      <g key={u0}>
        <FloorShadow r={R} u={[u0, u1]} w={[0.04, 0.14]} o={0.4} />
        <rect x={top.x} y={top.y} width={topR.x - top.x} height={bot.y - top.y} fill="#7A5A3A" stroke={K.ink} strokeWidth={2.5} />
        <rect x={top.x} y={top.y} width={topR.x - top.x} height={5 * sc} fill="#9A7650" />
        {[0.34, 0.68].map((k) => <path key={k} d={`M ${top.x} ${top.y + (bot.y - top.y) * k} L ${topR.x} ${top.y + (bot.y - top.y) * k}`} stroke="#4A3422" strokeWidth={2} opacity={0.7} />)}
        {fruit}
      </g>
    );
  };
  return (
    <g>
      {crate(0.04, 0.17, 0, 5)}
      {crate(0.18, 0.3, 1, 9)}
      {crate(0.31, 0.43, 2, 13)}
    </g>
  );
};

/** Ceiling: a tile grid, dark beams, light panels, vents and hanging aisle signs, all in perspective. */
const Ceiling: React.FC<{ id: string }> = ({ id }) => {
  const R = GROCERY;
  const { P, Q } = R;
  const ls: React.ReactNode[] = [];
  for (let j = 1; j < 10; j++) {
    const a = P(0, 0, j / 10);
    const b = P(1, 0, j / 10);
    ls.push(<path key={`cw${j}`} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke="#14111A" strokeWidth={2} opacity={0.6} />);
  }
  for (let i = 1; i < 10; i++) {
    const a = P(i / 10, 0, 0);
    const b = P(i / 10, 0, 1);
    ls.push(<path key={`cu${i}`} d={`M ${a.x} ${a.y} L ${b.x} ${b.y}`} stroke="#14111A" strokeWidth={2} opacity={0.5} />);
  }
  const panels: [number, number][] = [[0.14, 0.2], [0.14, 0.52], [0.7, 0.2], [0.7, 0.52], [0.42, 0.2], [0.42, 0.52]];
  return (
    <g>
      {ls}
      {/* a dark duct beam across the ceiling */}
      <polygon points={Q([[0, 0, 0.36], [1, 0, 0.36], [1, 0.035, 0.36], [0, 0.035, 0.36]])} fill="#1B1822" />
      <polygon points={Q([[0, 0, 0.36], [1, 0, 0.36], [1, 0, 0.4], [0, 0, 0.4]])} fill="#252230" />
      {/* light panels */}
      {panels.map(([u, w], i) => (
        <g key={i}>
          <polygon points={Q([[u, 0, w], [u + 0.16, 0, w], [u + 0.16, 0, w + 0.09], [u, 0, w + 0.09]])} fill="#1B1822" />
          <polygon points={Q([[u + 0.008, 0, w + 0.006], [u + 0.152, 0, w + 0.006], [u + 0.152, 0, w + 0.084], [u + 0.008, 0, w + 0.084]])} fill="#EDF4F5" />
          <polygon points={Q([[u + 0.008, 0, w + 0.006], [u + 0.08, 0, w + 0.006], [u + 0.08, 0, w + 0.084], [u + 0.008, 0, w + 0.084]])} fill="#FFFFFF" opacity={0.5} />
        </g>
      ))}
      {/* soft light falling from the front panels (screen blend, faint) */}
      {panels.slice(0, 2).map(([u, w], i) => {
        const a = P(u + 0.01, 0, w + 0.05);
        const b = P(u + 0.15, 0, w + 0.05);
        const c = P(u + 0.22, 0.6, w + 0.05);
        const d = P(u - 0.06, 0.6, w + 0.05);
        return <path key={i} d={`M ${a.x} ${a.y} L ${b.x} ${b.y} L ${c.x} ${c.y} L ${d.x} ${d.y} Z`} fill={`url(#${id}cone)`} opacity={0.08} style={{ mixBlendMode: 'screen' }} />;
      })}
      {/* hanging aisle signs */}
      {[{ u: 0.25, w: 0.55, txt: 'DAIRY', c: '#3E6FA3' }, { u: 0.75, w: 0.55, txt: 'SNACKS', c: '#C4423A' }].map((sg, i) => {
        const c = P(sg.u, 0.04, sg.w);
        const top = P(sg.u, 0, sg.w);
        const s = R.s(sg.w);
        return (
          <g key={i}>
            <path d={`M ${c.x - 70 * s} ${c.y} L ${top.x - 56 * s} ${top.y} M ${c.x + 70 * s} ${c.y} L ${top.x + 56 * s} ${top.y}`} stroke="#8A8F98" strokeWidth={2.5} />
            <rect x={c.x - 90 * s} y={c.y - 4 * s} width={180 * s} height={48 * s} rx={6 * s} fill={sg.c} stroke={K.ink} strokeWidth={3} />
            <text x={c.x} y={c.y + 32 * s} textAnchor="middle" fontFamily={FONT.ui} fontSize={26 * s} fontWeight={800} letterSpacing={4 * s} fill="#F6EFE3">{sg.txt}</text>
          </g>
        );
      })}
    </g>
  );
};

/** The freezer wall: glass doors with frost, a cold light and tubs of ice cream, plus a chest freezer on the floor. */
const Freezers: React.FC<{ id: string }> = ({ id }) => {
  const R = GROCERY;
  const { P, Q } = R;
  const doors = 4;
  const out: React.ReactNode[] = [];
  for (let d = 0; d < doors; d++) {
    const u0 = 0.755 + d * 0.058;
    const u1 = u0 + 0.054;
    const tl = P(u0, 0.62, 0.2);
    const br = P(u1, 1, 0.2);
    const sc = R.s(0.2);
    out.push(
      <g key={d}>
        <rect x={tl.x} y={tl.y} width={br.x - tl.x} height={br.y - tl.y} fill="#2B3C48" stroke="#D8E6EE" strokeWidth={2.5} />
        {[0, 1].map((r) => (
          <g key={r}>
            {Array.from({ length: 4 }).map((_, k) => {
              const c = PRODUCT_COLOURS[Math.floor(rnd(70 + d * 3 + r, k) * PRODUCT_COLOURS.length)];
              const px = tl.x + 6 * sc + ((br.x - tl.x - 12 * sc) * (k + 0.5)) / 4;
              const py = tl.y + (br.y - tl.y) * (0.38 + r * 0.36);
              return <rect key={k} x={px - 11 * sc} y={py - 28 * sc} width={22 * sc} height={28 * sc} rx={3} fill={c} opacity={0.95} stroke={K.ink} strokeWidth={1.4} strokeOpacity={0.5} />;
            })}
            <rect x={tl.x + 2} y={tl.y + (br.y - tl.y) * (0.38 + r * 0.36)} width={br.x - tl.x - 4} height={3} fill="#D8E6EE" opacity={0.7} />
          </g>
        ))}
        <rect x={tl.x} y={tl.y} width={br.x - tl.x} height={br.y - tl.y} fill={`url(#${id}frost)`} />
        <rect x={br.x - 9 * sc} y={tl.y + (br.y - tl.y) * 0.3} width={4 * sc} height={(br.y - tl.y) * 0.4} rx={2} fill="#E8EEF2" />
      </g>,
    );
  }
  return (
    <g>
      <FloorShadow r={R} u={[0.74, 0.99]} w={[0.02, 0.22]} />
      <Box r={R} u={[0.75, 0.99]} v={[0.62, 1]} w={[0.02, 0.2]} front={K.freezer} side={K.freezerDark} top="#C9D6DE" />
      {out}
      <polygon points={Q([[0.75, 0.62, 0.2], [0.99, 0.62, 0.2], [0.99, 0.62, 0.02], [0.75, 0.62, 0.02]])} fill="#DCE8EF" opacity={0.85} />
      <polygon points={Q([[0.75, 0.62, 0.2], [0.99, 0.62, 0.2], [0.99, 0.62, 0.02], [0.75, 0.62, 0.02]])} fill="none" stroke="#FFFFFF" strokeWidth={3} opacity={0.6} />
      {Array.from({ length: 6 }).map((_, i) => {
        const p = P(0.775 + i * 0.035, 0.62, 0.11);
        const c = ['#F2C9D8', '#C9D6A8', '#E8D9A8', '#B9C9E8', '#F2C9D8', '#C9D6A8'][i];
        return (
          <g key={i}>
            <ellipse cx={p.x} cy={p.y - 4} rx={16} ry={7} fill={c} stroke={K.ink} strokeWidth={1.4} strokeOpacity={0.5} />
            <ellipse cx={p.x} cy={p.y - 6} rx={9} ry={3.5} fill="#FFFFFF" opacity={0.4} />
          </g>
        );
      })}
      {/* cold spill on the floor in front of the freezers */}
      <polygon points={Q([[0.75, 1, 0.2], [0.99, 1, 0.2], [1.0, 1, 0.5], [0.72, 1, 0.5]])} fill="#BFE0F2" opacity={0.07} style={{ mixBlendMode: 'screen' }} />
    </g>
  );
};

export const Grocery: React.FC<{ t: number; id?: string; veil?: number }> = ({ t, id = 'gr', veil = 0.3 }) => {
  const R = GROCERY;
  const { P, Q, back: B } = R;
  const veilO = Math.min(veil, 0.3);
  // the storefront window on the left of the back wall: dusk sun low, a skyline, no bloom
  const wx0 = 470;
  const wx1 = 800;
  const wy0 = 398;
  const wy1 = 590;
  const sun = { x: 690, y: 560 };
  const wv = (wy1 + 8 - B.y0) / (B.y1 - B.y0);
  const wu0 = (wx0 - B.x0) / (B.x1 - B.x0);
  const wu1 = (wx1 - B.x0) / (B.x1 - B.x0);
  return (
    <g>
      <defs>
        <linearGradient id={`${id}shelfShade`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity={0.35} />
          <stop offset="0.5" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#000" stopOpacity={0.3} />
        </linearGradient>
        <linearGradient id={`${id}cone`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFF1D6" stopOpacity={1} />
          <stop offset="1" stopColor="#FFF1D6" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}frost`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#E6F4FA" stopOpacity={0.3} />
          <stop offset="0.4" stopColor="#E6F4FA" stopOpacity={0.06} />
          <stop offset="1" stopColor="#E6F4FA" stopOpacity={0.16} />
        </linearGradient>
        <linearGradient id={`${id}sheen`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0.07} />
        </linearGradient>
        <linearGradient id={`${id}refl`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#FFFFFF" stopOpacity={0.12} />
          <stop offset="1" stopColor="#FFFFFF" stopOpacity={0} />
        </linearGradient>
        <linearGradient id={`${id}wallL`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#B98A5A" stopOpacity={0.12} />
          <stop offset="0.6" stopColor="#B98A5A" stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`${id}vig`} cx="0.5" cy="0.55" r="0.75">
          <stop offset="0.6" stopColor="#000" stopOpacity={0} />
          <stop offset="1" stopColor="#0B0A12" stopOpacity={0.38} />
        </radialGradient>
        <radialGradient id={`${id}soft`}>
          <stop offset="0" stopColor="#FFD7A0" stopOpacity={1} />
          <stop offset="1" stopColor="#FFD7A0" stopOpacity={0} />
        </radialGradient>
      </defs>
      <RoomShell r={R} id={id} floor="tiles" wall={K.wall} side={K.side} floorC={K.floor} lines="#232127" />
      <Ceiling id={id} />
      {/* back wall: warm wash from the window side, a dado band, then the storefront window */}
      <rect x={B.x0} y={B.y0} width={B.x1 - B.x0} height={B.y1 - B.y0} fill={`url(#${id}wallL)`} />
      <rect x={B.x0} y={B.y1 - 74} width={B.x1 - B.x0} height={60} fill="#2E3A3E" opacity={0.55} />
      {/* Fairmart sign over the window */}
      <g>
        <rect x={wx0 - 6} y={B.y0 + 14} width={wx1 - wx0 + 12} height={44} rx={8} fill="#2E5A4A" stroke="#E9C46A" strokeWidth={3} />
        <text x={(wx0 + wx1) / 2} y={B.y0 + 46} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={800} letterSpacing={7} fill="#F6EFE3">FAIRMART</text>
      </g>
      <SkyView id={`${id}win`} clip={`M ${wx0} ${wy0} L ${wx1} ${wy0} L ${wx1} ${wy1} L ${wx0} ${wy1} Z`} box={{ x: wx0, y: wy0, w: wx1 - wx0, h: wy1 - wy0 }} t={t} sun={sun} sunR={34} />
      <g fill="#1E1824">
        <rect x={wx0 - 10} y={wy0 - 10} width={wx1 - wx0 + 20} height={12} />
        <rect x={wx0 - 10} y={wy1 - 2} width={wx1 - wx0 + 20} height={10} />
        <rect x={wx0 - 10} y={wy0 - 10} width={12} height={wy1 - wy0 + 18} />
        <rect x={wx1 - 2} y={wy0 - 10} width={12} height={wy1 - wy0 + 18} />
        {[1, 2].map((i) => <rect key={i} x={wx0 + ((wx1 - wx0) * i) / 3 - 5} y={wy0} width={10} height={wy1 - wy0} />)}
        <rect x={wx0} y={wy0 + (wy1 - wy0) * 0.34} width={wx1 - wx0} height={7} />
      </g>
      {/* window decals and a faint reflection streak on the glass */}
      <path d={`M ${wx0 + 14} ${wy0 + 10} L ${wx0 + 70} ${wy0 + 10} L ${wx0 + 14} ${wy0 + 70} Z`} fill="#FFFFFF" opacity={0.08} />
      <rect x={wx0 + 18} y={wy1 - 54} width={92} height={32} rx={5} fill="#E9C46A" stroke={K.ink} strokeWidth={2} />
      <text x={wx0 + 64} y={wy1 - 31} textAnchor="middle" fontFamily={FONT.ui} fontSize={19} fontWeight={800} letterSpacing={2} fill={K.ink}>OPEN</text>
      <polygon points={R.Q([[wu0 + 0.02, wv, 0], [wu1 - 0.02, wv, 0], [wu1 + 0.03, wv, 0.03], [wu0 - 0.03, wv, 0.03]])} fill="#6A5056" />
      {/* wall dressing between the window and the shelves: clock, sale poster, exit sign */}
      <WallClock x={866} y={B.y0 + 70} r={22} t={t * 0.4} />
      <g>
        <rect x={828} y={456} width={76} height={104} rx={4} fill="#F2E3B8" stroke={K.ink} strokeWidth={2.5} />
        <rect x={836} y={464} width={60} height={26} fill="#D9534F" />
        <text x={866} y={484} textAnchor="middle" fontFamily={FONT.ui} fontSize={19} fontWeight={800} letterSpacing={2} fill="#F6EFE3">SALE</text>
        <text x={866} y={532} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={800} fill={K.ink}>-50%</text>
        <path d="M 838 546 L 894 546" stroke={K.ink} strokeWidth={2} opacity={0.5} />
      </g>
      <g>
        <rect x={1424} y={B.y0 + 10} width={58} height={22} rx={3} fill="#2E7A4E" stroke={K.ink} strokeWidth={2} />
        <text x={1453} y={B.y0 + 27} textAnchor="middle" fontFamily={FONT.ui} fontSize={15} fontWeight={800} letterSpacing={2} fill="#E8F6EC">EXIT</text>
      </g>
      <BackShelves id={id} />
      <ProduceStand />
      {/* shelf runs down both side walls (colour strips in perspective) with a base kick */}
      <Box r={R} u={[0, 0.05]} v={[0.1, 1]} w={[0.06, 0.88]} front={K.shelf} side={K.shelfDark} />
      <SideRun u={0.05} w0={0.06} w1={0.88} rows={[0.28, 0.46, 0.64, 0.82, 0.97]} seed={31} />
      <Box r={R} u={[0.95, 1]} v={[0.1, 1]} w={[0.26, 0.9]} front={K.shelf} side={K.shelfDark} />
      <SideRun u={0.95} w0={0.26} w1={0.9} rows={[0.28, 0.46, 0.64, 0.82, 0.97]} seed={47} />
      <Freezers id={id} />
      {/* the floor: sheen, light panel reflections, the window's warm light and a yellow lane line */}
      <polygon points={Q([[0, 1, 0], [1, 1, 0], [1, 1, 1], [0, 1, 1]])} fill={`url(#${id}sheen)`} />
      {[[0.14, 0.2], [0.7, 0.2], [0.42, 0.2], [0.14, 0.52], [0.7, 0.52]].map(([u, w], i) => (
        <polygon key={i} points={Q([[u + 0.01, 1, w + 0.2], [u + 0.15, 1, w + 0.2], [u + 0.17, 1, w + 0.36], [u - 0.01, 1, w + 0.36]])} fill="#EAF2F4" opacity={0.05} style={{ mixBlendMode: 'screen' }} />
      ))}
      <polygon points={Q([[wu0 + 0.02, 1, 0.02], [wu1 - 0.02, 1, 0.02], [wu1 + 0.1, 1, 0.58], [wu0 - 0.1, 1, 0.58]])} fill="#FFB46A" opacity={0.09} style={{ mixBlendMode: 'screen' }} />
      <polygon points={Q([[0.495, 1, 0.02], [0.505, 1, 0.02], [0.51, 1, 0.9], [0.49, 1, 0.9]])} fill="#E9C46A" opacity={0.18} />
      {/* soft contact shade along the walls */}
      <polygon points={Q([[0, 0.9, 0], [0.04, 0.9, 0], [0.04, 1, 0], [0, 1, 0]])} fill="#000" opacity={0.15} />
      <LightVeil id={`${id}veil`} lights={[[640, 500, 380], [P(0.22, 0.02, 0.28).x, P(0.22, 0.02, 0.28).y + 140, 300], [P(0.78, 0.02, 0.28).x, P(0.78, 0.02, 0.28).y + 140, 300], [P(0.5, 0.02, 0.28).x, P(0.5, 0.02, 0.28).y + 140, 300], [930, 900, 420]]} o={veilO} />
      <circle cx={690} cy={540} r={280} fill="url(#kitBloom)" opacity={0.07} />
      <Glow x={690} y={520} r={260} o={0.07} />
      <Dust t={t} seed={47} x0={480} y0={380} w={360} h={380} n={24} o={0.4} />
      <Dust t={t + 50} seed={61} x0={1000} y0={360} w={420} h={400} n={14} o={0.25} />
      <rect x={-200} y={-200} width={2320} height={1480} fill={`url(#${id}vig)`} />
    </g>
  );
};

/**
 * The centre aisle gondola: draw it after the characters standing behind it (w 0.4). Its top is at v 0.62, with
 * products along it; the face shows three shelf rows of products with price rails; below it a floor reflection,
 * and in front a wet-floor sign and a stack of baskets. `freezer` swaps the top row for the open freezer look.
 */
export const GroceryAisle: React.FC<{ u?: [number, number]; freezer?: boolean; front?: number }> = ({ u = [0.16, 0.86], freezer = false, front = 0.6 }) => {
  const R = GROCERY;
  const T = GROCERY_TOP;
  const a = R.P(u[0] + 0.01, T, front);
  const b = R.P(u[1] - 0.01, 1, front);
  const wd = u[1] - u[0];
  const rowsN = Math.max(6, Math.round(wd * 30));
  const boards = [0.76, 0.88, 1.0];
    return (
    <g>
      <defs>
        <linearGradient id="gaRefl" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#B98A5A" stopOpacity={0.22} />
          <stop offset="1" stopColor="#B98A5A" stopOpacity={0} />
        </linearGradient>
      </defs>
      <FloorShadow r={R} u={[u[0] + 0.01, u[1]]} w={[front - 0.13, front + 0.04]} o={0.5} />
      {/* reflection of the gondola in the glossy floor */}
      <polygon points={R.Q([[u[0] + 0.01, 1, front], [u[1] - 0.01, 1, front], [u[1] - 0.01, 1.14, front], [u[0] + 0.01, 1.14, front]])} fill="url(#gaRefl)" />
      <Box r={R} u={[u[0] + 0.01, u[1] - 0.01]} v={[T, 1]} w={[front - 0.13, front]} front="#3F3430" side={K.shelfDark} />
      {/* shelf rows on the face: products stand on boards, price rails under each board */}
      {boards.map((v, i) => (
        <g key={i}>
          <Products u0={u[0] + 0.03} u1={u[1] - 0.03} v={v - 0.012} w={front} n={rowsN} seed={90 + i * 11 + (freezer ? 40 : 0)} s={0.62} />
          <polygon points={R.Q([[u[0] + 0.01, v - 0.012, front], [u[1] - 0.01, v - 0.012, front], [u[1] - 0.01, v + 0.004, front], [u[0] + 0.01, v + 0.004, front]])} fill={K.shelf} stroke={K.ink} strokeWidth={1.5} strokeOpacity={0.5} />
          <PriceRail u0={u[0] + 0.02} u1={u[1] - 0.02} v={v + 0.004} w={front} seed={120 + i} n={Math.max(6, Math.round(wd * 14))} th={6} />
        </g>
      ))}
      {/* end posts */}
      {[u[0] + 0.012, u[1] - 0.012].map((uu, i) => {
        const p = R.P(uu, T, front);
        const q = R.P(uu, 1, front);
        return <rect key={i} x={p.x - 5} y={p.y} width={10} height={q.y - p.y} fill={K.post} stroke={K.ink} strokeWidth={1.6} strokeOpacity={0.6} />;
      })}
      <rect x={a.x} y={a.y} width={b.x - a.x} height={b.y - a.y} fill="url(#g3fadeDown)" opacity={0.7} />
      <Box r={R} u={u} v={[T - 0.025, T]} w={[front - 0.15, front + 0.02]} front={K.topEdge} top={K.top} side={K.topEdge} rim />
      {freezer ? (
        <polygon points={R.Q([[u[0] + 0.02, T - 0.025, front + 0.02], [u[1] - 0.02, T - 0.025, front + 0.02], [u[1] - 0.02, T - 0.025, front - 0.15], [u[0] + 0.02, T - 0.025, front - 0.15]])} fill="#DCE8EF" opacity={0.9} />
      ) : null}
      <Products u0={u[0] + 0.04} u1={u[1] - 0.04} v={T - 0.025} w={front - 0.08} n={10} seed={freezer ? 77 : 55} s={1.15} />
      {/* near foreground dressing: wet-floor sign and a stack of baskets (below the aisle, in front of the floor) */}
      {(() => {
        const s = R.P(0.16, 1, 0.74);
        const k = R.s(0.74);
        const bk = R.P(0.86, 1, 0.7);
        const kb = R.s(0.7);
        return (
          <g>
            <ellipse cx={s.x} cy={s.y} rx={34 * k} ry={7 * k} fill="#000" opacity={0.35} />
            <path d={`M ${s.x - 28 * k} ${s.y} L ${s.x - 14 * k} ${s.y - 82 * k} L ${s.x + 14 * k} ${s.y - 82 * k} L ${s.x + 28 * k} ${s.y} Z`} fill="#E9C46A" stroke={K.ink} strokeWidth={3} strokeLinejoin="round" />
            <text x={s.x} y={s.y - 38 * k} textAnchor="middle" fontFamily={FONT.ui} fontSize={16 * k} fontWeight={800} fill={K.ink}>WET</text>
            <text x={s.x} y={s.y - 22 * k} textAnchor="middle" fontFamily={FONT.ui} fontSize={12 * k} fontWeight={800} fill={K.ink}>FLOOR</text>
            <ellipse cx={bk.x} cy={bk.y} rx={52 * kb} ry={9 * kb} fill="#000" opacity={0.35} />
            {[0, 1, 2].map((i) => (
              <g key={i}>
                <path d={`M ${bk.x - 48 * kb} ${bk.y - 34 * kb - i * 20 * kb} L ${bk.x - 38 * kb} ${bk.y - 4 * kb - i * 20 * kb} L ${bk.x + 38 * kb} ${bk.y - 4 * kb - i * 20 * kb} L ${bk.x + 48 * kb} ${bk.y - 34 * kb - i * 20 * kb} Z`} fill={i % 2 ? '#D9534F' : '#C4423A'} stroke={K.ink} strokeWidth={2.5} strokeLinejoin="round" />
                <path d={`M ${bk.x - 42 * kb} ${bk.y - 22 * kb - i * 20 * kb} L ${bk.x + 42 * kb} ${bk.y - 22 * kb - i * 20 * kb}`} stroke="#000" opacity={0.2} strokeWidth={2} />
              </g>
            ))}
            <path d={`M ${bk.x - 40 * kb} ${bk.y - 74 * kb} Q ${bk.x} ${bk.y - 100 * kb} ${bk.x + 40 * kb} ${bk.y - 74 * kb}`} stroke="#8A8F98" strokeWidth={4} fill="none" strokeLinecap="round" />
          </g>
        );
      })()}
    </g>
  );
};
/** A point on the aisle shelf's top, for putting things on it: u across, d 0 (back edge) to 1 (front edge). */
export const aisleTop = (u: number, d: number) => GROCERY.P(u, GROCERY_TOP - 0.025, 0.45 + 0.17 * d);
void S3;
void pts;
