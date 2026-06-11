import React from 'react';
import { mockInventory } from '../data/orders';
import '../styles/globals.css';

const SellerInventory = () => {
  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Inventory Management</h1>

      <div className="card">
        <div className="card-header">
          <h3>Current Stock Levels</h3>
        </div>
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Current Stock</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Min Stock</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Max Stock</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Status</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Last Restocked</th>
              </tr>
            </thead>
            <tbody>
              {mockInventory.map((item) => {
                const isLowStock = item.quantity <= item.reorderLevel;
                const statusColor = isLowStock
                  ? 'var(--danger-color)'
                  : 'var(--secondary-color)';

                return (
                  <tr key={item.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                    <td style={{ padding: '1rem', fontWeight: 600 }}>
                      {item.productName}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center', fontWeight: 600 }}>
                      {item.quantity}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {item.minStock}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      {item.maxStock}
                    </td>
                    <td style={{ padding: '1rem', textAlign: 'center' }}>
                      <span
                        className="badge"
                        style={{
                          backgroundColor: statusColor,
                          color: 'var(--white)',
                        }}
                      >
                        {isLowStock ? 'Low Stock' : 'In Stock'}
                      </span>
                    </td>
                    <td style={{ padding: '1rem' }}>{item.lastRestocked}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default SellerInventory;
