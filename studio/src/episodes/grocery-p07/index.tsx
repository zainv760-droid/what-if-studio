import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP07 = defineEpisode('GroceryP07', {
  timeline: timeline as Timeline,
  shots,
});
