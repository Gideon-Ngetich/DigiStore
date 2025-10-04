import React, { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import ProductGrid from './ProductGrid';
import { productsAPI } from '../services/api';

const Products = () => {
  const { category } = useParams();
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('q');

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    category: category || 'All',
    minPrice: '',
    maxPrice: '',
    inStock: false,
    sortBy: 'createdAt',
    sortOrder: 'desc'
  });
  const [pagination, setPagination] = useState({
    current: 1,
    total: 1,
    totalProducts: 0
  });

  useEffect(() => {
    fetchProducts();
  }, [filters, category, searchQuery]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      let response;

      if (searchQuery) {
        response = await productsAPI.search(searchQuery, {
          page: pagination.current,
          limit: 12,
          ...filters
        });
      } else if (category && category !== 'All') {
        response = await productsAPI.getByCategory(category, {
          page: pagination.current,
          limit: 12,
          ...filters
        });
      } else {
        response = await productsAPI.getAll({
          page: pagination.current,
          limit: 12,
          ...filters
        });
      }

      setProducts(response.data.data);
      setPagination(response.data.pagination || {
        current: 1,
        total: 1,
        totalProducts: response.data.data.length
      });
    } catch (error) {
      setError('Failed to load products');
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(prev => ({ ...prev, ...newFilters }));
    setPagination(prev => ({ ...prev, current: 1 }));
  };

  const handlePageChange = (newPage) => {
    setPagination(prev => ({ ...prev, current: newPage }));
    window.scrollTo(0, 0);
  };

  const categories = [
    'All',
    'Electronics',
    'Fashion',
    'Home & Kitchen',
    'Beauty',
    'Sports',
    'Automotive'
  ];

  if (loading) {
    return (
      <div className="loading">
        <div className="container">
          <div className="loading-spinner">Loading products...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="products-page">
      <div className="container">
        <div className="page-header">
          <h1>
            {searchQuery 
              ? `Search Results for "${searchQuery}"`
              : category && category !== 'All'
                ? `${category} Products`
                : 'All Products'
            }
          </h1>
          <p className="results-count">
            {pagination.totalProducts} products found
          </p>
        </div>

        <div className="products-layout">
          <aside className="filters-sidebar">
            <div className="filter-group">
              <h3>Categories</h3>
              <div className="category-filters">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`category-filter ${filters.category === cat ? 'active' : ''}`}
                    onClick={() => handleFilterChange({ category: cat })}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            <div className="filter-group">
              <h3>Price Range</h3>
              <div className="price-filters">
                <input
                  type="number"
                  placeholder="Min price"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange({ minPrice: e.target.value })}
                />
                <input
                  type="number"
                  placeholder="Max price"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange({ maxPrice: e.target.value })}
                />
              </div>
            </div>

            <div className="filter-group">
              <label className="checkbox-label">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) => handleFilterChange({ inStock: e.target.checked })}
                />
                In Stock Only
              </label>
            </div>

            <div className="filter-group">
              <h3>Sort By</h3>
              <select
                value={filters.sortBy}
                onChange={(e) => handleFilterChange({ sortBy: e.target.value })}
              >
                <option value="createdAt">Newest</option>
                <option value="price">Price: Low to High</option>
                <option value="price">Price: High to Low</option>
                <option value="name">Name</option>
                <option value="rating.average">Rating</option>
              </select>
            </div>

            <button 
              className="clear-filters"
              onClick={() => setFilters({
                category: 'All',
                minPrice: '',
                maxPrice: '',
                inStock: false,
                sortBy: 'createdAt',
                sortOrder: 'desc'
              })}
            >
              Clear Filters
            </button>
          </aside>

          <main className="products-main">
            {error ? (
              <div className="error-message">
                {error}
                <button onClick={fetchProducts} className="retry-btn">Retry</button>
              </div>
            ) : products.length > 0 ? (
              <>
                <ProductGrid products={products} />
                
                {pagination.total > 1 && (
                  <div className="pagination">
                    <button
                      disabled={pagination.current === 1}
                      onClick={() => handlePageChange(pagination.current - 1)}
                    >
                      Previous
                    </button>
                    
                    {[...Array(pagination.total)].map((_, index) => (
                      <button
                        key={index + 1}
                        className={pagination.current === index + 1 ? 'active' : ''}
                        onClick={() => handlePageChange(index + 1)}
                      >
                        {index + 1}
                      </button>
                    ))}
                    
                    <button
                      disabled={pagination.current === pagination.total}
                      onClick={() => handlePageChange(pagination.current + 1)}
                    >
                      Next
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="no-products">
                <h3>No products found</h3>
                <p>Try adjusting your filters or search terms</p>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default Products;