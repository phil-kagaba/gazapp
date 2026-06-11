import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import '../../styles/navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { cartItems } = useCart();
  const { user, logout, isAuthenticated } = useAuth();
  const { isDarkMode, toggleTheme } = useTheme();

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          <div className="navbar-logo">G</div>
          <span>GazApp</span>
        </Link>

        <button
          className="mobile-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? '✕' : '☰'}
        </button>

        <ul className={`navbar-menu ${isMenuOpen ? 'active' : ''}`}>
          <li className="navbar-item">
            <Link to="/" className="navbar-link">
              Home
            </Link>
          </li>
          {isAuthenticated && user?.type === 'customer' && (
            <>
              <li className="navbar-item">
                <Link to="/customer/products" className="navbar-link">
                  Shop
                </Link>
              </li>
              <li className="navbar-item">
                <Link to="/customer/orders" className="navbar-link">
                  Orders
                </Link>
              </li>
            </>
          )}
          {isAuthenticated && user?.type === 'seller' && (
            <>
              <li className="navbar-item">
                <Link to="/seller/dashboard" className="navbar-link">
                  Dashboard
                </Link>
              </li>
              <li className="navbar-item">
                <Link to="/seller/products" className="navbar-link">
                  Products
                </Link>
              </li>
            </>
          )}
          <li className="navbar-item">
            <Link to="/about" className="navbar-link">
              About
            </Link>
          </li>
        </ul>

        <div className="navbar-actions">
          <button className="theme-toggle" onClick={toggleTheme} title="Toggle theme">
            {isDarkMode ? '☀️' : '🌙'}
          </button>

          {isAuthenticated && user?.type === 'customer' && (
            <Link to="/cart" className="navbar-item" style={{ position: 'relative' }}>
              <span style={{ fontSize: '1.25rem' }}>🛒</span>
              {cartItems.length > 0 && (
                <span className="cart-badge">{cartItems.length}</span>
              )}
            </Link>
          )}

          {isAuthenticated ? (
            <div className="user-dropdown">
              <button
                className="navbar-link"
                onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
              >
                👤 {user?.name}
              </button>
              <div className={`user-menu ${isUserMenuOpen ? 'active' : ''}`}>
                <Link
                  to={
                    user?.type === 'customer'
                      ? '/customer/profile'
                      : '/seller/profile'
                  }
                  className="user-menu-item"
                  onClick={() => setIsUserMenuOpen(false)}
                >
                  Profile
                </Link>
                <div
                  className="user-menu-item"
                  onClick={handleLogout}
                  style={{ cursor: 'pointer' }}
                >
                  Logout
                </div>
              </div>
            </div>
          ) : (
            <>
              <Link to="/login" className="navbar-link">
                Login
              </Link>
              <Link to="/register" className="btn btn-primary btn-sm">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
