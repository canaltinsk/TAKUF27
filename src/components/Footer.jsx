import { Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import logo from '../assets/logo-sm.webp';

const Footer = () => {
  return (
    <footer style={{ backgroundColor: 'var(--brand-navy)', color: '#ffffff', padding: '4rem 0 2rem 0', marginTop: 'auto' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(min(250px, 100%), 1fr))', gap: '3rem', marginBottom: '3rem' }}>

          <div>
            <h2 style={{ color: '#ffffff', marginBottom: '1rem', fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <img
                src={logo}
                alt=""
                width="32"
                height="32"
                loading="lazy"
                style={{ height: '32px', width: '32px', borderRadius: '50%', objectFit: 'cover' }}
              />
              TAKUF&apos;27
            </h2>
            <p style={{ color: 'rgba(255, 255, 255, 0.82)' }}>
              TED Atakent Koleji III. Ulusal Forumu. Fikirlerin buluştuğu, geleceğin şekillendiği platform.
            </p>
          </div>

          <div>
            <h3 style={{ color: '#ffffff', marginBottom: '1rem', fontSize: '1.15rem' }}>İletişim</h3>
            <div className="flex flex-col gap-4">
              <a href="mailto:info@takuf.org" className="flex items-center gap-2" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                <Mail size={18} /> info@takuf.org
              </a>
              <a href="https://instagram.com/takuf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                @takuf (Instagram)
              </a>
              <div className="flex items-center gap-2" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>
                <MapPin size={18} style={{ flexShrink: 0 }} /> TED Atakent Koleji, İstanbul
              </div>
            </div>
          </div>

          <div>
            <h3 style={{ color: '#ffffff', marginBottom: '1rem', fontSize: '1.15rem' }}>Hızlı Bağlantılar</h3>
            <div className="flex flex-col gap-2">
              <Link to="/hakkimizda" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>Hakkımızda</Link>
              <Link to="/komiteler" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>Komiteler</Link>
              <Link to="/basvurular" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>Başvurular</Link>
              <Link to="/galeri" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>Galeri</Link>
              <Link to="/iletisim" style={{ color: 'rgba(255, 255, 255, 0.85)' }}>İletişim</Link>
            </div>
          </div>

        </div>

        <div style={{ borderTop: '1px solid rgba(255, 255, 255, 0.14)', paddingTop: '2rem', textAlign: 'center', color: 'rgba(255, 255, 255, 0.65)', fontSize: '0.875rem' }}>
          © {new Date().getFullYear()} TAKUF. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
