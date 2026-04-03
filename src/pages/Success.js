import { BRAND } from "../config/brand";
import { useNavigate } from "react-router-dom";

function Success() {
  const navigate = useNavigate();

  return (
    <div style={container}>
      <h1>🎉 Order Successful</h1>
      <p>
        Thank you for shopping with <strong>{BRAND.name}</strong>
      </p>

      <button style={btn} onClick={() => navigate("/orders")}>
        View Orders
      </button>
    </div>
  );
}

const container = {
  minHeight: "100vh",
  background: "#000",
  color: "#fff",
  display: "flex",
  flexDirection: "column",
  alignItems: "center",
  justifyContent: "center",
};

const btn = {
  marginTop: "30px",
  padding: "14px 40px",
  background: "#fff",
  color: "#000",
  border: "none",
  cursor: "pointer",
};

export default Success;
