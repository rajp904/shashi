import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setMenuOpen(false);
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`}>
      <div className="nav-container">
        <a href="#home" className="nav-logo" onClick={(e) => { e.preventDefault(); scrollTo('home'); }}>
          <img src="/logo.jpg" alt="General Diagnostics Logo" className="logo-img" />
          <div className="logo-text">
            <span className="logo-name">General Diagnostics</span>
            <span className="logo-sub">International (P) Ltd.</span>
          </div>
        </a>

        <ul className="nav-links">
          {['home', 'about', 'services', 'contact'].map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={(e) => { e.preventDefault(); scrollTo(item); }}
                className={item === 'contact' ? 'nav-cta' : ''}
              >
                {item.charAt(0).toUpperCase() + item.slice(1)}
              </a>
            </li>
          ))}
        </ul>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>

      <div className={`mobile-menu${menuOpen ? ' open' : ''}`}>
        {['home', 'about', 'services', 'contact'].map((item) => (
          <a key={item} href={`#${item}`} onClick={(e) => { e.preventDefault(); scrollTo(item); }}>
            {item.charAt(0).toUpperCase() + item.slice(1)}
          </a>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;
