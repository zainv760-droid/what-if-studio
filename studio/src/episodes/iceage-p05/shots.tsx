import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, FurPerson, NAMap, naPt, BigWord, IceBoard, Shade, Snow, CoastScene, SkinBoat, Kelp, Seal, Fish, Bird, CorridorMap, CorridorScene } from '../../engine';

// "iceage" part 05: getting past the ice. Road 1: along the coast in skin boats (kelp highway). Road 2: the ice-free corridor.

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
const coastLine: [number, number][] = [[-165, 58], [-152, 59.5], [-140, 59.5], [-133, 55], [-126, 49], [-124, 44], [-121, 36]];
const CoastRoute: React.FC<{ u: number; t: number }> = ({ u }) => {
  const p = coastLine.map(([lo, la]) => naPt(lo - 2.5, la - 1));
  const d = 'M ' + p.map((q) => `${q.x} ${q.y}`).join(' L ');
  return (
    <g>
      <defs><clipPath id="crt"><rect x={-400} y={-400} width={2720} height={400 + p[0].y - 60 + u * (p[p.length - 1].y - p[0].y + 120)} /></clipPath></defs>
      <g clipPath="url(#crt)"><path d={d} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d={d} stroke="#FFE27A" strokeWidth={13} fill="none" strokeDasharray="26 18" strokeLinecap="round" /></g>
    </g>
  );
};

