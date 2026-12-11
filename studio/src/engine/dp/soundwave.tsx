import React from 'react';
import { clamp } from '../anim';
import { DP } from './palette';

// SOUND WAVE (STYLE.md 3, thin cyan data-graphic line): orca calls travelling through water towards a humpback (p03-p05, p09).
// Concentric arcs leave a source point, fan out in the direction `angle`, thin out and fade. Pure function of t (frames), 1920 x 1080 world.
// LOCAL IDEA: x, y = where the sound is made (the orca's head / a hydrophone / a speaker). `angle` 0 = to the right, 90 = down, 180 = left, -90 = up.
// Optional `target` = where it is heard (the humpback's head): the first ring that reaches it makes a small receiver ping there.
//   kind "call"  = smooth solid rings (a call / scream)       kind "click" = dotted rings that crawl outwards (echolocation clicks)
//   kind "silent" = faint dashed ring only (orcas that hunt in silence: the contrast shot, no real sound)
// `start` / `stop` are shot-clock frames: nothing before `start`, no NEW rings after `stop` (rings already in flight finish).

export type DpSoundWaveKind = 'call' | 'click' | 'silent';

export type DpSoundWaveProps = {
  x?: number;
  y?: number;
  t?: number;
  /** direction of travel in degrees (0 right, 90 down) */
  angle?: number;
  /** half-width of the fan in degrees; 180 = full circle */
  spread?: number;
  /** distance a ring travels before it is gone */
  len?: number;
  /** number of rings alive at once */
  rings?: number;
  /** frames one ring needs to cross `len` (smaller = faster sound) */
  life?: number;
  start?: number;
  stop?: number;
  kind?: DpSoundWaveKind;
  color?: string;
  width?: number;
  opacity?: number;
  /** where the sound is received (draws a ping when the first ring arrives) */
  target?: { x: number; y: number };
  /** radius of the receiver ping */
  pingR?: number;
  /** show a small glowing dot at the source */
  source?: boolean;
};

const rad = (d: number) => (d * Math.PI) / 180;

export const DpSoundWave: React.FC<DpSoundWaveProps> = ({
  x = 960,
  y = 540,
  t = 0,
  angle = 0,
  spread = 55,
  len = 800,
  rings = 5,
  life = 110,
  start = 0,
  stop,
  kind = 'call',
  color = DP.cyan,
  width = 5,
  opacity = 1,
  target,
  pingR = 90,
  source = true,
}) => {
  const full = spread >= 180;
  const local = t - start;
  const n = Math.max(1, rings);
  const gap = life / n; // frames between two births
  const items: { r: number; k: number; key: number }[] = [];
  if (local >= 0) {
    // ring j is born at j * gap; draw those that are alive (age < life) and were born before `stop`
    const jMax = Math.floor(local / gap);
    for (let j = Math.max(0, jMax - n); j <= jMax; j++) {
      const born = j * gap;
      const age = local - born;
      if (age < 0 || age > life) continue;
      if (stop !== undefined && start + born > stop) continue;
      const k = age / life;
      items.push({ r: 30 + k * (len - 30), k, key: j });
    }
  }
  const dist = target ? Math.hypot(target.x - x, target.y - y) : 0;
  // ring radius at the moment of arrival, so the ping fires when the FIRST ring reaches the target
  const arriveAge = target ? clamp((dist - 30) / (len - 30)) * life : 0;
  const pingAge = target ? local - arriveAge : -1;
  const wide = kind === 'call' ? width : kind === 'click' ? width * 0.8 : width * 0.55;
  const baseO = kind === 'silent' ? 0.22 : 0.9;

  return (
    <g opacity={opacity} style={{ mixBlendMode: 'screen' }}>
      {items.map(({ r, k, key }) => {
        const a1 = rad(angle - spread);
        const a2 = rad(angle + spread);
        const p1 = `${x + Math.cos(a1) * r} ${y + Math.sin(a1) * r}`;
        const p2 = `${x + Math.cos(a2) * r} ${y + Math.sin(a2) * r}`;
        const fade = Math.pow(1 - k, 1.3) * Math.min(1, k * 8 + 0.35);
        // clicks crawl: dash offset runs with time
        const dash = kind === 'click' ? '3 16' : kind === 'silent' ? '18 14' : undefined;
        const common = {
          fill: 'none',
          stroke: color,
          strokeWidth: wide * (1 - k * 0.55),
          strokeLinecap: 'round' as const,
          strokeDasharray: dash,
          strokeDashoffset: kind === 'click' ? -t * 1.2 : 0,
          strokeOpacity: baseO * fade,
        };
        return (
          <g key={key}>
            {full ? <circle cx={x} cy={y} r={r} {...common} /> : <path d={`M ${p1} A ${r} ${r} 0 ${spread * 2 > 180 ? 1 : 0} 1 ${p2}`} {...common} />}
          </g>
        );
      })}
      {/* source: small warm dot with a pulse each time a ring is born */}
      {source && local >= 0 && kind !== 'silent' ? (
        <g>
          <circle cx={x} cy={y} r={46 + Math.sin(local / (gap / 3.14)) * 8} fill="url(#dpGlowCyan)" opacity={0.5} />
          <circle cx={x} cy={y} r={7} fill="#fff" fillOpacity={0.9} />
        </g>
      ) : null}
      {/* receiver ping at the target: two small expanding rings + a dot, once, when the first ring arrives */}
      {target && pingAge >= 0 && kind !== 'silent' ? (
        <g>
          {[0, 1].map((i) => {
            const pk = clamp((pingAge - i * 10) / 40);
            if (pk <= 0) return null;
            return <circle key={i} cx={target.x} cy={target.y} r={14 + pk * pingR} fill="none" stroke={DP.yellow} strokeWidth={4 * (1 - pk) + 1} strokeOpacity={0.9 * (1 - pk)} />;
          })}
          <circle cx={target.x} cy={target.y} r={9} fill={DP.yellow} fillOpacity={clamp(1 - (pingAge - 30) / 60)} />
        </g>
      ) : null}
    </g>
  );
};

/** Alias used in the brief. */
export const SoundWave = DpSoundWave;
