import React, { useState, useCallback } from "react";
import Son from "./Son";

export const Father = () => {
  const list = [2, 4, 6, 8, 10];
  const [valor, setValor] = useState(0);

  // useCallback evita recrear la función en cada render
  const increment = useCallback((num) => {
    setValor((prev) => prev + num);
  }, []);

  return (
    <div>
      <h1>Challenge 05</h1>
      <p>Total: {valor}</p>
      <hr />

      {list.map((n, idx) => (
        <Son key={idx} numero={n} increment={increment} />
      ))}
    </div>
  );
};

export default Father;
