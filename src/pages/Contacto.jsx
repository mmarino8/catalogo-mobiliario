// src/pages/Contacto.jsx
import React from "react";

function Contacto() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "80vh",
      backgroundColor: "#f8f9fa"
    }}>
      <div style={{
        width: "350px",
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "12px",
        textAlign: "center",
        background: "white",
        boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
      }}>
        <h2 style={{ marginBottom: "15px", color: "#333" }}>Contacto</h2>
        <p><strong>Teléfono:</strong> +54 9 299 123 4567</p>
        <p><strong>Email:</strong> contacto@mueblex.com</p>
        <p><strong>Dirección:</strong> Cipolletti, Río Negro, Argentina</p>
        <div style={{ marginTop: "10px" }}>
          <p><strong>Redes Sociales:</strong></p>
          <p>
            <a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a> |{" "}
            <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a> |{" "}
            <a href="https://x.com" target="_blank" rel="noreferrer">X</a>
          </p>
        </div>
      </div>
    </div>
  );
}

export default Contacto;
