import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const SellerProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    businessName: user?.name || 'Gas Business',
    businessEmail: user?.email || 'business@example.com',
    businessPhone: user?.phone || '+1 234 567 8900',
    businessAddress: user?.address || '123 Business Street, City',
    businessLicense: 'LIC-2024-001',
    bankAccount: '****8901',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsEditing(false);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Seller Profile</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
        {/* Sidebar */}
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--secondary-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--white)',
                fontSize: '2rem',
                margin: '0 auto 1rem',
              }}
            >
              🏪
            </div>
            <h3>{formData.businessName}</h3>
            <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>
              Verified Seller
            </p>
            <span
              className="badge badge-success"
              style={{ marginTop: '0.75rem', display: 'inline-block' }}
            >
              ✓ Active
            </span>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <div style={{ marginBottom: '0.75rem' }}>
              <strong>Member Since:</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                Jan 2024
              </p>
            </div>
            <div style={{ marginBottom: '0.75rem' }}>
              <strong>Total Orders:</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                245
              </p>
            </div>
            <div>
              <strong>Rating:</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                ⭐ 4.8/5
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div>
          {/* Business Profile */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Business Information</h3>
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
            </div>
            <div className="card-body" style={{ padding: '1.5rem' }}>
              {isEditing ? (
                <form onSubmit={handleSubmit}>
                  <div className="form-group">
                    <label className="form-label">Business Name</label>
                    <input
                      type="text"
                      name="businessName"
                      className="form-input"
                      value={formData.businessName}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Business Email</label>
                    <input
                      type="email"
                      name="businessEmail"
                      className="form-input"
                      value={formData.businessEmail}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Business Phone</label>
                    <input
                      type="tel"
                      name="businessPhone"
                      className="form-input"
                      value={formData.businessPhone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Business Address</label>
                    <textarea
                      name="businessAddress"
                      className="form-input"
                      rows="3"
                      value={formData.businessAddress}
                      onChange={handleChange}
                    ></textarea>
                  </div>

                  <button type="submit" className="btn btn-primary">
                    Save Changes
                  </button>
                </form>
              ) : (
                <div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Business Name:</strong>
                    <p>{formData.businessName}</p>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Business Email:</strong>
                    <p>{formData.businessEmail}</p>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Business Phone:</strong>
                    <p>{formData.businessPhone}</p>
                  </div>
                  <div>
                    <strong>Business Address:</strong>
                    <p>{formData.businessAddress}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Business Documents */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header">
              <h3>Business Documents</h3>
            </div>
            <div className="card-body" style={{ padding: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Business License:</strong>
                <p style={{ color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  {formData.businessLicense}
                </p>
                <button className="btn btn-outline btn-sm" style={{ marginTop: '0.5rem' }}>
                  View License
                </button>
              </div>
              <div>
                <strong>Tax ID:</strong>
                <p style={{ color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  TIN-2024-001234
                </p>
                <button className="btn btn-outline btn-sm" style={{ marginTop: '0.5rem' }}>
                  View Tax ID
                </button>
              </div>
            </div>
          </div>

          {/* Bank Information */}
          <div className="card">
            <div className="card-header">
              <h3>Bank Information</h3>
            </div>
            <div className="card-body" style={{ padding: '1.5rem' }}>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Account Number:</strong>
                <p style={{ color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  {formData.bankAccount}
                </p>
              </div>
              <div style={{ marginBottom: '1rem' }}>
                <strong>Bank Name:</strong>
                <p style={{ color: 'var(--text-light)', marginTop: '0.25rem' }}>
                  National Bank of Commerce
                </p>
              </div>
              <button className="btn btn-outline btn-sm">
                Update Bank Details
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SellerProfile;
