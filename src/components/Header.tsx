import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`nav-bar ${isScrolled ? 'nav-scrolled' : ''}`}>
      <div className="max-width-container nav-container">
        <a href="/" className="logo-container">
          <div className="logo-box">
            <span className="logo-text">V</span>
          </div>
          <span className="brand-name">Vesta</span>
        </a>

        <div className="nav-links-desktop">
          <ul className="nav-list">
            <li><a href="/" className="nav-link active">Home</a></li>
            <li><a href="/projects.html" className="nav-link">Our Projects</a></li>
            <li><a href="/services.html" className="nav-link">Services</a></li>
            <li><a href="/about.html" className="nav-link">About</a></li>
          </ul>
          <button className="btn-primary">Get Started</button>
        </div>

        <div className="mobile-menu-toggle">
          <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="toggle-btn">
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="mobile-menu-overlay">
           <a href="/" className="mobile-nav-link">Home</a>
           <a href="/projects.html" className="mobile-nav-link">Our Projects</a>
           <a href="/services.html" className="mobile-nav-link">Services</a>
           <a href="/about.html" className="mobile-nav-link">About</a>
           <button className="btn-primary mobile-cta">Get Started</button>
        </div>
      )}
    </nav>
  );
};

export default Header;
