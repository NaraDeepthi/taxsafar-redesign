import React from 'react';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-col">
            <h4>TaxSafar</h4>
            <a href="/about">About Us</a>
            <a href="/careers">Careers</a>
            <a href="/press">Press</a>
          </div>
          <div className="footer-col">
            <h4>Products</h4>
            <a href="/itr-filing">ITR Filing</a>
            <a href="/gst-returns">GST Returns</a>
            <a href="/tax-calculator">Tax Calculator</a>
          </div>
          <div className="footer-col">
            <h4>Support</h4>
            <a href="/help">Help Center</a>
            <a href="/contact">Contact Support</a>
            <a href="/community">Community</a>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <a href="/privacy">Privacy Policy</a>
            <a href="/terms">Terms of Service</a>
            <a href="/security">Security</a>
          </div>
        </div>
        <div className="copyright">
          <p>&copy; 2025 TaxSafar — Modern Tax Filing Platform. All rights reserved.</p>
          <div className="social-icons">
            <i className="fab fa-twitter"></i>
            <i className="fab fa-linkedin-in"></i>
            <i className="fab fa-facebook-f"></i>
            <i className="fab fa-instagram"></i>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;