// api/api.js - centraliza llamadas HTTP.
// En desarrollo Vite usa proxy /api => http://localhost:8080
import axios from "axios";

const baseURL = import.meta.env.VITE_API_BASE_URL || "/api";

const api = axios.create({ baseURL, timeout: 5000 });

// Endpoints esperados en backend:
// POST /api/auth/login { email, password } => { user: { id, name, email } }
// GET  /api/products => [ {id, nombre, descripcion, precio, stock}, ... ]

export const loginRequest = (email, password) =>
  api.post("/auth/login", { email, password });

export const fetchProducts = () => api.get("/products");

export default api;
