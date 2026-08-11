import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';

import Home from '../pages/Home';
import About from '../pages/About';
import Committees from '../pages/Committees';
import Applications from '../pages/Applications';
import Schedule from '../pages/Schedule';
import Team from '../pages/Team';
import AdminLogin from '../pages/AdminLogin';
import AdminDashboard from '../pages/AdminDashboard';
import Contact from '../pages/Contact';
import Gallery from '../pages/Gallery';

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<PageTransition><Home /></PageTransition>} />
        <Route path="/hakkimizda" element={<PageTransition><About /></PageTransition>} />
        <Route path="/komiteler" element={<PageTransition><Committees /></PageTransition>} />
        <Route path="/basvurular" element={<PageTransition><Applications /></PageTransition>} />
        <Route path="/takvim" element={<PageTransition><Schedule /></PageTransition>} />
        <Route path="/ekibimiz" element={<PageTransition><Team /></PageTransition>} />
        <Route path="/iletisim" element={<PageTransition><Contact /></PageTransition>} />
        <Route path="/galeri" element={<PageTransition><Gallery /></PageTransition>} />
        <Route path="/takuf-yonetim" element={<PageTransition><AdminLogin /></PageTransition>} />
        <Route path="/takuf-yonetim/dashboard" element={<PageTransition><AdminDashboard /></PageTransition>} />
      </Routes>
    </AnimatePresence>
  );
};

export default AnimatedRoutes;
