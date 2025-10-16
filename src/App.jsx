import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getItems, updateItem, deleteItem, addItem } from "./Store/FirebaseThunk";

export default function App() {
  const dispatch = useDispatch();
  const { items } = useSelector((state) => state.firebase);
  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nombre, setNombre] = useState("");
  const [edad, setEdad] = useState("");

  useEffect(() => {
    dispatch(getItems());
  }, [dispatch]);

  const onAdd = (e) => {
    e.preventDefault();
    dispatch(addItem(nombre, edad));
    setNombre("");
    setEdad("");
  };

  return (
    <div>
      <h2>Challenge 12 - Firebase</h2>
      <form onSubmit={onAdd}>
        <input
          placeholder="Nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <input
          placeholder="Edad"
          type="number"
          value={edad}
          onChange={(e) => setEdad(e.target.value)}
        />
        <button type="submit">Agregar Usuario</button>
      </form>

      <hr />

      {items.length === 0 ? (
        <p>No hay usuarios en la base de datos.</p>
      ) : (
        items.map((user) => (
          <div key={user.id}>
            <strong>{user.nombre}</strong> - {user.edad} años
            <br />
            <input
              placeholder="Nuevo nombre"
              onChange={(e) => setNuevoNombre(e.target.value)}
            />
            <button onClick={() => dispatch(updateItem(user.id, nuevoNombre))}>
              Update
            </button>
            <button onClick={() => dispatch(deleteItem(user.id))}>
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

