import React from 'react';
import { mockSellerOrders } from '../data/orders';
import '../styles/globals.css';

const SellerOrders = () => {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Order Management</h1>

      <div className="card">
        <div className="card-header">
          <h3>Incoming Orders</h3>
        </div>
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Order ID</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Customer</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Amount</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockSellerOrders.map((order) => (
                <tr key={order.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>{order.id}</td>
                  <td style={{ padding: '1rem' }}>{order.buyerName}</td>
                  <td style={{ padding: '1rem' }}>
                    {order.items[0]?.name} x{order.items[0]?.quantity}
                  </td>
                  <td style={{ padding: '1rem' }}>₹{order.totalPrice.toFixed(2)}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${order.status === 'delivered' ? 'success' : 'warning'}`}>
                      {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button className="btn btn-sm btn-primary" style={{ marginRight: '0.5rem' }}>
                      Accept
                    </button>
                    <button
                      className="btn btn-sm btn-outline"
                      style={{
                        color: 'var(--danger-color)',
                        borderColor: 'var(--danger-color)',
                      }}
                    >
                      Reject
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerOrders;
