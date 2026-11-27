import React from 'react';
import {
  Hero, Pose, poseAt, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, settle, camT, LOOKS, Bedroom, BEDROOM,
  walkPose, LEG_LEN, Schematic, SCH, SchLabel, Tabletop, Foreground, Glow, LightVeil, FocusRings, Tag, FONT,
  WallCalendar, OpenBook, PasteIn, Dust, ShotProps,
} from '../../engine';
import { STAND, ChapterCard, Morning, Sparkle, PINK, headOf, shk } from '../wake-p01/shots';

// "wake" part 02 (of 4): "Two: the mirror" and "Three: the bathroom", then the monthly bill.
// Same cast and looks as part 01: HER = jakeLong (long hair, no beard), JAKE = jake (beard, only in the photo/ghost).
// Mirror shots draw the character inside a glass frame (Mirror); inserts sit on a Tabletop in the morning light.

const JAKE = LOOKS.jake;
const HER = LOOKS.jakeLong;
const RED = '#E0463A';
const INK = '#2A2236';
const PAPER = '#F3EAD6';

// ---------------------------------------------------------------- shared pieces

/** A framed mirror: dark frame, glass, children drawn inside (clipped), a diagonal glint. */
export const Mirror: React.FC<{ id: string; x: number; y: number; w: number; h: number; children: React.ReactNode }> = ({ id, x, y, w, h, children }) => (
  <g>
    <defs>
      <clipPath id={`${id}c`}><rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={26} /></clipPath>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#7C93A6" />
        <stop offset="1" stopColor="#3C4A63" />
      </linearGradient>
    </defs>
    <rect x={x - w / 2 - 34} y={y - h / 2 - 34} width={w + 68} height={h + 68} rx={44} fill="#2B2230" />
    <rect x={x - w / 2 - 34} y={y - h / 2 - 34} width={w + 68} height={h + 68} rx={44} fill="none" stroke="#E7A56A" strokeWidth={4} opacity={0.6} />
    <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={26} fill={`url(#${id}g)`} />
    <g clipPath={`url(#${id}c)`}>
      {children}
      <polygon points={`${x - w / 2},${y + h * 0.1} ${x - w / 2 + w * 0.22},${y - h / 2} ${x - w / 2 + w * 0.34},${y - h / 2} ${x - w / 2},${y + h * 0.34}`} fill="#FFFFFF" opacity={0.1} />
      <polygon points={`${x + w / 2 - w * 0.3},${y + h / 2} ${x + w / 2},${y - h * 0.05} ${x + w / 2},${y + h * 0.1} ${x + w / 2 - w * 0.2},${y + h / 2}`} fill="#FFFFFF" opacity={0.07} />
    </g>
  </g>
);

export const MX = 960;
export const MY = 540;
export const MW = 760;
export const MH = 940;
/** Her reflection: scale 1.25, hips at (960, 770), so the head is near (960, 540). */
export const REFL: Pose = { x: 960, y: 770, scale: 1.25, yaw: 0, look: 0 } as Pose;
export const full = (t: number, p: Partial<Pose>): Pose => poseAt(t, [{ f: 0, p }]);
export const reflHead = { x: 960, y: 770 - 176 * 1.25 };

/** The room behind a mirror shot: the morning bedroom, soft, with the morning wash. */
export const MirrorBg: React.FC<{ id: string; t: number }> = ({ id, t }) => (
  <g>
    <rect x={-600} y={-600} width={3120} height={2280} fill="#241E30" />
    <g filter="url(#blur10)"><Bedroom t={t} id={id} day duvet={false} clock="07:05" crossed={0} /></g>
    <rect x={-600} y={-600} width={3120} height={2280} fill="#120E1C" opacity={0.35} />
  </g>
);

