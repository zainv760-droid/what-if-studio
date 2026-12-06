import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP11 = defineEpisode('GroceryP11', {
  timeline: timeline as Timeline,
  shots,
});
