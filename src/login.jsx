import React, { useState, useEffect } from "react";
import { auth } from "./Firebase/config";
import { onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";

export default function Login({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [logged, setLogged] = useState(null);

  useEffect(() => {
    onAuthStateChanged(auth, (u) => {
      setLogged(u);
      setUser(u);
    });
  }, [setUser]);

  const login = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      setEmail("");
      setPassword("");
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  const logoutUser = async () => {
    await signOut(auth);
  };

  return (
    <div>
      <h3>Login</h3>
      {logged ? (
        <>
          <p>Sesión activa: {logged.email}</p>
          <button onClick={logoutUser}>Cerrar sesión</button>
        </>
      ) : (
        <>
          <input placeholder="Email" value={email} onChange={e => setEmail(e.target.value)} />
          <input placeholder="Contraseña" type="password" value={password} onChange={e => setPassword(e.target.value)} />
          <button onClick={login}>Iniciar sesión</button>
        </>
      )}
    </div>
  );
}
