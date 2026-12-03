import React from 'react';
import { Img, OffthreadVideo, staticFile, useVideoConfig } from 'remotion';
import index from '../footage-index.json';
import { FONT } from './fonts';

/**
 * REAL FOOTAGE / PHOTO SLOT (documentary-style videos).
 * The sandbox cannot download stock footage, so every shot that wants a real clip or photo uses <Footage .../>.
 * The MUSE tool (the owner's PC agent) downloads the file into  studio/public/footage/<slug>/<id>.<ext>  and then
 * runs  `python scripts/footage.py scan`  which updates src/footage-index.json. Until then the slot shows a
 * labelled placeholder (so storyboards still work and nothing crashes).
 *
 *   <Footage slug="sanasour-p01" id="boat-approach" kind="video" want="POV from a rubber boat in Antarctic water, mountains ahead"
 *            search="antarctica zodiac boat pov" source="Pexels" credit="Footage: Karson / Pexels" t={t} />
 * Every slot MUST also be listed in  src/episodes/<slug>/footage.json  (same id) so scripts/footage.py can write the
 * Muse task list. Use `python scripts/footage.py todo <slug>` to generate it.
 */
export type FootageProps = {
  slug: string; id: string; kind?: 'video' | 'image';
  want: string; search?: string; source?: string; credit?: string;
  t: number;            // shot-local frame
  fit?: 'cover' | 'contain';
  start?: number;       // start offset inside the clip, in frames (videos)
  muted?: boolean; dim?: number; zoom?: [number, number]; len?: number; x?: number; y?: number; w?: number; h?: number;
};

const idx = index as Record<string, string>;
export const footageKey = (slug: string, id: string) => `${slug}/${id}`;

export const Footage: React.FC<FootageProps> = ({ slug, id, kind = 'video', want, credit, t, fit = 'cover', start = 0, dim = 0, zoom, len = 90, x = 0, y = 0, w = 1920, h = 1080 }) => {
  const { fps } = useVideoConfig();
  const file = idx[footageKey(slug, id)];
  const z = zoom ? zoom[0] + (zoom[1] - zoom[0]) * Math.min(1, t / Math.max(1, len)) : 1;
  const box = { position: 'absolute' as const, left: 0, top: 0, width: w, height: h, objectFit: fit };
  return (
    <g transform={`translate(${x} ${y})`}>
      <foreignObject x={0} y={0} width={w} height={h}>
        <div style={{ width: w, height: h, overflow: 'hidden', position: 'relative', background: '#0B1220' }}>
          {file ? (
            <div style={{ position: 'absolute', inset: 0, transform: `scale(${z})`, transformOrigin: '50% 50%' }}>
              {kind === 'video'
                ? <OffthreadVideo src={staticFile(file)} startFrom={start} muted style={box} />
                : <Img src={staticFile(file)} style={box} />}
            </div>
          ) : (
            <div style={{ ...box, background: 'repeating-linear-gradient(45deg,#16233A,#16233A 40px,#1B2C48 40px,#1B2C48 80px)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', color: '#F6EFE3', fontFamily: FONT.title, textAlign: 'center', padding: 80 }}>
              <div style={{ fontSize: 46, opacity: 0.7, letterSpacing: 4 }}>{kind === 'video' ? 'FOOTAGE' : 'PHOTO'} · {id}</div>
              <div style={{ fontSize: 60, fontWeight: 800, marginTop: 20, maxWidth: w - 240 }}>{want}</div>
            </div>
          )}
          {dim > 0 ? <div style={{ position: 'absolute', inset: 0, background: '#06040E', opacity: dim }} /> : null}
          {file && credit ? <div style={{ position: 'absolute', left: 26, bottom: 20, fontFamily: FONT.title, fontSize: 22, color: '#F6EFE3', opacity: 0.8, textShadow: '0 1px 4px #000' }}>{credit}</div> : null}
        </div>
      </foreignObject>
    </g>
  );
};
