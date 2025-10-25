// src/userjsx/userlogin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/userapi";
import "../usercss/userlogin.css";

function LoginPage() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);

    try {
      const res = await fetch(
        `${API.LOGIN}?email=${form.email}&password=${form.password}`
      );
      if (res.ok) {
        const data = await res.json();
        setMessage("Login successful! ✅ Redirecting...");
        localStorage.setItem("user", JSON.stringify(data));
        setTimeout(() => navigate("/user/home"), 2000);
      } else {
        setMessage("Invalid email or password ❌");
      }
    } catch {
      setMessage("Network error.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-login-wrapper">
      <div className="user-login-card">
        <h2>User Login</h2>
        <form onSubmit={handleLogin} className="user-login-form">
          <label>
            Email
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </label>
          <button type="submit" disabled={loading} className="user-login-btn">
            {loading ? "Checking..." : "Login"}
          </button>
        </form>

        {message && (
          <div
            className={`user-login-message ${
              message.includes("✅") ? "success" : "error"
            }`}
          >
            {message}
          </div>
        )}

        <p className="user-login-footer">
          Don't have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate("/user");
            }}
          >
            Sign Up
          </a>
        </p>
        <p className="user-login-footer">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate("/");
            }}
          >
            Home
          </a>
        </p>
      </div>
    </div>
  );
}

export default LoginPage;
