import React from 'react';
import { DP } from './palette';

// DIRECTOR = "you": a small human, DP vector style (thick dark outline, flat fills), ORANGE accent (cap, vest, lanyard).
// Local coords: feet at y = 0, about 270 units tall, facing right. Scale it down in wide shots (the tiny human next to the shark IS the story).

export type DpDirectorProps = {
  x?: number;
  y?: number;
  scale?: number;
  flip?: boolean;
  t?: number;
  pose?: 'stand' | 'walk' | 'look' | 'hold';
  /** show a megalodon tooth in the raised hand (pose "hold") */
  tooth?: boolean;
  clipboard?: boolean;
  opacity?: number;
};

export const DpDirector: React.FC<DpDirectorProps> = ({ x = 960, y = 800, scale = 1, flip = false, t = 0, pose = 'stand', tooth = false, clipboard = false, opacity = 1 }) => {
  const sw = 7;
  const breath = Math.sin(t / 22) * 2.2;
  const walk = pose === 'walk' ? Math.sin(t / 5) : 0;
  const legA = walk * 22;
  const armBack = pose === 'walk' ? -walk * 22 : 4;
  const headTilt = pose === 'look' ? -14 : 0;
  const frontArm = pose === 'hold' ? -120 + Math.sin(t / 18) * 3 : pose === 'look' ? -30 : walk * 22;
  const bobY = pose === 'walk' ? -Math.abs(Math.sin(t / 5)) * 5 : 0;
  return (
    <g opacity={opacity} transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`} strokeLinejoin="round" strokeLinecap="round" stroke={DP.ink} strokeWidth={sw}>
      <g transform={`translate(0 ${bobY})`}>
        {/* back arm */}
        <g transform={`translate(0 -190) rotate(${armBack})`}>
          <rect x={-10} y={0} width={22} height={80} rx={11} fill="#16212F" />
          <circle cx={1} cy={86} r={11} fill={DP.skin} />
        </g>
        {/* legs */}
        <g transform={`translate(-9 -112) rotate(${-legA})`}>
          <rect x={-12} y={0} width={24} height={108} rx={10} fill="#141D29" />
          <rect x={-12} y={96} width={40} height={16} rx={8} fill="#0A0F16" />
        </g>
        <g transform={`translate(11 -112) rotate(${legA})`}>
          <rect x={-12} y={0} width={24} height={108} rx={10} fill="#1B2736" />
          <rect x={-12} y={96} width={40} height={16} rx={8} fill="#0A0F16" />
        </g>
        {/* torso: dark jacket + orange vest panel + lanyard */}
        <g transform={`translate(0 ${breath * 0.4})`}>
          <rect x={-34} y={-208} width={68} height={104} rx={20} fill={DP.jacket} />
          <path d="M -34 -190 L 4 -208 L 34 -190 L 34 -110 L -34 -110 Z" fill={DP.orange} stroke="none" opacity={0.95} />
          <rect x={-34} y={-208} width={68} height={104} rx={20} fill="none" />
          <path d="M -10 -206 L 6 -150 M 20 -206 L 6 -150" stroke="#1B1208" strokeWidth={4} fill="none" />
          <rect x={-1} y={-152} width={16} height={22} rx={3} fill="#fff" strokeWidth={3} />
        </g>
        {/* head */}
        <g transform={`translate(0 ${-232 + breath}) rotate(${headTilt})`}>
          <circle cx={0} cy={0} r={34} fill={DP.skin} />
          <path d="M -35 -4 C -36 -40 36 -44 35 -4 Z" fill={DP.orange} />
          <rect x={14} y={-14} width={34} height={11} rx={5} fill={DP.orange} />
          <circle cx={13} cy={4} r={3.6} fill={DP.ink} stroke="none" />
          <path d="M 8 20 C 14 24 22 23 26 18" fill="none" strokeWidth={4} />
        </g>
        {/* front arm (holding clipboard / tooth / pointing) */}
        <g transform={`translate(0 -190) rotate(${frontArm})`}>
          <rect x={-11} y={0} width={22} height={80} rx={11} fill={DP.jacket} />
          <circle cx={0} cy={88} r={12} fill={DP.skin} />
          {clipboard ? <rect x={6} y={60} width={44} height={58} rx={4} fill="#E9E2D2" strokeWidth={5} /> : null}
          {tooth ? <polygon points="-16,96 16,96 0,150" fill="#fff" strokeWidth={5} transform="translate(0 -4)" /> : null}
        </g>
      </g>
    </g>
  );
};
