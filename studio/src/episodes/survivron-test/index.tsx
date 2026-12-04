import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { S1, S2, S3 } from './shots';

export const survivronTest = defineEpisode('SurvivronTest', {
  timeline: timeline as Timeline,
  shots: { S1, S2, S3 },
  bg: '#9DB8A0',
});
