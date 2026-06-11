import React, { useState } from 'react';
import { gasProducts } from '../data/products';
import '../styles/globals.css';

const SellerProducts = () => {
  const [products] = useState(gasProducts.slice(0, 5));
  const [showAddForm, setShowAddForm] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    price: '',
    category: 'domestic',
  });

  const handleAddProduct = (e) => {
    e.preventDefault();
    // Add product logic
    setNewProduct({ name: '', price: '', category: 'domestic' });
    setShowAddForm(false);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1>Product Management</h1>
        <button
          className="btn btn-primary"
          onClick={() => setShowAddForm(!showAddForm)}
        >
          ➕ Add New Product
        </button>
      </div>

      {/* Add Product Form */}
      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-header">
            <h3>Add New Product</h3>
          </div>
          <div className="card-body" style={{ padding: '1.5rem' }}>
            <form onSubmit={handleAddProduct}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
                <div className="form-group">
                  <label className="form-label">Product Name</label>
                  <input
                    type="text"
                    className="form-input"
                    value={newProduct.name}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        name: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Price (₹)</label>
                  <input
                    type="number"
                    className="form-input"
                    value={newProduct.price}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        price: e.target.value,
                      })
                    }
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label">Category</label>
                  <select
                    className="form-input"
                    value={newProduct.category}
                    onChange={(e) =>
                      setNewProduct({
                        ...newProduct,
                        category: e.target.value,
                      })
                    }
                  >
                    <option value="domestic">Domestic</option>
                    <option value="commercial">Commercial</option>
                    <option value="portable">Portable</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Stock Quantity</label>
                  <input
                    type="number"
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="flex" style={{ gap: '1rem' }}>
                <button type="submit" className="btn btn-primary">
                  Add Product
                </button>
                <button
                  type="button"
                  className="btn btn-outline"
                  onClick={() => setShowAddForm(false)}
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="card">
        <div className="card-header">
          <h3>Your Products ({products.length})</h3>
        </div>
        <div className="card-body">
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-color)' }}>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Product</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Category</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Price</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Stock</th>
                <th style={{ padding: '1rem', textAlign: 'left' }}>Rating</th>
                <th style={{ padding: '1rem', textAlign: 'center' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                  <td style={{ padding: '1rem' }}>
                    <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                      <img
                        src={product.image}
                        alt={product.name}
                        style={{ width: '40px', height: '40px', borderRadius: '0.35rem' }}
                      />
                      {product.name}
                    </div>
                  </td>
                  <td style={{ padding: '1rem', textTransform: 'capitalize' }}>
                    {product.category}
                  </td>
                  <td style={{ padding: '1rem' }}>₹{product.price}</td>
                  <td style={{ padding: '1rem' }}>
                    <span className={`badge ${product.inStock ? 'badge-success' : 'badge-danger'}`}>
                      {product.quantity}
                    </span>
                  </td>
                  <td style={{ padding: '1rem' }}>⭐ {product.rating}</td>
                  <td style={{ padding: '1rem', textAlign: 'center' }}>
                    <button
                      className="btn btn-sm btn-outline"
                      style={{ marginRight: '0.5rem' }}
                    >
                      ✏️ Edit
                    </button>
                    <button
                      className="btn btn-sm btn-outline"
                      style={{
                        color: 'var(--danger-color)',
                        borderColor: 'var(--danger-color)',
                      }}
                    >
                      🗑️ Delete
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

export default SellerProducts;
