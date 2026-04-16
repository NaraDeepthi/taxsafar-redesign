import React, { useEffect, useRef } from 'react';

const Hero = () => {
  const heroRef = useRef(null);

  useEffect(() => {
    if (heroRef.current) {
      heroRef.current.classList.add('fade-up');
    }
  }, []);

  return (
    <section className="container" ref={heroRef}>
      <div className="hero">
        <div className="hero-content">
          <div className="hero-badge">
            <i className="fas fa-chart-line"></i> Smart Tax Filing 2025
          </div>
          <h1>File Taxes with<br />Confidence & Speed</h1>
          <p>Join 50,000+ happy taxpayers who save time & maximize returns with TaxSafar's AI-powered platform.</p>
          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary">
              Start Filing Free <i className="fas fa-arrow-right"></i>
            </button>
            <button className="btn btn-outline">
              Watch Demo <i className="fas fa-play"></i>
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <h3>50k+</h3>
              <p>Active Users</p>
            </div>
            <div className="stat">
              <h3>₹420Cr+</h3>
              <p>Refunds Processed</p>
            </div>
            <div className="stat">
              <h3>4.95★</h3>
              <p>User Rating</p>
            </div>
          </div>
        </div>
        <div className="hero-image">
          <i className="fas fa-chalkboard-user"></i>
          <p style={{ marginTop: '16px', fontWeight: 500, color: '#1e293b' }}>
            Instant ITR Filing • GST • TDS
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;