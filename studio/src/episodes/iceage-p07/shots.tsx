import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, rnd, ShotProps, Footage, Caption, Cross,
  IceScene, Mammoth, Sloth, Bison, BearUp, FurPerson, Campfire, BigWord, IceBoard, Shade, Snow, Hand, Needle, Coat, Thermo } from '../../engine';

// "iceage" part 07: the cold. Getting wet, losing your hands, bone needles and the fitted fur coat.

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
const Drops: React.FC<{ t: number; x: number; y: number; w?: number; n?: number }> = ({ t, x, y, w = 420, n = 18 }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const u = (t / 18 + rnd(111, i)) % 1;
    const px = x + (rnd(112, i) - 0.5) * w, py = y + u * 420;
    return <path key={i} d={`M ${px} ${py - 22} C ${px + 18} ${py + 2} ${px + 12} ${py + 18} ${px} ${py + 18} C ${px - 12} ${py + 18} ${px - 18} ${py + 2} ${px} ${py - 22} Z`} fill="#6FCBFF" stroke={INK} strokeWidth={4} opacity={1 - u * 0.7} />;
  })}</g>
);
const Heat: React.FC<{ t: number; x: number; y: number; n: number }> = ({ t, x, y, n }) => (
  <g>{Array.from({ length: n }).map((_, i) => {
    const u = (t / 30 + i / n) % 1, d = i % 2 ? 1 : -1, px = x + d * (100 + u * 190), py = y - 60 + ((i * 83) % 260) - u * 130;
    return <path key={i} d={`M ${px} ${py} q ${d * 26} -26 0 -52 q ${-d * 26} -26 0 -52`} stroke="#FF8A4A" strokeWidth={14} fill="none" strokeLinecap="round" opacity={1 - u} />;
  })}</g>
);

