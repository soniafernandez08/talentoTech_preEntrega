import React from "react";
import Layout from "../components/layout";

const Contact = () => {
  return (
    <Layout>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "calc(100vh - 160px)", // deja espacio para navbar y footer
          width: "100%",
          textAlign: "center",
        }}
      >
        <h2>Contáctanos</h2>
        <p>Puedes escribirnos a: soporte@myecommerce.com</p>

        <form
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "1rem",
            width: "100%",
            maxWidth: "500px",  // ancho máximo, pero se adapta al centro
            background: "white",
            padding: "2rem",
            borderRadius: "8px",
            boxShadow: "0 0 10px rgba(0,0,0,0.1)",
          }}
        >
          <input type="text" placeholder="Tu nombre" style={inputStyle} />
          <input type="email" placeholder="Tu correo" style={inputStyle} />
          <textarea placeholder="Mensaje" rows="4" style={inputStyle}></textarea>
          <button type="submit" style={buttonStyle}>Enviar</button>
        </form>
      </div>
    </Layout>
  );
};

// Estilos reutilizables para inputs y botones
const inputStyle = {
  padding: "0.8rem",
  border: "1px solid #ccc",
  borderRadius: "4px",
  fontSize: "1rem",
};

const buttonStyle = {
  padding: "0.8rem",
  backgroundColor: "#007bff",
  color: "white",
  border: "none",
  borderRadius: "4px",
  cursor: "pointer",
};

export default Contact;
