import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import {
  DP, DpFootageSlot, DpGarageTopDown, DpIcon, DpLabelChip, DpOcean, DpShark, DpTextCard, dpWords,
} from '../../engine/dp';
import { NicoleMap, nicolePos } from '../dp-megalodon-p06/common';
import { Cam, Cap, Dark, Dust, PenRing, PenSide, SeaSide, SeaTop, Vig, ev, keys, scr } from './common';

// dp-megalodon-p14 (about 13:36-14:44): the ocean pen idea, three problems (a pen is still a pen / the food bill / the ocean has changed), every fix moves the wall.
// 17 shots, one per cut. Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's
// local clock t is 2 at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p14.md. Script words are never changed.
// Numbers on screen: ABOUT 20,000 KM / ABOUT 9 MONTHS (Nicole, as in p06) and 100,000 CALORIES A DAY (ESTIMATED). Hedge kept: SCIENTISTS STILL ARGUE.
// The only import from another Claude is NicoleMap (HANDOFF: recurring route, p14 and p17 reuse it).

const SLUG = 'dp-megalodon-p14';

/** 0.24 "Honestly, that is a smart idea. An ocean pen." ANIM: aerial of the open sea; on "An ocean pen" the pen ring draws itself. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.24;
  const p = clamp((t - ev(2.73, s0)) / 34); // "An" 2.73 .. "pen." 3.40
  return (
    <Cam t={t} len={len} from={1} to={1.16} cx={960} cy={540}>
      <SeaTop t={t} id="p14s1" />
      <PenRing cx={960} cy={540} rx={420} ry={300} p={p} t={t} />
      <Dust t={t} n={14} seed={3} opacity={0.25} />
      <Vig />
    </Cam>
  );
};

/** 4.05 "Strong nets and walls, set in the open sea." ANIM+LABEL: side view, floats, collar and a net hanging in the open sea; chips NET (4.42) and WALL (5.17). */
export const S02: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.05;
  const d = clamp((t - 4) / 40);
  const sx = 960 + Math.sin(t / 36) * 200;
  return (
    <g>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={560}>
        <SeaSide t={t} y0={400} amp={16} id="p14s2" />
        <PenSide x={960} w={1040} t={t} y0={400} depth={440} p={d} amp={16} />
        <DpShark kind="meg" uid="m" x={sx} y={700} scale={0.3} t={t} flip={Math.cos(t / 36) < 0} opacity={0.9} />
        <Vig />
      </Cam>
      <DpLabelChip x={560} y={220} tx={760} ty={640} text="NET" t={t - ev(4.42, s0)} size={50} />
      {t >= ev(5.17, s0) ? <DpLabelChip x={1360} y={220} tx={1360} ty={430} text="WALL" t={t - ev(5.17, s0)} size={50} /> : null}
    </g>
  );
};

/** 7.60 "Lots of water. Real waves. Real tides." FOOT: open ocean from above, waves rolling. */
export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S03" want="Open ocean from above, waves rolling, tide and swell, dark grade" search="ocean waves aerial drone" t={t} len={len} />
);

