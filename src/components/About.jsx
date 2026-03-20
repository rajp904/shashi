import React from 'react';

const highlights = [
  { icon: '🏥', label: 'Lab Management', sub: 'End-to-end operations' },
  { icon: '📊', label: 'Cluster Oversight', sub: 'Multi-center coordination' },
  { icon: '✅', label: 'Quality Assurance', sub: 'Standards & compliance' },
  { icon: '🤝', label: 'Client Relations', sub: 'Doctor & patient connect' },
];

const About = () => (
  <section id="about" className="section">
    <div className="section-container">
      <div className="section-tag">About Me</div>
      <h2 className="section-title">Driving Diagnostics <span>Excellence</span></h2>
      <p className="section-desc">
        A results-driven professional with deep expertise in diagnostic laboratory management and cluster operations.
      </p>

      <div className="about-grid">
        <div className="about-text">
          <p>
            I am Shashi Kumar, a Cluster Executive at General Diagnostics International (P) Ltd.,
            one of India's leading diagnostic chains. Based in Bhagalpur, Bihar, I oversee the
            operational and administrative functions of multiple diagnostic centers across my cluster.
          </p>
          <p>
            My role encompasses coordinating laboratory workflows, ensuring timely and accurate
            reporting, managing field teams, and maintaining the highest standards of patient care
            and service quality. I work closely with doctors, healthcare providers, and internal
            teams to ensure seamless diagnostic services.
          </p>
          <p>
            With a strong focus on operational efficiency and quality compliance, I am committed
            to expanding GD Labs' reach and impact in the healthcare ecosystem of Bihar.
          </p>

          <div className="about-highlights">
            {highlights.map((h) => (
              <div className="highlight-item" key={h.label}>
                <div className="highlight-icon">{h.icon}</div>
                <div>
                  <div className="highlight-label">{h.label}</div>
                  <div className="highlight-sub">{h.sub}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="about-info-card">
            {[
              { icon: '👤', label: 'Full Name', value: 'Shashi Kumar' },
              { icon: '💼', label: 'Designation', value: 'Cluster Executive' },
              { icon: '🏢', label: 'Company', value: 'General Diagnostics International (P) Ltd.' },
              { icon: '📍', label: 'Location', value: 'Bhagalpur, Bihar - 812001' },
              { icon: '📞', label: 'Phone', value: <a href="tel:9082137059">9082137059</a> },
              { icon: '✉️', label: 'Email', value: <a href="mailto:gd.shashi1@gmail.com">gd.shashi1@gmail.com</a> },
              { icon: '🌐', label: 'Website', value: <a href="https://www.gd-lab.com" target="_blank" rel="noreferrer">www.gd-lab.com</a> },
            ].map((row) => (
              <div className="info-row" key={row.label}>
                <div className="info-icon">{row.icon}</div>
                <div>
                  <div className="info-label">{row.label}</div>
                  <div className="info-value">{row.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default About;
