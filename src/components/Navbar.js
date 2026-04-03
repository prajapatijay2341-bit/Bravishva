import { Link } from "react-router-dom";
import { BRAND } from "../config/brand";

function Navbar() {
  return (
    <nav style={nav}>
      <h2 style={logo}>{BRAND.name}</h2>

      <div style={links}>
        <Link style={link} to="/">Home</Link>
        <Link style={link} to="/products">Products</Link>
        <Link style={link} to="/cart">Cart</Link>
        <Link style={link} to="/orders">Orders</Link>
      </div>
    </nav>
  );
}

const nav = {
  position: "fixed",
  top: 0,
  width: "100%",
  padding: "20px 60px",
  background: "#000",
  display: "flex",
  justifyContent: "space-between",
  alignItems: "center",
  zIndex: 1000,
};

const logo = {
  color: "#fff",
  letterSpacing: "3px",
};

const links = {
  display: "flex",
  gap: "30px",
};

const link = {
  color: "#aaa",
  textDecoration: "none",
  fontSize: "14px",
  transition: "0.3s"
};

export default Navbar;