import profiles from '../../data/profiles';
import createDetailViews from '../createDetailViews';
import messages from './messages';
import { getTitle } from './meta';

const ko = {
  messages,
  getTitle,
  profiles,
  ...createDetailViews(() => import('../../data/projectDetails')),
};
export default ko;
