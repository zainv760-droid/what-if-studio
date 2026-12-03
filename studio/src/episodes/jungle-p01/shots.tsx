import React from 'react';
import { clamp, lerp, kf, camT, easeOut, backOut, ShotProps, Footage, Glow, FONT,
  Jungle, Leopard, Hippo, Gorilla, Eyes, AnimalIcon, IconKind, Cross, Explorer, WorldMap, Caption, mapPt } from '../../engine';

// "jungle" part 01: the hook. Congo (warm, sunlit, full of animals) vs. "another jungle" (cold teal, empty, wrong).
// Documentary-illustration look (engine/sets/jungle.tsx). The other jungle is NOT named in the script yet, so it is
// only ever shown as "?" on the map (do not invent a location).

const Cam: React.FC<{ t: number; len: number; cx: number; cy: number; z: [number, number]; children: React.ReactNode }> = ({ t, len, cx, cy, z, children }) => (
  <g transform={camT(cx, cy, kf(t, [[0, z[0]], [len, z[1]]]))}>{children}</g>
);
const Shake: React.FC<{ t: number; a?: number; children: React.ReactNode }> = ({ t, a = 4, children }) => (
  <g transform={`translate(${Math.sin(t * 2.3) * a} ${Math.cos(t * 3.1) * a})`}>{children}</g>
);

// S1 (0.0): real footage of the Congo canopy (slot for Muse) under a soft vignette
export const S1: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Footage slug="jungle-p01" id="congo-canopy" kind="video" want="Aerial shot flying over the Congo rainforest canopy, mist between the trees" search="congo rainforest aerial drone canopy mist" source="Pexels" credit="Footage: <author> / Pexels" t={t} zoom={[1, 1.12]} len={len} start={0} />
    <Caption x={960} y={150} t={t - 4} text="LET'S IMAGINE" size={72} />
  </g>
);

// S2 (2.7): the Congo rainforest, a tiny explorer
export const S2: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={640} z={[1.0, 1.28]}>
      <Jungle t={t} id="j2" tone="congo">
        <Explorer x={960} y={985} s={0.52} t={t} />
      </Jungle>
    </Cam>
    <Caption x={960} y={140} t={t - 2} text="THE CONGO RAINFOREST" sub="CENTRAL AFRICA" />
  </g>
);

// S3 (4.2): "you know exactly what you're supposed to be terrified of": eyes in the leaves
export const S3: React.FC<ShotProps> = ({ t, len }) => {
  const scared = easeOut(clamp(t / 18));
  return (
    <Cam t={t} len={len} cx={960} cy={620} z={[1.15, 1.3]}>
      <Jungle t={t} id="j3" tone="congo" dim={0.35}>
        {[[330, 640, 1.1, 14], [1560, 600, 0.9, 30], [1250, 780, 0.7, 48], [620, 560, 0.8, 62]].map(([x, y, s, at], i) => (
          t > at ? <Eyes key={i} x={x} y={y} s={s} t={t + i * 7} c={i % 2 ? '#FFE27A' : '#FF6A3D'} /> : null
        ))}
        <Explorer x={960} y={1070} s={1.0} front scared={scared} look={Math.sin(t / 22)} t={t} />
      </Jungle>
    </Cam>
  );
};

// S4 (7.3): leopards
export const S4: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={560} z={[1.0, 1.12]}>
      <Jungle t={t} id="j4" tone="congo" dim={0.2}>
        <Leopard x={900} y={560} s={1.5} t={t} />
      </Jungle>
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="LEOPARDS" big />
  </g>
);
// S5 (7.85): hippos
export const S5: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={640} z={[1.0, 1.1]}>
      <Jungle t={t} id="j5" tone="congo" dim={0.15}>
        <Hippo x={960} y={690} s={1.45} t={t} water={'#4E8E86'} />
      </Jungle>
    </Cam>
    <Caption x={960} y={150} t={t - 1} text="HIPPOS" big />
  </g>
);
// S6 (8.4): silverback gorillas
export const S6: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <Cam t={t} len={len} cx={960} cy={620} z={[1.0, 1.18]}>
      <Jungle t={t} id="j6" tone="congo" dim={0.2}>
        <Gorilla x={960} y={1010} s={1.25} t={t} />
      </Jungle>
    </Cam>
    <Caption x={960} y={150} t={t - 2} text="SILVERBACK GORILLAS" big size={92} />
  </g>
);

// S7 (10.3): "the most brutal, unforgiving jungle on the planet": the map, Congo in red
export const S7: React.FC<ShotProps> = ({ t, len }) => {
  const c = mapPt(23, -1);
  return (
    <g>
      <Cam t={t} len={len} cx={c.x} cy={c.y} z={[1.0, 2.1]}>
        <WorldMap t={t} congoT={1} red={clamp((t - 30) / 20)} />
      </Cam>
      <Caption x={960} y={880} t={t - 54} text="THE MOST BRUTAL JUNGLE ON EARTH" size={64} />
    </g>
  );
};

// S8 (15.35): "but across the world there is another jungle": the arc and the "?"
export const S8: React.FC<ShotProps> = ({ t, len }) => {
  const c = mapPt(23, -1);
  const cx = kf(t, [[0, c.x], [len * 0.7, 960]]);
  const cy = kf(t, [[0, c.y], [len * 0.7, 540]]);
  return (
    <g>
      <Cam t={t} len={len} cx={cx} cy={cy} z={[2.1, 1.0]}>
        <WorldMap t={t} congoT={1} arc={easeOut(clamp((t - 14) / 40))} q={clamp((t - 56) / 8)} />
      </Cam>
      <Caption x={960} y={130} t={t - 6} text="ACROSS THE WORLD" size={70} />
    </g>
  );
};

