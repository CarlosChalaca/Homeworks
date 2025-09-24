import { useState } from "react";
import Queue from "./Queue";

function App() {
  // Mock data
  const [queue] = useState(() => {
    const q = new Queue();
    q.enqueue({ name: "Ana", amount: 200, arrivalTime: new Date() });
    q.enqueue({ name: "Luis", amount: 500, arrivalTime: new Date() });
    q.enqueue({ name: "María", amount: 100, arrivalTime: new Date() });
    return q;
  });

  const [, setUpdate] = useState(0);

  // Estados del formulario
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  // Agregar persona con fecha/hora de llegada
  const handleAdd = (e) => {
    e.preventDefault();
    if (name.trim() === "" || amount === "" || isNaN(amount)) return;

    queue.enqueue({
      name: name.trim(),
      amount: parseFloat(amount),
      arrivalTime: new Date(),
    });

    setName("");
    setAmount("");
    setUpdate((u) => u + 1); 
  };

  // Atender persona
  const handleDequeue = () => {
    queue.dequeue();
    setUpdate((u) => u + 1);
  };

  return (
    <div>
      <h1>ATM Queue 2 - Challenge 09</h1>

      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Nombre"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Monto a retirar"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Agregar a la cola</button>
        
        <button onClick={handleDequeue} disabled={queue.isEmpty()}>
        Atender siguiente persona
        </button>
      </form>

      <h2>Cola actual</h2>
      {queue.isEmpty() ? (
        <p>No hay personas en la cola</p>
      ) : (
        <ul>
          {queue.print().map((person, index) => (
            <li key={index}>
              <strong>{person.name}</strong> — Retiro: ${person.amount} —{" "}
              Llegó: {new Date(person.arrivalTime).toLocaleString()}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;
