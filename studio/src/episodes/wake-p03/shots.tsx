import React from 'react';
import {
  Hero, Look, Pose, poseAt, faceAt, kf, clamp, lerp, easeOut, easeIn, backOut, settle, camT, LOOKS, joints, toWorld,
  Bedroom, Kitchen, KitchenIsland, KITCHEN, stand, Study, Desk, Schematic, SCH, SchLabel, CountUp, DrawOn,
  Tabletop, Foreground, Glow, Tag, Toast, FONT, ShotProps,
} from '../../engine';
import { STAND, ChapterCard, Morning, Waves, Sparkle, PINK, headOf, shk } from '../wake-p01/shots';
import { Sheet, Mono, Stamp, TableLight, full } from '../wake-p02/shots';

// "wake" part 03 (of 4): "Four: the pickle jar" (strength, height, sneakers, the top shelf) and "Five: the phone
// calls" (Mike hangs up and blocks, Mom thinks it's a scam, the bank's face check fails, IMPOSTOR).
// Same cast as parts 01-02: HER = jakeLong, JAKE = jake (ghost/ID photo only), MIKE = mo, MOM = mom.

const JAKE = LOOKS.jake;
const HER = LOOKS.jakeLong;
const MIKE = LOOKS.mo;
const MOM = LOOKS.mom;
const RED = '#E0463A';
const GREEN = '#4CC774';
const PICKLE = '#7FA650';

// ---------------------------------------------------------------- shared pieces

const Sleeve: React.FC<{ d: string; w: number; look?: Look }> = ({ d, w, look = HER }) => (
  <g>
    <path d={d} stroke={look.line} strokeWidth={w + 14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    <path d={d} stroke={look.limb} strokeWidth={w} fill="none" strokeLinecap="round" strokeLinejoin="round" />
  </g>
);
const Mitt: React.FC<{ x: number; y: number; rot: number; s: number; look?: Look; side?: 1 | -1 }> = ({ x, y, rot, s, look = HER, side = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={side * 10} cy={3} rx={5.5} ry={9} transform={`rotate(${side * -28} ${side * 10} 3)`} fill={look.hand} stroke={look.line} strokeWidth={2.8} />
    <ellipse cx={0} cy={10} rx={11} ry={15} fill={look.hand} stroke={look.line} strokeWidth={2.8} />
  </g>
);

/** A pickle jar, side view: glass, green pickles inside, a red lid. x, y = bottom centre, s = scale (1 = 120 tall). */
const Jar: React.FC<{ x: number; y: number; s?: number; lidRot?: number }> = ({ x, y, s = 1, lidRot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={2} rx={58} ry={9} fill="#000" opacity={0.35} />
    <rect x={-48} y={-104} width={96} height={104} rx={18} fill="#CFE3C8" opacity={0.55} stroke="#1B2018" strokeWidth={4} />
    {[[-22, -40, 14], [8, -52, 13], [-4, -22, 15], [24, -26, 12], [-26, -74, 12], [14, -82, 13]].map(([px, py, r], i) => (
      <ellipse key={i} cx={px} cy={py} rx={r} ry={r * 1.9} transform={`rotate(${i * 23 - 30} ${px} ${py})`} fill={PICKLE} stroke="#3E5A26" strokeWidth={3} />
    ))}
    <rect x={-48} y={-104} width={96} height={104} rx={18} fill="#B8D4AE" opacity={0.25} />
    <path d="M -34 -92 L -34 -16" stroke="#FFFFFF" strokeWidth={7} strokeLinecap="round" opacity={0.45} />
    <g transform={`rotate(${lidRot} 0 -114)`}>
      <rect x={-44} y={-126} width={88} height={26} rx={7} fill="#C9433A" stroke="#1B2018" strokeWidth={4} />
      {[-30, -15, 0, 15, 30].map((lx) => <path key={lx} d={`M ${lx} -122 L ${lx} -104`} stroke="#8E2C26" strokeWidth={3} />)}
    </g>
    <rect x={-30} y={-70} width={60} height={30} rx={4} fill="#F3EAD6" stroke="#1B2018" strokeWidth={2} />
    <text x={0} y={-49} textAnchor="middle" fontFamily={FONT.ui} fontSize={15} fill="#3E5A26">PICKLES</text>
  </g>
);

/** A phone held flat in front of camera: a big frame and a screen you fill. Centre x, y; w wide. */
export const PhoneFrame: React.FC<{ x: number; y: number; w?: number; rot?: number; glow?: string; children?: React.ReactNode; id: string }> = ({ x, y, w = 440, rot = 0, glow = '#6FA8FF', children, id }) => {
  const h = w * 2.05;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <defs><clipPath id={`${id}pc`}><rect x={-w / 2 + 18} y={-h / 2 + 18} width={w - 36} height={h - 36} rx={w * 0.11} /></clipPath></defs>
      <circle cx={0} cy={0} r={w * 1.3} fill={glow} opacity={0.18} style={{ mixBlendMode: 'screen', filter: `blur(${w * 0.3}px)` }} />
      <rect x={-w / 2 + 16} y={-h / 2 + 24} width={w} height={h} rx={w * 0.16} fill="#000" opacity={0.4} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.16} fill="#16151C" stroke="#3A3846" strokeWidth={6} />
      <g clipPath={`url(#${id}pc)`}>
        <rect x={-w / 2} y={-h / 2} width={w} height={h} fill="#22304E" />
        {children}
      </g>
      <rect x={-w * 0.12} y={-h / 2 + 30} width={w * 0.24} height={12} rx={6} fill="#000" />
    </g>
  );
};

/** A head-and-shoulders portrait of a look inside a circle (for call screens, the ID card, the face check). */
export const Portrait: React.FC<{ id: string; look: Look; x: number; y: number; r: number; expr?: any; t?: number; bg?: string }> = ({ id, look, x, y, r, expr = 'neutral', t = 0, bg = '#8FA5C0' }) => {
  const s = (r / 62) * 0.62;
  return (
    <g>
      <defs><clipPath id={id}><circle cx={x} cy={y} r={r} /></clipPath></defs>
      <circle cx={x} cy={y} r={r} fill={bg} />
      <g clipPath={`url(#${id})`}>
        <Hero look={look} pose={{ ...full(t, { x, y: y + 176 * s + r * 0.05, scale: s, yaw: 0, look: 0 }), ...faceAt(t, [[0, expr]]) } as Pose} rimId="rimL" shadow={0} />
      </g>
      <circle cx={x} cy={y} r={r} fill="none" stroke="#F6EFE3" strokeWidth={6} />
    </g>
  );
};

/** The call screen: the name, the portrait, CALLING... and the red/green buttons. */
const CallScreen: React.FC<{ t: number; id: string; name: string; look: Look; w?: number }> = ({ t, id, name, look, w = 440 }) => {
  const h = w * 2.05;
  const dots = '.'.repeat(1 + (Math.floor(t / 7) % 3));
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h * 0.55} fill="#3B5482" opacity={0.7} />
      <Mono x={0} y={-h * 0.33} size={w * 0.06} anchor="middle" fill="#CFE6FF">{`CALLING${dots}`}</Mono>
      <Portrait id={`${id}pt`} look={look} x={0} y={-h * 0.12} r={w * 0.2} t={t} />
      <Mono x={0} y={h * 0.08} size={w * 0.11} anchor="middle" fill="#F6EFE3" weight={700}>{name}</Mono>
      <circle cx={-w * 0.22} cy={h * 0.34} r={w * 0.1} fill="#E4544A" />
      <circle cx={w * 0.22} cy={h * 0.34} r={w * 0.1} fill={GREEN} />
      {[0, 1, 2].map((i) => {
        const ph = (t * 0.05 + i / 3) % 1;
        return <circle key={i} cx={0} cy={-h * 0.12} r={w * (0.2 + ph * 0.2)} fill="none" stroke="#CFE6FF" strokeWidth={4} opacity={(1 - ph) * 0.6} />;
      })}
    </g>
  );
};

