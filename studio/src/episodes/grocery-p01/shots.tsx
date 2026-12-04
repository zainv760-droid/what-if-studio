import React from 'react';
import {
  Hero, Pose, basePose, poseAt, faceAt, kf, clamp, easeOut, rnd, LOOKS, HEAD, walkPose,
  Grocery, GroceryAisle, GROCERY, stand, Schematic, SCH, SchLabel, CountUp, DrawOn,
  LightVeil, Glow, ShotProps, FONT,
} from '../../engine';

// Grocery full video, part 1: the courtyard proposal, the rejection, the challenge, and the day-five reward.
// Cast: Survivron (you, owner-locked yellow coat + crow) and Emma (crush look). Courtyard/classroom props are local to this part.

const HERO = LOOKS.survivron;
const EMMA = LOOKS.crush;
const GY = 900; // courtyard ground (feet line)

const P = (x: number, y: number, scale: number, extra: Partial<Pose> = {}): Pose => ({ ...basePose, x, y, scale, ...extra });
const groundY = (scale: number, squash = 0) => GY - 165 * scale * (1 - squash);
const close = (hx: number, hy: number, scale: number, extra: Partial<Pose> = {}): Pose => P(hx, hy - HEAD.y * scale, scale, extra);
const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a), 0, 1);

// ---------- local stage + props ----------

