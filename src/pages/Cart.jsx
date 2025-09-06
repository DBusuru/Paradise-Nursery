import React from 'react';
import CartItem from '../components/CartItem';
import { Link } from 'react-router-dom';

const Cart = ({ cart, onIncrease, onDecrease, onDelete }) => {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const totalCost = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>
      <div className="cart-summary">
        <span>Total Plants: {totalItems}</span>
        <span>Total Cost: ${totalCost.toFixed(2)}</span>
      </div>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="cart-items-list">
          {cart.map((item) => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={onIncrease}
              onDecrease={onDecrease}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
      <div className="cart-actions">
        <Link to="/products" className="continue-shopping-btn">Continue Shopping</Link>
        <button className="checkout-btn" disabled={cart.length === 0}>Checkout</button>
      </div>
    </div>
  );
};

export default Cart;
