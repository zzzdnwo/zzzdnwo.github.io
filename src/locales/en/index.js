import createDetailViews from '../createDetailViews';
import messages from './messages';
import { getTitle } from './meta';
import profiles from './profiles';

const en = {
  messages,
  getTitle,
  profiles,
  ...createDetailViews(() => import('./projectDetails')),
};
export default en;
