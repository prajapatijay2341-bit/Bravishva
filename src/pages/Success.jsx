import { Link } from "react-router-dom";

function Success() {
  return (
    <div
      style={{
        padding: "160px 40px",
        minHeight: "100vh",
        background: "#0b0b0b",
        color: "#fff",
        textAlign: "center"
      }}
    >
      <h1>Order Placed Successfully 🎉</h1>
      <p style={{ marginTop: "20px", opacity: 0.8 }}>
        Thank you for shopping with LUXE.
      </p>

      <Link
        to="/"
        style={{
          display: "inline-block",
          marginTop: "40px",
          padding: "14px 36px",
          border: "1px solid #fff",
          color: "#fff",
          textDecoration: "none"
        }}
      >
        Continue Shopping
      </Link>
    </div>
  );
}

export default Success;
