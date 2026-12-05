import React from 'react';
import {
  Hero, HEAD, poseAt, faceAt, kf, clamp, easeOut, rnd, walkPose, Schematic, SCH, Bedroom, BedDuvet,
  Grocery, GroceryAisle, ShotProps, FONT,
} from '../../engine';
import {
  P, groundY, close, seg, pop, ARMS, headOf, Cam, Pip, Vignette, StoreSoft, StoreWide, InsertStage,
  Shadow, Chip, ChapterCard, Pharmacy, SCALE, Cart, Apple, HERO, EMMA, DYLAN, KID, DOCTOR, INK, GOLD, RED, CREAM, GY,
} from '../grocery-common';
import { Courtyard, Storefront } from '../grocery-p01/shots';
import { sitBase, Morning } from '../wake-p01/shots';

// Grocery full video, part 5: "He's in love." the scale says 168, tight jeans and the dryer, chapter Four (the first
// reward), day five: Emma in a pale lemon jacket and sunglasses, one hour, the cart race, the ice cream sandwich in
// the freezer aisle, the guy stocking shelves ("Bro, it's working"), Emma measuring his belly with her eyes.
// Belly k: 0.66 at 168 lb, 0.7 from day five on. Emma's jacket is pale lemon, never the hero's mustard.

const K = 0.7;
export const LEMON = { ...EMMA, jacket: '#F4EBA4', jacketShade: '#D8CC78', accent: '#FFFFFF' };
const MOM = { ...DOCTOR, jacket: '#8E7AB5', jacketShade: '#6E5C95', accent: CREAM, hair: '#4A3426' };
export const STOCK = { ...DYLAN, skin: '#E8C9A6', skinShade: '#D2AF8A', hand: '#E8C9A6', jacket: '#3F8A5E', jacketShade: '#2F6A47', accent: '#F2B33D', hair: '#6A4A2A' };
const EM_ARMS = { armL: { a: 14, b: -6 }, armR: { a: 14, b: -6 } };

// ---------- props ----------

export const Heart: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number }> = ({ x, y, s = 1, c = '#E98AA8', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M 0 -30 C 30 -70 80 -40 60 0 C 50 24 20 46 0 66 C -20 46 -50 24 -60 0 C -80 -40 -30 -70 0 -30 Z" fill={c} stroke={INK} strokeWidth={6} strokeLinejoin="round" transform="scale(0.8)" />
    <path d="M -34 -34 Q -52 -30 -50 -8" stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5} />
  </g>
);

export const Star4: React.FC<{ x: number; y: number; r: number; o?: number; c?: string }> = ({ x, y, r, o = 1, c = '#FFFFFF' }) => (
  <path d={`M ${x} ${y - r} Q ${x + r * 0.16} ${y - r * 0.16} ${x + r} ${y} Q ${x + r * 0.16} ${y + r * 0.16} ${x} ${y + r} Q ${x - r * 0.16} ${y + r * 0.16} ${x - r} ${y} Q ${x - r * 0.16} ${y - r * 0.16} ${x} ${y - r} Z`} fill={c} opacity={o} />
);

const Jeans: React.FC<{ x: number; y: number; s?: number; strain?: number; rot?: number }> = ({ x, y, s = 1, strain = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={300} ry={26} fill="#000" opacity={0.34} />
    <path d="M -230 -150 L 230 -150 L 250 230 L 80 240 L 0 20 L -80 240 L -250 230 Z" fill="#3E5F94" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 0 20 L 80 240 L 250 230 L 230 -150 L 40 -150 Z" fill="#000" opacity={0.14} />
    <rect x={-236} y={-176} width={472} height={46} rx={8} fill="#4A70A8" stroke={INK} strokeWidth={8} />
    {[-200, -120, -40, 40, 120, 200].map((a) => <rect key={a} x={a - 8} y={-182} width={16} height={58} rx={4} fill="#34507C" stroke={INK} strokeWidth={3} />)}
    {/* zipper and button, the button pulled tight */}
    <path d="M 0 -130 L 0 20" stroke="#C9D0D6" strokeWidth={9} strokeDasharray="10 8" />
    <g transform={`translate(${strain * 4} -152)`}>
      <circle cx={0} cy={0} r={22} fill="#C9A24A" stroke={INK} strokeWidth={6} />
      <circle cx={0} cy={0} r={9} fill="none" stroke={INK} strokeWidth={4} opacity={0.6} />
    </g>
    {/* strain wrinkles fanning from the button */}
    {[-1, 1].map((d) => [0, 1, 2].map((i) => (
      <path key={`${d}${i}`} d={`M ${d * 30} ${-150 + i * 18} Q ${d * (90 + i * 30)} ${-140 + i * 20} ${d * (150 + i * 36)} ${-120 + i * 26}`} stroke={INK} strokeWidth={4} fill="none" opacity={0.35 * strain} strokeLinecap="round" />
    )))}
    <path d="M -190 -100 L -170 190" stroke="#FFFFFF" strokeWidth={8} opacity={0.14} strokeLinecap="round" />
  </g>
);

const Dryer: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={330} ry={24} fill="#000" opacity={0.36} />
    <rect x={-300} y={-640} width={600} height={640} rx={24} fill="#D9DEE4" stroke={INK} strokeWidth={9} />
    <rect x={-300} y={-640} width={600} height={110} rx={24} fill="#B8C0CA" stroke={INK} strokeWidth={9} />
    <text x={-180} y={-562} textAnchor="middle" fontFamily={FONT.ui} fontSize={52} fontWeight={800} letterSpacing={5} fill={INK}>DRYER</text>
    <circle cx={120} cy={-584} r={28} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
    <path d="M 120 -584 L 134 -604" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    <circle cx={210} cy={-584} r={14} fill="#D9534F" stroke={INK} strokeWidth={5} />
    <circle cx={0} cy={-290} r={210} fill="#8A929C" stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={-290} r={172} fill="#1E2430" stroke={INK} strokeWidth={8} />
    <g transform={`translate(0 -290) rotate(${t * 9})`}>
      <path d="M -110 -40 L 20 -120 L 90 -30 L 30 90 L -80 60 Z" fill="#3E5F94" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      <path d="M 20 -120 L 90 -30 L 70 0 L -20 -60 Z" fill="#4A70A8" stroke={INK} strokeWidth={4} />
      <circle cx={-20} cy={-10} r={10} fill="#C9A24A" stroke={INK} strokeWidth={4} />
    </g>
    <path d="M -120 -380 A 150 150 0 0 1 -30 -450" stroke="#FFFFFF" strokeWidth={12} fill="none" strokeLinecap="round" opacity={0.3} />
    <rect x={-210} y={-52} width={420} height={30} rx={10} fill="#9AA2AC" stroke={INK} strokeWidth={5} />
  </g>
);

const Alarm: React.FC<{ x: number; y: number; s?: number; t: number; time?: string }> = ({ x, y, s = 1, t, time = '06:58' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={250} ry={22} fill="#000" opacity={0.36} />
    <path d="M -150 -30 L -190 6 M 150 -30 L 190 6" stroke={INK} strokeWidth={22} strokeLinecap="round" />
    <path d="M -190 -270 Q -120 -330 -60 -280 L -140 -220 Z M 190 -270 Q 120 -330 60 -280 L 140 -220 Z" fill="#D9534F" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={-150} r={190} fill="#E7B9A0" stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={-150} r={150} fill="#1E2430" stroke={INK} strokeWidth={8} />
    <text x={0} y={-120} textAnchor="middle" fontFamily={FONT.ui} fontSize={104} fontWeight={800} letterSpacing={4} fill="#8FF0B0">{time}</text>
    <path d="M 0 -330 L 0 -310 M -40 -340 L 40 -340" stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <path d="M -130 -250 A 120 120 0 0 1 -30 -300" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.32} />
  </g>
);

