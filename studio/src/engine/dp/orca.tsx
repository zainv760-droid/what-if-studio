import React from 'react';
import { DP } from './palette';

// ORCA / KILLER WHALE (STYLE.md 2): flat vector, THICK dark outline, white chin + belly + eye patch, grey saddle, tall dorsal fin.
// SAME UNIT SCALE AS DpHumpback: a mammal-eating orca is ~7 m, the humpback ~15 m, so at equal `scale` the orca is ~0.45 x as long.
// Local coords: nose at x = +260, fluke root at x = -228, centre line y = 0. Length ~490 units * scale. Facing right (flip = true to face left).
// Idle motion built in: fluke beat, body bob, paddle sway. All driven by t (frames).

const BODY =
  'M 262 8 C 242 -20 202 -48 142 -58 C 82 -66 20 -66 -40 -58 C -110 -48 -172 -30 -228 -14 L -232 18 C -172 34 -110 52 -40 62 C 20 68 90 66 150 54 C 202 44 242 28 262 8 Z';
const WHITE_BELLY = 'M 276 12 C 220 38 150 50 80 56 C 20 60 -60 54 -118 38 C -150 28 -176 22 -200 20 L -200 150 L 276 150 Z';
const DORSAL = 'M 24 -60 C 12 -140 -8 -202 -36 -238 C -52 -196 -60 -120 -58 -56 Z';
const PADDLE = 'M 104 42 C 96 92 62 134 18 156 C 8 112 30 72 54 48 Z';
const FLUKE = 'M 6 -6 C -18 -38 -52 -68 -96 -88 C -90 -54 -72 -26 -46 -2 C -72 24 -90 54 -96 88 C -52 68 -18 38 6 6 Z';

export type DpOrcaProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  /** 0 closed .. 1 wide open (teeth show) */
  mouth?: number;
  /** tail beat speed multiplier (0 = frozen, only for stills) */
  swim?: number;
  rot?: number;
  opacity?: number;
  /** tall straight dorsal fin of an adult male (default) vs a shorter curved one */
  male?: boolean;
  /** unique id when several orcas share a shot (clipPath ids) */
  uid?: string;
  /** outline only, no fill */
  ghost?: boolean;
};

export const DpOrca: React.FC<DpOrcaProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, mouth = 0, swim = 1, rot = 0, opacity = 1, male = true, uid = 'a', ghost = false }) => {
  const body = '#1C2733';
  const white = '#E8EEF1';
  const beat = Math.sin((t * swim) / 11) * 9;
  const bob = Math.sin((t * swim) / 26) * 5;
  const flap = Math.sin((t * swim) / 17) * 6;
  const sw = ghost ? 5 : 9;
  const fill = (c: string) => (ghost ? 'none' : c);
  const cid = `dpOrca-${uid}`;
  const m = Math.max(0, Math.min(1, mouth));
  const th = m * 28;
  const dorsalSy = male ? 1 : 0.62;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + bob * scale}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`}>
      <defs>
        <clipPath id={cid}>
          <path d={BODY} />
        </clipPath>
      </defs>
      <g strokeLinejoin="round" strokeLinecap="round" stroke={ghost ? '#fff' : DP.ink} strokeOpacity={ghost ? 0.75 : 1} strokeDasharray={ghost ? '16 10' : undefined} strokeWidth={sw}>
        {/* fluke swings round the tail stock */}
        <g transform={`translate(-226 0) rotate(${beat})`}>
          <path d={FLUKE} fill={fill(body)} />
        </g>
        <g transform={`translate(0 -58) scale(1 ${dorsalSy}) translate(0 58)`}>
          <path d={DORSAL} fill={fill(body)} />
        </g>
        <path d={BODY} fill={fill(body)} />
        {ghost ? null : (
          <g clipPath={`url(#${cid})`}>
            <path d={WHITE_BELLY} fill={white} stroke="none" />
            {/* white lobe that climbs the flank near the tail */}
            <path d="M -60 66 C -80 30 -110 14 -150 12 C -120 36 -112 54 -118 70 Z" fill={white} stroke="none" />
            {/* grey saddle behind the dorsal fin */}
            <ellipse cx={-92} cy={-46} rx={58} ry={13} fill="#8A97A3" opacity={0.85} stroke="none" />
            {/* the one soft highlight along the back */}
            <path d="M 236 -4 C 200 -34 150 -52 90 -57 C 30 -60 -40 -54 -110 -42" fill="none" stroke="#fff" strokeOpacity={0.12} strokeWidth={14} />
          </g>
        )}
        {/* white eye patch + eye */}
        {ghost ? null : <ellipse cx={176} cy={-18} rx={34} ry={11} transform="rotate(-22 176 -18)" fill={white} stroke={DP.ink} strokeWidth={3} />}
        {ghost ? null : <circle cx={198} cy={-6} r={6.5} fill={DP.ink} stroke="none" />}
        {/* mouth: line when closed; dark gape + conical teeth when open */}
        {m > 0.04 ? (
          <g>
            <polygon points={`258,12 150,34 ${150 + 118 * Math.cos((th * Math.PI) / 180)},${34 + 118 * Math.sin((th * Math.PI) / 180)}`} fill="#1B0A10" stroke={DP.ink} strokeWidth={5} />
            {Array.from({ length: 6 }, (_, i) => (
              <polygon key={i} points={`${176 + i * 15},${32 + i * -3.2} ${190 + i * 15},${32 + i * -3.2} ${183 + i * 15},${32 + i * -3.2 + 8 + 14 * m}`} fill="#EFE6CF" stroke={DP.ink} strokeWidth={2} />
            ))}
            <g transform={`rotate(${th} 150 34)`}>
              <path d="M 150 34 C 190 52 240 40 258 14 C 250 54 200 74 150 60 Z" fill={fill(white)} stroke={DP.ink} strokeWidth={6} />
              {Array.from({ length: 5 }, (_, i) => (
                <polygon key={i} points={`${178 + i * 15},46 ${192 + i * 15},46 ${185 + i * 15},${46 - 8 - 14 * m}`} fill="#EFE6CF" stroke={DP.ink} strokeWidth={2} transform={`translate(0 ${i * -2})`} />
              ))}
            </g>
          </g>
        ) : (
          <path d="M 258 12 C 220 36 180 40 150 36" fill="none" stroke={DP.ink} strokeWidth={5} />
        )}
        {/* pectoral paddle */}
        <g transform={`translate(104 44) rotate(${flap}) translate(-104 -44)`}>
          <path d={PADDLE} fill={fill(body)} />
        </g>
      </g>
    </g>
  );
};
