import { useState } from "react";
import { useCart } from "../context/CartContext";

function Orders() {
  const [orders, setOrders] = useState(
    JSON.parse(localStorage.getItem("luxe-orders")) || []
  );

  const { addToCart } = useCart();

  /* ❌ CANCEL ORDER */
  const cancelOrder = (id) => {
    const updated = orders.map(order =>
      order.id === id ? { ...order, status: "cancelled" } : order
    );

    setOrders(updated);
    localStorage.setItem("luxe-orders", JSON.stringify(updated));
  };

  /* 🔁 RE-ORDER */
  const reorder = (items) => {
    items.forEach(item => addToCart(item));
    alert("Items added to cart");
  };

  /* 📄 DOWNLOAD INVOICE */
  const downloadInvoice = (order) => {
    const text = `
LUXE INVOICE
--------------------
Order ID: ${order.id}
Date: ${order.date}

Customer:
${order.customer?.name}
${order.customer?.address}
${order.customer?.city} - ${order.customer?.pincode}

Items:
${order.items.map(i => `${i.name} x ${i.qty}`).join("\n")}

Total: ₹${order.total}
Status: ${order.status}
`;

    const blob = new Blob([text], { type: "text/plain" });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(blob);
    link.download = `${order.id}.txt`;
    link.click();
  };

  return (
    <div style={container}>
      <h1>Your Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        orders.map(order => (
          <div key={order.id} style={card}>
            <h3>Order ID: {order.id}</h3>
            <p>Date: {order.date}</p>
            <p>Status: <strong>{order.status}</strong></p>

            <div style={section}>
              <h4>Shipping Address</h4>
              <p>{order.customer?.name}</p>
              <p>{order.customer?.address}</p>
              <p>{order.customer?.city} – {order.customer?.pincode}</p>
            </div>

            <div style={section}>
              <h4>Items</h4>
              {order.items.map(item => (
                <div key={item.id} style={row}>
                  <span>{item.name} × {item.qty}</span>
                  <span>₹{item.price * item.qty}</span>
                </div>
              ))}
            </div>

            <h3>Total: ₹{order.total}</h3>

            <div style={actions}>
              {order.status !== "cancelled" && (
                <button onClick={() => cancelOrder(order.id)} style={danger}>
                  Cancel Order
                </button>
              )}

              <button onClick={() => reorder(order.items)} style={btn}>
                Re-Order
              </button>

              <button onClick={() => downloadInvoice(order)} style={btn}>
                Download Invoice
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

/* STYLES */
const container = {
  padding: "140px 40px",
  maxWidth: "900px",
  margin: "auto",
  color: "#fff"
};

const card = {
  marginTop: "30px",
  padding: "24px",
  background: "#111",
  border: "1px solid #333"
};

const section = {
  marginTop: "15px",
  borderTop: "1px solid #333",
  paddingTop: "10px"
};

const row = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "8px"
};

const actions = {
  marginTop: "20px",
  display: "flex",
  gap: "10px",
  flexWrap: "wrap"
};

const btn = {
  padding: "10px 18px",
  background: "#fff",
  color: "#000",
  border: "none",
  cursor: "pointer"
};

const danger = {
  ...btn,
  background: "#ff3b3b",
  color: "#fff"
};

export default Orders;
