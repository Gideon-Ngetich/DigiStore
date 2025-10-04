import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import ProductGrid from './ProductGrid';
import { productsAPI } from '../services/api';
import './App.css';


const Home = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [products, setProducts] = useState([]);
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const categories = [
    'All',
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Beauty',
    'Sports',
    'Automotive'
  ];

  useEffect(() => {
    fetchProducts();
    fetchFeaturedProducts();
  }, []);

  useEffect(() => {
    if (selectedCategory === 'All') {
      fetchProducts();
    } else {
      fetchProductsByCategory();
    }
  }, [selectedCategory]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getAll({ limit: 12 });
      setProducts(response.data.data);
    } catch (error) {
      setError('Failed to load products');
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchProductsByCategory = async () => {
    try {
      setLoading(true);
      const response = await productsAPI.getByCategory(selectedCategory, { limit: 12 });
      setProducts(response.data.data);
    } catch (error) {
      setError('Failed to load products');
      console.error('Error fetching products by category:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchFeaturedProducts = async () => {
    try {
      const response = await productsAPI.getFeatured(8);
      setFeaturedProducts(response.data.data);
    } catch (error) {
      console.error('Error fetching featured products:', error);
    }
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="container">
          <div className="loading-spinner">Loading...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <h2>Welcome to DigiStore</h2>
          <p>Best deals on electronics, fashion, home goods and more</p>
          <Link to="/products" className="cta-button">
            Shop Now
          </Link>
        </div>
      </section>

      <section className="featured-section">
        <div className="container">
          <h3>Featured Products</h3>
          {featuredProducts.length > 0 ? (
            <ProductGrid products={featuredProducts} />
          ) : (
            <div className="no-products">No featured products available</div>
          )}
        </div>
      </section>

      <section className="categories-section">
        <div className="container">
          <h3>Shop by Category</h3>
          <div className="categories">
            {categories.map(category => (
              <button
                key={category}
                className={`category-btn ${selectedCategory === category ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="section-header">
            <h3>
              {selectedCategory === 'All' ? 'All Products' : `${selectedCategory} Products`}
            </h3>
            <Link to="/products" className="view-all">View All</Link>
          </div>
          
          {error ? (
            <div className="error-message">
              {error}
              <button onClick={fetchProducts} className="retry-btn">Retry</button>
            </div>
          ) : products.length > 0 ? (
            <ProductGrid products={products} />
          ) : (
            <div className="no-products">No products found in this category</div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Home;