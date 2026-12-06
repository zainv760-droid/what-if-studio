import React from 'react';
import { ShotProps } from '../../engine/episode';
import { clamp, easeIn, easeInOut, easeOut, rnd } from '../../engine/anim';
import { DP, DPFONT, DpFootageSlot, DpLabelChip, DpOcean, DpShark, DpTankWindow, DpTextCard, dpWords } from '../../engine/dp';
import { Boss, Cam, Dark, Dust, DpToothArt, Vig, ev } from '../dp-megalodon-p02/common';

// dp-megalodon-p03 (2:13-3:20): tongue stones + Steno, the DNA half life, the great white. 22 shots, one per cut.
// Times in the comments are the voice's word starts (words_raw.json); plan.py cuts 2 frames before each cue word, so a shot's local clock t is 2 at its first word.
// Look: channels/danger-professor/STYLE.md. Shot list: channels/danger-professor/parts/dp-megalodon-p03.md. Script words are never changed.

const SLUG = 'dp-megalodon-p03';

/** 0.48 "Here is a fun fact." TEXT. */
export const S01: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 0.48;
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpTextCard t={t} bg="black" lines={dpWords('HERE IS A / FUN *FACT.', [ev(0.48, s0), ev(0.66, s0), ev(0.84, s0), ev(1.02, s0), ev(1.2, s0)])} size={200} />
    </Cam>
  );
};

/** 1.91 "For a long time, people did not know" FOOT. */
export const S02: React.FC<ShotProps> = ({ t, len }) => (
  <DpFootageSlot slug={SLUG} id="S02" want="Old cabinet of curiosities, dusty drawers of rocks and fossils, dark warm moody light" search="old fossil collection dusty drawer" t={t} len={len} />
);

/** 4.21 "what fossil shark teeth were." ANIM+LABEL: one tooth on the dark ground, a question mark grows behind it. */
export const S03: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 4.21;
  const q = easeOut(clamp((t - 6) / 24));
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={900} cy={600}>
      <Dark c="#070C13" />
      <rect x={0} y={800} width={1920} height={280} fill="#141009" />
      <text x={1250} y={800} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={620 * (0.6 + 0.4 * q)} fill="#fff" opacity={0.14 * q}>?</text>
      <Dust t={t} />
      <DpToothArt x={800} y={650} s={1.3} rot={-8} />
      <DpLabelChip x={960} y={900} text="FOSSIL SHARK TEETH" t={t - ev(4.47, s0)} size={50} accent />
      <Vig />
    </Cam>
  );
};

/** 6.30 "In Europe, people found them in the ground and called them" FOOT+LABEL. */
export const S04: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S04" want="Hands brushing soil off small fossils in the ground at a dig site or cliff, earthy dark grade" search="fossil dig hands brushing soil" t={t} len={len} />
    <DpLabelChip x={300} y={130} text="EUROPE" t={t - ev(6.5, 6.3)} size={50} />
  </g>
);

/** 9.63 "tongue stones." TEXT. */
export const S05: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 9.63;
  return (
    <Cam t={t} len={len} from={1} to={1.1}>
      <DpTextCard t={t} bg="black" lines={dpWords('TONGUE *STONES.', [ev(9.63, s0), ev(9.87, s0)])} size={240} />
    </Cam>
  );
};

/** 10.77 "Then, in sixteen sixty seven," FOOT+LABEL. */
export const S06: React.FC<ShotProps> = ({ t, len }) => (
  <g>
    <DpFootageSlot slug={SLUG} id="S06" want="Old handwritten book pages and manuscript by candlelight, slow dark push (stand-in for a 1600s study)" search="old book manuscript candlelight" t={t} len={len} />
    <DpLabelChip x={960} y={880} text="1667" t={t - ev(11.5, 10.77)} size={120} accent />
  </g>
);

