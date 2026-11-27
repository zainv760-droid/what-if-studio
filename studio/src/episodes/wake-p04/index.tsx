import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import * as S from './shots';

export const wakeP04 = defineEpisode('WakeP04', {
  timeline: timeline as Timeline,
  shots: { S1: S.S1, S2: S.S2, S3: S.S3, S4: S.S4, S5: S.S5, S6: S.S6, S7: S.S7, S8: S.S8, S9: S.S9, S10: S.S10, S11: S.S11, S12: S.S12, S13: S.S13, S14: S.S14, S15: S.S15, S16: S.S16, S17: S.S17, S18: S.S18, S19: S.S19, S20: S.S20, S21: S.S21, S22: S.S22, S23: S.S23, S24: S.S24, S25: S.S25, S26: S.S26 },
});
