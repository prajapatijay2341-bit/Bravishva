import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    address: "",
    city: "",
    pincode: "",
    payment: "cod"
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const placeOrder = () => {
    if (!form.name || !form.address || !form.city || !form.pincode) {
      alert("Please fill all address fields");
      return;
    }

    if (cart.length === 0) {
      alert("Your cart is empty");
      return;
    }

    const newOrder = {
      id: "ORD-" + Date.now(),
      date: new Date().toLocaleString(),
      brand: "Bravishva",
      customer: {
        name: form.name,
        address: form.address,
        city: form.city,
        pincode: form.pincode
      },
      payment: form.payment,
      items: cart,
      total: totalPrice,
      status: "paid"
    };

    const oldOrders =
      JSON.parse(localStorage.getItem("bravishva-orders")) || [];

    localStorage.setItem(
      "bravishva-orders",
      JSON.stringify([...oldOrders, newOrder])
    );

    clearCart();
    navigate("/success");
  };

  return (
    <div style={container}>
      <h1>Checkout</h1>
      <p style={{ opacity: 0.7, marginBottom: "30px" }}>
        Secure checkout powered by <strong>Bravishva</strong>
      </p>

      {/* ADDRESS */}
      <div style={card}>
        <h2>Shipping Address</h2>

        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          style={input}
        />
        <input
          name="address"
          placeholder="Address"
          value={form.address}
          onChange={handleChange}
          style={input}
        />
        <input
          name="city"
          placeholder="City"
          value={form.city}
          onChange={handleChange}
          style={input}
        />
        <input
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
          style={input}
        />
      </div>

      {/* PAYMENT */}
      <div style={card}>
        <h2>Payment Method</h2>

        <label style={radio}>
          <input
            type="radio"
            name="payment"
            value="cod"
            checked={form.payment === "cod"}
            onChange={handleChange}
          />
          Cash on Delivery
        </label>

        <label style={radio}>
          <input
            type="radio"
            name="payment"
            value="upi"
            onChange={handleChange}
          />
          UPI / Card (Demo)
        </label>
      </div>

      {/* SUMMARY */}
      <div style={card}>
        <h2>Order Summary</h2>

        {cart.map(item => (
          <div key={item.id} style={row}>
            <span>{item.name} × {item.qty}</span>
            <span>₹{item.price * item.qty}</span>
          </div>
        ))}

        <h3 style={{ marginTop: "20px" }}>
          Total: ₹{totalPrice}
        </h3>
      </div>

      <button style={btn} onClick={placeOrder}>
        Place Order
      </button>
    </div>
  );
}

/* STYLES */
const container = {
  padding: "140px 40px",
  color: "#fff",
  maxWidth: "900px",
  margin: "auto"
};

const card = {
  marginTop: "30px",
  padding: "24px",
  background: "#111",
  border: "1px solid #333"
};

const input = {
  width: "100%",
  padding: "14px",
  marginTop: "14px",
  background: "#0b0b0b",
  border: "1px solid #333",
  color: "#fff"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "12px",
  borderBottom: "1px solid #333",
  paddingBottom: "8px"
};

const radio = {
  display: "block",
  marginTop: "10px"
};

const btn = {
  marginTop: "40px",
  padding: "18px 50px",
  background: "#fff",
  color: "#000",
  border: "none",
  fontSize: "15px",
  letterSpacing: "1px",
  cursor: "pointer"
};

export default Checkout;
