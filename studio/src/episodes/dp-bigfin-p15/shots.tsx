import React from 'react';
import { backOut, clamp, easeInOut, easeOut, lerp } from '../../engine/anim';
import { ShotProps } from '../../engine/episode';
import { DP, DPFONT, DpBeam, DpBigfin, DpFootageSlot, DpLabelChip, DpSpermWhale, DpSubmersible, DpTextCard, DpVampireSquid, dpWords, SUB_POINTS } from '../../engine/dp';
import { camT, ChipSeq, ev } from '../dp-bigfin-p01/common';
import { Vig, Water } from '../dp-bigfin-p05/common';
import { StillBigfin } from '../dp-bigfin-common/still';

// dp-bigfin-p15 (mapping vs watching, stay vs visit, final callback, CTA). Shot list: channels/danger-professor/parts/dp-bigfin-p15.md.
// HONESTY: S19-S21 is a "MAY BE" scene, not a real sighting. No exact depth. The next video's squid is NOT the bigfin.
const SLUG = 'dp-bigfin-p15';
const Slot: React.FC<{ id: string; want: string; search: string; t: number; len: number }> = (p) => <DpFootageSlot slug={SLUG} {...p} />;
const Foot: React.FC<{ id: string; want: string; search: string; t: number; len: number; text?: string; at?: number }> = ({ text, at = 0, ...p }) => (
  <g>
    <Slot {...p} />
    {text ? <DpLabelChip x={960} y={860} text={text} t={p.t - at} size={60} accent /> : null}
  </g>
);
const Bed: React.FC = () => <path d="M -200 880 L 400 850 L 1000 890 L 1500 860 L 2120 885 V 1300 H -200 Z" fill="#232C36" stroke={DP.ink} strokeWidth={10} />;

/** same seafloor grid as p14: a little more gets mapped, still under one third */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const n = 18 + Math.round(4 * easeInOut(clamp(t / Math.max(1, len - 10))));
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1, 1, 960, 540, -60, 0)}>
        {Array.from({ length: 72 }, (_, i) => {
          const c = Math.floor(i / 6);
          return <rect key={i} x={360 + c * 100} y={240 + (i % 6) * 100} width={100} height={100} fill={i < n ? DP.cyan : '#0B1622'} fillOpacity={i < n ? 0.55 : 0.7} stroke="#3C6A8A" strokeWidth={3} />;
        })}
        <line x1={360 + (n / 6) * 100} y1={220} x2={360 + (n / 6) * 100} y2={860} stroke={DP.yellow} strokeWidth={8} />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(1.197, 2 / 30), text: 'MAPPING: THE EASY PART', x: 960, y: 960, size: 60, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} depth={11000} />
    <g transform={camT(t, len, 1.25, 1)}>
      <DpBeam x={890} y={480} angle={20} len={300} spread={18} />
      <circle cx={880} cy={480} r={26} fill="#EAF4FF" />
    </g>
    <ChipSeq t={t} chips={[{ at: ev(2.776, 2.166), text: 'WATCHING: MUCH HARDER', x: 960, y: 900, size: 60, accent: true }]} />
    <Vig />
  </g>
);

export const S03: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S03" want="Real ROV holding position near the seafloor (stand-in)" search="ROV hovering seafloor" t={t} len={len} text="YOU HAVE TO STAY" at={ev(5.773, 3.906)} />
);

