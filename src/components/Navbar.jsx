import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useTheme } from '../useTheme';
import logo from '../assets/logo-sm.webp';
import './Navbar.css';

const navLinks = [
  { name: 'Ana Sayfa', path: '/' },
  { name: 'Hakkımızda', path: '/hakkimizda' },
  { name: 'Komiteler', path: '/komiteler' },
  { name: 'Takvim', path: '/takvim' },
  { name: 'Ekibimiz', path: '/ekibimiz' },
  { name: 'Galeri', path: '/galeri' },
  { name: 'İletişim', path: '/iletisim' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const toggleMenu = () => {
    setIsOpen((prev) => !prev);
  };

  // Close menu when route changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Prevent background scrolling when mobile menu is open, with safe cleanup
  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isOpen]);

  // Close mobile menu on Escape key
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  // Close mobile menu when viewport expands to desktop breakpoint (1241px)
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1241px)');
    const handleChange = (e) => {
      if (e.matches) setIsOpen(false);
    };
    mq.addEventListener('change', handleChange);
    return () => mq.removeEventListener('change', handleChange);
  }, []);

  return (
    <>
      <header className="navbar-wrapper">
        <div className="glass-panel navbar-container">
          <Link
            to="/"
            className="navbar-logo"
            style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', whiteSpace: 'nowrap' }}
          >
            <img
              src={logo}
              alt=""
              width="40"
              height="40"
              style={{ height: '40px', width: '40px', borderRadius: '50%', objectFit: 'cover' }}
            />
            TAKUF&apos;27
          </Link>

          {/* Desktop Navigation */}
          <nav className="desktop-nav" aria-label="Ana menü">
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
              type="button"
              onClick={toggleTheme}
              className="theme-toggle-btn"
              aria-label={theme === 'dark' ? 'Açık temaya geç' : 'Karanlık temaya geç'}
              aria-pressed={theme === 'dark'}
              title={theme === 'dark' ? 'Açık Tema' : 'Karanlık Tema'}
            >
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            <Link to="/basvurular" className="btn btn-primary desktop-btn" style={{ whiteSpace: 'nowrap' }}>
              Hemen Başvur
            </Link>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={toggleMenu}
              aria-label={isOpen ? 'Menüyü Kapat' : 'Menüyü Aç'}
              aria-expanded={isOpen}
              aria-controls="mobile-nav-overlay"
            >
              {isOpen ? <X size={26} color="var(--ted-navy)" /> : <Menu size={26} color="var(--ted-navy)" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen Mobile Menu Overlay */}
      <nav
        id="mobile-nav-overlay"
        aria-label="Mobil menü"
        aria-hidden={!isOpen}
        className={`mobile-nav-overlay ${isOpen ? 'open' : ''}`}
      >
        {navLinks.map((link, index) => (
          <Link
            key={link.path}
            to={link.path}
            tabIndex={isOpen ? 0 : -1}
            className={`mobile-nav-link ${location.pathname === link.path ? 'active' : ''} ${
              isOpen ? `animate-fade-in stagger-${index + 1}` : ''
            }`}
          >
            {link.name}
          </Link>
        ))}
        <Link
          to="/basvurular"
          tabIndex={isOpen ? 0 : -1}
          className={`btn btn-primary ${isOpen ? 'animate-fade-in stagger-8' : ''}`}
          style={{ marginTop: '0.75rem', padding: '0.9rem 2.75rem', fontSize: '1.15rem' }}
        >
          Hemen Başvur
        </Link>
      </nav>
    </>
  );
};

export default Navbar;
