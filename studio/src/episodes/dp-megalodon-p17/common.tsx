import React from 'react';
import { backOut, clamp, easeOut } from '../../engine/anim';
import { DP, DpDefs, DpShark } from '../../engine/dp';

// Shared helpers for dp-megalodon p17 (claude-I). Re-exports p16's common (same owner: ev, Cam, Dark, Vig, Dust, Cap, keys, scr, VastSea, ...).
// The only asset used from another Claude is NicoleMap (../dp-megalodon-p06/common), imported in shots.tsx as HANDOFF says.
// Everything is a pure function of the shot clock t (frames), 1920 x 1080 world.
export * from '../dp-megalodon-p16/common';

// ---------------------------------------------------------------- S02: POV through the fingers

/** Two hands held over the face (POV): columns of fingers with narrow slits; a flickering screen behind shows a dim shark fin gliding through the slits. */
export const FingersPov: React.FC<{ t: number }> = ({ t }) => {
  const tremble = Math.sin(t / 7) * 3;
  const flick = 0.8 + 0.2 * Math.sin(t / 2.6) * Math.sin(t / 5.3);
  const finX = -300 + ((t * 11) % 2600);
  // five fingers per hand, different widths and slits, each tilted a little, with a cold rim light on the edge facing the screen
  const W = [172, 190, 180, 196, 168];
  const GAP = [20, 34, 16, 38];
  let cx = -70;
  const hand = (
    <g>
      {W.map((w, i) => {
        const x = cx;
        cx += w + (GAP[i] ?? 0);
        const top = -60 - (i % 2) * 14;
        const tilt = (i - 2) * 1.6;
        return (
          <g key={i} transform={`rotate(${tilt} ${x + w / 2} 1100)`}>
            <rect x={x} y={top} width={w} height={1260} rx={w / 2} fill="#241915" stroke={DP.ink} strokeWidth={9} />
            <rect x={x + 10} y={top + 40} width={w - 20} height={1180} rx={(w - 20) / 2} fill="#33241D" opacity={0.7} />
            <path d={`M ${x + 22} ${top + 330} q ${w / 2 - 22} -24 ${w - 44} 0 M ${x + 22} ${top + 620} q ${w / 2 - 22} -22 ${w - 44} 0`} fill="none" stroke="#050504" strokeWidth={6} strokeLinecap="round" opacity={0.8} />
            <rect x={x + w - 14} y={top + 60} width={8} height={1080} rx={4} fill="#7FC4E0" opacity={0.3} />
          </g>
        );
      })}
    </g>
  );
  return (
    <g>
      <DpDefs />
      <rect width={1920} height={1080} fill="#02050A" />
      {/* the screen behind the fingers: cold blue light, a dark water line and a fin cutting through it */}
      <g opacity={flick}>
        <rect y={0} width={1920} height={560} fill="#1D5B84" />
        <rect y={560} width={1920} height={520} fill="#0B2F52" />
        <rect y={554} width={1920} height={12} fill="#BFEFFF" opacity={0.5} />
        <g transform={`translate(${finX} 560) scale(1.9) translate(${-finX} -560)`}>
          <path d={`M ${finX} 560 C ${finX + 40} 480 ${finX + 80} 430 ${finX + 150} 380 C ${finX + 160} 450 ${finX + 175} 520 ${finX + 200} 560 Z`} fill="#030812" stroke={DP.ink} strokeWidth={6} />
          <path d={`M ${finX - 40} 574 q 120 22 280 0`} fill="none" stroke="#BFEFFF" strokeOpacity={0.35} strokeWidth={5} />
        </g>
      </g>
      <g transform={`translate(${tremble} 0)`}>
        <g>{hand}</g>
        <g transform="translate(1920 0) scale(-1 1)">{hand}</g>
      </g>
      <rect width={1920} height={1080} fill="url(#dpVig)" />
    </g>
  );
};

// ---------------------------------------------------------------- S03: POV from under the blanket, the end of the bed

/** Lying in bed, looking past the foot of the bed into a dark room; a huge dim shape behind the footboard slowly rises (rise 0..1). */
export const BedPov: React.FC<{ t: number; rise: number }> = ({ t, rise }) => (
  <g>
    <DpDefs />
    <rect width={1920} height={1080} fill="#03060C" />
    {/* faint window light on the far wall */}
    <rect x={1330} y={150} width={330} height={380} fill="#0F2A44" stroke={DP.ink} strokeWidth={8} opacity={0.7} />
    <path d="M 1495 150 V 530 M 1330 340 H 1660" stroke={DP.ink} strokeWidth={8} />
    <polygon points="1330,530 1660,530 1500,980 1120,980" fill="#2C86A8" opacity={0.05} />
    <rect y={600} width={1920} height={480} fill="#050911" />
    {/* the huge thing behind the footboard (ghostly, slowly rising) */}
    <g opacity={0.18 + 0.26 * rise}>
      <DpShark kind="meg" uid="bed" x={960} y={640 - rise * 90} scale={1.9} t={t} swim={0.35} />
    </g>
    <rect y={560} width={1920} height={520} fill="url(#bedDark)" />
    <defs>
      <linearGradient id="bedDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#02050A" stopOpacity={0} />
        <stop offset="1" stopColor="#02050A" stopOpacity={0.55} />
      </linearGradient>
    </defs>
    {/* footboard of the bed */}
    <rect x={150} y={780} width={1620} height={70} rx={12} fill="#1B1511" stroke={DP.ink} strokeWidth={9} />
    {[150, 1700].map((px) => (
      <g key={px}>
        <rect x={px} y={600} width={70} height={420} rx={14} fill="#241B15" stroke={DP.ink} strokeWidth={9} />
        <circle cx={px + 35} cy={596} r={34} fill="#2C2119" stroke={DP.ink} strokeWidth={8} />
      </g>
    ))}
    {/* the blanket mound (your feet) and the blanket edges around the view */}
    <path d="M -100 1120 L -100 960 C 200 880 520 930 780 905 C 980 880 1220 930 1500 905 C 1760 880 1900 930 2020 970 L 2020 1120 Z" fill="#0E1822" stroke={DP.ink} strokeWidth={9} />
    <path d="M -60 962 C 220 884 520 934 780 909 C 980 884 1220 934 1500 909 C 1760 884 1900 934 1980 968" fill="none" stroke="#5FA9C6" strokeOpacity={0.25} strokeWidth={6} />
    <path d="M -100 -100 H 700 C 520 130 240 250 -100 290 Z" fill="#0A121B" stroke={DP.ink} strokeWidth={9} />
    <path d="M 2020 -100 H 1220 C 1400 130 1680 250 2020 290 Z" fill="#0A121B" stroke={DP.ink} strokeWidth={9} />
    <rect width={1920} height={1080} fill="url(#dpVig)" />
  </g>
);

