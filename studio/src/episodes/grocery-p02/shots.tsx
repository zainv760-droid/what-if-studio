import React from 'react';
import {
  Hero, Pose, basePose, poseAt, faceAt, kf, clamp, easeOut, rnd, LOOKS, HEAD, walkPose, joints, toWorld,
  Grocery, GroceryAisle, GROCERY, stand, Schematic, SCH, SchLabel, CountUp, DrawOn,
  LightVeil, Glow, ShotProps, FONT,
} from '../../engine';
import { Courtyard, Mirror, Storefront } from '../grocery-p01/shots';

// Grocery full video, part 2: day ten's kiss, the deal, the three rules, chapter One (the shopping list), Fairmart,
// thirty thousand products, money (bike, console). Cast: Survivron (owner-locked yellow coat + crow) and Emma (crush). Same courtyard as p01.

const HERO = LOOKS.survivron;
const EMMA = LOOKS.crush;
const GY = 900;
const INK = '#1A1622';

const P = (x: number, y: number, scale: number, extra: Partial<Pose> = {}): Pose => ({ ...basePose, x, y, scale, ...extra });
const groundY = (scale: number, squash = 0) => GY - 165 * scale * (1 - squash);
const close = (hx: number, hy: number, scale: number, extra: Partial<Pose> = {}): Pose => P(hx, hy - HEAD.y * scale, scale, extra);
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);
const ARMS = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };
const headOf = (p: Pose) => ({ x: p.x, y: p.y + HEAD.y * (p.scale ?? 1) });

// ---------- local props ----------

const Dark: React.FC<{ c?: string; glow?: [number, number] }> = ({ c = '#241E2E', glow }) => (
  <g>
    <rect width={1920} height={1080} fill={c} />
    {glow ? <circle cx={glow[0]} cy={glow[1]} r={420} fill="url(#kitBloom)" opacity={0.08} /> : null}
  </g>
);

const Heart: React.FC<{ x: number; y: number; s?: number; c?: string; o?: number }> = ({ x, y, s = 1, c = '#D9534F', o = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M 0 40 C -56 4 -50 -36 -24 -42 C -10 -46 -2 -36 0 -24 C 2 -36 10 -46 24 -42 C 50 -36 56 4 0 40 Z" fill={c} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

const Hearts: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = ((t * 0.9 + i * 14) % 42) / 42;
      return <Heart key={i} x={x + (i - 1) * 46 + Math.sin(t / 5 + i) * 8} y={y - k * 120} s={0.5 + 0.2 * i * 0.5} o={1 - k} />;
    })}
  </g>
);

const Fork: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 0 L 0 -84" stroke="#C9D0D6" strokeWidth={9} strokeLinecap="round" />
    <path d="M -16 -84 L -16 -128 M 0 -84 L 0 -134 M 16 -84 L 16 -128 M -16 -88 L 16 -88" stroke="#C9D0D6" strokeWidth={7} strokeLinecap="round" fill="none" />
  </g>
);

