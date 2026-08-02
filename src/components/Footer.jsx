import { Mail, MapPin } from 'lucide-react';
import logo from '../assets/logo.jpg';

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
            <p style={{ color: 'var(--ted-navy-light)', opacity: 0.8 }}>
              TED Atakent Koleji 3. Ulusal Forumu. Fikirlerin buluştuğu, geleceğin şekillendiği platform.
            </p>
          </div>

          <div>
            <h4 style={{ color: 'var(--white)', marginBottom: '1rem' }}>İletişim</h4>
            <div className="flex flex-col gap-4">
              <a href="mailto:info@takuf.org" className="flex items-center gap-2" style={{ color: 'var(--ted-navy-light)' }}>
                <Mail size={18} /> info@takuf.org
              </a>
              <a href="https://instagram.com/takuf" target="_blank" rel="noreferrer" className="flex items-center gap-2" style={{ color: 'var(--ted-navy-light)' }}>
                @takuf (Instagram)
              </a>
              <div className="flex items-center gap-2" style={{ color: 'var(--ted-navy-light)' }}>
                <MapPin size={18} style={{ flexShrink: 0 }}/> TED Atakent Koleji, İstanbul
              </div>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--white)', marginBottom: '1rem' }}>Hızlı Bağlantılar</h4>
            <div className="flex flex-col gap-2">
              <a href="/hakkimizda" style={{ color: 'var(--ted-navy-light)' }}>Hakkımızda</a>
              <a href="/komiteler" style={{ color: 'var(--ted-navy-light)' }}>Komiteler</a>
              <a href="/basvurular" style={{ color: 'var(--ted-navy-light)' }}>Başvurular</a>
            </div>
          </div>

        </div>
        
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.1)', paddingTop: '2rem', textAlign: 'center', color: 'var(--ted-navy-light)', fontSize: '0.875rem' }}>
          © {new Date().getFullYear()} TAKUF. Tüm hakları saklıdır.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
