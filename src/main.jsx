import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Catalogo from "./pages/Catalogo";
import Contacto from "./pages/Contacto"; // 👈 importa el componente contacto
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      {/* NAVBAR */}
      <nav
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          width: "100%",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 30px",
          background: "#fff",
          boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
          zIndex: 1000,
        }}
      >
        {/* Nombre de la página a la izquierda */}
        <div style={{ fontWeight: "bold", fontSize: "20px", color: "#004f74" }}>
          MuebleX
        </div>

        {/* Links centrados */}
        <div style={{ flex: 1, display: "flex", justifyContent: "center" }}>
          <Link to="/" style={{ margin: "0 15px" }}>Inicio</Link>
          <Link to="/catalogo" style={{ margin: "0 15px" }}>Catálogo</Link>
          <Link to="/contacto" style={{ margin: "0 15px" }}>Contacto</Link>
        </div>
      </nav>

      {/* RUTAS */}
      <div style={{ marginTop: "70px" }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalogo />} />
          <Route path="/contacto" element={<Contacto />} />
        </Routes>
      </div>
    </BrowserRouter>
  </React.StrictMode>
);