/** 12.95 "a man named Nicolas Steno showed they were shark teeth." ANIM+LABEL: the tooth, then the shark it belongs to fills in around it. */
export const S07: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 12.95;
  const c2 = ev(15.51, s0);
  const g = easeOut(clamp((t - c2) / 18));
  return (
    <Cam t={t} len={len} from={1.25} to={1} cx={1150} cy={580}>
      <Dark c="#070C13" />
      <rect x={0} y={860} width={1920} height={220} fill="#141009" />
      <Dust t={t} />
      <DpShark kind="meg" uid="gs" x={760} y={540} scale={0.9} t={t} ghost opacity={g} />
      <DpToothArt x={1270} y={620} s={0.5} rot={76} />
      {t < c2 ? <DpLabelChip x={1250} y={240} tx={1270} ty={520} text="NICOLAS STENO" t={t - ev(13.79, s0)} size={46} /> : <DpLabelChip x={1250} y={240} tx={1270} ty={520} text="SHARK TEETH" t={t - c2} size={50} accent />}
      <Vig />
    </Cam>
  );
};

/** 16.83 "Now I have to be honest with you." TEXT. */
export const S08: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 16.83;
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <DpTextCard t={t} bg="black" lines={dpWords('NOW I HAVE TO / BE *HONEST.', [ev(16.83, s0), ev(17.01, s0), ev(17.34, s0), ev(17.52, s0), ev(17.69, s0), ev(17.87, s0)])} size={170} />
    </Cam>
  );
};

/** 18.90 "We cannot bring megalodon back." ANIM+LABEL: the megalodon drains to an outline and dissolves. */
export const S09: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 18.9;
  const c1 = ev(19.86, s0);
  const c2 = ev(20.61, s0);
  const fade = easeInOut(clamp((t - c1) / (len - c1)));
  return (
    <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={540}>
      <DpOcean t={t} tone="deep" />
      <DpShark kind="meg" uid="m" x={960 - t * 0.8} y={540} scale={0.8} t={t} opacity={1 - 0.8 * fade} ghost={t > c2} />
      {Array.from({ length: 30 }, (_, i) => {
        const k = clamp((t - c2 - i * 0.6) / 30);
        return <circle key={i} cx={560 + rnd(21, i) * 800 + k * 40} cy={540 + (rnd(22, i) - 0.5) * 220 - k * 160} r={3 + rnd(23, i) * 5} fill="#CFF3FF" opacity={0.5 * k * (1 - k)} />;
      })}
      {t < c2 ? <DpLabelChip x={960} y={220} text="MEGALODON" t={t - c1} size={50} /> : <DpLabelChip x={960} y={220} text="CANNOT BRING BACK" t={t - c2} size={54} accent />}
    </Cam>
  );
};

// ---------------------------------------------------------------- DNA: helix, book, half life

const Helix: React.FC<{ x: number; y: number; h: number; t: number; amp?: number; broken?: number; opacity?: number; sw?: number }> = ({ x, y, h, t, amp = 70, broken = -1, opacity = 1, sw = 12 }) => {
  const n = 22;
  const pts = Array.from({ length: n + 1 }, (_, i) => {
    const u = i / n;
    const ph = u * Math.PI * 4 + t * 0.07;
    return { y: y - h / 2 + u * h, a: x + Math.sin(ph) * amp, b: x - Math.sin(ph) * amp };
  });
  const off = (i: number) => {
    if (broken < 0) return { dx: 0, dy: 0, o: 1 };
    const dt = Math.max(0, broken - (i % 7) * 2 - rnd(31, i) * 6);
    return { dx: (rnd(32, i) - 0.5) * dt * 3.4, dy: dt * dt * 0.5, o: clamp(1 - dt / 34) };
  };
  return (
    <g opacity={opacity} strokeLinecap="round" fill="none">
      {pts.slice(0, n).map((p, i) => {
        const q = pts[i + 1];
        const f = off(i);
        return (
          <g key={i} transform={`translate(${f.dx} ${f.dy})`} opacity={f.o}>
            <line x1={p.a} y1={p.y} x2={p.b} y2={p.y} stroke="#fff" strokeOpacity={0.45} strokeWidth={6} />
            <line x1={p.a} y1={p.y} x2={q.a} y2={q.y} stroke={DP.ink} strokeWidth={sw + 6} />
            <line x1={p.b} y1={p.y} x2={q.b} y2={q.y} stroke={DP.ink} strokeWidth={sw + 6} />
            <line x1={p.a} y1={p.y} x2={q.a} y2={q.y} stroke={DP.cyan} strokeWidth={sw} />
            <line x1={p.b} y1={p.y} x2={q.b} y2={q.y} stroke={DP.orange} strokeWidth={sw} />
          </g>
        );
      })}
    </g>
  );
};