const MirrorShot: React.FC<{ id: string; t: number; zoom: number; cy?: number; cx?: number; faces: [number, any][]; pose?: Partial<Pose>; over?: React.ReactNode; ghost?: number }> = ({ id, t, zoom, cy = MY, cx = MX, faces, pose, over, ghost = 0 }) => (
  <g transform={camT(cx, cy, zoom)}>
    <MirrorBg id={id} t={t} />
    <Mirror id={`${id}m`} x={MX} y={MY} w={MW} h={MH}>
      <rect x={MX - MW / 2} y={MY - MH / 2} width={MW} height={MH} fill="#3E4A63" opacity={0.7} />
      <Glow x={MX + 220} y={MY - 200} r={520} o={0.25} />
      <Hero look={HER} pose={{ ...full(t, { ...REFL, ...pose }), ...faceAt(t, faces) } as Pose} rimId="rimR" shadow={0} />
      {ghost > 0 ? (
        <g opacity={ghost}>
          <Hero look={JAKE} pose={{ ...full(t, { ...REFL, ...pose }), ...faceAt(t, faces) } as Pose} rimId="rimR" shadow={0} />
        </g>
      ) : null}
      {over}
    </Mirror>
  </g>
);

/** A cream sheet seen from above, drawn in screen coordinates on a Tabletop. */
export const Sheet: React.FC<{ x: number; y: number; w: number; h: number; rot?: number; children?: React.ReactNode }> = ({ x, y, w, h, rot = 0, children }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <rect x={-w / 2 + 14} y={-h / 2 + 22} width={w} height={h} rx={8} fill="#000" opacity={0.35} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill={PAPER} />
    <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={8} fill="none" stroke="#C9BCA2" strokeWidth={3} />
    {children}
  </g>
);
export const Mono: React.FC<{ x: number; y: number; size?: number; fill?: string; anchor?: 'start' | 'middle' | 'end'; children: React.ReactNode; weight?: number; o?: number }> = ({ x, y, size = 40, fill = INK, anchor = 'start', children, weight = 400, o = 1 }) => (
  <text x={x} y={y} fontFamily={FONT.ui} fontSize={size} fill={fill} textAnchor={anchor} fontWeight={weight} opacity={o}>{children}</text>
);
const Lines: React.FC<{ x: number; y: number; w: number; n: number; gap?: number; o?: number }> = ({ x, y, w, n, gap = 46, o = 0.5 }) => (
  <g stroke="#9A907E" strokeWidth={5} strokeLinecap="round" opacity={o}>
    {Array.from({ length: n }).map((_, i) => <path key={i} d={`M ${x} ${y + i * gap} L ${x + w * (i % 3 === 2 ? 0.6 : 1)} ${y + i * gap}`} />)}
  </g>
);

/** The red stamp: lands with a shake. `t` counts from the frame it lands. */
export const Stamp: React.FC<{ x: number; y: number; t: number; text: string; rot?: number; size?: number }> = ({ x, y, t, text, rot = -10, size = 92 }) => {
  if (t < 0) return null;
  const k = t < 4 ? lerp(2.2, 1, easeIn(t / 4)) : 1 + 0.04 * Math.max(0, 1 - (t - 4) / 5);
  const w = text.length * size * 0.62 + 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={clamp(t / 2 + 0.2) * 0.92}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.55} rx={14} fill="none" stroke={RED} strokeWidth={12} />
      <rect x={-w / 2 + 14} y={-size * 0.85 + 14} width={w - 28} height={size * 1.55 - 28} rx={8} fill="none" stroke={RED} strokeWidth={3} />
      <text y={size * 0.3} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={size} fill={RED} letterSpacing={4}>{text}</text>
    </g>
  );
};

export const TableLight: React.FC<{ id: string }> = ({ id }) => (
  <g>
    <LightVeil id={id} lights={[[1500, 300, 760]]} o={0.5} />
    <Glow x={1560} y={240} r={780} o={0.45} />
  </g>
);

// ---------- S1: chapter card: 2 / THE MIRROR ----------
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="2" name="THE MIRROR" bg={<g transform={camT(800, 560, 1.4)}><Bedroom t={t + 600} id="x1" day duvet={false} clock="07:05" crossed={0} /></g>} />
);

