import React, { useState } from "react";
import CityList from "./components/CityList";
import GreenZones from "./components/GreenZones";
import CityStats from "./components/CityStats";

export default function App() {
  const [selected, setSelected] = useState(null);
  const [_, forceUpdate] = useState(0);

  const refresh = () => forceUpdate(n => n + 1);

  return (
    <div style={{ display: "flex", gap: "30px", padding: "20px" }}>
      <CityList onSelect={setSelected} onChange={refresh} />

      {selected && (
        <div>
          <h2>Ciudad seleccionada: {selected}</h2>

          <GreenZones cityName={selected} onChange={refresh} />
          <CityStats cityName={selected} />
        </div>
      )}
    </div>
  );
}
