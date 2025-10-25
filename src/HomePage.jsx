import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./HomePage.css";

export default function HomePage() {
  return (
    <div className="homepage">
      {/* Navbar */}
      <nav className="header">
        <div className="nav-left">
          <div className="logo-title">
            <img
              src="https://static-assets-web.flixcart.com/fk-p-linchpin-web/fk-cp-zion/img/flipkart-plus_8d85f4.png"
              alt="Flipcart Logo"
              className="logo"
            />
            <span className="title">Flipcart</span>
          </div>
        </div>
        <div className="nav-buttons">
          <Link to="/user" className="nav-btn">
            User
          </Link>
          <Link to="/merchant" className="nav-btn">
            Merchant
          </Link>
          <Link to="/admin" className="nav-btn">
            Admin
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Discover. Shop. Smile.</h1>
          <p className="hero-subtext">
            Explore millions of products from top brands—all at unbelievable
            prices with fast delivery.
          </p>
          <div className="hero-cta">
            <Link to="/user" className="cta-btn user-btn">
              Shop Now
            </Link>
            <Link to="/merchant" className="cta-btn merchant-btn">
              Sell on Flipcart
            </Link>
          </div>
        </div>
      </header>

      {/* Featured Categories */}
      <section className="content">
        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&w=500&q=60"
            alt="Electronics"
          />
          <h3>Electronics</h3>
          <p>Latest smartphones, laptops, and home entertainment.</p>
        </div>
        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=500&q=60"
            alt="Fashion"
          />
          <h3>Fashion</h3>
          <p>Trendy apparel and accessories for men, women & kids.</p>
        </div>
        <div className="card">
          <img
            src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=500&q=60"
            alt="Home & Kitchen"
          />
          <h3>Home & Kitchen</h3>
          <p>Essentials and décor to make your home beautiful.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2025 Flipcart • Contact us:{" "}
          <a href="mailto:ggireesh@gmail.com">ggireesh@gmail.com</a>
        </p>
      </footer>
    </div>
  );
}
