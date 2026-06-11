import React from 'react';
import { useCart } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import '../styles/cart.css';

const Cart = () => {
  const { cartItems, totalPrice, updateQuantity, removeFromCart, clearCart } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => {
    if (cartItems.length > 0) {
      navigate('/customer/checkout');
    }
  };

  if (cartItems.length === 0) {
    return (
      <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem' }}>
        <div className="cart-items">
          <div className="cart-empty">
            <div className="cart-empty-icon">🛒</div>
            <h2>Your Cart is Empty</h2>
            <p>Start shopping to add items to your cart</p>
            <button
              className="btn btn-primary"
              onClick={() => navigate('/customer/products')}
              style={{ marginTop: '1rem' }}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ paddingTop: '2rem', paddingBottom: '2rem' }}>
      <h1 style={{ marginBottom: '2rem' }}>Shopping Cart ({cartItems.length})</h1>

      <div className="cart-container">
        <div className="cart-items">
          {cartItems.map((item) => (
            <div key={item.id} className="cart-item">
              <div className="cart-item-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="cart-item-details">
                <h4>{item.name}</h4>
                <p className="cart-item-category">{item.category}</p>
              </div>
              <div className="cart-item-price">₹{item.price}</div>
              <div className="cart-item-quantity">
                <button
                  className="qty-btn"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity - 1)
                  }
                >
                  −
                </button>
                <input
                  type="number"
                  className="qty-input"
                  value={item.quantity}
                  onChange={(e) =>
                    updateQuantity(item.id, parseInt(e.target.value))
                  }
                  min="1"
                />
                <button
                  className="qty-btn"
                  onClick={() =>
                    updateQuantity(item.id, item.quantity + 1)
                  }
                >
                  +
                </button>
              </div>
              <div className="cart-item-subtotal">
                ₹{(item.price * item.quantity).toFixed(2)}
              </div>
              <button
                className="cart-item-remove"
                onClick={() => removeFromCart(item.id)}
                title="Remove from cart"
              >
                🗑️
              </button>
            </div>
          ))}
        </div>

        <div className="cart-summary">
          <h3 className="summary-title">Order Summary</h3>

          <div className="summary-row">
            <span>Subtotal:</span>
            <span>₹{totalPrice.toFixed(2)}</span>
          </div>

          <div className="summary-row">
            <span>Shipping:</span>
            <span>₹50.00</span>
          </div>

          <div className="summary-row">
            <span>Tax (5%):</span>
            <span>₹{(totalPrice * 0.05).toFixed(2)}</span>
          </div>

          <div className="summary-row total">
            <span>Total:</span>
            <span>₹{(totalPrice + 50 + totalPrice * 0.05).toFixed(2)}</span>
          </div>

          <div className="promo-code">
            <label className="promo-label">Promo Code</label>
            <div className="promo-input-group">
              <input
                type="text"
                placeholder="Enter promo code"
                className="form-input"
              />
              <button>Apply</button>
            </div>
          </div>

          <div className="cart-actions">
            <button className="btn btn-primary" onClick={handleCheckout}>
              Proceed to Checkout
            </button>
            <button
              className="btn btn-outline"
              onClick={() => navigate('/customer/products')}
            >
              Continue Shopping
            </button>
            <button
              className="btn btn-outline"
              onClick={clearCart}
              style={{ color: 'var(--danger-color)', borderColor: 'var(--danger-color)' }}
            >
              Clear Cart
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
