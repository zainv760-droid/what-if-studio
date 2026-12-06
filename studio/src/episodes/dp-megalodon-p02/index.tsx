import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import * as S from './shots';

const ids = Array.from({ length: 18 }, (_, i) => `S${String(i + 1).padStart(2, '0')}`);
export const dpMegalodonP02 = defineEpisode('DpMegalodonP02', {
  timeline: timeline as Timeline,
  shots: Object.fromEntries(ids.map((id) => [id, (S as any)[id]])),
  bg: '#02050A',
});
