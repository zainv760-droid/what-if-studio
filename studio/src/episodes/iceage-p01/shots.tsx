import React from 'react';
import { clamp, kf, camT, easeOut, backOut, ShotProps, FONT, Caption, Cross, Eyes,
  IceScene, Mammoth, IceLion, BearUp, FurPerson, Campfire, NAMap, naPt, IceIcon, BigWord, Measure, Snow, Shade } from '../../engine';

// "iceage" part 01: cold open. A time machine, the ice wall, the giants, the question. Documentary-illustration look.

const INK = '#0A0812';
const Cam: React.FC<{ t: number; len: number; cx?: number; cy?: number; z: [number, number]; children: React.ReactNode }> = ({ t, len, cx = 960, cy = 600, z, children }) => (
  <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>{children}</g>
);
const pop = (t: number, at: number) => backOut(clamp((t - at) / 9));

/** The time machine: a brass box with a dial and a year window. Origin = centre. */
const Machine: React.FC<{ x: number; y: number; s?: number; t: number; year: string; red?: boolean }> = ({ x, y, s = 1, t, year, red }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={0} rx={520} ry={330} fill={red ? '#FF3B30' : '#8DF5E4'} opacity={0.16 + 0.05 * Math.sin(t / 6)} />
    <rect x={-360} y={-220} width={720} height={440} rx={54} fill="#B8863E" stroke={INK} strokeWidth={12} />
    <rect x={-310} y={-172} width={620} height={190} rx={24} fill="#0E2438" stroke={INK} strokeWidth={10} />
    <text y={-45} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={100} fill={red ? '#FF6A5E' : '#8DF5E4'}>{year}</text>
    {[-200, 0, 200].map((dx, i) => (
      <g key={i} transform={`translate(${dx} 112) rotate(${t * (i + 2) * 3})`}>
        <circle r={62} fill="#E0B55C" stroke={INK} strokeWidth={10} />
        <path d="M 0 0 L 0 -48" stroke={INK} strokeWidth={14} strokeLinecap="round" />
      </g>
    ))}
    <path d="M -250 -220 L -250 -300 M 250 -220 L 250 -300" stroke={INK} strokeWidth={16} strokeLinecap="round" />
    <circle cx={-250} cy={-312} r={24} fill="#FF6A3D" stroke={INK} strokeWidth={8} /><circle cx={250} cy={-312} r={24} fill="#8DF5E4" stroke={INK} strokeWidth={8} />
  </g>
);
const Hands: React.FC = () => (
  <g>
    {[[-1, 430], [1, 1490]].map(([d, x]) => (
      <g key={d}>
        <path d={`M ${x + d * 330} 1200 L ${x + d * 40} 800`} stroke={INK} strokeWidth={200} strokeLinecap="round" />
        <path d={`M ${x + d * 330} 1200 L ${x + d * 40} 800`} stroke="#3F6B8A" strokeWidth={176} strokeLinecap="round" />
        <ellipse cx={x + d * 20} cy={756} rx={92} ry={108} fill="#C98E68" stroke={INK} strokeWidth={11} />
        <ellipse cx={x - d * 62} cy={720} rx={44} ry={30} fill="#C98E68" stroke={INK} strokeWidth={9} />
      </g>
    ))}
  </g>
);

