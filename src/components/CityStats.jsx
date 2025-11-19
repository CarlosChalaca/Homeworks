import React from "react";
import network from "../data/CityNetwork";

export default function CityStats({ cityName }) {
  const stats = network.getCityStats(cityName);

  return (
    <div>
      <h3>Estadísticas de la ciudad</h3>
      <p><b>Altura máxima:</b> {stats.maxHeight}</p>
      <p><b>Total de Zonas Verdes:</b> {stats.totalZones}</p>
    </div>
  );
}

