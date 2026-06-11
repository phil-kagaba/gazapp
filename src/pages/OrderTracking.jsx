import React, { useState } from 'react';
import { mockOrders } from '../data/orders';
import '../styles/globals.css';

const OrderTracking = () => {
  const [selectedOrder, setSelectedOrder] = useState(mockOrders[0]);

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Order Tracking</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '2rem' }}>
        {/* Order List */}
        <div>
          <h3 style={{ marginBottom: '1rem' }}>My Orders</h3>
          {mockOrders.map((order) => (
            <div
              key={order.id}
              className="card"
              style={{
                marginBottom: '1rem',
                cursor: 'pointer',
                backgroundColor:
                  selectedOrder.id === order.id
                    ? '#e7f1ff'
                    : 'var(--white)',
                borderColor:
                  selectedOrder.id === order.id
                    ? 'var(--primary-color)'
                    : 'var(--border-color)',
              }}
              onClick={() => setSelectedOrder(order)}
            >
              <div style={{ marginBottom: '0.5rem' }}>
                <strong>{order.id}</strong>
              </div>
              <div style={{ fontSize: '0.9rem', color: 'var(--text-light)', marginBottom: '0.5rem' }}>
                {order.items.length} items • ₹{order.totalPrice.toFixed(2)}
              </div>
              <span className={`badge badge-${order.status === 'delivered' ? 'success' : 'warning'}`}>
                {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
              </span>
            </div>
          ))}
        </div>

        {/* Order Details */}
        <div className="card">
          <div className="card-header">
            <h3>Order Details</h3>
          </div>
          <div className="card-body" style={{ padding: '1.5rem' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Order {selectedOrder.id}</h4>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Status:</strong>
                <span
                  className={`badge badge-${selectedOrder.status === 'delivered' ? 'success' : 'warning'}`}
                  style={{ marginLeft: '0.5rem' }}
                >
                  {selectedOrder.status.charAt(0).toUpperCase() + selectedOrder.status.slice(1)}
                </span>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Delivery Date:</strong> {selectedOrder.deliveryDate}
              </div>
            </div>

            {/* Items */}
            <div style={{ marginBottom: '1.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Items</h4>
              {selectedOrder.items.map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginBottom: '0.75rem',
                  }}
                >
                  <span>
                    {item.name} x {item.quantity}
                  </span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>

            {/* Timeline */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
              <h4 style={{ marginBottom: '1rem' }}>Tracking Timeline</h4>
              <div style={{ position: 'relative', paddingLeft: '2rem' }}>
                {selectedOrder.trackingUpdates.map((update, index) => (
                  <div key={index} style={{ marginBottom: '1.5rem', position: 'relative' }}>
                    <div
                      style={{
                        position: 'absolute',
                        left: '-2rem',
                        top: 0,
                        width: '12px',
                        height: '12px',
                        backgroundColor:
                          index < selectedOrder.trackingUpdates.length
                            ? 'var(--secondary-color)'
                            : 'var(--border-color)',
                        borderRadius: '50%',
                        border: '3px solid var(--white)',
                      }}
                    ></div>
                    <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>
                      {update.timestamp}
                    </div>
                    <div style={{ fontWeight: 600 }}>{update.message}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderTracking;
