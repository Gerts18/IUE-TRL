import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import '../../styles/navbar.css';

function Navbar() {
  return (
    <nav className="new-navbar">
      <div className="nav-left">
        <RouterLink to="/" className="nav-logo">
          <img
            src="/apple-touch-icon.png"
            alt="IUETRL Logo"
            className="nav-logo-image"
          />
          <span className="nav-logo-text">
            <span className="blue">I</span>
            <span className="orange">U</span>
            <span className="green">E</span>
            <span className="blue">T</span>
            <span className="orange">R</span>
            <span className="green">L</span>
          </span>
        </RouterLink>
      </div>
      <div className="nav-right">
        <RouterLink to="/login" className="nav-button">
          Acceder
        </RouterLink>
      </div>
    </nav>
  );
}

export default Navbar;
