// components/Cart.jsx - vista del carrito
import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { items, removeItem, clearCart, total } = useContext(CartContext);

  if (items.length === 0) return <p>Tu carrito está vacío.</p>;

  return (
    <div>
      <h3>Carrito</h3>
      <table border="1" cellPadding="6">
        <thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th></tr></thead>
        <tbody>
          {items.map(it => (
            <tr key={it.productId}>
              <td>{it.name}</td>
              <td>$ {it.price}</td>
              <td>{it.qty}</td>
              <td>$ {it.price * it.qty}</td>
              <td><button onClick={() => removeItem(it.productId)}>Eliminar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <p><b>Total: $ {total}</b></p>
      <button onClick={clearCart}>Vaciar carrito</button>
    </div>
  );
}
