import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Menu, X } from 'lucide-react';
import '../styles/Header.css';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    setScrolled(true); // Initial state to show menus
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false); // Close mobile menu on route change
  }, [location.pathname]);

  const navItems = [
    { to: "/", label: "Home" },
    { to: "/learn", label: "Learn" },
    { to: "/predict", label: "Predict" }
  ];

  return (
    <header className={`header ${scrolled ? 'header-scrolled' : 'header-unscrolled'}`}>
      <div className="header-container">
        <div className="header-content">
          {/* Logo */}
          <Link to="/" className="logo">
            <div className="logo-icon-container">
              <Home size={24} className="logo-icon" />
            </div>
            <span className="logo-text">HomeGenie</span>
          </Link>

          {/* Desktop navigation */}
          <nav className="desktop-nav">
            {navItems.map((item, index) => (
              <Link
                key={index}
                to={item.to}
                className="nav-link"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            className="mobile-menu-button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      <div className={`mobile-nav ${mobileMenuOpen ? 'mobile-nav-open' : 'mobile-nav-closed'}`}>
        <nav className="mobile-nav-content">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.to}
              className="mobile-nav-link"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;