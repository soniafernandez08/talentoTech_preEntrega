import React, { useState } from "react";
import ProductList from "../components/listaProductos";
import Cart from "../components/carrito";
import Layout from "../components/layout";

const Home = () => {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prev, { ...product, quantity: 1 }];
      }
    });
  };

  const handleRemoveFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <Layout>
      <ProductList onAddToCart={handleAddToCart} />
      <Cart cartItems={cart} onRemoveItem={handleRemoveFromCart} />
    </Layout>
  );
};

export default Home;
