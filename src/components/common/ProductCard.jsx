import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import '../../styles/products.css';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  const handleAddToCart = () => {
    addToCart(product);
  };

  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : 0;

  return (
    <div className="product-card">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
        {!product.inStock && (
          <div className="product-badge">Out of Stock</div>
        )}
        {discount > 0 && (
          <div className="product-badge" style={{ backgroundColor: 'var(--secondary-color)' }}>
            -{discount}%
          </div>
        )}
      </div>

      <div className="product-content">
        <div className="product-category">{product.category}</div>
        <h3 className="product-name">{product.name}</h3>

        <div className="product-rating">
          <span className="stars">⭐ {product.rating}</span>
          <span className="review-count">({product.reviews} reviews)</span>
        </div>

        <div className="product-footer">
          <div>
            <div className="product-price">₹{product.price}</div>
            {product.originalPrice && (
              <span className="product-price-original">₹{product.originalPrice}</span>
            )}
          </div>
          <button
            className="btn btn-sm btn-primary product-action"
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            🛒 Add
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