/** 11.49 "So what could go wrong? Quite a lot." TEXT (So 11.49 ... wrong? 12.56, Quite 13.23, a, lot. 13.69). */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.49;
  const lines = dpWords('SO WHAT COULD GO WRONG? / QUITE A *LOT.', [ev(11.49, s0), ev(11.76, s0), ev(12.03, s0), ev(12.3, s0), ev(12.56, s0), ev(13.23, s0), ev(13.46, s0), ev(13.69, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={140} />
    </Cam>
  );
};

/** 14.35 "First, a pen is still a pen." ANIM: top view, a megalodon circles inside the net ring and the wall flashes orange each time it reaches it. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const a = t * 0.05;
  const rx = 330;
  const ry = 250;
  const x = 960 + Math.cos(a) * (rx - 120);
  const y = 540 + Math.sin(a) * (ry - 100);
  const rot = (a * 180) / Math.PI + 90;
  const flash = Math.max(0, Math.sin(a * 2 - 0.6)) ** 6;
  return (
    <Cam t={t} len={len} from={1.1} to={1.28} cx={960} cy={540}>
      <SeaTop t={t} id="p14s5" />
      <PenRing cx={960} cy={540} rx={rx} ry={ry} p={1} flash={flash} t={t} />
      <DpShark kind="meg" uid="m" x={x} y={y} scale={0.3} t={t} rot={rot} swim={1.2} />
      <Dust t={t} n={14} seed={4} opacity={0.25} />
      <Vig />
    </Cam>
  );
};

/** 17.10 "Remember Nicole. She swam about twenty thousand kilometers in nine months." ANIM+DATA: the recurring NicoleMap route draws; chips swap NICOLE -> ABOUT 20,000 KM -> ABOUT 9 MONTHS. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.1;
  const a = ev(18.64, s0);
  const b = ev(21.9, s0);
  const p = clamp((t - a) / (b - a));
  const dot = nicolePos(p);
  const c1 = ev(17.1, s0);
  const c2 = ev(19.71, s0);
  const c3 = ev(21.1, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={600}>
      <NicoleMap t={t} p={p} />
      {t < c2 ? <DpLabelChip x={780} y={230} tx={dot.x} ty={dot.y - 16} text="NICOLE" sub="GREAT WHITE" t={t - c1} size={58} accent /> : null}
      {t >= c2 && t < c3 ? <DpLabelChip x={960} y={900} text="ABOUT 20,000 KM" t={t - c2} size={56} /> : null}
      {t >= c3 ? <DpLabelChip x={960} y={900} text="ABOUT 9 MONTHS" t={t - c3} size={56} /> : null}
      <Vig />
    </Cam>
  );
};

/** 22.03 "Any pen, even a giant one, is tiny next to that." ANIM+LABEL: starts on the pen filling the frame, PULL_OUT until it is a dot beside the whole route; chip PEN on "tiny". */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.03;
  const P = nicolePos(0);
  const k = easeInOut(clamp((t - 10) / (len - 24)));
  const s = lerp(9, 1, k);
  const sc = scr(P.x, P.y, s, P.x, P.y);
  return (
    <g>
      <Cam t={t} len={len} from={1} to={1} cx={960} cy={540}>
        <g transform={`translate(${P.x} ${P.y}) scale(${s}) translate(${-P.x} ${-P.y})`}>
          <NicoleMap t={t} p={1} />
          <ellipse cx={P.x} cy={P.y} rx={34} ry={24} fill="#BFEFFF" fillOpacity={0.12} stroke={DP.white} strokeWidth={3} />
        </g>
        <Vig />
      </Cam>
      {t >= ev(24.77, s0) ? <DpLabelChip x={Math.min(1500, P.x + 260)} y={Math.max(220, P.y - 120)} tx={P.x} ty={P.y} text="PEN" t={t - ev(24.77, s0)} size={52} accent /> : null}
    </g>
  );
};

/** 26.28 "It is a bigger parking garage, but it is still a garage." ANIM: the bus-in-garage set from p01 circles; on "bigger" a pen ring draws far around it, the walls still flash. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 26.28;
  const ring = clamp((t - ev(26.87, s0)) / 44);
  const flash = clamp((t - ev(28.85, s0)) / 8);
  return (
    <Cam t={t} len={len} from={1.12} to={0.74} cx={960} cy={540}>
      <Dark c="#05090F" />
      <DpGarageTopDown t={t} p={t * 0.0056} alive />
      <PenRing cx={960} cy={540} rx={900} ry={560} p={ring} flash={flash * 0.4} t={t} />
      <Vig />
    </Cam>
  );
};

/** 30.06 "Second, the food bill does not go away." FOOT: fish crates / trays of fish. */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S09" want="Crates and trays of fish on ice, a fish market or loading dock, dark grade" search="fish market crates" t={t} len={len} />
);

/** 32.85 "One hundred thousand calories a day." ICON+DATA: a flame, the number counts up to 100,000, chip CALORIES A DAY / ESTIMATED. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.85;
  const k = easeOut(clamp((t - ev(32.85, s0)) / (ev(34.56, s0) - ev(32.85, s0))));
  const n = Math.round(100000 * k);
  const txt = n.toLocaleString('en-US');
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <Dark c="#04080E" />
      <DpIcon kind="flame" x={960} y={400} s={1.5} t={t} />
      <text x={960} y={760} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={170} fill={DP.ink} stroke={DP.ink} strokeWidth={14} strokeLinejoin="round" letterSpacing={4}>
        {txt}
      </text>
      <text x={960} y={760} textAnchor="middle" fontFamily="'Montserrat', sans-serif" fontWeight={900} fontSize={170} fill={DP.white} letterSpacing={4}>
        {txt}
      </text>
      <DpLabelChip x={960} y={900} text="CALORIES A DAY" sub="ESTIMATED" t={t - ev(34.34, s0)} size={46} />
      <Vig />
    </Cam>
  );
};

/** 35.25 "You would still have to bring the meals, every day, in any weather." FOOT: a supply boat in rough water. */
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S11" want="Supply or fishing boat pushing through rough grey sea, dark grade" search="supply boat at sea waves" t={t} len={len} />
);

/** 39.46 "Storms do not care about your schedule." FOOT: a storm at sea. */
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S12" want="Storm at sea, big waves under dark clouds, dark grade" search="ocean storm waves" t={t} len={len} />
);

