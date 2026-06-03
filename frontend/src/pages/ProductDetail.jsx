import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import api from "../services/api";
import ThreeScene from "../components/ThreeScene";

function ProductDetail() {
  const { id } = useParams();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchProduct = async () => {
    try {
      const { data } = await api.get(`/products/${id}`);

      setProduct(data.product);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ padding: "20px" }}>
        <h2>Product not found</h2>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1000px",
        margin: "0 auto",
      }}
    >
      <h1>{product.name}</h1>

      <div
        style={{
          marginBottom: "20px",
          padding: "15px",
          border: "1px solid #ddd",
          borderRadius: "8px",
        }}
      >
        <p>
          <strong>Category:</strong> {product.category}
        </p>

        <p>
          <strong>Price:</strong> ₹{product.price}
        </p>

        <p>
          <strong>Description:</strong>
        </p>

        <p>{product.description}</p>

        <p>
          <strong>Created:</strong>{" "}
          {new Date(product.createdAt).toLocaleDateString()}
        </p>
      </div>

      <ThreeScene />
    </div>
  );
}

export default ProductDetail;