/** Her pose behind the kitchen island, at floor point u. */
const KST = (u: number) => stand(KITCHEN, u, 0.4);

// ---------- S1: chapter card: 4 / THE PICKLE JAR ----------
export const S1: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="4" name="THE PICKLE JAR" bg={<g transform={camT(960, 560, 1.3)}><Kitchen t={t + 40} id="y1" /><KitchenIsland /></g>} />
);

// ---------- S2-S3: schematic: upper-body strength. Two arms, two bars; hers falls to about half ----------
const Arm: React.FC<{ x: number; y: number; s: number; color: string; t: number }> = ({ x, y, s, color, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <DrawOn d="M -80 60 Q -90 -20 -40 -60 Q 0 -110 40 -70 Q 60 -40 30 -20 Q 70 10 90 60" t={t} dur={10} color={color} width={8} />
  </g>
);
const StrengthBars: React.FC<{ t: number; her: number }> = ({ t, her }) => {
  const H = 440;
  const g = easeOut(clamp(t / 14));
  return (
    <g>
      <path d="M 520 880 L 1400 880" stroke={SCH.line} strokeWidth={5} />
      <rect x={620} y={880 - H * g} width={220} height={H * g} fill={SCH.dim} opacity={0.9} />
      <rect x={1080} y={880 - H * her * g} width={220} height={H * her * g} fill={PINK} style={{ filter: `drop-shadow(0 0 16px ${PINK})` }} />
      <Arm x={730} y={330} s={0.9} color={SCH.dim} t={t + 6} />
      <Arm x={1190} y={330} s={0.9 * (0.75 + 0.25 * her)} color={PINK} t={t + 6} />
      <SchLabel x={730} y={940} t={t} text="MEN" size={40} color={SCH.dim} />
      <SchLabel x={1190} y={940} t={t} text="WOMEN" size={40} color={SCH.dim} />
    </g>
  );
};
export const S2: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t + 20} id="y2" />
    <SchLabel x={960} y={150} t={t} text="UPPER-BODY STRENGTH" size={54} />
    <SchLabel x={960} y={210} t={t - 6} text="(ON AVERAGE)" size={30} color={SCH.dim} />
    <StrengthBars t={t} her={1} />
  </g>
);
export const S3: React.FC<ShotProps> = ({ t }) => {
  const her = lerp(1, 0.52, easeOut(clamp((t - 2) / 14)));
  return (
    <g>
      <Schematic t={t + 78} id="y3" />
      <SchLabel x={960} y={150} t={t + 20} text="UPPER-BODY STRENGTH" size={54} />
      <StrengthBars t={t + 20} her={her} />
      <g transform={`translate(1560 520) scale(${backOut(clamp((t - 16) / 8))})`}>
        <text textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={130} fill="#FFE27A" stroke="#1A1230" strokeWidth={10} paintOrder="stroke">≈ ½</text>
      </g>
    </g>
  );
};

