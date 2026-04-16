import React from 'react';
import { testimonialsData } from '../data/content';

const Testimonials = () => {
  const renderStars = (rating) => {
    let stars = '';
    for (let i = 1; i <= Math.floor(rating); i++) {
      stars += '★';
    }
    if (rating % 1 !== 0) {
      stars += '½';
    }
    return stars;
  };

  return (
    <section id="testimonials" className="section">
      <div className="container">
        <div className="section-header">
          <h2>Trusted by Thousands</h2>
          <p>Real stories from real taxpayers who simplified their taxes</p>
        </div>
        <div className="testimonial-grid">
          {testimonialsData.map((review, index) => (
            <div className="testimonial" key={index}>
              <div className="stars">{renderStars(review.rating)}</div>
              <p>"{review.text}"</p>
              <div className="user">
                <i className="fas fa-user-circle"></i>
                <div>
                  <strong>{review.name}</strong>
                  <br />
                  <small>{review.role}</small>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;