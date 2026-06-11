import React, { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const Login = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { login } = useAuth();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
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
    if (!formData.email || !formData.password) {
      setErrors({ email: 'All fields are required' });
      return;
    }

    // Mock login
    const userData = {
      id: 1,
      name: 'John Doe',
      email: formData.email,
      type: userType,
    };

    login(userData, userType);
    navigate(userType === 'customer' ? '/customer/dashboard' : '/seller/dashboard');
  };

  return (
    <div className="auth-container">
      <div className="auth-image">
        <div className="auth-image-content">
          <div className="auth-image-icon">
            {userType === 'customer' ? '🛒' : '🏪'}
          </div>
          <h2>{userType === 'customer' ? 'Welcome Back, Customer!' : 'Welcome Back, Seller!'}</h2>
          <p>
            {userType === 'customer'
              ? 'Order quality gas products and get them delivered to your doorstep.'
              : 'Manage your gas business and reach more customers.'}
          </p>
        </div>
      </div>

      <div className="auth-form">
        <div className="form-container">
          <div className="auth-header">
            <h1>Login</h1>
            <p>Sign in to your {userType} account</p>
          </div>

          <form onSubmit={handleSubmit}>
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
              {errors.email && <span className="form-error">{errors.email}</span>}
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

            <div className="form-checkbox">
              <input type="checkbox" id="remember" />
              <label htmlFor="remember">Remember me</label>
            </div>

            <button type="submit" className="form-submit">
              Sign In
            </button>
          </form>

          <div className="form-divider">or</div>

          <button className="form-submit" style={{ backgroundColor: '#4285F4' }}>
            Continue with Google
          </button>

          <div className="form-footer">
            <p>Don't have an account?</p>
            <Link to={`/register?type=${userType}`}>
              Create an account
            </Link>
          </div>

          <div className="form-footer" style={{ marginTop: '1.5rem' }}>
            <p>Need help?</p>
            <a href="#forgot">Forgot your password?</a>
          </div>

          <div style={{ marginTop: '2rem', textAlign: 'center' }}>
            <p style={{ color: 'var(--text-light)', marginBottom: '0.5rem' }}>
              {userType === 'customer' ? 'Want to sell gas?' : 'Want to buy gas?'}
            </p>
            <Link
              to={`/login?type=${userType === 'customer' ? 'seller' : 'customer'}`}
              style={{ color: 'var(--primary-color)', fontWeight: 600 }}
            >
              {userType === 'customer' ? 'Login as Seller' : 'Login as Customer'}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
