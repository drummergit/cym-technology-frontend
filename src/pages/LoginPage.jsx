// pages/LoginPage.jsx
import React from "react";
import LoginForm from "../components/LoginForm";

export default function LoginPage() {
  return (
    <div style={{ padding: 20 }}>
      <LoginForm onSuccess={() => window.location.href = "/products"} />
    </div>
  );
}
