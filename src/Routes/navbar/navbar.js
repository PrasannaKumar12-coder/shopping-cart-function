import React from 'react';
import { FiShoppingCart } from 'react-icons/fi';
import { CgProfile } from 'react-icons/cg';
import { Link } from 'react-router-dom';
import CartList from '../cart/cartList';
import './navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="logo">PK Showrom's</div>
      
      <div className="nav-links">
        <Link to="/home" className="nav-item">Home</Link>
        
        <Link to="/cart" className="nav-item">
          <span className="cart-icon">
            <FiShoppingCart size={22} />
            <span className="cart-badge">{CartList.length}</span>
          </span>
        </Link>
        
        <Link to="/profile" className="nav-item">
          <CgProfile size={24} />
        </Link>
        
        <Link to="/contact" className="nav-item">Contact</Link>
      </div>
    </nav>
  );
};

export default Navbar;
