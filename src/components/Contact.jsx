import React from 'react';

const Contact = () => (
  <section id="contact" className="section">
    <div className="section-container">
      <div className="section-tag">Contact</div>
      <h2 className="section-title">Get In <span>Touch</span></h2>
      <p className="section-desc">
        Reach out for diagnostics inquiries, partnerships, or any professional collaboration.
      </p>

      <div className="contact-info-only">
        {[
          {
            icon: '📞',
            label: 'Phone',
            value: <a href="tel:9082137059">9082137059</a>,
          },
          {
            icon: '✉️',
            label: 'Email',
            value: <a href="mailto:gd.shashi1@gmail.com">gd.shashi1@gmail.com</a>,
          },
          {
            icon: '🌐',
            label: 'Website',
            value: <a href="https://www.gd-lab.com" target="_blank" rel="noreferrer">www.gd-lab.com</a>,
          },
          {
            icon: '📍',
            label: 'Address',
            value: 'Maa Complex, D.N. Singh Road, Near Bishari Mandir, Deep Nagar Chowk, Kharmanchak, Bhagalpur, Bihar - 812001',
          },
        ].map((item) => (
          <div className="contact-card" key={item.label}>
            <div className="contact-icon">{item.icon}</div>
            <div>
              <div className="contact-card-label">{item.label}</div>
              <div className="contact-card-value">{item.value}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Contact;