// ---------- S2: over the shoulder: she studies the mirror. Softer brow ----------
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { x: 1090, y: 770, scale: 1.1, yaw: -0.15, look: -0.3, headTilt: 3 } as Pose;
  return (
    <g transform={camT(kf(t, [[0, 1100], [len, 1060]]), MY + 30, kf(t, [[0, 1.45], [len, 1.6]]))}>
      <MirrorBg id="x2" t={t + 30} />
      <Mirror id="x2m" x={MX + 170} y={MY} w={MW} h={MH}>
        <rect x={MX + 170 - MW / 2} y={MY - MH / 2} width={MW} height={MH} fill="#3E4A63" opacity={0.7} />
        <Glow x={MX + 400} y={MY - 200} r={520} o={0.25} />
        <Hero look={HER} pose={{ ...full(t, pose), ...faceAt(t, [[0, 'worried']]) } as Pose} rimId="rimR" shadow={0} />
        <Tag x={1150} y={405} t={t - 4} text="SOFTER" w={300} />
      </Mirror>
      <Foreground blur={16}>
        <ellipse cx={330} cy={760} rx={330} ry={520} fill="#150F1C" />
        <path d="M 40 380 Q 280 220 560 420 L 640 1080 L -100 1080 Z" fill="#1B1426" />
      </Foreground>
    </g>
  );
};

// ---------- S3: close-up: smoother jaw ----------
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const jaw = clamp((t - 4) / 12);
  const h = reflHead;
  const d = `M ${h.x - 78} ${h.y + 30} Q ${h.x - 66} ${h.y + 98} ${h.x} ${h.y + 108} Q ${h.x + 66} ${h.y + 98} ${h.x + 78} ${h.y + 30}`;
  return (
    <MirrorShot
      id="x3" t={t + 60} zoom={kf(t, [[0, 3.1], [len, 3.4]])} cy={h.y + 40} faces={[[0, 'worried']]}
      pose={{ yaw: 0.1, headTilt: 3 } as Partial<Pose>}
      over={
        <g>
          <path d={d} fill="none" stroke={SCH.live} strokeWidth={7} strokeLinecap="round" strokeDasharray={400} strokeDashoffset={400 * (1 - jaw)} style={{ filter: `drop-shadow(0 0 10px ${SCH.glow})` }} />
          <Tag x={1060} y={h.y + 165} t={t - 14} text="SMOOTHER" w={330} />
        </g>
      }
    />
  );
};

// ---------- S4: close-up: the beard. Jake's beard fades off her chin: BEARD, crossed ----------
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const h = reflHead;
  const ghost = kf(t, [[0, 0.9], [10, 0.9], [26, 0]]);
  return (
    <MirrorShot
      id="x4" t={t + 90} zoom={kf(t, [[0, 3.1], [len, 3.3]])} cy={h.y + 40} faces={[[0, 'worried']]} ghost={ghost}
      pose={{ yaw: 0, headTilt: -2 } as Partial<Pose>}
      over={<Tag x={1030} y={h.y + 165} t={t - 6} text="BEARD" mark="x" markT={14} w={240} />}
    />
  );
};

