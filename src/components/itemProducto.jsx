import React from "react";
import { Link } from "react-router-dom";

const ProductItem = ({ product, onAddToCart }) => {
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", width: "200px" }}>
      <Link to={`/productos/${product.id}`} style={{ textDecoration: "none", color: "black" }}>
        <img src={product.image} alt={product.name} width="100%" />
        <h3>{product.name}</h3>
      </Link>
      <p>${product.price}</p>
      <button onClick={() => onAddToCart(product)}>Agregar al carrito</button>
    </div>
  );
};

export default ProductItem;