// S1 (0.0): someone hands you a time machine
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const up = easeOut(clamp(t / 20));
  return (
    <Cam t={t} len={len} z={[1.0, 1.1]}>
      <IceScene t={t} id="i1" tone="night" snow={0.4} dim={0.35} />
      <g transform={`translate(0 ${(1 - up) * 320})`}>
        <Machine x={960} y={560} s={1.05} t={t} year="????" />
        <Hands />
      </g>
    </Cam>
  );
};
// S2 (2.6): pick any moment in North America's past
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const years = ['1969', '1776', '1492', '1000', '3,000 BC', '1850', '1620', '500 BC'];
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.08]}>
        <IceScene t={t} id="i2" tone="night" snow={0.4} dim={0.5} />
        <Machine x={960} y={600} s={1.15} t={t * 2} year={years[Math.floor(t / 5) % years.length]} />
      </Cam>
      <Caption x={960} y={130} t={t - 8} text="PICK ANY MOMENT" size={80} />
    </g>
  );
};
// S3 (6.0): you would not pick this one
export const S3: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.14, 1.2]}>
      <IceScene t={t} id="i3" tone="night" snow={0.6} dim={0.55} />
      <Machine x={960} y={560} s={1.05} t={0} year="20,000 BP" red />
    </Cam>
    <Cross x={960} y={680} t={t - 8} s={1.5} />
    <Caption x={960} y={975} t={t - 6} text="NOT THIS ONE" size={80} color="#FFE27A" />
  </g>
);
// S4 (7.55): about twenty thousand years ago
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={520} z={[1.25, 1.05]}>
      <IceScene t={t} id="i4" tone="day" snow={0.7} />
    </Cam>
    <Shade y={190} h={300} />
    <Caption x={960} y={190} t={t - 6} text="20,000 YEARS AGO" sub="NORTH AMERICA" size={120} />
  </g>
);
// S5 (9.6): a wall of ice more than a mile thick
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={560} z={[1.0, 1.1]}>
      <IceScene t={t} id="i5" tone="day" wallTop={230} trees={false} snow={0.5}>
        <FurPerson x={560} y={900} s={0.34} t={t} spear />
      </IceScene>
      <Measure x1={1450} y1={780} x2={1450} y2={250} a={easeOut(clamp((t - 22) / 24))} />
    </Cam>
    <Shade y={130} h={260} x={800} />
    <Caption x={800} y={120} t={t - 4} text="A WALL OF ICE" size={90} />
    <Shade y={990} h={150} />
    <Caption x={960} y={1010} t={t - 40} text="MORE THAN A MILE THICK IN PLACES" size={54} color="#FFE27A" />
  </g>
);
// S6 (12.9): on top of Canada and the northern United States
export const S6: React.FC<ShotProps> = ({ t, len }) => {
  const ca = naPt(-103, 58), us = naPt(-89, 42.5);
  return (
    <g>
      <Cam t={t} len={len} cy={540} z={[1.0, 1.12]}>
        <NAMap t={t} id="i6" ice={easeOut(clamp(t / 55))}>
          <Caption x={ca.x} y={ca.y} t={t - 18} text="CANADA" size={58} />
          <Caption x={us.x} y={us.y + 36} t={t - 46} text="NORTHERN U.S." size={56} />
        </NAMap>
      </Cam>
      <Caption x={330} y={960} t={t - 8} text="ICE SHEET" size={64} color="#8DF5E4" />
    </g>
  );
};
// S7 (16.65): south of that ice: dry grassland
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 860], [len, 1060]])} cy={700} z={[1.2, 1.2]}>
      <IceScene t={t} id="i7" tone="dusk" wallTop={560} snow={0.15} wind={0.25} />
    </Cam>
    <Shade y={200} h={280} />
    <Caption x={960} y={190} t={t - 8} text="DRY GRASSLAND" sub="SOUTH OF THE ICE" size={104} />
  </g>
);
// S8 (20.5): the wind almost never stopped
export const S8: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={820} z={[1.45, 1.6]}>
      <IceScene t={t} id="i8" tone="storm" wallTop={520} snow={1} wind={1.2}>
        <g transform="rotate(8 960 960)"><FurPerson x={960} y={990} s={0.75} t={t * 1.5} flip /></g>
      </IceScene>
    </Cam>
    <Shade y={120} h={170} w={900} />
    <Caption x={960} y={150} t={t - 6} text="THE WIND" size={90} />
  </g>
);
// S9 (22.55): and walking through that grass were...
export const S9: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={700} z={[1.05, 1.25]}>
    <IceScene t={t} id="i9" tone="dusk" wallTop={520} snow={0.2} wind={0.35} dim={0.12}>
      <g opacity={0.85}>
        <Mammoth x={1330 + t} y={850} s={0.55} t={t} walk={1} sil="#241A28" />
        <IceLion x={330 + t * 2} y={900} s={0.6} t={t} walk={1} sil="#241A28" />
        <BearUp x={870} y={830} s={0.42} t={t} sil="#241A28" />
      </g>
    </IceScene>
  </Cam>
);
// S10 (24.2): lions bigger than any lion alive today
export const S10: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}>
      <IceScene t={t} id="i10" tone="day" wallTop={430} snow={0.3} trees={false} dim={0.1}>
        <g transform={`translate(1240 960) scale(${pop(t, 2)}) translate(-1240 -960)`}><IceLion x={1240} y={960} s={1.45} t={t} flip /></g>
        <g opacity={clamp((t - 24) / 8)}><IceLion x={430} y={960} s={0.9} t={t + 9} color="#8E7A62" /></g>
      </IceScene>
    </Cam>
    <Shade y={110} h={190} />
    <Shade y={1015} h={90} w={760} x={430} />
    <Shade y={1015} h={90} w={760} x={1330} />
    <Caption x={960} y={140} t={t - 3} text="BIGGER LIONS" size={100} />
    <Caption x={430} y={1035} t={t - 28} text="LION TODAY" size={44} />
    <Caption x={1330} y={1035} t={t - 12} text="ICE AGE LION" size={44} color="#FFE27A" />
  </g>
);
// S11 (26.8): bears that may have stood taller than a basketball hoop
const Hoop: React.FC<{ x: number; y: number; h: number }> = ({ x, y, h }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d={`M 0 0 L 0 ${-h - 60}`} stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d={`M 0 0 L 0 ${-h - 60}`} stroke="#8C99A8" strokeWidth={20} strokeLinecap="round" />
    <rect x={-175} y={-h - 175} width={170} height={150} rx={10} fill="#F6EFE3" stroke={INK} strokeWidth={9} />
    <rect x={-130} y={-h - 105} width={80} height={60} fill="none" stroke="#E4572E" strokeWidth={8} />
    <path d={`M -300 ${-h} L -265 ${-h + 100} L -205 ${-h + 100} L -170 ${-h} M -285 ${-h + 45} L -185 ${-h + 45} M -265 ${-h} L -225 ${-h + 100} L -200 ${-h}`} stroke="#F6EFE3" strokeWidth={6} fill="none" />
    <path d={`M -310 ${-h} L -160 ${-h}`} stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d={`M -310 ${-h} L -160 ${-h}`} stroke="#FF7A2A" strokeWidth={12} strokeLinecap="round" />
  </g>
);
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const rise = easeOut(clamp(t / 26));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.05]}>
        <IceScene t={t} id="i11" tone="day" wallTop={520} snow={0.3} trees={false} dim={0.08}>
          <g transform={`translate(720 1000) scale(1 ${0.55 + 0.45 * rise}) translate(-720 -1000)`}><BearUp x={720} y={1000} s={1.08} t={t} /></g>
          <Hoop x={1480} y={1000} h={590} />
          <path d="M 520 335 L 1180 335" stroke="#FFE27A" strokeWidth={9} strokeDasharray="26 20" opacity={clamp((t - 40) / 8)} />
        </IceScene>
      </Cam>
      <Shade y={105} h={170} />
    <Caption x={960} y={130} t={t - 6} text="TALLER THAN A HOOP?" size={78} />
    <Shade y={1030} h={90} w={900} x={1400} />
      <Caption x={1480} y={1045} t={t - 46} text="BASKETBALL HOOP" size={44} color="#FFE27A" />
    </g>
  );
};
// S12 (30.0): and elephants...
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.05, 1.15]}>
      <IceScene t={t} id="i12" tone="day" wallTop={400} snow={0.5}>
        <Mammoth x={820 + t * 1.5} y={940} s={1.15} t={t} walk={1} />
      </IceScene>
    </Cam>
    <Shade y={110} h={190} />
    <Caption x={960} y={140} t={t - 4} text="ELEPHANTS" size={100} />
  </g>
);
// S13 (31.15): tusks as long as two grown men lying head to toe
const Lying: React.FC<{ x: number; y: number; t: number; coat: string }> = ({ x, y, t, coat }) => (
  <g transform={`translate(${x} ${y}) rotate(90)`}><FurPerson x={0} y={0} s={1.68} t={0} coat={coat} /></g>
);
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={540} z={[1.0, 1.05]}>
      <IceScene t={t} id="i13" tone="dusk" wallTop={640} snow={0.2} trees={false} grass={false} dim={0.3} />
      <path d="M 260 520 C 460 180 1220 130 1680 400" stroke={INK} strokeWidth={104} fill="none" strokeLinecap="round" strokeDasharray={1800} strokeDashoffset={1800 * (1 - easeOut(clamp(t / 22)))} />
      <path d="M 260 520 C 460 180 1220 130 1680 400" stroke="#F4EAD2" strokeWidth={80} fill="none" strokeLinecap="round" strokeDasharray={1800} strokeDashoffset={1800 * (1 - easeOut(clamp(t / 22)))} />
      <g opacity={clamp((t - 22) / 7)}><Lying x={265} y={750} t={t} coat="#8A5E3C" /></g>
      <g opacity={clamp((t - 38) / 7)}><Lying x={975} y={750} t={t} coat="#5E7A8A" /></g>
      <Measure x1={260} y1={935} x2={1680} y2={935} a={easeOut(clamp((t - 48) / 18))} />
    </Cam>
    <Caption x={960} y={130} t={t - 2} text="ONE TUSK" size={80} />
    <Shade y={1022} h={100} />
    <Caption x={960} y={1040} t={t - 54} text="TWO GROWN MEN, HEAD TO TOE" size={52} color="#FFE27A" />
  </g>
);
// S14 (34.05): most people think the animals were the worst part
const Row: React.FC<{ t: number; cross?: number }> = ({ t, cross }) => (
  <g>
    {(['lion', 'bear', 'mammoth'] as const).map((k, i) => (
      <g key={k} transform={`translate(${460 + i * 500} 560) scale(${pop(t, i * 7) * (1 + 0.02 * Math.sin(t / 8 + i))})`}>
        <IceIcon kind={k} x={0} y={0} r={190} />
        {cross !== undefined ? <Cross x={0} y={0} t={t - cross - i * 3} s={1.4} /> : null}
      </g>
    ))}
  </g>
);
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.08]}><IceScene t={t} id="i14" tone="storm" snow={0.5} dim={0.45} /></Cam>
    <Row t={t} />
    <Caption x={960} y={160} t={t - 18} text="THE WORST PART?" size={90} />
  </g>
);
// S15 (36.1): of being human back then
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={720} z={[1.2, 1.4]}>
    <IceScene t={t} id="i15" tone="night" snow={0.5} dim={0.2}>
      {[[480, 800, 1.2, 2], [1420, 760, 1, 9], [700, 690, 0.7, 16], [1250, 900, 1.1, 22]].map(([x, y, s, at], i) => (t > at ? <Eyes key={i} x={x} y={y} s={s} t={t + i * 9} c={i % 2 ? '#FFE27A' : '#FF6A3D'} /> : null))}
      <FurPerson x={960} y={990} s={0.7} t={t} spear scared={1} />
    </IceScene>
  </Cam>
);
// S16 (38.25): they weren't
export const S16: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.08, 1.12]}><IceScene t={t} id="i16" tone="storm" snow={0.5} dim={0.6} /></Cam>
    <Row t={t + 40} />
    <g>{[460, 960, 1460].map((x, i) => <Cross key={x} x={x} y={560} t={t - i * 3} s={1.5} />)}</g>
    <Caption x={960} y={920} t={t - 6} text="THEY WEREN'T" big size={104} color="#FFE27A" />
  </g>
);
// S17 (39.1): so what was?
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.0, 1.2]}><IceScene t={t} id="i17" tone="night" snow={1} wind={0.6} dim={0.35} /></Cam>
    <g transform={`translate(960 520) scale(${pop(t, 0) * (1 + 0.04 * Math.sin(t / 5))})`}><BigWord x={0} y={160} text="?" size={520} color="#FFE27A" /></g>
    <Caption x={960} y={950} t={t - 8} text="SO WHAT WAS?" size={80} />
  </g>
);
// S18 (40.45): by the end of this video
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={680} z={[1.0, 1.22]}>
    <IceScene t={t} id="i18" tone="day" snow={0.9} wind={0.4}>
      <FurPerson x={620 + t * 4} y={960} s={0.65} t={t} walk={1} spear />
    </IceScene>
  </Cam>
);
// S19 (41.9): what probably killed more people than...
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.12]}><IceScene t={t} id="i19" tone="night" snow={0.7} wind={0.3} dim={0.45} /></Cam>
    <g transform={`translate(960 580) scale(${pop(t, 8)})`}>
      <circle r={260 + 8 * Math.sin(t / 6)} fill="#05070F" stroke="#FF3B30" strokeWidth={12} />
      <BigWord x={0} y={105} text="?" size={310} color="#FF6A5E" />
    </g>
    <Caption x={960} y={160} t={t - 14} text="THE REAL KILLER" size={90} />
  </g>
);
// S20 (44.9): any bear or lion ever did
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.05, 1.1]}><IceScene t={t} id="i20" tone="night" snow={0.7} dim={0.55} /></Cam>
    <g transform={`translate(380 580) scale(${pop(t, 0)})`}><circle r={230} fill="#05070F" stroke="#FF3B30" strokeWidth={12} /><BigWord x={0} y={92} text="?" size={270} color="#FF6A5E" /></g>
    <BigWord x={800} y={660} text=">" size={230} color="#FFE27A" />
    <g transform={`translate(1180 580) scale(${pop(t, 4)})`}><IceIcon kind="bear" x={0} y={0} r={170} /></g>
    <g transform={`translate(1620 580) scale(${pop(t, 12)})`}><IceIcon kind="lion" x={0} y={0} r={170} /></g>
    <Caption x={960} y={170} t={t - 2} text="MORE DEADLY" sub="PROBABLY" size={90} />
  </g>
);
// S21 (46.5): the people who lived here
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cy={760} z={[1.2, 1.4]}>
    <IceScene t={t} id="i21" tone="night" snow={0.3} dim={0.15}>
      <FurPerson x={690} y={965} s={0.62} t={t} spear />
      <FurPerson x={1240} y={965} s={0.6} t={t + 20} coat="#5E7A8A" />
      <FurPerson x={1420} y={960} s={0.4} t={t + 35} coat="#9A6A50" />
      <Campfire x={960} y={990} s={0.85} t={t} id="i21f" />
    </IceScene>
  </Cam>
);
// S22 (48.8): were not helpless, not even close
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={640} z={[1.1, 1.2]}>
      <IceScene t={t} id="i22" tone="dusk" wallTop={420} snow={0.4} wind={0.2}>
        {[[560, 0.82, '#5E7A8A', 8], [1360, 0.82, '#9A6A50', 14], [960, 1.05, '#8A5E3C', 0]].map(([x, s, c, at], i) => (
          <g key={i} transform={`translate(0 ${(1 - easeOut(clamp((t - (at as number)) / 8))) * 80})`}><FurPerson x={x as number} y={1000} s={s as number} t={t + i * 13} spear coat={c as string} /></g>
        ))}
      </IceScene>
    </Cam>
    <Shade y={110} h={210} />
    <Caption x={960} y={140} t={t - 4} text="NOT HELPLESS" big size={110} color="#FFE27A" />
    <Snow t={t} n={20} />
  </g>
);
