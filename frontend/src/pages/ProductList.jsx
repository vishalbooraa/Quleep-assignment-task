import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../services/api";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (searchTerm = "") => {
    try {
      const { data } = await api.get(
        `/products?search=${searchTerm}`
      );

      setProducts(data.products);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleSearch = (e) => {
    const value = e.target.value;

    setSearch(value);
    fetchProducts(value);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1>Product Visualization Dashboard</h1>

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={handleSearch}
        style={{
          padding: "10px",
          width: "300px",
          marginBottom: "20px",
          borderRadius: "6px",
          border: "1px solid #ccc",
        }}
      />

      {loading ? (
        <h2>Loading Products...</h2>
      ) : products.length === 0 ? (
        <h3>No Products Found</h3>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fill, minmax(250px, 1fr))",
            gap: "20px",
          }}
        >
          {products.map((product) => (
            <div
              key={product._id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "10px",
                padding: "15px",
                boxShadow:
                  "0 2px 8px rgba(0,0,0,0.08)",
              }}
            >
              <h3>{product.name}</h3>

              <p>
                <strong>Category:</strong>{" "}
                {product.category}
              </p>

              <p>
                <strong>Price:</strong> ₹{product.price}
              </p>

              <Link
                to={`/product/${product._id}`}
                style={{
                  textDecoration: "none",
                  color: "#1976d2",
                  fontWeight: "bold",
                }}
              >
                View Details
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ProductList;