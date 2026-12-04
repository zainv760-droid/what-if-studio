import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP02 = defineEpisode('GroceryP02', {
  timeline: timeline as Timeline,
  shots,
});
