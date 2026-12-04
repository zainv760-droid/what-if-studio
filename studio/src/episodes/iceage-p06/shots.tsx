import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Caption, Cross,
  IceScene, FurPerson, Campfire, SpearPoint, BigWord, IceBoard, Shade, Snow, CoastScene, SkinBoat, CorridorMap, CorridorScene, NAMap, naPt } from '../../engine';

// "iceage" part 06: the corridor's catch, no rescue and no second try, and yet they made it: they were experts.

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
/** A crossed-out "radio" style card on the explainer board. */
const No: React.FC<{ t: number; label: string; children: React.ReactNode }> = ({ t, label, children }) => (
  <g>
    <IceBoard t={t} />
    <g transform={`translate(960 520) scale(${backOut(clamp(t / 10))})`}><circle r={280} fill="#173F60" stroke="#F6EFE3" strokeWidth={9} />{children}</g>
    <Cross x={960} y={520} t={t - 14} s={2.4} />
    <Caption x={960} y={960} t={t - 10} text={label} size={86} />
  </g>
);

// S1 (0.0): a strip of land running south between walls of ice
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.0, 1.25]}><CorridorScene t={t} id="f1" tone="day"><FurPerson x={960} y={900 + t * 0.8} s={0.34} t={t} walk={1} spear /></CorridorScene></Cam>
    <Title t={t - 8} text="LAND BETWEEN ICE WALLS" size={76} />
  </g>
);
// S2 (3.7): but here's the catch
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={620} z={[1.15, 1.22]}><CorridorScene t={t} id="f2" tone="night" snow={0.8} /></Cam>
    <g transform={`translate(960 520) rotate(-6) scale(${backOut(clamp((t - 4) / 9))})`}>
      <rect x={-460} y={-130} width={920} height={260} rx={30} fill="#0A1424" stroke="#FFE27A" strokeWidth={16} />
      <BigWord x={0} y={48} text="THE CATCH" size={130} color="#FFE27A" />
    </g>
  </g>
);
// S3 (5.05): that corridor may have opened up quite late
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={640} cy={440} z={[1.35, 1.55]}><CorridorMap t={t} id="f3" gap={easeOut(clamp((t - 40) / 50))} /></Cam>
    <g transform="translate(1600 430)">
      <circle r={140} fill="#F6EFE3" stroke={INK} strokeWidth={14} />
      <path d="M 0 0 L 0 -100" stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${t * 9})`} />
      <path d="M 0 0 L 0 -64" stroke="#E4572E" strokeWidth={16} strokeLinecap="round" transform={`rotate(${t * 0.8})`} />
    </g>
    <Title t={t - 30} text="MAYBE OPENED QUITE LATE" y={980} size={72} color="#FFE27A" />
  </g>
);
// S4 (8.5): and for a long time it might have been a cold
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.15, 1.28]}><CorridorScene t={t} id="f4" tone="storm" mud={easeOut(clamp((t - 20) / 40))} snow={0.8} /></Cam>
    <Title t={t - 54} text="COLD" size={130} color="#8DF5E4" />
  </g>
);
// S5 (11.2): muddy mess of meltwater and wind
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={860} z={[1.6, 1.75]}><CorridorScene t={t} id="f5" tone="storm" mud={1} snow={0.5} wind={1.3}><g transform="rotate(9 960 960)"><FurPerson x={960} y={950} s={0.46} t={t} walk={0.35} /></g></CorridorScene></Cam>
    <Title t={t - 4} text="MUD, MELTWATER, WIND" size={80} />
  </g>
);
// S6 (13.3): with almost nothing to eat
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <No t={t} label="ALMOST NOTHING TO EAT">
    <path d="M -190 20 C -190 160 190 160 190 20 Z" fill="#B08450" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <ellipse cy={20} rx={190} ry={36} fill="#5A4030" stroke={INK} strokeWidth={10} />
  </No>
);
// S7 (15.05): a road to nowhere
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={620} z={[1.4, 1.05]}><CorridorScene t={t} id="f7" tone="night" mud={0.8} snow={1}><g opacity={0.5 + 0.2 * Math.sin(t / 8)}><ellipse cx={960} cy={640} rx={260} ry={90} fill="#DCE8F0" /></g></CorridorScene></Cam>
    <Title t={t - 4} text="A ROAD TO NOWHERE?" color="#FF8A6A" />
  </g>
);
// S8 (16.6): maybe people used both
const Pair: React.FC<{ t: number; a: boolean; b: boolean }> = ({ t, a, b }) => (
  <g>
    {[[560, 'COAST', a], [1360, 'CORRIDOR', b]].map(([x, label, on], i) => (
      <g key={i} transform={`translate(${x} 560) scale(${backOut(clamp((t - i * 5) / 10))})`}>
        <circle r={230} fill={on ? '#1F6A4A' : '#173F60'} stroke={on ? '#B8F5A0' : '#F6EFE3'} strokeWidth={12} />
        {i === 0 ? <SkinBoat x={0} y={20} s={0.46} t={t} /> : <g><path d="M -150 -90 L -50 -120 L -25 120 L -150 120 Z M 150 -90 L 50 -120 L 25 120 L 150 120 Z" fill="#CDEBF7" stroke={INK} strokeWidth={10} strokeLinejoin="round" /></g>}
        <BigWord x={0} y={345} text={label as string} size={66} />
      </g>
    ))}
  </g>
);
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} /><Pair t={t} a b /></Cam>
    <Caption x={960} y={180} t={t - 4} text="MAYBE BOTH" size={100} color="#B8F5A0" />
  </g>
);
// S9 (18.3): maybe neither
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.08]}><IceBoard t={t} /><Pair t={t + 30} a={false} b={false} /></Cam>
    <Cross x={560} y={560} t={t - 6} s={2} /><Cross x={1360} y={560} t={t - 9} s={2} />
    <Caption x={960} y={180} t={t} text="MAYBE NEITHER" size={100} color="#FF8A6A" />
  </g>
);
// S10 (19.3): and the real route is something we haven't found yet
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={520} z={[1.05, 1.18]}><NAMap t={t} id="f10" ice={1} /></Cam>
    <g transform={`translate(560 360) scale(${backOut(clamp((t - 14) / 12)) * (1 + 0.05 * Math.sin(t / 6))})`}><BigWord x={0} y={90} text="?" size={300} color="#FFE27A" /></g>
    <Title t={t - 24} text="NOT FOUND YET" y={980} />
  </g>
);
// S11 (21.95): nobody knows
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceScene t={t} id="f11" tone="night" snow={0.8} dim={0.4} /></Cam>
    <g transform={`translate(960 560) scale(${backOut(clamp(t / 9))})`}><BigWord x={0} y={50} text="NOBODY KNOWS" size={150} /></g>
  </g>
);
// S12 (23.25): but think about what this means
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.2, 1.42]}><IceScene t={t} id="f12" tone="dusk" snow={0.5} wallTop={470}><Band t={t} x={960} y={980} s={0.58} /></IceScene></Cam>
    <Title t={t - 8} text="THINK ABOUT IT" />
  </g>
);
// S13 (25.2): these travelers couldn't call anyone
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <No t={t} label="NO ONE TO CALL">
    <rect x={-85} y={-170} width={170} height={340} rx={34} fill="#2A2E3A" stroke={INK} strokeWidth={12} />
    <rect x={-62} y={-135} width={124} height={250} rx={12} fill="#8DF5E4" />
    <circle cy={142} r={13} fill="#F6EFE3" />
  </No>
);
// S14 (27.5): they couldn't ask what was ahead
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={660} z={[1.0, 1.2]}>
      <IceScene t={t} id="f14" tone="storm" snow={0.6} wallTop={420}>
        <ellipse cx={1400} cy={720} rx={560} ry={190} fill="#E4EEF4" opacity={0.85} />
        <FurPerson x={600} y={985} s={0.7} t={t} spear />
      </IceScene>
    </Cam>
    <g transform={`translate(1380 640) scale(${backOut(clamp((t - 12) / 10))})`}><BigWord x={0} y={60} text="?" size={260} color="#FFE27A" /></g>
    <Title t={t - 6} text="WHAT'S AHEAD?" />
  </g>
);
// S15 (29.45): if the food ran out
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} /></Cam>
    {[0, 1, 2, 3].map((i) => (
      <g key={i} transform={`translate(${480 + i * 320} 580)`} opacity={t > 8 + i * 7 ? 0.18 : 1}>
        <path d="M -110 -20 C -110 -120 100 -110 110 -10 C 120 100 -110 110 -110 -20 Z" fill="#B0563E" stroke={INK} strokeWidth={11} />
        <path d="M 80 40 L 150 100" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M 80 40 L 150 100" stroke="#F4EAD2" strokeWidth={22} strokeLinecap="round" />
      </g>
    ))}
    <Caption x={960} y={220} t={t - 2} text="FOOD RUNS OUT" size={96} color="#FF8A6A" />
  </g>
);
// S16 (30.8): or the weather turned
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <g transform={`translate(${Math.sin(t * 2.1) * 6} 0)`}><Cam t={t} len={len} cy={760} z={[1.3, 1.4]}><IceScene t={t} id="f16" tone={t < 8 ? 'day' : 'storm'} snow={clamp(t / 14) * 2} wind={clamp(t / 14) * 1.4} dim={clamp((t - 8) / 20) * 0.3}><Band t={t} x={960} y={980} s={0.52} /></IceScene></Cam></g>
    <Title t={t - 10} text="THE WEATHER TURNS" />
  </g>
);
// S17 (32.05): or somebody broke a leg
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={840} z={[1.5, 1.65]}>
      <IceScene t={t} id="f17" tone="dusk" snow={0.6} wallTop={540}>
        <g transform="translate(1180 955) rotate(-78)"><FurPerson x={0} y={0} s={0.7} t={0} scared={0.7} /></g>
        <FurPerson x={700} y={985} s={0.66} t={t} spear />
      </IceScene>
    </Cam>
    <Title t={t - 4} text="A BROKEN LEG" />
  </g>
);
// S18 (33.6): there was no rescue and no second try
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceScene t={t} id="f18" tone="night" snow={0.7} dim={0.45} /></Cam>
    <g transform={`translate(960 400) scale(${backOut(clamp(t / 9))})`}><BigWord x={0} y={50} text="NO RESCUE" size={160} /></g>
    <g transform={`translate(960 680) scale(${backOut(clamp((t - 34) / 9))})`}><BigWord x={0} y={50} text="NO SECOND TRY" size={140} color="#FF6A5E" /></g>
  </g>
);
// S19 (36.4): every mile was a bet with their lives
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 800], [len, 1120]])} cy={720} z={[1.25, 1.25]}>
      <IceScene t={t} id="f19" tone="storm" snow={0.8} wind={0.5} wallTop={440}>
        {Array.from({ length: 11 }).map((_, i) => <ellipse key={i} cx={260 + i * 70} cy={1000 - (i % 2) * 18} rx={15} ry={8} fill="#4A3A2E" opacity={0.7} />)}
        <Band t={t} x={1080 + t * 2} y={975} s={0.44} walk={1} />
      </IceScene>
    </Cam>
    <Title t={t - 12} text="EVERY MILE WAS A BET" />
  </g>
);
// S20 (39.0): and yet they made it
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={700} z={[1.35, 1.1]}>
      <IceScene t={t} id="f20" tone="dusk" snow={0.2} wallTop={560}><Band t={t} x={960} y={960} s={0.62} /></IceScene>
    </Cam>
    <Title t={t - 6} text="THEY MADE IT" size={120} y={170} color="#FFE27A" />
  </g>
);
// S21 (40.45): which tells you something important
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.9, 2.1]}><IceScene t={t} id="f21" tone="dusk" snow={0.4} wallTop={520}><FurPerson x={960} y={990} s={0.75} t={t} spear /></IceScene></Cam>
    <Title t={t - 8} text="SOMETHING IMPORTANT" size={76} />
  </g>
);
// S22 (42.5): these were not desperate wanderers stumbling around
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.15, 1.22]}>
      <IceScene t={t} id="f22" tone="storm" snow={0.8} wind={0.4} dim={0.2}>
        <g transform={`rotate(${Math.sin(t / 9) * 11} 960 980)`}><FurPerson x={960 + Math.sin(t / 17) * 160} y={980} s={0.65} t={t} walk={1} scared={1} /></g>
      </IceScene>
    </Cam>
    <Cross x={960} y={620} t={t - 40} s={2.6} />
    <Title t={t - 16} text="NOT LOST WANDERERS" />
  </g>
);
// S23 (45.8): they were experts
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={680} z={[1.2, 1.08]}><IceScene t={t} id="f23" tone="day" snow={0.4} wallTop={440}><Band t={t} x={960} y={990} s={0.72} /></IceScene></Cam>
    <Title t={t - 2} text="EXPERTS" size={150} y={190} color="#FFE27A" />
  </g>
);
// S24 (47.2): they carried fire
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.5, 1.65]}><IceScene t={t} id="f24" tone="night" snow={0.3} wallTop={520}><Campfire x={960} y={990} s={0.95} t={t} id="f24f" /></IceScene></Cam>
    <Title t={t - 1} text="FIRE" size={130} color="#FFB347" />
  </g>
);
// S25 (48.45): tools
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.1]}><IceBoard t={t} /><SpearPoint x={620} y={610} s={0.85} rot={-24} /><SpearPoint x={960} y={590} s={1.05} /><SpearPoint x={1300} y={610} s={0.85} rot={24} /></Cam>
    <Caption x={960} y={170} t={t} text="TOOLS" size={130} />
  </g>
);
// S26 (49.15): language
const Bubble: React.FC<{ x: number; y: number; t: number; flip?: boolean }> = ({ x, y, t, flip }) => (
  <g transform={`translate(${x} ${y}) scale(${backOut(clamp(t / 7))})`}>
    <path d={`M -170 -100 L 170 -100 Q 210 -100 210 -60 L 210 50 Q 210 90 170 90 L ${flip ? 100 : -60} 90 L ${flip ? 140 : -140} 160 L ${flip ? 30 : -100} 90 L -170 90 Q -210 90 -210 50 L -210 -60 Q -210 -100 -170 -100 Z`} fill="#F6EFE3" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    {[-90, 0, 90].map((dx, i) => <circle key={dx} cx={dx} cy={-4 + Math.sin(t / 3 + i) * 12} r={24} fill="#3F6B8A" />)}
  </g>
);
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={780} z={[1.35, 1.42]}><IceScene t={t} id="f26" tone="dusk" snow={0.3} wallTop={520}><FurPerson x={690} y={990} s={0.62} t={t} /><FurPerson x={1230} y={990} s={0.62} t={t + 12} coat={COATS[1]} /></IceScene></Cam>
    <Bubble x={600} y={360} t={t} /><Bubble x={1330} y={350} t={t - 6} flip />
    <Caption x={960} y={150} t={t} text="LANGUAGE" size={100} />
  </g>
);
// S27 (49.95): and a lifetime of knowledge
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.3, 1.45]}>
      <IceScene t={t} id="f27" tone="night" snow={0.3} wallTop={520}>
        <FurPerson x={700} y={985} s={0.66} t={t} coat={COATS[3]} /><FurPerson x={1190} y={990} s={0.4} t={t + 10} coat={COATS[2]} />
        <Campfire x={960} y={998} s={0.6} t={t} id="f27f" />
      </IceScene>
    </Cam>
    <Title t={t - 8} text="A LIFETIME OF KNOWLEDGE" size={74} />
  </g>
);
// S28 (52.0): across the coldest edge of the planet
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.45, 1.05]}><IceScene t={t} id="f28" tone="night" snow={1} wallTop={360}><Band t={t} x={820 + t * 4} y={950} s={0.3} walk={1} /></IceScene></Cam>
    <Title t={t - 1} text="THE COLDEST EDGE" color="#8DF5E4" />
    <Snow t={t} n={30} />
  </g>
);