export const Courtyard: React.FC<{ t: number; dim?: number }> = ({ t, dim = 0 }) => {
  const INKC = '#1A1622';
  return (
    <g>
      <defs>
        <radialGradient id="cyVig" cx="0.5" cy="0.55" r="0.75"><stop offset="0.6" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#0B0A12" stopOpacity="0.35" /></radialGradient>
        <linearGradient id="cySky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#7E9C93" />
          <stop offset="1" stopColor="#B4C4A6" />
        </linearGradient>
        <linearGradient id="cyGround" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#6A675C" />
          <stop offset="1" stopColor="#47453F" />
        </linearGradient>
        <linearGradient id="cyWall" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#6E7966" />
          <stop offset="1" stopColor="#5B6555" />
        </linearGradient>
      </defs>
      <rect width={1920} height={1080} fill="url(#cySky)" />
      {/* far layer: clouds drifting, hills, rooftops */}
      {[[260, 120, 1], [820, 70, 0.7], [1380, 150, 0.9]].map(([x, y, sc], i) => (
        <g key={i} transform={`translate(${x + Math.sin(t / 40 + i) * 8} ${y}) scale(${sc})`} opacity={0.75}>
          <ellipse cx={0} cy={0} rx={110} ry={30} fill="#E9EEE6" />
          <ellipse cx={-55} cy={8} rx={60} ry={22} fill="#E9EEE6" />
          <ellipse cx={58} cy={8} rx={64} ry={23} fill="#E9EEE6" />
        </g>
      ))}
      <circle cx={1640} cy={150} r={54} fill="#E9C46A" opacity={0.9} />
      <path d="M 0 420 Q 300 330 640 400 Q 1000 320 1360 390 Q 1660 340 1920 400 L 1920 640 L 0 640 Z" fill="#8FA48C" opacity={0.7} />
      {[60, 150, 1780, 1850].map((x, i) => (
        <rect key={x} x={x} y={330 + (i % 2) * 30} width={64} height={190} fill="#7A8574" stroke={INKC} strokeWidth={3} opacity={0.7} />
      ))}
      {/* school building with a shaded right side, door steps and a flagpole */}
      <rect x={210} y={170} width={1500} height={470} fill="url(#cyWall)" stroke={INKC} strokeWidth={5} />
      <rect x={1560} y={170} width={150} height={470} fill="#3E463A" opacity={0.35} />
      <polygon points="180,170 960,84 1740,170" fill="#4A5244" stroke={INKC} strokeWidth={5} />
      <path d="M 220 190 L 960 108 L 1700 190" stroke="#8C9A84" strokeWidth={4} fill="none" opacity={0.5} />
      <rect x={880} y={50} width={160} height={36} rx={6} fill="#E9C46A" stroke={INKC} strokeWidth={4} />
      <text x={960} y={78} textAnchor="middle" fontFamily={FONT.ui} fontSize={24} fontWeight={800} letterSpacing={5} fill={INKC}>SCHOOL</text>
      {Array.from({ length: 8 }).map((_, i) => (
        <g key={i}>
          <rect x={300 + i * 170} y={250} width={104} height={128} fill={i % 3 === 1 ? '#D9C98E' : '#B9C9C2'} stroke={INKC} strokeWidth={4} />
          <rect x={300 + i * 170} y={430} width={104} height={128} fill="#A7B8AE" stroke={INKC} strokeWidth={4} />
          <path d={`M ${352 + i * 170} 250 L ${352 + i * 170} 378 M ${300 + i * 170} 314 L ${404 + i * 170} 314`} stroke={INKC} strokeWidth={3} opacity={0.55} />
          <rect x={294 + i * 170} y={378} width={116} height={12} fill="#8E9A86" stroke={INKC} strokeWidth={3} />
          <path d={`M ${306 + i * 170} 256 L ${340 + i * 170} 256 L ${306 + i * 170} 300 Z`} fill="#FFFFFF" opacity={0.18} />
        </g>
      ))}
      <rect x={880} y={500} width={160} height={140} fill="#3E463A" stroke={INKC} strokeWidth={5} />
      <path d="M 960 500 L 960 640" stroke={INKC} strokeWidth={4} />
      <circle cx={940} cy={580} r={6} fill="#E9C46A" />
      <circle cx={980} cy={580} r={6} fill="#E9C46A" />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={850 - i * 16} y={640 + i * 12} width={220 + i * 32} height={14} fill="#8E8A7E" stroke={INKC} strokeWidth={3} />
      ))}
      <path d="M 1580 640 L 1580 230" stroke="#6A6A6A" strokeWidth={8} />
      <path d={`M 1584 236 C 1630 ${226 + Math.sin(t / 8) * 6} 1660 ${250 + Math.cos(t / 9) * 6} 1700 ${240}  L 1700 290 C 1660 ${300 + Math.sin(t / 9) * 5} 1630 ${278} 1584 290 Z`} fill="#D9534F" stroke={INKC} strokeWidth={4} />
      {/* hedges in front of the wall */}
      {[0, 1, 2, 3, 4, 5, 6].map((i) => (
        <g key={i}>
          <rect x={230 + i * 150} y={606} width={130} height={46} rx={20} fill={i % 2 ? '#4E6B4F' : '#5D7D5E'} stroke={INKC} strokeWidth={4} />
          <path d={`M ${250 + i * 150} 622 q 14 -10 28 0 M ${300 + i * 150} 630 q 12 -9 26 0`} stroke="#33503A" strokeWidth={4} fill="none" strokeLinecap="round" />
        </g>
      ))}
      {/* pavement: gradient, seams, depth lines, wet patches, leaves */}
      <polygon points="0,640 1920,640 1920,1080 0,1080" fill="url(#cyGround)" />
      <polygon points="0,640 1920,640 1920,700 0,700" fill="#74715F" opacity={0.7} />
      {[760, 840, 920, 1000].map((y) => (
        <path key={y} d={`M 0 ${y} L 1920 ${y}`} stroke="#35332E" strokeWidth={3} opacity={0.55} />
      ))}
      {[240, 560, 880, 1200, 1520].map((x) => (
        <path key={x} d={`M ${x} 700 L ${x - 90} 1080`} stroke="#35332E" strokeWidth={3} opacity={0.4} />
      ))}
      <ellipse cx={1180} cy={960} rx={150} ry={20} fill="#8FA6B9" opacity={0.18} />
      <ellipse cx={420} cy={1010} rx={110} ry={14} fill="#8FA6B9" opacity={0.15} />
      {[[300, 980, 20], [900, 1040, -30], [1460, 990, 40], [1700, 1050, 10], [620, 930, -10]].map(([x, y, r], i) => (
        <path key={i} d="M 0 0 Q 10 -10 22 0 Q 10 8 0 0 Z" transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 2 ? '#B9823C' : '#9C6A32'} stroke={INKC} strokeWidth={2} />
      ))}
      {/* lamp posts, bench, bin, bike rack, trees */}
      {[400, 1500].map((x) => (
        <g key={x}>
          <path d={`M ${x} 900 L ${x} 520`} stroke="#2A2A32" strokeWidth={12} strokeLinecap="round" />
          <path d={`M ${x} 524 q 0 -26 38 -26`} stroke="#2A2A32" strokeWidth={10} fill="none" strokeLinecap="round" />
          <ellipse cx={x + 46} cy={506} rx={30} ry={14} fill="#F2D27A" stroke={INKC} strokeWidth={4} />
          <ellipse cx={x} cy={906} rx={34} ry={9} fill="#000" opacity={0.28} />
        </g>
      ))}
      <g>
        <rect x={250} y={812} width={260} height={22} rx={8} fill="#6A4E40" stroke={INKC} strokeWidth={4} />
        <path d="M 256 812 L 256 760 M 504 812 L 504 760" stroke="#4A352A" strokeWidth={8} />
        <rect x={252} y={764} width={256} height={16} rx={6} fill="#7A5A46" stroke={INKC} strokeWidth={4} />
        <rect x={270} y={834} width={22} height={62} fill="#4A352A" />
        <rect x={468} y={834} width={22} height={62} fill="#4A352A" />
        <ellipse cx={380} cy={902} rx={150} ry={10} fill="#000" opacity={0.25} />
      </g>
      <g>
        <rect x={1620} y={830} width={50} height={70} rx={8} fill="#4E6B4F" stroke={INKC} strokeWidth={4} />
        <rect x={1614} y={820} width={62} height={14} rx={6} fill="#3E5640" stroke={INKC} strokeWidth={4} />
        <ellipse cx={1645} cy={904} rx={40} ry={8} fill="#000" opacity={0.25} />
      </g>
      {[120, 1790].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={906} rx={90} ry={14} fill="#000" opacity={0.28} />
          <rect x={x - 14} y={560} width={28} height={340} fill="#4A352A" stroke={INKC} strokeWidth={4} />
          <path d={`M ${x - 4} 600 L ${x - 6} 880`} stroke="#35261E" strokeWidth={5} opacity={0.6} />
          <ellipse cx={x} cy={470} rx={130} ry={110} fill="#4E6B4F" stroke={INKC} strokeWidth={5} />
          <ellipse cx={x - 60} cy={520} rx={80} ry={64} fill="#5D7D5E" stroke={INKC} strokeWidth={4} />
          <ellipse cx={x + 62} cy={430} rx={60} ry={48} fill="#436548" stroke={INKC} strokeWidth={4} />
          <path d={`M ${x - 80} 450 q 30 -20 60 -6 M ${x + 10} 410 q 30 -14 54 6`} stroke="#2F5138" strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.7} />
        </g>
      ))}
      <LightVeil id="cyveil" lights={[[1640, 170, 420], [960, 820, 520]]} o={0.3} />
      <rect width={1920} height={1080} fill="url(#cyVig)" />
      {dim > 0 ? <rect width={1920} height={1080} fill="#14101E" opacity={dim} /> : null}
    </g>
  );
};