export const CerealBox: React.FC<{ x: number; y: number; s?: number; c?: string; rot?: number }> = ({ x, y, s = 1, c = '#D9534F', rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={80} ry={10} fill="#000" opacity={0.3} />
    <rect x={-64} y={-230} width={128} height={230} rx={6} fill={c} stroke={INK} strokeWidth={6} />
    <path d="M 30 -230 L 64 -230 L 64 0 L 30 0 Z" fill="#000" opacity={0.18} />
    <circle cx={-4} cy={-130} r={40} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
    <path d="M -24 -130 a 20 20 0 0 1 40 0 M -18 -112 q 14 8 28 0" stroke={c} strokeWidth={6} fill="none" strokeLinecap="round" />
    <rect x={-54} y={-208} width={84} height={26} rx={4} fill="#F6EFE3" stroke={INK} strokeWidth={4} />
    <path d="M -44 -30 H 40" stroke="#FFFFFF" strokeWidth={5} opacity={0.5} strokeLinecap="round" />
  </g>
);

export const IceSandwich: React.FC<{ x: number; y: number; s?: number; split?: number; rot?: number }> = ({ x, y, s = 1, split = 0, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <ellipse cx={0} cy={90} rx={170} ry={14} fill="#000" opacity={0.26} />
    <g transform={`translate(${-split * 70} ${split * 14}) rotate(${-split * 8})`}>
      <rect x={-130} y={-36} width={130} height={76} rx={10} fill="#3A2A22" stroke={INK} strokeWidth={6} />
      <rect x={-130} y={-24} width={130} height={22} fill="#F6EFE3" opacity={1} />
      {[-110, -80, -50, -20].map((a) => <circle key={a} cx={a} cy={-12} r={4} fill="#3A2A22" />)}
    </g>
    <g transform={`translate(${split * 70} ${split * -8}) rotate(${split * 8})`}>
      <rect x={0} y={-36} width={130} height={76} rx={10} fill="#3A2A22" stroke={INK} strokeWidth={6} />
      <rect x={0} y={-24} width={130} height={22} fill="#F6EFE3" />
      {[20, 50, 80, 110].map((a) => <circle key={a} cx={a} cy={-12} r={4} fill="#3A2A22" />)}
    </g>
    {split > 0.3 ? <path d={`M -6 -24 Q 0 ${10 + split * 20} 6 -24`} stroke="#F6EFE3" strokeWidth={10} fill="none" strokeLinecap="round" /> : null}
    <rect x={-120} y={-30} width={90} height={8} rx={4} fill="#FFFFFF" opacity={0.18} />
  </g>
);

const RiceSack: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={6} rx={230} ry={20} fill="#000" opacity={0.34} />
    <path d="M -190 0 Q -210 -200 -170 -380 Q 0 -420 170 -380 Q 210 -200 190 0 Z" fill="#E8DCC0" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 60 -400 Q 170 -380 190 0 L 70 0 Q 110 -200 60 -400 Z" fill="#000" opacity={0.12} />
    <path d="M -150 -360 Q 0 -330 150 -360 L 150 -340 Q 0 -310 -150 -340 Z" fill="#C9B890" stroke={INK} strokeWidth={5} />
    <rect x={-120} y={-290} width={240} height={150} rx={14} fill="#F6EFE3" stroke={INK} strokeWidth={6} />
    <text y={-216} textAnchor="middle" fontFamily={FONT.ui} fontSize={78} fontWeight={800} letterSpacing={5} fill="#2E5A34">RICE</text>
    <text y={-158} textAnchor="middle" fontFamily={FONT.ui} fontSize={40} fontWeight={800} letterSpacing={4} fill={INK}>50 LB</text>
    <path d="M -150 -100 Q -130 -60 -140 -20" stroke="#FFFFFF" strokeWidth={8} fill="none" opacity={0.3} strokeLinecap="round" />
  </g>
);

/** The mustard coat belly seen huge: the base of the belly inserts. */
export const BellyBig: React.FC<{ x: number; y: number; s?: number; crumbs?: number }> = ({ x, y, s = 1, crumbs = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={420} rx={640} ry={30} fill="#000" opacity={0.3} />
    <ellipse cx={0} cy={140} rx={620} ry={420} fill={HERO.jacket} stroke={INK} strokeWidth={12} />
    <path d="M -520 260 Q 0 520 520 260" stroke={HERO.jacketShade} strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.7} />
    <ellipse cx={-220} cy={-30} rx={170} ry={90} fill="#FFFFFF" opacity={0.12} />
    <path d="M 0 80 l 0 36" stroke={INK} strokeWidth={10} strokeLinecap="round" opacity={0.55} />
    {Array.from({ length: Math.round(crumbs) }).map((_, i) => (
      <circle key={i} cx={-380 + rnd(21, i) * 760} cy={-80 + rnd(22, i) * 420} r={5 + rnd(23, i) * 9} fill={['#E8B86A', '#C98A3E', '#F2D9A0'][i % 3]} stroke={INK} strokeWidth={2.5} />
    ))}
  </g>
);

const Croissant: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -120 20 Q -150 -50 -80 -70 Q -30 -110 20 -80 Q 90 -90 124 -30 Q 150 24 100 40 Q 40 20 -10 30 Q -70 50 -120 20 Z" fill="#D9A04E" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -70 -62 Q -50 -20 -70 20 M -10 -80 Q 10 -30 -10 28 M 56 -72 Q 70 -20 56 30" stroke="#A8702E" strokeWidth={6} fill="none" strokeLinecap="round" />
    <path d="M -90 -40 Q -60 -66 -20 -66" stroke="#FFFFFF" strokeWidth={6} fill="none" opacity={0.4} strokeLinecap="round" />
  </g>
);