/** the sub keeps looping back to the same marked rock */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const a = (t / Math.max(1, len)) * Math.PI * 4 - Math.PI / 2;
  const x = 960 + Math.cos(a) * 560;
  const y = 520 + Math.sin(a) * 200;
  return (
    <g>
      <Water t={t} depth={6000} />
      <g transform={camT(t, len, 1.03, 1.03, 960, 540, -40, 0)}>
        <Bed />
        <path d="M 820 880 Q 850 700 960 690 Q 1090 700 1110 880 Z" fill="#4A5560" stroke={DP.ink} strokeWidth={10} />
        <path d="M 960 700 V 600" stroke={DP.white} strokeWidth={12} />
        <circle cx={960} cy={590} r={26} fill={DP.orange} stroke={DP.ink} strokeWidth={7} />
        <ellipse cx={960} cy={520} rx={560} ry={200} fill="none" stroke={DP.cyan} strokeWidth={8} strokeDasharray="22 22" opacity={0.7} />
        <DpSubmersible x={x} y={y} scale={0.45} t={t} flip={Math.sin(a) > 0} beam={0} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(8.111, 6.776), text: 'SAME CORNER.', x: 960, y: 200, size: 62 },
        { at: ev(8.966, 6.776), text: 'AGAIN AND AGAIN.', x: 960, y: 200, size: 62, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

/** calendar pages turn beside a small squid icon */
export const S05: React.FC<ShotProps> = ({ t }) => {
  const flipK = (t % 12) / 12;
  return (
    <g>
      <Water t={t} depth={4000} />
      <g transform="translate(660 540)" stroke={DP.ink} strokeWidth={10} strokeLinejoin="round">
        <rect x={-200} y={-220} width={400} height={440} rx={28} fill="#DDE5EC" />
        <rect x={-200} y={-220} width={400} height={100} rx={28} fill={DP.orange} />
        {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-150 + (i % 4) * 84} y={-70 + Math.floor(i / 4) * 84} width={50} height={50} rx={8} fill="#8FA3B3" stroke="none" />)}
        <rect x={-200} y={-120} width={400} height={340 * (1 - flipK)} rx={20} fill="#F4F7FA" opacity={0.6 * (1 - flipK)} />
      </g>
      <DpBigfin x={1300} y={450} scale={0.3} t={t} />
      <ChipSeq t={t} chips={[{ at: ev(11.012, 10.056), text: 'ACROSS MONTHS', x: 960, y: 940, size: 62, accent: true }]} />
      <Vig />
    </g>
  );
};

/** the harsh lamp goes off and the animal moves freely */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 11.726;
  const off = ev(13.299, s0);
  const lit = t < off ? 1 : 0;
  const k = easeInOut(clamp((t - off) / Math.max(1, len - off)));
  return (
    <g>
      <Water t={t} depth={4000} />
      <g transform={camT(t, len, 1, 1.12)}>
        {lit ? <DpBeam x={220} y={200} angle={20} len={1300} spread={16} o={1.6} /> : null}
        <circle cx={220} cy={200} r={34} fill={lit ? '#FFFFFF' : '#3A4553'} stroke={DP.ink} strokeWidth={9} />
        <DpVampireSquid x={lerp(1050, 1250, k)} y={lerp(540, 430, k)} rot={lerp(0, -18, k)} scale={0.7} t={t * (1 + (1 - lit))} spread={0.3 + 0.5 * k} glow={1 - lit * 0.8} />
      </g>
      <ChipSeq t={t} chips={[{ at: off, text: 'NO BLINDING LAMP', x: 960, y: 940, size: 62, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S07: React.FC<ShotProps> = ({ t }) => {
  const s0 = 14.826;
  return (
    <DpTextCard t={t} lines={dpWords('WE DON’T STAY. / WE *VISIT.', [15.816, 16.066, 16.316, 17.166, 17.353].map((a) => ev(a, s0)))} size={150} sub="IN THE TRENCH" subAt={ev(15.062, s0)} />
  );
};

export const S08: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S08" want="Real night sky (stand-in)" search="milky way night sky" t={t} len={len} text="FAR AWAY?" at={ev(19.926, 18.316)} />
);

/** orbits shrink as the camera pulls past the outer edge */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <rect width={1920} height={1080} fill="#03060B" />
    <g transform={camT(t, len, 1.7, 0.75)}>
      <circle cx={960} cy={540} r={34} fill={DP.yellow} />
      {[90, 150, 215, 290, 375, 470].map((r, i) => (
        <g key={r}>
          <circle cx={960} cy={540} r={r} fill="none" stroke="#3C6A8A" strokeWidth={4} />
          <circle cx={960 + Math.cos(i * 2.1 + t / (20 + i * 9)) * r} cy={540 + Math.sin(i * 2.1 + t / (20 + i * 9)) * r} r={9 + (i % 3) * 5} fill="#A9B4BD" />
        </g>
      ))}
    </g>
    <ChipSeq t={t} chips={[{ at: ev(21.888, 20.766), text: 'PAST THE SOLAR SYSTEM?', x: 960, y: 970, size: 56, accent: true }]} />
  </g>
);

/** a plain line straight down, no depth number */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.995;
  const k = easeInOut(clamp(t / Math.max(1, ev(25.554, s0))));
  return (
    <g>
      <Water t={t} depth={lerp(200, 6000, k)} fall={-4 * (1 - k)} />
      <g transform={camT(t, len, 1, 1.06)}>
        <path d="M -200 150 q 120 -40 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0 t 240 0" fill="none" stroke={DP.white} strokeWidth={8} />
        <Bed />
        <line x1={500} y1={165} x2={500} y2={lerp(165, 850, k)} stroke={DP.orange} strokeWidth={14} strokeLinecap="round" />
        <circle cx={500} cy={lerp(165, 850, k)} r={20} fill={DP.orange} />
      </g>
      <ChipSeq t={t} chips={[
        { at: ev(23.196, s0), text: 'SOME OF THEM', x: 1180, y: 500, size: 58 },
        { at: ev(23.994, s0), text: 'SOME ARE ONLY A FEW KM DOWN', x: 1180, y: 500, size: 56, accent: true },
      ]} />
      <Vig />
    </g>
  );
};

export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S11" want="Real night drive toward city lights (stand-in)" search="night highway city lights POV" t={t} len={len} text="CLOSER THAN THE NEXT CITY" at={ev(26.704, 26.046)} />
);
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S12" want="Real submersible descending (stand-in)" search="submersible descent underwater" t={t} len={len} text="WE CAN REACH IT" at={ev(28.601, 28.316)} />
);
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S13" want="Real seafloor touchdown with rising silt (stand-in)" search="ROV touchdown seafloor silt" t={t} len={len} text="TOUCH THE BOTTOM" at={ev(30.115, 29.376)} />
);

