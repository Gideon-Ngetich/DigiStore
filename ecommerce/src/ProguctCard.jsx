import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      return;
    }
    addToCart(product);
  };

  const discount = product.originalPrice > product.price 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const renderRating = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push('★');
    }
    if (hasHalfStar) {
      stars.push('½');
    }
    while (stars.length < 5) {
      stars.push('☆');
    }

    return stars.join('');
  };

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <div className="product-image">
          <img 
            src={product.images?.[0]?.url || product.image || '/images/placeholder.jpg'} 
            alt={product.images?.[0]?.alt || product.name}
            onError={(e) => {
              e.target.src = '/images/placeholder.jpg';
            }}
          />
          {discount > 0 && <span className="discount-badge">-{discount}%</span>}
          {product.stock === 0 && <span className="out-of-stock-badge">Out of Stock</span>}
        </div>
        
        <div className="product-info">
          <h3 className="product-name">{product.name}</h3>
          <p className="product-category">{product.category}</p>
          
          <div className="product-rating">
            <span className="stars">{renderRating(product.rating?.average || 0)}</span>
            <span className="rating-text">({product.rating?.count || 0})</span>
          </div>
          
          <div className="product-pricing">
            <span className="current-price">KSH{product.price?.toFixed(2)}</span>
            {discount > 0 && (
              <span className="original-price">KSH{product.originalPrice?.toFixed(2)}</span>
            )}
          </div>

          {product.stock > 0 && (
            <p className="stock-info">{product.stock} in stock</p>
          )}
        </div>
      </Link>
      
      <button 
        className={`add-to-cart-btn ${product.stock === 0 ? 'disabled' : ''}`}
        onClick={handleAddToCart}
        disabled={product.stock === 0}
      >
        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
      </button>
    </div>
  );
};

export default ProductCard;