// ---------- S5: macro insert: Jake's old photo: the proud beard ----------
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const hp = { x: 960, y: 740, scale: 1.3, yaw: 0.2, look: 0.2, headTilt: 6 } as Pose;
  const sp = clamp((t - 8) / 6) * clamp((len - t) / 8);
  const hd = { x: 960 + 0.2 * 6 * 1.3, y: 740 - 176 * 1.3 };
  return (
    <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.12]]))}>
      <Tabletop edge={900} />
      <TableLight id="x5v" />
      <g transform="translate(960 520) rotate(-5) translate(-960 -520)">
        <rect x={700} y={170} width={520} height={640} rx={10} fill="#000" opacity={0.4} transform="translate(16 20)" />
        <rect x={700} y={170} width={520} height={640} rx={10} fill="#F4EEDF" />
        <defs><clipPath id="x5c"><rect x={730} y={200} width={460} height={460} /></clipPath></defs>
        <rect x={730} y={200} width={460} height={460} fill="#6E86A8" />
        <g clipPath="url(#x5c)">
          <rect x={730} y={420} width={460} height={240} fill="#8FA5C0" />
          <Hero look={JAKE} pose={{ ...full(t, hp), ...faceAt(t, [[0, 'smug']]) } as Pose} rimId="rimL" shadow={0} />
          <Sparkle x={hd.x + 40 * 1.3} y={hd.y + 70 * 1.3} r={22 * (0.6 + 0.4 * Math.sin(t / 2))} o={sp} />
        </g>
        <Mono x={960} y={740} size={44} anchor="middle" fill="#6B6048">JAKE, 25</Mono>
      </g>
      <Foreground blur={16}><ellipse cx={1800} cy={1000} rx={300} ry={220} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S6: extreme close-up: bare chin. Gone ----------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const h = reflHead;
  return (
    <g transform={shk(t, 3, 6, 5)}>
      <MirrorShot
        id="x6" t={t + 130} zoom={kf(t, [[0, 4.4], [len, 4.8]])} cy={h.y + 60} faces={[[0, 'neutral'], [3, 'shock']]}
        pose={{ yaw: 0, headTilt: -5 } as Partial<Pose>}
        over={
          <g transform={`translate(${h.x} ${h.y + 90}) scale(0.26) translate(${-h.x} ${-(h.y + 90)})`}>
            <FocusRings x={h.x} y={h.y + 90} t={t - 3} />
          </g>
        }
      />
    </g>
  );
};

