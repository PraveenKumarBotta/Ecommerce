import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";
import "./Navbar.css";

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);

  // ✅ LOAD USER FROM TOKEN
  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setUser(null);
      return;
    }

    try {
      const decoded = jwtDecode(token);
      setUser(decoded);
    } catch {
      setUser(null);
    }
  }, [location.pathname]);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
    window.location.reload();
  };

  // ✅ LOGO CLICK → ALWAYS DASHBOARD
  const handleLogoClick = () => {
    if (!user) navigate("/");
    else navigate("/dashboard");
  };

  // 🔐 AUTH PAGES → ONLY LOGO
  if (location.pathname === "/login" || location.pathname === "/register") {
    return (
      <div className="navbar">
        <h1 className="logo" onClick={() => navigate("/")}>
          🛒 ECommerce
        </h1>
      </div>
    );
  }

  // 🔓 NOT LOGGED IN
  if (!user) {
    return (
      <div className="navbar">
        <h1 className="logo" onClick={handleLogoClick}>
          🛒 ECommerce
        </h1>

        <div className="nav-links">
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </div>
      </div>
    );
  }

  // 👑 ADMIN LINKS (SAME ROUTES, DIFFERENT MEANING)
  const adminLinks = (
    <>
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/users">Users</NavLink>
      <NavLink to="/orders">Orders</NavLink>
    </>
  );

  // 👤 USER LINKS
  const userLinks = (
    <>
      <NavLink to="/dashboard">Dashboard</NavLink>
      <NavLink to="/products">Products</NavLink>
      
      <NavLink to="/orders">Orders</NavLink>
      <NavLink to="/profile">Profile</NavLink>
    </>
  );

  return (
    <div className="navbar">
      <h1 className="logo" onClick={handleLogoClick}>
        🛒 {user.role === "Admin" ? "Admin Panel" : "User Panel"}
      </h1>

      <div className="nav-links">
        {user.role === "Admin" ? adminLinks : userLinks}

        <button onClick={logout} className="btn-logout">
          Logout
        </button>
      </div>
    </div>
  );
}