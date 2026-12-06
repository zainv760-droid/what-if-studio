import React from 'react';
import { clamp, easeOut, rnd } from '../../engine/anim';
import { DP, DPFONT, DpBubbles, DpDefs } from '../../engine/dp';

// Shared helpers for dp-megalodon p06 + p07 (claude-D). p07/common.tsx re-exports this file.
// NicoleMap is the RECURRING route asset (p14, p17 call it again): <NicoleMap t p /> where p = 0..1 route progress, nicolePos(p) = the dot.
// Not imported from p02 / p04 common files.

/** local frame of a voice moment: the shot starts 2 frames before its first word (plan.py LEAD), so t = 2 at the first word. */
export const ev = (sec: number, s0: number) => Math.round((sec - s0) * 30) + 2;

/** One continuous camera move: scale (and drift) around a point, over the shot's own length. */
export const Cam: React.FC<{ t: number; len: number; from?: number; to?: number; cx?: number; cy?: number; dx?: number; dy?: number; children: React.ReactNode }> = ({
  t, len, from = 1, to = 1.1, cx = 960, cy = 540, dx = 0, dy = 0, children,
}) => {
  const k = clamp(t / Math.max(1, len));
  const s = from + (to - from) * k;
  return <g transform={`translate(${cx + dx * k} ${cy + dy * k}) scale(${s}) translate(${-cx} ${-cy})`}>{children}</g>;
};

export const Dark: React.FC<{ c?: string }> = ({ c = '#050A12' }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill={c} />
  </g>
);

export const Vig: React.FC = () => <rect width={1920} height={1080} fill="url(#dpVig)" />;

export const Dust: React.FC<{ t: number; n?: number; seed?: number; opacity?: number }> = ({ t, n = 26, seed = 5, opacity = 0.4 }) => (
  <DpBubbles t={t} n={n} seed={seed} rise={0.12} opacity={opacity} />
);

/** Yellow short caption (STYLE.md: short facts inside animation). t = frames since it appears. */
export const Cap: React.FC<{ x?: number; y?: number; text: string; t: number; size?: number }> = ({ x = 960, y = 960, text, t, size = 58 }) => {
  const k = easeOut(clamp(t / 10));
  const common = { x, y: y + (1 - k) * 14, textAnchor: 'middle' as const, fontFamily: DPFONT, fontWeight: 900, fontSize: size, letterSpacing: 4, opacity: k };
  return (
    <g>
      <text {...common} fill={DP.ink} stroke={DP.ink} strokeWidth={12} strokeLinejoin="round">
        {text}
      </text>
      <text {...common} fill={DP.yellow}>
        {text}
      </text>
    </g>
  );
};

// ---------------------------------------------------------------- WHALE SHARK (flat vector, thick outline, light spots)
// Local coords like DpShark: nose x = +500, tail x = -520, centre y = 0, ~1000 units long. Facing right (flip to face left).
const WS_BODY = 'M 500 8 C 500 -34 450 -64 340 -82 C 200 -108 40 -104 -120 -84 C -260 -66 -380 -46 -470 -30 L -470 30 C -380 46 -260 66 -120 86 C 40 106 200 112 340 94 C 450 78 500 52 500 8 Z';
const WS_BELLY = 'M 520 30 C 400 50 250 60 100 66 C -100 72 -300 52 -480 18 L -480 200 L 520 200 Z';
const WS_TAIL = 'M -440 0 C -470 -60 -500 -150 -560 -230 C -540 -140 -520 -70 -500 -10 C -520 50 -540 120 -580 190 C -520 140 -480 70 -440 12 Z';
const WS_DORSAL = 'M 20 -100 C -10 -170 -50 -210 -110 -230 C -100 -170 -110 -130 -150 -92 Z';
const WS_PECT = 'M 190 80 C 140 150 60 200 -40 230 C -10 170 40 125 80 96 Z';

