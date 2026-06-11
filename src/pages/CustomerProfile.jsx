import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import '../styles/auth.css';

const CustomerProfile = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || 'John Doe',
    email: user?.email || 'john@example.com',
    phone: user?.phone || '+1 234 567 8900',
    address: user?.address || '123 Main Street, City',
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
    // Update user profile
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Customer Profile</h1>

      <div style={{ display: 'grid', gridTemplateColumns: '300px 1fr', gap: '2rem' }}>
        {/* Sidebar */}
        <div className="card">
          <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
            <div
              style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                backgroundColor: 'var(--primary-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'var(--white)',
                fontSize: '2rem',
                margin: '0 auto 1rem',
              }}
            >
              👤
            </div>
            <h3>{formData.name}</h3>
            <p style={{ color: 'var(--text-light)', marginTop: '0.5rem' }}>
              Regular Customer
            </p>
          </div>

          <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '1rem' }}>
            <div style={{ marginBottom: '0.75rem' }}>
              <strong>Email:</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                {formData.email}
              </p>
            </div>
            <div>
              <strong>Phone:</strong>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>
                {formData.phone}
              </p>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div>
          {/* Profile Form */}
          <div className="card" style={{ marginBottom: '2rem' }}>
            <div className="card-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3>Personal Information</h3>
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
                    <label className="form-label">Full Name</label>
                    <input
                      type="text"
                      name="name"
                      className="form-input"
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Email</label>
                    <input
                      type="email"
                      name="email"
                      className="form-input"
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      className="form-input"
                      value={formData.phone}
                      onChange={handleChange}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Address</label>
                    <textarea
                      name="address"
                      className="form-input"
                      rows="3"
                      value={formData.address}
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
                    <strong>Full Name:</strong>
                    <p>{formData.name}</p>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Email:</strong>
                    <p>{formData.email}</p>
                  </div>
                  <div style={{ marginBottom: '1rem' }}>
                    <strong>Phone:</strong>
                    <p>{formData.phone}</p>
                  </div>
                  <div>
                    <strong>Address:</strong>
                    <p>{formData.address}</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Account Settings */}
          <div className="card">
            <div className="card-header">
              <h3>Account Settings</h3>
            </div>
            <div className="card-body" style={{ padding: '1.5rem' }}>
              <div style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Change Password</h4>
                <p style={{ color: 'var(--text-light)', marginBottom: '1rem' }}>
                  Update your password to keep your account secure
                </p>
                <button className="btn btn-outline btn-sm">
                  Change Password
                </button>
              </div>

              <div style={{ marginBottom: '1.5rem' }}>
                <h4 style={{ marginBottom: '0.5rem' }}>Delete Account</h4>
                <p style={{ color: 'var(--text-light)' }}>
                  Permanently delete your account and all associated data
                </p>
                <button
                  className="btn btn-outline btn-sm"
                  style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}
                >
                  Delete Account
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerProfile;