/** a robot arm plants a plain flag (no country) */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 32.115;
  const hit = ev(33.069, s0);
  const k = easeInOut(clamp(t / Math.max(1, hit)));
  const q = clamp((t - hit) / 24);
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={camT(t, len, 1, 1.12, 960, 700)}>
        <Bed />
        <g transform={`translate(0 ${lerp(-220, 0, k)})`} strokeLinejoin="round" strokeLinecap="round">
          <line x1={960} y1={875} x2={960} y2={430} stroke={DP.white} strokeWidth={16} />
          <path d="M 968 435 L 1200 500 L 968 570 Z" fill={DP.orange} stroke={DP.ink} strokeWidth={8} />
          <path d="M 340 -40 L 640 420 L 940 640" fill="none" stroke={DP.ink} strokeWidth={56} />
          <path d="M 340 -40 L 640 420 L 940 640" fill="none" stroke="#8FA3B3" strokeWidth={36} />
          <circle cx={955} cy={645} r={36} fill="#6F7C89" stroke={DP.ink} strokeWidth={8} />
        </g>
        {t >= hit ? [-1, 1].map((s) => <ellipse key={s} cx={960 + s * (30 + q * 160)} cy={870 - q * 60} rx={40 + q * 70} ry={20 + q * 40} fill="#6F7C89" opacity={0.6 * (1 - q)} />) : null}
      </g>
      <Vig />
    </g>
  );
};

export const S15: React.FC<ShotProps> = ({ t }) => {
  const s0 = 34.546;
  const snap = ev(34.954, s0);
  const pop = backOut(clamp(t / 7));
  const flash = t >= snap ? 1 - clamp((t - snap) / 8) : 0;
  return (
    <g>
      <Water t={t} depth={11000} />
      <g transform={`translate(960 540) scale(${pop})`} stroke={DP.white} strokeWidth={14} strokeLinejoin="round" fill="none">
        <rect x={-260} y={-150} width={520} height={340} rx={40} />
        <path d="M -110 -150 L -70 -220 H 70 L 110 -150" />
        <circle cy={20} r={110} />
        <circle cy={20} r={t >= snap ? 34 : 64} fill={DP.orange} stroke="none" />
      </g>
      <rect width={1920} height={1080} fill="#FFFFFF" opacity={flash * 0.85} />
      <Vig />
    </g>
  );
};

