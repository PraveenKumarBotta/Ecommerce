import { useEffect, useState } from "react";
import API from "../services/api";
import { getUser } from "../services/auth";
import "./Products.css";

export default function Products() {
  const user = getUser();
  const isAdmin = user?.role === "Admin";

  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [showOrders, setShowOrders] = useState(false);

  const [newProduct, setNewProduct] = useState({
    name: "",
    price: ""
  });

  const [editingId, setEditingId] = useState(null);

  // ✅ NEW: message states
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ FETCH PRODUCTS
  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      setError("Failed to fetch products ❌");
    }
  };

  // ✅ USER ORDER
  const orderProduct = async (productId) => {
    setMessage("");
    setError("");

    try {
      await API.post("/orders", { productId });
      setMessage("Order placed successfully ✅");
    } catch (err) {
      setError("Order failed ❌");
    }
  };

  // ✅ CREATE PRODUCT
  const createProduct = async () => {
    setMessage("");
    setError("");

    if (!newProduct.name || !newProduct.price) {
      setError("Product name and price are required ❌");
      return;
    }

    try {
      await API.post("/products", {
        name: newProduct.name,
        price: Number(newProduct.price)
      });

      setMessage("Product added successfully ✅");

      setNewProduct({ name: "", price: "" });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data || "Failed to add product ❌");
    }
  };

  // ✅ DELETE PRODUCT
  const deleteProduct = async (id) => {
    setMessage("");
    setError("");

    try {
      await API.delete(`/products/${id}`);
      setMessage("Product deleted successfully 🗑️");
      fetchProducts();
    } catch (err) {
      setError("Delete failed ❌");
    }
  };

  // ✅ UPDATE PRODUCT
  const updateProduct = async (id) => {
    setMessage("");
    setError("");

    if (!newProduct.name || !newProduct.price) {
      setError("Product name and price are required ❌");
      return;
    }

    try {
      await API.put(`/products/${id}`, {
        name: newProduct.name,
        price: Number(newProduct.price)
      });

      setMessage("Product updated successfully ✏️");

      setEditingId(null);
      setNewProduct({ name: "", price: "" });
      fetchProducts();
    } catch (err) {
      setError(err.response?.data || "Update failed ❌");
    }
  };

  // ✅ ADMIN VIEW ORDERS
  const fetchOrders = async () => {
    try {
      const res = await API.get("/admin/orders");
      setOrders(res.data);
      setShowOrders(true);
    } catch (err) {
      setError("Failed to load orders ❌");
    }
  };

  // ✅ UPDATE ORDER STATUS
  const updateOrderStatus = async (id, status) => {
    try {
        setError("");
      await API.put(`/orders/${id}`, { status });
      fetchOrders();
      setMessage(`Order ${status} ✅`);
    } catch (err) {
      setError("Failed to update order ❌");
    }
  };

  return (
    <div className="products-container">

      <h2>{isAdmin ? "📦 Manage Products" : "🛍️ Products"}</h2>

      {/* ✅ SUCCESS / ERROR MESSAGES */}
      {message && <p className="success-msg">{message}</p>}
      {error && <p className="error-msg">{error}</p>}

      {/* 🔥 ADMIN FORM */}
      {isAdmin && (
        <div className="product-form">
          <input
            placeholder="Name"
            value={newProduct.name}
            onChange={(e) => {
              setNewProduct({ ...newProduct, name: e.target.value })
              setError("")
            }
            }
          />
          <input
            placeholder="Price"
            type="number"
            value={newProduct.price}
            onChange={(e) => {
              setNewProduct({ ...newProduct, price: e.target.value })
              setError("")
            }
          }
          />

          <button onClick={createProduct}>Add Product</button>
          <button onClick={fetchOrders}>View Orders</button>
        </div>
      )}

      {/* 🔥 PRODUCT LIST */}
      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">

            <h3>{p.name}</h3>
            <p>₹{p.price}</p>

            {/* 👤 USER */}
            {!isAdmin && (
              <button onClick={() => orderProduct(p.id)}>
                Order
              </button>
            )}

            {/* 👑 ADMIN */}
            {isAdmin && (
              <>
                <button onClick={() => setEditingId(p.id)}>Edit</button>
                <button onClick={() => deleteProduct(p.id)}>Delete</button>

                {editingId === p.id && (
                  <div className="edit-box">
                    <input
                      placeholder="New Name"
                      onChange={(e) =>{
                        setNewProduct({ ...newProduct, name: e.target.value })
                        setError("")
                      }
                      }
                    />
                    <input
                      placeholder="New Price"
                      type="number"
                      onChange={(e) =>{
                        setNewProduct({ ...newProduct, price: e.target.value })
                        setError("")
                      }
                      }
                    />
                    <button onClick={() => updateProduct(p.id)}>
                      Save
                    </button>
                  </div>
                )}
              </>
            )}

          </div>
        ))}
      </div>

      {/* 🔥 ORDERS MODAL */}
      {showOrders && (
        <div className="modal">
          <div className="modal-content">

            <h3>📦 Orders</h3>

            {orders.map((o) => (
              <div key={o.id} className="order-item">
                <p>Order #{o.id}</p>
                <p>Status: {o.status}</p>

                <button onClick={() => updateOrderStatus(o.id, "Confirmed")}>
                  Confirm
                </button>
                <button onClick={() => updateOrderStatus(o.id, "Cancelled")}>
                  Cancel
                </button>
              </div>
            ))}

            <button onClick={() => setShowOrders(false)}>
              Close
            </button>

          </div>
        </div>
      )}

    </div>
  );
}