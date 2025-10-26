import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        background: "#92ada4",
        padding: "1rem 2rem",
      }}
    >
      <h2 style={{ color: "#9b7d61" }}>Polys - Magia y escencias</h2>

      <div style={{ display: "flex", gap: "1rem" }}>
        <Link to="/home" style={{ color: "white", textDecoration: "none" }}>
          Inicio
        </Link>
        <Link to="/contacto" style={{ color: "white", textDecoration: "none" }}>
          Contacto
        </Link>

        {user ? (
          <>
            <Link to="/profile" style={{ color: "white", textDecoration: "none" }}>
              Perfil
            </Link>
            <button
              onClick={logout}
              style={{
                background: "transparent",
                border: "1px solid white",
                color: "white",
                cursor: "pointer",
              }}
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link to="/" style={{ color: "white", textDecoration: "none" }}>
            Iniciar sesión
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
