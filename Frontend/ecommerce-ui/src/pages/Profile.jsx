import { useEffect, useState } from "react";
import API from "../services/api";
import "./Profile.css";

export default function Profile() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const res = await API.get("/user/profile");
      setEmail(res.data.email);
    } catch {
      setError("Failed to load profile ❌");
    }
  };

  const updateProfile = async () => {
    setError("");
    setMessage("");

    if (!email) {
      setError("Email is required ❌");
      return;
    }

    if (password && password.length < 6) {
      setError("Password must be at least 6 characters ❌");
      return;
    }

    try {
      await API.put("/user/profile", {
        email,
        password
      });

      setMessage("Profile updated successfully ✅");
      setPassword("");

    } catch (err) {
      setError(err.response?.data || "Update failed ❌");
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-card">

        <h2>👤 My Profile</h2>

        {message && <p className="success-msg">{message}</p>}
        {error && <p className="error-msg">{error}</p>}

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setError("");
          }}
        />

        <input
          type="password"
          placeholder="New Password (optional)"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setError("");
          }}
        />

        <button onClick={updateProfile}>
          Update Profile
        </button>

      </div>
    </div>
  );
}