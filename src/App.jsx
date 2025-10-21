import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';
import Header from './components/Header';
import ProductList from './components/ProductList';
import Cart from './components/Cart';
import Footer from './components/Footer';
import Home from './components/Home';
import About from './components/About';
import ProductDetail from './components/ProductDetail';
import Login from './components/Login';
import Admin from './components/Admin';

// Componente para rutas protegidas
const ProtectedRoute = ({ children, isAuthenticated }) => {
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  // Funciones de autenticación
  const handleLogin = (status) => {
    setIsAuthenticated(status);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  // Agregar producto al carrito (desde los productos)
  const addToCart = (product) => {
    setCart(currentCart => {
      const existingProduct = currentCart.find(item => item.id === product.id);
      
      if (existingProduct) {
        return currentCart.map(item =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...currentCart, { ...product, quantity: 1 }];
      }
    });
  };

  // Aumentar cantidad desde el carrito
  const increaseQuantity = (productId) => {
    setCart(currentCart => {
      return currentCart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );
    });
  };

  // Reducir cantidad desde el carrito
  const decreaseQuantity = (productId) => {
    setCart(currentCart => {
      return currentCart.map(item =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      ).filter(item => item.quantity > 0);
    });
  };

  // Eliminar producto completamente
  const removeFromCart = (productId) => {
    setCart(currentCart => currentCart.filter(item => item.id !== productId));
  };

  const toggleCart = () => {
    setIsCartOpen(!isCartOpen);
  };

  return (
    <Router>
      <div className="App">
        <Header 
          cartItems={cart} 
          onToggleCart={toggleCart}
          isCartOpen={isCartOpen}
          isAuthenticated={isAuthenticated}
          onLogout={handleLogout}
        />
        
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/productos" element={<ProductList onAddToCart={addToCart} />} />
            <Route path="/producto/:id" element={<ProductDetail onAddToCart={addToCart} />} />
            <Route path="/nosotros" element={<About />} />
            <Route path="/login" element={<Login onLogin={handleLogin} />} />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute isAuthenticated={isAuthenticated}>
                  <Admin 
                    isAuthenticated={isAuthenticated} 
                    onLogout={handleLogout} 
                  />
                </ProtectedRoute>
              } 
            />
          </Routes>
        </main>
        
        {/* Carrito desplegable */}
        <div className={`cart-sidebar ${isCartOpen ? 'open' : ''}`}>
          <Cart 
            cartItems={cart} 
            onRemoveFromCart={removeFromCart}
            onDecreaseQuantity={decreaseQuantity}
            onIncreaseQuantity={increaseQuantity}
            onCloseCart={() => setIsCartOpen(false)}
          />
        </div>
        
        {/* Overlay para cerrar el carrito */}
        {isCartOpen && <div className="overlay" onClick={() => setIsCartOpen(false)}></div>}
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
