import React from 'react';
import '../styles/globals.css';

const SellerDashboard = () => {
  const stats = [
    { icon: '📦', label: 'Total Orders', value: '245', color: 'var(--primary-color)' },
    { icon: '💰', label: 'Total Revenue', value: '₹45,890', color: 'var(--secondary-color)' },
    { icon: '🚚', label: 'Active Deliveries', value: '12', color: 'var(--accent-color)' },
    { icon: '📊', label: 'Available Stock', value: '350', color: '#17A2B8' },
  ];

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Seller Dashboard</h1>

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
          <button className="btn btn-primary">➕ Add Product</button>
          <button className="btn btn-secondary">📋 View Orders</button>
          <button className="btn btn-outline">📊 Analytics</button>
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
                <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Amount</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Date</th>
              </tr>
            </thead>
            <tbody>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem' }}>ORD-001</td>
                <td style={{ padding: '1rem' }}>John Doe</td>
                <td style={{ padding: '1rem' }}>₹91.98</td>
                <td style={{ padding: '1rem' }}>
                  <span className="badge badge-success">Delivered</span>
                </td>
                <td style={{ padding: '1rem' }}>Jan 15, 2024</td>
              </tr>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <td style={{ padding: '1rem' }}>ORD-002</td>
                <td style={{ padding: '1rem' }}>Jane Smith</td>
                <td style={{ padding: '1rem' }}>₹52.99</td>
                <td style={{ padding: '1rem' }}>
                  <span className="badge badge-warning">Processing</span>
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

export default SellerDashboard;
