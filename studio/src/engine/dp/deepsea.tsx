import React from 'react';
import { clamp, rnd } from '../anim';
import { DP } from './palette';
import { DpBeam, DpLamp } from './submersible';

// DEEPSEA CHALLENGER (2012, James Cameron: bright green VERTICAL craft) and LIMITING FACTOR (2019, Victor Vescovo: titanium sub).
// Simple silhouettes, not engineering drawings. Local coords: (0,0) = middle of the craft. Both about 520 units tall / wide.
//   kind "challenger" | "limiting"   silhouette = black shape with thin rim (timeline cards)
//   leak 0..1 = drops of hydraulic fluid leaking out (p06)          lights 0..1

export type DpDeepseaProps = { kind?: 'challenger' | 'limiting'; x?: number; y?: number; scale?: number; flip?: boolean; t?: number; rot?: number; opacity?: number; ghost?: boolean; silhouette?: boolean; leak?: number; lights?: number };

export const DpDeepsea: React.FC<DpDeepseaProps> = ({ kind = 'challenger', x = 960, y = 540, scale = 1, flip = false, t = 0, rot = 0, opacity = 1, ghost = false, silhouette = false, leak = 0, lights = 1 }) => {
  const line = ghost ? '#fff' : silhouette ? '#7FB8CC' : DP.ink;
  const f = (c: string) => (ghost ? 'none' : silhouette ? '#02060B' : c);
  const clean = !ghost && !silhouette;
  const sub = kind === 'limiting';
  return (
    <g opacity={opacity} transform={`translate(${x} ${y + Math.sin(t / 36) * 6}) rotate(${rot}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round" stroke={line} strokeWidth={silhouette ? 5 : 10} strokeDasharray={ghost ? '18 12' : undefined}>
      {sub ? (
        <g>
          {clean ? <DpBeam x={150} y={122} angle={14} len={620} o={lights} /> : null}
          <path d="M -130 -200 C -90 -244 90 -244 130 -200 C 168 -150 172 110 138 176 C 90 224 -90 224 -138 176 C -172 110 -168 -150 -130 -200 Z" fill={f('#D5DCE1')} />
          <rect x={-60} y={-270} width={120} height={46} rx={14} fill={f('#2B3440')} />
          {[-1, 1].map((s) => (
            <g key={s}>
              <rect x={s > 0 ? 148 : -196} y={-96} width={48} height={74} rx={14} fill={f('#3A4553')} />
              <rect x={s > 0 ? 144 : -188} y={74} width={44} height={66} rx={14} fill={f('#3A4553')} />
            </g>
          ))}
          <path d="M -120 210 L -140 250 H -60 M 120 210 L 140 250 H 60" fill="none" />
          <circle cx={0} cy={86} r={82} fill={f('#8F9AA6')} />
          <circle cx={26} cy={86} r={26} fill={f('#0D2233')} strokeWidth={7} />
          {clean ? <path d="M -100 -190 C -140 -130 -144 40 -124 120" fill="none" stroke="#fff" strokeOpacity={0.7} strokeWidth={16} /> : null}
          {clean ? <path d="M -140 -60 H 140" fill="none" strokeOpacity={0.4} strokeWidth={5} /> : null}
          {clean ? <DpLamp x={132} y={122} on={lights} r={15} /> : null}
          {clean ? <DpLamp x={-130} y={122} on={lights} r={15} /> : null}
        </g>
      ) : (
        <g>
          {clean ? <DpBeam x={94} y={20} angle={12} len={640} o={lights} /> : null}
          {/* tall narrow float column, crew sphere at the bottom */}
          <path d="M -62 -250 C -40 -292 40 -292 62 -250 L 74 150 C 60 176 -60 176 -74 150 Z" fill={f('#7BD634')} />
          {clean ? <path d="M -40 -240 L -50 140" fill="none" stroke="#fff" strokeOpacity={0.4} strokeWidth={14} /> : null}
          {clean ? [-160, -60, 40].map((i) => <line key={i} x1={-68} y1={i} x2={68} y2={i} strokeOpacity={0.45} strokeWidth={5} />) : null}
          <rect x={-18} y={-318} width={36} height={40} rx={8} fill={f('#2B3440')} />
          {/* light bar + thrusters */}
          <rect x={72} y={-170} width={20} height={270} rx={9} fill={f('#2B3440')} strokeWidth={6} />
          {clean ? [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={86} cy={-146 + i * 54} r={8} fill={lights > 0.5 ? '#fff' : '#8794A3'} strokeWidth={3} />) : null}
          <rect x={-106} y={-60} width={36} height={62} rx={12} fill={f('#3A4553')} strokeWidth={7} />
          <rect x={-106} y={50} width={36} height={62} rx={12} fill={f('#3A4553')} strokeWidth={7} />
          <circle cx={0} cy={214} r={62} fill={f('#8F9AA6')} />
          <circle cx={20} cy={214} r={19} fill={f('#0D2233')} strokeWidth={6} />
          <path d="M -60 150 L -72 290 M 60 150 L 72 290" fill="none" />
        </g>
      )}
      {clamp(leak) > 0 && !ghost
        ? Array.from({ length: 10 }, (_, i) => {
            const k = ((t / 40 + rnd(71, i)) % 1 + 1) % 1;
            return <ellipse key={i} cx={-86 - k * 40 * rnd(72, i)} cy={(sub ? 10 : 100) + k * 260} rx={6} ry={9} fill="#C9A447" stroke="none" opacity={clamp(leak) * (1 - k)} />;
          })
        : null}
    </g>
  );
};
