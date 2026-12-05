import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP05 = defineEpisode('GroceryP05', {
  timeline: timeline as Timeline,
  shots,
});
