import React from 'react';

const CTA = () => {
  return (
    <div className="container">
      <div className="cta-section">
        <h2>Ready to transform your tax experience?</h2>
        <p>Join TaxSafar today and get maximum refund with zero hassle.</p>
        <button className="btn btn-primary" style={{ background: 'white', color: '#1e40af' }}>
          Claim Your Free Consultation <i className="fas fa-calendar-check"></i>
        </button>
      </div>
    </div>
  );
};

export default CTA;