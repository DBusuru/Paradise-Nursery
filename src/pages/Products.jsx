import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';

const Products = ({ plants, onAddToCart }) => {
  const [showAdded, setShowAdded] = useState(false);

  // Group plants by category
  const categories = Array.from(new Set(plants.map((p) => p.category)));

  const handleAdd = (plant) => {
    onAddToCart(plant);
    setShowAdded(true);
    setTimeout(() => setShowAdded(false), 1500);
  };

  return (
    <div className="products-page">
      <h2>Shop Houseplants</h2>
      {showAdded && <div className="added-to-cart-msg">Added to cart!</div>}
      {categories.map((cat) => (
        <div key={cat} className="product-category">
          <h3>{cat}</h3>
          <div className="product-list">
            {plants.filter((p) => p.category === cat).map((plant) => (
              <ProductCard key={plant.id} plant={plant} onAddToCart={handleAdd} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Products;
