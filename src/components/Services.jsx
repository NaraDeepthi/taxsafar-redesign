import React from 'react';
import { servicesData } from '../data/content';

const Services = () => {
  return (
    <section id="services" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Comprehensive Tax Solutions</h2>
          <p>Everything you need under one roof — from individual to enterprise taxation</p>
        </div>
        <div className="cards-grid">
          {servicesData.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                <i className={`fas ${service.icon}`}></i>
              </div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <a href="/services" className="service-link">
                Learn more <i className="fas fa-chevron-right"></i>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;