export const Stopwatch: React.FC<{ x: number; y: number; s?: number; text: string; run?: number }> = ({ x, y, s = 1, text, run = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={250} rx={250} ry={20} fill="#000" opacity={0.34} />
    <rect x={-26} y={-250} width={52} height={50} rx={8} fill="#8A929C" stroke={INK} strokeWidth={7} />
    <rect x={-52} y={-272} width={104} height={30} rx={10} fill="#B8C0CA" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={0} r={230} fill="#C9D0D6" stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={0} r={190} fill="#1E2430" stroke={INK} strokeWidth={8} />
    <text y={22} textAnchor="middle" fontFamily={FONT.ui} fontSize={116} fontWeight={800} letterSpacing={4} fill="#8FF0B0">{text}</text>
    <text y={-76} textAnchor="middle" fontFamily={FONT.ui} fontSize={34} fontWeight={800} letterSpacing={6} fill={GOLD}>ONE HOUR</text>
    <path d={`M 0 -190 A 190 190 0 ${run > 0.5 ? 1 : 0} 1 ${Math.sin(run * Math.PI * 2) * 190} ${-Math.cos(run * Math.PI * 2) * 190}`} stroke="#D9534F" strokeWidth={10} fill="none" strokeLinecap="round" opacity={run > 0 ? 1 : 0} />
    <path d="M -130 -110 A 170 170 0 0 1 -40 -176" stroke="#FFFFFF" strokeWidth={10} fill="none" strokeLinecap="round" opacity={0.3} />
    <circle cx={150} cy={-160} r={26} fill="#D9534F" stroke={INK} strokeWidth={6} />
  </g>
);

/** Soft blurred bedroom behind close-ups. */
const BedSoft: React.FC<{ t: number; id: string; z?: number; x?: number; y?: number }> = ({ t, id, z = 1.8, x = 820, y = 560 }) => (
  <g>
    <g style={{ filter: 'blur(9px)' }}>
      <Cam x={x} y={y} z={z}>
        <Bedroom t={t + 300} id={id} day duvet={false} clock="06:58" crossed={0} veil={0.34} />
        <Morning />
      </Cam>
    </g>
    <rect width={1920} height={1080} fill="#14101E" opacity={0.16} />
    <Vignette id={id} />
  </g>
);

export const FreezerBank: React.FC<{ t: number; id: string }> = ({ t, id }) => (
  <g>
    <defs>
      <linearGradient id={`${id}fg`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#CFE8F6" stopOpacity={0.62} />
        <stop offset="1" stopColor="#7FB0CC" stopOpacity={0.36} />
      </linearGradient>
    </defs>
    <rect x={250} y={440} width={1420} height={470} rx={10} fill="#16293C" stroke={INK} strokeWidth={8} />
    <rect x={250} y={440} width={1420} height={26} fill="#E8F4FF" opacity={0.9} />
    <rect x={250} y={466} width={1420} height={20} fill="#000" opacity={0.25} />
    {[0, 1, 2, 3, 4, 5].map((i) => (
      <g key={i} transform={`translate(${268 + i * 232} 490)`}>
        <rect width={214} height={400} rx={6} fill="#0E1A28" stroke={INK} strokeWidth={5} />
        {[0, 1, 2].map((r) => (
          <g key={r}>
            <rect x={6} y={14 + r * 128 + 104} width={202} height={8} fill="#5A7A92" />
            {[0, 1, 2, 3].map((c) => (
              <rect key={c} x={12 + c * 48} y={14 + r * 128 + 30 + rnd(i * 12 + r * 4 + c, 5) * 18} width={40} height={74 - rnd(i * 12 + r * 4 + c, 5) * 18} rx={4} fill={['#F2F4F6', '#8FC3E8', '#E98AA8', '#6AA4D8', '#F2C94A'][Math.floor(rnd(i * 12 + r * 4 + c, 6) * 5)]} stroke={INK} strokeWidth={2.5} />
            ))}
          </g>
        ))}
        <rect width={214} height={400} rx={6} fill={`url(#${id}fg)`} />
        <path d="M 14 20 L 60 20 L 14 120 Z" fill="#FFFFFF" opacity={0.22} />
        {[[20, 330, 70], [140, 360, 50], [90, 20, 40]].map(([fx, fy, fr], k) => <ellipse key={k} cx={fx} cy={fy} rx={fr} ry={fr * 0.5} fill="#FFFFFF" opacity={0.2} />)}
        <rect x={190} y={150} width={8} height={110} rx={4} fill="#C9D0D6" stroke={INK} strokeWidth={3} />
      </g>
    ))}
    <rect x={760} y={372} width={400} height={64} rx={10} fill="#2E6AA8" stroke={INK} strokeWidth={6} />
    <text x={960} y={420} textAnchor="middle" fontFamily={FONT.ui} fontSize={44} fontWeight={800} letterSpacing={8} fill={CREAM}>FROZEN</text>
    <rect x={250} y={900} width={1420} height={40} fill="#B8D8EA" opacity={0.2} />
  </g>
);

export const FreezerWide: React.FC<{ t: number; id: string; z?: number; x?: number; y?: number; children?: React.ReactNode }> = ({ t, id, z = 1, x = 960, y = 540, children }) => (
  <Cam x={x} y={y} z={z}>
    <Grocery t={t + 60} id={id} />
    <FreezerBank t={t} id={id} />
    <rect x={-200} y={-200} width={2320} height={1480} fill="#0E2438" opacity={0.18} />
    {children}
  </Cam>
);

export const FreezerSoft: React.FC<{ t: number; id: string; x?: number; z?: number; dim?: number }> = ({ t, id, x = 960, z = 1.8, dim = 0.24 }) => (
  <g>
    <g style={{ filter: 'blur(9px)' }}><FreezerWide t={t} id={id} z={z} x={x} y={560} /></g>
    <rect width={1920} height={1080} fill="#14101E" opacity={dim} />
    <Vignette id={`${id}v`} />
  </g>
);

const Crowd: React.FC<{ id: string; t: number }> = () => null;

const MomKid: React.FC<{ t: number; mx?: number; ky?: number }> = ({ t }) => (
  <g>
    <Hero look={MOM} pose={{ ...P(1480, groundY(1.35, 975), 1.35, { yaw: -0.4, look: -0.5, ...ARMS }), ...faceAt(t, [[0, 'neutral'], [18, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
    <Hero look={KID} pose={{ ...P(1250, groundY(1.1, 985), 1.1, { yaw: -0.6, look: -0.8, ...ARMS }), ...faceAt(t, [[0, 'shocked'], [26, 'neutral']]) }} rimId="rimSoft" shadow={0.7} />
  </g>
);

// ---------- shots ----------

// "No, sweetie, she says." : Mom and the kid, the hero lying far behind
const S1: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p5s1" z={1.4 + 0.05 * clamp(t / len)} y={700} x={1000}>
    <MomKid t={t} />
    <Shadow x={700} y={1010} rx={280} ry={22} o={0.45} />
    <Pip pose={{ ...P(720, 968, 1.1, { yaw: 0, look: 0, spin: -86, armL: { a: 30, b: 0 }, armR: { a: 30, b: 0 } }), ...faceAt(t, [[0, 'tired']]) }} k={0.66} shadow={0} />
  </StoreWide>
);

// "He's in love." : Mom, close, soft, hearts rise
const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s2" x={1000} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={MOM} pose={{ ...close(1000, 470, 3.0, { yaw: -0.2, look: -0.35, ...ARMS, headTilt: kf(t, [[0, 3], [20, -3]]) }), ...faceAt(t, [[0, 'neutral'], [14, 'happy']]) }} rimId="rimSoft" shadow={0} />
      {[[1280, 360, 0], [1360, 420, 1], [1220, 300, 2]].map(([hx, hy, i]) => (
        <g key={i} opacity={seg(t, 16 + i * 5, 24 + i * 5) * (1 - seg(t, 34, 40))} transform={`translate(0 ${-seg(t, 16 + i * 5, 40) * 60})`}>
          <Heart x={hx} y={hy} s={0.7} />
        </g>
      ))}
    </Cam>
  </g>
);

// "You step on the scale." : pharmacy, walk to the scale
const S3: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 400], [24, SCALE.x - 40]]);
  return (
    <Cam z={1 + 0.06 * clamp(t / len)} y={560} x={900}>
      <Pharmacy t={t} id="p5s3">
        <Pip pose={{ ...walkPose(x, t / 3.4, 930, 1.15, { look: 0.7 }, 1), ...faceAt(t, [[0, 'neutral']]) }} k={0.66} />
      </Pharmacy>
    </Cam>
  );
};

// "scale." : boots on the platform
const S4: React.FC<ShotProps> = ({ t }) => {
  const sq = Math.max(0, 0.1 - t * 0.014);
  return (
    <Cam z={2.3} x={790} y={760}>
      <Pharmacy t={t} id="p5s4" read={t > 6 ? '...' : ''}>
        <Pip pose={{ ...P(SCALE.x, groundY(1.15, SCALE.y + 8), 1.15, { yaw: 0.25, look: 0.5, ...ARMS, squash: sq }), ...faceAt(t, [[0, 'neutral']]) }} k={0.66} />
      </Pharmacy>
    </Cam>
  );
};

// "One hundred sixty-eight": the readout counts up
const S5: React.FC<ShotProps> = ({ t, len }) => {
  const n = 160 + Math.round(easeOut(seg(t, 4, 40)) * 8);
  return (
    <Cam z={2.35 + 0.2 * clamp(t / len)} x={928} y={420}>
      <Pharmacy t={t} id="p5s5" read={`${n} LB`} />
    </Cam>
  );
};

// "pounds." : deadpan stare, the crow stares too
const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g style={{ filter: 'blur(8px)' }}><Cam z={1.7} x={900} y={540}><Pharmacy t={t} id="p5s6" /></Cam></g>
    <rect width={1920} height={1080} fill="#14101E" opacity={0.2} />
    <Vignette id="p5s6v" />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(940, 470, 2.9, { yaw: 0.2, look: 0.3, ...ARMS, headTilt: kf(t, [[0, 4], [10, 0]]) }), ...faceAt(t, [[0, 'shocked'], [6, 'neutral']]) }} k={0.66} shadow={0} />
    </Cam>
  </g>
);

