import React from "react";
import { useCart } from "./CartContext.jsx";

const Cart = () => {
  const { cart, increase, decrease, removeFromCart, total } = useCart();

  if (cart.length === 0) return <p className="text-center mt-4">El carrito está vacío.</p>;

  return (
    <div className="container mt-4">
      <h1>🛒 Carrito</h1>
      {cart.map((pizza) => (
        <div key={pizza.id} className="d-flex align-items-center mb-3">
          <img src={pizza.img} alt={pizza.name} width="80" />
          <div className="ms-3">
            <h5>{pizza.name}</h5>
            <p>Precio: ${pizza.price}</p>
            <div>
              <button onClick={() => decrease(pizza.id)}>-</button>
              <span>{pizza.count}</span>
              <button onClick={() => increase(pizza.id)}>+</button>
              <button onClick={() => removeFromCart(pizza.id)}>Eliminar</button>
            </div>
          </div>
          <p className="ms-auto">Subtotal: ${pizza.price * pizza.count}</p>
        </div>
      ))}
      <h3>Total: ${total}</h3>
    </div>
  );
};

export default Cart;
