// src/views/Home.jsx
import React, { useEffect, useState } from "react";
import CardPizza from "./components/cardpizza.jsx";

const Home = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true); // para mostrar "Cargando..."

  useEffect(() => {
    fetch("http://localhost:5000/api/pizzas")
      .then((res) => res.json())
      .then((data) => {
        setPizzas(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error al cargar las pizzas:", err);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-center mt-4">Cargando pizzas...</p>;

  return (
    <main className="container mt-4">
      <h1 className="text-center mb-4">🍕 Nuestras Pizzas</h1>
      <div className="d-flex justify-content-center flex-wrap">
        {pizzas.length === 0 ? (
          <p>No hay pizzas disponibles.</p>
        ) : (
          pizzas.map((pizza) => <CardPizza key={pizza.id} pizza={pizza} />)
        )}
      </div>
    </main>
  );
};

export default Home;
