import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

function Cart() {
  const { cart, totalPrice, increaseQty, decreaseQty, removeItem } = useCart();
  const navigate = useNavigate();

  return (
    <div style={{ padding: "140px 60px", color: "#fff" }}>
      <h1>Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {cart.map(item => (
            <div
              key={item.id}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: "20px",
                borderBottom: "1px solid #333",
                paddingBottom: "10px"
              }}
            >
              <div>
                <h3>{item.name}</h3>
                <p>₹{item.price}</p>
                <p>Qty: {item.qty}</p>

                <button onClick={() => increaseQty(item.id)}>+</button>
                <button onClick={() => decreaseQty(item.id)}>-</button>
                <button onClick={() => removeItem(item.id)}>Remove</button>
              </div>

              <strong>₹{item.price * item.qty}</strong>
            </div>
          ))}

          <h2>Total: ₹{totalPrice}</h2>

          {/* ✅ THIS IS THE MISSING BUTTON */}
          <button
            style={{
              marginTop: "30px",
              padding: "14px 40px",
              background: "#fff",
              color: "#000",
              border: "none",
              cursor: "pointer",
              fontSize: "16px"
            }}
            onClick={() => navigate("/checkout")}
          >
            Proceed to Checkout
          </button>
        </>
      )}
    </div>
  );
}

export default Cart;
