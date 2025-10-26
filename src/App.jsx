import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/authContext";

import Home from "./pages/home";
import Contact from "./pages/contacto";
import ProductDetail from "./pages/productoDetalle";
import Login from "./pages/login";
import Profile from "./pages/profile";
import ProtectedRoute from "./components/rutaProtegida";

import Register from "./pages/registro"; 

import "./App.css";




const App = () => {
  return (
    <AuthProvider>
      <Router>
      <Routes>
  <Route path="/" element={<Login />} />   {}
  <Route path="/registro" element={<Register />} />
  <Route
    path="/home"
    element={
      <ProtectedRoute>
        <Home />
      </ProtectedRoute>
    }
  />
  <Route
    path="/productos/:id"
    element={
      <ProtectedRoute>
        <ProductDetail />
      </ProtectedRoute>
    }
  />
  <Route
    path="/contacto"
    element={
      <ProtectedRoute>
        <Contact />
      </ProtectedRoute>
    }
  />
  <Route
    path="/profile"
    element={
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    }
  />
</Routes>

      </Router>
    </AuthProvider>
  );
};

export default App;
