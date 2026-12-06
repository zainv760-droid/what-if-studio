import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeInOut, easeOut, kf } from '../../engine/anim';
import {
  DP, DpAquariumHallway, DpDirector, DpFootageSlot, DpIcon, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords,
} from '../../engine/dp';
import { Bars, Cam, Cam2, Cap, CUT, Crate, Cutaway, DayTiles, Dark, Dust, Fish, MenuBoard, NoX, Receipt, Truck, Vig, WhaleGhost, ev } from './common';

// dp-megalodon-p08 (about 7:44-8:55): the food problem, then the electricity walk-through. 21 shots, one per cut. Word times are in the comments (words_raw.json);
// plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word. Shot list: channels/danger-professor/parts/dp-megalodon-p08.md.
// Look: STYLE.md. Script words are never changed. No new numbers: the only number on screen is the hedged one from p07 (S08).

const SLUG = 'dp-megalodon-p08';

/** 0.45 "Now think about your aquarium." ANIM: down the aquarium hallway toward a tank, you walk in. (First shot: the clock starts at 0, the first word is at frame 14.) */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const push = clamp(t / Math.max(1, len));
  return (
    <g>
      <DpAquariumHallway t={t} push={push * 0.7}>
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <Fish key={i} x={(300 + i * 330 + t * (1.6 + (i % 3) * 0.5)) % 2100 - 100} y={300 + (i % 4) * 150} s={1.5 + (i % 2) * 0.4} t={t + i * 9} c={i % 2 ? '#8FB5C4' : '#6FA1B4'} />
        ))}
      </DpAquariumHallway>
      <DpDirector x={760 + t * 0.6} y={1010} scale={0.78} t={t} pose="walk" />
      <Vig />
    </g>
  );
};

/** 2.40 "Aquariums feed their animals fish and other sea food." FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Aquarium keeper tossing small fish and squid from a bucket into a big tank at feeding time, dark teal grade" search="aquarium feeding time fish bucket" t={t} len={len} />
);

/** 5.81 "Whales are not on the delivery truck." ANIM+LABEL: a truck of fish crates; a dashed ghost whale gets an orange X on "not". */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 5.81;
  const arrive = easeOut(clamp(t / 40));
  const x = 1330 - 560 * (1 - arrive);
  const ghost = easeOut(clamp((t - 2) / 12));
  const no = clamp((t - ev(6.38, s0)) / 14);
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={900} cy={560}>
      <Dark c="#060B12" />
      <rect x={0} y={860} width={1920} height={220} fill="#0E1722" />
      <rect x={0} y={856} width={1920} height={8} fill="#1C2A38" />
      <Truck x={x} y={890} s={1.1} t={t} door={easeOut(clamp((t - 14) / 16))} />
      <WhaleGhost x={720} y={430} s={0.85} k={ghost} t={t} />
      <NoX x={720} y={430} r={150} p={no} />
      <DpLabelChip x={1180} y={270} tx={1180} ty={640} text="DELIVERY TRUCK" t={t - ev(7.02, s0)} size={46} />
      <Dust t={t} n={18} seed={3} opacity={0.35} />
      <Vig />
    </Cam>
  );
};

/** 8.48 "A hunter that needed so much energy would need food in huge amounts, every single day." ANIM: meg in its tank, crates pile up, seven day tiles flip on. */
export const S04: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 8.48;
  const mouth = easeOut(clamp((t - ev(10.29, s0)) / 14)) * 0.6;
  const pile = ev(11.35, s0);
  const days = ev(12.74, s0);
  const crates = 14;
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={960} cy={560}>
      <Dark c="#050A11" />
      <DpTankWindow x={160} y={90} w={1600} h={560} t={t} tone="mid" id="p8s4">
        <DpShark kind="meg" uid="m" x={640 + t * 1.3} y={560} scale={0.9} t={t} mouth={mouth} />
      </DpTankWindow>
      <rect x={0} y={690} width={1920} height={390} fill="#0B121B" />
      {/* the crate pile: 4 columns, grows crate by crate from the left */}
      {Array.from({ length: crates }, (_, i) => {
        const col = i % 5;
        const row = Math.floor(i / 5);
        const k = easeOut(clamp((t - pile - i * 4) / 10));
        return <Crate key={i} x={250 + col * 165 + (row % 2) * 40} y={900 - row * 92 - (1 - k) * 160} s={0.9} k={k} />;
      })}
      <DayTiles t={t} start={days} gap={6} x={1440} y={930} />
      <Vig />
    </Cam>
  );
};