// ---------- S7-S10: schematic: the body; belly fat lit, then relocated to hips and thighs ----------
const BX = 960;
const Body: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <g stroke={SCH.line} strokeWidth={7} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={o}>
    <circle cx={BX} cy={270} r={72} />
    <path d={`M ${BX - 40} 340 L ${BX - 40} 380 M ${BX + 40} 340 L ${BX + 40} 380`} />
    <path d={`M ${BX - 40} 380 Q ${BX - 140} 392 ${BX - 160} 430 L ${BX - 190} 600 M ${BX + 40} 380 Q ${BX + 140} 392 ${BX + 160} 430 L ${BX + 190} 600`} />
    <path d={`M ${BX - 130} 440 Q ${BX - 110} 600 ${BX - 100} 650 Q ${BX - 140} 720 ${BX - 150} 790 L ${BX - 120} 960 M ${BX + 130} 440 Q ${BX + 110} 600 ${BX + 100} 650 Q ${BX + 140} 720 ${BX + 150} 790 L ${BX + 120} 960`} />
    <path d={`M ${BX - 120} 960 L ${BX - 20} 960 L ${BX - 8} 800 M ${BX + 120} 960 L ${BX + 20} 960 L ${BX + 8} 800`} />
  </g>
);
const Blob: React.FC<{ x: number; y: number; rx: number; ry: number; o?: number }> = ({ x, y, rx, ry, o = 1 }) => (
  <ellipse cx={x} cy={y} rx={rx} ry={ry} fill={SCH.live} opacity={0.75 * o} style={{ filter: `drop-shadow(0 0 22px ${SCH.glow})` }} />
);
export const S7: React.FC<ShotProps> = ({ t }) => {
  const k = backOut(clamp((t - 6) / 8));
  return (
    <g>
      <Schematic t={t + 220} id="x7" />
      <Body />
      <g transform={`translate(${BX} 600) scale(${k}) translate(${-BX} -600)`}><Blob x={BX} y={600} rx={78} ry={56} /></g>
      <SchLabel x={1420} y={560} t={t - 8} text="BELLY FAT" size={52} color={SCH.live} />
      <path d={`M 1280 566 L ${BX + 90} 590`} stroke={SCH.line} strokeWidth={4} strokeDasharray="10 8" opacity={clamp((t - 10) / 6)} />
    </g>
  );
};
export const S8: React.FC<ShotProps> = ({ t }) => {
  const pulse = 1 + 0.05 * Math.sin(t / 3);
  return (
    <g>
      <Schematic t={t + 254} id="x8" />
      <Body />
      <g transform={`translate(${BX} 600) scale(${pulse}) translate(${-BX} -600)`}><Blob x={BX} y={600} rx={78} ry={56} /></g>
      <Tag x={1400} y={560} t={t - 6} text="NOT GONE" mark="check" w={420} />
    </g>
  );
};
export const S9: React.FC<ShotProps> = ({ t }) => {
  const m = easeOut(clamp((t - 4) / 18));
  const sp = lerp(0, 1, m);
  return (
    <g>
      <Schematic t={t + 288} id="x9" />
      <Body />
      {/* the blob slides down, splitting in two */}
      <Blob x={BX - 62 * sp} y={lerp(600, 760, m)} rx={lerp(78, 56, m)} ry={lerp(56, 46, m)} />
      <Blob x={BX + 62 * sp} y={lerp(600, 760, m)} rx={lerp(78, 56, m)} ry={lerp(56, 46, m)} />
      <path d={`M ${BX} 640 L ${BX} 700`} stroke={SCH.line} strokeWidth={6} opacity={clamp((t - 2) / 4) * (1 - m)} strokeLinecap="round" />
    </g>
  );
};
export const S10: React.FC<ShotProps> = ({ t }) => {
  const th = clamp((t - 20) / 8);
  return (
    <g>
      <Schematic t={t + 314} id="x10" />
      <Body />
      <Blob x={BX - 62} y={760} rx={56} ry={46} />
      <Blob x={BX + 62} y={760} rx={56} ry={46} />
      <Blob x={BX - 76} y={870} rx={34} ry={60} o={th} />
      <Blob x={BX + 76} y={870} rx={34} ry={60} o={th} />
      <SchLabel x={1420} y={740} t={t - 4} text="HIPS" size={52} color={SCH.live} />
      <path d={`M 1320 744 L ${BX + 130} 760`} stroke={SCH.line} strokeWidth={4} strokeDasharray="10 8" opacity={clamp((t - 6) / 6)} />
      <SchLabel x={1440} y={880} t={t - 22} text="THIGHS" size={52} color={SCH.live} />
      <path d={`M 1320 884 L ${BX + 130} 874`} stroke={SCH.line} strokeWidth={4} strokeDasharray="10 8" opacity={clamp((t - 24) / 6)} />
    </g>
  );
};

// ---------- S11 / S12: macro inserts: the transfer request, then the stamp ----------
const Form: React.FC<{ t: number }> = ({ t }) => (
  <Sheet x={960} y={540} w={700} h={860} rot={-3}>
    <Mono x={0} y={-340} size={56} anchor="middle" weight={700}>TRANSFER REQUEST</Mono>
    <path d="M -300 -300 L 300 -300" stroke={INK} strokeWidth={5} />
    <Mono x={-300} y={-220} size={42}>FROM:</Mono>
    <Mono x={-110} y={-220} size={46} fill={RED} weight={700} o={clamp((t - 2) / 4)}>BELLY</Mono>
    <Mono x={-300} y={-130} size={42}>TO:</Mono>
    <Mono x={-110} y={-130} size={46} fill={RED} weight={700} o={clamp((t - 14) / 4)}>HIPS + THIGHS</Mono>
    <Lines x={-300} y={-30} w={600} n={4} />
    <Mono x={-300} y={250} size={36} o={0.8}>[ ] APPROVED</Mono>
    <Mono x={-300} y={310} size={36} o={0.8}>[ ] WANTED</Mono>
    <path d="M -300 380 L 40 380" stroke={INK} strokeWidth={4} opacity={0.7} />
    <Mono x={-300} y={420} size={30} o={0.7}>SIGNED: YOUR BODY</Mono>
  </Sheet>
);
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
    <Tabletop edge={900} />
    <TableLight id="x11v" />
    <Form t={t} />
  </g>
);
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const ST = 32;
  return (
    <g transform={`${shk(t, ST, 7, 9)} ${camT(960, 540, kf(t, [[0, 1.1], [len, 1.16]]))}`}>
      <Tabletop edge={900} />
      <TableLight id="x12v" />
      <Form t={99} />
      <Stamp x={940} y={620} t={t - ST} text="NOT APPROVED" size={84} />
      {t === ST + 1 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#FFFFFF" opacity={0.35} /> : null}
    </g>
  );
};

