import { useEffect, useState } from "react";
import { getRole } from "../services/auth";
import "./Dashboard.css";

export default function Dashboard() {
  const [role, setRole] = useState("");

  useEffect(() => {
    setRole(getRole());
  }, []);

  return (
    <div className="dashboard-container">
      <div className="dashboard-overlay">

        <div className={`dashboard-box ${role === "Admin" ? "admin" : "user"}`}>

          {role === "Admin" ? (
            <>
              <h2>Welcome Admin</h2>
              <p>
               Manage products,
                users, and monitor orders efficiently.
              </p>
            </>
          ) : (
            <>
              <h2>Welcome Back</h2>
              <p>
                Explore products, manage your cart, and track your orders easily.
              </p>
            </>
          )}

        </div>

      </div>
    </div>
  );
}