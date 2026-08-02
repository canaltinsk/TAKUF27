import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container text-center flex flex-col items-center justify-center" style={{ minHeight: '85vh', padding: '4rem 1.5rem' }}>
          
          <img 
            src={logo} 
            alt="TAKUF'27 Logo" 
            className="animate-fade-in stagger-1"
            style={{ 
              width: '100%', 
              maxWidth: '280px', 
              borderRadius: '50%', 
              marginBottom: '2rem', 
              boxShadow: '0 20px 40px rgba(0, 32, 91, 0.2)' 
            }} 
          />
          
          <h1 className="hero-subtitle animate-fade-in stagger-2" style={{ color: 'var(--ted-navy)', fontWeight: '800' }}>
            TED Atakent Koleji <br /> III. Ulusal Forumu
          </h1>
          
          <div className="flex gap-8 flex-wrap justify-center animate-fade-in stagger-3" style={{ marginTop: '2.5rem', marginBottom: '3.5rem' }}>
            <div className="flex items-center gap-2 glass-panel" style={{ padding: '1rem 2rem', borderRadius: 'var(--radius-full)' }}>
              <Calendar color="var(--ted-red)" size={24} />
              <span style={{ fontWeight: 600, fontSize: '1.25rem', color: 'var(--ted-navy)' }}>15-17 Mayıs 2027</span>
            </div>
            <div className="flex items-center gap-2 glass-panel" style={{ padding: '1rem 2rem', borderRadius: 'var(--radius-full)' }}>
              <MapPin color="var(--ted-red)" size={24} />
              <span style={{ fontWeight: 600, fontSize: '1.25rem', color: 'var(--ted-navy)' }}>İstanbul</span>
            </div>
          </div>
          
          <div className="flex gap-6 flex-wrap justify-center animate-fade-in stagger-4">
            <Link to="/basvurular" className="btn btn-primary" style={{ padding: '1.25rem 3rem', fontSize: '1.2rem', boxShadow: 'var(--shadow-glow-red)' }}>
              Hemen Başvur <ArrowRight size={20} />
            </Link>
            <Link to="/hakkimizda" className="btn btn-outline" style={{ padding: '1.25rem 3rem', fontSize: '1.2rem', backgroundColor: 'rgba(255,255,255,0.7)' }}>
              Daha Fazla Bilgi
            </Link>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Home;