/** 21.59 "Every animal has a genetic code inside its cells, like an" ANIM+LABEL: zoom from the shark into a cell, a helix glows inside. */
export const S10: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 21.59;
  const zoom = 1 + 6 * easeIn(clamp(t / 40));
  const fade = clamp((t - 30) / 12);
  const c2 = ev(23.75, s0);
  return (
    <g>
      <g opacity={1 - fade}>
        <g transform={`translate(700 520) scale(${zoom}) translate(-700 -520)`}>
          <DpOcean t={t} tone="deep" />
          <DpShark kind="meg" uid="m" x={800} y={520} scale={0.8} t={t} />
        </g>
      </g>
      <g opacity={fade}>
        <Cam t={t} len={len} from={1.25} to={1} cx={960} cy={540}>
          <Dark c="#05101A" />
          <ellipse cx={960} cy={540} rx={620} ry={440} fill="#1E7F96" fillOpacity={0.22} stroke={DP.ink} strokeWidth={12} />
          <ellipse cx={960} cy={540} rx={600} ry={420} fill="none" stroke="#9FE6F2" strokeOpacity={0.25} strokeWidth={5} />
          <circle cx={960} cy={540} r={250} fill="#0A2A4A" fillOpacity={0.7} stroke={DP.ink} strokeWidth={10} />
          <Helix x={960} y={540} h={400} t={t} />
          <Dust t={t} n={20} />
          <Vig />
        </Cam>
      </g>
      {t >= ev(22.96, s0) && t < c2 ? <DpLabelChip x={420} y={200} tx={900} ty={420} text="GENETIC CODE" t={t - ev(22.96, s0)} size={50} accent /> : null}
      {t >= c2 ? <DpLabelChip x={1500} y={200} tx={1380} ty={420} text="INSIDE ITS CELLS" t={t - c2} size={50} /> : null}
    </g>
  );
};

/** 25.10 "instruction book. That book falls apart over time." ANIM+LABEL: the helix folds into a book, then the pages crumble. */
export const S11: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 25.1;
  const c2 = ev(27.16, s0);
  const fall = Math.max(0, t - c2);
  const bk = easeOut(clamp(t / 14));
  const sheets = Array.from({ length: 14 }, (_, i) => i);
  return (
    <Cam t={t} len={len} from={1} to={1.1} cx={960} cy={560}>
      <Dark c="#070C13" />
      <Dust t={t} n={t > c2 ? 60 : 24} />
      <Helix x={960} y={540} h={400} t={t} opacity={1 - bk} />
      <g opacity={bk * (1 - 0.7 * easeOut(clamp(fall / 40)))} transform={`translate(960 ${560 + Math.sin(t / 16) * 4}) scale(${0.7 + 0.3 * bk})`} strokeLinejoin="round" stroke={DP.ink} strokeWidth={10}>
        <rect x={-300} y={-210} width={600} height={420} rx={22} fill="#5A2430" />
        <rect x={-270} y={-180} width={540} height={360} rx={14} fill="#E6DEC6" />
        <path d="M 0 -180 V 180" stroke={DP.ink} strokeWidth={8} />
        {[-120, -60, 0, 60, 120].map((ly) => (
          <g key={ly} stroke="#8F8466" strokeWidth={6}>
            <line x1={-230} y1={ly} x2={-40} y2={ly} />
            <line x1={40} y1={ly} x2={230} y2={ly} />
          </g>
        ))}
      </g>
      {t > c2
        ? sheets.map((i) => {
            const dt = Math.max(0, fall - rnd(41, i) * 8);
            const vx = (rnd(42, i) - 0.5) * 9;
            const vy = -6 - rnd(43, i) * 5;
            const px = 960 + (rnd(44, i) - 0.5) * 360 + vx * dt;
            const py = 560 + (rnd(45, i) - 0.5) * 200 + vy * dt + dt * dt * 0.28;
            return (
              <g key={i} transform={`translate(${px} ${py}) rotate(${(rnd(46, i) - 0.5) * 120 + dt * (rnd(47, i) - 0.5) * 10})`} opacity={clamp(1 - dt / 46)}>
                <rect x={-70} y={-50} width={140} height={100} rx={6} fill="#E6DEC6" stroke={DP.ink} strokeWidth={6} />
              </g>
            );
          })
        : null}
      {t < c2 ? <DpLabelChip x={960} y={200} text="INSTRUCTION BOOK" t={t - ev(25.1, s0)} size={52} /> : <DpLabelChip x={960} y={200} text="FALLS APART" t={t - c2} size={56} accent />}
      <Vig />
    </Cam>
  );
};

