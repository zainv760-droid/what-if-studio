import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Caption, Cross,
  IceScene, FurPerson, Campfire, BeringMap, berPt, Helix, BigWord, IceBoard, Pin, Shade, Snow } from '../../engine';

// "iceage" part 04: someone had to be first. The road in: Asia, Beringia and the Beringian standstill.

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
const COATS = ['#8A5E3C', '#5E7A8A', '#9A6A50', '#6E6A4A', '#7A4E5A'];
/** A small band walking in single file. */
const Band: React.FC<{ t: number; x: number; y: number; s?: number; walk?: number }> = ({ t, x, y, s = 0.5, walk = 1 }) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => <FurPerson key={i} x={x - i * 250 * s + t * 2 * walk} y={y + (i % 2) * 14} s={s * (i === 2 ? 0.7 : 1 - i * 0.03)} t={t + i * 9} walk={walk} spear={i === 0 || i === 4} coat={COATS[i]} />)}
  </g>
);

// S1 (0.0): but whenever it happened
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={700} z={[1.0, 1.15]}><IceScene t={t} id="d1" tone="dusk" snow={0.4} wallTop={420} /></Cam>
);
// S2 (1.5): someone had to be first
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={770} z={[1.25, 1.45]}><IceScene t={t} id="d2" tone="dusk" snow={0.5} wallTop={460}><FurPerson x={960} y={985} s={0.72} t={t} spear /></IceScene></Cam>
    <Title t={t - 6} text="SOMEONE HAD TO BE FIRST" size={78} />
  </g>
);
// S3 (3.2): someone had to walk into a continent
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={660} z={[1.2, 1.0]}>
    <IceScene t={t} id="d3" tone="day" snow={0.5} wallTop={400}><FurPerson x={420 + t * 6} y={960} s={0.55} t={t} walk={1} spear /></IceScene>
  </Cam>
);
// S4 (6.1): that no human had ever seen
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 820], [len, 1100]])} cy={620} z={[1.2, 1.2]}><IceScene t={t} id="d4" tone="day" snow={0.3} wall={false} /></Cam>
    <Title t={t - 2} text="NEVER SEEN BY HUMANS" size={76} />
  </g>
);
// S5 (7.55): and just getting here was the first test
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceScene t={t} id="d5" tone="storm" snow={1.2} wind={1} dim={0.25}><g transform="rotate(7 700 960)"><FurPerson x={700} y={970} s={0.55} t={t} walk={0.5} /></g></IceScene></Cam>
    <g transform={`translate(1270 560) scale(${backOut(clamp((t - 24) / 12))})`}>
      <rect x={-340} y={-120} width={680} height={240} rx={40} fill="#0E2438" stroke="#FFE27A" strokeWidth={10} />
      <BigWord x={0} y={38} text="TEST #1" size={120} color="#FFE27A" />
    </g>
  </g>
);
// S6 (10.25): let's start with the road in
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><BeringMap t={t} land={0} /></Cam>
    <Title t={t - 4} text="THE ROAD IN" size={110} y={170} />
  </g>
);
// S7 (11.8): because for the first people it may have been the most dangerous part
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.2, 1.45]}><IceScene t={t} id="d7" tone="night" snow={1} wind={0.7}><Band t={t} x={1100} y={975} s={0.48} /></IceScene></Cam>
    <Title t={t - 14} text="FOR THE FIRST PEOPLE" size={76} />
  </g>
);
// S8 (16.1): the story, as scientists understand it
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /></Cam>
    <Caption x={960} y={500} t={t - 2} text="THE STORY" size={150} />
    <Caption x={960} y={680} t={t - 18} text="AS SCIENTISTS UNDERSTAND IT" size={62} color="#8DF5E4" />
  </g>
);
// S9 (18.7): begins in Asia
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const a = berPt(145, 64);
  return (
    <g>
      <Cam t={t} len={len} cx={640} cy={540} z={[1.35, 1.5]}><BeringMap t={t} land={0}><g opacity={clamp((t - 8) / 6)}><Pin x={a.x} y={a.y} t={t} s={0.8} /></g></BeringMap></Cam>
      <Title t={t - 8} text="ASIA" y={960} size={130} color="#FFE27A" />
    </g>
  );
};
// S10 (20.0): groups of people moved east into a region called Beringia
const Route: React.FC<{ u: number }> = ({ u }) => {
  const a = berPt(142, 63), b = berPt(165, 69), c = berPt(187, 64);
  return (
    <g>
      <path d={`M ${a.x} ${a.y} Q ${b.x} ${b.y} ${c.x} ${c.y}`} stroke={INK} strokeWidth={24} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - u)} />
      <path d={`M ${a.x} ${a.y} Q ${b.x} ${b.y} ${c.x} ${c.y}`} stroke="#F6EFE3" strokeWidth={11} fill="none" strokeLinecap="round" strokeDasharray={900} strokeDashoffset={900 * (1 - u)} />
    </g>
  );
};
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  return (
    <g>
      <Cam t={t} len={len} cx={880} cy={540} z={[1.1, 1.2]}>
        <BeringMap t={t} land={0}><Route u={easeOut(clamp((t - 6) / 50))} /></BeringMap>
      </Cam>
      <Title t={t - 4} text="MOVING EAST" y={150} />
      
    </g>
  );
};
// S11 (24.25): the land that once connected Siberia and Alaska
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s = berPt(160, 66), a = berPt(214, 65.5), b = berPt(188, 74);
  return (
    <Cam t={t} len={len} z={[1.0, 1.1]}>
      <BeringMap t={t} land={1}>
        <Caption x={s.x} y={s.y} t={t - 36} text="SIBERIA" size={64} />
        <Caption x={a.x} y={a.y} t={t - 62} text="ALASKA" size={64} />
        <Caption x={b.x} y={b.y} t={t - 8} text="BERINGIA" size={60} color="#FFE27A" />
      </BeringMap>
    </Cam>
  );
};
// S12 (27.85): back when the sea was low enough to leave it exposed
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.15, 1.25]}><BeringMap t={t} land={easeOut(clamp((t - 8) / 50))} /></Cam>
    <Title t={t - 4} text="LOW SEA = DRY LAND" y={990} size={80} />
  </g>
);
// S13 (30.9): and genetic studies suggest something interesting here
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><Helix x={960} y={580} w={1350} a={160} t={t} /></Cam>
    <Caption x={960} y={180} t={t - 4} text="GENETIC STUDIES SUGGEST..." size={72} />
  </g>
);
// S14 (33.85): the ancestors of Native Americans
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.15, 1.3]}><IceScene t={t} id="d14" tone="dusk" snow={0.5} wallTop={470}><Band t={t} x={1330} y={975} s={0.55} walk={0.3} /></IceScene></Cam>
    <Title t={t - 8} text="ANCESTORS OF NATIVE AMERICANS" size={68} />
  </g>
);
// S15 (37.0): may have spent thousands of years living in that region
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.35, 1.25]}>
      <IceScene t={t} id="d15" tone="night" snow={0.6} wallTop={500}>
        <FurPerson x={730} y={975} s={0.58} t={t} coat={COATS[1]} /><FurPerson x={1190} y={975} s={0.6} t={t + 14} coat={COATS[0]} /><FurPerson x={1340} y={970} s={0.38} t={t + 30} coat={COATS[2]} />
        <Campfire x={960} y={995} s={0.75} t={t} id="d15f" />
      </IceScene>
    </Cam>
    <Title t={t - 10} text="THOUSANDS OF YEARS?" />
  </g>
);
// S16 (38.85): cut off from everyone else
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const c = berPt(188, 63);
  const a = easeOut(clamp((t - 4) / 16));
  return (
    <g>
      <Cam t={t} len={len} z={[1.15, 1.25]}>
        <BeringMap t={t}>
          <ellipse cx={c.x} cy={c.y} rx={260 + (1 - a) * 200} ry={300 + (1 - a) * 200} fill="none" stroke="#8DF5E4" strokeWidth={16} strokeDasharray="40 26" strokeDashoffset={-t * 2} opacity={a} />
          <FurPerson x={c.x} y={c.y + 90} s={0.4} t={t} />
        </BeringMap>
      </Cam>
      <Title t={t - 10} text="CUT OFF" y={980} size={100} />
    </g>
  );
};
// S17 (40.4): before moving south
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.15]}><IceScene t={t} id="d17" tone="day" snow={0.6} wallTop={420}><Band t={t} x={1100} y={960} s={0.45} walk={1.4} /></IceScene></Cam>
    <Title t={t - 6} text="BEFORE MOVING SOUTH" />
  </g>
);
// S18 (41.9): scientists call this idea the Beringian standstill
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.6} /></Cam>
    <Caption x={960} y={320} t={t - 4} text="SCIENTISTS CALL THIS IDEA" size={60} />
    <Caption x={960} y={560} t={t - 26} text="THE BERINGIAN" size={130} color="#8DF5E4" />
    <Caption x={960} y={740} t={t - 38} text="STANDSTILL" size={160} color="#FFE27A" />
  </g>
);
// S19 (46.0): it's still debated
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.04, 1.1]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 540) rotate(-7) scale(${backOut(clamp(t / 9))})`}>
      <rect x={-560} y={-140} width={1120} height={280} rx={30} fill="none" stroke="#FF6A5E" strokeWidth={22} />
      <BigWord x={0} y={50} text="STILL DEBATED" size={124} color="#FF6A5E" />
    </g>
  </g>
);
// S20 (47.15): but it paints a picture of a small, tough group
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.2, 1.38]}><IceScene t={t} id="d20" tone="storm" snow={0.9} wind={0.5} wallTop={480}><Band t={t} x={1330} y={980} s={0.58} walk={0} /></IceScene></Cam>
    <Title t={t - 46} text="SMALL AND TOUGH" size={90} />
  </g>
);
// S21 (50.15): waiting out the ice age at the top of the world
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.6, 1.0]}>
      <IceScene t={t} id="d21" tone="night" snow={0.8} wallTop={380}>
        <FurPerson x={850} y={935} s={0.28} t={t} coat={COATS[1]} /><FurPerson x={1085} y={935} s={0.28} t={t + 15} />
        <Campfire x={965} y={945} s={0.38} t={t} id="d21f" />
      </IceScene>
    </Cam>
    <Title t={t - 24} text="AT THE TOP OF THE WORLD" size={72} />
    <Snow t={t} n={30} />
  </g>
);

// S22 (13.95): ...the most dangerous part of all
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.7, 1.9]}><IceScene t={t} id="d22" tone="night" snow={1.3} wind={1.1} dim={0.15}><FurPerson x={960} y={1000} s={0.75} t={t * 1.4} walk={0.4} scared={1} /></IceScene></Cam>
    <Title t={t - 4} text="THE MOST DANGEROUS?" color="#FF8A6A" />
  </g>
);
// S23 (22.1): ...a region called Beringia
export const S23: React.FC<ShotProps> = ({ t, len }) => {
  const c = berPt(188, 63);
  return (
    <g>
      <Cam t={t} len={len} cx={c.x} cy={c.y} z={[1.25, 1.55]}><BeringMap t={t} land={clamp(t / 18)}><Route u={1} /></BeringMap></Cam>
      <Title t={t - 28} text="BERINGIA" y={960} size={130} color="#FFE27A" />
    </g>
  );
};
// S24 (43.85): the Beringian standstill: a group that stays put
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const c = berPt(188, 64);
  return (
    <g>
      <Cam t={t} len={len} cx={c.x} cy={c.y} z={[1.35, 1.45]}>
        <BeringMap t={t}>
          <Campfire x={c.x} y={c.y + 70} s={0.35} t={t} id="d24f" />
          <FurPerson x={c.x - 110} y={c.y + 80} s={0.32} t={t} /><FurPerson x={c.x + 110} y={c.y + 80} s={0.32} t={t + 12} coat={COATS[1]} />
        </BeringMap>
      </Cam>
      <Title t={t - 4} text="BERINGIAN STANDSTILL" y={980} size={80} color="#8DF5E4" />
    </g>
  );
};
