import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { getCartItemsCount } = useCart();
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchTerm)}`);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="header">
      <div className="top-bar">
        <div className="container">
          <div className="top-bar-content">
            <span>Welcome to DigiStore</span>
            <div className="top-links">
              <a href="#help">Help</a>
              <a href="#contact">Contact</a>
              {isAuthenticated ? (
                <div className="user-menu">
                  <span>Hello, {user?.firstName}</span>
                  <button onClick={handleLogout} className="logout-btn">Logout</button>
                </div>
              ) : (
                <Link to="/login" className="login-link">Login</Link>
              )}
            </div>
          </div>
        </div>
      </div>
      
      <div className="main-header">
        <div className="container">
          <div className="header-content">
            <Link to="/" className="logo">
              <h1>DigiStore</h1>
            </Link>
            
            <form className="search-bar" onSubmit={handleSearch}>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <button type="submit">Search</button>
            </form>
            
            <div className="header-actions">
              {isAuthenticated ? (
                <Link to="/profile" className="account-btn">
                  <i className="user-icon">👤</i>
                  Account
                </Link>
              ) : (
                <Link to="/login" className="account-btn">Login</Link>
              )}
              <Link to="/cart" className="cart-btn">
                <i className="cart-icon">🛒</i>
                Cart ({getCartItemsCount()})
              </Link>
              <button 
                className="menu-toggle"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
              >
                ☰
              </button>
            </div>
          </div>
        </div>
      </div>
      
      <nav className={`navigation ${isMenuOpen ? 'open' : ''}`}>
        <div className="container">
          <ul className="nav-links">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/products">All Products</Link></li>
            <li><Link to="/category/Electronics">Electronics</Link></li>
            <li><Link to="/category/Fashion">Fashion</Link></li>
            <li><Link to="/category/Home & Kitchen">Home & Kitchen</Link></li>
            <li><Link to="/category/Beauty">Beauty</Link></li>
          </ul>
        </div>
      </nav>
    </header>
  );
};

export default Header;