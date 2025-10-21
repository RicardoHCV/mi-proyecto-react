import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Header = ({ cartItems, onToggleCart, isCartOpen, isAuthenticated, onLogout }) => {
  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-content">
        <Link to="/" className="logo">🛒 MiTienda</Link>
        
        {/* Menú Hamburguesa para móviles */}
        <button 
          className="mobile-menu-btn"
          onClick={toggleMobileMenu}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Navegación principal */}
        <nav className={`nav ${isMobileMenuOpen ? 'nav-open' : ''}`}>
          <Link to="/" className="nav-link" onClick={closeMobileMenu}>Inicio</Link>
          <Link to="/productos" className="nav-link" onClick={closeMobileMenu}>Productos</Link>
          <Link to="/nosotros" className="nav-link" onClick={closeMobileMenu}>Nosotros</Link>
          {isAuthenticated && (
            <Link to="/admin" className="nav-link" onClick={closeMobileMenu}>Admin</Link>
          )}
        </nav>

        {/* Acciones de usuario */}
        <div className="user-actions">
          <button className="cart-icon-btn" onClick={onToggleCart}>
            🛒 <span className="cart-text">Carrito</span> 
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
          {isAuthenticated ? (
            <button className="logout-btn" onClick={onLogout}>
              Cerrar Sesión
            </button>
          ) : (
            <Link to="/login">
              <button className="login-btn">Iniciar Sesión</button>
            </Link>
          )}
        </div>
      </div>

      {/* Overlay para móviles */}
      {isMobileMenuOpen && (
        <div className="mobile-overlay" onClick={closeMobileMenu}></div>
      )}
    </header>
  );
};

export default Header;
