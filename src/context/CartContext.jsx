// context/CartContext.jsx - controla carrito en memoria
import React, { createContext, useState } from "react";
import PropTypes from "prop-types";

export const CartContext = createContext();

export function CartProvider({ children }) {
  const [items, setItems] = useState([]);

  function addItem(product, qty = 1) {
    setItems(prev => {
      const found = prev.find(p => p.productId === product.id);
      if (found) return prev.map(p => p.productId === product.id ? { ...p, qty: p.qty + qty } : p);
      return [...prev, { productId: product.id, name: product.nombre, price: product.precio, qty }];
    });
  }

  function removeItem(productId) {
    setItems(prev => prev.filter(it => it.productId !== productId));
  }

  function clearCart() {
    setItems([]);
  }

  const total = items.reduce((s, it) => s + it.price * it.qty, 0);

  return (
    <CartContext.Provider value={{ items, addItem, removeItem, clearCart, total }}>
      {children}
    </CartContext.Provider>
  );
}

CartProvider.propTypes = { children: PropTypes.node.isRequired };
