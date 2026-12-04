import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Caption, Cross,
  IceScene, FurPerson, Campfire, BigWord, IceBoard, Shade, Snow, NAMap, Globe, Thermo, Spruce, Hand, Rabbit, Fuel, FuelKind } from '../../engine';

// "iceage" part 08: fire (carried, protected, rebuilt; burned bone, dung, shrubs), hunger, fat, rabbit starvation.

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
const Lighter: React.FC<{ x: number; y: number; t: number; on: boolean }> = ({ x, y, t, on }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-120} y={0} width={240} height={420} rx={30} fill="#E4572E" stroke={INK} strokeWidth={14} />
    <rect x={-100} y={-90} width={200} height={95} fill="#C9D3DE" stroke={INK} strokeWidth={12} />
    <circle cx={45} cy={-100} r={34} fill="#8C99A8" stroke={INK} strokeWidth={10} />
    {on ? <g transform={`translate(-35 -100) scale(1 ${1 + 0.12 * Math.sin(t / 2)})`}><path d="M 0 -250 C 90 -140 80 -20 0 -10 C -80 -20 -90 -140 0 -250 Z" fill="#FF9A2A" stroke={INK} strokeWidth={9} /><path d="M 0 -140 C 40 -80 35 -25 0 -22 C -35 -25 -40 -80 0 -140 Z" fill="#FFE27A" /></g> : null}
  </g>
);
/** A carried ember bundle: moss and bark wrapped round a glowing coal. */
const Ember: React.FC<{ x: number; y: number; s?: number; t: number }> = ({ x, y, s = 1, t }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={230 + 14 * Math.sin(t / 6)} fill="#FF9A2A" opacity={0.22} />
    <path d="M -190 -30 C -170 130 170 130 190 -30 C 90 30 -90 30 -190 -30 Z" fill="#7A5434" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <ellipse cy={-22} rx={105} ry={46} fill="#FF6A1F" stroke={INK} strokeWidth={9} />
    <ellipse cy={-28} rx={54 + 8 * Math.sin(t / 4)} ry={24} fill="#FFE27A" />
    {[0, 1, 2].map((i) => { const u = (t / 40 + i / 3) % 1; return <circle key={i} cx={(i - 1) * 55 + Math.sin(t / 9 + i) * 20} cy={-70 - u * 220} r={24 + u * 30} fill="#DCE4EA" opacity={0.4 * (1 - u)} />; })}
  </g>
);
const FuelCard: React.FC<{ t: number; kind: FuelKind; label: string }> = ({ t, kind, label }) => (
  <g>
    <IceBoard t={t} />
    <Card x={960} y={540} t={t + 4} r={300}><Fuel kind={kind} x={0} y={0} s={1.35} /></Card>
    <Caption x={960} y={980} t={t} text={label} size={96} />
  </g>
);