export const WhaleShark: React.FC<{ x?: number; y?: number; scale?: number; flip?: boolean; t?: number; mouth?: number; uid?: string; opacity?: number; ghost?: boolean }> = ({
  x = 960, y = 540, scale = 1, flip = false, t = 0, mouth = 0, uid = 'ws', opacity = 1, ghost = false,
}) => {
  const beat = Math.sin(t / 22) * 5;
  const bob = Math.sin(t / 36) * 6;
  const flap = Math.sin(t / 26) * 4;
  const cid = `dpWs-${uid}`;
  const body = '#2E4A60';
  const belly = '#D5E0E6';
  const sw = ghost ? 6 : 11;
  const fill = (c: string) => (ghost ? 'none' : c);
  const spots = Array.from({ length: 70 }, (_, i) => {
    const sx = -430 + rnd(11, i) * 880;
    const sy = -72 + rnd(12, i) * 78;
    return { sx, sy, r: 3.2 + rnd(13, i) * 4.2 };
  });
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <clipPath id={cid}>
          <path d={WS_BODY} />
        </clipPath>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '18 12' : undefined} strokeWidth={sw}>
        <g transform={`rotate(${beat * 0.7} -440 0)`}>
          <path d={WS_TAIL} fill={fill(body)} />
        </g>
        <path d={WS_DORSAL} fill={fill(body)} />
        <path d={WS_BODY} fill={fill(body)} />
        {!ghost ? (
          <g clipPath={`url(#${cid})`} stroke="none">
            <path d={WS_BELLY} fill={belly} />
            {spots.map((s, i) => (
              <circle key={i} cx={s.sx} cy={s.sy} r={s.r} fill="#DCEBF2" opacity={0.85} />
            ))}
            <path d="M 470 -4 C 400 -40 300 -70 180 -80 C 100 -88 20 -88 -60 -76" fill="none" stroke="#7FA3B8" strokeOpacity={0.5} strokeWidth={6} />
          </g>
        ) : null}
        <g transform={`rotate(${flap} 190 80)`}>
          <path d={WS_PECT} fill={fill(body)} />
        </g>
        {/* the wide flat mouth at the very front: opens with `mouth` */}
        {!ghost ? (
          <g>
            <ellipse cx={478} cy={26} rx={8 + 20 * mouth} ry={8 + 52 * mouth} fill="#02060B" stroke={DP.ink} strokeWidth={6} />
            <circle cx={410} cy={-12} r={8} fill={DP.ink} />
          </g>
        ) : null}
      </g>
    </g>
  );
};

/** Tiny food (plankton) streaming left, toward a mouth at (mx, my). Pure function of t. */
export const Plankton: React.FC<{ t: number; mx: number; my: number; n?: number; spread?: number }> = ({ t, mx, my, n = 70, spread = 260 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const life = 120 + rnd(31, i) * 80;
      const k = ((t + rnd(32, i) * life) % life) / life;
      const sx = mx + 700 * (1 - k) + 10;
      const sy = my + (rnd(33, i) - 0.5) * spread * (1 - k * 0.75);
      return <circle key={i} cx={sx} cy={sy} r={2.2 + rnd(34, i) * 3.4} fill="#E8F6C6" opacity={0.25 + 0.55 * (1 - Math.abs(k - 0.5) * 1.4)} />;
    })}
  </g>
);

