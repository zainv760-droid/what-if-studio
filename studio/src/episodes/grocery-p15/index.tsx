import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP15 = defineEpisode('GroceryP15', {
  timeline: timeline as Timeline,
  shots,
});
