import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/landing.css';

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: '⚡',
      title: 'Fast Delivery',
      description: 'Get your gas delivered within hours with our efficient delivery network.',
    },
    {
      icon: '🔒',
      title: 'Safe & Secure',
      description: 'All transactions are secure and we follow safety protocols strictly.',
    },
    {
      icon: '💰',
      title: 'Best Prices',
      description: 'Competitive pricing with regular discounts and offers.',
    },
    {
      icon: '📱',
      title: 'Easy Booking',
      description: 'Simple and intuitive interface for quick and easy booking.',
    },
    {
      icon: '🚚',
      title: 'Real-time Tracking',
      description: 'Track your delivery in real-time and know exactly when it arrives.',
    },
    {
      icon: '🎁',
      title: 'Rewards Program',
      description: 'Earn rewards with every purchase and unlock exclusive benefits.',
    },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Customers' },
    { number: '500+', label: 'Sellers' },
    { number: '100K+', label: 'Orders Delivered' },
    { number: '24/7', label: 'Support' },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1>Fast & Reliable Gas Delivery at Your Doorstep</h1>
            <p>
              Connect with trusted gas sellers and get premium quality gas delivered
              safely to your home. Quick, secure, and affordable.
            </p>
            <div className="cta-buttons">
              <button
                className="btn btn-hero-primary"
                onClick={() => navigate('/login')}
              >
                Continue as Customer
              </button>
              <button
                className="btn btn-hero-secondary"
                onClick={() => navigate('/login')}
              >
                Continue as Seller
              </button>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="https://via.placeholder.com/400x400?text=Gas+Delivery"
              alt="Gas Delivery"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="section-title">
          <h2>Why Choose GazApp?</h2>
          <p className="section-subtitle">
            Experience the best gas delivery service with professional support
          </p>
        </div>
        <div className="features-grid">
          {features.map((feature, index) => (
            <div key={index} className="feature-card">
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="role-section">
        <div className="section-title">
          <h2>Get Started Today</h2>
          <p className="section-subtitle">Choose your role and join our community</p>
        </div>
        <div className="role-cards">
          <div className="role-card" onClick={() => navigate('/register?type=customer')}>
            <div className="role-icon">🛒</div>
            <h3>Become a Customer</h3>
            <p className="role-description">
              Browse and order quality gas cylinders from verified sellers.
            </p>
            <ul className="role-features">
              <li>Browse premium gas products</li>
              <li>Fast and secure delivery</li>
              <li>Track your orders real-time</li>
              <li>Exclusive discounts</li>
              <li>24/7 customer support</li>
            </ul>
            <button className="btn btn-primary role-btn">
              Register as Customer
            </button>
          </div>

          <div className="role-card" onClick={() => navigate('/register?type=seller')}>
            <div className="role-icon">🏪</div>
            <h3>Become a Seller</h3>
            <p className="role-description">
              Reach more customers and grow your gas business with us.
            </p>
            <ul className="role-features">
              <li>Reach more customers</li>
              <li>Manage products easily</li>
              <li>Track orders and deliveries</li>
              <li>Detailed analytics</li>
              <li>Business growth tools</li>
            </ul>
            <button className="btn btn-secondary role-btn">
              Register as Seller
            </button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, index) => (
            <div key={index} className="stat">
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Landing;
