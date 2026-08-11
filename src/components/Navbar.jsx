import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../ThemeContext';
import logo from '../assets/logo.png';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  // Close mobile menu if window is resized to desktop view
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768 && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isOpen]);

  const navLinks = [
    { name: 'Ana Sayfa', path: '/' },
    { name: 'Hakkımızda', path: '/hakkimizda' },
    { name: 'Komiteler', path: '/komiteler' },
    { name: 'Takvim', path: '/takvim' },
    { name: 'Ekibimiz', path: '/ekibimiz' },
    { name: 'Galeri', path: '/galeri' },
    { name: 'İletişim', path: '/iletisim' },
  ];

  return (
    <>
      <header className="navbar-wrapper">
        <div className="glass-panel navbar-container">
          <Link to="/" className="navbar-logo" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}>
            <img src={logo} alt="TAKUF'27 Logo" style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover' }} />
            TAKUF'27
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="navbar-actions">
            <button 
              onClick={toggleTheme} 
              style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0.5rem', borderRadius: '50%', backgroundColor: 'var(--ted-navy-light)', transition: 'all 0.3s ease' }}
              aria-label="Temayı Değiştir"
            >
              {theme === 'dark' ? <Sun size={20} color="var(--ted-navy)" /> : <Moon size={20} color="var(--ted-navy)" />}
            </button>

            <Link to="/basvurular" className="btn btn-primary desktop-btn">
              Hemen Başvur
            </Link>
            
            <button className="mobile-menu-btn" onClick={toggleMenu} aria-label="Menüyü Aç/Kapat">
              {isOpen ? <X size={28} color="var(--ted-navy)" /> : <Menu size={28} color="var(--ted-navy)" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu Overlay */}
      <div className={`mobile-nav-overlay ${isOpen ? 'open' : ''}`}>
        {navLinks.map((link, index) => (
          <Link
            key={link.path}
            to={link.path}
            className={`mobile-nav-link ${isOpen ? `animate-fade-in stagger-${index + 1}` : ''}`}
          >
            {link.name}
          </Link>
        ))}
        <Link to="/basvurular" className={`btn btn-primary ${isOpen ? 'animate-fade-in stagger-4' : ''}`} style={{ marginTop: '2rem', padding: '1rem 3rem', fontSize: '1.25rem' }}>
          Hemen Başvur
        </Link>
      </div>
    </>
  );
};

export default Navbar;
