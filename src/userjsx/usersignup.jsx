// src/userjsx/usersignup.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/userapi";
import "../usercss/usersignup.css";

function SignupPage() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    username: "",
    mobile: "",
  });
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");
    setLoading(true);
    try {
      const res = await fetch(API.REGISTER, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (res.ok) {
        setMessage("Account created successfully! ✅ Redirecting to login...");
        setTimeout(() => navigate("/user/login"), 2000);
      } else {
        const data = await res.json();
        setMessage(data.message || "Registration failed ❌");
      }
    } catch {
      setMessage("Network error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="user-signup-wrapper">
      <div className="user-signup-card">
        <h2>User Sign Up</h2>
        <form onSubmit={handleSubmit} className="user-signup-form">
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
          <label>
            Username
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </label>
          <label>
            Mobile
            <input
              type="tel"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter your mobile number"
              required
              pattern="\d{10}"
            />
          </label>
          <button type="submit" disabled={loading} className="user-signup-btn">
            {loading ? "Signing Up…" : "Sign Up"}
          </button>
        </form>

        {message && (
          <div
            className={`user-signup-message ${
              message.includes("✅") ? "success" : "error"
            }`}
          >
            {message}
          </div>
        )}

        <p className="user-signup-footer">
          Already have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              navigate("/user/login");
            }}
          >
            Login
          </a>
        </p>
        <p className="user-signup-footer">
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

export default SignupPage;
