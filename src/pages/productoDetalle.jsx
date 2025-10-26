import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProducts } from "../api/productosApi";
import Layout from "../components/layout";

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const data = await getProducts();
        const found = data.find((p) => p.id === id);
        if (!found) throw new Error("Producto no encontrado");
        setProduct(found);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <Layout><p>Cargando producto...</p></Layout>;
  if (error) return <Layout><p>{error}</p></Layout>;

  return (
    <Layout>
      <div style={{ display: "flex", gap: "2rem" }}>
        <img
          src={product.image}
          alt={product.name}
          style={{ width: "300px", borderRadius: "8px" }}
        />
        <div>
          <h2>{product.name}</h2>
          <p style={{ fontSize: "1.2rem" }}>${product.price}</p>
          <p>Descripción: {product.description || "Sin descripción disponible"}</p>
          <Link to="/">⬅️ Volver</Link>
        </div>
      </div>
    </Layout>
  );
};

export default ProductDetail;

