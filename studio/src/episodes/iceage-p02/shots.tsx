import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Caption, Cross,
  IceScene, IceLion, FurPerson, Campfire, NAMap, naPt, BigWord, Measure, IceBoard, Thermo, SeaCut, Globe, Pin, Shade, Snow } from '../../engine';

// "iceage" part 02: the promise, the grave in Montana, and the Last Glacial Maximum.

const INK = '#0A0812';
const Cam: React.FC<{ t: number; len: number; cx?: number; cy?: number; z: [number, number]; children: React.ReactNode }> = ({ t, len, cx = 960, cy = 600, z, children }) => (
  <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>{children}</g>
);
const Title: React.FC<{ t: number; text: string; sub?: string; y?: number; size?: number; color?: string }> = ({ t, text, sub, y = 140, size = 86, color }) => (
  <g>
    {t >= 0 ? <Shade y={y - 15} h={sub ? 260 : 180} /> : null}
    <Caption x={960} y={y} t={t} text={text} sub={sub} size={size} color={color} />
  </g>
);

// S1 (0.0): why the worst moment to be human in Ice Age America...
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.1, 1.35]}>
      <IceScene t={t} id="b1" tone="night" snow={0.6} wind={0.2}>
        <FurPerson x={960} y={980} s={0.65} t={t} />
        <Campfire x={1170} y={990} s={0.55} t={t} id="b1f" />
      </IceScene>
    </Cam>
    <Title t={t - 30} text="THE WORST MOMENT" />
  </g>
);
// S2 (3.85): might not have been a moment of danger
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}>
      <IceScene t={t} id="b2" tone="day" snow={0.2} wallTop={450}>
        <IceLion x={980} y={950} s={1.15} t={t} />
      </IceScene>
    </Cam>
    <Cross x={1040} y={640} t={t - 40} s={2.1} />
    <Title t={t - 30} text="NOT A MOMENT OF DANGER" />
  </g>
);
// S3 (6.85): but the moment the very first person stepped onto this land
const Print: React.FC<{ x: number; y: number; r: number; s?: number }> = ({ x, y, r, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
    <ellipse rx={46} ry={80} fill="#7FA7C4" stroke="#47708F" strokeWidth={8} />
    <ellipse cy={116} rx={34} ry={30} fill="#7FA7C4" stroke="#47708F" strokeWidth={8} />
  </g>
);
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}>
      <rect x={-400} y={-400} width={2720} height={1880} fill="#D9EEF8" />
      <path d="M -400 300 Q 600 220 1200 330 T 2320 300" stroke="#BBDBEC" strokeWidth={26} fill="none" />
      {[[520, 960, 68], [760, 760, 52], [1010, 720, 70], [1240, 520, 54], [1500, 480, 66]].map(([x, y, r], i) => (t > 6 + i * 14 ? <Print key={i} x={x} y={y} r={r} /> : null))}
      <Snow t={t} n={70} />
    </Cam>
    <Title t={t - 24} text="THE FIRST STEP" y={160} size={100} />
  </g>
);
// S4 (10.4): there's also a small grave in Montana
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const m = naPt(-110.5, 46);
  return (
    <g>
      <Cam t={t} len={len} cx={m.x} cy={m.y} z={[1.0, 2.0]}>
        <NAMap t={t} id="b4" ice={0}>
          <g opacity={clamp((t - 10) / 6)}><Pin x={m.x} y={m.y} t={t} s={0.7} /></g>
        </NAMap>
      </Cam>
      <Title t={t - 20} text="MONTANA" y={960} size={100} color="#FFE27A" />
    </g>
  );
};
// S5 (12.45): that explains all of it. We'll get there.
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={820} z={[1.25, 1.45]}>
      <IceScene t={t} id="b5" tone="dusk" snow={0.5} wallTop={540} trees={false}>
        <ellipse cx={960} cy={935} rx={250} ry={72} fill="#6C5240" stroke={INK} strokeWidth={9} />
        {[[760, 950, 44], [850, 975, 36], [1080, 972, 40], [1165, 945, 46], [960, 985, 32]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.6} fill="#8C99A8" stroke={INK} strokeWidth={7} />)}
        <path d="M 955 905 L 985 840 L 1000 905 L 978 925 Z" fill="#C7D3DE" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </IceScene>
    </Cam>
    <Title t={t - 8} text="A SMALL GRAVE" sub="WE'LL GET THERE" />
  </g>
);
// S6 (15.05): but first, let's drop you into this world
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const u = clamp(t / (len * 0.75));
  const y = lerp(80, 960, u * u);
  return (
    <Cam t={t} len={len} z={[1.0, 1.15]}>
      <IceScene t={t} id="b6" tone="day" snow={0.5} wallTop={440}>
        {u < 1 ? [-60, 0, 60].map((dx) => <path key={dx} d={`M ${960 + dx} ${y - 380} l 0 -${220 * u}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" />) : <ellipse cx={960} cy={970} rx={90 + (t - len * 0.75) * 12} ry={26} fill="none" stroke="#F6EFE3" strokeWidth={9} opacity={0.7} />}
        <FurPerson x={960} y={y} s={0.7} t={t} scared={u < 1 ? 1 : 0} />
      </IceScene>
    </Cam>
  );
};
// S7 (17.9): imagine you're standing on open ground
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={780} z={[1.55, 1.35]}>
    <IceScene t={t} id="b7" tone="storm" snow={0.4} wind={0.35} wall={false} trees={false}>
      <FurPerson x={960} y={985} s={0.7} t={t} />
    </IceScene>
  </Cam>
);
// S8 (20.35): somewhere south of the ice
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.2, 1.0]}>
      <IceScene t={t} id="b8" tone="day" snow={0.4} wallTop={420}>
        <FurPerson x={960} y={1010} s={0.5} t={t} />
        <g opacity={clamp((t - 10) / 6)}>
          <path d="M 960 760 L 960 640" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 960 760 L 960 640" stroke="#FFE27A" strokeWidth={16} strokeLinecap="round" />
          <path d="M 915 668 L 960 610 L 1005 668 Z" fill="#FFE27A" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        </g>
      </IceScene>
    </Cam>
    <Title t={t - 8} text="THE ICE" sub="YOU ARE SOUTH OF IT" size={100} />
  </g>
);
// S9 (22.2): about twenty-two thousand years ago
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.15]}><IceScene t={t} id="b9" tone="night" snow={0.5} dim={0.35} /></Cam>
    <g transform={`translate(960 520) scale(${backOut(clamp((t - 6) / 10))})`}><BigWord x={0} y={60} text="22,000" size={330} color="#FFE27A" /></g>
    <Caption x={960} y={760} t={t - 20} text="YEARS AGO (ABOUT)" size={70} />
  </g>
);
// S10 (24.75): scientists call this stretch of time...
const Line: React.FC<{ t: number; mark: number }> = ({ t, mark }) => (
  <g>
    <path d="M 220 620 L 1700 620" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 220 620 L 1700 620" stroke="#F6EFE3" strokeWidth={16} strokeLinecap="round" />
    <rect x={600} y={585} width={330 * mark} height={70} rx={20} fill="#8DF5E4" stroke={INK} strokeWidth={8} />
    <circle cx={1700} cy={620} r={30} fill="#FF6A3D" stroke={INK} strokeWidth={8} />
    <Caption x={1700} y={740} t={t} text="TODAY" size={48} />
    <Caption x={765} y={530} t={t - 10} text="~22,000 YEARS AGO" size={44} color="#8DF5E4" />
  </g>
);
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} /><Line t={t} mark={easeOut(clamp((t - 14) / 30))} /></Cam>
    <Caption x={960} y={220} t={t - 4} text="SCIENTISTS CALL IT..." size={72} />
  </g>
);
// S11 (27.45): the Last Glacial Maximum
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={520} z={[1.0, 1.12]}><IceScene t={t} id="b11" tone="storm" wallTop={300} snow={1} wind={0.3} dim={0.3} /></Cam>
    <Shade y={520} h={520} o={0.7} w={1900} />
    <Caption x={960} y={430} t={t} text="THE LAST" size={110} />
    <Caption x={960} y={570} t={t - 8} text="GLACIAL" size={140} color="#8DF5E4" />
    <Caption x={960} y={720} t={t - 16} text="MAXIMUM" size={140} color="#8DF5E4" />
  </g>
);
// S12 (29.15): a fancy way of saying the coldest part
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0.8} /><Thermo x={960} y={780} s={1.15} level={lerp(0.8, 0.08, easeOut(clamp((t - 10) / 50)))} color="#4FA8FF" /></Cam>
    <Caption x={420} y={520} t={t - 40} text="COLDEST" size={96} color="#8DF5E4" />
    <Caption x={1500} y={520} t={t - 52} text="PART" size={96} color="#8DF5E4" />
  </g>
);
// S13 (32.1): of the last ice age
const Curve: React.FC<{ t: number; peak?: boolean }> = ({ t, peak }) => (
  <g>
    <path d="M 240 840 L 1700 840 M 240 840 L 240 260" stroke="#F6EFE3" strokeWidth={9} strokeLinecap="round" fill="none" />
    <path d="M 260 790 C 420 760 470 640 600 660 C 720 680 760 520 900 540 C 1040 560 1080 300 1220 300 C 1360 300 1400 720 1680 790" stroke="#8DF5E4" strokeWidth={18} fill="none" strokeLinecap="round" strokeDasharray={2200} strokeDashoffset={peak ? 0 : 2200 * (1 - clamp(t / 42))} />
    <Caption x={330} y={230} t={0} text="ICE" size={52} anchor="start" />
    <Caption x={1690} y={920} t={0} text="TIME" size={52} anchor="end" />
  </g>
);
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}><IceBoard t={t} /><Curve t={t} /></Cam>
    <Caption x={960} y={140} t={t - 2} text="THE LAST ICE AGE" size={76} />
  </g>
);
// S14 (33.75): the ice age at its peak
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={1220} cy={420} z={[1.15, 1.4]}>
      <IceBoard t={t} /><Curve t={t} peak />
      <g transform={`translate(1220 300) scale(${backOut(clamp((t - 6) / 10))})`}><circle r={34 + 6 * Math.sin(t / 5)} fill="#FF3B30" stroke={INK} strokeWidth={8} /></g>
    </Cam>
    <Caption x={960} y={960} t={t - 12} text="AT ITS PEAK" size={100} color="#FFE27A" />
  </g>
);
// S15 (35.65): on average, the whole planet
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceBoard t={t} /><Globe x={960} y={660} r={310} t={t} cold={easeOut(clamp((t - 20) / 40))} /></Cam>
    <Caption x={960} y={150} t={t - 4} text="THE WHOLE PLANET" sub="ON AVERAGE" size={76} />
  </g>
);
// S16 (37.8): about ten degrees Fahrenheit colder than today
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.05]}>
      <IceBoard t={t} />
      <Thermo x={480} y={760} level={0.72} />
      <Thermo x={1440} y={760} level={lerp(0.72, 0.42, easeOut(clamp((t - 12) / 30)))} color="#4FA8FF" />
    </Cam>
    <Caption x={480} y={990} t={t} text="TODAY" size={60} />
    <Caption x={1440} y={990} t={t - 6} text="ICE AGE PEAK" size={60} color="#8DF5E4" />
    <g transform={`translate(960 520) scale(${backOut(clamp((t - 14) / 10))})`}><BigWord x={0} y={30} text="-10°F" size={190} color="#8DF5E4" /></g>
    <Caption x={960} y={660} t={t - 22} text="COLDER (ABOUT)" size={46} />
  </g>
);
// S17 (41.15): that might not sound like much
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={800} z={[1.4, 1.5]}>
      <IceScene t={t} id="b17" tone="day" snow={0.3} wallTop={520}>
        <FurPerson x={960} y={1000} s={0.75} t={t} />
      </IceScene>
    </Cam>
    <Title t={t - 4} text="ONLY 10 DEGREES?" />
  </g>
);
// S18 (42.95): enough to lock up so much water in ice
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}>
      <IceBoard t={t} />
      <path d="M -400 880 Q 200 840 700 880 T 1700 880 T 2320 870 L 2320 1500 L -400 1500 Z" fill="#2E7DA6" stroke={INK} strokeWidth={8} />
      <path d={`M 900 780 L 960 ${520 - 150 * easeOut(clamp(t / 70))} L 1150 ${420 - 160 * easeOut(clamp(t / 70))} L 1350 ${500 - 150 * easeOut(clamp(t / 70))} L 1560 780 Z`} fill="#DDF3FC" stroke="#4D8DB5" strokeWidth={12} strokeLinejoin="round" />
      {Array.from({ length: 16 }).map((_, i) => {
        const u = ((t / 34 + i / 16) % 1);
        const x = lerp(250 + (i % 5) * 90, 1220, u), y = lerp(870, 470, u) - Math.sin(u * Math.PI) * 330;
        return <path key={i} d={`M ${x} ${y - 28} C ${x + 24} ${y + 4} ${x + 16} ${y + 22} ${x} ${y + 22} C ${x - 16} ${y + 22} ${x - 24} ${y + 4} ${x} ${y - 28} Z`} fill="#6FCBFF" stroke={INK} strokeWidth={5} />;
      })}
    </Cam>
    <Caption x={960} y={140} t={t - 8} text="WATER LOCKED IN ICE" size={80} />
  </g>
);
// S19 (46.4): the oceans dropped...
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.04]}><SeaCut t={t} drop={easeOut(clamp(t / 50))} /></Cam>
    <Caption x={1330} y={200} t={t - 4} text="OCEANS DROPPED" size={76} />
  </g>
);
// S20 (48.15): by around four hundred feet
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.04, 1.08]}><SeaCut t={t + 20} drop={1} /><Measure x1={1560} y1={430} x2={1560} y2={755} a={easeOut(clamp(t / 12))} /></Cam>
    <Caption x={1250} y={220} t={t - 4} text="ABOUT 400 FEET" size={100} color="#FFE27A" />
  </g>
);
// S21 (49.3): coastlines sat miles farther out
const Coast: React.FC<{ t: number; id: string; grow: number }> = ({ t, id, grow }) => {
  const c = naPt(-100, 45);
  return (
    <NAMap t={t} id={id} ice={0}>
      <g opacity={grow}>
        {[[-80, 27], [-75, 36], [-70, 41.5], [-66, 45], [-90, 28.5], [-97, 26], [-59, 51], [-124, 43], [-130, 53], [-165, 58]].map(([lo, la], i) => {
          const p = naPt(lo, la), dx = p.x - c.x, dy = p.y - c.y, L = Math.hypot(dx, dy);
          const q = { x: p.x + (dx / L) * 62 * grow, y: p.y + (dy / L) * 62 * grow };
          return <g key={i}><path d={`M ${p.x} ${p.y} L ${q.x} ${q.y}`} stroke="#FFE27A" strokeWidth={10} strokeLinecap="round" /><circle cx={q.x} cy={q.y} r={13} fill="#FFE27A" stroke={INK} strokeWidth={5} /></g>;
        })}
      </g>
    </NAMap>
  );
};
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={560} z={[1.0, 1.1]}><Coast t={t} id="b21" grow={easeOut(clamp((t - 10) / 30))} /></Cam>
    <Title t={t - 4} text="COASTLINES MOVED OUT" y={110} size={70} />
  </g>
);
// S22 (51.3): than they do now
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.12, 1.2]}><SeaCut t={t} drop={1} /></Cam>
    <Caption x={760} y={250} t={t} text="COAST TODAY" size={52} color="#BFE6FF" />
    <path d="M 720 285 L 690 430" stroke="#BFE6FF" strokeWidth={8} strokeLinecap="round" />
    <Caption x={1440} y={420} t={t - 10} text="COAST THEN" size={52} color="#FFE27A" />
    <path d="M 1440 455 L 1400 720" stroke="#FFE27A" strokeWidth={8} strokeLinecap="round" />
    <Caption x={960} y={1000} t={t - 20} text="MILES FARTHER OUT" size={64} />
  </g>
);
// S23 (53.0): the ice sheets pushed south across Canada
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={500} z={[1.05, 1.15]}><NAMap t={t} id="b23" ice={lerp(0.2, 0.75, clamp(t / len))} /></Cam>
    <Title t={t - 4} text="THE ICE PUSHED SOUTH" y={960} size={70} />
  </g>
);
// S24 (56.1): and into parts of the northern United States
export const S24: React.FC<ShotProps> = ({ t, len }) => {
  const us = naPt(-92, 43);
  return (
    <g>
      <Cam t={t} len={len} cx={us.x} cy={us.y} z={[1.6, 1.9]}>
        <NAMap t={t} id="b24" ice={lerp(0.75, 1, easeOut(clamp(t / 40)))} />
      </Cam>
      <Title t={t - 8} text="NORTHERN UNITED STATES" y={960} size={66} color="#FFE27A" />
    </g>
  );
};

// S25 (2.1): ...to be human in Ice Age America
export const S25: React.FC<ShotProps> = ({ t, len }) => {
  const m = naPt(-100, 45);
  return (
    <g>
      <Cam t={t} len={len} cx={m.x} cy={m.y} z={[1.0, 1.15]}><NAMap t={t} id="b25" ice={1} /></Cam>
      <Title t={t - 2} text="ICE AGE AMERICA" y={960} size={90} color="#8DF5E4" />
    </g>
  );
};
// S26 (8.3): the very first person
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={760} z={[1.3, 1.45]}>
      <IceScene t={t} id="b26" tone="day" snow={0.7} wallTop={440} trees={false}>
        <FurPerson x={760 + t * 4} y={975} s={0.72} t={t} walk={1} />
      </IceScene>
    </Cam>
  </g>
);
