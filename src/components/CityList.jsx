import React, { useState } from "react";
import network from "../data/CityNetwork";

export default function CityList({ onSelect, onChange }) {
  const [name, setName] = useState("");

  const add = () => {
    if (!name.trim()) return;
    network.addCity(name);
    setName("");
    onChange();
  };

  const remove = (cityName) => {
    network.deleteCity(cityName);
  
    if (onSelect) {
      onSelect(prev => (prev === cityName ? null : prev));
    }
    onChange(); 
  };
  

  return (
    <div>
      <h2>Parcial 3 - City Network</h2>

      <ul>
        {network.cities.map(c => (
          <li key={c.name}>
            <button onClick={() => onSelect(c.name)}>{c.name}</button>
            <button onClick={() => remove(c.name)}>❌ Eliminar</button>
          </li>
        ))}
      </ul>

      <input
        placeholder="Nueva ciudad"
        value={name}
        onChange={e => setName(e.target.value)}
      />
      <button onClick={add}>Agregar</button>
    </div>
  );
}

