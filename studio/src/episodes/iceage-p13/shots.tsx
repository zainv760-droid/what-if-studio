import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Caption, Cross,
  IceScene, Mammoth, Mastodon, FurPerson, IceIcon, BigWord, IceBoard, Shade, Measure, NAMap, naPt, Pin, SpearPoint, Atlatl, Dart, BonePoint, Ribs, Trowel, DigPit, Duck, Plant, Fish, Rabbit } from '../../engine';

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
const Band: React.FC<{ t: number; x: number; y: number; s?: number; walk?: number; spears?: boolean }> = ({ t, x, y, s = 0.5, walk = 0, spears = true }) => (
  <g>{[0, 1, 2, 3].map((i) => <FurPerson key={i} x={x + (i - 1.5) * 250 * s} y={y + (i % 2) * 14} s={s * (i === 2 ? 0.7 : 1)} t={t + i * 9} walk={walk} spear={spears && (i === 0 || i === 3)} coat={COATS[i]} />)}</g>
);
const Arrow: React.FC<{ x1: number; y1: number; x2: number; y2: number; color?: string; a?: number }> = ({ x1, y1, x2, y2, color = '#F6EFE3', a = 1 }) => {
  const u = clamp(a), ex = x1 + (x2 - x1) * u, ey = y1 + (y2 - y1) * u, ang = Math.atan2(y2 - y1, x2 - x1);
  const h = (r: number) => `${ex - Math.cos(ang + r) * 46} ${ey - Math.sin(ang + r) * 46}`;
  return <g opacity={u > 0 ? 1 : 0}><path d={`M ${x1} ${y1} L ${ex} ${ey} M ${h(0.5)} L ${ex} ${ey} L ${h(-0.5)}`} stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d={`M ${x1} ${y1} L ${ex} ${ey} M ${h(0.5)} L ${ex} ${ey} L ${h(-0.5)}`} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
};
/** A dart in flight on an arc from (x0,y0) to (x1,y1), launched at frame `at` and landing `dur` frames later. */
const flight = (t: number, at: number, dur: number, x0: number, y0: number, x1: number, y1: number, arc: number) => {
  const u = clamp((t - at) / dur), x = lerp(x0, x1, u), y = lerp(y0, y1, u) - arc * Math.sin(Math.PI * u);
  const dx = x1 - x0, dy = (y1 - y0) - arc * Math.PI * Math.cos(Math.PI * u);
  return { x, y, rot: (Math.atan2(dy, dx) * 180) / Math.PI, u };
};
const Burst: React.FC<{ x: number; y: number; t: number; at: number; r?: number }> = ({ x, y, t, at, r = 150 }) => {
  const u = clamp((t - at) / 12);
  if (u <= 0 || u >= 1) return null;
  return <g opacity={1 - u}>{Array.from({ length: 10 }).map((_, i) => { const a = (i / 10) * Math.PI * 2; return <path key={i} d={`M ${x + Math.cos(a) * r * 0.4 * (0.4 + u)} ${y + Math.sin(a) * r * 0.4 * (0.4 + u)} L ${x + Math.cos(a) * r * (0.5 + u)} ${y + Math.sin(a) * r * (0.5 + u)}`} stroke="#FFE27A" strokeWidth={14} strokeLinecap="round" />; })}</g>;
};
const Lens: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s}) rotate(${rot})`}>
    <path d="M 120 120 L 300 300" stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d="M 120 120 L 300 300" stroke="#8A5E3C" strokeWidth={46} strokeLinecap="round" />
    <circle cx={0} cy={0} r={150} fill="#CFE8F4" opacity={0.35} stroke={INK} strokeWidth={34} /><circle cx={0} cy={0} r={150} fill="none" stroke="#F6EFE3" strokeWidth={16} />
    <path d="M -90 -60 C -60 -100 -20 -112 20 -108" stroke="#FFFFFF" strokeWidth={14} fill="none" strokeLinecap="round" opacity={0.8} />
  </g>
);

// "iceage" part 13: the atlatl in action, eight points at Naco, the Washington mastodon, how rare mammoth kills are.
// Site dots on the maps (S24, S26) are illustrative: they count to a dozen and are never labelled as real locations.
const DOTS: [number, number][] = [[-110, 31.3], [-122.9, 48], [-100, 35], [-96, 40], [-90, 37], [-84, 40], [-79, 41], [-100, 45], [-115, 40], [-120, 36], [-86, 33], [-75, 39]];

// S1 (0.0): a stick with a hook on the end
export const S1: React.FC<ShotProps> = ({ t, len }) => {
  const ring = backOut(clamp((t - 14) / 10));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.08]}><IceBoard t={t} />
        <Atlatl x={960} y={640} s={1.25} rot={kf(t, [[0, -4], [len, 2]])} dart={false} />
        <g transform={`translate(585 ${640 - 40}) scale(${ring})`}><circle r={78} fill="none" stroke={INK} strokeWidth={24} /><circle r={78} fill="none" stroke="#FFE27A" strokeWidth={12} /></g>
      </Cam>
      <Caption x={960} y={170} t={t - 2} text="A STICK WITH A HOOK" size={100} />
    </g>
  );
};
// S2 (1.5): that holds the spear
export const S2: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 12));
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <g transform={`translate(0 ${(1 - u) * 40})`} opacity={u}><Atlatl x={900} y={620} s={0.95} rot={-3} /></g>
        <Arrow x1={560} y1={880} x2={600} y2={705} color="#FFE27A" a={clamp((t - 10) / 10)} />
      </Cam>
      <Caption x={960} y={170} t={t - 2} text="HOLDS THE SPEAR" size={100} color="#FFE27A" />
    </g>
  );
};
// S3 (2.9): when you throw
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const f = flight(t, 14, 40, 700, 700, 1500, 800, 260);
  const wind = clamp(t / 14);
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.1, 1.18]}><IceScene t={t} id="ic3" tone="day" snow={0.2} wallTop={430} trees={false}>
        <Mammoth x={1460} y={960} s={0.42} t={t} walk={0.4} />
        <g transform={`translate(${-14 * Math.sin(Math.PI * clamp((t - 6) / 14))} 0)`}><FurPerson x={500} y={1000} s={0.98} t={t} spear={t < 14} coat={COATS[0]} /></g>
        {t >= 14 ? <Dart x={f.x} y={f.y} rot={f.rot} s={0.55} /> : null}
        {t < 14 ? <Atlatl x={640} y={700} s={0.2} rot={-30 + 20 * wind} dart={false} /> : null}
      </IceScene></Cam>
      <Title t={t - 2} text="YOU THROW" size={120} color="#FFE27A" />
    </g>
  );
};
// S4 (4.4): far more speed and force
export const S4: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp(t / 34));
  const hit = t >= 34;
  const shake = hit && t < 46 ? Math.sin(t * 2.4) * 8 * (1 - (t - 34) / 12) : 0;
  const x = lerp(-420, 1130, u);
  return (
    <g>
      <g transform={`translate(${shake} 0)`}><Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} snow={0} />
        <rect x={1450} y={330} width={190} height={500} rx={24} fill="#8A5E3C" stroke={INK} strokeWidth={10} />
        <path d="M 1490 380 L 1490 780 M 1545 360 L 1545 800 M 1600 380 L 1600 780" stroke="#6E4A30" strokeWidth={8} />
        {!hit ? [0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${x - 360 - i * 90} ${545 + (i - 2) * 38} L ${x - 560 - i * 90} ${545 + (i - 2) * 38}`} stroke="#E8F6FF" strokeWidth={9} strokeLinecap="round" opacity={0.6} />) : null}
        <Dart x={x} y={580} s={1.0} />
        <Burst x={1470} y={580} t={t} at={34} r={230} />
      </Cam></g>
      {hit ? <Caption x={960} y={170} t={t - 36} text="AND MORE FORCE" size={104} color="#FF8A6A" /> : <Caption x={960} y={170} t={t - 2} text="FAR MORE SPEED" size={104} color="#FFE27A" />}
    </g>
  );
};
// S5 (6.6): so you can hit from a distance
export const S5: React.FC<ShotProps> = ({ t, len }) => {
  const f = flight(t, 8, 40, 470, 760, 1400, 850, 230);
  return (
    <g>
      <Cam t={t} len={len} cy={720} z={[1.05, 1.0]}><IceScene t={t} id="ic5" tone="day" snow={0.2} wallTop={430} trees={false}>
        <FurPerson x={330} y={990} s={0.6} t={t} spear={t < 8} coat={COATS[1]} />
        <Mammoth x={1560} y={960} s={0.5} t={t} walk={0.3} />
        <Measure x1={440} y1={1045} x2={1380} y2={1045} a={clamp((t - 6) / 22)} />
        {t >= 8 ? <Dart x={f.x} y={f.y} rot={f.rot} s={0.45} /> : null}
      </IceScene></Cam>
      <Title t={t - 4} text="HIT FROM A DISTANCE" size={86} />
    </g>
  );
};
// S6 (8.5): distance matters a lot
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <IceIcon kind="person" x={340} y={600} r={170} /><IceIcon kind="mammoth" x={1580} y={600} r={170} />
      <Measure x1={540} y1={600} x2={1380} y2={600} a={clamp((t - 4) / 20)} />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="DISTANCE MATTERS" size={104} color="#FFE27A" />
  </g>
);
// S7 (10.2): when the target has tusks
export const S7: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 780]])} cy={kf(t, [[0, 700], [len, 760]])} z={[1.0, 1.35]}><IceScene t={t} id="ic7" tone="storm" snow={0.35} wallTop={420} trees={false}>
      <Mammoth x={800} y={1040} s={1.1} t={t} walk={0.2} />
    </IceScene></Cam>
    <Title t={t - 2} text="A TARGET WITH TUSKS" size={96} color="#FF8A6A" />
  </g>
);
// S8 (12.0): and we have proof they did it
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const u = backOut(clamp((t - 4) / 12));
  const d = clamp((t - 14) / 12);
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <g transform={`translate(960 600) scale(${u})`}>
          <circle r={250} fill="#173F60" stroke="#F6EFE3" strokeWidth={10} />
          <path d={`M -120 10 L -30 100 L ${-30 + 170 * d} ${100 - 220 * d}`} stroke={INK} strokeWidth={70} fill="none" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M -120 10 L -30 100 L ${-30 + 170 * d} ${100 - 220 * d}`} stroke="#7BE08A" strokeWidth={44} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </Cam>
      <Caption x={960} y={170} t={t - 2} text="WE HAVE PROOF" size={110} color="#FFE27A" />
    </g>
  );
};
// S9 (13.6): in Arizona, at a place called Naco
export const S9: React.FC<ShotProps> = ({ t, len }) => {
  const p = naPt(-109.95, 31.33);
  const drop = easeOut(clamp((t - 22) / 14));
  return (
    <g>
      <Cam t={t} len={len} cx={kf(t, [[0, 960], [len, p.x]])} cy={kf(t, [[0, 560], [len, p.y - 40]])} z={[1.0, 2.0]}><NAMap t={t} id="m9" ice={0.3}>
        <Pin x={p.x} y={p.y - (1 - drop) * 180} t={t} s={1.0} />
      </NAMap></Cam>
      <Title t={t - 4} text="NACO, ARIZONA" size={96} />
    </g>
  );
};
// S10 (16.1): archaeologists found eight stone spear points
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  return (
    <g>
      <Cam t={t} len={len} cy={640} z={[1.0, 1.08]}><DigPit t={t} id="dp10">
        {Array.from({ length: 8 }).map((_, i) => <g key={i} transform={`translate(${690 + (i % 4) * 200} ${i < 4 ? 650 : 740}) scale(${backOut(clamp((t - (18 + i * 4)) / 8))})`}><SpearPoint x={0} y={0} s={0.2} rot={[78, 102, 85, 96, 74, 105, 90, 82][i]} /></g>)}
        <Trowel x={1640} y={920} s={0.9} rot={kf(t, [[0, -150], [len, -160]])} />
      </DigPit></Cam>
      <Title t={t - 2} text="8 STONE SPEAR POINTS" size={80} />
    </g>
  );
};
// S11 (18.4): with the skeleton of a single mammoth (photo slot)
export const S11: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p13" id="naco-mammoth" kind="image" want="Photo of the Naco mammoth kill site in Arizona, or a mammoth skeleton with stone spear points" search="Naco mammoth kill site Arizona Clovis" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.1]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 2} text="A SINGLE MAMMOTH" size={90} color="#FFE27A" />
  </g>
);
// S12 (21.1): eight points in one animal
const PTS: [number, number, number][] = [[880, 690, 30], [1010, 650, -20], [1130, 720, 60], [760, 760, -50], [1230, 800, 15], [950, 810, 100], [1090, 860, -70], [840, 860, 35]];
export const S12: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.1]}><IceScene t={t} id="ic12" tone="day" snow={0.2} wallTop={400}>
      <Mammoth x={960} y={1030} s={1.0} t={t} />
      {PTS.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y - 70}) scale(${backOut(clamp((t - (3 + i * 3)) / 7))})`}><SpearPoint x={0} y={0} s={0.15} rot={r} /></g>)}
    </IceScene></Cam>
    <Title t={t - 2} text="8 POINTS IN ONE ANIMAL" size={84} color="#FFE27A" />
  </g>
);
// S13 (22.8): it wasn't a quick kill
export const S13: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={740} z={[1.0, 1.1]}><IceScene t={t} id="ic13" tone="storm" snow={0.45} wallTop={420} trees={false}>
      <Mammoth x={1200} y={1000} s={0.8} t={t} walk={0.3} />
      <Band t={t} x={520} y={985} s={0.5} walk={0.8} />
      {[[1100, 770, 30], [1250, 720, -20], [1330, 800, 55]].map(([x, y, r], i) => <SpearPoint key={i} x={x} y={y} s={0.07} rot={r} />)}
    </IceScene></Cam>
    <Title t={t - 2} text="NOT A QUICK KILL" size={100} color="#FF8A6A" />
  </g>
);
// S14 (24.8): and in Washington State
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const p = naPt(-120.5, 47.4);
  const drop = easeOut(clamp((t - 12) / 14));
  return (
    <g>
      <Cam t={t} len={len} cx={kf(t, [[0, 960], [len, p.x + 60]])} cy={kf(t, [[0, 560], [len, p.y + 20]])} z={[1.0, 1.9]}><NAMap t={t} id="m14" ice={0.3}>
        <Pin x={p.x} y={p.y - (1 - drop) * 160} t={t} s={1.0} />
      </NAMap></Cam>
      <Title t={t - 2} text="WASHINGTON STATE" size={96} />
    </g>
  );
};
// S15 (26.3): there's a mastodon
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={690} z={[1.0, 1.12]}><IceScene t={t} id="ic15" tone="day" snow={0.25} wallTop={400} trees><Mastodon x={900} y={1010} s={1.05} t={t} walk={0.5} /></IceScene></Cam>
    <Title t={t - 2} text="A MASTODON" size={120} color="#FFE27A" />
  </g>
);
// S16 (27.8): a bone point stuck in one of its ribs
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const u = easeOut(clamp((t - 18) / 18));
  const ring = backOut(clamp((t - 44) / 10));
  return (
    <g>
      <Cam t={t} len={len} cx={kf(t, [[0, 960], [len, 800]])} cy={kf(t, [[0, 640], [len, 680]])} z={[1.0, 1.18]}><IceBoard t={t} snow={0} />
        <Ribs x={960} y={400} s={1.05} point={u} />
        <g transform={`translate(${960 - 236 * 1.05 + 100} ${400 + 235 * 1.05 - 10}) scale(${ring})`}><circle r={120} fill="none" stroke={INK} strokeWidth={22} /><circle r={120} fill="none" stroke="#FFE27A" strokeWidth={10} /></g>
      </Cam>
      <Caption x={960} y={150} t={t - 2} text="A BONE POINT IN ONE RIB" size={82} />
    </g>
  );
};
// S17 (30.7): dated to around (photo slot)
export const S17: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="iceage-p13" id="manis-bone-point" kind="image" want="Photo of the Manis mastodon rib with the bone point embedded in it (Washington State), or the replica" search="Manis mastodon rib bone point Sequim" source="Wikimedia Commons" credit="Photo: <author> / Wikimedia Commons" t={t} zoom={[1.0, 1.08]} len={len} />
    <Shade y={930} h={250} o={0.8} />
    <Caption x={960} y={950} t={t - 2} text="DATED TO AROUND" size={90} color="#FFE27A" />
  </g>
);
// S18 (32.2): thirteen thousand eight hundred years ago
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const n = Math.round(13800 * easeOut(clamp(t / 36)));
  const label = n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  return (
    <g>
      <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
        <BigWord x={960} y={600} text={label} size={330} color="#FFE27A" />
        <g transform={`translate(960 ${790 + (1 - backOut(clamp((t - 28) / 10))) * 40})`} opacity={clamp((t - 28) / 6)}><BigWord x={0} y={0} text="YEARS AGO" size={130} /></g>
      </Cam>
    </g>
  );
};
// S19 (34.2): some scientists argue
export const S19: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(0 ${Math.sin(t / 10) * 10})`}><Lens x={800} y={540} s={1.45} rot={-8} /></g>
      <path d="M 640 560 L 690 500 L 740 590 L 800 470 L 860 560" stroke="#FFE27A" strokeWidth={12} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.0} />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="SOME SCIENTISTS ARGUE" size={92} />
  </g>
);
// S20 (36.0): people were hunting these giants
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={kf(t, [[0, 900], [len, 1020]])} cy={700} z={[1.05, 1.1]}><IceScene t={t} id="ic20" tone="day" snow={0.2} wallTop={430} wind={0.2}>
      <Mastodon x={1330} y={975} s={0.65} t={t} walk={0.7} /><Mammoth x={1700} y={940} s={0.4} t={t + 8} walk={0.7} />
      <Band t={t} x={560 + t * 2} y={985} s={0.5} walk={1} />
    </IceScene></Cam>
    <Title t={t - 2} text="HUNTING THESE GIANTS" size={92} />
  </g>
);
// S21 (37.9): even before Clovis
export const S21: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <SpearPoint x={1420} y={620} s={0.8} rot={0} />
      <Arrow x1={1130} y1={620} x2={420} y2={620} color="#FFE27A" a={clamp((t - 8) / 22)} />
      <Caption x={1420} y={960} t={t - 4} text="CLOVIS" size={84} />
      <Caption x={720} y={520} t={t - 10} text="BEFORE" size={96} color="#FFE27A" />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="EVEN BEFORE CLOVIS" size={100} />
  </g>
);
// S22 (39.8): but here's something interesting
export const S22: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(960 640) scale(${backOut(clamp(t / 10))})`}><BigWord x={0} y={150} text="!" size={520} color="#FFE27A" /></g>
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="SOMETHING INTERESTING" size={96} />
  </g>
);
// S23 (41.3): archaeologists accept only about a dozen sites
export const S23: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      {Array.from({ length: 12 }).map((_, i) => <Pin key={i} x={560 + (i % 4) * 267} y={470 + Math.floor(i / 4) * 200} t={t - (14 + i * 5)} s={0.6} />)}
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="ONLY ABOUT A DOZEN SITES" size={92} />
  </g>
);
// S24 (44.4): in North America, true mammoth or mastodon kills
export const S24: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={620} z={[1.1, 1.0]}><NAMap t={t} id="m24" ice={0.25}>
      {DOTS.map(([lo, la], i) => { const p = naPt(lo, la); return <Pin key={i} x={p.x} y={p.y} t={t - (6 + i * 5)} s={0.55} />; })}
    </NAMap></Cam>
    <g transform="translate(250 330)"><IceIcon kind="mammoth" x={0} y={0} r={110} /></g>
    <Title t={t - 4} text="TRUE MAMMOTH OR MASTODON KILLS" size={62} y={920} />
  </g>
);
// S25 (47.5): a dozen, across thousands of years
export const S25: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <path d="M 200 700 L 1720 700" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 200 700 L 1720 700" stroke="#F6EFE3" strokeWidth={14} strokeLinecap="round" />
      {Array.from({ length: 12 }).map((_, i) => <circle key={i} cx={260 + i * 126 + (i % 3) * 14} cy={700} r={24 * backOut(clamp((t - (4 + i * 3)) / 7))} fill="#FFE27A" stroke={INK} strokeWidth={8} />)}
    </Cam>
    <Caption x={960} y={190} t={t - 2} text="A DOZEN" size={150} color="#FFE27A" />
    <Caption x={960} y={880} t={t - 10} text="ACROSS THOUSANDS OF YEARS" size={72} />
  </g>
);
// S26 (49.6): and a whole continent
export const S26: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={560} z={[1.3, 1.0]}><NAMap t={t} id="m26" ice={0.25}>
      {DOTS.map(([lo, la], i) => { const p = naPt(lo, la); return <circle key={i} cx={p.x} cy={p.y} r={13} fill="#FF3B30" stroke={INK} strokeWidth={5} />; })}
    </NAMap></Cam>
    <Title t={t - 2} text="A WHOLE CONTINENT" size={92} y={920} />
  </g>
);
// S27 (51.0): big-game hunting may have been rarer
export const S27: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.06]}><IceBoard t={t} />
      <g transform={`translate(960 560) scale(${backOut(clamp((t - 14) / 12))})`}><BigWord x={0} y={90} text="RARER" size={300} color="#FFE27A" /></g>
      <IceIcon kind="mammoth" x={400} y={850} r={90} />
    </Cam>
    <Caption x={960} y={170} t={t - 2} text="BIG-GAME HUNTING" size={96} />
  </g>
);
// S28 (53.5): than the cartoons suggest
export const S28: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} z={[1.0, 1.04]}><IceBoard t={t} snow={0} />
      <defs><clipPath id="cp28"><rect x={390} y={250} width={1140} height={640} rx={26} /></clipPath></defs>
      <g clipPath="url(#cp28)"><g transform="translate(480 280) scale(0.6)"><IceScene t={t} id="ic28" tone="day" snow={0} wallTop={420} trees={false}>
        <Mammoth x={1000} y={960} s={0.8} t={t} walk={0.5} /><FurPerson x={520} y={965} s={0.8} t={t} spear coat={COATS[0]} />
      </IceScene></g></g>
      <rect x={390} y={250} width={1140} height={640} rx={26} fill="none" stroke={INK} strokeWidth={22} /><rect x={390} y={250} width={1140} height={640} rx={26} fill="none" stroke="#F6EFE3" strokeWidth={10} />
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="THE CARTOONS" size={104} />
  </g>
);
// S29 (54.8): most meals were probably smaller
export const S29: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cy={720} z={[1.0, 1.08]}><IceScene t={t} id="ic29" tone="day" snow={0.2} wallTop={430} trees={false}>
      {[[340, 'rabbit'], [740, 'duck'], [1130, 'fish'], [1520, 'berries']].map(([x, k], i) => (
        <g key={i} transform={`translate(${x} 930) scale(${backOut(clamp((t - (6 + i * 7)) / 8))})`}>
          {k === 'rabbit' ? <Rabbit x={0} y={0} s={1.0} t={t} /> : k === 'duck' ? <Duck x={0} y={0} s={1.1} t={t} /> : k === 'fish' ? <Fish x={0} y={-50} s={1.6} t={t} /> : <Plant kind="berries" x={0} y={0} s={1.0} t={t} />}
        </g>
      ))}
    </IceScene></Cam>
    <Title t={t - 2} text="MOST MEALS WERE SMALLER" size={80} />
  </g>
);