// S1 (0.0): then there's fire
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.5, 1.75]}><IceScene t={t} id="h1" tone="night" snow={0.3} wallTop={520}><Campfire x={960} y={990} s={0.95} t={t} id="h1f" /></IceScene></Cam>
    <Title t={t - 6} text="FIRE" size={150} y={180} color="#FFB347" />
  </g>
);
// S2 (1.65): today you flick a lighter
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0} /><Lighter x={960} y={540} t={t} on={t > 26} /></Cam>
    <Caption x={420} y={560} t={t - 2} text="TODAY" size={96} />
  </g>
);
// S3 (3.55): back then
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.1, 1.2]}><IceScene t={t} id="h3" tone="storm" snow={0.8} wind={0.5} wallTop={440} /></Cam>
    <Title t={t} text="BACK THEN" size={120} />
  </g>
);
// S4 (4.35): fire was something you carried
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.45, 1.55]}><IceScene t={t} id="h4" tone="dusk" snow={0.5} wallTop={500}><FurPerson x={860 + t * 2} y={990} s={0.75} t={t} walk={1} /><Ember x={1030 + t * 2} y={810} s={0.38} t={t} /></IceScene></Cam>
    <Title t={t - 6} text="CARRIED" size={120} color="#FFB347" />
  </g>
);
// S5 (6.2): protected
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.2]}><IceBoard t={t} snow={0.9} /><Ember x={960} y={640} s={1.05} t={t} /><Hand x={470} y={830} s={0.8} t={t} /><g transform="translate(2920 0) scale(-1 1)"><Hand x={1470} y={830} s={0.8} t={t} /></g></Cam>
    <Caption x={960} y={170} t={t - 1} text="PROTECTED" size={120} color="#FFB347" />
  </g>
);
// S6 (7.05): and rebuilt with skill
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.6, 1.75]}>
      <IceScene t={t} id="h6" tone="night" snow={0.2} wallTop={520}>
        <FurPerson x={760} y={1000} s={0.64} t={t} />
        <g transform={`translate(1010 995) scale(${easeOut(clamp((t - 14) / 30))}) translate(-1010 -995)`}><Campfire x={1010} y={995} s={0.7} t={t} id="h6f" /></g>
        <path d="M 940 1000 L 1080 978 M 1080 1000 L 940 978" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      </IceScene>
    </Cam>
    <Title t={t - 4} text="REBUILT WITH SKILL" />
  </g>
);
// S7 (8.8): and here's the catch
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.07]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 540) rotate(-6) scale(${backOut(clamp((t - 2) / 9))})`}><rect x={-460} y={-130} width={920} height={260} rx={30} fill="#0A1424" stroke="#FFE27A" strokeWidth={16} /><BigWord x={0} y={48} text="THE CATCH" size={130} color="#FFE27A" /></g>
  </g>
);
// S8 (10.15): on open grassland trees can be scarce
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 820], [len, 1100]])} cy={680} z={[1.2, 1.2]}><IceScene t={t} id="h8" tone="storm" snow={0.3} wind={0.4} wallTop={560} trees={false}><Spruce x={1330} y={850} s={0.5} t={t} /><FurPerson x={760} y={950} s={0.42} t={t} /></IceScene></Cam>
    <Title t={t - 30} text="TREES CAN BE SCARCE" />
  </g>
);
// S9 (13.3): ice age hunters in other parts of the world
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceBoard t={t} /><Globe x={960} y={660} r={310} t={t * 1.5} cold={0.6} /></Cam>
    <Caption x={960} y={170} t={t - 6} text="HUNTERS ELSEWHERE" sub="IN OTHER PARTS OF THE WORLD" size={76} />
  </g>
);
// S10 (15.7): burned bone
export const S10: React.FC<ShotProps> = ({ t }) => <FuelCard t={t} kind="bone" label="BONE" />;
// S11 (16.55): dried dung
export const S11: React.FC<ShotProps> = ({ t }) => <FuelCard t={t} kind="dung" label="DRIED DUNG" />;
// S12 (17.15): and small shrubs when wood ran out
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <FuelCard t={t} kind="shrub" label="SMALL SHRUBS" />
    <g transform={`translate(1560 300) scale(${backOut(clamp((t - 36) / 9))})`}><Fuel kind="wood" x={0} y={0} s={0.8} /><Cross x={0} y={0} t={t - 40} s={1.2} /></g>
    <Caption x={1560} y={500} t={t - 44} text="NO WOOD" size={48} color="#FF8A6A" />
  </g>
);
// S13 (19.5): and it's likely people here did something similar
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={770} z={[1.3, 1.45]}><IceScene t={t} id="h13" tone="night" snow={0.4} wallTop={500}><FurPerson x={690} y={985} s={0.62} t={t} /><FurPerson x={1230} y={985} s={0.6} t={t + 14} coat={COATS[1]} /><Campfire x={960} y={995} s={0.7} t={t} id="h13f" /><Fuel kind="bone" x={1420} y={985} s={0.4} /><Fuel kind="shrub" x={500} y={955} s={0.5} /></IceScene></Cam>
    <Title t={t - 8} text="LIKELY HERE TOO" />
  </g>
);
// S14 (22.2): and if you've ever tried to light a fire
const Damp: React.FC<{ t: number; id: string; wind: number; title: string; at: number }> = ({ t, id, wind, title, at }) => (
  <g>
    <g transform={camT(960, 850, 1.8 + t * 0.001)}>
      <IceScene t={t} id={id} tone="storm" snow={0.7} wind={wind} wallTop={540}>
        <FurPerson x={780} y={1000} s={0.64} t={t} scared={0.4} />
        <Fuel kind="wood" x={1040} y={968} s={0.55} />
        {Math.sin(t / 3) > 0.55 ? <path d="M 1030 930 l 10 -40 l 16 28 l 20 -34 l 4 46 Z" fill="#FFB347" stroke={INK} strokeWidth={5} /> : null}
        {[0, 1, 2].map((i) => { const u = (t / 26 + i / 3) % 1; return <circle key={i} cx={1040 - u * 220 * (0.4 + wind)} cy={915 - u * 90} r={14 + u * 28} fill="#C4CED6" opacity={0.55 * (1 - u)} />; })}
      </IceScene>
    </g>
    <Title t={t - at} text={title} />
  </g>
);
export const S14: React.FC<ShotProps> = ({ t }) => <Damp t={t} id="h14" wind={0.5} title="EVER TRIED THIS?" at={6} />;
// S15 (24.5): in the wind with damp sticks
export const S15: React.FC<ShotProps> = ({ t }) => <Damp t={t + 40} id="h15" wind={1.4} title="WIND + DAMP STICKS" at={42} />;
// S16 (26.1): you already know how hard that is
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={1} /><Fuel kind="wood" x={960} y={760} s={1.5} />{[0, 1, 2, 3].map((i) => { const u = (t / 30 + i / 4) % 1; return <circle key={i} cx={960 + Math.sin(t / 8 + i) * 60 - u * 300} cy={640 - u * 300} r={40 + u * 70} fill="#C4CED6" opacity={0.45 * (1 - u)} />; })}</Cam>
    <Caption x={960} y={180} t={t - 6} text="VERY HARD" size={130} color="#FF8A6A" />
  </g>
);
// S17 (28.4): now add hunger
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.55, 1.7]}><IceScene t={t} id="h17" tone="night" snow={0.8} wallTop={520} dim={0.2}><FurPerson x={960} y={990} s={0.72} t={t} /></IceScene></Cam>
    <Title t={t - 8} text="+ HUNGER" size={140} y={180} color="#FF8A6A" />
  </g>
);
// S18 (29.95): in deep cold your body burns calories just to stay warm
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const k = 1 - 0.78 * clamp(t / (len - 8));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.8} /></Cam>
      <FurPerson x={520} y={940} s={1.3} t={t} />
      <ellipse cx={520} cy={640} rx={90 + 12 * Math.sin(t / 3)} ry={110} fill="#FF7A2A" opacity={0.5} />
      <rect x={860} y={490} width={860} height={150} rx={36} fill="#0A1C2E" stroke="#F6EFE3" strokeWidth={9} />
      <rect x={880} y={510} width={820 * k} height={110} rx={22} fill="#FFC64D" />
      <Caption x={1290} y={430} t={t - 10} text="CALORIES" size={72} />
      <Caption x={1290} y={760} t={t - 30} text="BURNING FAST" size={50} color="#FFB347" />
    </g>
  );
};
// S19 (34.15): and not just any calories
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.07]}><IceBoard t={t} /></Cam>
    <Caption x={960} y={470} t={t - 2} text="NOT JUST ANY" size={110} />
    <Caption x={960} y={650} t={t - 14} text="CALORIES" size={160} color="#FFC64D" />
  </g>
);
// S20 (35.85): fat
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 7))})`}><BigWord x={0} y={130} text="FAT" size={400} color="#FFE27A" /></g>
  </g>
);
// S21 (36.65): fat was gold
const Meat: React.FC<{ x: number; y: number; s?: number; fat: number; gold?: boolean }> = ({ x, y, s = 1, fat, gold }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -280 -40 C -270 -220 200 -230 280 -60 C 340 100 140 210 -80 180 C -250 160 -290 80 -280 -40 Z" fill={gold ? '#FFD15A' : '#F4E3C0'} stroke={INK} strokeWidth={14} />
    <path d="M -280 -40 C -270 -220 200 -230 280 -60 C 340 100 140 210 -80 180 C -250 160 -290 80 -280 -40 Z" fill="#B0463A" stroke={INK} strokeWidth={9} transform={`scale(${1 - fat * 0.34})`} />
    <path d="M -130 -40 q 90 40 180 -10 M -90 60 q 80 20 160 -20" stroke="#F4E3C0" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.3 + fat * 0.7} />
  </g>
);
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><circle cx={960} cy={600} r={420 + 20 * Math.sin(t / 5)} fill="#FFD15A" opacity={0.16} /><Meat x={960} y={610} s={1.15} fat={1} gold /></Cam>
    <Caption x={960} y={180} t={t - 4} text="FAT WAS GOLD" size={120} color="#FFD15A" />
  </g>
);
// S22 (38.1): a lean rabbit won't save you in winter
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={850} z={[1.7, 1.85]}><IceScene t={t} id="h22" tone="storm" snow={1} wallTop={540}><Rabbit x={960} y={985} s={0.8} t={t} /></IceScene></Cam>
    <Title t={t - 8} text="A LEAN RABBIT?" />
    <Cross x={1500} y={580} t={t - 34} s={1.2} />
    <Caption x={960} y={1000} t={t - 38} text="WON'T SAVE YOU IN WINTER" size={60} color="#FF8A6A" />
  </g>
);
// S23 (40.5): in fact
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 540) scale(${backOut(clamp(t / 8))})`}><BigWord x={0} y={55} text="IN FACT..." size={160} /></g>
  </g>
);
// S24 (41.35): people who live mostly on very lean meat can get sick
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Meat x={620} y={600} fat={0.06} /><FurPerson x={1450} y={930} s={1.25} t={t * (t > 90 ? 0.4 : 1)} scared={clamp((t - 84) / 20)} /></Cam>
    <Caption x={620} y={920} t={t - 36} text="VERY LEAN MEAT" size={60} />
    <Caption x={960} y={180} t={t - 94} text="CAN GET SICK" size={110} color="#FF8A6A" />
  </g>
);
// S25 (45.2): even starve while eating plenty
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.1]}><IceBoard t={t} />
      {[[360, 640], [620, 780], [880, 620], [520, 480]].map(([x, y], i) => <g key={i} opacity={clamp((t - 34 - i * 5) / 6)}><Meat x={x} y={y} s={0.48} fat={0.06} /></g>)}
      <g transform="translate(1450 930) scale(0.82 1) translate(-1450 -930)"><FurPerson x={1450} y={930} s={1.25} t={t * 0.4} scared={1} /></g>
    </Cam>
    <Caption x={960} y={170} t={t - 4} text="EVEN STARVE..." size={96} color="#FF8A6A" />
    <Caption x={640} y={1010} t={t - 40} text="WHILE EATING PLENTY" size={58} />
  </g>
);
// S26 (47.7): it even has a name
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><g transform={`translate(960 760) scale(${backOut(clamp(t / 10))}) translate(-960 -760)`}><Rabbit x={960} y={760} s={1.2} t={t} /></g></Cam>
    <Caption x={960} y={220} t={t - 4} text="IT HAS A NAME" size={90} />
  </g>
);
// S27 (49.05): rabbit starvation
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Rabbit x={960} y={900} s={0.9} t={t} /></Cam>
    <Caption x={960} y={250} t={t - 2} text="RABBIT" size={150} />
    <Caption x={960} y={430} t={t - 10} text="STARVATION" size={170} color="#FF6A5E" />
  </g>
);
// S28 (50.5): and there's one more twist about the cold that surprised me
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.0, 1.25]}><IceScene t={t} id="h28" tone="night" snow={0.9} wind={0.3} dim={0.25} wallTop={420}><FurPerson x={760} y={970} s={0.55} t={t} /></IceScene></Cam>
    <g transform={`translate(1240 600) scale(${backOut(clamp((t - 20) / 12))})`}><BigWord x={0} y={90} text="?" size={340} color="#8DF5E4" /></g>
    <Title t={t - 8} text="ONE MORE TWIST" color="#8DF5E4" />
    <Snow t={t} n={20} />
  </g>
);

// S29 (32.1): ...just to stay warm
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.65, 1.8]}><IceScene t={t} id="h29" tone="night" snow={1} wind={0.4} wallTop={540}><ellipse cx={960} cy={780} rx={190 + 18 * Math.sin(t / 4)} ry={250} fill="#FF7A2A" opacity={0.4} /><FurPerson x={960} y={990} s={0.72} t={t} /></IceScene></Cam>
    <Title t={t - 2} text="JUST TO STAY WARM" color="#FFB347" />
  </g>
);
