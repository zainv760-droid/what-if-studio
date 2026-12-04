import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, Bison, IceLion, BearUp, BearWalk, Smilodon, Wolf, CatSkull, FurPerson, Campfire, IceIcon, BigWord, IceBoard, Hand, Shade, Eyes } from '../../engine';

// "iceage" part 10: short-faced bear debate, American lion, Smilodon, dire wolves.

const INK = '#0A0812';
const Cam: React.FC<{ t: number; len: number; cx?: number; cy?: number; z: [number, number]; children: React.ReactNode }> = ({ t, len, cx = 960, cy = 600, z, children }) => (
  <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>{children}</g>
);
const Title: React.FC<{ t: number; text: string; sub?: string; y?: number; size?: number; color?: string }> = ({ t, text, sub, y = 140, size = 86, color }) => (
  <g>
    {t >= 0 ? <Shade y={sub ? y + 15 : y - 25} h={sub ? 240 : 190} o={0.7} /> : null}
    <Caption x={960} y={y} t={t} text={text} sub={sub} size={size} color={color} />
  </g>
);
const COATS = ['#8A5E3C', '#5E7A8A', '#9A6A50', '#6E6A4A'];
const Band: React.FC<{ t: number; x: number; y: number; s?: number; walk?: number }> = ({ t, x, y, s = 0.5, walk = 0 }) => (
  <g>{[0, 1, 2, 3].map((i) => <FurPerson key={i} x={x + (i - 1.5) * 250 * s} y={y + (i % 2) * 14} s={s * (i === 2 ? 0.7 : 1)} t={t + i * 9} walk={walk} spear={i === 0 || i === 3} coat={COATS[i]} />)}</g>
);
const Card: React.FC<{ x: number; y: number; t: number; r?: number; children: React.ReactNode }> = ({ x, y, t, r = 230, children }) => (
  <g transform={`translate(${x} ${y}) scale(${backOut(clamp(t / 10))})`}><circle r={r} fill="#173F60" stroke="#F6EFE3" strokeWidth={9} />{children}</g>
);
const Meat: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={110} ry={60} fill="#B4483A" stroke={INK} strokeWidth={9} />
    <path d="M -70 -10 Q 0 -45 75 -8 M -50 24 Q 10 6 60 26" stroke="#F0C8B8" strokeWidth={10} fill="none" strokeLinecap="round" />
    <path d="M 95 -10 L 175 -45" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M 95 -10 L 175 -45" stroke="#F4EAD2" strokeWidth={28} strokeLinecap="round" />
    <circle cx={182} cy={-62} r={19} fill="#F4EAD2" stroke={INK} strokeWidth={7} /><circle cx={194} cy={-36} r={19} fill="#F4EAD2" stroke={INK} strokeWidth={7} />
  </g>
);
const Pack: React.FC<{ t: number; walk?: number }> = ({ t, walk = 1 }) => (
  <g>
    <Wolf x={480 + t * 1.5} y={860} s={0.6} t={t} walk={walk} /><Wolf x={1360 + t * 1.5} y={850} s={0.55} t={t + 9} walk={walk} />
    <Wolf x={780 + t * 2} y={950} s={0.85} t={t + 4} walk={walk} /><Wolf x={1520 + t * 2} y={970} s={0.8} t={t + 15} walk={walk} /><Wolf x={250 + t * 2} y={985} s={0.7} t={t + 22} walk={walk} />
  </g>
);