const Pigeon: React.FC<{ x: number; y: number; s?: number; fly?: number; t: number; seed?: number }> = ({ x, y, s = 1, fly = 0, t, seed = 1 }) => {
  const dir = seed <= 2 ? -1 : 1;
  const fx = x + fly * dir * (220 + seed * 20);
  const fy = y - fly * (430 + seed * 20) + Math.sin(t / 3 + seed) * 3 * fly;
  const flap = Math.sin(t / 2.2 + seed * 2) * 18 * fly;
  return (
    <g transform={`translate(${fx} ${fy}) scale(${s})`}>
      <path d={`M -8 -6 L -34 ${-16 - flap} L -26 4 Z`} fill="#7C8894" stroke="#1A1622" strokeWidth={3} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={30} ry={18} fill="#9AA8B0" stroke="#1A1622" strokeWidth={3.5} />
      <circle cx={26} cy={-12} r={11} fill="#8FA6B9" stroke="#1A1622" strokeWidth={3.5} />
      <path d="M 36 -12 L 48 -9 L 36 -6 Z" fill="#E8862A" stroke="#1A1622" strokeWidth={2.5} />
      <circle cx={29} cy={-14} r={2.4} fill="#1A1622" />
      <path d={`M -4 -4 L 18 ${-22 - flap} L 24 -2 Z`} fill="#6E7F8A" stroke="#1A1622" strokeWidth={3} strokeLinejoin="round" />
      {fly < 0.2 ? <path d="M -6 16 L -8 26 M 8 16 L 10 26" stroke="#E8862A" strokeWidth={3} strokeLinecap="round" /> : null}
    </g>
  );
};

const Pigeons: React.FC<{ t: number; fly?: number }> = ({ t, fly = 0 }) => (
  <g>
    <Pigeon x={520} y={884} s={0.9} fly={fly} t={t} seed={1} />
    <Pigeon x={600} y={912} s={0.75} fly={fly} t={t} seed={2} />
    <Pigeon x={1320} y={890} s={0.85} fly={fly} t={t} seed={3} />
    <Pigeon x={1400} y={912} s={0.7} fly={fly} t={t} seed={4} />
  </g>
);

const Flowers: React.FC<{ x: number; y: number; s?: number; t: number; shake?: number }> = ({ x, y, s = 1, t, shake = 1 }) => {
  const dx = Math.sin(t / 1.7) * 4 * shake;
  const dy = Math.cos(t / 2.3) * 3 * shake;
  const blooms: [number, number, string][] = [[-34, -52, '#D9534F'], [-8, -66, '#E9C46A'], [20, -56, '#F2C9D8'], [-22, -34, '#F6EFE3'], [8, -38, '#D9534F'], [30, -30, '#E9C46A']];
  return (
    <g transform={`translate(${x + dx} ${y + dy}) scale(${s})`}>
      <path d="M -18 54 L -30 -34 M 0 56 L -4 -48 M 18 54 L 24 -36" stroke="#4E7A4F" strokeWidth={6} strokeLinecap="round" />
      <path d="M -26 44 L 26 44 L 12 74 L -12 74 Z" fill="#E8D9A8" stroke="#1A1622" strokeWidth={4} strokeLinejoin="round" />
      {blooms.map(([cx, cy, c], i) => (
        <g key={i}>
          {[0, 72, 144, 216, 288].map((a) => (
            <circle key={a} cx={cx + Math.cos((a * Math.PI) / 180) * 11} cy={cy + Math.sin((a * Math.PI) / 180) * 11} r={10} fill={c} stroke="#1A1622" strokeWidth={2.5} />
          ))}
          <circle cx={cx} cy={cy} r={7} fill="#E8862A" stroke="#1A1622" strokeWidth={2.5} />
        </g>
      ))}
    </g>
  );
};

const HeartCrack: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const k = easeOut(seg(t, 8, 34));
  const pulse = 1 + Math.sin(t / 4) * 0.03 * (1 - k);
  return (
    <g transform={`translate(${x} ${y}) scale(${s * pulse})`}>
      <path d="M 0 92 C -118 8 -104 -78 -52 -92 C -24 -100 -6 -82 0 -58 C 6 -82 24 -100 52 -92 C 104 -78 118 8 0 92 Z" fill="#D9534F" stroke="#1A1622" strokeWidth={7} strokeLinejoin="round" />
      <path d="M -58 -70 C -78 -48 -76 -18 -58 4" fill="none" stroke="#F6EFE3" strokeWidth={8} strokeLinecap="round" opacity={0.45} />
      <DrawOn d="M 0 -56 L -10 -24 L 8 2 L -8 30 L 4 58 L 0 92" t={Math.max(0, t - 8)} dur={26} color="#1A1622" width={7} />
      {k > 0.75 ? <path d="M -4 30 L -34 44 M 4 58 L 30 70" stroke="#1A1622" strokeWidth={5} strokeLinecap="round" /> : null}
    </g>
  );
};