// S9 / S10 / S11 (18.05 / 19.8 / 21.1): the other jungle has no leopards, no hippos, no monkeys
const NoIcon: React.FC<{ t: number; len: number; id: string; kind: IconKind; label: string; crossAt: number; labelAt: number; z?: [number, number] }> = ({ t, len, id, kind, label, crossAt, labelAt, z = [1.0, 1.08] }) => {
  const s = backOut(clamp((t - 6) / 10));
  return (
    <g>
      <Cam t={t} len={len} cx={960} cy={560} z={z}>
        <Jungle t={t} id={id} tone="other" mist={1.2} fronds={false} />
      </Cam>
      <g transform={`translate(960 520) scale(${s * (1 + 0.03 * Math.sin(t / 9))})`}>
        <AnimalIcon kind={kind} x={0} y={0} r={190} />
        <Cross x={0} y={0} t={t - crossAt} s={1.5} />
      </g>
      <Caption x={960} y={920} t={t - labelAt} text={label} big size={92} color="#FFE27A" />
    </g>
  );
};
export const S9: React.FC<ShotProps> = ({ t, len }) => <NoIcon t={t} len={len} id="j9" kind="leopard" label="NO LEOPARDS" crossAt={34} labelAt={36} />;
export const S10: React.FC<ShotProps> = ({ t, len }) => <NoIcon t={t} len={len} id="j10" kind="hippo" label="NO HIPPOS" crossAt={22} labelAt={24} z={[1.08, 1.0]} />;
export const S11: React.FC<ShotProps> = ({ t, len }) => <NoIcon t={t} len={len} id="j11" kind="monkey" label="NOT EVEN MONKEYS" crossAt={30} labelAt={32} />;

// S12 (22.9): barely any mammals at all: the row of animals blinks out
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const kinds: IconKind[] = ['leopard', 'lion', 'gorilla', 'hippo', 'monkey'];
  const gone = [26, 36, 46, 56, 9999];
  return (
    <g>
      <Cam t={t} len={len} cx={960} cy={560} z={[1.0, 1.1]}>
        <Jungle t={t} id="j12" tone="other" mist={1.3} fronds={false} />
      </Cam>
      {kinds.map((k, i) => {
        const a = 1 - clamp((t - gone[i]) / 8);
        const s = backOut(clamp((t - i * 3) / 10));
        return <g key={k} opacity={a * (i === 4 ? 0.55 + 0.45 * Math.sin(t / 5) : 1)} transform={`translate(${340 + i * 310} 520) scale(${s})`}><AnimalIcon kind={k} x={0} y={0} r={128} /></g>;
      })}
      <Caption x={960} y={860} t={t - 44} text="BARELY ANY MAMMALS" big size={88} color="#FFE27A" />
    </g>
  );
};

// S13 (25.8): despite lacking every apex predator: the leopard vanishes from its branch
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const dim = easeOut(clamp((t - 30) / 30));
  return (
    <g>
      <Cam t={t} len={len} cx={960} cy={560} z={[1.0, 1.1]}>
        <Jungle t={t} id="j13" tone="other" mist={1.1}>
          <g opacity={1 - dim}><Leopard x={900} y={560} s={1.5} t={t} /></g>
          <path d="M 380 625 Q 900 585 1560 620" stroke="#0A0812" strokeWidth={46} fill="none" strokeLinecap="round" opacity={dim} />
          <path d="M 380 625 Q 900 585 1560 620" stroke="#2A2230" strokeWidth={34} fill="none" strokeLinecap="round" opacity={dim} />
        </Jungle>
      </Cam>
      <Caption x={960} y={150} t={t - 40} text="NO APEX PREDATORS" big size={90} color="#FFE27A" />
    </g>
  );
};

// S14 (28.65): "you'd normally expect to find": you, alone, looking around an empty jungle
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} cx={960} cy={600} z={[1.0, 1.35]}>
    <Jungle t={t} id="j14" tone="other" mist={1.3}>
      <Explorer x={960 + Math.sin(t / 40) * 30} y={985} s={0.6} t={t} />
    </Jungle>
  </Cam>
);

// S15 (31.1): "it is infinitely more terrifying"
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const dark = easeOut(clamp(t / 40)) * 0.55;
  const s = backOut(clamp((t - 24) / 14));
  return (
    <g>
      <Cam t={t} len={len} cx={960} cy={560} z={[1.1, 1.5]}>
        <Jungle t={t} id="j15" tone="other" mist={1.5} dim={dark} />
      </Cam>
      <Glow x={960} y={520} r={520} kind="red" o={0.35 * s} />
      <g transform={`translate(960 560) scale(${s})`}>
        <text y={150} textAnchor="middle" fontFamily={FONT.title} fontWeight={800} fontSize={470} fill="#FF3B30" stroke="#0A0812" strokeWidth={30} paintOrder="stroke">∞</text>
      </g>
      <Caption x={960} y={900} t={t - 34} text="INFINITELY MORE TERRIFYING" big size={88} />
    </g>
  );
};
