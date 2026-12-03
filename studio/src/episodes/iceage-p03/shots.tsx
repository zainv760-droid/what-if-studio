import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, rnd, ShotProps, Footage, Caption, Eyes,
  IceScene, IceLion, BearUp, Mammoth, Sloth, Bison, SpearPoint, FurPerson, NAMap, naPt, BigWord, IceBoard, Pin, Spruce, Shade, Snow } from '../../engine';

// "iceage" part 03: New York under the ice, the cold grassland and its giants, and when people arrived.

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

const City: React.FC = () => (
  <g>
    {[[420, 110, 300], [545, 90, 420], [650, 130, 350], [800, 100, 560], [915, 120, 400], [1050, 90, 640], [1155, 140, 380], [1310, 100, 460], [1425, 120, 290]].map(([x, w, h], i) => (
      <g key={i}>
        <rect x={x} y={900 - h} width={w} height={h} fill={i % 2 ? '#4A5A74' : '#5C6E88'} stroke={INK} strokeWidth={8} />
        {Array.from({ length: Math.floor(h / 60) }).map((_, k) => <path key={k} d={`M ${x + 18} ${900 - h + 34 + k * 56} h ${w - 36}`} stroke="#FFE27A" strokeWidth={12} strokeDasharray="14 16" opacity={0.75} />)}
        {h === 640 ? <path d={`M ${x + w / 2} ${900 - h} v -110`} stroke={INK} strokeWidth={14} /> : null}
      </g>
    ))}
  </g>
);

