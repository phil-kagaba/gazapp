import React from 'react';
import '../styles/globals.css';

const CustomerDashboard = () => {
  const stats = [
    { icon: '📦', label: 'Total Orders', value: '12', color: 'var(--primary-color)' },
    { icon: '🚚', label: 'In Transit', value: '2', color: 'var(--accent-color)' },
    { icon: '✓', label: 'Delivered', value: '10', color: 'var(--secondary-color)' },
    { icon: '💰', label: 'Total Spent', value: '₹4,580', color: '#17A2B8' },
  ];

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Welcome Back! 👋</h1>

      {/* Stats Cards */}
      <div className="grid grid-4" style={{ marginBottom: '3rem' }}>
        {stats.map((stat, index) => (
          <div key={index} className="card" style={{ textAlign: 'center' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>
              {stat.icon}
            </div>
            <h4 style={{ marginBottom: '0.5rem' }}>{stat.value}</h4>
            <p style={{ color: 'var(--text-light)' }}>{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div style={{ marginBottom: '3rem' }}>
        <h2 style={{ marginBottom: '1rem' }}>Quick Actions</h2>
        <div className="flex" style={{ flexWrap: 'wrap' }}>
          <button className="btn btn-primary">🛒 Shop Now</button>
          <button className="btn btn-secondary">📦 Track Orders</button>
          <button className="btn btn-outline">⭐ Wishlist</button>
        </div>
      </div>

      {/* Recent Orders */}
      <div className="card">
        <div className="card-header">
          <h3>Recent Orders</h3>
        </div>
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Order ID</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Amount</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem' }}>ORD-001</td>
                <td style={{ padding: '1rem' }}>Domestic Gas Cylinder x2</td>
                <td style={{ padding: '1rem' }}>₹91.98</td>
                <td style={{ padding: '1rem' }}>
                  <span className="badge badge-success">Delivered</span>
                </td>
                <td style={{ padding: '1rem' }}>Jan 15, 2024</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem' }}>ORD-002</td>
                <td style={{ padding: '1rem' }}>Portable Gas Canister x5</td>
                <td style={{ padding: '1rem' }}>₹117.94</td>
                <td style={{ padding: '1rem' }}>
                  <span className="badge badge-warning">In Transit</span>
                </td>
                <td style={{ padding: '1rem' }}>Jan 17, 2024</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