export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S16" want="Real submersible recovery onto a ship (stand-in)" search="submersible recovery ship" t={t} len={len} text="HOME WITH PROOF" at={ev(37.11, 35.686)} />
);

/** one small pool of light wanders over a huge black sea */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const k = clamp(t / Math.max(1, len));
  const x = 960 + Math.sin(k * Math.PI * 2.4) * 560;
  const y = 500 + Math.sin(k * Math.PI * 3.6) * 220;
  return (
    <g>
      <Water t={t} depth={11000} />
      <rect width={1920} height={1080} fill="#010308" opacity={0.6} />
      <g transform={camT(t, len, 1.2, 1)}>
        <circle cx={x} cy={y} r={150} fill="#DCEBFF" opacity={0.22} />
        <circle cx={x} cy={y} r={70} fill="#DCEBFF" opacity={0.2} />
      </g>
      <ChipSeq t={t} chips={[{ at: ev(40.344, 38.046), text: 'WE CAN’T LIGHT EVERYWHERE', x: 960, y: 960, size: 58, accent: true }]} />
      <Vig />
    </g>
  );
};

export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S18" want="Real empty dark midwater with marine snow (stand-in)" search="marine snow dark ocean" t={t} len={len} text="RIGHT NOW..." at={ev(43.979, 41.796)} />
);

// ---- MOTIF: one continuous scene across S19-S21 ----
const G20 = 80;
const G21 = 148;
const GEND = 216;
const SQ = { x: 700, y: 390, scale: 0.5 };

/** heads in a round window. cheer 0..1 raises arms; otherwise everyone looks RIGHT, away from the squid */
const Cabin: React.FC<{ cheer?: number }> = ({ cheer }) => (
  <g stroke={DP.ink} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <circle r={200} fill="#9AA6B2" />
    <circle r={165} fill="#FFD9A0" />
    {[-90, 0, 90].map((x, i) => {
      const lift = (cheer ?? 0) * (1 + 0.12 * Math.sin((cheer ?? 0) * 9 + i * 2));
      return (
        <g key={x} transform={`translate(${x} ${i === 1 ? 10 : 30})`} fill="#1B2430">
          {cheer !== undefined ? <path d={`M -26 60 L -46 ${lerp(100, -40, lift)} M 26 60 L 46 ${lerp(100, -40, lift)}`} stroke="#1B2430" strokeWidth={20} fill="none" /> : null}
          <circle r={34} />
          {cheer === undefined ? <path d="M 28 -10 L 48 4 L 28 14 Z" /> : null}
          {cheer === undefined ? <circle cx={16} cy={-8} r={6} fill="#fff" stroke="none" /> : null}
          <path d="M -44 130 Q -44 36 0 36 Q 44 36 44 130 Z" />
        </g>
      );
    })}
    <circle r={182} fill="none" stroke="#6F7C89" strokeWidth={34} />
  </g>
);

const Motif: React.FC<{ g: number }> = ({ g }) => {
  const sink = clamp((g - G20) / (GEND - G20));
  const sx = lerp(940, 1000, sink);
  const sy = lerp(-260, 800, sink);
  const k = easeInOut(clamp((g - G21) / 40));
  const zoom = lerp(lerp(1, 1.05, clamp(g / G21)), 1.12, k);
  const win = { x: sx + SUB_POINTS.window.x, y: sy + SUB_POINTS.window.y };
  return (
    <g>
      <StillBigfin
        t={g}
        x={SQ.x}
        y={SQ.y}
        scale={SQ.scale}
        dim={0.35}
        opacity={easeOut(clamp(g / 30))}
        cam={`translate(${960 - 90 * k} 540) scale(${zoom}) translate(-960 -540)`}
        behind={g >= G20 ? <DpSubmersible x={sx} y={sy} scale={1} t={g} beam={650} /> : null}
      >
        {k > 0 ? (
          <g opacity={k}>
            <line x1={win.x} y1={win.y} x2={1470} y2={480} stroke={DP.white} strokeWidth={4} />
            <g transform={`translate(1470 480) scale(${backOut(clamp((g - G21) / 12))})`}><Cabin /></g>
          </g>
        ) : null}
      </StillBigfin>
      <ChipSeq t={g} chips={[
        { at: ev(44.346, 44.346), text: 'SOMETHING MAY BE HANGING', x: 960, y: 980, size: 56, accent: true },
        { at: G20, text: '', x: -2000, y: -2000 },
        { at: G21 + ev(50.003, 49.256), text: 'LOOKING THE OTHER WAY', x: 1380, y: 960, size: 52, accent: true },
      ]} />
    </g>
  );
};