// ---------- S4: medium, the island: she twists the jar with both hands, straining ----------
const S4P = KST(0.46);
const twistPose = (t: number, base: Partial<Pose>) => {
  const strain = Math.sin(t * 1.9) * 4;
  const p = poseAt(t, [
    { f: 0, p: { ...base, armL: { a: 42, b: 70 }, armR: { a: 42, b: 70 } } },
    { f: 6, p: { tilt: 4, headTilt: 6 } },
  ]);
  return { ...p, armL: { a: p.armL.a + strain, b: p.armL.b }, armR: { a: p.armR.a - strain, b: p.armR.b } } as Pose;
};
const handsMid = (p: Pose) => {
  const l = toWorld(p, joints(p).armL.end);
  const r = toWorld(p, joints(p).armR.end);
  return { x: (l.x + r.x) / 2, y: (l.y + r.y) / 2 };
};
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const pose = twistPose(t, { x: S4P.x, y: S4P.y, scale: S4P.scale, yaw: 0, look: 0 });
  const m = handsMid(pose);
  return (
    <g transform={camT(kf(t, [[0, S4P.x + 10], [len, S4P.x]]), S4P.y - 60 * S4P.scale, kf(t, [[0, 2.0], [len, 2.15]]))}>
      <Kitchen t={t + 70} id="y4" />
      <Morning o={0.6} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [6, 'worried']]) }} rimId="rimR" shadow={0} />
      <KitchenIsland />
      <Jar x={m.x} y={m.y + 30 * S4P.scale} s={0.75 * S4P.scale} lidRot={Math.sin(t * 1.9) * 2} />
    </g>
  );
};

// ---------- S5: schematic: a lifetime of jars. The counter rolls to 1,000 ----------
export const S5: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t + 130} id="y5" />
    {Array.from({ length: 21 }).map((_, i) => {
      const col = i % 7;
      const row = Math.floor(i / 7);
      const on = clamp((t - i * 0.9) / 4);
      return (
        <g key={i} opacity={on} transform={`translate(${520 + col * 150} ${330 + row * 170}) scale(${0.55 * backOut(on)})`}>
          <Jar x={0} y={60} s={1} lidRot={-14} />
          <path d="M -40 -150 L -10 -120 L 40 -175" stroke={GREEN} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      );
    })}
    <SchLabel x={960} y={150} t={t} text="JARS OPENED (AS JAKE)" size={48} />
    <CountUp x={960} y={940} t={t - 4} to={1000} dur={24} size={110} />
  </g>
);

