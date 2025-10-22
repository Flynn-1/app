import React from "react";
import { Link, useLocation } from "react-router-dom";

const Header = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path;
  };

  return (
    <header className="dark-header">
      <Link to="/" className="dark-logo">
        CYLRC
      </Link>
      
      <nav className="dark-nav">
        <Link 
          to="/" 
          className={`dark-nav-link ${isActive('/') ? 'active' : ''}`}
        >
          Home
        </Link>
        <Link 
          to="/airdrop" 
          className={`dark-nav-link ${isActive('/airdrop') ? 'active' : ''}`}
        >
          Airdrop
        </Link>
        <Link 
          to="/tokenomics" 
          className={`dark-nav-link ${isActive('/tokenomics') ? 'active' : ''}`}
        >
          Tokenomics
        </Link>
        <Link 
          to="/whitepaper" 
          className={`dark-nav-link ${isActive('/whitepaper') ? 'active' : ''}`}
        >
          Whitepaper
        </Link>
        <Link 
          to="/contact" 
          className={`dark-nav-link ${isActive('/contact') ? 'active' : ''}`}
        >
          Contact
        </Link>
      </nav>
    </header>
  );
};

export default Header;