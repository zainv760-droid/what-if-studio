import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption,
  IceScene, Mammoth, Bison, IceLion, BearUp, BearWalk, FurPerson, Campfire, IceIcon, BigWord, IceBoard, Measure, Shade, Snow, Spruce, Eyes } from '../../engine';

// "iceage" part 09: the generous side of the ice age (grass -> herds -> predators -> people), then the giant short-faced bear.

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
const Herd: React.FC<{ t: number; walk?: number }> = ({ t, walk = 1 }) => (
  <g>
    {[[250, 830, 0.3], [520, 815, 0.26], [820, 835, 0.32], [1130, 812, 0.25], [1430, 838, 0.31], [1700, 820, 0.28]].map(([x, y, s], i) => <Bison key={`a${i}`} x={x + t * 1.2} y={y} s={s} t={t + i * 7} walk={walk} />)}
    {[[380, 935, 0.5], [900, 960, 0.56], [1480, 940, 0.5]].map(([x, y, s], i) => <Bison key={`b${i}`} x={x + t * 2} y={y} s={s} t={t + i * 13} walk={walk} />)}
  </g>
);
/** The chain grass -> herds -> predators -> people. `n` links are lit. */
const Chain: React.FC<{ t: number; n: number }> = ({ t, n }) => (
  <g>
    <IceBoard t={t} />
    {['GRASS', 'HERDS', 'PREDATORS', 'PEOPLE'].slice(0, n).map((label, i) => {
      const x = 270 + i * 460, last = i === n - 1;
      return (
        <g key={label}>
          {i > 0 ? <g opacity={last ? clamp(t / 8) : 1}><path d={`M ${x - 295} 560 L ${x - 195} 560`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M ${x - 295} 560 L ${x - 195} 560 l -34 -30 m 34 30 l -34 30`} stroke="#FFE27A" strokeWidth={17} fill="none" strokeLinecap="round" /></g> : null}
          <g transform={`translate(${x} 560) scale(${last ? backOut(clamp((t - 6) / 10)) : 1})`}>
            <circle r={170} fill="#173F60" stroke="#F6EFE3" strokeWidth={8} />
            {i === 0 && <path d="M -90 80 Q -100 -10 -120 -70 M -45 90 Q -45 -20 -35 -100 M 5 90 Q 10 0 25 -85 M 50 90 Q 55 10 90 -70 M 90 85 Q 100 30 125 -20" stroke="#D9BE7C" strokeWidth={17} fill="none" strokeLinecap="round" />}
            {i === 1 && <Bison x={-14} y={85} s={0.37} />}
            {i === 2 && <IceLion x={-18} y={90} s={0.36} />}
            {i === 3 && <FurPerson x={0} y={125} s={0.58} t={t} />}
          </g>
          <Caption x={x} y={830} t={last ? t - 10 : 99} text={label} size={46} />
        </g>
      );
    })}
  </g>
);

// S1 (0.0): in some ways
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={700} z={[1.0, 1.1]}><IceScene t={t} id="i91" tone="dusk" snow={0.3} wallTop={430} /></Cam>
);
// S2 (1.25): the ice age made this land more generous
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.2, 1.02]}><IceScene t={t} id="i92" tone="day" snow={0.3} wallTop={420}><Herd t={t} /></IceScene></Cam>
    <Title t={t - 30} text="MORE GENEROUS" size={104} color="#B8F5A0" />
  </g>
);
// S3 (3.75): not less
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.35, 1.45]}><IceScene t={t} id="i93" tone="day" snow={0.2} wallTop={460}><Herd t={t + 70} /></IceScene></Cam>
    <Title t={t} text="NOT LESS" size={120} />
  </g>
);
// S4 (4.75): all that grass fed enormous herds
export const S4: React.FC<ShotProps> = ({ t, len }) => <g><Chain t={t - 12} n={2} /><Caption x={960} y={210} t={t - 2} text="GRASS FED THE HERDS" size={80} /></g>;
// S5 (7.3): those herds fed predators
export const S5: React.FC<ShotProps> = ({ t }) => <g><Chain t={t} n={3} /><Caption x={960} y={210} t={t - 2} text="HERDS FED PREDATORS" size={80} /></g>;
// S6 (9.2): and those animals fed people
export const S6: React.FC<ShotProps> = ({ t }) => <g><Chain t={t} n={4} /><Caption x={960} y={210} t={t - 2} text="AND THEY FED PEOPLE" size={80} color="#B8F5A0" /></g>;
// S7 (11.15): so the cold wasn't only a killer
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.3, 1.45]}><IceScene t={t} id="i97" tone="night" snow={1.2} wind={0.7} wallTop={480}><FurPerson x={960} y={990} s={0.66} t={t} spear /></IceScene></Cam>
    <Title t={t - 10} text="NOT ONLY A KILLER" color="#8DF5E4" />
  </g>
);
// S8 (13.35): it was also the reason there was so much food walking around
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 780], [len, 1140]])} cy={720} z={[1.25, 1.25]}><IceScene t={t} id="i98" tone="day" snow={0.5} wallTop={430} trees={false}><Mammoth x={560 + t} y={860} s={0.6} t={t} walk={1} /><Bison x={1080 + t * 1.6} y={900} s={0.6} t={t} walk={1} /><Mammoth x={1560 + t} y={850} s={0.45} t={t + 20} walk={1} /><Bison x={720 + t * 2} y={990} s={0.45} t={t + 9} walk={1} /></IceScene></Cam>
    <Title t={t - 26} text="FOOD ON THE HOOF" color="#B8F5A0" />
  </g>
);
// S9 (16.85): that's the pattern of this whole world
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
      <g transform={`translate(960 600) rotate(${t * 1.6})`}>
        {[0, 180].map((r) => <g key={r} transform={`rotate(${r})`}><path d="M 0 -270 A 270 270 0 0 1 264 56" stroke={INK} strokeWidth={62} fill="none" strokeLinecap="round" /><path d="M 0 -270 A 270 270 0 0 1 264 56" stroke={r ? '#FF8A6A' : '#B8F5A0'} strokeWidth={40} fill="none" strokeLinecap="round" /><path d="M 210 40 L 262 130 L 322 52 Z" fill={r ? '#FF8A6A' : '#B8F5A0'} stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>)}
      </g>
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="THE PATTERN" size={110} />
  </g>
);
// S10 (19.15): everything that could kill you
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.3, 1.45]}><IceScene t={t} id="i910" tone="night" snow={0.5} wallTop={480} dim={0.15}><BearUp x={600} y={970} s={0.75} t={t} /><IceLion x={1400} y={975} s={0.72} t={t} flip /><FurPerson x={960} y={995} s={0.55} t={t} scared={1} /></IceScene></Cam>
    <Title t={t - 6} text="COULD KILL YOU" color="#FF8A6A" />
  </g>
);
// S11 (21.0): was also something you couldn't live without
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={790} z={[1.45, 1.35]}><IceScene t={t} id="i911" tone="dusk" snow={0.3} wallTop={500}><FurPerson x={760} y={990} s={0.62} t={t} /><FurPerson x={1180} y={990} s={0.42} t={t + 12} coat={COATS[2]} /><Campfire x={960} y={998} s={0.6} t={t} id="i911f" /></IceScene></Cam>
    <Title t={t - 14} text="YOU COULDN'T LIVE WITHOUT" size={70} color="#B8F5A0" />
  </g>
);
// S12-S14 (23.35 / 24.25 / 25.25): the cold. The animals. The open land.
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.12]}><IceScene t={t} id="i912" tone="night" snow={1.5} wind={0.8} wallTop={380} /></Cam>
    <Title t={t} text="THE COLD" size={130} color="#8DF5E4" />
  </g>
);
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={690} z={[1.1, 1.2]}><IceScene t={t} id="i913" tone="day" snow={0.3} wallTop={420} trees={false}><Mammoth x={800} y={940} s={0.9} t={t} walk={1} /><IceLion x={1480} y={990} s={0.65} t={t} walk={1} flip /></IceScene></Cam>
    <Title t={t} text="THE ANIMALS" size={120} />
  </g>
);
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 880], [len, 1060]])} cy={700} z={[1.15, 1.15]}><IceScene t={t} id="i914" tone="dusk" snow={0.1} wind={0.3} wallTop={620} trees={false} /></Cam>
    <Title t={t} text="THE OPEN LAND" size={110} color="#FFE27A" />
  </g>
);
// S15 (26.45): and speaking of animals
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    {(['lion', 'bear', 'mammoth'] as const).map((k, i) => <g key={k} transform={`translate(${480 + i * 480} 560) scale(${backOut(clamp((t - i * 5) / 9))})`}><IceIcon kind={k} x={0} y={0} r={180} /></g>)}
    <Caption x={960} y={190} t={t - 4} text="SPEAKING OF ANIMALS..." size={76} />
  </g>
);
// S16 (27.9): it's time to meet the ones you've been waiting for
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.15, 1.35]}><IceScene t={t} id="i916" tone="night" snow={0.6} wallTop={470} dim={0.2}>{[[520, 790, 1.2, 6], [1450, 760, 1.0, 20], [980, 700, 1.5, 36]].map(([x, y, s, at], i) => (t > at ? <Eyes key={i} x={x} y={y} s={s} t={t + i * 8} c={i === 2 ? '#FF6A3D' : '#FFE27A'} /> : null))}</IceScene></Cam>
    <Title t={t - 18} text="TIME TO MEET THEM" />
  </g>
);
// S17 (30.6): let's start at the top of the food chain
const Pyramid: React.FC<{ t: number }> = ({ t }) => (
  <g>
    {[['PLANTS', 640, '#8E9A5E'], ['HERDS', 480, '#B08450'], ['?', 320, '#FF6A5E']].map(([label, w, c], i) => (
      <g key={i} transform={`translate(960 ${880 - i * 190})`}>
        <path d={`M ${-(w as number)} 90 L ${-(w as number) + 130} -90 L ${(w as number) - 130} -90 L ${w} 90 Z`} fill={c as string} stroke={INK} strokeWidth={11} strokeLinejoin="round" opacity={i === 2 ? 0.75 + 0.25 * Math.sin(t / 4) : 1} />
        <BigWord x={0} y={30} text={label as string} size={84} />
      </g>
    ))}
  </g>
);
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={520} z={[1.0, 1.18]}><IceBoard t={t} /><Pyramid t={t} /></Cam>
    <Title t={t - 4} text="TOP OF THE FOOD CHAIN" size={72} y={120} />
  </g>
);
// S18 (32.95): and I'll warn you, the first one is a monster
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={t > 28 ? `translate(${Math.sin(t * 2.4) * 8} 0)` : undefined}><Cam t={t} len={len} cy={650} z={[1.05, 1.28]}><IceScene t={t} id="i918" tone="night" snow={0.7} wallTop={420} dim={0.2}><BearUp x={960} y={1085} s={0.95} t={t} sil="#120C14" /><Eyes x={960} y={576} s={0.8} t={t} c="#FF6A3D" /></IceScene></Cam></g>
    <Title t={t - 28} text="A MONSTER" size={130} color="#FF6A5E" />
  </g>
);
// S19 (35.7): it's called the giant short-faced bear
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.1]}><IceScene t={t} id="i919" tone="day" snow={0.4} wallTop={420} trees={false}><BearWalk x={880 + t} y={940} s={1.35} t={t} walk={0.6} legs={1.4} /></IceScene></Cam>
    <Title t={t - 4} text="GIANT SHORT-FACED BEAR" size={82} color="#FFE27A" />
  </g>
);
// S20 (38.25): estimates for the biggest males go up to around (photo slot)
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p09" id="short-faced-bear" kind="image" want="Museum skeleton of a giant short-faced bear (Arctodus simus)" search="Arctodus simus skeleton museum" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.12]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 8} text="BIGGEST MALES: ESTIMATES" size={70} />
  </g>
);
// S21 (41.8): nine hundred kilograms
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><BearWalk x={560} y={900} s={1.1} t={0} legs={1.4} /></Cam>
    <g transform={`translate(1400 540) scale(${backOut(clamp(t / 9))})`}><BigWord x={0} y={50} text="900 KG" size={190} color="#FFE27A" /></g>
    <Caption x={1400} y={740} t={t - 12} text="UP TO AROUND" size={56} />
  </g>
);
// S22 (43.15): nearly two thousand pounds
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.08, 1.14]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 520) scale(${backOut(clamp(t / 9))})`}><BigWord x={0} y={60} text="2,000 LB" size={290} color="#FFE27A" /></g>
    <Caption x={960} y={780} t={t - 10} text="NEARLY" size={80} />
  </g>
);
// S23 (45.25): that's roughly twice a big grizzly
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 100 880 L 1820 880" stroke="#F6EFE3" strokeWidth={9} />
      <BearWalk x={460} y={875} s={0.85} t={t} legs={1} color="#8A6038" hump />
      <BearWalk x={1360} y={875} s={1.2} t={t} legs={1.4} />
    </Cam>
    <Caption x={460} y={975} t={t - 4} text="BIG GRIZZLY" size={54} />
    <Caption x={1380} y={975} t={t - 10} text="SHORT-FACED BEAR" size={54} color="#FFE27A" />
    <Caption x={960} y={180} t={t - 16} text="ROUGHLY TWICE" size={100} color="#FFE27A" />
  </g>
);
// S24 (47.5): its legs were long
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.2, 1.3]}><IceScene t={t} id="i924" tone="storm" snow={0.4} wallTop={430} trees={false}><BearWalk x={900} y={985} s={1.1} t={t} walk={1} legs={1.5} /></IceScene></Cam>
    <Title t={t - 2} text="LONG LEGS" size={110} />
  </g>
);
// S25 (48.85): which made it taller than any bear alive today
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <path d="M 100 920 L 1820 920" stroke="#F6EFE3" strokeWidth={9} />
      <BearWalk x={460} y={915} s={0.85} t={t} color="#8A6038" hump />
      <BearWalk x={1320} y={915} s={1.2} t={t} legs={1.5} />
      <path d="M 200 450 L 1750 450" stroke="#FFE27A" strokeWidth={8} strokeDasharray="26 20" opacity={clamp((t - 20) / 8)} />
    </Cam>
    <Caption x={960} y={170} t={t - 6} text="TALLER THAN ANY BEAR TODAY" size={74} />
  </g>
);
// S26 (51.7): and on its back legs
export const S26: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 4) / 22));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.05]}>
        <IceScene t={t} id="i926" tone="dusk" snow={0.4} wallTop={520} trees={false}>
          <g transform={`translate(960 1010) scale(1 ${0.6 + 0.4 * u}) translate(-960 -1010)`}><BearUp x={960} y={1010} s={1.18} t={t} /></g>
          <FurPerson x={1420} y={1010} s={0.8} t={t} scared={1} />
        </IceScene>
      </Cam>
      <Title t={t - 8} text="ON ITS BACK LEGS" y={120} size={78} />
    </g>
  );
};
// S27 (53.1): some estimates say
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={430} z={[1.5, 1.6]}><IceScene t={t} id="i927" tone="dusk" snow={0.4} wallTop={520} trees={false}><BearUp x={960} y={1010} s={1.18} t={t} /></IceScene></Cam>
    <Title t={t - 2} text="SOME ESTIMATES SAY..." y={990} size={70} />
  </g>
);
// S28 (54.35): it could reach over ten feet
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.03]}>
      <IceScene t={t} id="i928" tone="dusk" snow={0.4} wallTop={520} trees={false}><BearUp x={720} y={1010} s={1.25} t={t} /><FurPerson x={300} y={1010} s={0.8} t={t} /></IceScene>
      <Measure x1={1110} y1={1005} x2={1110} y2={235} a={easeOut(clamp(t / 14))} />
    </Cam>
    <Caption x={1520} y={560} t={t - 4} text="10+ FT" size={170} color="#FFE27A" />
    <Snow t={t} n={20} />
  </g>
);
