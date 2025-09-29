// src/main.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "bootstrap/dist/css/bootstrap.min.css";

// Importa el CartProvider desde components
import { CartProvider } from "./components/CartContext.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {/* Envuelve tu App con CartProvider */}
    <CartProvider>
      <App />
    </CartProvider>
  </React.StrictMode>
);
