import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        padding: "1rem",
        display: "flex",
        gap: "1rem",
        borderBottom: "1px solid #ddd",
      }}
    >
      <Link to="/">Products</Link>
      <Link to="/add-product">Add Product</Link>
    </nav>
  );
}

export default Navbar;