// "Your jeans are getting a little snug." : jeans on a table, the button strains
const S7: React.FC<ShotProps> = ({ t, len }) => {
  const strain = easeOut(seg(t, 6, 28));
  const sh = Math.sin(t * 2.4) * 3 * strain;
  return (
    <InsertStage t={t} id="p5s7">
      <g transform={`translate(${sh} 0)`}>
        <Jeans x={960} y={760} s={1.5 + 0.1 * clamp(t / len)} strain={strain} />
      </g>
      <g transform="translate(1520 640)" opacity={seg(t, 24, 30)}>
        <path d="M 0 0 l 70 -40 M 0 30 l 90 -4 M 0 60 l 70 40" stroke={RED} strokeWidth={8} strokeLinecap="round" />
      </g>
    </InsertStage>
  );
};

// "a little snug. Just a little." : wincing, tugging at the waist
const S8: React.FC<ShotProps> = ({ t, len }) => {
  const pose = { ...close(960, 360, 2.2, { yaw: 0.1, look: 0.2, ...ARMS, headTilt: kf(t, [[0, 0], [14, -4], [30, 3], [46, -3]]) }), ...faceAt(t, [[0, 'worried'], [34, 'neutral']]) };
  const by = pose.y + 170 * 2.2 - 30;
  const tug = Math.sin(t * 0.5) * 8 * (t < 30 ? 1 : 0.3);
  return (
    <g>
      <StoreSoft t={t} id="p5s8" x={960} z={1.7} dim={0.3} />
      <Cam z={1 + 0.05 * clamp(t / len)} y={620}>
        <Pip pose={pose} k={0.7} shadow={0} />
        {[-1, 1].map((d) => (
          <g key={d} transform={`translate(${960 + d * (150 + 0)} ${by + tug}) rotate(${d * 26})`}>
            <ellipse rx={40} ry={34} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
            <path d={`M ${d * -6} -16 v 28 M ${d * -20} -10 v 22`} stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.5} />
          </g>
        ))}
      </Cam>
    </g>
  );
};

// "You tell yourself" : medium, lying to himself, the crow suspicious
const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s9" x={900} z={1.5} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={560}>
      <Pip pose={{ ...P(860, groundY(1.8, 1010), 1.8, { yaw: 0.25, look: 0.5, armL: { a: 20, b: 30 }, armR: { a: 20, b: 30 }, headTilt: kf(t, [[0, 0], [12, -5]]) }), ...faceAt(t, [[0, 'neutral'], [8, 'suspicious']]) }} k={K} />
    </Cam>
  </g>
);

// "it's the dryer." : the dryer, jeans tumbling
const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s10" z={1.9} blur={13} dim={0.36} />
    <rect x={-40} y={880} width={2000} height={240} fill="#6A5A66" opacity={0.9} />
    <rect x={-40} y={880} width={2000} height={12} fill="#FFFFFF" opacity={0.16} />
    <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
      <Dryer x={960} y={1000} s={1} t={t} />
    </Cam>
    <Vignette id="p5s10v" o={0.4} />
  </g>
);

// "Four: the first reward." : chapter card
const S11: React.FC<ShotProps> = ({ t }) => (
  <ChapterCard
    t={t}
    id="p5c"
    n="4"
    title="THE FIRST REWARD"
    icons={(
      <g transform="scale(1.8) translate(0 -20)">
        <IceSandwich x={-160} y={30} s={0.5} />
        <g transform="translate(60 -26)">
          <path d="M -58 -2 L 58 -2" stroke={SCH.line} strokeWidth={8} strokeLinecap="round" />
          <path d="M -48 -2 L -42 -48 L 42 -48 L 48 -2" stroke="none" fill="none" />
          <path d="M -56 -14 L 56 -14 L 56 -10 L -56 -10 Z" fill="#0D0F1C" stroke={SCH.line} strokeWidth={4} />
          <path d="M -48 -12 L -6 -12 L -10 12 Q -28 22 -44 12 Z M 6 -12 L 48 -12 L 44 12 Q 28 22 10 12 Z" fill="#0D0F1C" stroke={SCH.line} strokeWidth={4} />
        </g>
        <Apple x={200} y={36} s={0.5} />
      </g>
    )}
  />
);

// "Day five." : big day card
const S12: React.FC<ShotProps> = ({ t }) => {
  const k = pop(t, 0, 10);
  return (
    <g>
      <Schematic t={t} id="p5d" />
      <g transform={`translate(960 ${360 + (1 - k) * 30})`} opacity={k}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={110} fontWeight={800} letterSpacing={14} fill={SCH.line}>DAY</text>
      </g>
      <g transform={`translate(960 ${760}) scale(${1.4 - 0.4 * pop(t, 6, 10)})`} opacity={pop(t, 6, 10)}>
        <text textAnchor="middle" fontFamily={FONT.ui} fontSize={420} fontWeight={800} fill={SCH.live}>5</text>
      </g>
      {[0, 1, 2, 3].map((i) => (
        <g key={i} opacity={pop(t, 14 + i * 3, 6)} transform={`translate(${590 + i * 92} 880)`}>
          <path d="M -26 -26 L 26 26 M 26 -26 L -26 26" stroke={SCH.dim} strokeWidth={10} strokeLinecap="round" />
        </g>
      ))}
    </g>
  );
};

