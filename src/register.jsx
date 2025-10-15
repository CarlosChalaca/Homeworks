import React, { useState } from "react";
import { auth } from "./Firebase/config";
import { createUserWithEmailAndPassword } from "firebase/auth";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const register = async () => {
    try {
      await createUserWithEmailAndPassword(auth, email, password);
      alert("Usuario creado correctamente");
      setEmail("");
      setPassword("");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <h3>Registro</h3>
      <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
      <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
      <button onClick={register}>Registrar</button>
    </div>
  );
}
