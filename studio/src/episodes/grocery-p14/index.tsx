import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP14 = defineEpisode('GroceryP14', {
  timeline: timeline as Timeline,
  shots,
});
