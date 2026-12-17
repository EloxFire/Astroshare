import { useEffect } from 'react';
import { useLocation } from 'react-router';
import { Landing }     from '../components/sections/home/Landing';
import { TrustBar }    from '../components/sections/home/TrustBar';
import { ToolsBento }  from '../components/sections/home/ToolsBento';
import { Values }      from '../components/sections/home/Values';
import { Community }   from '../components/sections/home/Community';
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
      <TrustBar />
      <ToolsBento />
      <Values />
      <Community />
      <DownloadCTA />
    </div>
  );
};

export default Home;