const RuleCard: React.FC<{ t: number; n: string; children: React.ReactNode }> = ({ t, n, children }) => {
  const k = easeOut(seg(t, 0, 10));
  return (
    <g>
      <Schematic t={t} id={`r${n}`} />
      <g transform={`translate(960 ${210 + (1 - k) * 24})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={64} fontWeight={800} letterSpacing={10} fill={SCH.live}>RULE {n}</text>
        <path d="M -230 26 L 230 26" stroke={SCH.line} strokeWidth={5} strokeLinecap="round" />
      </g>
      {children}
    </g>
  );
};

const ScaleProp: React.FC<{ t: number }> = ({ t }) => {
  const needle = -50 + easeOut(seg(t, 4, 18)) * 330 + Math.sin(t / 2) * 6 * seg(t, 18, 36);
  return (
    <g transform="translate(960 640)">
      <ellipse cx={0} cy={150} rx={330} ry={44} fill="#000" opacity={0.35} />
      <path d="M -320 40 L 320 40 L 340 140 L -340 140 Z" fill="#8E8474" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <rect x={-320} y={20} width={640} height={30} rx={10} fill="#B9AE9C" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={92} r={52} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
      <g transform={`translate(0 92) rotate(${needle})`}>
        <path d="M 0 0 L 0 -42" stroke="#D9534F" strokeWidth={7} strokeLinecap="round" />
      </g>
      <circle cx={0} cy={92} r={7} fill={INK} />
      <g transform={`translate(0 ${12 + easeOut(seg(t, 0, 10)) * 8})`}>
        <Storefront x={0} y={-190} s={0.44} t={t} />
      </g>
      {seg(t, 14, 24) > 0 ? (
        <text x={250} y={-120} fontFamily={FONT.ui} fontSize={110} fontWeight={800} fill={SCH.live} transform={`rotate(${Math.sin(t / 3) * 6} 250 -120)`}>?</text>
      ) : null}
    </g>
  );
};

const ShelfEyes: React.FC<{ t: number }> = ({ t }) => {
  const blink = Math.floor(t / 22) % 3 === 1 && t % 22 < 4;
  const rows = [250, 520, 790];
  return (
    <g>
      <rect width={1920} height={1080} fill="#3A4048" />
      {rows.map((y, r) => (
        <g key={r}>
          <rect x={80} y={y + 150} width={1760} height={26} rx={6} fill="#6A4E40" stroke={INK} strokeWidth={5} />
          {Array.from({ length: 8 }).map((_, i) => {
            const x = 190 + i * 212;
            const h = 150 + rnd(r * 9 + i, 4) * 20;
            const c = ['#C98E58', '#9FB49A', '#D9C69A', '#B9705A', '#8FA6B9', '#D9534F', '#E9C46A', '#4A9A7A'][(i + r * 3) % 8];
            const look = Math.sin(t / 9 + i) * 2;
            return (
              <g key={i}>
                <rect x={x - 80} y={y + 150 - h} width={160} height={h} rx={12} fill={c} stroke={INK} strokeWidth={5} />
                {[-32, 32].map((dx) => (
                  <g key={dx}>
                    <ellipse cx={x + dx} cy={y + 150 - h + 56} rx={22} ry={blink ? 3 : 26} fill="#FFFFFF" stroke={INK} strokeWidth={4} />
                    {!blink ? <circle cx={x + dx - 5 + look} cy={y + 150 - h + 66} r={9} fill={INK} /> : null}
                  </g>
                ))}
                <path d={`M ${x - 22} ${y + 150 - h + 108} Q ${x} ${y + 150 - h + 100} ${x + 22} ${y + 150 - h + 108}`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
              </g>
            );
          })}
        </g>
      ))}
      <LightVeil id="eyeveil" lights={[[960, 520, 700]]} o={0.3} />
    </g>
  );
};

const Pizza: React.FC<{ x: number; y: number; s?: number; bites?: number }> = ({ x, y, s = 1, bites = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={-24} width={300} height={44} rx={8} fill="#B98A5A" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-40} r={140} fill="#E9B454" stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-40} r={118} fill="#D9534F" opacity={0.18} />
    {[[-60, -80], [50, -90], [-20, -20], [70, -20], [-90, -20], [10, -130]].map(([px, py], i) => (
      <circle key={i} cx={px} cy={py} r={17} fill="#B9423C" stroke={INK} strokeWidth={3} />
    ))}
    {[0, 45, 90, 135].map((a) => (
      <path key={a} d={`M 0 -40 L ${Math.cos((a * Math.PI) / 180) * 140} ${-40 + Math.sin((a * Math.PI) / 180) * 140}`} stroke={INK} strokeWidth={3} opacity={0.55} />
    ))}
    {bites > 0 ? <path d="M 40 -170 A 42 42 0 0 0 100 -140 A 42 42 0 0 0 130 -80 L 160 -200 Z" fill="#2A282E" /> : null}
  </g>
);

const Wallet: React.FC<{ t: number }> = ({ t }) => (
  <g transform="translate(960 560)">
    <ellipse cx={0} cy={200} rx={330} ry={34} fill="#000" opacity={0.35} />
    <path d="M -300 -140 L 300 -140 L 320 170 L -320 170 Z" fill="#6A4E40" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -270 -120 L 270 -120 L 250 -20 L -250 -20 Z" fill="#3A2A22" stroke={INK} strokeWidth={6} />
    <rect x={150} y={20} width={170} height={96} rx={16} fill="#8A6A3E" stroke={INK} strokeWidth={6} />
    <circle cx={236} cy={68} r={14} fill="#E9C46A" stroke={INK} strokeWidth={4} />
    <g transform={`translate(${130 + Math.sin(t / 4) * 90} ${-250 + Math.cos(t / 5) * 40}) rotate(${Math.sin(t / 3) * 20})`}>
      <ellipse cx={-24} cy={0} rx={30} ry={13} fill="#C9D0D6" stroke={INK} strokeWidth={3} transform="rotate(-24 -24 0)" />
      <ellipse cx={24} cy={0} rx={30} ry={13} fill="#C9D0D6" stroke={INK} strokeWidth={3} transform="rotate(24 24 0)" />
      <ellipse cx={0} cy={4} rx={9} ry={20} fill="#6A5A4A" stroke={INK} strokeWidth={3} />
    </g>
  </g>
);

const Bike: React.FC<{ x: number; y: number; s?: number; spin?: number }> = ({ x, y, s = 1, spin = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-100, 100].map((cx) => (
      <g key={cx}>
        <circle cx={cx} cy={0} r={78} fill="none" stroke={INK} strokeWidth={14} />
        <circle cx={cx} cy={0} r={78} fill="none" stroke="#3C4650" strokeWidth={7} />
        <g transform={`rotate(${spin} ${cx} 0)`}>
          <path d={`M ${cx - 78} 0 L ${cx + 78} 0 M ${cx} -78 L ${cx} 78`} stroke="#C9D0D6" strokeWidth={3} />
        </g>
      </g>
    ))}
    <path d="M -100 0 L -20 -90 L 70 -90 L 100 0 M -20 -90 L 10 0 L -100 0 M 70 -90 L 56 -120" fill="none" stroke="#D9534F" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
    <path d="M 30 -122 L 80 -122 M 40 -126 L 56 -120" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d="M -50 -104 L -20 -104" stroke={INK} strokeWidth={12} strokeLinecap="round" />
  </g>
);

const Sold: React.FC<{ x: number; y: number; t: number; s?: number }> = ({ x, y, t, s = 1 }) => {
  const k = seg(t, 0, 6);
  if (k <= 0) return null;
  const sc = (1.6 - 0.6 * easeOut(k)) * s;
  return (
    <g transform={`translate(${x} ${y}) rotate(-10) scale(${sc})`} opacity={Math.min(1, k * 2)}>
      <rect x={-130} y={-48} width={260} height={96} rx={12} fill="none" stroke="#D9534F" strokeWidth={9} />
      <text x={0} y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={72} fontWeight={800} letterSpacing={6} fill="#D9534F">SOLD</text>
    </g>
  );
};

const Console: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={190} rx={330} ry={30} fill="#000" opacity={0.35} />
    <rect x={-300} y={-150} width={600} height={320} rx={50} fill="#4A5A8A" stroke={INK} strokeWidth={8} />
    <rect x={-190} y={-112} width={380} height={236} rx={14} fill="#161A24" stroke={INK} strokeWidth={6} />
    <rect x={-170} y={-96} width={340} height={204} rx={8} fill={Math.floor(t / 10) % 2 ? '#4AA37A' : '#3F8F6C'} />
    <circle cx={-246} cy={-20} r={30} fill="#2A3350" stroke={INK} strokeWidth={5} />
    <path d="M -246 -42 L -246 2 M -268 -20 L -224 -20" stroke="#8FA0D0" strokeWidth={8} strokeLinecap="round" />
    <circle cx={238} cy={-40} r={16} fill="#D9534F" stroke={INK} strokeWidth={4} />
    <circle cx={270} cy={0} r={16} fill="#E9C46A" stroke={INK} strokeWidth={4} />
    <rect x={-60} y={-10} width={36} height={36} rx={4} fill="#1E4A38" />
  </g>
);

const CardBig: React.FC<{ t: number; lines: [string, number, string?][]; y?: number }> = ({ t, lines, y = 500 }) => {
  const k = easeOut(seg(t, 0, 10));
  return (
    <g transform={`translate(960 ${y + (1 - k) * 30})`} opacity={k}>
      {lines.map(([txt, size, col], i) => (
        <text key={i} y={i * (size * 1.15)} textAnchor="middle" fontFamily={FONT.ui} fontSize={size} fontWeight={800} letterSpacing={4} fill={col ?? SCH.line}>{txt}</text>
      ))}
    </g>
  );
};

// ---------- shots ----------

const S1: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.12} />
    <Hero look={EMMA} pose={{ ...close(960, 470, 3.1, { yaw: -0.15, look: -0.35, ...ARMS, headTilt: kf(t, [[0, 2], [28, -2]]) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0} />
  </g>
);

const S2: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 4, 18));
  const kiss = easeOut(seg(t, 20, 30));
  return (
    <g>
      <Dark glow={[960, 520]} />
      <g transform={`translate(960 ${540 + (1 - k) * 30}) scale(${1.2 + 0.08 * k})`} opacity={k}>
        <rect x={-380} y={-300} width={760} height={600} rx={26} fill="#F6EFE3" stroke={INK} strokeWidth={7} />
        <rect x={-380} y={-300} width={760} height={110} rx={26} fill="#D9534F" stroke={INK} strokeWidth={7} />
        <text x={0} y={-218} textAnchor="middle" fontFamily={FONT.ui} fontSize={70} fontWeight={800} letterSpacing={6} fill="#F6EFE3">DAY 10</text>
        <circle cx={0} cy={30} r={150} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        <circle cx={-70} cy={0} r={11} fill={INK} />
        <circle cx={70} cy={0} r={11} fill={INK} />
        <path d="M -34 64 Q 0 84 34 64" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <g transform={`translate(112 60) rotate(-14) scale(${kiss})`} opacity={kiss}>
          <path d="M -34 0 C -18 -22 -6 -16 0 -8 C 6 -16 18 -22 34 0 C 18 22 -18 22 -34 0 Z" fill="#D9534F" stroke={INK} strokeWidth={4} strokeLinejoin="round" />
          <circle cx={46} cy={-12} r={30} fill="#F29AA8" opacity={0.5} />
        </g>
      </g>
    </g>
  );
};

const S3: React.FC<ShotProps> = ({ t }) => {
  const pip = P(640, groundY(1.35), 1.35, { yaw: 0.6, look: 0.9, ...ARMS, headTilt: kf(t, [[0, 0], [30, 5]]) });
  const hd = headOf(pip);
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={EMMA} pose={{ ...P(1240, groundY(1.4), 1.4, { yaw: -0.55, look: -0.8, armR: { a: 74, b: 6 }, handR: 'point', armL: ARMS.armL }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried'], [12, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
      <Hearts x={hd.x} y={hd.y - 90} t={t} />
    </g>
  );
};

const S4: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.08} />
    <Hero look={HERO} pose={{ ...P(560, groundY(1.45), 1.45, { yaw: 0.6, look: 0.85, ...ARMS }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.7} />
    <Hero look={EMMA} pose={{ ...poseAt(t, [{ f: 0, p: P(1260, groundY(1.5), 1.5, { yaw: -0.5, look: -0.7, ...ARMS }) }, { f: 8, p: { armR: { a: 80, b: 4 }, handR: 'open' }, ease: easeOut }]), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
  </g>
);

const S5: React.FC<ShotProps> = ({ t }) => {
  const pip = P(820, groundY(1.5), 1.5, { yaw: 0.3, look: 0.4, ...ARMS, headTilt: kf(t, [[0, 0], [36, 6]]) });
  const hd = headOf(pip);
  return (
    <g>
      <Courtyard t={t} dim={0.2} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried'], [20, 'neutral']]) }} rimId="rimSoft" shadow={0.7} />
      {[0, 1, 2].map((i) => (
        <circle key={i} cx={hd.x + 130 + i * 40} cy={hd.y - 20 - i * 40} r={8 + i * 6} fill="#F6EFE3" stroke={INK} strokeWidth={4} opacity={seg(t, 4 + i * 4, 10 + i * 4)} />
      ))}
      <g transform={`translate(${hd.x + 330} ${hd.y - 210}) scale(${easeOut(seg(t, 16, 28))})`}>
        <ellipse cx={0} cy={0} rx={150} ry={92} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={68} fontWeight={800} fill={INK}>...</text>
      </g>
    </g>
  );
};

const S6: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Dark glow={[960, 520]} />
    <g transform={`translate(0 ${Math.sin(t / 8) * 5})`}>
      <Mirror x={960} y={470} s={2.1} t={t} />
    </g>
    <LightVeil id="mirveil" lights={[[960, 470, 460]]} o={0.3} />
  </g>
);

const S7: React.FC<ShotProps> = ({ t }) => {
  const beat = 1 + Math.max(0, Math.sin(t / 3.2)) * 0.07;
  return (
    <g>
      <Dark glow={[960, 520]} />
      <Heart x={960} y={520} s={5.4 * beat} />
      <path d="M 870 380 C 840 410 840 450 862 480" fill="none" stroke="#F6EFE3" strokeWidth={14} strokeLinecap="round" opacity={0.4} />
      {[0, 1, 2, 3].map((i) => (
        <Heart key={i} x={420 + i * 360 + (i % 2) * 30} y={860 - ((t * 3 + i * 40) % 160)} s={0.5} o={0.5} />
      ))}
    </g>
  );
};

const S8: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Dark glow={[960, 560]} />
    <g transform="translate(960 560) scale(1.6) translate(-960 -560)"><ScaleProp t={t} /></g>
    <LightVeil id="scaleveil" lights={[[960, 600, 560]]} o={0.28} />
  </g>
);

const S9: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.14} />
    <Hero look={HERO} pose={{ ...close(960, 470, 3.1, { yaw: 0.12, look: 0.3, ...ARMS, headTilt: kf(t, [[0, 0], [20, 3]]) }), ...faceAt(t, [[0, 'neutral'], [18, 'happy']]) }} rimId="rimSoft" shadow={0} />
  </g>
);

const S10: React.FC<ShotProps> = ({ t }) => {
  const shake = Math.sin(t * 1.4) * 5 * seg(t, 6, 26);
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={EMMA} pose={{ ...P(1180, groundY(1.35), 1.35, { yaw: -0.6, look: -0.8, armR: { a: 76, b: 4 }, handR: 'open', armL: ARMS.armL }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
      <Hero look={HERO} pose={{ ...P(740, groundY(1.35), 1.35, { yaw: 0.6, look: 0.9, armR: { a: 76 + shake, b: 4 }, handR: 'open', armL: ARMS.armL }), ...faceAt(t, [[0, 'happy'], [14, 'worried']]) }} rimId="rimSoft" shadow={0.7} />
    </g>
  );
};

const S11: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 4, 14));
  return (
    <g>
      <Courtyard t={t} dim={0.3} />
      <Hero look={HERO} pose={{ ...close(640, 480, 3.0, { yaw: 0.2, look: 0.4, ...ARMS, headTilt: kf(t, [[0, 0], [16, -4]]) }), ...faceAt(t, [[0, 'shocked']]) }} rimId="rimSoft" shadow={0} />
      <g transform={`translate(1360 ${520}) rotate(-6) scale(${0.7 + 0.3 * k})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={230} fontWeight={800} letterSpacing={6} fill="#E9C46A" stroke={INK} strokeWidth={10} paintOrder="stroke">HUGE</text>
      </g>
    </g>
  );
};

const S12: React.FC<ShotProps> = ({ t, len }) => {
  const z = 1 + 0.05 * clamp(t / len);
  return (
    <g>
      <Dark c="#1F1B2A" glow={[960, 420]} />
      <g transform={`translate(960 440) scale(${z}) translate(-960 -440)`}>
        <Storefront x={960} y={400} s={1.45} t={t} />
      </g>
      <CardBig t={t - 6} y={870} lines={[['EAT AN ENTIRE', 74], ['GROCERY STORE', 104, '#E9C46A']]} />
      <LightVeil id="dareveil" lights={[[960, 400, 620]]} o={0.26} />
    </g>
  );
};

const S13: React.FC<ShotProps> = ({ t }) => {
  const pip = poseAt(t, [
    { f: 0, p: { ...basePose, ...stand(GROCERY, 0.5, 0.55), yaw: 0.35, look: 0.5, armL: ARMS.armL, armR: { a: 40, b: 30 }, handR: 'open' } },
    { f: 8, p: { armR: { a: 150, b: 20 } }, ease: easeOut },
    { f: 18, p: { armR: { a: 142, b: 14 } } },
  ]);
  const hand = toWorld(pip, joints(pip).armR.end);
  return (
    <g transform={`translate(${pip.x} ${pip.y}) scale(${1.5 + 0.04 * clamp(t / 30)}) translate(${-pip.x} ${-pip.y})`}>
      <Grocery t={t + 20} id="p2g13" />
      <GroceryAisle u={[0.1, 0.9]} front={0.5} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [8, 'happy']]) }} rimId="rimSoft" shadow={0} />
      <Fork x={hand.x} y={hand.y} s={0.7} rot={-8} />
    </g>
  );
};

