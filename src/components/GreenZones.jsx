import React, { useState } from "react";
import network from "../data/CityNetwork";

export default function GreenZones({ cityName, onChange }) {
  const city = network.findCity(cityName);

  const addZone = () => {
    const name = prompt("Nombre zona:");
    if (!name) return;

    city.greenZones.push({ name, subzones: [] });
    onChange();
  };

  const editZone = (zone) => {
    const newName = prompt("Nuevo nombre:", zone.name);
    if (!newName) return;
    zone.name = newName;
    onChange();
  };

  const addSubzone = (zone) => {
    const name = prompt("Nombre Subzona:");
    if (!name) return;

    zone.subzones.push({ name, subzones: [] });
    onChange();
  };

  const renderZones = (zones, level = 0) => (
    <ul style={{ marginLeft: level * 20 }}>
      {zones.map((z, i) => (
        <li key={i}>
          {z.name}
          <button onClick={() => editZone(z)}>✏️ Editar</button>
          <button onClick={() => addSubzone(z)}>➕ Subzona</button>

          {z.subzones.length > 0 && renderZones(z.subzones, level + 1)}
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      <h3>Zonas Verdes de {cityName}</h3>
      {renderZones(city.greenZones)}
      <button onClick={addZone}>Agregar Zona Verde</button>
    </div>
  );
}

