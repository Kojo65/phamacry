import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="container">
        <h1 className="logo">
          <Link to="/" onClick={closeMenu}>PharmacyMS</Link>
        </h1>
        
        <div className="menu-toggle" onClick={toggleMenu}>
          <span></span>
          <span></span>
          <span></span>
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-links">
            <li>
              <Link 
                to="/" 
                className={location.pathname === '/' ? 'active' : ''}
                onClick={closeMenu}
              >
                Dashboard
              </Link>
            </li>
            <li>
              <Link 
                to="/medicines" 
                className={location.pathname.startsWith('/medicines') ? 'active' : ''}
                onClick={closeMenu}
              >
                Medicines
              </Link>
            </li>
            <li>
              <Link 
                to="/suppliers" 
                className={location.pathname.startsWith('/suppliers') ? 'active' : ''}
                onClick={closeMenu}
              >
                Suppliers
              </Link>
            </li>
            <li>
              <Link 
                to="/customers" 
                className={location.pathname.startsWith('/customers') ? 'active' : ''}
                onClick={closeMenu}
              >
                Customers
              </Link>
            </li>
            <li>
              <Link 
                to="/prescriptions" 
                className={location.pathname.startsWith('/prescriptions') ? 'active' : ''}
                onClick={closeMenu}
              >
                Prescriptions
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;