export const Mirror: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-12} y={118} width={24} height={120} rx={10} fill="#6A4E40" stroke="#1A1622" strokeWidth={5} />
    <ellipse cx={0} cy={0} rx={118} ry={150} fill="#B9C9C2" stroke="#1A1622" strokeWidth={8} />
    <ellipse cx={0} cy={0} rx={96} ry={128} fill="#DCE8EF" />
    <circle cx={0} cy={-18} r={58} fill="#FFF7E8" stroke="#1A1622" strokeWidth={6} />
    <path d="M -58 -34 Q 0 -84 58 -34 L 58 -58 Q 0 -96 -58 -58 Z" fill="#2A2A32" stroke="#1A1622" strokeWidth={5} strokeLinejoin="round" />
    <circle cx={-20} cy={-18} r={6} fill="#1A1622" />
    <circle cx={20} cy={-18} r={6} fill="#1A1622" />
    <path d="M -30 -38 L -12 -30 M 30 -38 L 12 -30" stroke="#1A1622" strokeWidth={5} strokeLinecap="round" />
    <path d="M -14 22 Q 0 12 14 22" fill="none" stroke="#1A1622" strokeWidth={5} strokeLinecap="round" />
    <path d="M -70 -92 L -28 -30 M -44 -108 L 8 -38" stroke="#FFFFFF" strokeWidth={10} strokeLinecap="round" opacity={0.5} />
    <path d="M 62 54 L 96 96" stroke="#1A1622" strokeWidth={4} opacity={0.35 + 0.3 * seg(t, 10, 30)} />
  </g>
);

const Notebook: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-210} y={-130} width={420} height={270} rx={16} fill="#F6EFE3" stroke="#1A1622" strokeWidth={6} />
    {[-70, -30, 10, 50, 90].map((yy) => (
      <path key={yy} d={`M -170 ${yy} L 170 ${yy}`} stroke="#B9C9C2" strokeWidth={4} />
    ))}
    <DrawOn d="M -150 -30 C -90 -52 -40 -8 10 -30 C 60 -52 110 -14 150 -30" t={Math.max(0, t - 6)} dur={24} color="#2A2A32" width={7} />
    <path d="M 150 92 L 226 30" stroke="#E9C46A" strokeWidth={16} strokeLinecap="round" />
    <path d="M 226 30 L 244 14 L 252 38 Z" fill="#1A1622" />
  </g>
);

const ClassBack: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#3A4048" />
    <rect x={260} y={140} width={1400} height={430} fill="#2F4638" stroke="#1A1622" strokeWidth={6} />
    <path d="M 340 250 L 760 250 M 340 330 L 640 330 M 1080 250 L 1500 250" stroke="#F6EFE3" strokeWidth={8} strokeLinecap="round" opacity={0.5} />
    <polygon points="0,650 1920,650 1920,1080 0,1080" fill="#2A282E" />
    {[0, 1].map((r) => (
      <g key={r}>
        {[0, 1, 2, 3].map((c) => {
          const x = 330 + c * 360 + r * 40;
          const y = 700 + r * 105;
          return (
            <g key={c}>
              <rect x={x - 120} y={y} width={240} height={34} rx={8} fill="#6A4E40" stroke="#1A1622" strokeWidth={4} />
              <rect x={x - 96} y={y + 34} width={20} height={54} fill="#4A352A" />
              <rect x={x + 76} y={y + 34} width={20} height={54} fill="#4A352A" />
            </g>
          );
        })}
      </g>
    ))}
    <Hero look={HERO} pose={{ ...P(720, 812, 0.98, { yaw: 0.55, look: 0.9, armL: { a: 24, b: 30 }, armR: { a: 24, b: 30 } }), ...faceAt(t, [[0, 'neutral'], [50, 'happy']]) }} rimId="rimSoft" shadow={0.4} />
    {/* Emma from behind: hair, shoulders, and her desk in front of her */}
    <g transform="translate(1180 600)">
      <path d="M -118 190 C -132 30 -92 -140 0 -158 C 92 -140 132 30 118 190 C 70 214 -70 214 -118 190 Z" fill="#3A2A22" stroke="#1A1622" strokeWidth={7} />
      <path d="M -70 -112 C -30 -138 30 -138 70 -112" fill="none" stroke="#5A4030" strokeWidth={9} strokeLinecap="round" opacity={0.7} />
      <path d="M -132 190 L 132 190 L 150 252 L -150 252 Z" fill="#7A3A4E" stroke="#1A1622" strokeWidth={6} strokeLinejoin="round" />
    </g>
    <g>
      <rect x={600} y={806} width={240} height={34} rx={8} fill="#6A4E40" stroke="#1A1622" strokeWidth={4} />
      <rect x={624} y={840} width={20} height={54} fill="#4A352A" />
      <rect x={796} y={840} width={20} height={54} fill="#4A352A" />
      <rect x={1040} y={806} width={280} height={34} rx={8} fill="#6A4E40" stroke="#1A1622" strokeWidth={4} />
      <rect x={1068} y={840} width={20} height={54} fill="#4A352A" />
      <rect x={1272} y={840} width={20} height={54} fill="#4A352A" />
    </g>
    <LightVeil id="classveil" lights={[[960, 320, 520], [1180, 620, 360]]} o={0.3} />
  </g>
);