/** 41.97 "Third, the ocean you build this pen in is not the ocean megalodon knew." ANIM+LABEL: today's sea with the pen; on "megalodon" a wipe reveals a different, warmer-looking old ocean with a ghost megalodon. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 41.97;
  const w = easeInOut(clamp((t - ev(45.42, s0)) / 40)); // "ocean" 45.42 .. "megalodon" 45.78
  const x0 = lerp(1920, 960, w);
  return (
    <g>
      <Cam t={t} len={len} from={1} to={1.06} cx={960} cy={560}>
        <SeaSide t={t} y0={440} amp={14} id="p14s13" />
        <PenSide x={560} w={620} t={t} y0={440} depth={300} p={1} amp={14} />
        <g>
          <clipPath id="p14s13clip">
            <rect x={x0} y={-100} width={1920} height={1300} />
          </clipPath>
          <g clipPath="url(#p14s13clip)">
            <DpOcean t={t} tone="surface" rays bubbles={26} mounted />
            <DpShark kind="meg" uid="m" x={1440} y={560} scale={0.7} t={t} flip opacity={0.5} ghost />
            <DpShark kind="meg" uid="n" x={1340} y={560} scale={0.7} t={t} flip opacity={0.25} />
          </g>
          <line x1={x0} y1={0} x2={x0} y2={1080} stroke={DP.white} strokeOpacity={w > 0 && w < 1 ? 0.9 : 0} strokeWidth={5} />
        </g>
        <Vig />
      </Cam>
      <DpLabelChip x={560} y={190} tx={560} ty={400} text="THIS OCEAN" t={t - ev(43.03, s0)} size={46} />
      {t >= ev(45.78, s0) ? <DpLabelChip x={1440} y={190} tx={1440} ty={430} text="MEGALODON'S OCEAN" t={t - ev(45.78, s0)} size={46} accent /> : null}
    </g>
  );
};

/** 47.03 "Scientists still argue about why megalodon vanished." TEXT (Scientists 47.03 ... vanished. 49.45). */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 47.03;
  const lines = dpWords('SCIENTISTS STILL ARGUE ABOUT / WHY MEGALODON *VANISHED.', [ev(47.03, s0), ev(47.46, s0), ev(47.73, s0), ev(47.99, s0), ev(48.42, s0), ev(48.69, s0), ev(49.45, s0)]);
  return (
    <Cam t={t} len={len} from={1} to={1.05}>
      <DpTextCard t={t} lines={lines} size={120} bg="grid" />
    </Cam>
  );
};

/** 50.60 "But the seas have changed in millions of years," ANIM+LABEL: the warm light sea cross-fades into a dark deep sea while a ghost megalodon drifts away; chip MILLIONS OF YEARS on "millions". */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 50.6;
  const k = easeInOut(clamp(t / Math.max(1, len - 10)));
  const gx = lerp(1250, 330, k);
  return (
    <g>
      <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={540}>
        <DpOcean t={t} tone="surface" rays bubbles={24} />
        <g opacity={k}>
          <DpOcean t={t} tone="deep" rays={false} bubbles={0} mounted />
        </g>
        <DpShark kind="meg" uid="m" x={gx} y={520} scale={0.75} t={t} flip opacity={0.6 * (1 - k * 0.6)} ghost />
        {/* time line */}
        <line x1={260} y1={930} x2={1660} y2={930} stroke={DP.cyan} strokeOpacity={0.6} strokeWidth={5} />
        <circle cx={260 + 1400 * k} cy={930} r={13} fill={DP.orange} stroke={DP.ink} strokeWidth={5} />
        <Vig />
      </Cam>
      <DpLabelChip x={960} y={150} text="MILLIONS OF YEARS" t={t - ev(52.5, s0)} size={52} />
    </g>
  );
};

/** 53.85 "and so have the animals in them." FOOT: modern whales, orcas, dolphins. */
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S16" want="Modern marine animals underwater: orca, whale or dolphins, dark teal grade" search="orca underwater" t={t} len={len} />
);