// "You wake up before your alarm." : morning bedroom, he sits up
const S13: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(seg(t, 6, 22));
  const pose = poseAt(t, [{ f: 0, p: { ...sitBase, yaw: 0.3, look: 0.3, headTilt: 5 } }, { f: 24, p: { headTilt: 0, armL: { a: 150, b: 20 }, armR: { a: 150, b: 20 } } }]);
  const p = { ...pose, y: (pose.y ?? 0) + (1 - up) * 26 };
  const h = headOf(p as any);
  return (
    <Cam x={h.x - 30} y={h.y + 130} z={1.6 + 0.08 * clamp(t / len)}>
      <Bedroom t={t + 300} id="p5s13" day duvet={false} clock="06:58" crossed={0} veil={0.34} />
      <Morning />
      <Hero look={HERO} pose={{ ...(p as any), ...faceAt(t, [[0, 'tired'], [10, 'neutral']]) }} rimId="rimSoft" shadow={0} />
      <BedDuvet knees={0.7} />
    </Cam>
  );
};

// "alarm." : the clock, a second before it rings
const S14: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p5s14" top="#6E5A4E" edge="#4A3A32">
    <Cam z={1 + 0.05 * clamp(t / len)} y={540}>
      <Alarm x={960} y={900} s={1.5} t={t} time={t < 14 ? '06:58' : '06:59'} />
    </Cam>
  </InsertStage>
);

// "Today is the day." : determined, the crow happy
const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <BedSoft t={t} id="p5s15" />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 470, 3.2, { yaw: 0.1, look: 0.1, ...ARMS, headTilt: kf(t, [[0, 0], [14, -3]]) }), ...faceAt(t, [[0, 'neutral'], [20, 'happy']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "Emma walks into Fairmart" : the doors slide, she walks in
const S16: React.FC<ShotProps> = ({ t, len }) => {
  const x = kf(t, [[0, 340], [50, 1130]]);
  const open = easeOut(seg(t, 4, 24));
  return (
    <g>
      <Courtyard t={t} dim={0.08} />
      <Storefront x={1300} y={430} s={0.92} t={t} />
      <g>
        <rect x={1198} y={476} width={204} height={148} fill="#0E1018" stroke={INK} strokeWidth={5} />
        <rect x={1198} y={476} width={102 - 94 * open} height={148} fill="#9FC2D6" fillOpacity={0.55} stroke={INK} strokeWidth={5} />
        <rect x={1300 + 94 * open} y={476} width={102 - 94 * open} height={148} fill="#9FC2D6" fillOpacity={0.55} stroke={INK} strokeWidth={5} />
      </g>
      <Hero look={LEMON} pose={{ ...walkPose(x, t / 3.2, 880, 1.4, { look: 0.7 }, 1), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.7} />
    </g>
  );
};

// "a yellow jacket" : medium, the pale lemon jacket
const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s17" x={900} z={1.6} dim={0.24} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(940, groundY(1.9, 1020), 1.9, { yaw: 0.15, look: 0.3, armL: { a: 20, b: 40 }, armR: { a: 20, b: 40 }, headTilt: kf(t, [[0, -3], [14, 2]]) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
  </g>
);

// "and sunglasses." : the shades come down
const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s18" x={1000} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(960, 470, 3.2, { yaw: -0.12, look: -0.3, ...EM_ARMS, headTilt: kf(t, [[0, 2], [12, -3]]), glasses: seg(t, 4, 14) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
  </g>
);

// "She looks like a movie star." : low angle, sparkle stars, no glow
const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreWide t={t} id="p5s19" z={1.25 + 0.05 * clamp(t / len)} y={330} x={960} />
    <rect width={1920} height={1080} fill="#14101E" opacity={0.2} />
    <Cam z={1 + 0.04 * clamp(t / len)} y={520}>
      <Hero look={LEMON} pose={{ ...P(960, groundY(2.6, 1260), 2.6, { yaw: 0.1, look: 0.2, armL: { a: 22, b: 34 }, armR: { a: 22, b: 34 }, headTilt: kf(t, [[0, 3], [20, -2]]), glasses: 1 }), ...faceAt(t, [[0, 'cool']]) }} rimId="rimSoft" shadow={0} />
      {[[640, 300, 34, 6], [1290, 360, 44, 12], [760, 600, 26, 18], [1210, 640, 30, 22], [980, 200, 24, 10]].map(([sx, sy, r, d], i) => {
        const o = pop(t, d, 8) * (0.55 + 0.35 * Math.sin(t * 0.3 + i));
        return <Star4 key={i} x={sx} y={sy} r={r * (0.7 + 0.3 * Math.sin(t * 0.3 + i))} o={o} />;
      })}
    </Cam>
    <Vignette id="p5s19v" o={0.5} />
  </g>
);

// "You look like someone who" : medium, belly, crumbs
const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s20" x={900} z={1.5} dim={0.28} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={560}>
      <Pip pose={{ ...P(900, groundY(1.8, 1010), 1.8, { yaw: 0.2, look: 0.3, armL: { a: 20, b: 30 }, armR: { a: 20, b: 30 }, headTilt: kf(t, [[0, 0], [16, 4]]) }), ...faceAt(t, [[0, 'tired'], [14, 'neutral']]) }} k={K} />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <circle key={i} cx={850 + rnd(31, i) * 120} cy={620 + rnd(32, i) * 90} r={4 + rnd(33, i) * 5} fill={['#E8B86A', '#C98A3E', '#F2D9A0'][i % 3]} stroke={INK} strokeWidth={2} />
      ))}
    </Cam>
  </g>
);

// "ate a bakery." : crumbs and a croissant stuck to the coat
const S21: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p5s21" top="#4A3F4E" edge="#2E2832">
    <Cam z={1 + 0.05 * clamp(t / len)} y={600}>
      <BellyBig x={960} y={640} s={1.1} crumbs={20} />
      <Croissant x={700} y={560} s={2.1} rot={-14} />
      <g transform={`translate(1190 ${700 + Math.max(0, (t - 20) * 3)}) rotate(${(t - 20) * 2})`} opacity={1 - seg(t, 24, 32)}>
        <circle r={10} fill="#E8B86A" stroke={INK} strokeWidth={3} />
      </g>
    </Cam>
  </InsertStage>
);

// "One hour, she says." : Emma raises a finger
const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s22" x={1000} z={1.6} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(900, groundY(1.9, 1020), 1.9, { yaw: 0.2, look: 0.4, armR: { a: 150 * easeOut(seg(t, 4, 14)) + 14, b: 0 }, handR: 'point', armL: { a: 20, b: 40 }, headTilt: -3, glasses: 1 }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
    <Chip x={1380} y={300} t={t - 14} text="1 HOUR" size={70} bg={GOLD} rot={-4} />
  </g>
);

// "Starting now." : the stopwatch starts
const S23: React.FC<ShotProps> = ({ t, len }) => {
  const run = t > 16 ? (t - 16) / 600 : 0;
  const secs = t > 16 ? 59 - Math.floor((t - 16) / 24) : 60;
  const txt = `00:${String(Math.max(0, secs)).padStart(2, '0')}`.replace('00:', '59:').replace('59:60', '60:00');
  return (
    <InsertStage t={t} id="p5s23" top="#6A5A66" edge="#463A46">
      <Cam z={1 + 0.06 * clamp(t / len)} y={620}>
        <Stopwatch x={960} y={660} s={1.1} text={t > 16 ? `59:${String(Math.max(0, 59 - Math.floor((t - 16) / 12))).padStart(2, '0')}` : '60:00'} run={run * 24} />
        <g transform={`translate(1130 ${510 + (t > 10 && t < 16 ? 12 : 0)})`}>
          <ellipse rx={36} ry={30} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
        </g>
      </Cam>
    </InsertStage>
  );
};

