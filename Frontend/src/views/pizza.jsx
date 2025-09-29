import { useEffect, useState } from "react";

const Pizza = () => {
  const [pizza, setPizza] = useState(null);

  useEffect(() => {
    const fetchPizza = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/pizzas/p001");
        const data = await response.json();
        setPizza(data);
      } catch (error) {
        console.error("Error al cargar la pizza:", error);
      }
    };

    fetchPizza();
  }, []);

  if (!pizza) {
    return <p className="text-center mt-4">Cargando pizza...</p>;
  }

  return (
    <div className="container mt-4 text-center">
      <h2 className="mb-3 text-capitalize">{pizza.name}</h2>
      <img
        src={pizza.img}
        alt={pizza.name}
        style={{ width: "300px", borderRadius: "10px" }}
        className="mb-3"
      />
      <p className="mb-3">{pizza.desc}</p>
      <p className="fw-bold">Precio: ${pizza.price}</p>
      <h4>Ingredientes:</h4>
      <ul className="list-unstyled">
        {pizza.ingredients.map((ing, i) => (
          <li key={i}>🍕 {ing}</li>
        ))}
      </ul>
      <button className="btn btn-primary mt-3">Añadir al carrito</button>
    </div>
  );
};

export default Pizza;
