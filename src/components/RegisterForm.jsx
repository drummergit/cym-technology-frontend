// src/components/RegisterForm.jsx
import React, { useState, useContext } from "react";
import { AuthContext } from "../context/AuthContext";

/*
 RegisterForm:
 - Valida campos
 - Guarda el usuario en localStorage (simula backend)
 - Loguea al usuario automáticamente usando AuthContext
 - onSuccess optional: callback (por ejemplo redirigir)
*/

export default function RegisterForm({ onSuccess }) {
  const { login } = useContext(AuthContext);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(null);
  const [ok, setOk] = useState(null);

  // Helper: obtiene array de usuarios desde localStorage
  function getStoredUsers() {
    try {
      const raw = localStorage.getItem("cym_users");
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  }

  // Helper: guarda lista de usuarios
  function setStoredUsers(list) {
    try {
      localStorage.setItem("cym_users", JSON.stringify(list));
    } catch (e) {
      console.error("Error guardando usuarios:", e);
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError(null);
    setOk(null);

    // Validaciones básicas
    if (!name.trim() || !email.trim() || !password) {
      setError("Por favor completa todos los campos.");
      return;
    }
    // Email simple (no exhaustivo)
    if (!/^\S+@\S+\.\S+$/.test(email)) {
      setError("Ingresa un correo válido.");
      return;
    }
    if (password.length < 4) {
      setError("La contraseña debe tener al menos 4 caracteres.");
      return;
    }

    try {
      // Cargar usuarios existentes
      const users = getStoredUsers();

      // Verificar si ya existe el email
      const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) {
        setError("Ya existe una cuenta con ese correo.");
        return;
      }

      // Crear nuevo usuario (en un backend real aquí harías POST)
      const newUser = {
        id: Date.now(),
        name: name.trim(),
        email: email.trim().toLowerCase(),
        // Nota: no guardamos contraseñas reales en texto plano en producción.
        password,
      };

      // Guardar localmente
      users.push(newUser);
      setStoredUsers(users);

      // Login automático: no enviar password al contexto, solo datos necesarios
      login({ id: newUser.id, name: newUser.name, email: newUser.email });

      setOk("Registro exitoso. Redirigiendo...");
      // Limpiar campos
      setName("");
      setEmail("");
      setPassword("");

      // Ejecutar callback opcional (ej. redirigir)
      if (onSuccess) {
        setTimeout(() => onSuccess(), 700);
      }
    } catch (err) {
      console.error(err);
      setError("Hubo un error al registrar. Intenta de nuevo.");
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        maxWidth: 420,
        margin: "20px auto",
        padding: 16,
        background: "#fff",
        borderRadius: 6,
        boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 12 }}>Registro de Usuario</h2>

      {error && (
        <div style={{ background: "#ffe6e6", padding: 8, color: "#900", marginBottom: 10 }}>
          {error}
        </div>
      )}
      {ok && (
        <div style={{ background: "#e6ffe6", padding: 8, color: "#060", marginBottom: 10 }}>{ok}</div>
      )}

      <div style={{ marginBottom: 10 }}>
        <label>Nombre</label>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Tu nombre completo"
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        />
      </div>

      <div style={{ marginBottom: 10 }}>
        <label>Correo electrónico</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="ejemplo@correo.com"
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        />
      </div>

      <div style={{ marginBottom: 12 }}>
        <label>Contraseña</label>
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Contraseña (mínimo 4 caracteres)"
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        />
      </div>

      <button type="submit" style={{ width: "100%", padding: 10 }}>
        Crear cuenta
      </button>
    </form>
  );
}