// S1 (0.0): if a city had stood where New York is today
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceScene t={t} id="c1" tone="dusk" wall={false} snow={0.3} trees={false}><City /></IceScene></Cam>
    <Title t={t - 6} text="WHERE NEW YORK IS TODAY" size={72} />
  </g>
);
// S2 (3.0): it would have been buried
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 26));
  return (
    <g>
      <g transform={`translate(${Math.sin(t * 2.2) * 5 * (1 - u)} 0)`}>
        <Cam t={t} len={len} z={[1.1, 1.14]}>
          <IceScene t={t} id="c2" tone="storm" wall={false} snow={1} trees={false} grass={false}>
            <City />
            <g transform={`translate(${lerp(-1900, 0, u)} 0)`}>
              <path d="M -400 960 L -400 120 L 200 90 L 760 140 L 1250 100 L 1700 170 L 1840 330 L 1800 560 L 1900 760 L 1860 960 Z" fill="#CDEBF7" opacity={0.88} stroke="#47708F" strokeWidth={12} strokeLinejoin="round" />
              <path d="M 300 160 l -60 280 l 50 220 M 900 180 l 40 330 M 1450 170 l -50 260 l 70 300" stroke="#5A93BC" strokeWidth={14} fill="none" strokeLinecap="round" />
            </g>
          </IceScene>
        </Cam>
      </g>
      <Title t={t - 20} text="BURIED" size={150} y={170} color="#FFE27A" />
    </g>
  );
};
// S3 (4.4): but here's the part that surprises people
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.3, 1.45]}><IceScene t={t} id="c3" tone="day" snow={0.3} wallTop={500}><FurPerson x={960} y={990} s={0.72} t={t} scared={0.8} /></IceScene></Cam>
    <Title t={t - 6} text="THE SURPRISE" />
  </g>
);
// S4 (6.9): most of America was not covered in ice
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const m = naPt(-99, 34);
  const a = easeOut(clamp((t - 20) / 20));
  return (
    <g>
      <Cam t={t} len={len} cy={560} z={[1.0, 1.15]}>
        <NAMap t={t} id="c4" ice={1}>
          <ellipse cx={m.x} cy={m.y} rx={330} ry={150} fill="#7BC96A" opacity={a * (0.5 + 0.12 * Math.sin(t / 5))} />
        </NAMap>
      </Cam>
      <Title t={t - 14} text="NOT COVERED IN ICE" y={990} size={72} color="#B8F5A0" />
    </g>
  );
};
// S5 (9.6): south of the ice the land was cold and dry
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 880], [len, 1040]])} cy={700} z={[1.18, 1.18]}><IceScene t={t} id="c5" tone="storm" wallTop={560} snow={0.2} wind={0.3} trees={false} /></Cam>
    <Title t={t - 8} text="COLD AND DRY" size={100} />
  </g>
);
// S6 (12.95): covered in grass
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={940} z={[1.9, 2.05]}><IceScene t={t} id="c6" tone="day" wallTop={500} snow={0} wind={0.2} trees={false} /></Cam>
    <Title t={t - 2} text="GRASS" size={110} />
  </g>
);
// S7 (14.2): with patches of spruce and pine
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.05, 1.2]}>
      <IceScene t={t} id="c7" tone="day" wallTop={400} snow={0.4}>
        {[[520, 870, 0.9], [660, 920, 1.15], [800, 860, 0.7], [1150, 880, 1.0], [1290, 930, 1.25], [1440, 865, 0.8]].map(([x, y, s], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(${backOut(clamp((t - i * 3) / 9))}) translate(${-x} ${-y})`}><Spruce x={x} y={y} s={s} t={t} /></g>
        ))}
      </IceScene>
    </Cam>
    <Title t={t - 8} text="SPRUCE AND PINE" />
  </g>
);
// S8 (16.55): and it was packed with giants
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.15, 1.0]}>
      <IceScene t={t} id="c8" tone="day" wallTop={380} snow={0.4} trees={false}>
        <Mammoth x={430 + t} y={880} s={0.8} t={t} walk={1} />
        <Sloth x={1060} y={860} s={0.62} t={t} />
        <Bison x={1520 - t} y={890} s={0.72} t={t} walk={1} flip />
        <IceLion x={560 + t * 2} y={1050} s={0.55} t={t} walk={1} />
      </IceScene>
    </Cam>
    <Title t={t - 10} text="PACKED WITH GIANTS" />
  </g>
);
// S9 (18.5): scientists have a word for them: megafauna
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    <Caption x={960} y={330} t={t - 4} text="SCIENTISTS CALL THEM" size={60} />
    <g transform={`translate(960 600) scale(${backOut(clamp((t - 38) / 12))})`}><BigWord x={0} y={40} text="MEGAFAUNA" size={200} color="#FFE27A" /></g>
  </g>
);
// S10 (21.6): which simply means giant animals
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Mammoth x={880} y={900} s={1.1} t={t} /><FurPerson x={1620} y={900} s={0.62} t={t} /></Cam>
    <Caption x={960} y={160} t={t - 4} text="MEGA = GIANT" size={90} color="#FFE27A" />
    <Caption x={960} y={1020} t={t - 20} text="FAUNA = ANIMALS" size={70} />
  </g>
);
// S11 (24.45): mammoths
const One: React.FC<{ t: number; len: number; id: string; label: string; tone?: 'day' | 'dusk' | 'storm'; children: React.ReactNode }> = ({ t, len, id, label, tone = 'day', children }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.1]}><IceScene t={t} id={id} tone={tone} wallTop={430} snow={0.4} trees={false}>{children}</IceScene></Cam>
    <Title t={t - 1} text={label} size={110} />
  </g>
);
export const S11: React.FC<ShotProps> = ({ t, len }) => <One t={t} len={len} id="c11" label="MAMMOTHS"><Mammoth x={860} y={960} s={1.2} t={t} walk={0.5} /></One>;
export const S12: React.FC<ShotProps> = ({ t, len }) => <One t={t} len={len} id="c12" label="GIANT SLOTHS" tone="dusk"><Sloth x={960} y={980} s={1.15} t={t} /></One>;
export const S13: React.FC<ShotProps> = ({ t, len }) => <One t={t} len={len} id="c13" label="HUGE BISON" tone="storm"><Bison x={900} y={970} s={1.35} t={t} walk={0.4} /></One>;
// S14 (28.25): and the predators that hunted them
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.1, 1.3]}>
      <IceScene t={t} id="c14" tone="night" snow={0.3} wallTop={480}>
        <IceLion x={520 + t * 3} y={970} s={0.85} t={t} walk={1} />
        <BearUp x={1420} y={950} s={0.7} t={t} />
        <Eyes x={960} y={800} s={1.1} t={t} />
      </IceScene>
    </Cam>
    <Title t={t - 6} text="AND THE PREDATORS" color="#FF8A6A" />
  </g>
);
// S15 (30.25): so where do the humans come in?
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.2, 1.35]}><IceScene t={t} id="c15" tone="dusk" snow={0.3} wallTop={500}><FurPerson x={780} y={990} s={0.68} t={t} spear /></IceScene></Cam>
    <g transform={`translate(1200 600) scale(${backOut(clamp((t - 8) / 10))})`}><BigWord x={0} y={70} text="?" size={300} color="#FFE27A" /></g>
    <Title t={t - 4} text="WHERE DO HUMANS COME IN?" size={74} />
  </g>
);
// S16 (33.2): honestly, nobody fully agrees
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /></Cam>
    {[[480, '23,000?'], [960, '16,000?'], [1440, '13,000?']].map(([x, label], i) => (
      <g key={i} transform={`translate(${x} ${560 + Math.sin(t / 7 + i * 2) * 22}) scale(${backOut(clamp((t - i * 6) / 10))})`}>
        <rect x={-200} y={-90} width={400} height={180} rx={34} fill="#173F60" stroke="#F6EFE3" strokeWidth={7} />
        <BigWord x={0} y={30} text={label as string} size={82} color="#FFE27A" />
      </g>
    ))}
    <Caption x={960} y={220} t={t - 14} text="NOBODY FULLY AGREES" size={82} />
    <Caption x={960} y={860} t={t - 30} text="YEARS AGO" size={50} />
  </g>
);
// S17 (36.4): some scientists think footprints found in New Mexico
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const m = naPt(-106.3, 33);
  return (
    <g>
      <Cam t={t} len={len} cx={m.x} cy={m.y} z={[1.2, 2.2]}><NAMap t={t} id="c17" ice={1}><g opacity={clamp((t - 20) / 6)}><Pin x={m.x} y={m.y} t={t} s={0.65} /></g></NAMap></Cam>
      <Title t={t - 26} text="NEW MEXICO" y={970} size={96} color="#FFE27A" />
    </g>
  );
};
// S18 (39.4): are twenty-one to twenty-three thousand years old (photo slot)
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p03" id="nm-footprints" kind="image" want="Fossil human footprints at White Sands, New Mexico (close view)" search="White Sands fossil human footprints New Mexico NPS" source="Wikimedia Commons / NPS" credit="Photo: <author> / <source>" t={t} zoom={[1.02, 1.14]} len={len} />
    <Shade y={900} h={300} o={0.8} w={1900} />
    <Caption x={960} y={890} t={t - 8} text="21,000 - 23,000 YEARS OLD?" sub="SOME SCIENTISTS THINK SO" size={90} color="#FFE27A" />
  </g>
);
// S19 (41.95): stone tools in Idaho show people there
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const m = naPt(-116, 45.5);
  return (
    <g>
      <Cam t={t} len={len} cx={m.x + 60} cy={m.y} z={[1.7, 2.1]}><NAMap t={t} id="c19" ice={0.95}><g opacity={clamp((t - 8) / 6)}><Pin x={m.x} y={m.y} t={t} s={0.65} /></g></NAMap></Cam>
      <Title t={t - 10} text="IDAHO: STONE TOOLS" y={970} size={80} />
    </g>
  );
};
// S20 (44.35): by about sixteen thousand years ago
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}>
      <IceBoard t={t} />
      <SpearPoint x={520} y={600} s={0.9} rot={-18 + Math.sin(t / 14) * 3} />
    </Cam>
    <Caption x={1290} y={540} t={t - 2} text="16,000" size={220} color="#FFE27A" />
    <Caption x={1290} y={700} t={t - 10} text="YEARS AGO (ABOUT)" size={58} />
  </g>
);
// S21 (45.9): and by around thirteen thousand years ago
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceScene t={t} id="c21" tone="night" snow={0.4} dim={0.45} /></Cam>
    <g transform={`translate(960 520) scale(${backOut(clamp((t - 8) / 10))})`}><BigWord x={0} y={60} text="13,000" size={320} color="#8DF5E4" /></g>
    <Caption x={960} y={760} t={t - 18} text="YEARS AGO (AROUND)" size={68} />
  </g>
);
// S22 (48.4): a culture called Clovis had spread across the continent
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={560} z={[1.0, 1.12]}>
      <NAMap t={t} id="c22" ice={0.9}>
        {Array.from({ length: 16 }).map((_, i) => {
          const p = i === 0 ? naPt(-103, 34) : naPt(-118 + rnd(91, i) * 38, 29 + rnd(92, i) * 16);
          const k = backOut(clamp((t - 8 - i * 3) / 8));
          return k > 0 ? <SpearPoint key={i} x={p.x} y={p.y} s={0.11 * k} rot={(rnd(93, i) - 0.5) * 50} /> : null;
        })}
      </NAMap>
    </Cam>
    <Title t={t - 6} text="CLOVIS" y={970} size={110} color="#FFE27A" />
  </g>
);
// S23 (51.8): known for its sharp stone spear points (photo slot)
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p03" id="clovis-point" kind="image" want="Museum photo of a Clovis fluted stone spear point on a plain background" search="Clovis point fluted spear point museum" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.12]} len={len} />
    <Shade y={930} h={240} o={0.8} w={1700} />
    <Caption x={960} y={950} t={t - 6} text="SHARP STONE SPEAR POINTS" size={72} />
  </g>
);
// S24 (54.45): so the exact date is a fight
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.12]}><IceBoard t={t} /><SpearPoint x={420} y={600} s={0.75} rot={38} /><SpearPoint x={1500} y={600} s={0.75} rot={-38} /></Cam>
    <g transform={`translate(960 530) scale(${backOut(clamp(t / 10))})`}><BigWord x={0} y={60} text="VS" size={230} color="#FF6A5E" /></g>
    <Caption x={960} y={920} t={t - 8} text="THE DATE IS A FIGHT" size={80} />
    <Snow t={t} n={20} />
  </g>
);
