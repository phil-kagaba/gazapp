import React from 'react';
import { mockDeliveries } from '../data/orders';
import '../styles/globals.css';

const SellerDeliveries = () => {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Delivery Management</h1>

      <div className="card">
        <div className="card-header">
          <h3>Active Deliveries</h3>
        </div>
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Delivery ID</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Order</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Partner</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Location</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Start Time</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockDeliveries.map((delivery) => (
                <tr key={delivery.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem', fontWeight: 600 }}>{delivery.id}</td>
                  <td style={{ padding: '1rem' }}>{delivery.orderId}</td>
                  <td style={{ padding: '1rem' }}>{delivery.deliveryPartner}</td>
                  <td style={{ padding: '1rem', fontSize: '0.9rem' }}>
                    {delivery.location}
                  </td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge badge-${delivery.status === 'delivered' ? 'success' : 'warning'}`}>
                      {delivery.status === 'in-transit' ? 'In Transit' : 'Delivered'}
                    </span>
                  </td>
                  <td style={{ padding: '1rem', fontSize: '0.9rem' }}>
                    {delivery.startTime}
                  </td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button className="btn btn-sm btn-primary">
                      Update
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

export default SellerDeliveries;