// "You grab two carts." : one in each hand
const S24: React.FC<ShotProps> = ({ t, len }) => {
  const x1 = kf(t, [[0, 360], [30, 640]]);
  const x2 = kf(t, [[0, 1700], [30, 1280]]);
  return (
    <StoreWide t={t} id="p5s24" z={1.15 + 0.04 * clamp(t / len)} y={620}>
      <Cart x={x1} y={940} s={1.3} spin={t * 14} />
      <Cart x={x2} y={940} s={1.3} spin={-t * 14} flip={-1} />
      <Pip pose={{ ...P(960, groundY(1.35, 960), 1.35, { yaw: 0, look: 0, armL: { a: 50 + 20 * easeOut(seg(t, 4, 12)), b: 10 }, armR: { a: 50 + 20 * easeOut(seg(t, 4, 12)), b: 10 } }), ...faceAt(t, [[0, 'neutral'], [18, 'happy']]) }} k={K} />
    </StoreWide>
  );
};

// "You race her down the cereal aisle." : two carts, speed lines, cereal boxes blurred in front
const S25: React.FC<ShotProps> = ({ t, len }) => {
  const e = easeOut(seg(t, 0, len));
  const hx = 300 + t * 20;
  const ex = 560 + t * 25;
  return (
    <g>
      <StoreWide t={t} id="p5s25" z={1.1} y={600} x={960}>
        <Cart x={ex} y={800} s={1.0} spin={t * 30} load={5} />
        <Hero look={LEMON} pose={{ ...walkPose(ex + 20, t / 1.5, 780, 1.0, { look: 0.7, glasses: 1 }, 1), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.6} />
        <Cart x={hx} y={980} s={1.2} spin={t * 30} load={3} />
        <Pip pose={{ ...walkPose(hx + 24, t / 1.6, 980, 1.2, { look: 0.7 }, 1), ...faceAt(t, [[0, 'shocked'], [20, 'scared']]) }} k={K} />
        {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${hx - 160 - i * 20} ${820 + i * 40} h ${-90 - i * 20}`} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.3 * (1 - e * 0.3)} />)}
      </StoreWide>
      <g style={{ filter: 'blur(10px)' }}>
        {[0, 1, 2, 3].map((i) => <CerealBox key={i} x={1560 + i * 150 - t * 6} y={1160} s={1.8} c={['#D9534F', '#E9C46A', '#5B86B8', '#6AA454'][i]} rot={-6 + i * 4} />)}
      </g>
      <Vignette id="p5s25v" o={0.4} />
    </g>
  );
};

// "She wins." : Emma at the end of the aisle, arms up
const S26: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p5s26" z={1.15 + 0.04 * clamp(t / len)} y={600} x={1120}>
    <Cart x={1520} y={940} s={1.3} spin={0} load={5} flip={-1} />
    <Hero look={LEMON} pose={{ ...P(1330, groundY(1.45, 960), 1.45, { yaw: -0.2, look: -0.4, armL: { a: 150, b: 10 }, armR: { a: 150, b: 10 }, headTilt: kf(t, [[0, 0], [8, -4]]), squash: -0.05, glasses: 1 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
    <Pip pose={{ ...walkPose(kf(t, [[0, 360], [28, 720]]), t / 2, 940, 0.9, { look: 0.7 }, 1), ...faceAt(t, [[0, 'tired']]) }} k={K} />
    {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={1200 + rnd(41, i) * 300} y={300 + ((t * 5 + i * 70) % 500)} width={14} height={8} fill={['#D9534F', '#E9C46A', '#5B86B8'][i % 3]} opacity={0.8} transform={`rotate(${t * 6 + i * 40} 1300 500)`} />)}
  </StoreWide>
);

// "She always wins." : panting, the crow clings on
const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s27" x={900} z={1.8} dim={0.3} />
    <Cam z={1 + 0.05 * clamp(t / len)}>
      <Pip pose={{ ...close(960, 480, 3.2, { yaw: 0.1, look: 0.2, ...ARMS, headTilt: Math.sin(t * 0.7) * 4, squash: Math.sin(t * 0.8) * 0.03 }), ...faceAt(t, [[0, 'tired'], [24, 'suspicious']]) }} k={K} shadow={0} />
    </Cam>
  </g>
);

// "You share an ice cream sandwich" : freezer aisle, two halves
const S28: React.FC<ShotProps> = ({ t, len }) => (
  <FreezerWide t={t} id="p5s28" z={1.45 + 0.04 * clamp(t / len)} y={640} x={940}>
    <Hero look={LEMON} pose={{ ...P(1130, groundY(1.45, 960), 1.45, { yaw: -0.4, look: -0.7, armR: { a: 70, b: 30 }, handR: 'open', armL: { a: 20, b: 20 }, headTilt: -3, glasses: 0 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
    <Pip pose={{ ...P(780, groundY(1.45, 960), 1.45, { yaw: 0.4, look: 0.7, armR: { a: 70, b: 30 }, handR: 'open', armL: { a: 20, b: 20 }, headTilt: 3 }), ...faceAt(t, [[0, 'neutral'], [12, 'happy']]) }} k={K} />
    <IceSandwich x={955} y={720} s={0.55} split={easeOut(seg(t, 8, 22))} />
  </FreezerWide>
);

// "sandwich in the" : insert, snapped in two
const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p5s29" z={1.9} dim={0.34} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={620}>
      <IceSandwich x={960} y={620} s={3.2} split={easeOut(seg(t, 4, 18))} rot={-4} />
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${860 + i * 60} ${400 - i * 6} q 10 -40 0 -70`} stroke="#FFFFFF" strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.28 * (0.6 + 0.4 * Math.sin(t * 0.3 + i))} />)}
    </Cam>
  </g>
);