export const S19: React.FC<ShotProps> = ({ t }) => <Motif g={t} />;
export const S20: React.FC<ShotProps> = ({ t }) => <Motif g={t + G20} />;
export const S21: React.FC<ShotProps> = ({ t }) => <Motif g={t + G21} />;

export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <Foot id="S22" want="Real submersible or lander lights on the seabed (stand-in)" search="submersible lights seafloor" t={t} len={len} />
);

export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} depth={11000} />
    <g transform={camT(t, len, 1, 1.05)}>
      <g transform="translate(960 540) scale(1.9)"><Cabin cheer={easeOut(clamp(t / 14))} /></g>
    </g>
    <Vig />
  </g>
);

/** the motif alone: no sub, no beam */
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StillBigfin t={t + GEND} x={960} y={390} scale={0.55} dim={0.35} cam={camT(t, len, 1.1, 1)} />
    <ChipSeq t={t} chips={[{ at: ev(55.166, 54.216), text: 'STILL WAITING.', x: 960, y: 980, size: 66, accent: true }]} />
  </g>
);

/** teaser. Right side stays empty for the YouTube end screen. The bigfin is only a faint shape, and the chip says the fighter is another squid. */
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Water t={t} depth={4000} />
    <g transform={camT(t, len, 1, 1, 960, 540, -40, 0)}>
      <DpSpermWhale x={420} y={450} scale={0.55} t={t} mouth={0.6} />
      <DpBigfin x={960} y={390} scale={0.3} t={t} dim={0.55} />
    </g>
    <ChipSeq t={t} chips={[
      { at: ev(57.761, 56.796), text: 'NEXT VIDEO', x: 600, y: 920, size: 58 },
      { at: ev(59.127, 56.796), text: 'A DIFFERENT SQUID VS SPERM WHALES', x: 600, y: 920, size: 40, accent: true },
    ]} />
    <Vig />
  </g>
);

const Line: React.FC<{ y: number; size: number; o: number; fill?: string; children: string }> = ({ y, size, o, fill = DP.white, children }) => (
  <text x={580} y={y} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={size} fill={fill} opacity={o}>{children}</text>
);

/** closing CTA. x > 1120 is reserved for the end-screen video element. */
export const S26: React.FC<ShotProps> = ({ t }) => {
  const s0 = 60.745;
  const fade = (at: number) => easeOut(clamp((t - at) / 8));
  const thanks = fade(ev(63.176, s0));
  return (
    <g>
      <Water t={t} depth={11000} />
      <rect x={1150} y={340} width={660} height={372} rx={24} fill="#000" fillOpacity={0.35} stroke={DP.cyan} strokeOpacity={0.5} strokeWidth={4} />
      <Line y={230} size={84} o={thanks}>THANKS FOR</Line>
      <Line y={330} size={84} o={thanks}>WATCHING</Line>
      <g transform={`translate(580 480) scale(${backOut(clamp(t / 9))})`}>
        <rect x={-240} y={-60} width={480} height={120} rx={30} fill={DP.orange} stroke={DP.ink} strokeWidth={8} />
        <text y={20} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={58} fill={DP.ink}>SUBSCRIBE</text>
      </g>
      <Line y={680} size={42} o={fade(12)}>WHAT DO YOU THINK IS</Line>
      <Line y={742} size={42} o={fade(12)}>STILL WAITING DOWN THERE?</Line>
      <Line y={840} size={46} o={fade(22)} fill={DP.cyan}>TELL US IN THE COMMENTS</Line>
      <Vig />
    </g>
  );
};