// ---------- S13: chapter card: 3 / THE BATHROOM ----------
export const S13: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="3" name="THE BATHROOM" bg={<g transform={camT(800, 560, 1.4)}><Bedroom t={t + 700} id="x13" day duvet={false} clock="07:12" crossed={0} /></g>} />
);

// ---------- S14: wide: she swings up out of bed and heads for the door, on habit ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(clamp(t / 12));
  const pose =
    t < 14
      ? poseAt(t, [
          { f: 0, p: { x: STAND.x, y: STAND.y + 46, scale: STAND.scale, yaw: -0.3, look: -0.4, legL: { a: 70, b: -70 }, legR: { a: 74, b: -74 }, armL: { a: 20, b: -6 }, armR: { a: 20, b: -6 } } },
          { f: 12, p: { y: STAND.y, legL: { a: 0, b: 0 }, legR: { a: 0, b: 0 }, squash: -0.03 }, ease: easeOut },
          { f: 14, p: { squash: 0 } },
        ])
      : walkPose(STAND.x - (t - 14) * 3.4, (t - 14) * 0.55, STAND.y + LEG_LEN * STAND.scale, STAND.scale, { look: -0.5 }, -1);
  return (
    <g transform={camT(kf(t, [[0, 960], [len, 900]]), 560, kf(t, [[0, 1.05], [len, 1.12]]))}>
      <Bedroom t={t + 760} id="x14" day clock="07:12" crossed={0} veil={0.36} />
      <Morning o={0.8} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) } as Pose} rimId="rimR" shadow={1} />
      <Foreground blur={10}><ellipse cx={1850} cy={1020} rx={260} ry={150} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S15: low angle insert: the bathroom door, light under it, a slow push-in ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const z = kf(t, [[0, 1.0], [len, 1.16]]);
  return (
    <g transform={camT(960, kf(t, [[0, 600], [len, 640]]), z)}>
      <rect x={-600} y={-600} width={3120} height={2280} fill="#1C1728" />
      <rect x={300} y={-200} width={1320} height={1100} fill="#2C2540" />
      {/* the floor, with the light under the door spilling out */}
      <rect x={-600} y={880} width={3120} height={800} fill="#251E2E" />
      <polygon points="700,880 1220,880 1500,1080 420,1080" fill="#CFE9FF" opacity={0.3} />
      {/* the door */}
      <rect x={690} y={80} width={540} height={800} rx={6} fill="#5B4A5F" />
      <rect x={690} y={80} width={540} height={800} rx={6} fill="none" stroke="#3A2E40" strokeWidth={10} />
      <rect x={740} y={130} width={190} height={300} rx={6} fill="#4E3F53" />
      <rect x={990} y={130} width={190} height={300} rx={6} fill="#4E3F53" />
      <rect x={740} y={490} width={190} height={330} rx={6} fill="#4E3F53" />
      <rect x={990} y={490} width={190} height={330} rx={6} fill="#4E3F53" />
      <rect x={690} y={872} width={540} height={8} fill="#E8F4FF" style={{ filter: 'drop-shadow(0 0 14px #CFE9FF)' }} />
      <circle cx={1170} cy={520} r={22} fill="#D9A95C" />
      <circle cx={1170} cy={520} r={22} fill="none" stroke="#FFE2A0" strokeWidth={3} />
      <rect x={880} y={20} width={160} height={50} rx={10} fill="#2B2230" stroke="#E7A56A" strokeWidth={3} />
      <Mono x={960} y={56} size={26} anchor="middle" fill="#F6EFE3">BATH</Mono>
      <Glow x={960} y={880} r={520} o={0.3} />
      <Dust t={t + 40} seed={3} x0={600} y0={500} w={720} h={400} />
      <Foreground blur={16}><ellipse cx={140} cy={1040} rx={380} ry={240} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S16: medium: she stops at the door. A question mark pops ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: STAND.x - 20, y: STAND.y, scale: STAND.scale, yaw: -0.5, look: -0.6, armL: { a: 14, b: -6 }, armR: { a: 18, b: -6 } } },
    { f: 8, p: { headTilt: 8, armR: { a: 30, b: 40 } }, ease: easeOut },
  ]);
  const h = headOf(pose);
  const q = backOut(clamp((t - 14) / 8));
  return (
    <g transform={camT(h.x, h.y + 120, kf(t, [[0, 2.0], [len, 2.15]]))}>
      <Bedroom t={t + 800} id="x16" day clock="07:12" crossed={0} />
      <Morning o={0.8} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [8, 'oops']]) } as Pose} rimId="rimR" shadow={1} />
      <g transform={`translate(${h.x + 70} ${h.y - 100}) scale(${q})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={120} fill="#FFE27A" stroke="#1A1230" strokeWidth={9} paintOrder="stroke">?</text>
      </g>
    </g>
  );
};

// ---------- S17: extreme close-up: it changed. Shock, focus rings ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [{ f: 0, p: { x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: -0.1, look: 0 } }, { f: 3, p: { headTilt: -8, squash: -0.05 }, ease: easeOut }, { f: 8, p: { squash: 0 } }]);
  const h = headOf(pose);
  return (
    <g transform={`${shk(t, 2, 6, 6)} ${camT(h.x, h.y, kf(t, [[0, 4.4], [len, 4.8]]))}`}>
      <Bedroom t={t + 840} id="x17" day clock="07:12" crossed={0} />
      <Morning />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [2, 'shock']]), sway: settle(t - 2, 8, 1.2, 6) } as Pose} rimId="rimR" shadow={1} />
      <g transform={`translate(${h.x} ${h.y}) scale(0.26) translate(${-h.x} ${-h.y})`}>
        <FocusRings x={h.x} y={h.y} t={t - 2} />
      </g>
    </g>
  );
};

// ---------- S18: macro insert: the manual: every page blank ----------
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const turn = (t % 14) / 14;
  const q = backOut(clamp((t - 16) / 8));
  return (
    <g transform={camT(960, kf(t, [[0, 540], [len, 560]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
      <Tabletop edge={900} />
      <TableLight id="x18v" />
      <OpenBook x={960} y={840} w={980} turn={t > 3 ? turn : 0} cover="#4E5E92" />
      <Mono x={960} y={190} size={50} anchor="middle" fill="#F6EFE3" weight={700}>USER MANUAL</Mono>
      <g transform={`translate(1380 430) scale(${q})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={180} fill="#FFE27A" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">?</text>
      </g>
      <Foreground blur={16}><ellipse cx={140} cy={1020} rx={320} ry={220} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S19: insert: the wall calendar: four weeks cross off fast ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const c = Math.min(28, Math.floor(t / 1.8));
  const dr = (t / 1.8) % 1;
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
      <rect x={-600} y={-600} width={3120} height={2280} fill="#2E3352" />
      <Glow x={1500} y={200} r={900} o={0.3} />
      <WallCalendar x={960 - 310} y={110} w={620} crossed={c} drawing={c < 28 ? dr : 0} />
      <Tag x={1480} y={300} t={t - 10} text="4 WEEKS" w={420} />
      <Dust t={t + 20} seed={5} x0={500} y0={200} w={900} h={700} />
    </g>
  );
};

