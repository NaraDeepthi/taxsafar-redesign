import React from 'react';
import { stepsData } from '../data/content';

const HowItWorks = () => {
  return (
    <section id="how-it-works" className="section" style={{ background: '#f8fafc' }}>
      <div className="container">
        <div className="section-header">
          <h2>File Taxes in 4 Simple Steps</h2>
          <p>No complexity, no hidden fees — just seamless digital tax filing</p>
        </div>
        <div className="steps">
          {stepsData.map((step, index) => (
            <div className="step" key={index}>
              <div className="step-number">{step.num}</div>
              <h4>{step.title}</h4>
              <p style={{ color: '#5b6e8c' }}>{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;