// ---------------------------------------------------------------- S09: no road

/** A grey road with a dashed centre line that draws in from the left and ENDS at the shore with a striped barrier (p 0..1 road, b 0..1 barrier). Map coordinates (NicoleMap). */
export const RoadToShore: React.FC<{ p: number; b: number }> = ({ p, b }) => {
  const x0 = -40;
  const y0 = 626;
  const x1 = 372;
  const y1 = 662;
  const k = easeOut(clamp(p));
  const ex = x0 + (x1 - x0) * k;
  const ey = y0 + (y1 - y0) * k;
  return (
    <g strokeLinecap="butt">
      <line x1={x0} y1={y0} x2={ex} y2={ey} stroke={DP.ink} strokeWidth={84} />
      <line x1={x0} y1={y0} x2={ex} y2={ey} stroke="#3A424B" strokeWidth={70} />
      <line x1={x0} y1={y0} x2={ex} y2={ey} stroke="#E8E2C8" strokeWidth={6} strokeDasharray="34 26" opacity={0.85} />
      {b > 0 ? (
        <g opacity={easeOut(clamp(b))} transform={`translate(${x1 + 8} ${y1})`}>
          <rect x={-10} y={-70} width={20} height={140} rx={6} fill={DP.ink} />
          <rect x={-5} y={-64} width={10} height={128} rx={4} fill={DP.orange} />
          {[-52, -26, 0, 26].map((yy) => (
            <rect key={yy} x={-5} y={yy - 7} width={10} height={14} fill={DP.white} />
          ))}
        </g>
      ) : null}
    </g>
  );
};

// ---------------------------------------------------------------- S15: a tank wall seen from above

/** A long glass wall in the top view (a thin pane, steel edge). `flash` 0..1 = orange flash of the last hit. */
export const TankWallTop: React.FC<{ s: number; opacity: number; flash?: number }> = ({ s, opacity, flash = 0 }) => {
  const sw = Math.max(5, 5 / s);
  return (
    <g opacity={opacity}>
      <rect x={10} y={-4000} width={90} height={9000} fill="#2C86A8" fillOpacity={0.45} stroke={DP.white} strokeWidth={sw} />
      <rect x={96} y={-4000} width={14} height={9000} fill={DP.orange} opacity={0.9 * flash} />
      <rect x={10} y={-4000} width={90} height={9000} fill="none" stroke={DP.orange} strokeWidth={sw * 1.6} opacity={flash} />
    </g>
  );
};

// ---------------------------------------------------------------- S19: comment bubble ICON

/** A speech bubble (DP style, no app UI): dark card, thick white outline, three orange dots that light up one by one. t = frames since the shot start, dotsAt = frame the dots start. */
export const SpeechBubble: React.FC<{ x: number; y: number; s?: number; t: number; dotsAt?: number }> = ({ x, y, s = 1, t, dotsAt = 20 }) => {
  const pop = Math.max(0.001, backOut(clamp(t / 12)));
  return (
    <g transform={`translate(${x} ${y}) scale(${s * pop})`} strokeLinejoin="round" strokeLinecap="round">
      <path d="M -330 -180 H 330 A 60 60 0 0 1 390 -120 V 120 A 60 60 0 0 1 330 180 H -80 L -190 290 L -170 180 H -330 A 60 60 0 0 1 -390 120 V -120 A 60 60 0 0 1 -330 -180 Z" fill="#0B121B" stroke={DP.ink} strokeWidth={34} />
      <path d="M -330 -180 H 330 A 60 60 0 0 1 390 -120 V 120 A 60 60 0 0 1 330 180 H -80 L -190 290 L -170 180 H -330 A 60 60 0 0 1 -390 120 V -120 A 60 60 0 0 1 -330 -180 Z" fill="none" stroke={DP.white} strokeWidth={14} />
      {[-130, 0, 130].map((dx, i) => {
        const on = easeOut(clamp((t - dotsAt - i * 6) / 6));
        const bob = Math.sin((t - dotsAt - i * 6) / 6) * 8 * on;
        return <circle key={i} cx={dx} cy={-6 - bob} r={34} fill={DP.orange} stroke={DP.ink} strokeWidth={8} opacity={0.25 + 0.75 * on} />;
      })}
    </g>
  );
};