export const Storefront: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-330} y={-210} width={660} height={420} rx={18} fill="#2B2F3A" stroke="#1A1622" strokeWidth={7} />
    <rect x={-260} y={-176} width={520} height={74} rx={10} fill="#E9C46A" stroke="#1A1622" strokeWidth={5} />
    <text x={0} y={-126} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={4} fill="#1A1622">FAIRMART</text>
    {[-70, 20, 110].map((yy, r) => (
      <g key={r}>
        <rect x={-280} y={yy} width={560} height={16} fill="#6A4E40" />
        {Array.from({ length: 9 }).map((_, i) => (
          <rect key={i} x={-260 + i * 60} y={yy - 44} width={38} height={44} rx={5} fill={['#D9534F', '#9FB49A', '#E9C46A', '#8FA6B9'][Math.floor(rnd(r * 9 + i, 3) * 4)]} stroke="#1A1622" strokeWidth={3} />
        ))}
      </g>
    ))}

  </g>
);

const Calendar30: React.FC<{ t: number }> = ({ t }) => (
  <g>
    <Schematic t={t} id="cal" />
    <g transform="translate(960 540)">
      <rect x={-430} y={-300} width={860} height={600} rx={24} fill="#F6EFE3" stroke={"#1A1622"} strokeWidth={6} />
      <rect x={-430} y={-300} width={860} height={92} rx={24} fill="#D9534F" stroke={"#1A1622"} strokeWidth={6} />
      <text x={0} y={-238} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={4} fill="#F6EFE3">30 DAYS</text>
      {Array.from({ length: 30 }).map((_, i) => {
        const c = i % 6;
        const r = Math.floor(i / 6);
        const on = seg(t, 4 + i * 0.7, 10 + i * 0.7);
        return (
          <g key={i}>
            <rect x={-360 + c * 122} y={-160 + r * 82} width={96} height={62} rx={10} fill={on > 0.5 ? '#E9C46A' : '#FFFFFF'} stroke={"#1A1622"} strokeWidth={4} />
            <text x={-312 + c * 122} y={-118 + r * 82} textAnchor="middle" fontFamily={FONT.ui} fontSize={28} fontWeight={700} fill={"#1A1622"}>{i + 1}</text>
          </g>
        );
      })}
    </g>
    <CountUp t={Math.max(0, t - 4)} dur={26} to={30} x={1560} y={250} size={92} />
    <SchLabel x={1560} y={310} t={t} text="DAYS" size={30} />
  </g>
);

const RewardCard: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => {
  const k = easeOut(seg(t, 6, 24));
  return (
    <g transform={`translate(${x} ${y + (1 - k) * 30}) scale(${s * (0.92 + 0.08 * k)})`} opacity={k}>
      <rect x={-250} y={-170} width={500} height={340} rx={26} fill="#F6EFE3" stroke="#1A1622" strokeWidth={7} />
      <rect x={-250} y={-170} width={500} height={86} rx={26} fill="#E9C46A" stroke="#1A1622" strokeWidth={7} />
      <text x={0} y={-112} textAnchor="middle" fontFamily={FONT.ui} fontSize={48} fontWeight={800} letterSpacing={3} fill="#1A1622">DAY 5</text>
      <circle cx={-120} cy={40} r={72} fill="#FFFFFF" stroke="#1A1622" strokeWidth={6} />
      <path d="M -120 40 L -120 -8 M -120 40 L -84 58" stroke="#1A1622" strokeWidth={7} strokeLinecap="round" />
      <circle cx={-120} cy={40} r={8} fill="#D9534F" />
      <text x={86} y={28} textAnchor="middle" fontFamily={FONT.ui} fontSize={54} fontWeight={800} fill="#1A1622">1 HOUR</text>
      <text x={86} y={78} textAnchor="middle" fontFamily={FONT.ui} fontSize={30} fontWeight={700} fill="#6A4E40">JUST US</text>
    </g>
  );
};

const CatMouse: React.FC<{ t: number }> = ({ t }) => (
  <g opacity={0.82}>
    <path d="M 1060 260 C 1140 190 1260 200 1320 280 C 1360 350 1310 430 1230 440 L 1350 510 L 1190 480 C 1090 450 1030 350 1060 260 Z" fill="#1A1622" />
    <path d="M 1090 246 L 1062 176 L 1140 218 M 1260 240 L 1304 176 L 1320 262" fill="#1A1622" />
    <circle cx={1150} cy={318} r={10} fill="#E9C46A" />
    <circle cx={1236} cy={318} r={10} fill="#E9C46A" />
    <path d="M 560 820 C 600 790 660 790 690 820 C 660 846 600 846 560 820 Z" fill="#1A1622" />
    <circle cx={586} cy={806} r={16} fill="#1A1622" />
    <circle cx={664} cy={806} r={16} fill="#1A1622" />
    <path d="M 690 820 C 740 810 770 830 800 816" fill="none" stroke="#1A1622" strokeWidth={7} strokeLinecap="round" />
  </g>
);

// ---------- shots ----------