const S14: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="rules" />
    <CardBig t={t} y={560} lines={[['HERE ARE', 70], ['THE RULES', 150, SCH.live]]} />
    <DrawOn d="M 560 760 L 1360 760" t={Math.max(0, t - 8)} dur={14} color={SCH.line} width={6} />
  </g>
);

const S15: React.FC<ShotProps> = ({ t }) => (
  <RuleCard t={t} n="ONE">
    <CountUp t={Math.max(0, t - 6)} dur={34} to={30} x={960} y={640} size={300} />
    <SchLabel x={960} y={760} t={t - 24} text="DAYS" size={64} />
  </RuleCard>
);

const S16: React.FC<ShotProps> = ({ t }) => (
  <RuleCard t={t} n="TWO">
    {Array.from({ length: 12 }).map((_, i) => {
      const c = i % 4;
      const r = Math.floor(i / 4);
      const on = easeOut(seg(t, 8 + i * 2.4, 14 + i * 2.4));
      const col = ['#C98E58', '#9FB49A', '#D9C69A', '#B9705A', '#8FA6B9', '#D9534F', '#E9C46A', '#4A9A7A'][(i * 3) % 8];
      return (
        <g key={i} transform={`translate(${590 + c * 250} ${390 + r * 190})`}>
          <rect x={-80} y={-70} width={160} height={140} rx={14} fill={col} stroke={INK} strokeWidth={5} />
          <path d={`M -34 4 L -8 32 L 40 -30`} fill="none" stroke="#FFFFFF" strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - on} />
        </g>
      );
    })}
  </RuleCard>
);

