import React from 'react';
import { clamp, lerp, rnd } from '../anim';
import { DP } from './palette';

// HUMBOLDT SQUID + VAMPIRE SQUID (dp-bigfin p02, p03, p10). Flat vector, thick dark outline, pure function of t.
// HUMBOLDT local coords: mantle tip at x = -260, arm tips at x = +330 (faces right = arms forward), centre y = 0.
//   flash 0..1  = body colour, pale white (0) -> violent red (1). `strobe` flashes by itself (ignores flash).
// VAMPIRE local coords: centre of head (0,0), mantle above (y -170), web cloak below (down to y ~ 190).
//   spread 0..1 web opening · filament = long feeding filament with drifting scraps ("marine snow") on it · glow = blue eyes.

type Base = { x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; opacity?: number; uid?: string; ghost?: boolean };

const mix = (a: string, b: string, k: number) => {
  const n = (h: string, i: number) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16);
  return `rgb(${[0, 1, 2].map((i) => Math.round(lerp(n(a, i), n(b, i), clamp(k)))).join(',')})`;
};

export type DpHumboldtProps = Base & { flash?: number; strobe?: boolean };

export const DpHumboldt: React.FC<DpHumboldtProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, opacity = 1, ghost = false, flash = 0, strobe = false, uid = 'a' }) => {
  const seed = uid.charCodeAt(0) + uid.length * 7;
  const f = strobe ? clamp(Math.sin((t + seed * 5) / 3.2) * 2.4 + 0.5) : clamp(flash);
  const body = ghost ? 'none' : mix('#E9E2E4', '#C4262E', f);
  const dark = ghost ? 'none' : mix('#BBB1B6', '#8C1620', f);
  const line = ghost ? '#fff' : DP.ink;
  const jet = Math.sin((t + seed) / 11);
  const arms = [-34, -24, -14, -5, 5, 14, 24, 34];
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + Math.sin((t + seed) / 30) * 7}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round">
      {/* two long hunting tentacles, then eight arms */}
      {[-1, 1].map((s) => {
        const d = `M 120 ${s * 18} C 220 ${s * 50 + Math.sin((t + seed) / 13 + s) * 26} 300 ${s * 26} 390 ${s * 44 + Math.sin((t + seed) / 15 + s * 2) * 22}`;
        return (
          <g key={s} fill="none">
            <path d={d} stroke={line} strokeWidth={17} />
            {ghost ? null : <path d={d} stroke={body} strokeWidth={8} />}
            <ellipse cx={392} cy={s * 44 + Math.sin((t + seed) / 15 + s * 2) * 22} rx={26} ry={12} fill={body} stroke={line} strokeWidth={6} />
          </g>
        );
      })}
      {arms.map((a, i) => {
        const w = Math.sin((t + seed) / 10 + i * 1.4) * 16;
        const d = `M 118 ${a * 0.8} C 180 ${a * 1.3 + w} 230 ${a * 1.5 - w} ${280 + rnd(12, i) * 40} ${a * 1.7 + w * 0.7}`;
        return (
          <g key={i} fill="none">
            <path d={d} stroke={line} strokeWidth={23} />
            {ghost ? null : <path d={d} stroke={i % 2 ? dark : body} strokeWidth={12} />}
          </g>
        );
      })}
      {/* tail fins (diamond) */}
      <path d={`M -268 0 L -186 ${-104 - jet * 8} L -96 -30 L -96 30 L -186 ${104 + jet * 8} Z`} fill={dark} stroke={line} strokeWidth={10} />
      {/* mantle */}
      <path d={`M -268 0 C -200 ${-38 - jet * 5} -80 ${-64 - jet * 6} 62 -52 L 66 52 C -80 ${64 + jet * 6} -200 ${38 + jet * 5} -268 0 Z`} fill={body} stroke={line} strokeWidth={10} />
      <path d="M 60 -46 C 92 -54 134 -38 132 0 C 134 38 92 54 60 46 C 74 16 74 -16 60 -46 Z" fill={body} stroke={line} strokeWidth={10} />
      {ghost ? null : (
        <g>
          <path d="M -220 -16 C -140 -40 -40 -44 40 -34" fill="none" stroke="#fff" strokeOpacity={0.28} strokeWidth={13} />
          {Array.from({ length: 16 }, (_, i) => (
            <circle key={i} cx={-200 + rnd(seed, i) * 240} cy={-22 + rnd(seed, i + 40) * 48} r={3 + rnd(seed, i + 80) * 3} fill="#7A0F18" opacity={0.2 + f * 0.45} />
          ))}
          <circle cx={98} cy={-4} r={25} fill="#F4F7FA" stroke={line} strokeWidth={6} />
          <circle cx={103} cy={-4} r={13} fill={DP.ink} />
          <circle cx={98} cy={-10} r={4.5} fill="#fff" />
        </g>
      )}
    </g>
  );
};

