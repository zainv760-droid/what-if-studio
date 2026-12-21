import React from 'react';
import { clamp } from '../../engine/anim';
import { BIGFIN_POINTS, DpBigfin, DpDeepWater, DpMarineSnow } from '../../engine/dp';

// THE STILL BIGFIN (dp-bigfin MOTIF). OWNER: claude-S. Used in p01; p11 (X), p14 (Y), p15 (Z) import this file, do not redraw.
//   import { StillBigfin, STILL, stillPoint } from '../dp-bigfin-common/still';
// Deep black-navy water + slow marine snow + one faint cold rim + DpBigfin frozen in the elbow pose. 1920 x 1080 frame.
// The squid does NOT act: move the CAMERA (wrap in your own <g>/Cam), not the animal. Same t = same frame.
//
//   t          shot clock (frames)
//   x, y       head position (default STILL: 960, 390). Threads leave the frame at scale 1 on purpose.
//   scale      size (p15 far callback ~0.5; p14 hidden ~0.35)
//   dim 0..1   sinks the squid into the dark (p14: outside the floodlight, ~0.7)
//   water      false = draw no water (put it over your own scene, e.g. p14 beside a sub beam)
//   snow       false = no marine snow
//   cam        SVG transform for the camera move: moves the squid (+behind/children); water, snow and vignette stay on screen
//   vignette   false = draw no vignette
//   behind     drawn between water and squid (p15: the sub sinking past BEHIND it)
//   children   drawn in front of the squid (beams, chips inside the camera, foreground sub)

export const STILL = { x: 960, y: 390, scale: 1, depth: 6000 } as const;

export type StillPointName = keyof typeof BIGFIN_POINTS;

/** World position of a body point, for chip leaders: stillPoint('elbowR'), stillPoint('head', 960, 390, 0.5). */
export const stillPoint = (name: StillPointName, x: number = STILL.x, y: number = STILL.y, scale: number = STILL.scale) => ({
  x: x + BIGFIN_POINTS[name].x * scale,
  y: y + BIGFIN_POINTS[name].y * scale,
});

export type StillBigfinProps = {
  t: number;
  x?: number;
  y?: number;
  scale?: number;
  dim?: number;
  pose?: number;
  threadLen?: number;
  water?: boolean;
  snow?: boolean;
  cam?: string;
  vignette?: boolean;
  opacity?: number;
  behind?: React.ReactNode;
  children?: React.ReactNode;
};

export const StillBigfin: React.FC<StillBigfinProps> = ({ t, x = STILL.x, y = STILL.y, scale = STILL.scale, dim = 0, pose = 1, threadLen = 1100, water = true, snow = true, cam, vignette = true, opacity = 1, behind, children }) => (
  <g>
    {water ? <DpDeepWater depth={STILL.depth} /> : null}
    {snow ? <DpMarineSnow t={t} n={90} seed={11} fall={0.35} opacity={0.35} size={0.8} drift={0.08} /> : null}
    <g transform={cam}>
      {behind}
      <ellipse cx={x} cy={y - 40 * scale} rx={520 * scale} ry={400 * scale} fill="url(#dpGlowCyan)" opacity={0.1 * (1 - clamp(dim)) * opacity} />
      <DpBigfin x={x} y={y} scale={scale} t={t} pose={pose} threadLen={threadLen} drift={0.7} dim={dim} opacity={opacity} />
      {children}
    </g>
    {snow ? <DpMarineSnow t={t} n={14} seed={23} fall={0.6} opacity={0.3} size={1.3} drift={0.12} /> : null}
    {vignette ? <rect width={1920} height={1080} fill="url(#dpVig)" /> : null}
  </g>
);