// ---------- S20: macro insert: a monthly bill pops in ----------
const Bill: React.FC<{ t: number }> = ({ t }) => (
  <Sheet x={960} y={540} w={680} h={860} rot={2}>
    <Mono x={0} y={-340} size={58} anchor="middle" weight={700}>MONTHLY BILL</Mono>
    <path d="M -290 -300 L 290 -300" stroke={INK} strokeWidth={5} />
    <Mono x={-290} y={-220} size={38}>ITEM</Mono>
    <Mono x={290} y={-220} size={38} anchor="end">AMOUNT</Mono>
    <Lines x={-290} y={-140} w={580} n={5} gap={60} o={0.45} />
    <Mono x={-290} y={190} size={44} weight={700}>TOTAL</Mono>
    <Mono x={290} y={195} size={110} anchor="end" fill={RED} weight={700} o={clamp((t - 14) / 6)}>???</Mono>
    <Mono x={0} y={330} size={34} anchor="middle" o={0.7}>DUE: EVERY MONTH. FOREVER.</Mono>
  </Sheet>
);
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, kf(t, [[0, 520], [len, 540]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
    <Tabletop edge={900} />
    <TableLight id="x20v" />
    <PasteIn x={960} y={540} t={t - 3} color="#FFB36B" ring={200}><Bill t={t} /></PasteIn>
  </g>
);

// ---------- S21: medium: she shrugs: never agreed to this ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const shake = Math.sin(t / 2.2) * 0.35;
  const pose = poseAt(t, [
    { f: 0, p: { x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: 0.1, look: 0, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } },
    { f: 8, p: { armL: { a: 60, b: 50 }, armR: { a: 60, b: 50 }, squash: -0.03 }, ease: easeOut },
    { f: 12, p: { squash: 0 } },
  ]);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x, h.y + 130 * STAND.scale, kf(t, [[0, 2.0], [len, 2.1]]))}>
      <Bedroom t={t + 880} id="x21" day clock="07:13" crossed={0} />
      <Morning o={0.8} />
      <Hero look={HER} pose={{ ...pose, yaw: t > 6 ? 0.1 + shake : 0.1, ...faceAt(t, [[0, 'worried'], [10, 'oops']]) } as Pose} rimId="rimR" shadow={1} />
    </g>
  );
};