/**
 * 55.88 "Notice what happened. Every fix only moved the wall farther away. First glass walls. Then net walls. Then walls made of distance. But a wall is still a wall."
 * ANIM+LABEL, ONE continuous move: a megalodon in a glass tank, faint ripples move outward ("every fix moved the wall"), then the net ring grows out of the glass
 * (62.56), then a dotted ring of pure distance far out (64.11), the camera pulls out the whole time; on "a wall is still a wall" all three walls turn orange.
 */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 55.88;
  const e = (sec: number) => ev(sec, s0);
  const s = keys(t, [[0, 1.75], [e(60.88), 1.5], [e(62.56), 1.28], [e(64.11), 1.1], [e(66.33), 0.7], [len, 0.66]]);
  const net = easeInOut(clamp((t - e(62.56)) / 40));
  const dist = easeInOut(clamp((t - e(64.11)) / 50));
  const orange = easeOut(clamp((t - e(66.33)) / 12));
  const wallCol = orange > 0.02 ? DP.orange : DP.white;
  // glass tank
  const gw = 600;
  const gh = 320;
  // megalodon swims back and forth inside the glass
  const sx = 960 + Math.sin(t / 30) * 110;
  const face = Math.cos(t / 30) < 0;
  // ripples: three faint dashed rings leaving the glass wall during "Every fix only moved the wall farther away"
  const r0 = e(57.44);
  const r1 = e(60.6);
  const ripples = [0, 1, 2].map((i) => {
    const kk = clamp((t - r0 - i * 22) / (r1 - r0 - i * 22 + 30));
    return { kk, o: (1 - kk) * easeOut(clamp((t - r0 - i * 22) / 6)) * 0.6 };
  });
  const netRx = lerp(gw / 2, 760, net);
  const netRy = lerp(gh / 2, 430, net);
  const dRx = lerp(760, 1180, dist);
  const dRy = lerp(430, 660, dist);
  const chipS = s;
  const gT = scr(960, 540 - gh / 2, chipS);
  const nT = scr(960 - netRx * 0.7, 540 - netRy * 0.7, chipS);
  const dT = scr(960 + dRx * 0.866, 540 - dRy * 0.5, chipS);
  return (
    <g>
      <g transform={`translate(960 540) scale(${s}) translate(-960 -540)`}>
        <g transform="translate(960 540) scale(1.6) translate(-960 -540)">
          <DpOcean t={t} tone="mid" rays bubbles={26} />
        </g>
        {/* wall of distance: far dotted ring */}
        {dist > 0.01 ? <ellipse cx={960} cy={540} rx={dRx} ry={dRy} fill="none" stroke={orange > 0.02 ? DP.orange : DP.cyan} strokeWidth={10} strokeLinecap="round" strokeDasharray="1 30" opacity={0.85 * dist} /> : null}
        {/* net wall: ring grown out of the glass */}
        {net > 0.01 ? (
          <g opacity={net}>
            <ellipse cx={960} cy={540} rx={netRx} ry={netRy} fill="#BFEFFF" fillOpacity={0.04} stroke={wallCol} strokeWidth={7} strokeDasharray="16 10" />
            <ellipse cx={960} cy={540} rx={netRx * 0.96} ry={netRy * 0.96} fill="none" stroke={wallCol} strokeOpacity={0.4} strokeWidth={3} />
            {Array.from({ length: 28 }, (_, i) => {
              const a = (i / 28) * Math.PI * 2;
              return <circle key={i} cx={960 + Math.cos(a) * netRx} cy={540 + Math.sin(a) * netRy} r={9} fill={DP.orange} stroke={DP.ink} strokeWidth={4} />;
            })}
          </g>
        ) : null}
        {/* ripples */}
        {ripples.map((r, i) => (
          <rect key={i} x={960 - gw / 2 - r.kk * 360} y={540 - gh / 2 - r.kk * 200} width={gw + r.kk * 720} height={gh + r.kk * 400} rx={20} fill="none" stroke={DP.white} strokeWidth={4} strokeDasharray="14 12" opacity={r.o} />
        ))}
        {/* glass tank */}
        <rect x={960 - gw / 2} y={540 - gh / 2} width={gw} height={gh} rx={16} fill="#BFEFFF" fillOpacity={0.1} stroke={wallCol} strokeWidth={9} />
        <path d={`M ${960 - gw / 2 + 40} ${540 - gh / 2 + 10} L ${960 - gw / 2 + 120} ${540 - gh / 2 + 10}`} stroke="#fff" strokeOpacity={0.5} strokeWidth={6} strokeLinecap="round" />
        <DpShark kind="meg" uid="m" x={sx} y={560} scale={0.27} t={t} flip={face} />
        <Dust t={t} n={12} seed={9} opacity={0.2} />
      </g>
      <rect width={1920} height={1080} fill="url(#dpVig)" />
      {/* chips: one at a time, names of the three walls */}
      {t >= e(61.31) && t < e(62.95) ? <DpLabelChip x={560} y={150} tx={gT.x} ty={gT.y} text="GLASS WALLS" t={t - e(61.31)} size={50} /> : null}
      {t >= e(62.95) && t < e(65.33) ? <DpLabelChip x={480} y={150} tx={nT.x} ty={nT.y} text="NET WALLS" t={t - e(62.95)} size={50} /> : null}
      {t >= e(65.33) ? <DpLabelChip x={1300} y={150} tx={Math.min(1850, dT.x)} ty={Math.max(120, dT.y)} text="DISTANCE" t={t - e(65.33)} size={50} accent={orange > 0.5} /> : null}
    </g>
  );
};
