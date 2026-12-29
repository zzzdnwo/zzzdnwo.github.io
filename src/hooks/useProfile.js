import { useLayoutEffect } from 'react';
import { useLocale } from '../locales/LocaleContext';

export default function useProfile(id, page) {
  const { profiles, getTitle } = useLocale();
  const profile = profiles[id];
  const title = getTitle(profile.job, page);

  // 언어에 따라 자간이 달라지므로, 읽던 위치를 다시 맞추기 전에 문서의 언어를 바꾼다.
  useLayoutEffect(() => { document.documentElement.lang = profile.locale; }, [profile.locale]);

  useLayoutEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => { document.title = previous; };
  }, [title]);

  return profile;
}