const S17: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#3A4048" />
    <rect x={60} y={420} width={1800} height={40} rx={8} fill="#6A4E40" stroke={INK} strokeWidth={6} />
    <rect x={60} y={460} width={1800} height={440} fill="#2A282E" />
    {[0, 1, 2, 3, 4].map((i) => (
      <g key={i}>
        <rect x={180 + i * 360} y={474} width={150} height={44} rx={6} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
        <path d={`M ${204 + i * 360} 496 L ${306 + i * 360} 496`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
      </g>
    ))}
    <rect x={60} y={730} width={1800} height={40} rx={8} fill="#6A4E40" stroke={INK} strokeWidth={6} />
    <g transform={`translate(${200 + (t * 22) % 1500} 380)`}>
      <path d="M -40 40 C -40 0 40 0 40 40 C 40 70 -40 70 -40 40" fill="none" stroke="#B9AE9C" strokeWidth={6} transform={`rotate(${t * 14} 0 40)`} />
      <path d="M -26 40 L 26 40" stroke="#B9AE9C" strokeWidth={4} />
    </g>
    <LightVeil id="emptyveil" lights={[[960, 560, 700]]} o={0.32} />
  </g>
);

const S18: React.FC<ShotProps> = ({ t }) => {
  const x = easeOut(seg(t, 14, 24));
  return (
    <RuleCard t={t} n="THREE">
      <g transform="translate(960 640)">
        <path d="M -150 220 L -150 -170" stroke="#B9AE9C" strokeWidth={14} strokeLinecap="round" />
        <path d={`M -150 -170 C -80 -210 -20 -130 60 -170 C 120 -196 160 -176 190 -160 L 190 10 C 160 -6 120 -24 60 4 C -20 44 -80 -40 -150 10 Z`} fill="#F6EFE3" stroke={INK} strokeWidth={7} strokeLinejoin="round" transform={`skewY(${Math.sin(t / 5) * 2})`} />
        <path d="M -90 -130 L 150 20 M 150 -130 L -90 20" stroke="#D9534F" strokeWidth={28} strokeLinecap="round" strokeDasharray="1 1" pathLength={1} strokeDashoffset={1 - x} />
      </g>
    </RuleCard>
  );
};

