import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../styles/sidebar.css';

const CustomerSidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/customer/dashboard' },
    { icon: '🛒', label: 'Shop', path: '/customer/products' },
    { icon: '📦', label: 'Orders', path: '/customer/orders' },
    { icon: '🚚', label: 'Track Order', path: '/customer/tracking' },
    { icon: '👤', label: 'Profile', path: '/customer/profile' },
    { icon: '⚙️', label: 'Settings', path: '/customer/settings' },
  ];

  return (
    <>
      <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
        <div className="sidebar-brand">
          <div className="sidebar-logo">G</div>
          <span>GazApp</span>
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item) => (
            <li key={item.path} className="sidebar-menu-item">
              <Link
                to={item.path}
                className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                <span className="sidebar-icon">{item.icon}</span>
                <span className="sidebar-label">{item.label}</span>
              </Link>
            </li>
          ))}
        </nav>

        <div className="sidebar-divider"></div>

        <nav className="sidebar-menu">
          <li className="sidebar-menu-item">
            <a href="#help" className="sidebar-link">
              <span className="sidebar-icon">❓</span>
              <span className="sidebar-label">Help</span>
            </a>
          </li>
          <li className="sidebar-menu-item">
            <a href="#feedback" className="sidebar-link">
              <span className="sidebar-icon">💬</span>
              <span className="sidebar-label">Feedback</span>
            </a>
          </li>
        </nav>
      </aside>
      <button
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        title="Toggle sidebar"
      >
        {isOpen ? '✕' : '☰'}
      </button>
    </>
  );
};

export default CustomerSidebar;