// ---------------------------------------------------------------- WHALE (dark silhouette prey), nose x = +460, tail x = -460
export const Whale: React.FC<{ x?: number; y?: number; scale?: number; flip?: boolean; t?: number; opacity?: number }> = ({ x = 1400, y = 520, scale = 1, flip = false, t = 0, opacity = 1 }) => {
  const beat = Math.sin(t / 18) * 7;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + Math.sin(t / 30) * 5}) scale(${flip ? -scale : scale} ${scale})`}>
      <g strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={10}>
        <g transform={`rotate(${beat} -380 0)`}>
          <path d="M -380 0 C -420 -40 -470 -90 -540 -120 C -520 -60 -500 -20 -480 6 C -500 36 -520 80 -540 128 C -470 96 -420 50 -380 16 Z" fill="#1B2B3C" />
        </g>
        <path d="M 460 20 C 470 -30 400 -90 280 -110 C 120 -140 -100 -120 -260 -70 C -330 -45 -380 -20 -400 0 C -380 24 -330 50 -250 70 C -80 120 160 120 300 90 C 400 70 450 50 460 20 Z" fill="#1B2B3C" />
        <path d="M 440 30 C 330 70 150 110 -80 100 C -220 90 -300 60 -370 22 L -370 70 C -250 120 0 150 200 120 C 340 98 420 70 440 30 Z" fill="#33485C" stroke="none" />
        <path d="M 140 70 C 100 150 20 230 -80 270 C -60 200 -20 140 20 96 Z" fill="#22364A" />
        <circle cx={330} cy={20} r={7} fill={DP.ink} stroke="none" />
      </g>
    </g>
  );
};

// ---------------------------------------------------------------- WHALE BONE with tooth-mark notches (p06 S08, p07 S11)
const bez = (a: number[], b: number[], c: number[], u: number) => [(1 - u) * (1 - u) * a[0] + 2 * (1 - u) * u * b[0] + u * u * c[0], (1 - u) * (1 - u) * a[1] + 2 * (1 - u) * u * b[1] + u * u * c[1]];
const BA = [-520, 80];
const BB = [0, -380];
const BC = [520, 80];
/** local position of a point on the big rib arc (u 0..1). The notch row sits at u 0.40..0.62. */
export const boneAt = (u: number) => bez(BA, BB, BC, u);

export const WhaleBone: React.FC<{ x?: number; y?: number; scale?: number; p?: number; opacity?: number }> = ({ x = 960, y = 700, scale = 1, p = 1, opacity = 1 }) => {
  const d = `M ${BA[0]} ${BA[1]} Q ${BB[0]} ${BB[1]} ${BC[0]} ${BC[1]}`;
  const d2 = `M ${BA[0] + 90} ${BA[1] + 40} Q ${BB[0] + 60} ${BB[1] + 230} ${BC[0] + 140} ${BC[1] + 40}`;
  const notches = Array.from({ length: 7 }, (_, i) => 0.4 + i * 0.035);
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d={d2} fill="none" stroke={DP.ink} strokeWidth={70} strokeLinecap="round" opacity={0.7} />
      <path d={d2} fill="none" stroke="#9A9786" strokeWidth={52} strokeLinecap="round" opacity={0.7} />
      <path d={d} fill="none" stroke={DP.ink} strokeWidth={96} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#D8D2BF" strokeWidth={76} strokeLinecap="round" />
      <path d={d} fill="none" stroke="#fff" strokeOpacity={0.35} strokeWidth={10} strokeLinecap="round" transform="translate(0 -22)" />
      {notches.map((u, i) => {
        const [px, py] = boneAt(u);
        const [qx, qy] = boneAt(u + 0.01);
        const L = Math.hypot(qx - px, qy - py) || 1;
        const nx = (qy - py) / L;
        const ny = -(qx - px) / L; // normal toward the outside of the arc
        const k = easeOut(clamp(p * 7 - i));
        return <line key={i} x1={px + nx * 40} y1={py + ny * 40} x2={px + nx * (40 - 70 * k)} y2={py + ny * (40 - 70 * k)} stroke="#2A2418" strokeWidth={13} strokeLinecap="round" opacity={k} />;
      })}
    </g>
  );
};

// ---------------------------------------------------------------- NICOLE MAP (recurring DATA asset)
const OUT = [[415, 665], [700, 560], [1100, 520], [1425, 620]];
const BACK = [[1425, 620], [1150, 790], [800, 800], [415, 675]];
const cub = (P: number[][], u: number) => {
  const m = 1 - u;
  return [
    m * m * m * P[0][0] + 3 * m * m * u * P[1][0] + 3 * m * u * u * P[2][0] + u * u * u * P[3][0],
    m * m * m * P[0][1] + 3 * m * m * u * P[1][1] + 3 * m * u * u * P[2][1] + u * u * u * P[3][1],
  ];
};
/** the dot's map position at route progress p (0 = South Africa, 0.5 = Australia, 1 = back). */
export const nicolePos = (p: number) => {
  const q = clamp(p);
  const [x, y] = q < 0.5 ? cub(OUT, q * 2) : cub(BACK, (q - 0.5) * 2);
  return { x, y };
};

const AFRICA = '-20,60 330,60 470,170 560,330 500,470 470,560 430,640 395,690 350,680 330,610 270,520 200,420 120,300 -20,250';
const AUSTRALIA = '1400,380 1500,330 1640,340 1760,300 1900,380 1960,520 1900,700 1800,820 1640,830 1500,780 1440,700 1420,560 1380,470';

export const NicoleMap: React.FC<{ t: number; p: number; dim?: number }> = ({ t, p, dim = 1 }) => {
  const q = clamp(p);
  const outP = clamp(q * 2);
  const backP = clamp(q * 2 - 1);
  const dot = nicolePos(q);
  const dO = `M ${OUT[0][0]} ${OUT[0][1]} C ${OUT[1][0]} ${OUT[1][1]} ${OUT[2][0]} ${OUT[2][1]} ${OUT[3][0]} ${OUT[3][1]}`;
  const dB = `M ${BACK[0][0]} ${BACK[0][1]} C ${BACK[1][0]} ${BACK[1][1]} ${BACK[2][0]} ${BACK[2][1]} ${BACK[3][0]} ${BACK[3][1]}`;
  return (
    <g opacity={dim}>
      <DpDefs />
      <rect width={1920} height={1080} fill="#050B14" />
      {/* faint map grid */}
      <g stroke="#5FD6E8" strokeOpacity={0.07} strokeWidth={2}>
        {Array.from({ length: 13 }, (_, i) => (
          <line key={`v${i}`} x1={i * 160} y1={0} x2={i * 160} y2={1080} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <line key={`h${i}`} x1={0} y1={i * 160 - 20} x2={1920} y2={i * 160 - 20} />
        ))}
      </g>
      <g strokeLinejoin="round" stroke={DP.ink} strokeWidth={10} fill="#12303F">
        <polygon points={AFRICA} />
        <polygon points={AUSTRALIA} />
      </g>
      <g fontFamily={DPFONT} fontWeight={800} fontSize={34} letterSpacing={8} fill={DP.white} fillOpacity={0.55} textAnchor="middle">
        <text x={290} y={300}>SOUTH AFRICA</text>
        <text x={1690} y={600}>AUSTRALIA</text>
      </g>
      {/* route: out (solid) and back (dashed), draw on with progress */}
      <path d={dO} fill="none" stroke={DP.cyan} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - outP} />
      <path d={dB} fill="none" stroke="#A8F0FA" strokeWidth={6} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - backP} opacity={backP > 0 ? 1 : 0} />
      {/* start and finish markers */}
      <circle cx={OUT[0][0]} cy={OUT[0][1]} r={13} fill={DP.white} stroke={DP.ink} strokeWidth={5} />
      <circle cx={OUT[3][0]} cy={OUT[3][1]} r={13} fill={DP.white} stroke={DP.ink} strokeWidth={5} opacity={outP >= 1 ? 1 : 0.0} />
      {/* Nicole: a glowing dot with a soft pulse */}
      {q > 0 ? (
        <g transform={`translate(${dot.x} ${dot.y})`}>
          <circle r={34 + Math.sin(t / 6) * 6} fill={DP.orange} opacity={0.25} />
          <circle r={17} fill={DP.orange} stroke={DP.ink} strokeWidth={5} />
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- UNITED STATES (rough ghost outline, 520 x 300 units)
export const UsOutline: React.FC<{ x: number; y: number; scale?: number; t: number; label?: string }> = ({ x, y, scale = 1, t, label }) => {
  const k = easeOut(clamp(t / 12));
  return (
    <g opacity={k} transform={`translate(${x} ${y}) scale(${scale})`}>
      <polygon
        points="-260,-120 -110,-135 -100,-120 120,-130 170,-110 240,-120 255,-70 225,-10 200,40 150,80 100,120 60,100 10,140 -40,150 -80,110 -140,100 -200,40 -250,-10 -262,-70"
        fill="#fff"
        fillOpacity={0.07}
        stroke="#fff"
        strokeOpacity={0.7}
        strokeWidth={6 / scale}
        strokeDasharray="16 12"
        strokeLinejoin="round"
      />
      {label ? (
        <text y={-190} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={80} fill={DP.cyan} stroke={DP.ink} strokeWidth={10} paintOrder="stroke">
          {label}
        </text>
      ) : null}
    </g>
  );
};
