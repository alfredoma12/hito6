import React, { useState } from "react";
import Navbar from "./components/navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./views/Home.jsx";
import Cart from "./components/cart.jsx";

const App = () => {
  const [view, setView] = useState("home"); // controla la vista activa

  return (
    <div>
      <Navbar setView={setView} /> {/* Navbar recibe setView */}
      {view === "home" && <Home />}
      {view === "cart" && <Cart />}
      <Footer />
    </div>
  );
};

export default App;
