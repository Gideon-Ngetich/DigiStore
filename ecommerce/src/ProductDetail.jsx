import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { productsAPI } from '../services/api';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isAuthenticated } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getById(id);
      setProduct(response.data.data);
    } catch (error) {
      setError('Product not found');
      console.error('Error fetching product:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = () => {
    if (!isAuthenticated) {
      alert('Please login to add items to cart');
      navigate('/login');
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    alert('Product added to cart!');
  };

  const handleBuyNow = () => {
    if (!isAuthenticated) {
      alert('Please login to proceed with purchase');
      navigate('/login');
      return;
    }

    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    navigate('/cart');
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="container">
          <div className="loading-spinner">Loading product...</div>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="error-page">
        <div className="container">
          <div className="error-message">
            {error || 'Product not found'}
            <button onClick={fetchProduct} className="retry-btn">Retry</button>
          </div>
        </div>
      </div>
    );
  }

  const discount = product.originalPrice > product.price 
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  const images = product.images && product.images.length > 0 
    ? product.images 
    : [{ url: product.image || '/images/placeholder.jpg', alt: product.name }];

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
    <div className="product-detail">
      <div className="container">
        <div className="breadcrumb">
          <a href="/">Home</a> &gt; 
          <a href={`/category/${product.category}`}>{product.category}</a> &gt; 
          <span>{product.name}</span>
        </div>

        <div className="product-detail-content">
          <div className="product-images">
            <div className="main-image">
              <img 
                src={images[selectedImage]?.url} 
                alt={images[selectedImage]?.alt || product.name}
                onError={(e) => {
                  e.target.src = '/images/placeholder.jpg';
                }}
              />
            </div>
            {images.length > 1 && (
              <div className="image-thumbnails">
                {images.map((image, index) => (
                  <button
                    key={index}
                    className={`thumbnail ${selectedImage === index ? 'active' : ''}`}
                    onClick={() => setSelectedImage(index)}
                  >
                    <img 
                      src={image.url} 
                      alt={image.alt || `${product.name} ${index + 1}`}
                      onError={(e) => {
                        e.target.src = '/images/placeholder.jpg';
                      }}
                    />
                  </button>
                ))}
              </div>
            )}
          </div>
          
          <div className="product-info">
            <h1>{product.name}</h1>
            
            <div className="product-meta">
              <span className="category">{product.category}</span>
              {product.brand && <span className="brand">by {product.brand}</span>}
            </div>
            
            <div className="product-rating">
              <span className="stars">{renderRating(product.rating?.average || 0)}</span>
              <span className="rating-text">
                {product.rating?.average?.toFixed(1) || '0.0'} ({product.rating?.count || 0} reviews)
              </span>
            </div>
            
            <div className="product-pricing">
              <span className="current-price">${product.price?.toFixed(2)}</span>
              {discount > 0 && (
                <>
                  <span className="original-price">KSH{product.originalPrice?.toFixed(2)}</span>
                  <span className="discount">-{discount}%</span>
                </>
              )}
            </div>

            {product.stock > 0 ? (
              <div className="stock-available">
                <span className="in-stock">In Stock ({product.stock} available)</span>
              </div>
            ) : (
              <div className="stock-unavailable">
                <span className="out-of-stock">Out of Stock</span>
              </div>
            )}
            
            <p className="product-description">{product.description}</p>

            {product.stock > 0 && (
              <div className="quantity-selector">
                <label>Quantity:</label>
                <div className="quantity-controls">
                  <button onClick={decrementQuantity} disabled={quantity <= 1}>-</button>
                  <span>{quantity}</span>
                  <button onClick={incrementQuantity} disabled={quantity >= product.stock}>+</button>
                </div>
              </div>
            )}
            
            <div className="product-actions">
              {product.stock > 0 ? (
                <>
                  <button className="buy-now-btn" onClick={handleBuyNow}>
                    Buy Now
                  </button>
                  <button className="add-to-cart-btn" onClick={handleAddToCart}>
                    Add to Cart
                  </button>
                </>
              ) : (
                <button className="notify-btn" disabled>
                  Notify When Available
                </button>
              )}
            </div>

            <div className="product-features">
              <h4>Key Features:</h4>
              <ul>
                {product.features && product.features.length > 0 ? (
                  product.features.map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))
                ) : (
                  <>
                    <li>High quality product</li>
                    <li>Fast shipping available</li>
                    <li>Secure payment options</li>
                  </>
                )}
              </ul>
            </div>

            <div className="shipping-info">
              <h4>Shipping & Returns:</h4>
              <ul>
                <li>Free shipping on orders over $50</li>
                <li>30-day return policy</li>
                <li>Secure payment processing</li>
                <li>Customer support available 24/7</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Product Specifications */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <div className="specifications-section">
            <h3>Specifications</h3>
            <div className="specifications-grid">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div key={key} className="spec-item">
                  <span className="spec-key">{key}:</span>
                  <span className="spec-value">{value}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;