const S1: React.FC<ShotProps> = ({ t }) => {
  const pip = poseAt(t, [
    { f: 0, p: P(700, groundY(1.12), 1.12, { yaw: 0.65, look: 0.9, armR: { a: 62, b: 10 }, handR: 'open', sway: 3 }) },
    { f: 30, p: { armR: { a: 68, b: 6 }, headTilt: -3 } },
  ]);
  const emma = P(1180, groundY(1.12), 1.12, { yaw: -0.55, look: -0.8, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } });
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={EMMA} pose={{ ...emma, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.7} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.7} />
      <Flowers x={900} y={690} s={1.05} t={t} />
      <Pigeons t={t} />
    </g>
  );
};

const S2: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.18} />
    <path d="M 420 760 C 600 700 720 650 820 610" fill="none" stroke="#2A2A32" strokeWidth={54} strokeLinecap="round" />
    <path d="M 420 760 C 600 700 720 650 820 610" fill="none" stroke="#FFB46A" strokeWidth={5} strokeLinecap="round" opacity={0.55} />
    <circle cx={840} cy={604} r={34} fill="#FFF7E8" stroke="#1A1622" strokeWidth={6} />
    <Flowers x={980} y={560} s={2.4} t={t} shake={1.6} />

  </g>
);

const S3: React.FC<ShotProps> = ({ t }) => {
  const squash = 0.1;
  const pip = poseAt(t, [
    { f: 0, p: P(720, groundY(1.3, squash), 1.3, { squash, yaw: 0.7, look: 0.95, armR: { a: 78, b: 4 }, handR: 'open', legL: { a: -10, b: 18 }, legR: { a: 14, b: 0 }, headTilt: -4 }) },
    { f: 34, p: { armR: { a: 84, b: 0 }, headTilt: -7 } },
  ]);
  const emma = P(1210, groundY(1.38), 1.38, { yaw: -0.6, look: -0.85, armL: { a: 28, b: 30 }, armR: { a: 28, b: 30 } });
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={EMMA} pose={{ ...emma, ...faceAt(t, [[0, 'neutral'], [40, 'worried']]) }} rimId="rimSoft" shadow={0.7} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried'], [34, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
      <Flowers x={980} y={610} s={1.35} t={t} />
      <Pigeons t={t} />
    </g>
  );
};

const S4: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.12} />
    <Hero look={EMMA} pose={{ ...close(960, 470, 3.1, { yaw: -0.12, look: -0.35, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 0], [18, 2]]) }), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0} />
    <Pigeon x={560} y={900} s={0.8} t={t} seed={5} />
    <Pigeon x={1360} y={906} s={0.75} t={t} seed={6} />
  </g>
);

const S5: React.FC<ShotProps> = ({ t }) => {
  const pip = P(620, groundY(1.0), 1.0, { yaw: 0.8, look: 0.95, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } });
  const emma = P(1280, groundY(1.0), 1.0, { yaw: -0.25, look: -0.2, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } });
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={EMMA} pose={{ ...emma, ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.6} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'neutral'], [34, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
      <g transform={`translate(960 ${330 + Math.sin(t / 6) * 4})`}>
        <rect x={-150} y={-54} width={300} height={108} rx={16} fill="#F6EFE3" stroke="#1A1622" strokeWidth={6} />
        <text x={0} y={16} textAnchor="middle" fontFamily={FONT.ui} fontSize={48} fontWeight={800} letterSpacing={3} fill="#1A1622">2 YEARS</text>
      </g>
    </g>
  );
};

const S6: React.FC<ShotProps> = ({ t }) => <ClassBack t={t} />;

const S7: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#2A282E" />
    <rect x={240} y={760} width={1440} height={90} rx={18} fill="#6A4E40" stroke="#1A1622" strokeWidth={6} />
    <Notebook x={900} y={520} s={1.25} t={t} />
    <Hero look={HERO} pose={{ ...close(1450, 420, 2.2, { yaw: -0.35, look: -0.7, armL: { a: 30, b: 36 }, armR: { a: 44, b: 44 }, headTilt: kf(t, [[0, 0], [24, -4], [48, 2]]) }), ...faceAt(t, [[0, 'neutral'], [36, 'happy']]) }} rimId="rimSoft" shadow={0} />
    <LightVeil id="noteveil" lights={[[900, 500, 420], [1450, 420, 300]]} o={0.3} />
  </g>
);

