import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";
import "./Register.css";

function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("User");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const navigate = useNavigate();

  // ✅ VALIDATION FUNCTION
  const validate = () => {
    if (!email || !password) {
      setError("All fields are required");
      return false;
    }

    // email format check
    const emailRegex = /\S+@\S+\.\S+/;
    if (!emailRegex.test(email)) {
      setError("Invalid email format");
      return false;
    }

    // password length check
    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return false;
    }

    return true;
  };

  const register = async () => {
    setError("");
    setSuccess("");

    // 🚫 stop if invalid
    if (!validate()) return;

    try {
      await API.post("/auth/register", {
        email,
        password,
        role,
      },
      {
    headers: {
      "Admin-Key": "mysecret123"
    }});

      setSuccess("Registration successful");

      setTimeout(() => {
        navigate("/login");
      }, 1500);

    } catch (err) {
      console.log(err);

      // better backend error handling
      if (err.response?.data) {
        setError(err.response.data);
      } else {
        setError("Registration failed. Try again.");
      }
    }
  };

  return (
    <div className="register-container">
      <div className="overlay-r">
        <div className="register-box">

          <h2>Create Account</h2>

          {error && <p className="error">{error}</p>}
          {success && <p className="success">{success}</p>}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => {setEmail(e.target.value);setError("");}}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {setPassword(e.target.value);setError("");}}
          />

          <select value={role} onChange={(e) => {setRole(e.target.value);setError("");}}>
            <option value="User">User</option>
            <option value="Admin">Admin</option>
          </select>

          <button onClick={register}>Register</button>

          <p className="redirect-text-r">
            Already have an account?{" "}
            <span onClick={() => navigate("/login")}>
              Login here
            </span>
          </p>

        </div>
      </div>
    </div>
  );
}

export default Register;