// S1 (0.0): scientists still debate how it lived
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><BearUp x={960} y={1010} s={1.05} t={t} /></Cam>
    <g transform={`translate(470 520) scale(${backOut(clamp((t - 14) / 9))})`}><BigWord x={0} y={60} text="?" size={230} color="#FFE27A" /></g>
    <g transform={`translate(1450 520) scale(${backOut(clamp((t - 24) / 9))})`}><BigWord x={0} y={60} text="?" size={230} color="#FFE27A" /></g>
    <Caption x={960} y={110} t={t - 4} text="STILL DEBATED" size={80} />
  </g>
);
// S2 (2.75): some think it was a hunter
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1050]])} cy={690} z={[1.15, 1.15]}><IceScene t={t} id="ia2" tone="day" snow={0.3} wallTop={420} trees={false}><Bison x={1330 + t * 2} y={920} s={0.7} t={t} walk={1.4} /><BearWalk x={520 + t * 4} y={950} s={0.9} t={t} walk={1.5} legs={1.4} /></IceScene></Cam>
    <Title t={t - 6} text="A HUNTER?" size={110} />
  </g>
);
// S3 (4.5): others think it was more of a bully
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.15, 1.25]}><IceScene t={t} id="ia3" tone="dusk" snow={0.3} wallTop={430} trees={false}><BearUp x={640} y={1000} s={0.95} t={t} /><Wolf x={1340} y={970} s={0.75} t={t} flip /><Meat x={1060} y={950} s={0.9} /></IceScene></Cam>
    <Title t={t - 22} text="OR A BULLY?" size={110} color="#FF8A6A" />
  </g>
);
// S4 (7.0): that stole kills from other predators
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 6) / 40));
  return (
    <g>
      <Cam t={t} len={len} cy={760} z={[1.3, 1.35]}><IceScene t={t} id="ia4" tone="dusk" snow={0.3} wallTop={450} trees={false}><BearWalk x={lerp(420, 560, u)} y={970} s={0.85} t={t} walk={1 - u} legs={1.4} /><Meat x={950} y={965} s={0.85} /><IceLion x={lerp(1200, 1430, u)} y={975} s={0.7} t={t} walk={1 - u} flip /></IceScene></Cam>
      <Title t={t - 4} text="STEALING KILLS" color="#FF8A6A" />
    </g>
  );
};
// S5 (8.85): just by walking up and looking enormous
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={`translate(0 ${Math.abs(Math.sin(t / 5)) * -7})`}><Cam t={t} len={len} cy={640} z={[1.0, 1.3]}><IceScene t={t} id="ia5" tone="storm" snow={0.4} wallTop={420} trees={false}><BearUp x={960} y={1060} s={1.0} t={t} /><Wolf x={330} y={990} s={0.5} t={t} /><Wolf x={1600} y={990} s={0.5} t={t + 7} flip /></IceScene></Cam></g>
    <Title t={t - 10} text="LOOKING ENORMOUS" />
  </g>
);
// S6 (11.45): either way, you do not want it near your dinner
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={790} z={[1.4, 1.5]}><IceScene t={t} id="ia6" tone="night" snow={0.4} wallTop={500}><FurPerson x={760} y={995} s={0.6} t={t} scared={1} /><Campfire x={940} y={1000} s={0.55} t={t} id="ia6f" /><Meat x={1130} y={975} s={0.55} /><BearWalk x={lerp(1640, 1430, easeOut(clamp(t / 50)))} y={985} s={0.75} t={t} walk={0.7} legs={1.4} flip /></IceScene></Cam>
    <Title t={t - 24} text="NOT NEAR YOUR DINNER" size={76} color="#FF8A6A" />
  </g>
);
// S7 (14.5): next, the American lion
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.12, 1.25]}><IceScene t={t} id="ia7" tone="day" snow={0.3} wallTop={420}><IceLion x={lerp(680, 960, easeOut(clamp(t / 40)))} y={940} s={1.5} t={t} walk={1 - clamp((t - 30) / 12)} /></IceScene></Cam>
    <Title t={t - 18} text="AMERICAN LION" size={110} color="#FFE27A" />
  </g>
);
// S8 (16.7): bigger than any lion alive today
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 100 860 L 1820 860" stroke="#F6EFE3" strokeWidth={9} />
      <IceLion x={480} y={855} s={0.9} t={t} color="#C89048" />
      <IceLion x={1310} y={855} s={1.25} t={t + 20} />
    </Cam>
    <Caption x={460} y={970} t={t - 4} text="LION TODAY" size={56} />
    <Caption x={1350} y={970} t={t - 10} text="AMERICAN LION" size={56} color="#FFE27A" />
    <Caption x={960} y={190} t={t - 14} text="BIGGER" size={130} color="#FFE27A" />
  </g>
);
// S9 (19.05): with a skull and jaws built for taking down
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><CatSkull x={920} y={640} s={1.5} open={0.2 + 0.8 * easeOut(clamp((t - 30) / 25))} /></Cam>
    <Caption x={960} y={170} t={t - 6} text="SKULL AND JAWS" size={88} />
  </g>
);
// S10 (22.45): huge prey
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.25, 1.35]}><IceScene t={t} id="ia10" tone="dusk" snow={0.2} wallTop={430} trees={false}><Bison x={1150 + t * 2} y={940} s={0.9} t={t} walk={1.4} /><IceLion x={470 + t * 4} y={955} s={0.8} t={t} walk={1.6} /></IceScene></Cam>
    <Title t={t} text="HUGE PREY" size={120} />
  </g>
);
// S11 (23.4): some scientists think it may have lived in groups
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={690} z={[1.2, 1.1]}><IceScene t={t} id="ia11" tone="day" snow={0.3} wallTop={420}><IceLion x={420} y={880} s={0.7} t={t} /><IceLion x={1450} y={870} s={0.65} t={t + 11} flip /><IceLion x={940} y={975} s={0.95} t={t + 23} /></IceScene></Cam>
    <Title t={t - 22} text="IN GROUPS?" size={110} />
  </g>
);
// S12 (26.35): like modern lions
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}>
      <rect width={1920} height={1080} fill="#F2B866" /><circle cx={1450} cy={350} r={150} fill="#FFE9A8" />
      <path d="M 0 700 Q 600 640 1100 710 T 1920 690 L 1920 1080 L 0 1080 Z" fill="#C08A3E" stroke={INK} strokeWidth={9} />
      <path d="M 340 700 L 330 480 M 330 560 L 260 490 M 330 520 L 420 450" stroke="#4A3018" strokeWidth={26} fill="none" strokeLinecap="round" />
      <ellipse cx={340} cy={440} rx={240} ry={70} fill="#6E7A34" stroke={INK} strokeWidth={9} />
      <IceLion x={560} y={880} s={0.75} t={t} color="#C89048" /><IceLion x={1050} y={950} s={0.95} t={t + 13} color="#C89048" /><IceLion x={1560} y={870} s={0.7} t={t + 29} flip color="#C89048" />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="LIKE LIONS TODAY" size={84} />
  </g>
);
// S13 (27.9): others aren't sure
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.3, 1.4]}><IceScene t={t} id="ia13" tone="night" snow={0.4} wallTop={480}><IceLion x={900} y={980} s={1.0} t={t} /></IceScene></Cam>
    <Title t={t - 4} text="NOT SURE" size={110} color="#8DF5E4" />
    <g transform={`translate(1450 560) scale(${backOut(clamp((t - 10) / 8))})`}><BigWord x={0} y={60} text="?" size={220} color="#FFE27A" /></g>
  </g>
);
// S14 (29.3): then the saber-tooth cat
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.1, 1.25]}><IceScene t={t} id="ia14" tone="dusk" snow={0.3} wallTop={420}><Smilodon x={lerp(560, 920, easeOut(clamp(t / 40)))} y={950} s={1.35} t={t} walk={1 - clamp((t - 30) / 12)} /></IceScene></Cam>
    <Title t={t - 8} text="SABER-TOOTH CAT" size={100} color="#FF8A6A" />
  </g>
);
// S15 (31.0): Smilodon (photo slot)
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p10" id="smilodon-skull" kind="image" want="Museum Smilodon skull or skeleton with both long saber teeth visible" search="Smilodon skull museum" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.12]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 2} text="SMILODON" size={100} color="#FFE27A" />
  </g>
);
// S16 (32.2): about as heavy as a big tiger
const Tiger: React.FC<{ x: number; y: number; s: number; t: number }> = ({ x, y, s, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <IceLion x={0} y={0} s={1} t={t} color="#E08A34" />
    <path d="M -120 -265 l 14 80 M -60 -270 l 6 95 M 0 -270 l -4 90 M 60 -265 l -14 80" stroke={INK} strokeWidth={14} fill="none" strokeLinecap="round" />
  </g>
);
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 100 860 L 1820 860" stroke="#F6EFE3" strokeWidth={9} />
      <Tiger x={500} y={855} s={1.0} t={t} />
      <Smilodon x={1380} y={855} s={1.0} t={t} />
    </Cam>
    <Caption x={480} y={970} t={t - 2} text="BIG TIGER" size={56} />
    <Caption x={1400} y={970} t={t - 6} text="SMILODON" size={56} color="#FFE27A" />
    <Caption x={960} y={200} t={t - 10} text="ABOUT AS HEAVY" size={84} />
  </g>
);
// S17 (34.15): but built even stronger
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.4, 1.55]}><IceScene t={t} id="ia17" tone="storm" snow={0.3} wallTop={480} trees={false}><Smilodon x={910} y={975} s={1.05} t={t} /></IceScene></Cam>
    <Title t={t} text="EVEN STRONGER" size={100} color="#FF8A6A" />
  </g>
);
// S18 (35.6): arms like a wrestler
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={1150} cy={800} z={[1.75, 1.9]}><IceScene t={t} id="ia18" tone="dusk" snow={0.3} wallTop={500} trees={false}><Smilodon x={910} y={975} s={1.15} t={t} /></IceScene></Cam>
    <Title t={t - 2} text="ARMS LIKE A WRESTLER" size={80} y={990} />
  </g>
);
// S19 (37.2): two teeth as long as your hand
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 16) / 14));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <path d="M 640 260 C 790 420 800 690 690 860 C 660 700 590 480 470 330 Z" fill="#F6EFE3" stroke={INK} strokeWidth={13} strokeLinejoin="round" />
        <g transform={`translate(${lerp(1900, 1260, u)} 590)`}><Hand x={0} y={0} s={1.25} t={t} /></g>
      </Cam>
      <Caption x={960} y={140} t={t - 12} text="TEETH AS LONG AS YOUR HAND" size={72} />
    </g>
  );
};
// S20 (39.35): made to stab deep into prey
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={t > 24 && t < 34 ? `translate(0 ${Math.sin(t * 3) * 12})` : undefined}><Cam t={t} len={len} z={[1.0, 1.15]}><IceBoard t={t} /><CatSkull x={900} y={600} s={1.7} open={1 - 0.75 * easeOut(clamp((t - 14) / 12))} /></Cam></g>
    <Caption x={960} y={170} t={t - 4} text="MADE TO STAB DEEP" size={88} color="#FF8A6A" />
  </g>
);
// S21 (41.6): and finally
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.2, 1.3]}><IceScene t={t} id="ia21" tone="night" snow={0.7} wallTop={460}>{[[620, 800, 1.0, 2], [1320, 790, 0.9, 8], [960, 860, 1.4, 14], [330, 900, 0.8, 18], [1620, 890, 0.9, 22]].map(([x, y, s, at], i) => (t > at ? <Eyes key={i} x={x} y={y} s={s} t={t + i * 9} /> : null))}</IceScene></Cam>
    <Title t={t} text="AND FINALLY..." />
  </g>
);
// S22 (42.5): packs of dire wolves
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.15, 1.05]}><IceScene t={t} id="ia22" tone="storm" snow={0.8} wind={0.4} wallTop={420}><Pack t={t} /></IceScene></Cam>
    <Title t={t - 4} text="DIRE WOLVES" size={120} color="#FFE27A" />
  </g>
);
// S23 (44.35): heavier than gray wolves
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 100 860 L 1820 860" stroke="#F6EFE3" strokeWidth={9} />
      <Wolf x={500} y={855} s={0.95} t={t} color="#9A9CA0" />
      <Wolf x={1330} y={855} s={1.3} t={t + 9} />
    </Cam>
    <Caption x={500} y={970} t={t - 2} text="GRAY WOLF" size={56} />
    <Caption x={1370} y={970} t={t - 6} text="DIRE WOLF" size={56} color="#FFE27A" />
    <Caption x={960} y={190} t={t - 8} text="HEAVIER" size={120} color="#FFE27A" />
  </g>
);
// S24 (46.0): with a stronger bite
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={1180} cy={770} z={[1.8, 2.0]}><IceScene t={t} id="ia24" tone="night" snow={0.5} wallTop={500} trees={false}><Wolf x={900} y={970} s={1.15} t={t} /></IceScene></Cam>
    <Title t={t - 2} text="STRONGER BITE" size={100} y={980} color="#FF8A6A" />
  </g>
);
// S25 (47.55): so here's what you'd expect
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    {(['bear', 'lion'] as const).map((k, i) => <g key={k} transform={`translate(${290 + i * 440} 600) scale(${backOut(clamp((t - i * 5) / 9))})`}><IceIcon kind={k} x={0} y={0} r={190} /></g>)}
    {[0, 1].map((i) => <g key={i} transform={`translate(${1170 + i * 440} 600) scale(${backOut(clamp((t - 10 - i * 5) / 9))})`}><circle r={190} fill="#173F60" stroke="#F6EFE3" strokeWidth={8} />{i === 0 ? <Smilodon x={-22} y={105} s={0.4} /> : <Wolf x={-20} y={105} s={0.43} />}</g>)}
    <Caption x={960} y={200} t={t - 6} text="SO YOU'D EXPECT..." size={84} />
  </g>
);
// S26 (49.35): humans in the middle of all this?
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.3]}><IceScene t={t} id="ia26" tone="night" snow={0.5} wallTop={440} dim={0.15}><BearUp x={330} y={960} s={0.75} t={t} /><IceLion x={1560} y={900} s={0.7} t={t} flip /><Smilodon x={420} y={1060} s={0.7} t={t} /><Wolf x={1520} y={1060} s={0.75} t={t} flip /><FurPerson x={960} y={950} s={0.65} t={t} scared={1} /></IceScene></Cam>
    <Title t={t - 6} text="HUMANS IN THE MIDDLE?" size={80} color="#FFE27A" />
  </g>
);