export type DpVampireProps = Base & { spread?: number; filament?: boolean; glow?: number };

export const DpVampireSquid: React.FC<DpVampireProps> = ({ x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, opacity = 1, ghost = false, spread = 0.6, filament = false, glow = 1 }) => {
  const line = ghost ? '#fff' : DP.ink;
  const skin = ghost ? 'none' : '#4A1822';
  const web = ghost ? 'none' : '#2C0C16';
  const s = clamp(spread) + Math.sin(t / 34) * 0.05;
  const flap = Math.sin(t / 17) * 14;
  const n = 8;
  const tips = Array.from({ length: n }, (_, i) => {
    const u = (i / (n - 1)) * 2 - 1;
    return { x: u * (90 + 140 * s) + Math.sin(t / 23 + i) * 5, y: 185 - s * 40 * Math.abs(u) + Math.sin(t / 29 + i * 1.7) * 7 };
  });
  let cloak = `M -74 10 C ${-100 - 60 * s} 60 ${tips[0].x} ${tips[0].y - 60} ${tips[0].x} ${tips[0].y}`;
  for (let i = 1; i < n; i++) cloak += ` Q ${(tips[i - 1].x + tips[i].x) / 2} ${(tips[i - 1].y + tips[i].y) / 2 - 42} ${tips[i].x} ${tips[i].y}`;
  cloak += ` C ${tips[n - 1].x} ${tips[n - 1].y - 60} ${100 + 60 * s} 60 74 10 Z`;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + Math.sin(t / 40) * 9}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round">
      {filament ? (
        <g>
          <path d={`M 40 40 C 180 20 250 ${80 + Math.sin(t / 31) * 20} 420 ${60 + Math.sin(t / 27) * 30}`} fill="none" stroke="#D8C9CF" strokeOpacity={0.75} strokeWidth={4} />
          {Array.from({ length: 9 }, (_, i) => {
            const u = 0.35 + rnd(41, i) * 0.65;
            return <circle key={i} cx={40 + u * 380 + Math.sin(t / 25 + i) * 6} cy={40 + u * 20 + Math.sin(u * 3.14) * 16 + rnd(42, i) * 24 - 12} r={4 + rnd(43, i) * 6} fill="#CFD6D2" opacity={0.75} />;
          })}
        </g>
      ) : null}
      {/* ear fins */}
      {[-1, 1].map((d) => (
        <path key={d} d={`M ${d * 56} -110 C ${d * 130} ${-168 + flap} ${d * 178} ${-112 + flap} ${d * 128} ${-78 + flap * 0.6} C ${d * 104} -66 ${d * 76} -70 ${d * 60} -74 Z`} fill={skin} stroke={line} strokeWidth={9} />
      ))}
      <path d={cloak} fill={web} stroke={line} strokeWidth={10} />
      {ghost
        ? null
        : tips.map((p, i) => (
            <g key={i} fill="none">
              <path d={`M ${(i - 3.5) * 14} 20 Q ${p.x * 0.6} ${p.y * 0.45} ${p.x} ${p.y}`} stroke="#6E2433" strokeWidth={9} />
              <path d={`M ${p.x * 0.72} ${p.y * 0.72} l ${-10} ${14} M ${p.x * 0.86} ${p.y * 0.86} l ${10} ${14}`} stroke="#A34A5B" strokeWidth={3} />
            </g>
          ))}
      <path d="M 0 -178 C 62 -176 96 -110 86 -40 C 82 8 50 34 0 36 C -50 34 -82 8 -86 -40 C -96 -110 -62 -176 0 -178 Z" fill={skin} stroke={line} strokeWidth={10} />
      {ghost ? null : <path d="M -56 -128 C -36 -158 4 -166 34 -156" fill="none" stroke="#fff" strokeOpacity={0.18} strokeWidth={14} />}
      {ghost
        ? null
        : [-1, 1].map((d) => (
            <g key={d}>
              <circle cx={d * 46} cy={-28} r={48} fill="url(#dpGlowCyan)" opacity={0.75 * glow} />
              <circle cx={d * 46} cy={-28} r={22} fill={mix('#1B2A44', '#62B6FF', glow)} stroke={line} strokeWidth={6} />
              <circle cx={d * 46} cy={-28} r={9} fill={DP.ink} />
              <circle cx={d * 46 - 6} cy={-35} r={4.5} fill="#fff" />
            </g>
          ))}
    </g>
  );
};

/** Brief name: one component, two animals. */
export const DpSquid: React.FC<({ kind?: 'humboldt' } & DpHumboldtProps) | ({ kind: 'vampire' } & DpVampireProps)> = (props) =>
  props.kind === 'vampire' ? <DpVampireSquid {...props} /> : <DpHumboldt {...props} />;