/** 29.26 "Scientists say its half life is about five hundred twenty one years." DATA: the decay curve crossing the HALF line at the marker. */
export const S12: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 29.26;
  const x0 = 360;
  const base = 800;
  const H = 440;
  const W = 1200;
  const halfX = 520;
  const p = easeOut(clamp((t - 6) / 70));
  const N = 60;
  const pts = Array.from({ length: Math.round(N * p) + 1 }, (_, i) => {
    const dx = (i / N) * W;
    return `${x0 + dx} ${base - H * Math.pow(0.5, dx / halfX)}`;
  });
  const hy = base - H * 0.5;
  const mk = ev(31.09, s0);
  const c2 = ev(30.26, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <Dark c="#050A12" />
      <g stroke={DP.cyan} strokeLinecap="round" fill="none">
        <line x1={x0} y1={base} x2={x0 + W + 60} y2={base} strokeWidth={6} strokeOpacity={0.8} />
        <line x1={x0} y1={base} x2={x0} y2={base - H - 60} strokeWidth={6} strokeOpacity={0.8} />
        <line x1={x0} y1={hy} x2={x0 + W} y2={hy} strokeWidth={4} strokeOpacity={0.5} strokeDasharray="14 12" />
        <polyline points={pts.join(' ')} stroke={DP.ink} strokeWidth={16} strokeOpacity={0.6} />
        <polyline points={pts.join(' ')} strokeWidth={10} />
      </g>
      <text x={x0 + W + 10} y={hy - 14} textAnchor="end" fontFamily={DPFONT} fontWeight={800} fontSize={30} letterSpacing={4} fill={DP.cyan} opacity={0.8}>HALF</text>
      {t >= mk ? (
        <g opacity={easeOut(clamp((t - mk) / 10))}>
          <line x1={x0 + halfX} y1={hy} x2={x0 + halfX} y2={base} stroke={DP.orange} strokeWidth={5} strokeDasharray="12 10" />
          <circle cx={x0 + halfX} cy={hy} r={18} fill={DP.orange} stroke={DP.ink} strokeWidth={6} />
        </g>
      ) : null}
      {t < c2 ? <DpLabelChip x={960} y={200} text="SCIENTISTS SAY" t={t} size={52} /> : null}
      {t >= c2 && t < mk ? <DpLabelChip x={960} y={200} text="HALF LIFE" t={t - c2} size={56} /> : null}
      {t >= mk ? <DpLabelChip x={x0 + halfX} y={940} tx={x0 + halfX} ty={base + 8} text="ABOUT 521 YEARS" t={t - mk} size={52} accent /> : null}
      <Vig />
    </Cam>
  );
};

/** 33.92 "Half life just means how fast something breaks down." ANIM+LABEL: a helix snaps into pieces that fall and fade. */
export const S13: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 33.92;
  const br = t - ev(36.19, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={960} cy={520}>
      <Dark c="#060C14" />
      <Dust t={t} />
      <Helix x={960} y={500} h={520} t={t} amp={90} sw={14} broken={br > 0 ? br : -1} />
      <DpLabelChip x={960} y={920} text="HALF LIFE" sub="HOW FAST SOMETHING BREAKS DOWN" t={t - ev(33.92, s0)} size={56} />
      <Vig />
    </Cam>
  );
};