// ---------- S6: macro insert, the worktop: her hands on the lid; it won't turn, a hand slips off ----------
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const slip = easeIn(clamp((t - 34) / 6));
  const strain = Math.sin(t * 2.2) * 6;
  return (
    <g transform={`${shk(t, 40, 6, 6)} ${camT(960, kf(t, [[0, 560], [len, 540]]), kf(t, [[0, 1.0], [len, 1.1]]))}`}>
      <Tabletop edge={1300} kind="stone" wood="#A89C8A" grain="#968A78" lip="#8E8474" />
      <TableLight id="y6v" />
      <Jar x={960} y={960} s={5.2} lidRot={strain * 0.15} />
      {/* strain lines round the lid */}
      {t > 8 && t < 36 ? [-1, 1].map((sd) => (
        <g key={sd} stroke="#FFF3C4" strokeWidth={8} strokeLinecap="round" opacity={0.8}>
          <path d={`M ${960 + sd * 300} ${260 + (t % 6)} l ${sd * 50} -30`} />
          <path d={`M ${960 + sd * 310} ${330} l ${sd * 60} 0`} />
        </g>
      )) : null}
      <g filter="url(#rimR)">
        <Sleeve d={`M ${740 - strain} 420 Q 520 640 300 1300`} w={130} />
        <Mitt x={760 - strain} y={330} rot={-150} s={6.5} side={-1} />
        <Sleeve d={`M ${1180 + strain + slip * 140} ${420 + slip * 160} Q 1420 640 1640 1300`} w={130} />
        <Mitt x={1160 + strain + slip * 160} y={330 + slip * 190} rot={150 - slip * 40} s={6.5} />
      </g>
      <Foreground blur={16}><ellipse cx={1820} cy={160} rx={300} ry={200} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S7: extreme close-up: her face, defeated; the jar soft in front: WINNER ----------
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const pose = full(t, { x: S4P.x, y: S4P.y, scale: S4P.scale, yaw: 0.3, look: 0.5, headTilt: -8, armL: { a: 10, b: -6 }, armR: { a: 10, b: -6 } });
  const h = headOf(pose);
  return (
    <g>
      <g transform={camT(h.x + 40, h.y + 30, kf(t, [[0, 3.6], [len, 3.8]]))}>
        <Kitchen t={t + 140} id="y7" />
        <Morning o={0.6} />
        <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'tired']]) }} rimId="rimR" shadow={0} />
        <KitchenIsland />
        <Jar x={h.x + 110} y={h.y + 190} s={0.9} />
      </g>
      <Tag x={1480} y={760} t={t - 3} text="WINNER" mark="check" markT={6} w={190} />
    </g>
  );
};

// ---------- S8: wide: the height check. Jake's ghost outline beside her: -4 IN ----------
const S8P = KST(0.38);
const S8J = KST(0.6);
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const ghost = clamp((t - 4) / 8);
  const herS = S8P.scale;
  const jakeS = S8J.scale * 1.08;
  const herTop = S8P.y - 240 * herS;
  const jakeTop = S8J.y + (S8J.scale - jakeS) * 0 - 240 * jakeS - (jakeS - S8J.scale) * 210;
  const jy = S8J.y - (jakeS - S8J.scale) * 210;
  return (
    <g transform={camT((S8P.x + S8J.x) / 2, kf(t, [[0, S8P.y - 120 * S8P.scale], [len, S8P.y - 110 * S8P.scale]]), kf(t, [[0, 1.75], [len, 1.82]]))}>
      <Kitchen t={t + 200} id="y8" veil={0.4} />
      <Morning o={0.6} />
      <Hero look={HER} pose={{ ...full(t, { x: S8P.x, y: S8P.y, scale: herS, yaw: 0.4, look: 0.8, armL: { a: 10, b: -6 }, armR: { a: 10, b: -6 } }), ...faceAt(t, [[0, 'worried']]) } as Pose} rimId="rimR" shadow={0} />
      <g opacity={0.55 * ghost} style={{ filter: 'drop-shadow(0 0 10px #9FD3FF)' }}>
        <Hero look={JAKE} pose={{ ...full(t, { x: S8J.x, y: jy, scale: jakeS, yaw: -0.3, look: -0.5, armL: { a: 10, b: -6 }, armR: { a: 10, b: -6 } }), ...faceAt(t, [[0, 'smug']]) } as Pose} rimId="rimR" shadow={0} />
      </g>
      <KitchenIsland />
      <g opacity={clamp((t - 12) / 6)}>
        <path d={`M ${S8P.x - 80} ${herTop} L ${S8J.x + 80} ${herTop}`} stroke="#FFE27A" strokeWidth={3} strokeDasharray="10 8" />
        <path d={`M ${S8P.x - 80} ${jakeTop} L ${S8J.x + 80} ${jakeTop}`} stroke="#9FD3FF" strokeWidth={3} strokeDasharray="10 8" />
        <path d={`M ${S8J.x + 70} ${jakeTop + 4} L ${S8J.x + 70} ${herTop - 4}`} stroke="#FFE27A" strokeWidth={4} />
        <text x={S8J.x + 90} y={(herTop + jakeTop) / 2 + 12} fontFamily={FONT.ui} fontSize={34} fill="#FFE27A" stroke="#1A1230" strokeWidth={6} paintOrder="stroke">-4 IN</text>
      </g>
    </g>
  );
};