// S1 (0.0): then comes the real problem
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={560} z={[1.25, 1.05]}><IceScene t={t} id="e1" tone="storm" wallTop={260} snow={0.8} wind={0.4} trees={false}><FurPerson x={960} y={960} s={0.38} t={t} spear /></IceScene></Cam>
    <Title t={t - 6} text="THE REAL PROBLEM" color="#FF8A6A" />
  </g>
);
// S2 (2.15): to go south you have to get past the ice
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={500} z={[1.0, 1.14]}>
      <NAMap t={t} id="e2" ice={1}>
        <g opacity={clamp((t - 8) / 8)}>
          <path d="M 330 210 L 330 330" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 330 210 L 330 330" stroke="#FF6A3D" strokeWidth={18} strokeLinecap="round" />
          <path d="M 280 305 L 330 370 L 380 305 Z" fill="#FF6A3D" stroke={INK} strokeWidth={8} />
        </g>
      </NAMap>
    </Cam>
    <Title t={t - 14} text="GET PAST THE ICE" y={980} />
  </g>
);
// S3 (4.95): and there are two main ideas
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.07]}><IceBoard t={t} /></Cam>
    {[[560, '1', 'THE COAST'], [1360, '2', 'THE MIDDLE']].map(([x, n, label], i) => (
      <g key={i} transform={`translate(${x} 580) scale(${backOut(clamp((t - 8 - i * 14) / 10))})`}>
        <circle r={210} fill="#173F60" stroke="#F6EFE3" strokeWidth={9} />
        <BigWord x={0} y={80} text={n as string} size={230} color="#FFE27A" />
        <BigWord x={0} y={320} text={label as string} size={64} />
      </g>
    ))}
    <Caption x={960} y={190} t={t - 2} text="TWO MAIN IDEAS" size={90} />
  </g>
);
// S4 (7.8): the first is a road along the coast
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={620} cy={480} z={[1.2, 1.4]}><NAMap t={t} id="e4" ice={1}><CoastRoute t={t} u={easeOut(clamp((t - 8) / 50))} /></NAMap></Cam>
    <Title t={t - 6} text="1. ALONG THE COAST" y={980} color="#FFE27A" />
  </g>
);
// S5 (10.15): people may have traveled in boats
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.1, 1.2]}><CoastScene t={t} id="e5"><SkinBoat x={760 + t * 3} y={840} s={0.9} t={t} /></CoastScene></Cam>
    <Title t={t - 6} text="MAYBE BY BOAT" />
  </g>
);
// S6 (12.0): hugging the shore
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cx={kf(t, [[0, 760], [len, 960]])} cy={640} z={[1.2, 1.2]}>
    <CoastScene t={t} id="e6" tone="day"><SkinBoat x={620 + t * 4} y={745} s={0.5} t={t} /></CoastScene>
  </Cam>
);
// S7 (13.15): from one patch of ice-free land to the next
const Patch: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -260 40 C -200 -90 -60 -120 40 -90 C 150 -130 230 -40 270 40 Z" fill="#8E9A5E" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -150 -30 l 30 -100 l 34 96 Z M 90 -55 l 32 -105 l 34 108 Z" fill="#2C5247" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
  </g>
);
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / (len - 6)));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}>
        <CoastScene t={t} id="e7" tone="day" front={false}>
          <Patch x={360} y={790} s={0.95} /><Patch x={1560} y={800} s={1.05} />
          <SkinBoat x={lerp(620, 1230, u)} y={900} s={0.42} t={t} />
        </CoastScene>
      </Cam>
      <Title t={t - 4} text="ONE SAFE PATCH TO THE NEXT" size={70} />
    </g>
  );
};
// S8 (15.95): some researchers call this the kelp highway
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><Kelp t={t} /></Cam>
    <Shade y={500} h={420} o={0.75} w={1700} />
    <Caption x={960} y={440} t={t - 8} text="SOME RESEARCHERS CALL IT" size={54} />
    <Caption x={960} y={610} t={t - 40} text="THE KELP HIGHWAY" size={130} color="#B8F5A0" />
  </g>
);
// S9 (18.65): because kelp forests along the coast would have been... (footage slot)
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p05" id="kelp-forest" kind="video" want="Underwater kelp forest with sunlight and small fish swimming between the stalks" search="kelp forest underwater fish" source="Pexels" credit="Footage: <author> / Pexels" t={t} zoom={[1, 1.08]} len={len} />
    <Shade y={140} h={190} o={0.75} />
    <Caption x={960} y={165} t={t - 6} text="KELP FORESTS" size={90} />
  </g>
);
// S10 (21.65): full of fish
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.08, 1.14]}>
      <Kelp t={t}>
        {Array.from({ length: 11 }).map((_, i) => <Fish key={i} x={200 + (i % 4) * 380 + t * (7 + (i % 3) * 2) - 150} y={330 + (i * 137) % 480} s={0.9 + (i % 3) * 0.25} t={t} c={i % 2 ? '#C9D8E4' : '#FFB347'} />)}
      </Kelp>
    </Cam>
    <Title t={t} text="FISH" size={120} />
  </g>
);
// S11 (22.5): seals and birds
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.05, 1.15]}>
      <CoastScene t={t} id="e11" tone="day" front={false}>
        <path d="M 360 900 L 520 815 L 1100 810 L 1260 900 L 1130 960 L 480 965 Z" fill="#DDF3FC" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <Seal x={690} y={850} s={1.1} t={t} /><Seal x={990} y={880} s={0.75} t={t + 9} flip />
        {[[1250, 420], [1440, 330], [1620, 470], [1060, 300]].map(([x, y], i) => <Bird key={i} x={x - t * 3} y={y} s={0.9} t={t + i * 5} />)}
      </CoastScene>
    </Cam>
    <Title t={t - 4} text="SEALS AND BIRDS" />
  </g>
);
// S12 (24.1): it sounds almost pleasant
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.2, 1.3]}><CoastScene t={t} id="e12" tone="dusk" snow={0}><SkinBoat x={960} y={830} s={0.85} t={t * 0.6} /></CoastScene></Cam>
    <Title t={t - 6} text="SOUNDS PLEASANT..." />
  </g>
);
// S13 (25.7): until you remember the water
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={kf(t, [[0, 700], [len, 900]])} z={[1.3, 1.65]}><CoastScene t={t} id="e13" tone="night" snow={0.5}><SkinBoat x={960} y={780} s={0.55} t={t} /></CoastScene></Cam>
    <Title t={t - 18} text="THE WATER" size={130} color="#8DF5E4" />
  </g>
);
// S14 (27.5): freezing water, right next to the ice
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={700} cy={680} z={[1.35, 1.5]}>
      <CoastScene t={t} id="e14" tone="storm" snow={0.8}>
        {[[520, 800, 70], [820, 880, 50], [330, 905, 90]].map(([x, y, r], i) => <path key={i} d={`M ${x - r} ${y} l ${r * 0.5} ${-r * 0.8} l ${r * 0.9} ${r * 0.15} l ${r * 0.6} ${r * 0.65} Z`} transform={`translate(0 ${Math.sin(t / 11 + i) * 9})`} fill="#DDF3FC" stroke={INK} strokeWidth={8} strokeLinejoin="round" />)}
      </CoastScene>
    </Cam>
    <Title t={t - 4} text="FREEZING WATER" color="#8DF5E4" />
  </g>
);
// S15 (30.0): can take away your strength in minutes
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const k = 1 - 0.9 * easeOut(clamp((t - 6) / 44));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} snow={0.7} /></Cam>
      <FurPerson x={480} y={930} s={1.25} t={t} scared={1} />
      <rect x={840} y={500} width={880} height={130} rx={34} fill="#0A1C2E" stroke="#F6EFE3" strokeWidth={9} />
      <rect x={858} y={518} width={844 * k} height={94} rx={22} fill={k > 0.5 ? '#7BE07A' : k > 0.25 ? '#FFC64D' : '#FF5A4D'} />
      <Caption x={1280} y={450} t={t} text="STRENGTH" size={64} />
      <Caption x={1280} y={760} t={t - 24} text="GONE IN MINUTES" size={60} color="#FF8A6A" />
    </g>
  );
};
// S16 (32.2): picture paddling a small boat made of animal skin
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.35, 1.55]}><CoastScene t={t} id="e16" snow={0.6}><SkinBoat x={960} y={850} s={0.85} t={t} /></CoastScene></Cam>
    <Title t={t - 30} text="A BOAT MADE OF SKIN" />
  </g>
);
// S17 (35.35): with children and elders on board
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={920} cy={790} z={[1.75, 1.9]}><CoastScene t={t} id="e17" snow={0.5} front={false}><SkinBoat x={960} y={870} s={0.9} t={t} /></CoastScene></Cam>
    <Title t={t - 4} text="CHILDREN AND ELDERS" />
  </g>
);
// S18 (37.4): and no map
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    <g transform="translate(960 560)">
      <path d="M -450 -250 L -150 -300 L 150 -250 L 450 -300 L 450 250 L 150 300 L -150 250 L -450 300 Z" fill="#D9C390" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
      <path d="M -150 -300 L -150 250 M 150 -250 L 150 300" stroke="#8A7448" strokeWidth={8} />
    </g>
    <Cross x={960} y={550} t={t - 6} s={2.2} />
    <Caption x={960} y={990} t={t - 8} text="NO MAP" size={100} />
  </g>
);
// S19 (38.45): there are no lifeboats
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    <g transform={`translate(960 540) scale(${backOut(clamp(t / 10))})`}>
      <circle r={240} fill="none" stroke={INK} strokeWidth={150} /><circle r={240} fill="none" stroke="#FF6A3D" strokeWidth={124} />
      <circle r={240} fill="none" stroke="#F6EFE3" strokeWidth={124} strokeDasharray="190 187" />
    </g>
    <Cross x={960} y={540} t={t - 10} s={2.6} />
    <Caption x={960} y={990} t={t - 12} text="NO LIFEBOATS" size={100} />
  </g>
);
// S20 (39.95): if the boat flips, that's it
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const roll = 180 * easeOut(clamp((t - 8) / 28));
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.3, 1.45]}>
        <CoastScene t={t} id="e20" tone="night" snow={0.8}>
          <SkinBoat x={960} y={840} s={0.85} t={t} tip={roll} crew={roll < 55} />
          {roll >= 55 ? [-330, -120, 150, 340].map((dx, i) => <ellipse key={i} cx={960 + dx} cy={900 + (i % 2) * 40} rx={40 + ((t + i * 7) % 20) * 5} ry={10 + ((t + i * 7) % 20)} fill="none" stroke="#DDF3FC" strokeWidth={8} opacity={1 - ((t + i * 7) % 20) / 20} />) : null}
        </CoastScene>
      </Cam>
      <Title t={t - 40} text="THAT'S IT" size={120} color="#FF8A6A" />
    </g>
  );
};
// S21 (42.2): the second idea is a path through the middle
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={450} z={[1.0, 1.2]}><CorridorMap t={t} id="e21" gap={easeOut(clamp((t - 36) / 40))} /></Cam>
    <Title t={t - 6} text="2. THROUGH THE MIDDLE" y={980} color="#FFE27A" />
  </g>
);
// S22 (45.5): at some point the two giant ice sheets in Canada pulled apart
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const w = naPt(-131, 59), e = naPt(-94, 59);
  return (
    <g>
      <Cam t={t} len={len} cx={610} cy={380} z={[1.45, 1.65]}>
        <CorridorMap t={t} id="e22" gap={easeOut(clamp((t - 56) / 50))}>
          <Caption x={w.x} y={w.y} t={t - 30} text="ICE" size={52} />
          <Caption x={e.x} y={e.y} t={t - 36} text="ICE" size={64} />
        </CorridorMap>
      </Cam>
      <Title t={t - 26} text="TWO GIANT ICE SHEETS" y={980} size={72} />
    </g>
  );
};
// S23 (49.7): leaving a gap
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.12]}><CorridorScene t={t} id="e23" tone="day" /></Cam>
    <Title t={t - 4} text="A GAP" size={130} />
  </g>
);
// S24 (50.75): often called the ice-free corridor
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.1, 1.22]}><CorridorScene t={t} id="e24" tone="day"><FurPerson x={960} y={930} s={0.42} t={t} spear /></CorridorScene></Cam>
    <Title t={t - 4} text="THE ICE-FREE CORRIDOR" size={84} color="#FFE27A" />
  </g>
);

// S25 (6.1): ...for how people did it
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={770} z={[1.25, 1.4]}><IceScene t={t} id="e25" tone="dusk" snow={0.5} wallTop={430}><FurPerson x={960} y={985} s={0.7} t={t} spear /></IceScene></Cam>
    <Title t={t - 2} text="HOW?" size={140} />
  </g>
);
// S26 (47.9): ...pulled apart
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={590} cy={430} z={[1.9, 2.1]}><CorridorMap t={t} id="e26" gap={easeOut(clamp(t / 36))} /></Cam>
    <Title t={t - 6} text="THEY PULLED APART" y={980} />
  </g>
);
// S27 (9.0): a road along the coast
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.15]}><CoastScene t={t} id="e27" tone="day" /></Cam>
    <Title t={t - 2} text="THE COAST ROAD" />
  </g>
);