/** 37.34 "After millions of years, none is left." FOOT+LABEL. */
export const S14: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 37.34;
  const c2 = ev(38.98, s0);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S14" want="Dry dusty ground, a brush sweeping an empty excavation bed, nothing left, dark grade" search="empty dusty excavation brush" t={t} len={len} />
      {t < c2 ? <DpLabelChip x={960} y={880} text="AFTER MILLIONS OF YEARS" t={t - ev(37.34, s0)} size={50} /> : <DpLabelChip x={960} y={880} text="NONE IS LEFT" t={t - c2} size={60} accent />}
    </g>
  );
};

/** 40.58 "So this is a thought experiment, a big what if." TEXT. */
export const S15: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 40.58;
  const ats = [40.58, 40.82, 41.05, 41.28, 41.51, 41.74, 42.77, 43.06, 43.46, 43.74].map((s) => ev(s, s0));
  return (
    <Cam t={t} len={len} from={1} to={1.08}>
      <DpTextCard t={t} bg="black" lines={dpWords('SO THIS IS A THOUGHT EXPERIMENT / A BIG *WHAT IF.', ats)} size={130} />
    </Cam>
  );
};

/** 44.20 "Your boss does not care. Your boss has never once asked about the budget." ANIM+LABEL: the boss shrugs; the budget stack sits untouched. */
export const S16: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 44.2;
  const care = ev(45.46, s0);
  const never = ev(46.85, s0);
  const bud = ev(48.39, s0);
  const sh = clamp((t - care) / 8) * (1 - clamp((t - care - 26) / 14));
  return (
    <Cam t={t} len={len} from={1} to={1.08} cx={1000} cy={620}>
      <Dark c="#080E15" />
      <rect x={0} y={800} width={1920} height={280} fill="#0E151E" />
      <polygon points="1300,0 1700,0 1500,800 1000,800" fill="#FFE9B8" opacity={0.05} style={{ mixBlendMode: 'screen' }} />
      <Dust t={t} n={34} />
      <Boss x={1180} y={810} s={1.25} t={t} shrug={sh} />
      <polygon points="300,740 1760,740 1860,800 200,800" fill="#3A2F27" stroke={DP.ink} strokeWidth={9} strokeLinejoin="round" />
      <rect x={240} y={800} width={1560} height={280} fill="#2B231E" stroke={DP.ink} strokeWidth={9} />
      {[0, 1, 2, 3, 4].map((i) => (
        <rect key={i} x={420 + (i % 2) * 4} y={716 - i * 18} width={260} height={18} rx={4} fill="#E6DEC6" stroke={DP.ink} strokeWidth={5} />
      ))}
      <text x={550} y={680} textAnchor="middle" fontFamily={DPFONT} fontWeight={900} fontSize={34} letterSpacing={3} fill="#5A2430">BUDGET</text>
      {t >= ev(44.52, s0) && t < care ? <DpLabelChip x={1180} y={190} tx={1180} ty={370} text="YOUR BOSS" t={t - ev(44.52, s0)} size={46} /> : null}
      {t >= care && t < never ? <DpLabelChip x={1180} y={190} text="DOES NOT CARE" t={t - care} size={52} accent /> : null}
      {t >= never && t < bud ? <DpLabelChip x={1180} y={190} text="NEVER ASKED" t={t - never} size={52} accent /> : null}
      {t >= bud ? <DpLabelChip x={560} y={500} tx={550} ty={620} text="THE BUDGET" t={t - bud} size={52} /> : null}
      <Vig />
    </Cam>
  );
};

/** 49.19 "Before you spend a penny, you do the smart thing." FOOT+LABEL. */
export const S17: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 49.19;
  const c2 = ev(51.33, s0);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S17" want="Coin held between fingers over a palm, macro, dark moody grade" search="coin fingers macro dark" t={t} len={len} />
      {t < c2 ? <DpLabelChip x={960} y={880} text="BEFORE YOU SPEND A PENNY" t={t - ev(49.19, s0)} size={50} /> : <DpLabelChip x={960} y={880} text="THE SMART THING" t={t - c2} size={58} accent />}
    </g>
  );
};

