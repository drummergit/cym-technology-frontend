// src/components/LoginForm.jsx
import React, { useContext, useState } from "react";
import { AuthContext } from "../context/AuthContext";

export default function LoginForm({ onSuccess }) {
  const { login } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Completa ambos campos.");
      return;
    }

    try {
      // Si tienes backend: descomenta y comenta la simulación
      // const resp = await loginRequest(email, password);
      // login(resp.data.user);

      // Simulación temporal sin backend
      const fakeUser = { id: 1, name: "Cliente", email };
      login(fakeUser);

      if (onSuccess) onSuccess(); // redirigir si es necesario
    } catch (err) {
      console.error(err);
      setError("Credenciales inválidas.");
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <h2>Iniciar Sesión</h2>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <div>
        <label>Email</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>

      <div>
        <label>Contraseña</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
      </div>

      <button type="submit">Entrar</button>
    </form>
  );
}
