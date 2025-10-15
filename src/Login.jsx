import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { loginAuth, loginGoogle, logoutAuth } from "./store/slices/Thunk";

export const Login = () => {
  const dispatch = useDispatch();
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const onChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <div>
      <h1>Login</h1>
      <hr />
      <input
        name="email"
        placeholder="Correo"
        value={form.email}
        onChange={onChange}
      />
      <input
        name="password"
        type="password"
        placeholder="Contraseña"
        value={form.password}
        onChange={onChange}
      />
      <br />
      <button onClick={() => dispatch(loginAuth(form.email, form.password))}>
        Login con Email
      </button>
      <button onClick={() => dispatch(loginGoogle())}>
        Login con Google
      </button>
      <button onClick={() => dispatch(logoutAuth())}>
        Logout
      </button>
    </div>
  );
};
