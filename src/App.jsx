import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './pages/landing';
import Products from './pages/Products';
import Cart from './pages/Cart';
import Header from './components/Header';
import plants from './data/plants';

import './App.css';

function App() {
  // Cart state: array of { id, name, price, image, quantity }
  const [cart, setCart] = useState([]);

  // Add plant to cart
  const handleAddToCart = (plant) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === plant.id);
      if (found) {
        return prev.map((item) =>
          item.id === plant.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      } else {
        return [...prev, { ...plant, quantity: 1 }];
      }
    });
  };

  // Increase quantity
  const handleIncrease = (item) => {
    setCart((prev) =>
      prev.map((p) =>
        p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
      )
    );
  };

  // Decrease quantity
  const handleDecrease = (item) => {
    setCart((prev) =>
      prev
        .map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity - 1 } : p
        )
        .filter((p) => p.quantity > 0)
    );
  };

  // Delete item
  const handleDelete = (item) => {
    setCart((prev) => prev.filter((p) => p.id !== item.id));
  };

  // Total items in cart
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Router>
      <Header cartCount={cartCount} />
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route
          path="/products"
          element={
            <Products
              plants={plants}
              onAddToCart={handleAddToCart}
              cart={cart}
            />
          }
        />
        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              onIncrease={handleIncrease}
              onDecrease={handleDecrease}
              onDelete={handleDelete}
            />
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
