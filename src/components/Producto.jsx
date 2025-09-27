import "./Producto.css";

function Producto({ nombre, descripcion, precio, material, dimensiones, colores, imagen }) {
  return (
    <div className="producto-card"style={{
      display: "flex",
      justifyContent: "center",  // centra horizontal
      alignItems: "center",      // centra vertical (si querés)
      minHeight: "80vh",         // ocupa la pantalla casi completa
      flexWrap: "wrap",          // que las cards se acomoden si son varias
      gap: "20px"                // espacio entre cards
    }}>
       <div style={{
        width: "250px",
        padding: "20px",
        border: "1px solid #ccc",
        borderRadius: "10px",
        textAlign: "center",
        background: "white",
        boxShadow: "0 2px 5px rgba(0,0,0,0.1)"
      }}>

      {/* Imagen del producto */}
      {imagen && <img src={imagen} alt={nombre} className="producto-imagen" />}

      <h2>{nombre}</h2>
      <p>{descripcion}</p>
      <p><strong>Material:</strong> {material}</p>
      <p><strong>Dimensiones:</strong> {dimensiones}</p>
      <p><strong>Colores:</strong> {colores}</p>
      <strong>${precio}</strong>
      </div>
    </div>
  );
}

export default Producto;
