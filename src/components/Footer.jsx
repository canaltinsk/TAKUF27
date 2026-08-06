import { Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo.png';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--ted-navy)', color: 'var(--white)', padding: '4rem 0 2rem 0', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '3rem' }}>
          
          <div>
            <h3 style={{ color: 'var(--white)', marginBottom: '1rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <img src={logo} alt="TAKUF'27" style={{ height: '32px', width: '32px', borderRadius: '50%', objectFit: 'cover' }} />
              TAKUF'27
            </h3>
            <p style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
              TED Atakent Koleji III. Ulusal Forumu. Fikirlerin buluştuğu, geleceğin şekillendiği platform.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--white)', marginBottom: '1rem' }}>İletişim</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:info@takuf.org" className="flex items-center gap-2" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                <Mail size={18} /> info@takuf.org
              </a>
              <a href="https://instagram.com/takuf" target="_blank" rel="noreferrer" className="flex items-center gap-2" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                @takuf (Instagram)
              </a>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                <MapPin size={18} style={{ flexShrink: 0 }}/> TED Atakent Koleji, İstanbul
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Hızlı Bağlantılar</h4>
            <div className="flex flex-col gap-2">
              <Link to="/hakkimizda" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Hakkımızda</Link>
              <Link to="/komiteler" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Komiteler</Link>
              <Link to="/basvurular" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Başvurular</Link>
            </div>
          </div>

        </div>
        
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'center', color: 'rgba(255, 255, 255, 0.5)', fontSize: '0.875rem' }}>
          © {new Date().getFullYear()} TAKUF. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