/** 52.27 "You look at what already happened with a smaller shark." ANIM+LABEL: a small great white in front of the big ghost megalodon. PULL_OUT. */
export const S18: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 52.27;
  const c2 = ev(54.51, s0);
  return (
    <Cam t={t} len={len} from={1.15} to={1} cx={960} cy={560}>
      <DpOcean t={t} tone="mid" floor />
      <DpShark kind="meg" uid="g" x={960} y={400} scale={1.05} t={t} ghost opacity={easeOut(clamp(t / 14))} />
      <DpShark kind="white" uid="w" x={620 + t * 1.6} y={690} scale={0.5} t={t} />
      {t < c2 ? <DpLabelChip x={1330} y={880} text="WHAT ALREADY HAPPENED" t={t - ev(53.13, s0)} size={46} /> : <DpLabelChip x={1330} y={880} tx={800} ty={730} text="A SMALLER SHARK" t={t - c2} size={52} accent />}
    </Cam>
  );
};

/** 56.03 "The great white. The famous one, from the movies." FOOT+LABEL. */
export const S19: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 56.03;
  const c2 = ev(57.69, s0);
  return (
    <g>
      <DpFootageSlot slug={SLUG} id="S19" want="Real great white shark swimming in open water, dark teal grade" search="great white shark underwater" t={t} len={len} />
      {t < c2 ? <DpLabelChip x={960} y={880} text="GREAT WHITE" t={t - ev(56.37, s0)} size={64} accent /> : <DpLabelChip x={960} y={880} text="THE FAMOUS ONE" sub="FROM THE MOVIES" t={t - c2} size={54} />}
    </g>
  );
};

/** 59.71 "If any big hunting shark can teach us what" ANIM+LABEL: a great white on the hunt in open water. */
export const S20: React.FC<ShotProps> = ({ t, len }) => (
  <Cam t={t} len={len} from={1} to={1.12} cx={960} cy={540}>
    <DpOcean t={t} tone="deep" />
    <DpShark kind="white" uid="w" x={900 + t * 3} y={540} scale={0.85} t={t} mouth={0.25 + 0.2 * Math.sin(t / 8)} />
    <DpLabelChip x={960} y={200} text="BIG HUNTING SHARK" t={t - ev(60.41, 59.71)} size={54} accent />
    <Vig />
  </Cam>
);

/** 62.18 "a tank does to a hunter, it is this one." ANIM+LABEL: the great white along the glass of a tank, the frame tightens. */
export const S21: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 62.18;
  const k = easeInOut(clamp(t / len));
  const w = 1500 - 280 * k;
  const h = 760 - 170 * k;
  const ph = Math.sin(t / 36);
  const c2 = ev(63.35, s0);
  const c3 = ev(64.45, s0);
  return (
    <Cam t={t} len={len} from={1} to={1.06}>
      <Dark c="#050A11" />
      <DpTankWindow x={(1920 - w) / 2} y={(1080 - h) / 2 - 20} w={w} h={h} t={t} tone="mid" id="q21">
        <DpShark kind="white" uid="w" x={960 + 420 * ph} y={560} scale={0.8} t={t} flip={Math.cos(t / 36) < 0} />
      </DpTankWindow>
      {t < c2 ? <DpLabelChip x={960} y={90} text="A TANK" t={t - ev(62.41, s0)} size={50} /> : null}
      {t >= c2 && t < c3 ? <DpLabelChip x={960} y={90} text="A HUNTER" t={t - c2} size={50} /> : null}
      {t >= c3 ? <DpLabelChip x={960} y={90} text="THIS ONE" t={t - c3} size={56} accent /> : null}
      <Vig />
    </Cam>
  );
};

/** 65.53 "So here is what happened." TEXT: last card of the part. */
export const S22: React.FC<ShotProps> = ({ t, len }) => {
  const s0 = 65.53;
  return (
    <Cam t={t} len={len} from={1} to={1.07}>
      <DpTextCard t={t} bg="black" lines={dpWords('SO HERE IS / WHAT *HAPPENED.', [ev(65.53, s0), ev(65.73, s0), ev(66.06, s0), ev(66.26, s0), ev(66.45, s0)])} size={170} />
    </Cam>
  );
};
