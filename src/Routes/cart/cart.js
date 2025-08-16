import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import CartList from './cartList';
import Navbar from '../navbar/navbar';
import './cart.css';

const CartPage = () => {
  const [cartItems, setCartItems] = useState([...CartList]);

  useEffect(() => {
    setCartItems([...CartList]); // sync with global cart
  }, []);

  const updateQuantity = (id, newQuantity) => {
    if (newQuantity < 1) return;
    CartList.forEach(item => {
      if (item.id === id) item.quantity = newQuantity;
    });
    setCartItems([...CartList]);
  };

  const removeItem = (id) => {
    const index = CartList.findIndex(item => item.id === id);
    if (index > -1) CartList.splice(index, 1);
    setCartItems([...CartList]);
  };

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = subtotal > 500 ? 0 : 25;
  const tax = subtotal * 0.1;
  const total = subtotal + shipping + tax;

  return (
    <>
      <Navbar />
      <div className="cart-page">
        <div className="cart-header">
          <h1 className="cart-title">Your Shopping Cart</h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="empty-cart">
            <h2>Your cart is empty</h2>
            <p>Continue browsing to add items to your cart</p>
            <Link to="/home" className="continue-shopping">Continue Shopping</Link>
          </div>
        ) : (
          <div className="cart-container">
            <div className="cart-items">
              {cartItems.map(item => (
                <div key={item.id} className="cart-item">
                  <button className="remove-item" onClick={() => removeItem(item.id)}>×</button>
                  <img src={item.img} alt={item.name} className="item-image" />
                  <div className="item-details">
                    <div>
                      <h3 className="item-name">{item.name}</h3>
                      <p className="item-price">${item.price.toFixed(2)}</p>
                    </div>
                    <div className="item-quantity">
                      <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                      <span>{item.quantity}</span>
                      <button className="quantity-btn" onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="order-summary">
              <h3 className="summary-title">Order Summary</h3>
              <div className="summary-row">
                <span>Subtotal</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="summary-row">
                <span>Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="summary-row total-row">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <button className="checkout-btn">Proceed to Checkout</button>
              <Link to="/home" className="continue-shopping" style={{ display: 'block', textAlign: 'center', marginTop: '1rem' }}>
                Continue Shopping
              </Link>
            </div>
          </div>
        )}
      </div>
    </>
  );
};

export default CartPage;
