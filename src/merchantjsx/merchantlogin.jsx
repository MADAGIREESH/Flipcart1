// src/merchantjsx/merchantlogin.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/merchantapi";
import "../merchantcss/merchantlogin.css";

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
        `${API.LOGIN}?email=${form.email}&password=${form.password}`,
        {
          credentials: "include", // Important for session
        }
      );

      if (res.ok) {
        const data = await res.json();

        // Store merchant ID in sessionStorage for the app
        sessionStorage.setItem("merchantId", data.id);
        sessionStorage.setItem("merchant", JSON.stringify(data));

        setMessage("Login successful! ✅ Redirecting...");
        setTimeout(() => navigate("/merchant/home"), 1500);
      } else {
        setMessage("Invalid email or password ❌");
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("Network error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="merchant-login-wrapper">
      <div className="merchant-login-card">
        <h2>Merchant Login</h2>

        <form onSubmit={handleLogin} className="merchant-login-form">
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

          <button
            type="submit"
            disabled={loading}
            className="merchant-login-btn"
          >
            {loading ? "Checking..." : "Login"}
          </button>
        </form>

        {message && (
          <div
            className={`merchant-login-message ${
              message.includes("✅") ? "success" : "error"
            }`}
          >
            {message}
          </div>
        )}

        <p className="merchant-footer-link">
          Don't have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate("/merchant");
            }}
          >
            Sign Up
          </a>
          {" | "}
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