/** 14.58 "We cannot say exactly what the menu would be." ICON: a menu board that is all question marks. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 14.58;
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#060A10" />
      <MenuBoard x={960} y={500} k={clamp(t / 30)} t={t} />
      <Cap x={960} y={940} text="NOT KNOWN EXACTLY" t={t - ev(15.28, s0)} size={56} />
      <Dust t={t} n={22} seed={11} opacity={0.4} />
      <Vig />
    </Cam>
  );
};

/** 17.17 "But the grocery bill would be wild." ANIM: a receipt unrolls down and off the floor. */
export const S06: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 17.17;
  const p = easeInOut(clamp((t - 2) / (ev(18.95, s0) + 8)));
  const camY = kf(t, [[0, 330], [len, 760]]);
  return (
    <Cam2 t={t} keys={[[0, 960, 330, 1.05], [len, 960, camY, 1.15]]}>
      <Dark c="#050A11" />
      <rect x={0} y={-400} width={1920} height={2400} fill="#08101A" />
      <Receipt x={960} y={-260} p={p} t={t} />
      <Vig />
    </Cam2>
  );
};

/** 19.63 "Your fish supplier would quit on day one." FOOT. */
export const S07: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S07" want="Fish market worker with trays of fish, then walking away from a loading dock, dark teal grade" search="fish market worker trays loading dock" t={t} len={len} />
);

/** 22.81 "Here is what I find wild about that number." DATA: the tall bar from p07; the hedged number rides on a chip. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 22.81;
  const g = easeInOut(clamp((t - 4) / 40));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={1100} cy={560}>
      <Dark c="#050B14" />
      <Bars g={g} />
      <DpLabelChip x={700} y={130} tx={1030} ty={900 - 720 * g + 90} text="ABOUT 100,000 CALORIES A DAY" sub="ONE STUDY SUGGESTS" t={t - ev(24.69, s0)} size={42} accent />
      <Vig />
    </Cam>
  );
};

/** 25.56 "It hints at how this animal lived." ANIM: a megalodon in open water, slow pan, a faint whale far ahead. */
export const S09: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12} cx={900} cy={520} dx={-80}>
    <DpOcean t={t} tone="deep" bubbles={18} />
    <WhaleGhost x={1500 - t * 0.8} y={380} s={0.45} k={0.55} t={t} />
    <DpShark kind="meg" uid="m" x={760 + t * 2.2} y={560} scale={0.85} t={t} />
    <Vig />
  </Cam>
);

