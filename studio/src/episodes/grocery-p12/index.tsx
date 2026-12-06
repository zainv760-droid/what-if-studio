import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP12 = defineEpisode('GroceryP12', {
  timeline: timeline as Timeline,
  shots,
});
