import React from 'react';

const CartItem = ({ item, onIncrease, onDecrease, onDelete }) => (
  <div className="cart-item">
    <img src={item.image} alt={item.name} className="cart-item-image" />
    <div className="cart-item-details">
      <h4>{item.name}</h4>
      <p>Unit Price: ${item.price.toFixed(2)}</p>
      <div className="cart-item-controls">
        <button onClick={() => onDecrease(item)}>-</button>
        <span>{item.quantity}</span>
        <button onClick={() => onIncrease(item)}>+</button>
        <button onClick={() => onDelete(item)} className="delete-btn">Delete</button>
      </div>
    </div>
    <div className="cart-item-total">
      ${ (item.price * item.quantity).toFixed(2) }
    </div>
  </div>
);

export default CartItem;
