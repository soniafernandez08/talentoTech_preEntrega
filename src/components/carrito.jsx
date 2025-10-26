import React from "react";

const Cart = ({ cartItems, onRemoveItem }) => {
  const total = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  return (
    <div style={{ minWidth: "250px" }}>
      <h2>Carrito</h2>
      {cartItems.length === 0 ? (
        <p>El carrito está vacío</p>
      ) : (
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name} - ${item.price} x {item.quantity}
              <button onClick={() => onRemoveItem(item.id)}>❌</button>
            </li>
          ))}
        </ul>
      )}
      <hr />
      <h3>Total: ${total.toFixed(2)}</h3>
    </div>
  );
};

export default Cart;


  