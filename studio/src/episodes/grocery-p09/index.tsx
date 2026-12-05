import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP09 = defineEpisode('GroceryP09', {
  timeline: timeline as Timeline,
  shots,
});