// S1 (0.0): about to walk into a land full of giants
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.2, 1.0]}><IceScene t={t} id="g1" tone="day" wallTop={380} snow={0.4} trees={false}><Mammoth x={1330} y={870} s={0.75} t={t} walk={0.6} /><Sloth x={560} y={850} s={0.55} t={t} /><Band t={t} x={900 + t * 2} y={1010} s={0.4} walk={1} /></IceScene></Cam>
    <Title t={t - 24} text="A LAND OF GIANTS" />
  </g>
);
// S2 (2.75): but the first thing this new land tried to do
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.2, 1.4]}><IceScene t={t} id="g2" tone="storm" snow={0.4 + t / 70} wind={t / 80} wallTop={470}><Band t={t} x={960} y={985} s={0.58} /></IceScene></Cam>
    <Title t={t - 18} text="THE FIRST THING..." />
  </g>
);
// S3 (5.4): was freeze them
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.45, 1.6]}><IceScene t={t} id="g3" tone="night" snow={1.4} wind={1.1} wallTop={500}><Band t={t * 0.3} x={960} y={985} s={0.56} /></IceScene></Cam>
    <rect x={0} y={0} width={1920} height={1080} fill="#BFE6FF" opacity={0.3 * clamp((t - 30) / 20)} />
    <Title t={t - 30} text="FREEZE THEM" size={130} y={180} color="#8DF5E4" />
  </g>
);
// S4 (8.45): let's talk about the cold
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.9} /><Thermo x={480} y={780} level={lerp(0.6, 0.06, easeOut(clamp(t / 36)))} color="#4FA8FF" /></Cam>
    <Caption x={1200} y={580} t={t - 8} text="THE COLD" size={180} color="#8DF5E4" />
  </g>
);
// S5 (10.1): because it was a lot sneakier than any bear
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceScene t={t} id="g5" tone="night" snow={0.9} dim={0.3}><BearUp x={560} y={960} s={0.9} t={t} />
      <g opacity={clamp((t - 20) / 20)}>{[0, 1, 2].map((i) => <path key={i} d={`M ${1850 - t * 5} ${520 + i * 150} q -180 -90 -360 0 t -360 0`} stroke="#BFE6FF" strokeWidth={34} fill="none" strokeLinecap="round" opacity={0.75} />)}</g>
    </IceScene></Cam>
    <Title t={t - 22} text="SNEAKIER THAN A BEAR" />
  </g>
);
// S6 (12.85): here's a simple fact
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 540) scale(${backOut(clamp((t - 2) / 10))})`}><BigWord x={0} y={50} text="SIMPLE FACT" size={150} color="#FFE27A" /></g>
  </g>
);
// S7 (14.25): in freezing wind
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={820} z={[1.6, 1.7]}><IceScene t={t} id="g7" tone="storm" snow={1.2} wind={1.3} wallTop={520}><g transform="rotate(10 960 980)"><FurPerson x={960} y={990} s={0.72} t={t} walk={0.4} /></g></IceScene></Cam>
    <Title t={t - 2} text="FREEZING WIND" />
  </g>
);
// S8 (15.45): getting wet is more dangerous than almost any animal
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <Card x={520} y={600} t={t} r={270}><FurPerson x={0} y={180} s={0.85} t={t} scared={1} /><Drops t={t} x={0} y={-230} w={300} n={10} /></Card>
      <Card x={1420} y={600} t={t - 36} r={220}><BearUp x={0} y={170} s={0.54} t={t} /></Card>
    </Cam>
    <g opacity={clamp((t - 44) / 8)}><BigWord x={975} y={660} text=">" size={220} color="#FFE27A" /></g>
    <Caption x={960} y={180} t={t - 4} text="WET IS MORE DANGEROUS" size={82} color="#8DF5E4" />
    <Caption x={960} y={990} t={t - 48} text="THAN ALMOST ANY ANIMAL" size={54} />
  </g>
);
// S9 (18.9): wet clothes pull heat out of your body far faster
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /><FurPerson x={960} y={960} s={1.5} t={t} coat="#4E4A52" scared={0.6} /><Heat t={t} x={960} y={600} n={16} /><Drops t={t} x={960} y={420} w={260} n={12} /></Cam>
    <Caption x={960} y={160} t={t - 4} text="WET CLOTHES PULL HEAT OUT" size={72} />
  </g>
);
// S10 (21.7): than dry ones
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <FurPerson x={520} y={940} s={1.2} t={t} coat="#4E4A52" scared={0.6} /><Heat t={t * 1.4} x={520} y={640} n={14} />
      <FurPerson x={1400} y={940} s={1.2} t={t} /><Heat t={t * 0.7} x={1400} y={640} n={3} />
    </Cam>
    <Caption x={520} y={170} t={t} text="WET" size={110} color="#8DF5E4" />
    <Caption x={1400} y={170} t={t - 6} text="DRY" size={110} color="#FFE27A" />
  </g>
);
// S11 (23.6): a person who falls through thin ice
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 14) / 16));
  return (
    <g>
      <Cam t={t} len={len} cy={680} z={[1.15, 1.28]}>
        <IceScene t={t} id="g11" tone="storm" snow={0.5} wallTop={400} grass={false} trees={false}>
          <path d="M -400 800 L 2320 800 L 2320 1500 L -400 1500 Z" fill="#CDEBF7" stroke={INK} strokeWidth={7} />
          <ellipse cx={960} cy={940} rx={310 * (0.2 + 0.8 * u)} ry={90 * (0.2 + 0.8 * u)} fill="#1E5272" stroke={INK} strokeWidth={9} />
          <defs><clipPath id="g11c"><rect x={0} y={0} width={1920} height={940} /></clipPath></defs>
          <g clipPath="url(#g11c)"><FurPerson x={960} y={910 + u * 220} s={0.8} t={t} scared={1} /></g>
          {u > 0 ? <path d="M 650 940 l -150 -40 l -90 30 M 1270 950 l 140 30 l 120 -30 M 800 860 l -60 -90 M 1140 865 l 90 -80" stroke="#47708F" strokeWidth={9} fill="none" strokeLinecap="round" opacity={u} /> : null}
          {u > 0.5 ? <Drops t={t} x={960} y={660} w={560} n={14} /> : null}
        </IceScene>
      </Cam>
      <Title t={t - 4} text="THIN ICE" size={110} />
    </g>
  );
};
// S12 (25.75): or gets caught in sleet
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={820} z={[1.55, 1.65]}><IceScene t={t} id="g12" tone="storm" snow={1} wind={0.9} wallTop={520} dim={0.2}><FurPerson x={960} y={990} s={0.72} t={t} scared={0.8} /></IceScene></Cam>
    {Array.from({ length: 60 }).map((_, i) => { const x = ((rnd(113, i) * 2300 - t * 22) % 2300 + 2300) % 2300 - 150; const y = (rnd(114, i) * 1200 + t * 48) % 1200 - 60; return <path key={i} d={`M ${x} ${y} l -22 48`} stroke="#CDEBF7" strokeWidth={6} strokeLinecap="round" />; })}
    <Title t={t - 2} text="SLEET" size={120} />
  </g>
);
// S13 (27.15): can lose control of their hands within minutes
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} snow={0.8} /><Hand x={960} y={750} s={1.15} t={t} cold={easeOut(clamp((t - 8) / 55))} shake={clamp(t / 30)} /></Cam>
    <Caption x={960} y={150} t={t - 6} text="HANDS FAIL" size={100} color="#8DF5E4" />
    <Caption x={1540} y={600} t={t - 54} text="IN MINUTES" size={64} />
  </g>
);
// S14 (29.85): and once your hands stop working
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.15]}><IceBoard t={t} snow={0.8} /><Hand x={620} y={760} cold={1} t={t} shake={0.4} /><Hand x={1300} y={760} cold={1} t={t + 4} shake={0.4} /></Cam>
    <Caption x={960} y={160} t={t - 4} text="HANDS STOP WORKING" size={80} />
  </g>
);
// S15 (31.7): you can't light a fire
const Cant: React.FC<{ t: number; label: string; children: React.ReactNode }> = ({ t, label, children }) => (
  <g>
    <IceBoard t={t} />
    <Card x={960} y={520} t={t + 4} r={290}>{children}</Card>
    <Cross x={960} y={520} t={t - 12} s={2.4} />
    <Caption x={960} y={970} t={t - 4} text={label} size={86} />
  </g>
);
export const S15: React.FC<ShotProps> = ({ t, len }) => <Cant t={t} label="NO FIRE"><Campfire x={0} y={150} s={0.9} t={t} id="g15f" /></Cant>;
// S16 (33.0): you can't fix your clothes
export const S16: React.FC<ShotProps> = ({ t, len }) => <Cant t={t} label="NO REPAIRS"><Coat x={0} y={-180} s={0.58} /></Cant>;
// S17 (34.6): you can't do anything
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.5, 1.8]}><IceScene t={t} id="g17" tone="night" snow={1} wallTop={520}><FurPerson x={960} y={990} s={0.72} t={0} scared={1} /></IceScene></Cam>
    <Title t={t - 4} text="NOTHING" size={130} color="#FF8A6A" />
  </g>
);
// S18 (36.15): so clothing was life
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><g transform={`translate(960 600) scale(${backOut(clamp(t / 12))}) translate(-960 -600)`}><Coat x={960} y={290} s={0.95} /></g></Cam>
    <Caption x={960} y={170} t={t - 8} text="CLOTHING WAS LIFE" size={96} color="#FFE27A" />
  </g>
);
// S19 (37.85): archaeologists have found bone needles (photo slot)
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p07" id="bone-needle" kind="image" want="Museum photo of an Ice Age bone sewing needle with an eye (North America)" search="paleoindian bone needle ice age archaeology" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.12]} len={len} />
    <Shade y={930} h={240} o={0.8} />
    <Caption x={960} y={955} t={t - 20} text="BONE NEEDLES" size={96} />
  </g>
);
// S20 (40.95): at Ice Age sites in this part of the world
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><Needle x={1040} y={560} s={1.15} rot={-16} t={t} /></Cam>
    <Caption x={960} y={960} t={t - 4} text="FOUND AT ICE AGE SITES" size={72} />
  </g>
);
// S21 (42.7): which tells us people were sewing
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const u = clamp(t / 50);
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}>
        <IceBoard t={t} />
        <path d="M -100 560 L 940 560 L 900 1200 L -100 1200 Z M 980 560 L 2020 560 L 2020 1200 L 1020 1200 Z" fill="#8A5E3C" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        {Array.from({ length: 7 }).map((_, i) => (u > i / 7 ? <path key={i} d={`M 880 ${610 + i * 70} L 1045 ${650 + i * 70}`} stroke="#F4EAD2" strokeWidth={16} strokeLinecap="round" /> : null))}
        <Needle x={1330 + Math.sin(t / 4) * 40} y={420 + u * 330} s={0.5} rot={18} t={t} />
      </Cam>
      <Caption x={960} y={210} t={t - 6} text="PEOPLE WERE SEWING" size={90} color="#FFE27A" />
    </g>
  );
};
// S22 (44.6): not just wrapping themselves in skins
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} />
      <g transform="translate(520 620)"><path d="M -210 -240 C -40 -330 190 -250 230 -80 C 300 90 190 300 20 320 C -150 360 -300 210 -240 40 C -310 -80 -290 -180 -210 -240 Z" fill="#9A7450" stroke={INK} strokeWidth={12} /><circle cy={-300} r={80} fill="#C98E68" stroke={INK} strokeWidth={10} /></g>
      <Coat x={1400} y={330} s={0.82} />
    </Cam>
    <Cross x={520} y={600} t={t - 12} s={2} />
    <Caption x={960} y={140} t={t - 4} text="NOT JUST WRAPPED SKINS" size={76} />
  </g>
);
// S23 (47.05): and sewing matters
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.15]}><IceBoard t={t} /><Needle x={1040} y={620} s={1.0} rot={20} t={t * 2} /></Cam>
    <Caption x={960} y={250} t={t} text="SEWING MATTERS" size={110} color="#FFE27A" />
  </g>
);
// S24 (48.35): because every gap lets the wind in
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} />
      <Coat x={1150} y={300} s={1.05} />
      <path d="M 1000 540 l 40 70 l -30 40 l 50 90" stroke="#06131F" strokeWidth={34} fill="none" strokeLinecap="round" />
      {[0, 1, 2].map((i) => { const u = (t / 20 + i / 3) % 1; return <path key={i} d={`M ${180 + u * 620} ${520 + i * 90} q 110 -30 220 0 l -40 -26 m 40 26 l -46 22`} stroke="#BFE6FF" strokeWidth={16} fill="none" strokeLinecap="round" opacity={Math.sin(u * Math.PI)} />; })}
    </Cam>
    <Caption x={960} y={150} t={t - 6} text="EVERY GAP LETS WIND IN" size={78} />
  </g>
);
// S25 (50.75): a fitted coat of animal hide
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={620} z={[1.0, 1.1]}><IceBoard t={t} /><Coat x={960} y={290} s={1.0} stitch={clamp(t / 30)} /></Cam>
    <Caption x={960} y={160} t={t - 4} text="A FITTED HIDE COAT" size={84} />
  </g>
);
// S26 (52.55): with the fur turned inward
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={560} z={[1.05, 1.14]}><IceBoard t={t} /><Coat x={960} y={330} s={1.0} inside={easeOut(clamp(t / 22))} /></Cam>
    <Caption x={960} y={140} t={t - 6} text="FUR TURNED INWARD" size={84} color="#FFE27A" />
  </g>
);
// S27 (54.2): is basically a survival machine
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.35, 1.5]}><IceScene t={t} id="g27" tone="storm" snow={1.3} wind={0.9} wallTop={480}><FurPerson x={960} y={990} s={0.82} t={t} spear /></IceScene></Cam>
    <Title t={t - 8} text="A SURVIVAL MACHINE" color="#FFE27A" />
    <Snow t={t} n={20} />
  </g>
);
