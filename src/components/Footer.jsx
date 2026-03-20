import React from 'react';

const Footer = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-top">
          <div className="footer-brand">
            <div className="nav-logo">
              <img src="/logo.jpg" alt="General Diagnostics Logo" className="logo-img" />
              <div className="logo-text">
                <span className="logo-name">General Diagnostics</span>
                <span className="logo-sub">International (P) Ltd.</span>
              </div>
            </div>
            <p className="footer-tagline">
              Delivering accurate, reliable, and affordable diagnostic services
              across Bihar and beyond. Your health is our priority.
            </p>
          </div>

          <div>
            <div className="footer-col-title">Quick Links</div>
            <ul className="footer-links">
              {['home', 'about', 'services', 'contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item}`} onClick={(e) => { e.preventDefault(); scrollTo(item); }}>
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </a>
                </li>
              ))}
              <li>
                <a href="https://www.gd-lab.com" target="_blank" rel="noreferrer">GD Labs Website</a>
              </li>
            </ul>
          </div>

          <div>
            <div className="footer-col-title">Contact Info</div>
            <div className="footer-contact-item">
              <span>📞</span>
              <a href="tel:9082137059">9082137059</a>
            </div>
            <div className="footer-contact-item">
              <span>✉️</span>
              <a href="mailto:gd.shashi1@gmail.com">gd.shashi1@gmail.com</a>
            </div>
            <div className="footer-contact-item">
              <span>🌐</span>
              <a href="https://www.gd-lab.com" target="_blank" rel="noreferrer">www.gd-lab.com</a>
            </div>
            <div className="footer-contact-item">
              <span>📍</span>
              <p>Maa Complex, D.N. Singh Road, Bhagalpur, Bihar - 812001</p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copy">
            © {year} Shashi Kumar — Cluster Executive,{' '}
            <a href="https://www.gd-lab.com" target="_blank" rel="noreferrer">
              General Diagnostics International (P) Ltd.
            </a>
          </p>
          <p className="footer-copy">Bhagalpur, Bihar, India</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
