import React from "react";
import Slider from "react-slick";
import { Link } from "react-router-dom";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

function Home() {
  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  return (
    <div
      style={{
        minHeight: "100vh",         // ocupa toda la pantalla
        display: "flex",
        flexDirection: "column",
        alignItems: "center",       // centra horizontal
        justifyContent: "center",   // centra vertical
        textAlign: "center",
        padding: "20px",
      }}
    >
      {/* Carrusel */}
      <h1 style={{ marginBottom: "20px" }}>Bienvenido a MuebleX</h1>

      <div style={{ maxWidth: "800px", width: "100%", marginBottom: "20px" }}>
        <Slider {...settings}>
          <div>
            <img
              src="/images/mueble1.jpg"
              alt="Mueble 1"
              style={{ width: "100%", height: "auto", borderRadius: "8px" }}
            />
          </div>
          <div>
            <img
              src="/images/mueble2.jpg"
              alt="Mueble 2"
              style={{ width: "100%", height: "auto", borderRadius: "8px" }}
            />
          </div>
          <div>
            <img
              src="/images/mueble3.jpg"
              alt="Mueble 3"
              style={{ width: "100%", height: "auto", borderRadius: "8px" }}
            />
          </div>
        </Slider>
      </div>

      <Link
        to="/catalogo"
        style={{
          display: "inline-block",
          padding: "12px 24px",
          backgroundColor: "#004f74",
          color: "white",
          borderRadius: "6px",
          textDecoration: "none",
          fontWeight: "bold",
          marginBottom: "40px",
          transition: "0.3s",
        }}
        onMouseOver={(e) => (e.target.style.backgroundColor = "#0056b3")}
        onMouseOut={(e) => (e.target.style.backgroundColor = "#004f74")}
      >
        Ir al Catálogo
      </Link>

      {/* Sección Sobre Nosotros */}
      <section
        style={{
          maxWidth: "900px",
          background: "#f8f9fa",
          padding: "40px",
          borderRadius: "10px",
          boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
        }}
      >
        <h2 style={{ marginBottom: "20px", color: "#004f74" }}>Sobre Nosotros</h2>
        <p style={{ fontSize: "18px", color: "#000000", lineHeight: "1.6" }}>
          En <strong>MuebleX</strong> nos apasiona el diseño y la fabricación de
          muebles de calidad. Combinamos materiales duraderos con un estilo
          moderno y elegante para crear espacios únicos en tu hogar.  
          Nuestro objetivo es ofrecer productos que no solo se vean bien, sino
          que también aporten comodidad y funcionalidad a tu vida diaria.
        </p>
      </section>
    </div>
  );
}

export default Home;
