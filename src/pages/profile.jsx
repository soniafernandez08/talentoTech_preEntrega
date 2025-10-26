import React from "react";
import { useAuth } from "../context/authContext";
import Layout from "../components/layout";

const Profile = () => {
  const { user, logout } = useAuth();

  return (
    <Layout>
      <h2>Perfil de usuario</h2>
      <p>Bienvenido, <strong>{user?.name}</strong></p>
      <button onClick={logout}>Cerrar sesión</button>
    </Layout>
  );
};

export default Profile;
