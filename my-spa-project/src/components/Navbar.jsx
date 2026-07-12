import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '@mui/material/Badge';
import Button from '@mui/material/Button';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';
import { useCart } from '../context/CartContext';
import './Navbar.css';
import Title from '../assets/img/Title.png';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { cartCount, clearCart } = useCart();
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="navbar">
      <div className="logo-wrap">
        <Link to="/" onClick={closeMenu} className="logo-link">
          <img src={Title} alt="Quirky Fruity" className="nav-logo" />
        </Link>
      </div>

      <ul className={`nav-links ${isOpen ? "open" : ""}`}>
        <li><Link to="/" onClick={closeMenu}>Home</Link></li>
        <li><Link to="/" onClick={closeMenu}>Beverages</Link></li>
        <li><Link to="/" onClick={closeMenu}>Stores</Link></li>
        <li><Link to="/About" onClick={closeMenu}>About</Link></li>
        <li><Link to="/sumit" onClick={closeMenu}>sumit</Link></li>
      </ul>

      <div className="nav-cart-wrap" aria-label={`Shopping cart, ${cartCount} items`}>
        <Link to="/cart" className="cart-link" aria-label="Open cart">
          <Badge badgeContent={cartCount} color="warning" showZero max={99}>
            <ShoppingCartIcon sx={{ color: '#111', fontSize: 28 }} aria-hidden />
          </Badge>
        </Link>
        <Button
          type="button"
          variant="outlined"
          size="small"
          onClick={clearCart}
          className="nav-clear-cart"
          sx={{
            ml: 1,
            textTransform: 'none',
            fontFamily: "'Baloo 2', 'Trebuchet MS', sans-serif",
            fontWeight: 700,
            borderColor: '#d5522f',
            color: '#d5522f',
            '&:hover': { borderColor: '#b03d22', backgroundColor: 'rgba(213, 82, 47, 0.06)' },
          }}
        >
          Clear cart
        </Button>
      </div>

      <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
        <span className="bar"></span>
        <span className="bar"></span>
        <span className="bar"></span>
      </div>
    </nav>
  );
};

export default Navbar;
