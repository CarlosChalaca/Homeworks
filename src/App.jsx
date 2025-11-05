import React, { useState } from "react";
import { Graph } from "react-d3-graph";

class GraphManager {
  constructor() {
    this.nodes = [];
    this.adjacency = {};
  }

  addNode(node) {
    if (!this.nodes.includes(node)) {
      this.nodes.push(node);
      this.adjacency[node] = [];
    }
  }

  addEdge(node1, node2) {
    if (this.adjacency[node1] && !this.adjacency[node1].includes(node2)) {
      this.adjacency[node1].push(node2);
    }
    if (this.adjacency[node2] && !this.adjacency[node2].includes(node1)) {
      this.adjacency[node2].push(node1);
    }
  }

  // Retorna todas las personas de una ciudad
  getPeopleInCity(cityName, peopleData) {
    return peopleData.filter((p) => p.city === cityName);
  }
}

export default function App() {
  const graph = new GraphManager();

  // Datos base
  const cities = ["Cali", "Bogotá", "Medellín"];
  const people = [
    { name: "Ana", age: 21, city: "Cali" },
    { name: "Luis", age: 25, city: "Bogotá" },
    { name: "Sofía", age: 19, city: "Medellín" },
    { name: "Carlos", age: 23, city: "Cali" },
  ];

  // Crear nodos y bordes
  cities.forEach((city) => graph.addNode(city));
  people.forEach((p) => {
    graph.addNode(p.name);
    graph.addEdge(p.name, p.city);
  });

  const [selectedCity, setSelectedCity] = useState("Cali");
  const peopleInCity = graph.getPeopleInCity(selectedCity, people);

  // Configuración del gráfico
  const data = {
    nodes: [
      ...cities.map((city) => ({ id: city, color: "skyblue" })),
      ...people.map((p) => ({ id: p.name, color: "lightgreen" })),
    ],
    links: people.map((p) => ({ source: p.name, target: p.city })),
  };

  const myConfig = {
    nodeHighlightBehavior: true,
    node: {
      size: 400,
      labelProperty: "id",
    },
    link: {
      highlightColor: "blue",
    },
    directed: false,
  };

  return (
    <div>
      <h2>Graph of Friends and Cities - Challenge 16</h2>

      <label>
        Select a city:{" "}
        <select onChange={(e) => setSelectedCity(e.target.value)}>
          {cities.map((city) => (
            <option key={city}>{city}</option>
          ))}
        </select>
      </label>

      <h3>People living in {selectedCity}:</h3>
      <ul>
        {peopleInCity.map((p) => (
          <li key={p.name}>
            {p.name} - {p.age} years
          </li>
        ))}
      </ul>

      <Graph id="graph-id" data={data} config={myConfig} />
    </div>
  );
}
