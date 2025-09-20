// components/Header.jsx - encabezado con navegación y contador de carrito
import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import { CartContext } from "../context/CartContext";

export default function Header() {
  const { user, logout } = useContext(AuthContext);
  const { items } = useContext(CartContext);

  return (
    <header style={{ padding: "12px 20px", borderBottom: "1px solid #ccc" }}>
      <Link to="/" style={{ fontWeight: 700, fontSize: 20 }}>CYMTechnology</Link>
      <nav style={{ float: "right" }}>
        <Link to="/products" style={{ marginRight: 12 }}>Productos</Link>
        <Link to="/cart" style={{ marginRight: 12 }}>Carrito ({items.length})</Link>
        {user ? (
          <>
            <span style={{ marginRight: 10 }}>Hola, {user.name}</span>
            <button onClick={logout}>Cerrar sesión</button>
          </>
        ) : (
          <Link to="/login">Iniciar sesión</Link>
        )}
      </nav>
    </header>
  );
}
