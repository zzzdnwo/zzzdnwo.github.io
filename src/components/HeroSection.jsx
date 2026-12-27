import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import ThreeBackground from './ThreeBackground';

export default function HeroSection({ job, isMobile }) {
  const heroRef = useRef(null);
  const [heroStart, setHeroStart] = useState(false);
  const [showScene, setShowScene] = useState(true);

  useLayoutEffect(() => {
    const hero = heroRef.current;
    let heroHeight;
    const updateSceneVisibility = () => setShowScene(window.scrollY < heroHeight);
    const updateHeroSize = () => {
      // Safari can show the next section behind its translucent toolbar.
      const { width, height } = window.screen;
      if (isMobile && width === window.innerWidth && height > width && window.innerHeight > width) {
        hero.style.setProperty('--hero-screen-height', `${height}px`);
      } else {
        hero.style.removeProperty('--hero-screen-height');
      }
      heroHeight = hero.offsetHeight;
      updateSceneVisibility();
    };
    updateHeroSize();
    window.addEventListener('resize', updateHeroSize);
    window.addEventListener('scroll', updateSceneVisibility, { passive: true });
    return () => {
      window.removeEventListener('resize', updateHeroSize);
      window.removeEventListener('scroll', updateSceneVisibility);
    };
  }, [isMobile]);

  useEffect(() => {
    const timer = window.setTimeout(() => setHeroStart(true), 400);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <main ref={heroRef} className={heroStart ? 'hero_start' : ''}>
      <div className="pos">
        <ThreeBackground visible={showScene} />
        <div className="intro_mask" />
        <div className="myname_wrap">
          <h1 className="myname">
            {job && <span className="hero_job">{job}</span>}
            SHIN WOO JAE
          </h1>
        </div>
      </div>
    </main>
  );
}
