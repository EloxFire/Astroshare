import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { Landing }     from '../components/sections/home/Landing';
import { Stats }       from '../components/sections/home/Stats';
import { Features }    from '../components/sections/home/Features';
import { SevunNova }   from '../components/sections/home/SevunNova';
import { Reviews }     from '../components/sections/home/Reviews';
import { DownloadCTA } from '../components/sections/home/DownloadCTA';

const Home = () => {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    const el = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  }, [location.hash]);

  return (
    <div>
      <Landing />
      <Stats />
      <Features />
      <SevunNova />
      <Reviews />
      <DownloadCTA />
    </div>
  );
};

export default Home;