// ---------- S9: insert, low on the floor: her feet in his big sneakers; they slide off ----------
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const step = easeOut(clamp((t - 4) / 12));
  const slide = easeIn(clamp((t - 10) / 10));
  const Shoe: React.FC<{ x: number; y: number }> = ({ x, y }) => (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={30} cy={26} rx={250} ry={34} fill="#000" opacity={0.4} />
      <path d="M -220 10 Q -230 -70 -140 -90 L 40 -110 Q 160 -120 230 -40 Q 250 0 220 20 L -200 24 Z" fill={HER.shoe} stroke={HER.line} strokeWidth={8} />
      <path d="M -210 18 L 226 18" stroke="#B9B4AA" strokeWidth={16} />
      <path d="M -60 -96 L 60 -110 M -40 -80 L 70 -92" stroke={HER.line} strokeWidth={6} />
      <ellipse cx={-110} cy={-80} rx={60} ry={18} fill="#2A2630" />
    </g>
  );
  return (
    <g transform={camT(960, kf(t, [[0, 600], [len, 590]]), kf(t, [[0, 1.0], [len, 1.08]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#2A2232" />
      {Array.from({ length: 9 }).map((_, i) => <path key={i} d={`M -400 ${520 + i * 80} L 2320 ${560 + i * 80}`} stroke="#1E1824" strokeWidth={6} />)}
      <Glow x={1500} y={300} r={900} o={0.3} />
      {/* her legs (joggers) come down from above; the shoes stay behind as the feet step forward */}
      {[[640, 0], [1180, 1]].map(([x0, i]) => {
        const fx = x0 + 140 * step + (i ? 60 : 0) * step;
        return (
          <g key={i}>
            <Shoe x={x0 - 40 * slide} y={820} />
            <Sleeve d={`M ${fx - 40} -200 L ${fx - 30} 650`} w={120} />
            <ellipse cx={fx - 60} cy={720 - 30 * step} rx={70} ry={40} fill={HER.skin} stroke={HER.line} strokeWidth={6} opacity={step > 0.2 ? 1 : 0} />
          </g>
        );
      })}
      <Foreground blur={16}><ellipse cx={100} cy={1040} rx={320} ry={200} fill="#0B0A14" /></Foreground>
    </g>
  );
};

// ---------- S10: low angle: the top shelf towers; she reaches up on tiptoe ----------
const S10P = KST(0.42);
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const reach = Math.sin(t / 3) * 6;
  const pose = poseAt(t, [
    { f: 0, p: { x: S10P.x, y: S10P.y, scale: S10P.scale, yaw: 0, look: 0, headTilt: -10, armL: { a: 12, b: -6 }, armR: { a: 20, b: -6 } } },
    { f: 8, p: { armR: { a: 165, b: 4 }, armL: { a: 155, b: 6 }, squash: -0.07 }, ease: easeOut },
  ]);
  const posed = { ...pose, armR: { a: pose.armR.a + reach, b: pose.armR.b } } as Pose;
  const hand = toWorld(posed, joints(posed).armR.end);
  const shelfY = hand.y - 95 * S10P.scale;
  return (
    <g transform={camT(S10P.x + 40, kf(t, [[0, S10P.y - 190 * S10P.scale], [len, S10P.y - 210 * S10P.scale]]), kf(t, [[0, 1.55], [len, 1.62]]))}>
      <Kitchen t={t + 260} id="y10" />
      <Morning o={0.6} />
      {/* the top shelf, high on the back wall, with the cereal box at the back */}
      <rect x={S10P.x - 90} y={shelfY} width={300} height={14} fill="#5A4234" />
      <path d={`M ${S10P.x - 90} ${shelfY + 14} l 0 30 M ${S10P.x + 200} ${shelfY + 14} l 0 30`} stroke="#3A2A22" strokeWidth={8} />
      <rect x={S10P.x + 70} y={shelfY - 110} width={78} height={110} fill="#E9A23B" stroke="#1B1418" strokeWidth={4} />
      <circle cx={S10P.x + 109} cy={shelfY - 66} r={22} fill="#F6EFE3" />
      <Hero look={HER} pose={{ ...posed, ...faceAt(t, [[0, 'neutral'], [10, 'worried']]) }} rimId="rimR" shadow={0} />
      <KitchenIsland />
    </g>
  );
};

// ---------- S11: insert, the top shelf: a summit flag on the cereal box, clouds drifting past ----------
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.08]]))}>
    <rect x={-400} y={-400} width={2720} height={1880} fill="#6E86A8" />
    <rect x={-400} y={700} width={2720} height={60} fill="#5A4234" />
    <rect x={-400} y={760} width={2720} height={700} fill="#3A3346" />
    <rect x={760} y={240} width={400} height={460} fill="#E9A23B" stroke="#1B1418" strokeWidth={8} />
    <circle cx={960} cy={470} r={110} fill="#F6EFE3" />
    <path d="M 760 300 L 960 240 L 1160 300 Z" fill="#FFFFFF" opacity={0.9} />
    <path d="M 960 240 L 960 60" stroke="#2A2236" strokeWidth={10} />
    <path d={`M 960 60 Q ${1040 + Math.sin(t / 3) * 10} 80 1100 ${70 + Math.sin(t / 2) * 8} L 960 130 Z`} fill={RED} />
    {[[200, 200, 1], [1500, 340, 1.3], [-100, 520, 0.9]].map(([x, y, s], i) => (
      <g key={i} transform={`translate(${x + t * (2 + i)} ${y}) scale(${s})`} opacity={0.85}>
        <ellipse cx={0} cy={0} rx={150} ry={50} fill="#F6EFE3" />
        <ellipse cx={-60} cy={-30} rx={80} ry={50} fill="#F6EFE3" />
        <ellipse cx={50} cy={-34} rx={70} ry={44} fill="#F6EFE3" />
      </g>
    ))}
  </g>
);

