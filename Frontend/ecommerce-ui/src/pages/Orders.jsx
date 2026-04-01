import { useEffect, useState } from "react";
import API from "../services/api";
import { getUser } from "../services/auth";
import "./Orders.css";

export default function Orders() {
  const user = getUser();
  const isAdmin = user?.role === "Admin";

  const [orders, setOrders] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      setError("Failed to fetch orders ❌");
    }
  };

 const updateStatus = async (id, status) => {
  try {
    setError("");
    await API.put(`/orders/${id}`, { status });
    setMessage(`Order ${status} ✅`);
    fetchOrders();
  } catch (err) {
    setMessage("");
    setError("Update failed ❌");
  }
};

  return (
    <div className="orders-container">

      <h2>📦 Orders</h2>

      {message && <p className="success-msg">{message}</p>}
      {error && <p className="error-msg">{error}</p>}

      <div className="orders-grid">
        {orders.map((o) => (
          <div key={o.id} className="order-card">

            <h3>Order #{o.id}</h3>

            <p><b>Product:</b> {o.productName}</p>
            <p><b>Price:</b> ₹{o.price}</p>
            <p><b>Status:</b> {o.status}</p>

            {/* 👑 ADMIN VIEW */}
            {isAdmin && (
              <>
                <p><b>User:</b> {o.userEmail}</p>

                <button onClick={() => updateStatus(o.id, "Confirmed")}>
                  Confirm
                </button>
                <button onClick={() => updateStatus(o.id, "Cancelled")}>
                  Cancel
                </button>
              </>
            )}

            {/* 👤 USER VIEW */}
            {!isAdmin && (
              <p><b>Admin:</b> {o.adminEmail}</p>
            )}

          </div>
        ))}
      </div>

    </div>
  );
}