// ---------- S22: macro insert: terms and conditions: nothing ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, kf(t, [[0, 540], [len, 556]]), kf(t, [[0, 1.0], [len, 1.1]]))}>
    <Tabletop edge={900} />
    <TableLight id="x22v" />
    <Sheet x={960} y={540} w={680} h={860} rot={-2}>
      <Mono x={0} y={-340} size={46} anchor="middle" weight={700}>TERMS &amp; CONDITIONS</Mono>
      <path d="M -290 -300 L 290 -300" stroke={INK} strokeWidth={5} />
      <Mono x={0} y={60} size={120} anchor="middle" fill="#9A907E" o={clamp((t - 6) / 6)}>-</Mono>
    </Sheet>
    <Tag x={1520} y={420} t={t - 12} text="NONE" mark="x" markT={22} w={300} />
  </g>
);

// ---------- S23: macro insert: refunds: no. Stamped ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const ST = 6;
  return (
    <g transform={`${shk(t, ST, 7, 9)} ${camT(960, 540, kf(t, [[0, 1.0], [len, 1.06]]))}`}>
      <Tabletop edge={900} />
      <TableLight id="x23v" />
      <g transform="translate(960 470)">
        <rect x={-340} y={-80} width={680} height={160} rx={80} fill="#5B5870" />
        <Mono x={0} y={22} size={64} anchor="middle" fill="#A9A6BC" weight={700}>REQUEST REFUND</Mono>
      </g>
      <Stamp x={960} y={700} t={t - ST} text="NO REFUNDS" size={100} rot={-8} />
      {t === ST + 1 ? <rect x={-400} y={-400} width={2720} height={1880} fill="#FFFFFF" opacity={0.35} /> : null}
    </g>
  );
};