// ---------- S12: chapter card: 5 / THE PHONE CALLS ----------
export const S12: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard t={t} n="5" name="THE PHONE CALLS" bg={<g transform={camT(800, 560, 1.4)}><Bedroom t={t + 900} id="y12" day duvet={false} clock="07:40" crossed={0} /></g>} />
);

/** A phone insert over the duvet, held in her mitten from the bottom right. */
const PhoneInsert: React.FC<{ t: number; len: number; id: string; children: React.ReactNode; glow?: string }> = ({ t, len, id, children, glow }) => {
  const py = 540 + Math.sin(t / 9) * 4;
  return (
    <g transform={camT(960, kf(t, [[0, 560], [len, 540]]), kf(t, [[0, 1.0], [len, 1.06]]))}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#3E4C7A" />
      {[180, 420, 660, 900].map((y, i) => <path key={i} d={`M -200 ${y} Q 960 ${y + 40} 2120 ${y - 20}`} stroke="#34406A" strokeWidth={10} fill="none" />)}
      <Glow x={300} y={200} r={900} o={0.4} />
      <PhoneFrame id={id} x={960} y={py} w={420} rot={-6} glow={glow}>{children}</PhoneFrame>
      <g filter="url(#rimL)">
        <Sleeve d={`M 1230 ${py + 260} Q 1460 ${py + 440} 1700 1300`} w={130} />
        <Mitt x={1175} y={py + 190} rot={-30} s={5} />
      </g>
      <Foreground blur={16}><path d="M -300 -300 L 420 -300 Q 260 60 -300 260 Z" fill="#141A2E" /></Foreground>
    </g>
  );
};

// ---------- S13: insert: calling MIKE ----------
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <PhoneInsert t={t} len={len} id="y13"><CallScreen t={t} id="y13c" name="MIKE" look={MIKE} w={420} /></PhoneInsert>
);

// ---------- S14: medium: she talks into the phone on speaker; pink waves: "it's me, Jake" ----------
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: 0.35, look: 0.6, armL: { a: 12, b: -6 }, armR: { a: 50, b: 70 }, headTilt: 4 } },
    { f: 8, p: { tilt: 4, headTilt: 8 }, ease: easeOut },
  ]);
  const hand = toWorld(pose, joints(pose).armR.end);
  const h = headOf(pose);
  return (
    <g transform={camT(h.x + 40, h.y + 120 * STAND.scale, kf(t, [[0, 2.0], [len, 2.12]]))}>
      <Bedroom t={t + 960} id="y14" day clock="07:41" crossed={0} />
      <Morning o={0.8} />
      <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'happy']]) }} rimId="rimR" shadow={1} />
      <PhoneFrame id="y14p" x={hand.x + 6} y={hand.y - 30} w={46} rot={-10}><rect x={-30} y={-60} width={60} height={120} fill="#4A6A9E" /></PhoneFrame>
      <Waves x={h.x + 40 * STAND.scale} y={h.y + 28 * STAND.scale} t={t} s={STAND.scale * 0.8} o={clamp(t / 4)} />
    </g>
  );
};

// ---------- S15: medium, Mike's desk: a stranger's voice. Frown. Click: CALL ENDED ----------
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: 930, y: 712, scale: 1, yaw: 0.5, look: 0.9, armL: { a: 12, b: -8 }, armR: { a: 70, b: 40 }, headTilt: 8 } },
    { f: 6, p: { headTilt: -6, tilt: -2, armR: { a: 74, b: 44 } }, ease: easeOut },
    { f: 12, p: { armR: { a: 30, b: 10 }, headTilt: 0 }, ease: easeIn },
  ]);
  const hand = toWorld(pose, joints(pose).armR.end);
  return (
    <g>
      <g transform={camT(kf(t, [[0, 990], [len, 1000]]), 590, kf(t, [[0, 1.75], [len, 1.82]]))}>
        <Study t={t + 300} id="y15" />
        <Hero look={MIKE} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [5, 'oops']]) }} rimId="rimR" shadow={0} />
        <PhoneFrame id="y15p" x={hand.x + 8} y={hand.y - 20} w={44} rot={-14}><rect x={-30} y={-60} width={60} height={120} fill={t < 8 ? '#4A6A9E' : '#0B0A10'} /></PhoneFrame>
        <Desk x0={560} x1={1360} y={700} />
      </g>
      <Toast x={1440} y={190} t={t - 6} text="CALL ENDED" hold={30} color="#E4544A" />
    </g>
  );
};

