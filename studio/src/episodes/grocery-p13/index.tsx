import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP13 = defineEpisode('GroceryP13', {
  timeline: timeline as Timeline,
  shots,
});
