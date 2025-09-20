// components/ProductCard.jsx - tarjeta individual de producto
import React from "react";

export default function ProductCard({ product, onAdd }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: 12, width: 240 }}>
      <h4>{product.nombre}</h4>
      <p style={{ fontSize: 14 }}>{product.descripcion}</p>
      <p><b>$ {product.precio}</b></p>
      <button onClick={() => onAdd(product)}>Agregar</button>
    </div>
  );
}
