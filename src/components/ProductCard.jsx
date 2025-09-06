import React from 'react';

const ProductCard = ({ plant, onAddToCart }) => (
  <div className="product-card">
    <img src={plant.image} alt={plant.name} className="product-image" />
    <h3>{plant.name}</h3>
    <p>${plant.price.toFixed(2)}</p>
    <button onClick={() => onAddToCart(plant)}>Add to Cart</button>
  </div>
);

export default ProductCard;