const S19: React.FC<ShotProps> = ({ t }) => {
  const ex = 1020 + easeOut(seg(t, 14, 60)) * 620;
  const emma = walkPose(ex, t / 5, GY, 1.2, { yaw: 0.75, look: 0.4 }, 1);
  const emmaStill = P(1020, groundY(1.2), 1.2, { yaw: 0.3 });
  return (
    <g>
      <Courtyard t={t} dim={0.18} />
      <Hero look={HERO} pose={{ ...P(560, groundY(1.2), 1.2, { yaw: 0.7, look: 0.9, ...ARMS, headTilt: kf(t, [[0, 0], [40, 6]]) }), ...faceAt(t, [[0, 'neutral'], [30, 'worried']]) }} rimId="rimSoft" shadow={0.6} />
      <Hero look={EMMA} pose={{ ...(t < 14 ? emmaStill : emma), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.6} />
    </g>
  );
};

const S20: React.FC<ShotProps> = ({ t }) => {
  const pip = poseAt(t, [
    { f: 0, p: P(900, groundY(1.5), 1.5, { yaw: 0.25, look: 0.3, armL: ARMS.armL, armR: { a: 130, b: 20 }, handR: 'open' }) },
    { f: 20, p: { armR: { a: 138, b: 14 }, headTilt: 4 } },
  ]);
  const hand = toWorld(pip, joints(pip).armR.end);
  return (
    <g>
      <Courtyard t={t} dim={0.16} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried'], [10, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
      <Fork x={hand.x} y={hand.y} s={0.8} rot={-8} />
    </g>
  );
};

const S21: React.FC<ShotProps> = ({ t }) => {
  const x = 280 + easeOut(seg(t, 4, 34)) * 760;
  const pip = walkPose(x, t / 3.4, GY - 20, 0.9, { look: 0.8 }, 1);
  const hand = toWorld(pip, joints(pip).armR.end);
  return (
    <g>
      <Dark c="#241E2E" glow={[1360, 480]} />
      <Storefront x={1400} y={560} s={1.5} t={t} />
      <rect x={0} y={880} width={1920} height={200} fill="#2E2B33" />
      <Hero look={HERO} pose={{ ...pip, armR: { a: 150, b: 14 }, handR: 'open', ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
      <Fork x={hand.x} y={hand.y} s={0.5} rot={-6} />
    </g>
  );
};

const S22: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Schematic t={t} id="ch1" />
    <CardBig t={t} y={470} lines={[['ONE', 260, SCH.live]]} />
    <CardBig t={t - 6} y={640} lines={[['THE SHOPPING LIST', 84]]} />
    <g transform="translate(960 800)">
      {[0, 1, 2].map((i) => (
        <DrawOn key={i} d={`M ${-300 + i * 0} ${i * 44} L ${200 - i * 60} ${i * 44}`} t={Math.max(0, t - 10 - i * 5)} dur={12} color={SCH.dim} width={6} />
      ))}
    </g>
  </g>
);

const S23: React.FC<ShotProps> = ({ t }) => {
  const x = 240 + easeOut(seg(t, 10, 100)) * 620;
  const pip = walkPose(x, t / 4.4, GY - 20, 0.95, { look: 0.7 }, 1);
  return (
    <g>
      <Dark c="#241E2E" glow={[1280, 520]} />
      <Storefront x={1330} y={560} s={1.7} t={t} />
      <rect x={0} y={900} width={1920} height={180} fill="#2E2B33" />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.6} />
      <g transform={`translate(260 160) scale(${easeOut(seg(t, 4, 14))})`}>
        <rect x={-130} y={-50} width={260} height={100} rx={16} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
        <text x={0} y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={64} fontWeight={800} letterSpacing={4} fill={INK}>DAY 1</text>
      </g>
    </g>
  );
};

const S33: React.FC<ShotProps> = ({ t, len }) => {
  const rise = kf(t, [[0, 0], [len, 24]]);
  return (
    <g>
      <Dark c="#1F1B2A" glow={[960, 300]} />
      <Storefront x={960} y={480 + rise} s={2.1} t={t} />
      <rect x={0} y={900} width={1920} height={180} fill="#2E2B33" />
      <Hero look={HERO} pose={{ ...P(960, groundY(0.6), 0.6, { yaw: 0.1, look: -0.2, ...ARMS }), ...faceAt(t, [[0, 'shocked']]) }} rimId="rimSoft" shadow={0.5} />
      <LightVeil id="bigveil" lights={[[960, 280, 620]]} o={0.3} />
    </g>
  );
};

const S24: React.FC<ShotProps> = ({ t }) => {
  const pip = stand(GROCERY, 0.3, 0.55);
  return (
    <g transform={`translate(960 560) scale(${1 + easeOut(seg(t, 0, 42)) * 0.06}) translate(-960 -560)`}>
      <Grocery t={t + 60} id="p2g24" veil={0.34} />
      <GroceryAisle u={[0.04, 0.96]} front={0.5} />
      <Hero look={HERO} pose={{ ...basePose, ...pip, yaw: 0.55, look: 0.9, ...ARMS, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0} />
    </g>
  );
};

const S25: React.FC<ShotProps> = ({ t }) => <ShelfEyes t={t} />;

const S26: React.FC<ShotProps> = ({ t }) => {
  const n = easeOut(seg(t, 18, 90));
  return (
    <g>
      <Schematic t={t} id="thirty" />
      {Array.from({ length: 28 }).map((_, i) => {
        const c = i % 7;
        const r = Math.floor(i / 7);
        const on = easeOut(seg(t, 4 + i * 1.8, 10 + i * 1.8));
        return (
          <g key={i} transform={`translate(${420 + c * 180} ${230 + r * 130}) scale(${on})`}>
            <rect x={-50} y={-40} width={100} height={80} rx={10} fill="none" stroke={SCH.line} strokeWidth={5} />
            <path d="M -30 -10 L 30 -10" stroke={SCH.dim} strokeWidth={5} strokeLinecap="round" />
          </g>
        );
      })}
      <CountUp t={Math.max(0, t - 18)} dur={72} to={30000} x={960} y={850} size={190} />
      <SchLabel x={960} y={940} t={t - 12} text="PRODUCTS" size={48} />
      <rect x={0} y={0} width={1920 * (1 - n) * 0} height={0} />
    </g>
  );
};

const S27: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 4, 18));
  return (
    <g>
      <Grocery t={t + 100} id="p2g27" veil={0.5} />
      <GroceryAisle u={[0.04, 0.96]} front={0.5} />
      <Hero look={HERO} pose={{ ...basePose, ...stand(GROCERY, 0.82, 0.55), yaw: -0.4, look: -0.5, ...ARMS, ...faceAt(t, [[0, 'shocked']]) }} rimId="rimSoft" shadow={0} />
      <g transform={`translate(960 ${340 + (1 - k) * 24}) scale(${0.85 + 0.15 * k})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={250} fontWeight={800} letterSpacing={6} fill="#E9C46A" stroke={INK} strokeWidth={12} paintOrder="stroke">30,000</text>
      </g>
    </g>
  );
};

const S28: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Dark c="#2A282E" glow={[960, 640]} />
    <rect x={0} y={900} width={1920} height={180} fill="#222027" />
    <Pizza x={1260} y={860} s={1.5} bites={1} />
    <Hero look={HERO} pose={{ ...P(640, groundY(1.45), 1.45, { yaw: 0.55, look: 0.8, ...ARMS, tilt: kf(t, [[0, 0], [40, 5]]) }), ...faceAt(t, [[0, 'neutral'], [26, 'tired']]) }} rimId="rimSoft" shadow={0.6} />
    <LightVeil id="pizzaveil" lights={[[1260, 700, 520], [640, 620, 420]]} o={0.3} />
  </g>
);

const S29: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 8, 20));
  return (
    <g>
      <Dark c="#241E2E" glow={[700, 500]} />
      <Hero look={HERO} pose={{ ...close(700, 480, 3.1, { yaw: 0.25, look: 0.4, ...ARMS, headTilt: kf(t, [[0, 0], [24, 4]]) }), ...faceAt(t, [[0, 'neutral'], [12, 'worried']]) }} rimId="rimSoft" shadow={0} />
      <g transform={`translate(1400 520) scale(${k})`}>
        <path d="M -30 -180 L 30 -180 L 18 40 L -18 40 Z" fill="#D9534F" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <circle cx={0} cy={100} r={26} fill="#D9534F" stroke={INK} strokeWidth={8} />
      </g>
    </g>
  );
};

const S30: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Dark glow={[960, 560]} />
    <Wallet t={t} />
    <LightVeil id="walletveil" lights={[[960, 560, 520]]} o={0.3} />
  </g>
);

const S31: React.FC<ShotProps> = ({ t }) => {
  const x = 1500 - easeOut(seg(t, 6, 50)) * 900;
  const pip = walkPose(x + 160, t / 4.2, GY - 10, 1.15, { look: -0.7 }, -1);
  return (
    <g>
      <Courtyard t={t} dim={0.12} />
      <Bike x={x} y={GY - 78} s={1.1} spin={-t * 9} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.6} />
      <Sold x={960} y={380} t={t - 30} s={1.2} />
    </g>
  );
};

const S32: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Dark glow={[960, 560]} />
    <Console x={960} y={560} s={1.45} t={t} />
    <Sold x={1220} y={330} t={t - 18} s={1.5} />
    <LightVeil id="consoleveil" lights={[[960, 560, 560]]} o={0.28} />
  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26, S27, S28, S29, S30, S31, S32, S33,
};
