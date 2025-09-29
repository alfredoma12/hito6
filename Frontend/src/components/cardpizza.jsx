import React from "react";
import { useCart } from "./CartContext.jsx";

const CardPizza = ({ pizza }) => {
  const { addToCart } = useCart();

  return (
    <div className="card m-2" style={{ width: "18rem" }}>
      <img src={pizza.img} className="card-img-top" alt={pizza.name} />
      <div className="card-body">
        <h5 className="card-title">{pizza.name}</h5>
        <p className="card-text">{pizza.desc}</p>
        <p className="card-text">Precio: ${pizza.price}</p>
        <button className="btn btn-primary" onClick={() => addToCart(pizza)}>
          Añadir
        </button>
      </div>
    </div>
  );
};

export default CardPizza;