// "freezer section." : both small in the cold aisle
const S30: React.FC<ShotProps> = ({ t, len }) => (
  <FreezerWide t={t} id="p5s30" z={1.0 + 0.08 * clamp(t / len)} y={560}>
    <Hero look={LEMON} pose={{ ...P(1100, groundY(1.1, 930), 1.1, { yaw: -0.4, look: -0.7, ...EM_ARMS }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
    <Pip pose={{ ...P(840, groundY(1.1, 930), 1.1, { yaw: 0.4, look: 0.7, ...EM_ARMS }), ...faceAt(t, [[0, 'happy']]) }} k={K} />
  </FreezerWide>
);

// "Her laugh echoes off" : Emma laughing, close
const S31: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p5s31" x={1000} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(960, 470, 3.2, { yaw: -0.1, look: -0.3, ...EM_ARMS, headTilt: Math.sin(t * 0.9) * 5 }), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
  </g>
);

// "the cold glass." : frosted freezer door, laugh rings bounce back
const S32: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FreezerSoft t={t} id="p5s32" z={1.5} dim={0.3} />
    <Cam z={1 + 0.04 * clamp(t / len)}>
      <defs>
        <linearGradient id="p5s32g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CFE6F2" stopOpacity={0.5} />
          <stop offset="1" stopColor="#7FA6BE" stopOpacity={0.3} />
        </linearGradient>
      </defs>
      <rect x={240} y={90} width={1440} height={900} rx={20} fill="url(#p5s32g)" stroke={INK} strokeWidth={12} />
      <rect x={240} y={90} width={1440} height={900} rx={20} fill="#BFE0F0" opacity={0.28} />
      <path d="M 1600 200 L 1600 880" stroke="#B8C0CA" strokeWidth={22} strokeLinecap="round" />
      {[[460, 230, 120], [1360, 700, 150], [520, 760, 90], [1200, 220, 80]].map(([fx, fy, fr], i) => (
        <ellipse key={i} cx={fx} cy={fy} rx={fr} ry={fr * 0.6} fill="#FFFFFF" opacity={0.2} />
      ))}
      <g opacity={0.5}>
        <ellipse cx={780} cy={600} rx={90} ry={160} fill="#F4EBA4" opacity={0.7} />
        <circle cx={780} cy={470} r={64} fill="#F6EFE3" opacity={0.7} />
      </g>
      {[0, 1, 2].map((i) => {
        const k = ((t * 0.04 + i * 0.33) % 1);
        return <ellipse key={i} cx={780} cy={540} rx={120 + k * 560} ry={80 + k * 340} fill="none" stroke="#FFFFFF" strokeWidth={8} opacity={(1 - k) * 0.55} />;
      })}
    </Cam>
    <Vignette id="p5s32v" o={0.4} />
  </g>
);

// "For a whole hour" : the timer ticks down while they stroll
const S33: React.FC<ShotProps> = ({ t, len }) => {
  const m = 48 - Math.floor(t / 12);
  return (
    <StoreWide t={t} id="p5s33" z={1.1 + 0.05 * clamp(t / len)} y={620}>
      <Hero look={LEMON} pose={{ ...walkPose(kf(t, [[0, 1000], [36, 1160]]), t / 3.4, 940, 1.2, { look: -0.5 }, -1), ...faceAt(t, [[0, 'happy']]) }} rimId="rimSoft" shadow={0.7} />
      <Pip pose={{ ...walkPose(kf(t, [[0, 780], [36, 940]]), t / 3.4, 940, 1.2, { look: 0.5 }, 1), ...faceAt(t, [[0, 'happy']]) }} k={K} />
      <Chip x={960} y={220} t={t - 2} text={`${m}:${String(40 - Math.floor(t / 2)).padStart(2, '0')}`} size={62} bg={GOLD} />
    </StoreWide>
  );
};

// "you forget about the challenge." : happy, the rules paper crumpled on the floor behind
const S34: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s34" x={900} z={1.8} dim={0.28} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Pip pose={{ ...close(900, 470, 3.2, { yaw: 0.15, look: 0.2, ...ARMS, headTilt: Math.sin(t * 0.25) * 4 }), ...faceAt(t, [[0, 'happy']]) }} k={K} shadow={0} />
      <g transform={`translate(${1400 + t * 2} ${240 + t * 5 + Math.sin(t * 0.3) * 12}) rotate(${t * 3})`} opacity={1 - seg(t, 50, 66)}>
        <path d="M -40 -20 L -10 -44 L 30 -30 L 46 4 L 20 38 L -26 34 L -46 8 Z" fill="#F6EFE3" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
        <path d="M -20 -10 L 10 -20 M -24 10 L 20 6 M -10 24 L 24 20" stroke={INK} strokeWidth={3} opacity={0.5} />
      </g>
    </Cam>
  </g>
);

// "the rice." : the lonely sack
const S35: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p5s35" top="#7A6A5A" edge="#4A3E34">
    <Cam z={1 + 0.06 * clamp(t / len)} y={600}>
      <RiceSack x={960} y={900} s={1.7} />
      {[0, 1, 2].map((i) => <circle key={i} cx={560 + i * 300} cy={400 + ((t * 2 + i * 60) % 280)} r={3} fill="#FFFFFF" opacity={0.3} />)}
    </Cam>
  </InsertStage>
);

