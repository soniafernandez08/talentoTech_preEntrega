
import React from "react";
import Navbar from "./navbar";
import { useLocation } from "react-router-dom";

const Layout = ({ children }) => {
  const location = useLocation();

  const isAuthPage = location.pathname === "/login" || location.pathname === "/registro";

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f5f5f5"}}>
      {!isAuthPage && <Navbar />}

      <main
        style={{
          display: isAuthPage ? "flex" : "block",
          justifyContent: isAuthPage ? "center" : "normal",
          alignItems: isAuthPage ? "center" : "normal",
          color: "#9b7d61",
          
          padding: "2rem",
        }}
      >
        {children}
      </main>

      {!isAuthPage && (
        <footer
          style={{
            textAlign: "center",
            padding: "1rem",
            background: "#92ada4",
            color: "#9b7d61",
            marginTop: "2rem",
          }}
        >
          © 2025 - Tienda de velas y escencias
        </footer>
      )}
    </div>
  );
};

export default Layout;
