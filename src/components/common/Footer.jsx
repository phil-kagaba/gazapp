import React from 'react';
import { Link } from 'react-router-dom';
import '../../styles/footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section footer-about">
            <h4>About GazApp</h4>
            <p>
              GazApp connects gas sellers with customers, providing fast and reliable
              gas delivery at your doorstep. We ensure quality products and excellent service.
            </p>
            <div className="social-links">
              <a href="#" className="social-link" title="Facebook">
                f
              </a>
              <a href="#" className="social-link" title="Twitter">
                𝕏
              </a>
              <a href="#" className="social-link" title="Instagram">
                📷
              </a>
              <a href="#" className="social-link" title="LinkedIn">
                in
              </a>
            </div>
          </div>

          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/about">About Us</Link>
              </li>
              <li>
                <Link to="#contact">Contact</Link>
              </li>
              <li>
                <a href="#faq">FAQ</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Customer</h4>
            <ul>
              <li>
                <Link to="/customer/products">Shop</Link>
              </li>
              <li>
                <Link to="/customer/orders">My Orders</Link>
              </li>
              <li>
                <a href="#track">Track Order</a>
              </li>
              <li>
                <a href="#returns">Returns</a>
              </li>
            </ul>
          </div>

          <div className="footer-section">
            <h4>Newsletter</h4>
            <p>Subscribe to get special offers and updates</p>
            <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Your email"
                required
              />
              <button type="submit">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-copyright">
            © {currentYear} GazApp. All rights reserved.
          </div>
          <div className="footer-links">
            <a href="#privacy">Privacy Policy</a>
            <a href="#terms">Terms of Service</a>
            <a href="#cookies">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
