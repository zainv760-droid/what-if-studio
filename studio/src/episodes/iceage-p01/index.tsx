import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import * as S from './shots';

const ids = Array.from({ length: 22 }, (_, i) => `S${i + 1}`);
export const iceageP01 = defineEpisode('IceageP01', {
  timeline: timeline as Timeline,
  shots: Object.fromEntries(ids.map((id) => [id, (S as any)[id]])),
});