/** 28.08 "A body that needs so much energy has to find big meals again and again." ANIM: the megalodon chases three whales in a row. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const sx = kf(t, [[0, 120], [len, 1900]], (v) => v);
  const whales = [620, 1100, 1560];
  const open = (wx: number) => easeOut(clamp(1 - Math.abs(sx + 380 - wx) / 260));
  const mouth = Math.max(...whales.map(open));
  return (
    <Cam2 t={t} keys={[[0, 700, 540, 1.05], [len, 1250, 540, 1.1]]}>
      <DpOcean t={t} tone="deep" bubbles={22} />
      {whales.map((wx, i) => {
        const gone = clamp((sx + 380 - wx) / 160);
        return <WhaleGhost key={i} x={wx + 220 + (1 - gone) * 0} y={430 + (i % 2) * 120} s={0.5} k={1 - gone * 0.85} t={t + i * 20} />;
      })}
      <DpShark kind="meg" uid="m" x={sx} y={560} scale={0.85} t={t} mouth={mouth * 0.9} />
      <Vig />
    </Cam2>
  );
};

/** 33.40 "In a tank, there is no hunt." TEXT. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.4;
  const ats = [33.4, 33.61, 33.83, 34.22, 34.44, 34.66, 34.88].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} bg="black" lines={dpWords('IN A TANK, THERE IS NO / *HUNT.', ats)} size={128} />
    </Cam>
  );
};

/** 35.47 "There is only a delivery." ANIM: a crate is lowered into the tank on a hook; the megalodon floats beside it. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 35.47;
  const drop = easeInOut(clamp((t - ev(36.31, s0) + 20) / 36));
  return (
    <Cam t={t} len={len} from={1} to={1.14} cx={1000} cy={520}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={150} w={1640} h={760} t={t} tone="mid" id="p8s12">
        <DpShark kind="meg" uid="m" x={560 + t * 0.8} y={640} scale={0.8} t={t} swim={0.6} />
        <g transform={`translate(0 ${-420 + 560 * drop})`}>
          <line x1={1260} y1={-700} x2={1260} y2={20} stroke={DP.white} strokeOpacity={0.7} strokeWidth={8} />
          <Crate x={1260} y={150} s={1.5} />
        </g>
      </DpTankWindow>
      <rect x={0} y={950} width={1920} height={130} fill="#0B121B" />
      <Vig />
    </Cam>
  );
};

/** 37.53 "Scientists cannot say how a megalodon would feel about that, but it is a strange life for a hunter built for whales." ANIM: hedge caption, a ghost whale appears ahead of it. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 37.53;
  const ghost = easeOut(clamp((t - ev(43.81, s0)) / 20));
  const mouth = easeOut(clamp((t - ev(43.81, s0) - 6) / 16)) * 0.55;
  return (
    <g>
    <Cam t={t} len={len} from={1} to={1.18} cx={1000} cy={520}>
      <Dark c="#050A11" />
      <DpTankWindow x={140} y={130} w={1640} h={780} t={t} tone="deep" id="p8s13">
        <DpShark kind="meg" uid="m" x={380 + t * 3.2} y={560} scale={0.82} t={t} swim={0.8} mouth={mouth} />
        <WhaleGhost x={1500} y={400} s={0.7} k={ghost} t={t} />
      </DpTankWindow>
      <rect x={0} y={930} width={1920} height={150} fill="#0B121B" />
      <Vig />
    </Cam>
    <Cap x={960} y={1010} text="SCIENTISTS CANNOT SAY HOW IT WOULD FEEL" t={t - ev(37.91, s0)} size={46} />
    </g>
  );
};

/** 44.74 "Honestly, I would not want to sign for that delivery." FOOT. */
export const S14: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S14" want="Delivery driver handing over a clipboard and a person signing for a delivery at a loading dock, dark teal grade" search="delivery driver clipboard signature" t={t} len={len} />
);

/** 48.11 "But food is only money, and money you can raise." FOOT. */
export const S15: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S15" want="Hands counting banknotes, or a crowd of donors at a fundraising dinner, dark moody grade" search="counting money hands dark" t={t} len={len} />
);

/** 51.59 "The next problem is different." TEXT. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 51.59;
  const ats = [51.59, 51.8, 52.0, 52.34, 52.55].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <DpTextCard t={t} bg="grid" lines={dpWords('THE NEXT PROBLEM / IS *DIFFERENT.', ats)} size={124} />
    </Cam>
  );
};

/** 53.47 "You cannot buy your way out of it, and you cannot even see it." ICON: coins bounce off a padlock, then the lock fades from sight. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 53.47;
  const hits = [ev(54.16, s0), ev(54.54, s0), ev(54.92, s0)];
  const fade = easeInOut(clamp((t - ev(55.79, s0)) / 30));
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <Dark c="#060A10" />
      <g opacity={1 - 0.88 * fade}>
        <DpIcon kind="padlock" x={1060} y={560} s={2.1} t={t} />
      </g>
      {hits.map((h, i) => {
        const k = clamp((t - h + 18) / 24);
        const bounce = clamp((t - h) / 26);
        const x = 280 + 560 * easeOut(k) - 260 * easeOut(bounce);
        const y = 560 - 70 * Math.sin(Math.PI * k) - 150 * Math.sin(Math.PI * bounce) + (i - 1) * 60;
        return k > 0 && bounce < 1 ? (
          <g key={i} transform={`translate(${x} ${y})`} stroke={DP.ink} strokeWidth={6}>
            <circle r={44} fill={DP.yellow} />
            <circle r={26} fill="none" stroke="#C9B73F" />
          </g>
        ) : null;
      })}
      <Dust t={t} n={26} seed={13} opacity={0.4} />
      <Vig />
    </Cam>
  );
};

/** 57.65 "Walk through your aquarium with me. What do you see?" FOOT. */
export const S18: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S18" want="Slow walk through a dark aquarium tunnel, first-person view, tanks glowing on both sides" search="aquarium tunnel walking first person" t={t} len={len} />
);

