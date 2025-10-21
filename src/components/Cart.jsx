import React from 'react';

const Cart = ({ cartItems, onRemoveFromCart, onDecreaseQuantity, onIncreaseQuantity, onCloseCart }) => {
  const total = cartItems.reduce((sum, product) => sum + (product.price * product.quantity), 0);

  return (
    <div className="cart">
      <div className="cart-header">
        <h2>🛒 Tu Carrito ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})</h2>
        <button className="close-cart-btn" onClick={onCloseCart}>×</button>
      </div>
      
      {cartItems.length === 0 ? (
        <div className="empty-cart">El carrito está vacío</div>
      ) : (
        <>
          <div className="cart-items">
            {cartItems.map((product) => (
              <div key={product.id} className="cart-item">
                <div className="cart-item-info">
                  <div className="product-name">{product.name}</div>
                  <div className="quantity-controls">
                    <button 
                      className="quantity-btn"
                      onClick={() => onDecreaseQuantity(product.id)}
                    >
                      -
                    </button>
                    <span className="quantity-display">{product.quantity}</span>
                    <button 
                      className="quantity-btn"
                      onClick={() => onIncreaseQuantity(product.id)}
                    >
                      +
                    </button>
                  </div>
                  <div className="product-subtotal">${(product.price * product.quantity).toFixed(2)}</div>
                </div>
                <button 
                  className="remove-btn"
                  onClick={() => onRemoveFromCart(product.id)}
                  title="Eliminar producto"
                >
                  ❌
                </button>
              </div>
            ))}
          </div>
          <div className="cart-total">
            Total: ${total.toFixed(2)}
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
