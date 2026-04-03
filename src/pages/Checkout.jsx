import "../styles/Checkout.css";
import { useCart } from "../context/CartContext";
import { useNavigate, Link } from "react-router-dom";

function Checkout() {
  const { cart, totalPrice } = useCart();
  const navigate = useNavigate();

  if (cart.length === 0) {
    return (
      <div style={{ padding: "140px 60px", color: "#fff" }}>
        <h1>Checkout</h1>
        <p>Your cart is empty.</p>
        <Link to="/" style={{ color: "#d4af37" }}>
          Go back to shop
        </Link>
      </div>
    );
  }

  return (
    <div className="checkout">
      <h1>Checkout</h1>

      <div className="checkout-box">
        <h2>Order Summary</h2>

        {cart.map(item => (
          <div key={item.id} className="checkout-item">
            <span>
              {item.name} × {item.qty}
            </span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}

        <div className="checkout-total">
          <strong>Total</strong>
          <strong>₹{totalPrice}</strong>
        </div>
      </div>

      <button
        className="checkout-btn"
        onClick={() => navigate("/success")}
      >
        Place Order
      </button>
    </div>
  );
}

export default Checkout;
