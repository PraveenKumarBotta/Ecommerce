import { useEffect, useState } from "react";
import API from "../services/api";
import "./Users.css";

export default function Users() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchUsers();
  }, []);

  // ✅ FETCH USERS
  const fetchUsers = async () => {
    try {
      const res = await API.get("/admin/all-users");
      setUsers(res.data);
    } catch (err) {
      setError("Failed to load users ❌");
    }
  };

  return (
    <div className="users-container">

      <h2>👥 Users List</h2>

      {error && <p className="error-msg">{error}</p>}

      <div className="users-grid">
        {users.length === 0 ? (
          <p>No users found</p>
        ) : (
          users.map((u) => (
            <div key={u.id} className="user-card">
              <h3>User #{u.id}</h3>
              <p>Email: {u.email}</p>
              <p>Role: {u.role}</p>
            </div>
          ))
        )}
      </div>

    </div>
  );
}