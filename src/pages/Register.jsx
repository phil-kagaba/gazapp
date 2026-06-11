import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const Register = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    phone: '',
    address: '',
  });
  const [errors, setErrors] = useState({});

  const userType = searchParams.get('type') || 'customer';

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Simple validation
    if (!formData.name || !formData.email || !formData.password || !formData.phone) {
      setErrors({ submit: 'All fields are required' });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors({ password: 'Passwords do not match' });
      return;
    }

    // Mock registration
    const userData = {
      id: 1,
      name: formData.name,
      email: formData.email,
      phone: formData.phone,
      address: formData.address,
      type: userType,
    };

    register(userData, userType);
    navigate(userType === 'customer' ? '/customer/dashboard' : '/seller/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-image">
        <div className="auth-image-content">
          <div className="auth-image-icon">
            {userType === 'customer' ? '🎉' : '🚀'}
          </div>
          <h2>{userType === 'customer' ? 'Join GazApp!' : 'Start Your Business!'}</h2>
          <p>
            {userType === 'customer'
              ? 'Create your account and discover the best gas delivery service.'
              : 'Register as a seller and grow your gas business with us.'}
          </p>
        </div>
      </div>

      <div className="auth-form">
        <div className="form-container">
          <div className="auth-header">
            <h1>Create Account</h1>
            <p>Sign up as a {userType}</p>
          </div>

          {errors.submit && (
            <div className="alert alert-danger" style={{ marginBottom: '1rem' }}>
              {errors.submit}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                placeholder="John Doe"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Email</label>
              <input
                type="email"
                name="email"
                className="form-input"
                placeholder="you@example.com"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Phone</label>
              <input
                type="tel"
                name="phone"
                className="form-input"
                placeholder="+1 234 567 8900"
                value={formData.phone}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Address</label>
              <input
                type="text"
                name="address"
                className="form-input"
                placeholder="Your address"
                value={formData.address}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Password</label>
              <input
                type="password"
                name="password"
                className="form-input"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Confirm Password</label>
              <input
                type="password"
                name="confirmPassword"
                className="form-input"
                placeholder="••••••••"
                value={formData.confirmPassword}
                onChange={handleChange}
              />
              {errors.password && (
                <span className="form-error">{errors.password}</span>
              )}
            </div>

            <div className="form-checkbox">
              <input type="checkbox" id="terms" required />
              <label htmlFor="terms">
                I agree to the Terms of Service and Privacy Policy
              </label>
            </div>

            <button type="submit" className="form-submit">
              Create Account
            </button>
          </form>

          <div className="form-footer">
            <p>Already have an account?</p>
            <Link to={`/login?type=${userType}`}>
              Sign in here
            </Link>
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>
              {userType === 'customer' ? 'Want to sell gas?' : 'Want to buy gas?'}
            </p>
            <Link
              to={`/register?type=${userType === 'customer' ? 'seller' : 'customer'}`}
              style={{ color: 'var(--primary-color)', fontWeight: 600 }}
            >
              {userType === 'customer' ? 'Register as Seller' : 'Register as Customer'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
