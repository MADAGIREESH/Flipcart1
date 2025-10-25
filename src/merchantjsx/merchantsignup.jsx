// src/merchantjsx/merchantsignup.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/merchantapi";
import "../merchantcss/merchantsignup.css";

function SignupPage() {
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    companyname: "",
    pannumber: "",
    gstnumber: "",
    mobile: "",
    addressline: "",
    city: "",
    state: "",
    postalcode: "",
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
        setTimeout(() => navigate("/merchant/login"), 2000);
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
    <div className="merchant-signup-wrapper">
      <div className="merchant-signup-card">
        <h2>Merchant Sign Up</h2>
        <p className="subtitle">Join us to sell your products</p>

        <form onSubmit={handleSubmit} className="merchant-signup-form">
          <div className="merchant-form-group">
            <label>Username</label>
            <input
              type="text"
              name="username"
              value={form.username}
              onChange={handleChange}
              placeholder="Enter your username"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Enter your password"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>Company Name</label>
            <input
              type="text"
              name="companyname"
              value={form.companyname}
              onChange={handleChange}
              placeholder="Enter company name"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>PAN Number</label>
            <input
              type="text"
              name="pannumber"
              value={form.pannumber}
              onChange={handleChange}
              placeholder="Enter PAN number"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>GST Number</label>
            <input
              type="text"
              name="gstnumber"
              value={form.gstnumber}
              onChange={handleChange}
              placeholder="Enter GST number"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>Mobile</label>
            <input
              type="tel"
              name="mobile"
              value={form.mobile}
              onChange={handleChange}
              placeholder="Enter mobile number"
              required
              pattern="\d{10}"
            />
          </div>

          <div className="merchant-form-group">
            <label>Address Line</label>
            <input
              type="text"
              name="addressline"
              value={form.addressline}
              onChange={handleChange}
              placeholder="Enter address"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>City</label>
            <input
              type="text"
              name="city"
              value={form.city}
              onChange={handleChange}
              placeholder="Enter city"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>State</label>
            <input
              type="text"
              name="state"
              value={form.state}
              onChange={handleChange}
              placeholder="Enter state"
              required
            />
          </div>

          <div className="merchant-form-group">
            <label>Postal Code</label>
            <input
              type="text"
              name="postalcode"
              value={form.postalcode}
              onChange={handleChange}
              placeholder="Enter postal code"
              required
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="merchant-btn-submit"
          >
            {loading ? "Signing Up…" : "Sign Up"}
          </button>

          {message && (
            <div
              className={`merchant-message ${
                message.includes("✅") ? "success" : "error"
              }`}
            >
              {message}
            </div>
          )}

          <p className="merchant-login-link">
            Already have an account?{" "}
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                navigate("/merchant/login");
              }}
            >
              Login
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
        </form>
      </div>
    </div>
  );
}

export default SignupPage;
