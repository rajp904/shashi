import React from 'react';

const Hero = () => {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-badge">
            <span></span>
            Available for Collaboration
          </div>
          <h1 className="hero-title">
            Hi, I'm <span className="highlight">Shashi Kumar</span>
          </h1>
          <p className="hero-role">Cluster Executive — General Diagnostics International</p>
          <p className="hero-desc">
            A dedicated diagnostics professional driving operational excellence across
            laboratory networks in Bihar. Specializing in cluster management, quality
            assurance, and healthcare service delivery.
          </p>
          <div className="hero-actions">
            <button className="btn-primary" onClick={() => scrollTo('contact')}>
              Get In Touch →
            </button>
            <button className="btn-outline" onClick={() => scrollTo('about')}>
              Learn More
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-card">
            <div className="hero-avatar">
              <img src="/logo.jpg" alt="General Diagnostics Logo" style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: '50%' }} />
            </div>
            <div className="hero-card-name">Shashi Kumar</div>
            <div className="hero-card-role">Cluster Executive</div>
            <div className="hero-card-company">General Diagnostics International (P) Ltd.</div>
            <div className="hero-stats">
              <div className="stat-item">
                <div className="stat-num">1+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">GD</div>
                <div className="stat-label">Labs Network</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">Bihar</div>
                <div className="stat-label">Region</div>
              </div>
              <div className="stat-item">
                <div className="stat-num">100%</div>
                <div className="stat-label">Committed</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