// ---------- S16: insert: the screen goes red: BLOCKED ----------
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <PhoneInsert t={t} len={len} id="y16" glow={RED}>
    <Portrait id="y16pt" look={MIKE} x={0} y={-180} r={86} t={t} bg="#5A6A8A" />
    <Mono x={0} y={-50} size={46} anchor="middle" fill="#F6EFE3" weight={700}>MIKE</Mono>
    <g transform={`translate(0 120) scale(${backOut(clamp((t - 1) / 6))})`}>
      <rect x={-170} y={-50} width={340} height={100} rx={20} fill={RED} />
      <Mono x={0} y={16} size={52} anchor="middle" fill="#FFFFFF" weight={700}>BLOCKED</Mono>
    </g>
  </PhoneInsert>
);

// ---------- S17: insert: calling MOM ----------
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <PhoneInsert t={t} len={len} id="y17"><CallScreen t={t} id="y17c" name="MOM" look={MOM} w={420} /></PhoneInsert>
);

// ---------- S18: medium, Mom's kitchen: a stranger says "it's me". SCAM? ----------
const S18P = KST(0.5);
const momPose = (t: number) => poseAt(t, [
  { f: 0, p: { x: S18P.x, y: S18P.y, scale: S18P.scale, yaw: -0.4, look: -0.6, armL: { a: 12, b: -6 }, armR: { a: 50, b: 70 }, headTilt: -4 } },
  { f: 10, p: { headTilt: -10, tilt: -3, look: -0.9 }, ease: easeOut },
]);
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const pose = momPose(t);
  const hand = toWorld(pose, joints(pose).armR.end);
  const h = headOf(pose);
  return (
    <g>
      <g transform={camT(h.x - 30, h.y + 110 * S18P.scale, kf(t, [[0, 2.1], [len, 2.25]]))}>
        <Kitchen t={t + 400} id="y18" />
        <Morning o={0.5} />
        <Hero look={MOM} pose={{ ...pose, ...faceAt(t, [[0, 'neutral'], [8, 'worried']]) }} rimId="rimR" shadow={0} />
        <PhoneFrame id="y18p" x={hand.x - 6} y={hand.y - 26} w={44} rot={10}><rect x={-30} y={-60} width={60} height={120} fill="#4A6A9E" /></PhoneFrame>
        <KitchenIsland />
      </g>
      <Tag x={1440} y={230} t={t - 12} text="SCAM?" mark="x" markT={8} w={170} />
    </g>
  );
};

// ---------- S19: close-up: Mom dials; red and blue light: CALLING POLICE ----------
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...momPose(30), headTilt: -6, look: -0.3 } as Pose;
  const h = headOf(pose);
  const blink = Math.floor(t / 5) % 2;
  return (
    <g>
      <g transform={camT(h.x, h.y + 30, kf(t, [[0, 3.4], [len, 3.6]]))}>
        <Kitchen t={t + 460} id="y19" />
        <Hero look={MOM} pose={{ ...pose, ...faceAt(t, [[0, 'smug']]) }} rimId="rimR" shadow={0} />
        <KitchenIsland />
      </g>
      <rect x={0} y={0} width={1920} height={1080} fill={blink ? '#E0463A' : '#3A6AFF'} opacity={0.16} style={{ mixBlendMode: 'screen' }} />
      <Toast x={1400} y={190} t={t - 2} text="CALLING POLICE..." hold={40} color={RED} />
    </g>
  );
};

// ---------- S20: insert: the bank app's face check: NO MATCH ----------
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const scan = (t * 0.06) % 1;
  const fail = t > 22;
  return (
    <PhoneInsert t={t} len={len} id="y20" glow={fail ? RED : '#6FA8FF'}>
      <rect x={-210} y={-430} width={420} height={110} fill="#1B2A48" />
      <Mono x={0} y={-360} size={38} anchor="middle" fill="#F6EFE3" weight={700}>BANK</Mono>
      <Mono x={0} y={-270} size={26} anchor="middle" fill="#CFE6FF">FACE CHECK</Mono>
      <Portrait id="y20pt" look={HER} x={0} y={-60} r={130} t={t} bg="#6E86A8" />
      {!fail ? <path d={`M -130 ${-190 + scan * 260} L 130 ${-190 + scan * 260}`} stroke={GREEN} strokeWidth={6} style={{ filter: `drop-shadow(0 0 8px ${GREEN})` }} /> : null}
      <circle cx={0} cy={-60} r={130} fill="none" stroke={fail ? RED : GREEN} strokeWidth={10} />
      {fail ? (
        <g transform={`translate(0 160) scale(${backOut(clamp((t - 22) / 6))})`}>
          <rect x={-170} y={-46} width={340} height={92} rx={18} fill={RED} />
          <Mono x={0} y={14} size={44} anchor="middle" fill="#FFFFFF" weight={700}>NO MATCH</Mono>
        </g>
      ) : <Mono x={0} y={170} size={30} anchor="middle" fill="#CFE6FF">{'SCANNING' + '.'.repeat(1 + (Math.floor(t / 6) % 3))}</Mono>}
    </PhoneInsert>
  );
};

