import { useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Resume from './pages/Resume';
import Projects from './pages/Projects';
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
      <Route path="/projects" element={<Projects />} />
    </Routes>
  );
}

export default App;
