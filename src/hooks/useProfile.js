import { useEffect } from 'react';
import profiles from '../data/profiles';

export default function useProfile(id, page) {
  const profile = profiles[id];
  useEffect(() => {
    const previous = document.title;
    document.title = `신우재 | ${profile.job} ${page}`;
    return () => { document.title = previous; };
  }, [profile, page]);
  return profile;
}
