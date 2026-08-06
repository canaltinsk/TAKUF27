import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Committees from './pages/Committees';
import Applications from './pages/Applications';
import Schedule from './pages/Schedule';
import Team from './pages/Team';
import AdminLogin from './pages/AdminLogin';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <Router>
      <div className="bg-shapes">
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="shape shape-3"></div>
      </div>
      <div className="flex flex-col" style={{ minHeight: '100vh', position: 'relative', zIndex: 10 }}>
        <Navbar />
        <main style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/hakkimizda" element={<About />} />
            <Route path="/komiteler" element={<Committees />} />
            <Route path="/basvurular" element={<Applications />} />
            <Route path="/takvim" element={<Schedule />} />
            <Route path="/ekibimiz" element={<Team />} />
            <Route path="/takuf-yonetim" element={<AdminLogin />} />
            <Route path="/takuf-yonetim/dashboard" element={<AdminDashboard />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
