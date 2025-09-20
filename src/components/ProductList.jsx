// components/ProductList.jsx - lista de productos (usa backend si existe)
import React, { useEffect, useState, useContext } from "react";
import ProductCard from "./ProductCard";
import { CartContext } from "../context/CartContext";
//import { fetchProducts } from "../api/api";

export default function ProductList() {
  const [products, setProducts] = useState([]);
  const { addItem } = useContext(CartContext);

  useEffect(() => {
    let mounted = true;

    // Si tienes backend usar:
    // fetchProducts().then(r => mounted && setProducts(r.data)).catch(e => console.error(e));

    // Simulación local:
    const sample = [
      { id: 1, nombre: "Portátil Gamer", descripcion: "Ryzen 7, 16GB, RTX 3060", precio: 5200000, stock: 5 },
      { id: 2, nombre: "Mouse Inalámbrico", descripcion: "2400 DPI", precio: 70000, stock: 20 },
      { id: 3, nombre: "Monitor 27\"", descripcion: "IPS 144Hz Full HD", precio: 950000, stock: 10 },
    ];
    if (mounted) setProducts(sample);

    return () => { mounted = false; };
  }, []);

  function handleAdd(product) { addItem(product, 1); }

  return <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
    {products.map(p => <ProductCard key={p.id} product={p} onAdd={handleAdd} />)}
  </div>;
}
