import { BrowserRouter, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import TemplatesPage from './pages/TemplatesPage';
import Luxury02 from './templates/luxury-02/Luxury02';
import InstagramV2 from './templates/instagram-v2/InstagramV2';
import Monochrome from './templates/monochrome/Monochrome';
import JavaHeritage from './templates/java-heritage/JavaHeritage';
import Luxury03 from './templates/luxury-03/Luxury03';
import JanjiPeony from './templates/janji-peony/JanjiPeony';
import MusicPlayer from './templates/music-player/MusicPlayer';

export default function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/templates" element={<TemplatesPage />} />
        <Route path="/templates/luxury-02" element={<Luxury02 />} />
        <Route path="/templates/instagram-v2" element={<InstagramV2 />} />
        <Route path="/templates/monochrome" element={<Monochrome />} />
        <Route path="/templates/java-heritage" element={<JavaHeritage />} />
        <Route path="/templates/luxury-03" element={<Luxury03 />} />
        <Route path="/templates/janji-peony" element={<JanjiPeony />} />
        <Route path="/templates/music-player" element={<MusicPlayer />} />
      </Routes>
    </BrowserRouter>
  );
}
