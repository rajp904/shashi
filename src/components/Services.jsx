import React from 'react';

const services = [
  {
    icon: '🔬',
    title: 'Diagnostics Coordination',
    desc: 'Coordinating end-to-end diagnostic workflows across multiple centers, ensuring timely sample collection, processing, and accurate result delivery.',
  },
  {
    icon: '🏥',
    title: 'Lab Operations Management',
    desc: 'Overseeing day-to-day laboratory operations including staffing, equipment maintenance, inventory management, and regulatory compliance.',
  },
  {
    icon: '📋',
    title: 'Reporting & Documentation',
    desc: 'Ensuring accurate, timely, and standardized diagnostic reports. Maintaining records in compliance with healthcare regulations and GD Labs protocols.',
  },
  {
    icon: '📈',
    title: 'Cluster Performance Oversight',
    desc: 'Monitoring KPIs across the cluster, identifying gaps, and implementing strategies to improve service quality and operational efficiency.',
  },
  {
    icon: '🤝',
    title: 'Doctor & Client Relations',
    desc: 'Building and maintaining strong relationships with referring doctors, hospitals, and corporate clients to drive business growth and patient satisfaction.',
  },
  {
    icon: '✅',
    title: 'Quality Assurance',
    desc: 'Implementing and monitoring quality control measures to ensure all diagnostic outputs meet national and international healthcare standards.',
  },
  {
    icon: '🚀',
    title: 'Business Development',
    desc: 'Identifying new opportunities for expanding GD Labs services in the region, onboarding new partners, and increasing market penetration.',
  },
  {
    icon: '👥',
    title: 'Team Training & Development',
    desc: 'Training field staff and lab personnel on best practices, customer service, and operational procedures to maintain service excellence.',
  },
];

const Services = () => (
  <section id="services" className="section section-alt">
    <div className="section-container">
      <div className="section-tag">What I Do</div>
      <h2 className="section-title">Services & <span>Expertise</span></h2>
      <p className="section-desc">
        Comprehensive diagnostic management services delivered with precision, accountability, and a patient-first approach.
      </p>

      <div className="services-grid">
        {services.map((s) => (
          <div className="service-card" key={s.title}>
            <div className="service-icon">{s.icon}</div>
            <div className="service-title">{s.title}</div>
            <p className="service-desc">{s.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
