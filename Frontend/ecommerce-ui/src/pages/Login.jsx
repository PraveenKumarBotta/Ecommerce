import { useState, useEffect } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { getUser } from "../services/auth";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // ✅ error state

  const navigate = useNavigate();

  
  useEffect(() => {
    const user = getUser();

    if (user) {
      if (user.role === "Admin") {
        navigate("/dashboard");
      } else {
        navigate("/dashboard");
      }
    }
  }, [navigate]);

 const login = async () => {
  setError("");

  // ✅ VALIDATION
  if (!email || !password) {
    setError("Email and Password are required");
    return;
  }

  const emailRegex = /\S+@\S+\.\S+/;
  if (!emailRegex.test(email)) {
    setError("Invalid email format");
    return;
  }

  try {
    const res = await API.post("/auth/login", { email, password });

    const token = res.data;
    localStorage.setItem("token", token);
    window.location.reload();

    const user = jwtDecode(token);

    if (user.role === "Admin") {
      navigate("/dashboard");
    } else {
      navigate("/dashboard");
    }
  } catch (err) {
    console.log(err);

    // 🔥 better error handling
    if (err.response?.data) {
      setError(err.response.data);
    } else {
      setError("Invalid email or password");
    }
  }
};

  return (
    <div className="login-container">
      <div className="overlay-l">

        <div className="login-box">

          <h2>Welcome Back</h2>

          {error && <p className="error">{error}</p>}

          <input
            type="email"
            placeholder="Email"
            onChange={(e) => {setEmail(e.target.value);setError(""); }}
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => {setPassword(e.target.value);setError("");}}
            
          />

          <button onClick={login}disabled={!email || !password}>Login</button>

          <p className="redirect-text-l">
  Don't have an account?{" "}
  <span onClick={() => navigate("/register")}>
    Register here
  </span>
</p>

        </div>

      </div>
    </div>
  );
}

export default Login;