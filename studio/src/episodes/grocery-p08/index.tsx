import { defineEpisode, Timeline } from '../../engine';
import timeline from './timeline.json';
import { shots } from './shots';

export const groceryP08 = defineEpisode('GroceryP08', {
  timeline: timeline as Timeline,
  shots,
});
