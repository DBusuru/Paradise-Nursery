import React from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartCount }) => (
  <header className="header">
    <nav>
      <Link to="/">Paradise Nursery</Link>
      <Link to="/products">Products</Link>
      <Link to="/cart" className="cart-link">
        🛒 <span className="cart-count">{cartCount}</span>
      </Link>
    </nav>
  </header>
);

export default Header;
