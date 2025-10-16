import React, { useState, useEffect } from "react";
import { db } from "./firebase/config";
import { ref, push, onValue } from "firebase/database";

export default function App() {
  const [mensaje, setMensaje] = useState("");
  const [mensajes, setMensajes] = useState([]);

  useEffect(() => {
    const mensajesRef = ref(db, "mensajes");
    onValue(mensajesRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const lista = Object.values(data);
        setMensajes(lista);
      } else {
        setMensajes([]);
      }
    });
  }, []);

  const enviarMensaje = (e) => {
    e.preventDefault();
    if (mensaje.trim() === "") return;

    const mensajesRef = ref(db, "mensajes");
    push(mensajesRef, {
      texto: mensaje,
      fecha: new Date().toLocaleString()
    });
    setMensaje("");
  };

  return (
    <div>
      <h2>Challenge 13 - Realtime Database</h2>

      <form onSubmit={enviarMensaje}>
        <input
          placeholder="Escribe un mensaje..."
          value={mensaje}
          onChange={(e) => setMensaje(e.target.value)}
        />
        <button type="submit">
          Enviar
        </button>
      </form>

      <hr />

      <div>
        {mensajes.length === 0 ? (
          <p>No hay mensajes aún.</p>
        ) : (
          mensajes.map((m, index) => (
            <div key={index}>
              <strong>{m.texto}</strong>
              <div>{m.fecha}</div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
