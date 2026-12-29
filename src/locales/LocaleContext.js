import { createContext, useContext } from 'react';
import messages from './ko/messages';

const LocaleContext = createContext({ messages });
export default LocaleContext;

export function useLocale() {
  return useContext(LocaleContext);
}
