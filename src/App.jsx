import React from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        background: "#3B82F6",
        padding: "1rem",
        color: "white",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>Centro de Juegos</h2>
      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/" style={linkStyle}>Inicio</Link>
        <Link to="/catalogo" style={linkStyle}>Catálogo</Link>
        <Link to="/reservas" style={linkStyle}>Reservas</Link>
        <Link to="/comunidad" style={linkStyle}>Comunidad</Link>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "500",
};

function Footer() {
  return (
    <footer
      style={{
        textAlign: "center",
        marginTop: "2rem",
        padding: "1rem",
        borderTop: "1px solid #ccc",
        fontSize: "0.9rem",
      }}
    >
      © {new Date().getFullYear()} Pontificia Universidad Javeriana Cali — Proyecto Centro de Juegos
    </footer>
  );
}

function Home() {
  return (
    <div style={homeStyle}>
      <h1>Bienvenido al Centro de Juegos</h1>
      <p>
        Explora juegos de mesa educativos, reserva tu espacio y comparte experiencias
        con otros estudiantes y docentes.
      </p>
      <div style={{ marginTop: "1.5rem" }}>
        <Link to="/catalogo" style={buttonStyle}>Ver Catálogo</Link>
        <Link to="/reservas" style={{ ...buttonStyle, background: "#10B981" }}>Reservar</Link>
      </div>
    </div>
  );
}

function Catalogo() {
  const juegos = [
    { nombre: "Catan", dificultad: "Media", disponible: true },
    { nombre: "Carcassonne", dificultad: "Baja", disponible: false },
    { nombre: "Terraforming Mars", dificultad: "Alta", disponible: true },
  ];

  return (
    <div style={pageStyle}>
      <h1>Catálogo de Juegos</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {juegos.map((j) => (
          <li key={j.nombre} style={cardStyle}>
            <strong>{j.nombre}</strong> — Dificultad: {j.dificultad}
            <span
              style={{
                color: j.disponible ? "#10B981" : "#EF4444",
                marginLeft: "1rem",
              }}
            >
              {j.disponible ? "Disponible" : "Prestado"}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Reservas() {
  return (
    <div style={pageStyle}>
      <h1>Reservas</h1>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1rem",
          maxWidth: "400px",
          width: "100%",
        }}
      >
        <input type="text" placeholder="Nombre" style={inputStyle} required />
        <input type="date" style={inputStyle} required />
        <input type="time" style={inputStyle} required />
        <button type="submit" style={buttonStyle}>Confirmar Reserva</button>
      </form>
    </div>
  );
}

function Comunidad() {
  const reseñas = [
    { autor: "Docente A", texto: "Excelente herramienta para mis clases." },
    { autor: "Estudiante B", texto: "Muy divertido y útil para aprender en grupo." },
  ];

  return (
    <div style={pageStyle}>
      <h1>Comunidad</h1>
      {reseñas.map((r, i) => (
        <div key={i} style={cardStyle}>
          <strong>{r.autor}</strong>
          <p>{r.texto}</p>
        </div>
      ))}
    </div>
  );
}


const pageStyle = {
  width: "100%",
  maxWidth: "1000px", 
  margin: "0 auto",
  padding: "4rem 2rem",
  textAlign: "center",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "flex-start",
  minHeight: "calc(100vh - 160px)", 
  boxSizing: "border-box",
};

const homeStyle = {
  pageStyle,
  justifyContent: "center",
};

const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "10px",
  padding: "1.5rem",
  marginBottom: "1.2rem",
  background: "#f9fafb",
  width: "100%",
  fontSize: "1.1rem",
  boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
};

const buttonStyle = {
  background: "#3B82F6",
  color: "white",
  padding: "0.7rem 1.4rem",
  borderRadius: "8px",
  textDecoration: "none",
  marginRight: "1rem",
  fontWeight: "500",
  transition: "background 0.2s",
};

const inputStyle = {
  padding: "0.7rem",
  borderRadius: "8px",
  border: "1px solid #ccc",
  width: "100%",
  fontSize: "1rem",
};


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/catalogo" element={<Catalogo />} />
        <Route path="/reservas" element={<Reservas />} />
        <Route path="/comunidad" element={<Comunidad />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}
