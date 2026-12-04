import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP03 = defineEpisode('GroceryP03', {
  timeline: timeline as Timeline,
  shots,
});
