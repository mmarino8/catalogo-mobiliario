import { useState, useEffect } from "react";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { db } from "../firebase"; // asegúrate que tu archivo firebase.js exporta db
import Producto from "../components/Producto";
import "./Catalogo.css";

function Catalogo() {
  // Productos iniciales en memoria
  const productosIniciales = [
    {
      id: 1,
      nombre: "Ropero",
      descripcion: "Ropero espacioso y funcional",
      precio: 800000,
      material: "Madera de nogal",
      dimensiones: "120x60x180 cm",
      colores: "Marron oscuro",
      imagen: "/images/ropero.jpg",
    },
    {
      id: 2,
      nombre: "Biblioteca",
      descripcion: "Biblioteca funcional y estética",
      precio: 170000,
      material: "Melamina",
      dimensiones: "60x40x70 cm",
      colores: "Blanca",
      imagen: "/images/Escritorio.jpg",
    },
    {
      id: 3,
      nombre: "Escritorio",
      descripcion: "Superficie de trabajo y guardado",
      precio: 240000,
      material: "Acero y Melamina",
      dimensiones: "120x60x75 cm",
      colores: "Blanco",
      imagen: "/images/Biblioteca.jpg",
    },
  ];

  const [productos, setProductos] = useState(productosIniciales);

  // Estados del formulario
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");
  const [precio, setPrecio] = useState("");
  const [material, setMaterial] = useState("");
  const [dimensiones, setDimensiones] = useState("");
  const [colores, setColores] = useState("");
  const [imagen, setImagen] = useState("");

  // 🔹 Cargar productos desde Firestore
  useEffect(() => {
    const obtenerProductos = async () => {
      try {
        const querySnapshot = await getDocs(collection(db, "muebles"));
        const lista = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        // Si Firestore tiene datos, usamos esos
        if (lista.length > 0) {
          setProductos(lista);
        }
      } catch (error) {
        console.error("Error al obtener productos:", error);
      }
    };

    obtenerProductos();
  }, []);

  // 🔹 Agregar producto
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!nombre || !descripcion || !precio || !material || !dimensiones || !colores) {
      return alert("Completa todos los campos");
    }

    const nuevoProducto = {
      nombre,
      descripcion,
      precio: parseFloat(precio),
      material,
      dimensiones,
      colores,
      imagen,
    };

    try {
      // Guardar en Firestore
      const docRef = await addDoc(collection(db, "muebles"), nuevoProducto);

      // Agregar al estado local con el ID de Firebase
      setProductos([...productos, { id: docRef.id, ...nuevoProducto }]);

      // Limpiar formulario
      setNombre("");
      setDescripcion("");
      setPrecio("");
      setMaterial("");
      setDimensiones("");
      setColores("");
      setImagen("");
    } catch (error) {
      console.error("Error al agregar producto:", error);
    }
  };

  return (
    <div className="catalogo-container">
      <h1>Catálogo de Productos</h1>

      {/* Lista de productos */}
      {productos.map((p) => (
        <Producto
          key={p.id}
          nombre={p.nombre}
          descripcion={p.descripcion}
          precio={p.precio}
          material={p.material}
          dimensiones={p.dimensiones}
          colores={p.colores}
          imagen={p.imagen}
        />
      ))}

      {/* Formulario */}
      <form onSubmit={handleSubmit} className="formulario-producto">
        <input type="text" placeholder="Nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} />
        <input type="text" placeholder="Descripción" value={descripcion} onChange={(e) => setDescripcion(e.target.value)} />
        <input type="number" placeholder="Precio" value={precio} onChange={(e) => setPrecio(e.target.value)} />
        <input type="text" placeholder="Material" value={material} onChange={(e) => setMaterial(e.target.value)} />
        <input type="text" placeholder="Dimensiones" value={dimensiones} onChange={(e) => setDimensiones(e.target.value)} />
        <input type="text" placeholder="Colores" value={colores} onChange={(e) => setColores(e.target.value)} />
        <input type="text" placeholder="URL de la imagen" value={imagen} onChange={(e) => setImagen(e.target.value)} />
        <button type="submit">Agregar</button>
      </form>
    </div>
  );
}

export default Catalogo;
