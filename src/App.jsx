import { HashRouter as Router } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import AnimatedRoutes from './components/AnimatedRoutes';

function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Router>
        <div className="bg-shapes" aria-hidden="true">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="flex flex-col" style={{ minHeight: '100vh', position: 'relative', zIndex: 10 }}>
          <Navbar />
          <main style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowX: 'clip' }}>
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </Router>
    </MotionConfig>
  );
}

export default App;