/** The ID card on the table: Jake's bearded photo, his name, lines. */
const IdCard: React.FC<{ t: number; x: number; y: number; rot?: number; s?: number; id: string }> = ({ t, x, y, rot = -4, s = 1, id }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-420 + 18} y={-260 + 24} width={840} height={520} rx={30} fill="#000" opacity={0.4} />
    <rect x={-420} y={-260} width={840} height={520} rx={30} fill="#E8EEF4" />
    <rect x={-420} y={-260} width={840} height={110} rx={30} fill="#3B5482" />
    <rect x={-420} y={-180} width={840} height={30} fill="#3B5482" />
    <text x={-380} y={-188} fontFamily={FONT.title} fontWeight={800} fontSize={60} fill="#F6EFE3" letterSpacing={6}>ID</text>
    <defs><clipPath id={`${id}ic`}><rect x={-380} y={-120} width={280} height={340} rx={12} /></clipPath></defs>
    <rect x={-380} y={-120} width={280} height={340} rx={12} fill="#8FA5C0" />
    <g clipPath={`url(#${id}ic)`}>
      <Hero look={JAKE} pose={{ ...full(t, { x: -240, y: 140 + 176 * 1.3, scale: 1.3, yaw: 0, look: 0 }), ...faceAt(t, [[0, 'smug']]) } as Pose} rimId="rimL" shadow={0} />
    </g>
    <Mono x={-50} y={-70} size={30} fill="#6B7C94">NAME</Mono>
    <Mono x={-50} y={-20} size={56} fill="#1B2A48" weight={700}>JAKE</Mono>
    <Mono x={-50} y={50} size={30} fill="#6B7C94">AGE</Mono>
    <Mono x={-50} y={100} size={50} fill="#1B2A48" weight={700}>25</Mono>
    <path d="M -50 170 L 360 170 M -50 210 L 240 210" stroke="#B5C2D2" strokeWidth={12} strokeLinecap="round" />
  </g>
);

// ---------- S21: macro insert: the ID card. The bearded man in the photo ----------
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g transform={camT(kf(t, [[0, 900], [len, 860]]), kf(t, [[0, 540], [len, 520]]), kf(t, [[0, 1.0], [len, 1.18]]))}>
    <Tabletop edge={1300} />
    <TableLight id="y21v" />
    <IdCard t={t} x={960} y={560} id="y21" />
    <Sparkle x={960 - 240 * 1 - 4} y={560 - 30} r={24 * (0.6 + 0.4 * Math.sin(t / 2))} o={clamp((t - 10) / 6)} />
    <Foreground blur={16}><ellipse cx={1820} cy={1000} rx={300} ry={220} fill="#0B0A14" /></Foreground>
  </g>
);

// ---------- S22: insert: the ID beside her face; a red cross: NOT YOU ----------
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const x = easeOut(clamp((t - 2) / 6));
  return (
    <g transform={camT(960, 540, kf(t, [[0, 1.0], [len, 1.04]]))}>
      <Tabletop edge={1300} />
      <TableLight id="y22v" />
      <IdCard t={t} x={620} y={560} s={0.82} id="y22" />
      <Portrait id="y22pt" look={HER} x={1440} y={520} r={230} t={t} expr="worried" bg="#6E86A8" />
      <g stroke={RED} strokeWidth={30} strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 10px #E0463A)' }}>
        <path d={`M 1260 340 L ${1260 + 360 * x} ${340 + 360 * x}`} />
        <path d={`M 1620 340 L ${1620 - 360 * clamp(x * 2 - 1)} ${340 + 360 * clamp(x * 2 - 1)}`} />
      </g>
    </g>
  );
};

// ---------- S23: close-up: her, shock. Stamp: IMPOSTOR (on the word) ----------
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const pose = poseAt(t, [
    { f: 0, p: { x: STAND.x, y: STAND.y, scale: STAND.scale, yaw: 0.1, look: 0, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } } },
    { f: 8, p: { armL: { a: 40, b: 70 }, armR: { a: 40, b: 70 }, squash: -0.04 }, ease: easeOut },
    { f: 14, p: { squash: 0 } },
  ]);
  const h = headOf(pose);
  const ST = 44;
  return (
    <g>
      <g transform={`${shk(t, ST, 8, 8)} ${camT(h.x, h.y + 90 * STAND.scale, kf(t, [[0, 2.4], [len, 2.7]]))}`}>
        <Bedroom t={t + 1100} id="y23" day clock="07:44" crossed={0} />
        <Morning o={0.8} />
        <Hero look={HER} pose={{ ...pose, ...faceAt(t, [[0, 'worried'], [ST, 'shock']]), sway: settle(t - ST, 10, 1.2, 6) }} rimId="rimR" shadow={1} />
      </g>
      <Stamp x={960} y={820} t={t - ST} text="IMPOSTOR" size={110} rot={-8} />
    </g>
  );
};
