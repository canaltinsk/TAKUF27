import { lazy, Suspense } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import PageTransition from './PageTransition';
import Home from '../pages/Home';

const About = lazy(() => import('../pages/About'));
const Committees = lazy(() => import('../pages/Committees'));
const Applications = lazy(() => import('../pages/Applications'));
const Schedule = lazy(() => import('../pages/Schedule'));
const Team = lazy(() => import('../pages/Team'));
const Contact = lazy(() => import('../pages/Contact'));
const Gallery = lazy(() => import('../pages/Gallery'));
const AdminLogin = lazy(() => import('../pages/AdminLogin'));
const AdminDashboard = lazy(() => import('../pages/AdminDashboard'));

const RouteFallback = () => (
  <div className="container section-py text-center" role="status" style={{ color: 'var(--text-muted)' }}>
    Sayfa yükleniyor...
  </div>
);

const NotFound = () => (
  <div className="container section-py text-center">
    <div className="glass-panel" style={{ maxWidth: '520px', margin: '0 auto', padding: 'clamp(2rem, 5vw, 3.5rem)' }}>
      <h1 className="page-title" style={{ fontSize: '3rem', marginBottom: '1rem' }}>404</h1>
      <p style={{ color: 'var(--text-muted)', marginBottom: '2rem', fontSize: '1.1rem' }}>
        Aradığınız sayfa bulunamadı veya taşınmış olabilir.
      </p>
      <Link to="/" className="btn btn-primary">
        Ana Sayfaya Dön
      </Link>
    </div>
  </div>
);

const AnimatedRoutes = () => {
  const location = useLocation();

  return (
    <Suspense fallback={<RouteFallback />}>
      <AnimatePresence mode="wait" onExitComplete={() => window.scrollTo(0, 0)}>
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
          <Route path="*" element={<PageTransition><NotFound /></PageTransition>} />
        </Routes>
      </AnimatePresence>
    </Suspense>
  );
};

export default AnimatedRoutes;
