import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Resume from './pages/Resume';
import profiles from './data/profiles';

function ProfilePage({ profile, resume = false }) {
  useEffect(() => {
    document.title = `신우재 | ${profile.job} ${resume ? '이력서' : '포트폴리오'}`;
  }, [profile, resume]);

  return resume ? <Resume profile={profile} /> : <Home profile={profile} />;
}

function App() {
  return (
    <Routes>
      {profiles.map(profile => [
        <Route key={profile.portfolio} path={profile.portfolio} element={<ProfilePage key={profile.job} profile={profile} />} />,
        <Route key={profile.resume} path={profile.resume} element={<ProfilePage profile={profile} resume />} />,
      ])}
      <Route path="*" element={
        <main className="access_notice">
          <h1>전달받은 링크를 통해 접근할 수 있습니다.</h1>
        </main>
      } />
    </Routes>
  );
}

export default App;
