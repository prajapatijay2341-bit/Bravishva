import { Link } from "react-router-dom";
import { useEffect } from "react";
import { useCart } from "../context/CartContext";

function OrderSuccess() {
  const { clearCart } = useCart();

  // ✅ Clear cart once order is successful
  useEffect(() => {
    clearCart();
  }, [clearCart]);

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>🎉 Order Placed Successfully</h1>
      <p style={styles.text}>
        Thank you for shopping with <strong>LUXE</strong>.
      </p>
      <p style={styles.text}>
        Your premium fashion order is on its way.
      </p>

      <Link to="/" style={styles.button}>
        Continue Shopping
      </Link>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "#0b0b0b",
    color: "#fff",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "40px"
  },
  title: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#d4af37"
  },
  text: {
    fontSize: "16px",
    marginBottom: "10px",
    opacity: 0.85
  },
  button: {
    marginTop: "30px",
    padding: "14px 36px",
    border: "1px solid #fff",
    color: "#fff",
    textDecoration: "none",
    transition: "0.3s"
  }
};

export default OrderSuccess;
