import { Link } from 'react-router-dom';
import { Calendar, MapPin, ArrowRight } from 'lucide-react';
import logo from '../assets/logo.png';
import bgImage from '../assets/ekipfoto.jpeg';
import Announcements from '../components/Announcements';
import './Home.css';

const Home = () => {
  return (
    <div className="home-page">
      <section 
        className="hero-section" 
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 32, 91, 0.75), rgba(0, 32, 91, 0.85)), url(${bgImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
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
          
          <h1 className="hero-subtitle animate-fade-in stagger-2" style={{ color: 'var(--white)', fontWeight: '800', textShadow: '0 4px 20px rgba(0,0,0,0.3)' }}>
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

      {/* Announcements Section */}
      <Announcements />

      {/* Overview Section */}
      <section className="section-py" style={{ backgroundColor: 'var(--white)', position: 'relative', zIndex: 10 }}>
        <div className="container">
          <div className="text-center" style={{ maxWidth: '800px', margin: '0 auto', marginBottom: '4rem' }}>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--ted-navy)' }}>Fikirlerin Buluştuğu Nokta</h2>
            <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', lineHeight: '1.8' }}>
              Türkiye'nin dört bir yanından gelen vizyoner lise öğrencilerinin küresel sorunlara yenilikçi çözümler aradığı prestijli bir platform. TAKUF'27, akademik derinliği ve sosyal etkileşimi bir araya getiriyor.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
            {/* Stat Card 1 */}
            <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-color)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--ted-red)', marginBottom: '0.5rem' }}>3</div>
              <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--ted-navy)' }}>Günlük Deneyim</div>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Akademik tartışmalar ve sosyal etkinliklerle dolu dolu bir program.</p>
            </div>
            
            {/* Stat Card 2 */}
            <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-color)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--ted-red)', marginBottom: '0.5rem' }}>6</div>
              <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--ted-navy)' }}>Farklı Komite</div>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Ekonomiden insan haklarına küresel sorunların masaya yatırıldığı oturumlar.</p>
            </div>

            {/* Stat Card 3 */}
            <div className="glass-panel glass-panel-hover" style={{ padding: '3rem 2rem', textAlign: 'center', backgroundColor: 'var(--bg-color)' }}>
              <div style={{ fontSize: '3.5rem', fontWeight: '800', color: 'var(--ted-red)', marginBottom: '0.5rem' }}>200+</div>
              <div style={{ fontSize: '1.25rem', fontWeight: '600', color: 'var(--ted-navy)' }}>Katılımcı</div>
              <p style={{ color: 'var(--text-muted)', marginTop: '1rem' }}>Farklı okullardan gelen delegelerle geniş bir ağ kurma fırsatı.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