const S8: React.FC<ShotProps> = ({ t }) => {
  const emma = poseAt(t, [
    { f: 0, p: P(1120, groundY(1.55), 1.55, { yaw: -0.45, look: -0.7, armL: { a: 24, b: 20 }, armR: { a: 24, b: 20 }, headTilt: 0 }) },
    { f: 24, p: { headTilt: -8, tilt: -3, armL: { a: 44, b: 28 }, armR: { a: 44, b: 28 } } },
    { f: 52, p: { headTilt: 5, tilt: 2 } },
  ]);
  const pip = P(620, groundY(1.25), 1.25, { yaw: 0.65, look: 0.9, armL: { a: 16, b: -6 }, armR: { a: 16, b: -6 } });
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'happy'], [18, 'shock']]) }} rimId="rimSoft" shadow={0.6} />
      <Hero look={EMMA} pose={{ ...emma, ...faceAt(t, [[0, 'neutral'], [10, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
      <Flowers x={760} y={760} s={0.8} t={t} shake={0.4} />
    </g>
  );
};

const S9: React.FC<ShotProps> = ({ t }) => {
  const fly = easeOut(seg(t, 6, 34));
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={HERO} pose={{ ...P(620, groundY(1.05), 1.05, { yaw: 0.6, look: 0.7, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'shock']]) }} rimId="rimSoft" shadow={0.6} />
      <Hero look={EMMA} pose={{ ...P(1240, groundY(1.05), 1.05, { yaw: -0.5, look: -0.7, armL: { a: 38, b: 24 }, armR: { a: 38, b: 24 }, headTilt: -6 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
      <Pigeons t={t} fly={fly} />
    </g>
  );
};

const S10: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.1} />
    <Hero look={HERO} pose={{ ...close(430, 650, 2.0, { yaw: 0.65, look: 0.9 }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0} />
    <Hero look={EMMA} pose={{ ...close(1120, 460, 3.0, { yaw: -0.18, look: -0.55, armR: { a: 58, b: 8 }, handR: 'point', headTilt: kf(t, [[0, 0], [24, -3]]) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0} />
  </g>
);

const S11: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.22} />
    <Mirror x={960} y={500} s={1.55} t={t} />
    <path d="M 1240 760 C 1160 700 1080 660 1010 640" fill="none" stroke="#7A3A4E" strokeWidth={48} strokeLinecap="round" />
    <circle cx={1000} cy={636} r={30} fill="#FFF7E8" stroke="#1A1622" strokeWidth={6} />

  </g>
);

const S12: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.14} />
    <Hero look={HERO} pose={{ ...close(420, 660, 1.9, { yaw: 0.6, look: 0.8 }), ...faceAt(t, [[0, 'shock']]) }} rimId="rimSoft" shadow={0} />
    <Hero look={EMMA} pose={{ ...close(1120, 460, 3.05, { yaw: -0.1, look: -0.4, armL: { a: 34, b: 54 }, armR: { a: 34, b: 54 }, headTilt: kf(t, [[0, 0], [16, -4], [32, 2]]) }), ...faceAt(t, [[0, 'suspicious']]) }} rimId="rimSoft" shadow={0} />
  </g>
);

const S13: React.FC<ShotProps> = ({ t }) => (
  <g>
    <rect width={1920} height={1080} fill="#241E2E" />
    <circle cx={960} cy={500} r={360} fill="url(#kitBloom)" opacity={0.08} />
    <HeartCrack x={960} y={500} s={2.2} t={t} />
    <Hero look={HERO} pose={{ ...P(960, 930, 0.85, { yaw: 0, look: 0, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: 6 }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.5} />
    <LightVeil id="heartveil" lights={[[960, 470, 420]]} o={0.28} />
  </g>
);

const S14: React.FC<ShotProps> = ({ t }) => {
  const x = 820 - easeOut(seg(t, 16, 78)) * 330;
  const pip = walkPose(x, t / 5, GY, 1.35, { yaw: -0.75, look: -0.4, headTilt: 5 }, -1);
  return (
    <g>
      <Courtyard t={t} dim={0.08} />
      <Hero look={EMMA} pose={{ ...P(1260, groundY(1.2), 1.2, { yaw: -0.55, look: -0.8, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'neutral'], [62, 'worried']]) }} rimId="rimSoft" shadow={0.6} />
      <Flowers x={900} y={880} s={0.65} t={t} shake={0.2} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.7} />
    </g>
  );
};

const S15: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} />
    <Hero look={HERO} pose={{ ...close(470, 620, 2.1, { yaw: -0.75, look: -0.5 }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0} />
    <Hero look={EMMA} pose={{ ...close(1130, 460, 3.0, { yaw: -0.2, look: -0.6, armR: { a: 86, b: 6 }, handR: 'open', headTilt: -3 }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0} />
  </g>
);

const S16: React.FC<ShotProps> = ({ t }) => {
  const pip = poseAt(t, [
    { f: 0, p: P(700, groundY(1.45), 1.45, { yaw: -0.85, look: -0.5, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }) },
    { f: 20, p: { yaw: 0.55, look: 0.85, headTilt: -3 } },
  ]);
  return (
    <g>
      <Courtyard t={t} />
      <Hero look={EMMA} pose={{ ...P(1220, groundY(1.3), 1.3, { yaw: -0.55, look: -0.8, armR: { a: 70, b: 4 }, handR: 'open' }), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.6} />
      <Hero look={HERO} pose={{ ...pip, ...faceAt(t, [[0, 'worried'], [18, 'shock']]) }} rimId="rimSoft" shadow={0.7} />
    </g>
  );
};

const S17: React.FC<ShotProps> = ({ t }) => {
  const s = 2.75 + easeOut(seg(t, 0, 110)) * 0.35;
  return (
    <g>
      <Courtyard t={t} dim={0.06} />

      <Hero look={HERO} pose={{ ...close(960, 470, s, { yaw: 0.18, look: 0.55, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 }, headTilt: kf(t, [[0, 3], [50, -2], [100, -4]]) }), ...faceAt(t, [[0, 'worried'], [46, 'happy'], [92, 'worried']]) }} rimId="rimSoft" shadow={0} />
    </g>
  );
};

const S18: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.12} />
    <CatMouse t={t} />
    <Hero look={HERO} pose={{ ...P(620, groundY(1.25), 1.25, { yaw: 0.65, look: 0.9, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0.6} />
    <Hero look={EMMA} pose={{ ...P(1220, groundY(1.45), 1.45, { yaw: -0.5, look: -0.75, armL: { a: 20, b: 16 }, armR: { a: 20, b: 16 }, headTilt: -4 }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
  </g>
);

const S19: React.FC<ShotProps> = ({ t }) => {
  const k = easeOut(seg(t, 8, 30));
  return (
    <g>
      <Courtyard t={t} dim={0.1} />
      <g opacity={k} transform={`translate(0 ${(1 - k) * 40})`}>
        <Storefront x={1280} y={430} s={0.92} t={t} />
      </g>
      <Hero look={HERO} pose={{ ...P(560, groundY(1.3), 1.3, { yaw: 0.7, look: 0.9, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'neutral'], [22, 'shock']]) }} rimId="rimSoft" shadow={0.6} />
      <Hero look={EMMA} pose={{ ...P(900, groundY(1.45), 1.45, { yaw: 0.35, look: 0.65, armR: { a: 82, b: 0 }, handR: 'point', headTilt: -3 }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
    </g>
  );
};

const S20: React.FC<ShotProps> = ({ t }) => {
  const pip = stand(GROCERY, 0.42, 0.55);
  const emma = stand(GROCERY, 0.7, 0.55);
  return (
    <g>
      <Grocery t={t} id="g20" />
      <GroceryAisle u={[0.1, 0.6]} front={0.5} />
      <Hero look={HERO} pose={{ ...basePose, ...pip, yaw: 0.35, look: 0.6, ...faceAt(t, [[0, 'shock']]) }} rimId="rimSoft" shadow={0} />
      <Hero look={EMMA} pose={{ ...basePose, ...emma, yaw: -0.3, look: -0.6, armR: { a: 72, b: 0 }, handR: 'point', ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0} />
    </g>
  );
};

const S21: React.FC<ShotProps> = ({ t }) => {
  const s = 1 + easeOut(seg(t, 0, 52)) * 0.07;
  const pip = stand(GROCERY, 0.74, 0.55);
  return (
    <g transform={`translate(960 560) scale(${s}) translate(-960 -560)`}>
      <Grocery t={t} id="g21" veil={0.34} />
      <GroceryAisle u={[0.04, 0.96]} front={0.5} />
      <Hero look={HERO} pose={{ ...basePose, ...pip, yaw: -0.35, facing: -1, look: -0.5, armL: { a: 64, b: 10 }, handL: 'open', armR: { a: 14, b: -6 }, ...faceAt(t, [[0, 'worried']]) }} rimId="rimSoft" shadow={0} />
    </g>
  );
};

const S22: React.FC<ShotProps> = ({ t }) => <Calendar30 t={t} />;

const S23: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} />
    <Storefront x={1450} y={390} s={0.62} t={t} />
    <Hero look={HERO} pose={{ ...P(620, groundY(1.3), 1.3, { yaw: 0.65, look: 0.9, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'worried'], [36, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
    <Hero look={EMMA} pose={{ ...P(1050, groundY(1.45), 1.45, { yaw: -0.5, look: -0.75, armL: { a: 24, b: 18 }, armR: { a: 24, b: 18 }, headTilt: -3 }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
    <g transform="translate(1050 610)">
      <circle cx={0} cy={0} r={34} fill="none" stroke="#E9C46A" strokeWidth={10} />
      <path d="M 0 -48 L 22 -72 L 0 -86 L -22 -72 Z" fill="#B9C9C2" stroke="#1A1622" strokeWidth={4} strokeLinejoin="round" />
    </g>
  </g>
);

const S24: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.16} />
    <Hero look={EMMA} pose={{ ...close(1320, 520, 2.2, { yaw: -0.35, look: -0.6 }), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0} />
    <Hero look={HERO} pose={{ ...close(760, 470, 2.9, { yaw: 0.25, look: 0.55, headTilt: kf(t, [[0, 0], [30, 3], [60, 6]]) }), ...faceAt(t, [[0, 'happy'], [34, 'neutral'], [58, 'worried']]) }} rimId="rimSoft" shadow={0} />
    <g transform={`translate(500 830) rotate(${Math.sin(t / 5) * 4})`}>
      <circle cx={0} cy={0} r={54} fill="#F6EFE3" stroke="#1A1622" strokeWidth={6} />
      <path d="M 0 0 L 0 -34 M 0 0 L 24 12" stroke="#1A1622" strokeWidth={6} strokeLinecap="round" />
    </g>
  </g>
);

const S25: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} />
    <Hero look={HERO} pose={{ ...P(600, groundY(1.3), 1.3, { yaw: 0.65, look: 0.9, armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } }), ...faceAt(t, [[0, 'worried'], [44, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
    <Hero look={EMMA} pose={{ ...P(1040, groundY(1.45), 1.45, { yaw: -0.45, look: -0.7, armR: { a: 66, b: 8 }, handR: 'open', headTilt: -3 }), ...faceAt(t, [[0, 'smug'], [40, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
    <RewardCard x={1380} y={470} s={0.9} t={t} />
  </g>
);

const S26: React.FC<ShotProps> = ({ t }) => (
  <g>
    <Courtyard t={t} dim={0.08} />
    <Hero look={HERO} pose={{ ...P(560, groundY(0.95), 0.95, { yaw: 0.65, look: 0.9 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.5} />
    <Hero look={EMMA} pose={{ ...P(760, groundY(0.95), 0.95, { yaw: -0.45, look: -0.6 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.5} />
    <RewardCard x={1180} y={500} s={1.45} t={t} />

  </g>
);

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26,
};
