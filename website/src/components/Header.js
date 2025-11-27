import React from 'react';
import { Link } from 'react-router-dom';
import './Header.css';

function Header() {
  return (
    <nav className="custom-navbar">
      <div className="nav-container">
        <Link className="brand" to="/">Cake Heaven</Link>

        <div className="nav-links">
          <Link className="nav-item" to="/">Home</Link>
          <Link className="nav-item" to="/orders">Order</Link>
          <Link className="nav-item" to="/custom-cake">Build Your Cake</Link>
          <Link className="nav-item" to="/cart">Cart</Link>
          <Link className="nav-item" to="/logout">Logout</Link>
        </div>
      </div>
    </nav>
  );
}

export default Header;
