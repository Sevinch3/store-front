import React, { useState } from 'react';
import './POS.css';

const mockInventory = [
  { id: 1, name: 'Neon T-Shirt', price: 25.00, image: 'https://via.placeholder.com/100/1A1A22/A855F7?text=T-Shirt' },
  { id: 2, name: 'Cyberpunk Jacket', price: 120.00, image: 'https://via.placeholder.com/100/1A1A22/22D3EE?text=Jacket' },
  { id: 3, name: 'LED Sneakers', price: 85.00, image: 'https://via.placeholder.com/100/1A1A22/FF4D9D?text=Sneakers' },
  { id: 4, name: 'Holo Backpack', price: 65.00, image: 'https://via.placeholder.com/100/1A1A22/A855F7?text=Backpack' },
  { id: 5, name: 'Gamer Hoodie', price: 55.00, image: 'https://via.placeholder.com/100/1A1A22/22D3EE?text=Hoodie' },
  { id: 6, name: 'RGB Cap', price: 20.00, image: 'https://via.placeholder.com/100/1A1A22/FF4D9D?text=Cap' },
];

const POS = () => {
  const [cart, setCart] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredInventory = mockInventory.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product) => {
    const existing = cart.find(item => item.id === product.id);
    if (existing) {
      setCart(cart.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(cart.map(item => {
      if (item.id === id) {
        const newQ = item.quantity + delta;
        return { ...item, quantity: newQ > 0 ? newQ : 1 };
      }
      return item;
    }));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.1; // 10% tax
  const total = subtotal + tax;

  return (
    <div className="pos-container">
      <div className="pos-main">
        <div className="pos-header">
          <h2>Point of Sale</h2>
          <input 
            type="text" 
            placeholder="Search products..." 
            className="pos-search search-input"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="product-grid">
          {filteredInventory.map(product => (
            <div key={product.id} className="product-card glass-panel" onClick={() => addToCart(product)}>
              <img src={product.image} alt={product.name} />
              <div className="product-info">
                <h4>{product.name}</h4>
                <span className="price">${product.price.toFixed(2)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="pos-sidebar glass-panel">
        <h3>Current Order</h3>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">Cart is empty</div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <div className="item-details">
                  <span className="item-name">{item.name}</span>
                  <span className="item-price">${(item.price * item.quantity).toFixed(2)}</span>
                </div>
                <div className="item-actions">
                  <button onClick={() => updateQuantity(item.id, -1)}>-</button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)}>+</button>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>×</button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-summary">
          <div className="summary-row">
            <span>Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </div>
          <div className="summary-row">
            <span>Tax (10%)</span>
            <span>${tax.toFixed(2)}</span>
          </div>
          <div className="summary-row total">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>
          <button className="checkout-btn neon-button primary" disabled={cart.length === 0}>
            Pay ${total.toFixed(2)}
          </button>
        </div>
      </div>
    </div>
  );
};

export default POS;
