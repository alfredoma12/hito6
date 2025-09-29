import React from "react";
import { useCart } from "./CartContext.jsx";

const Navbar = ({ setView }) => {
  const { total } = useCart();

  const formatPrice = (num) => num.toLocaleString("es-CL");

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-3">
      <a className="navbar-brand" href="#" onClick={() => setView("home")}>
        🍕 MammaMia
      </a>
      <button className="btn btn-success ms-auto" onClick={() => setView("cart")}>
        🛒 Total: ${formatPrice(total)}
      </button>
    </nav>
  );
};

export default Navbar;
