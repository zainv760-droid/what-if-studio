import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP04 = defineEpisode('GroceryP04', {
  timeline: timeline as Timeline,
  shots,
});
