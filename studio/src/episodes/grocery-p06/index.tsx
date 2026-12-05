import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP06 = defineEpisode('GroceryP06', {
  timeline: timeline as Timeline,
  shots,
});
