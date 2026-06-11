import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../../styles/sidebar.css';

const SellerSidebar = () => {
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { icon: '📊', label: 'Dashboard', path: '/seller/dashboard' },
    { icon: '📦', label: 'Products', path: '/seller/products' },
    { icon: '📋', label: 'Orders', path: '/seller/orders' },
    { icon: '📈', label: 'Inventory', path: '/seller/inventory' },
    { icon: '🚚', label: 'Deliveries', path: '/seller/deliveries' },
    { icon: '📊', label: 'Analytics', path: '/seller/analytics' },
    { icon: '👤', label: 'Profile', path: '/seller/profile' },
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
            <a href="#support" className="sidebar-link">
              <span className="sidebar-icon">🤝</span>
              <span className="sidebar-label">Support</span>
            </a>
          </li>
          <li className="sidebar-menu-item">
            <a href="#docs" className="sidebar-link">
              <span className="sidebar-icon">📚</span>
              <span className="sidebar-label">Documentation</span>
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

export default SellerSidebar;