/** 61.03 "Pumps pushing water. Lights glowing. Heaters." ANIM+LABEL: the cutaway; the camera visits the pump, the lights, the heater. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 61.03;
  const tP = ev(61.03, s0);
  const tL = ev(62.84, s0);
  const tH = ev(64.14, s0);
  const on = (a: number, b: number) => easeOut(clamp((t - a) / 8)) * (1 - easeOut(clamp((t - b) / 8)));
  return (
    <Cam2 t={t} keys={[[0, 340, 620, 1.55], [tL - 18, 340, 620, 1.55], [tL + 6, 960, 250, 1.35], [tH - 18, 960, 250, 1.35], [tH + 6, 1340, 480, 1.5], [len, 1340, 480, 1.5]]}>
      <Cutaway t={t} power={0.35} hl={{ pump: on(tP, tL), lights: on(tL, tH), heater: on(tH, 999) }}>
        <DpShark kind="meg" uid="m" x={800 + t * 0.8} y={580} scale={0.7} t={t} swim={0.7} />
      </Cutaway>
      {t < tL ? <DpLabelChip x={520} y={430} tx={CUT.pump.x} ty={CUT.pump.y + 20} text="PUMPS" t={t - tP} size={50} /> : null}
      {t >= tL && t < tH ? <DpLabelChip x={1260} y={300} tx={CUT.lights.x + 80} ty={CUT.lights.y + 20} text="LIGHTS" t={t - tL} size={50} /> : null}
      {t >= tH ? <DpLabelChip x={1100} y={310} tx={CUT.heater.x} ty={CUT.heater.y + 80} text="HEATERS" t={t - tH} size={50} /> : null}
    </Cam2>
  );
};

/** 65.36 "Cables running under the floor and behind the glass." ANIM+LABEL: the camera follows the cable under the floor, then up behind the glass. */
export const S20: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.36;
  const tF = ev(65.75, s0);
  const tG = ev(67.26, s0);
  return (
    <Cam2 t={t} keys={[[0, 560, 760, 1.5], [tG - 10, 1100, 770, 1.5], [tG + 14, 1500, 460, 1.4], [len, 1500, 420, 1.4]]}>
      <Cutaway t={t} power={0.6} hl={{ cable: 1 }}>
        <DpShark kind="meg" uid="m" x={800 + t * 0.8} y={580} scale={0.7} t={t} swim={0.7} />
      </Cutaway>
      {t < tG ? <DpLabelChip x={900} y={900} tx={CUT.cableFloor.x} ty={CUT.cableFloor.y + 20} text="CABLES" sub="UNDER THE FLOOR" t={t - tF} size={50} accent /> : null}
      {t >= tG ? <DpLabelChip x={1700} y={600} tx={CUT.cableGlass.x} ty={CUT.cableGlass.y} text="CABLES" sub="BEHIND THE GLASS" t={t - tG} size={50} accent /> : null}
    </Cam2>
  );
};

/** 68.72 "All of it runs on electricity." ANIM: pull out, every cable pulses orange and cyan. */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 68.72;
  const e = easeOut(clamp((t - ev(69.74, s0) + 12) / 14));
  return (
    <Cam t={t} len={len} from={1.25} to={1} cx={960} cy={480}>
      <Cutaway t={t * 1.6} power={1} hl={{ pump: 1, lights: 1, heater: 1, cable: 1 }}>
        <DpShark kind="meg" uid="m" x={800 + t * 0.8} y={580} scale={0.7} t={t} swim={0.7} />
      </Cutaway>
      <rect width={1920} height={1080} fill={DP.cyan} opacity={0.07 * e} style={{ mixBlendMode: 'screen' }} />
    </Cam>
  );
};