// "the guy stocking shelves" : the stocker, far off, stacking cans
const S36: React.FC<ShotProps> = ({ t, len }) => (
  <StoreWide t={t} id="p5s36" z={1.25 + 0.05 * clamp(t / len)} y={620} x={900}>
    <Hero look={STOCK} pose={{ ...P(700, groundY(1.45, 960), 1.45, { yaw: 0.4, look: 0.6, armL: { a: 70 + 12 * Math.sin(t * 0.3), b: 20 }, armR: { a: 70 - 12 * Math.sin(t * 0.3), b: 20 }, headTilt: -2 }), ...faceAt(t, [[0, 'neutral']]) }} rimId="rimSoft" shadow={0.7} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(${900 + i * 20} ${930 - i * 34})`}>
        <rect x={-70} y={-110} width={140} height={110} rx={6} fill="#C9A26A" stroke={INK} strokeWidth={6} />
        <path d="M -70 -80 H 70" stroke="#8A6A3A" strokeWidth={4} />
      </g>
    ))}
    <Shadow x={900} y={940} rx={110} ry={12} o={0.4} />
    <Hero look={LEMON} pose={{ ...walkPose(kf(t, [[0, 1250], [60, 1480]]), t / 3.4, 900, 0.7, { look: 0.5 }, 1) }} rimId="rimSoft" shadow={0.5} />
    <Pip pose={{ ...walkPose(kf(t, [[0, 1130], [60, 1360]]), t / 3.4, 900, 0.7, { look: 0.5 }, 1) }} k={K} />
  </StoreWide>
);

// "who keeps whispering," : leaning out from behind the shelf
const S37: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s37" x={1000} z={1.7} dim={0.3} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={STOCK} pose={{ ...P(1000, groundY(1.9, 1020), 1.9, { yaw: -0.3, look: -0.7, armR: { a: 118, b: 60 }, handR: 'open', armL: { a: 14, b: -6 }, headTilt: kf(t, [[0, 6], [16, 10]]) }), ...faceAt(t, [[0, 'smug']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
  </g>
);

// "Bro, it's working." : close, thumbs up
const S38: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s38" x={1000} z={1.9} dim={0.32} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={STOCK} pose={{ ...close(960, 470, 3.2, { yaw: -0.15, look: -0.4, armR: { a: 150, b: 10 }, handR: 'point', armL: { a: 14, b: -6 }, headTilt: kf(t, [[0, 3], [14, -3]]) }), ...faceAt(t, [[0, 'smug'], [20, 'happy']]) }} rimId="rimSoft" shadow={0} />
    </Cam>
  </g>
);

// "But Emma keeps glancing at" : over the shoulder, Emma glances down
const S39: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s39" x={1100} z={1.6} dim={0.26} />
    <Cam z={1 + 0.04 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(1260, groundY(1.9, 1020), 1.9, { yaw: -0.35, look: kf(t, [[0, -0.6], [12, -0.9]]), armL: { a: 20, b: 34 }, armR: { a: 20, b: 34 }, headTilt: kf(t, [[0, 0], [12, 7]]) }), ...faceAt(t, [[0, 'neutral'], [12, 'suspicious']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
    <g style={{ filter: 'blur(5px)' }} opacity={0.96}>
      <Pip pose={{ ...close(330, 640, 3.4, { yaw: 0, look: 0, back: true, ...ARMS }) }} k={0} shadow={0} />
    </g>
    <Vignette id="p5s39v" o={0.45} />
  </g>
);

// "at your stomach." : eyes aim at the belly
const S40: React.FC<ShotProps> = ({ t, len }) => (
  <InsertStage t={t} id="p5s40" top="#4A3F4E" edge="#2E2832">
    <Cam z={1 + 0.05 * clamp(t / len)} y={600}>
      <BellyBig x={960} y={660} s={1.1} />
      <g transform={`translate(1500 220)`} opacity={pop(t, 2, 8)}>
        {[-60, 60].map((ex) => (
          <g key={ex} transform={`translate(${ex} 0)`}>
            <ellipse rx={54} ry={42} fill="#FFFFFF" stroke={INK} strokeWidth={7} />
            <circle cx={-14 + 0} cy={14} r={20} fill={INK} />
          </g>
        ))}
      </g>
      <path d="M 1440 280 L 1000 540 M 1560 280 L 1100 560" stroke={RED} strokeWidth={7} strokeDasharray="14 12" strokeLinecap="round" opacity={seg(t, 6, 14)} />
    </Cam>
  </InsertStage>
);

// "Not in a romantic way." : the heart crossed out
const S41: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s41" x={960} z={1.9} dim={0.3} />
    <Cam z={1 + 0.06 * clamp(t / len)}>
      <Hero look={LEMON} pose={{ ...close(780, 470, 3.1, { yaw: 0.12, look: 0.4, ...EM_ARMS, headTilt: kf(t, [[0, 0], [16, 2]]) }), ...faceAt(t, [[0, 'neutral'], [20, 'suspicious']]) }} rimId="rimSoft" shadow={0} />
      <g transform="translate(1360 420)" opacity={pop(t, 8, 8)}>
        <Heart x={0} y={0} s={2.2} />
        <path d="M -120 -110 L 120 120 M 120 -110 L -120 120" stroke={RED} strokeWidth={22} strokeLinecap="round" opacity={pop(t, 16, 8)} />
      </g>
    </Cam>
  </g>
);

// "In a measuring way." : the tape measure around the belly
const S42: React.FC<ShotProps> = ({ t, len }) => {
  const k = easeOut(seg(t, 4, 24));
  return (
    <InsertStage t={t} id="p5s42" top="#4A3F4E" edge="#2E2832">
      <Cam z={1 + 0.05 * clamp(t / len)} y={600}>
        <BellyBig x={960} y={660} s={1.1} />
        <path d={`M ${340} 560 Q 960 ${760 + 60 * k} ${1580} 560`} stroke={INK} strokeWidth={50} fill="none" strokeLinecap="round" opacity={k} />
        <path d={`M ${340} 560 Q 960 ${760 + 60 * k} ${1580} 560`} stroke="#F2D96A" strokeWidth={38} fill="none" strokeLinecap="round" strokeDasharray={`${2400 * k} 2400`} opacity={k} />
        <path d={`M ${360} 560 Q 960 ${742 + 60 * k} ${1560} 560`} stroke={INK} strokeWidth={5} fill="none" strokeDasharray="4 18" opacity={0.7 * k} />
      </Cam>
    </InsertStage>
  );
};

// "Is that shirt tight?" : Emma asks, one finger toward him
const S43: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s43" x={900} z={1.6} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Hero look={LEMON} pose={{ ...P(1100, groundY(1.9, 1020), 1.9, { yaw: -0.4, look: -0.75, armR: { a: 80, b: 4 }, handR: 'point', armL: { a: 20, b: 30 }, headTilt: kf(t, [[0, 0], [14, -4]]) }), ...faceAt(t, [[0, 'suspicious']]) }} rimId="rimSoft" shadow={0.6} />
    </Cam>
  </g>
);

// "It's the style, you say," : Survivron, sweating, forced calm
const S44: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <StoreSoft t={t} id="p5s44" x={900} z={1.6} dim={0.26} />
    <Cam z={1 + 0.05 * clamp(t / len)} y={580}>
      <Pip pose={{ ...P(840, groundY(1.9, 1020), 1.9, { yaw: 0.3, look: 0.6, armL: { a: 30, b: 40 }, armR: { a: 30, b: 40 }, headTilt: kf(t, [[0, 0], [10, 5], [24, 0]]) }), ...faceAt(t, [[0, 'smug'], [20, 'worried']]) }} k={K} wob={Math.sin(t * 0.5) * 0.02} />
    </Cam>
  </g>
);

// "sucking in your gut so" : the belly shrinks, the face puffs
const S45: React.FC<ShotProps> = ({ t, len }) => {
  const k = K - 0.32 * easeOut(seg(t, 6, 30));
  return (
    <StoreWide t={t} id="p5s45" z={1.35 + 0.05 * clamp(t / len)} y={700} x={1000}>
      <Hero look={LEMON} pose={{ ...P(1450, groundY(1.45, 975), 1.45, { yaw: -0.4, look: -0.7, ...EM_ARMS, headTilt: -3 }), ...faceAt(t, [[0, 'suspicious']]) }} rimId="rimSoft" shadow={0.7} />
      <Pip pose={{ ...P(980, groundY(1.5, 990), 1.5, { yaw: 0.1, look: 0.5, armL: { a: 32, b: 10 }, armR: { a: 32, b: 10 }, squash: -0.03 * easeOut(seg(t, 6, 30)) }), ...faceAt(t, [[0, 'neutral'], [8, 'scared']]) }} k={k} />
    </StoreWide>
  );
};

// "hard your ears pop." : close, pressure rings at the ears
const S46: React.FC<ShotProps> = ({ t, len }) => {
  const shake = Math.sin(t * 1.6) * 3 * seg(t, 0, 10);
  const r = 62 * 3.3;
  return (
    <g>
      <StoreSoft t={t} id="p5s46" x={960} z={1.8} dim={0.3} />
      <Cam z={1 + 0.06 * clamp(t / len)}>
        <Pip pose={{ ...close(960 + shake, 470, 3.3, { yaw: 0, look: 0, ...ARMS }), ...faceAt(t, [[0, 'scared'], [18, 'shocked']]) }} k={0} shadow={0} />
        {[-1, 1].map((d) => {
          const k = clamp((t - 18) / 14);
          return (
            <g key={d} opacity={seg(t, 18, 22) * (1 - k)}>
              {[0, 1, 2].map((i) => <path key={i} d={`M ${960 + d * (r + 26 + i * 30 + k * 40)} ${400 - 30 - i * 14} Q ${960 + d * (r + 60 + i * 30 + k * 40)} 470 ${960 + d * (r + 26 + i * 30 + k * 40)} ${540 + i * 14}`} stroke="#FFFFFF" strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.7} />)}
            </g>
          );
        })}
      </Cam>
    </g>
  );
};

export const shots: Record<string, React.FC<ShotProps>> = {
  S1, S2, S3, S4, S5, S6, S7, S8, S9, S10, S11, S12, S13, S14, S15, S16, S17, S18, S19, S20, S21, S22, S23, S24, S25, S26,
  S27, S28, S29, S30, S31, S32, S33, S34, S35, S36, S37, S38, S39, S40, S41, S42, S43, S44, S45, S46,
};
