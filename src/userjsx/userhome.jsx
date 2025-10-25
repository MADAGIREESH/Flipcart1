import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../API/userapi";
import "../usercss/userhome.css";

function UserHome() {
  const navigate = useNavigate();
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showMoreMenu, setShowMoreMenu] = useState(false);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [currentBanner, setCurrentBanner] = useState(0);
  const [user, setUser] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      setUser(JSON.parse(userData));
      fetchCategories();
      fetchProducts();
    }
  }, [navigate]);

  const fetchCategories = async () => {
    try {
      console.log("Fetching categories from:", API.CATEGORIES);
      const response = await fetch(API.CATEGORIES);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Categories received:", data);
      setCategories(data);
    } catch (error) {
      console.error("Error fetching categories:", error);
      alert("Failed to load categories. Please check if backend is running.");
    }
  };

  const fetchProducts = async () => {
    try {
      console.log("Fetching products from:", API.PRODUCTS);
      const response = await fetch(API.PRODUCTS);

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Products received:", data);
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
      alert(
        "Failed to load products. Please check if backend is running on http://localhost:8080"
      );
    }
  };

  // Auto-scroll banner
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % banners.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const banners = [
    {
      title: "Smartphones",
      subtitle: "Latest Models at Best Prices",
      price: "From ₹9,999",
      originalPrice: "₹25,000",
      image:
        "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
      bg: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
    },
    {
      title: "Big Diwali Sale",
      subtitle: "Up to 80% OFF on Electronics",
      price: "Starting ₹999",
      originalPrice: "",
      image:
        "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=500",
      bg: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
    },
    {
      title: "Laptops & Tablets",
      subtitle: "Best deals on premium devices",
      price: "From ₹19,999",
      originalPrice: "",
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
      bg: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
    },
  ];

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/user/login");
  };

  const goToPrevBanner = () => {
    setCurrentBanner((prev) => (prev - 1 + banners.length) % banners.length);
  };

  const goToNextBanner = () => {
    setCurrentBanner((prev) => (prev + 1) % banners.length);
  };

  const groupProductsByCategory = () => {
    const grouped = {};
    products.forEach((product) => {
      const catId = product.categoryid;
      if (!grouped[catId]) {
        grouped[catId] = [];
      }
      grouped[catId].push(product);
    });
    console.log("Grouped products by category:", grouped);
    return grouped;
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      navigate(`/user/search/${searchQuery}`);
    }
  };

  const handleCategoryClick = (categoryid) => {
    navigate(`/user/category/${categoryid}`);
  };

  const productsByCategory = groupProductsByCategory();

  return (
    <div className="user-home">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-left">
            <div className="logo" onClick={() => navigate("/user/home")}>
              <h2>Flipkart</h2>
              <span className="explore-plus">
                Explore <span className="plus">Plus</span>
              </span>
            </div>
            <div className="search-container">
              <div className="search-box">
                <input
                  type="text"
                  placeholder="Search for Products, Brands and More"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && handleSearch()}
                />
                <button className="search-btn" onClick={handleSearch}>
                  🔍
                </button>
              </div>
            </div>
          </div>

          <div className="nav-right">
            {/* Profile Dropdown */}
            <div className="nav-item profile-dropdown">
              <div
                className="nav-trigger"
                onMouseEnter={() => setShowProfileMenu(true)}
              >
                <span className="nav-icon">👤</span>
                <span>{user?.name || "Account"}</span>
                <span className="dropdown-arrow">▼</span>
              </div>
              {showProfileMenu && (
                <div
                  className="dropdown-menu"
                  onMouseEnter={() => setShowProfileMenu(true)}
                  onMouseLeave={() => setShowProfileMenu(false)}
                >
                  <div
                    className="dropdown-item"
                    onClick={() => navigate("/user/profile")}
                  >
                    <span className="dropdown-icon">👤</span> My Profile
                  </div>
                  <div
                    className="dropdown-item"
                    onClick={() => navigate("/user/orders")}
                  >
                    <span className="dropdown-icon">📦</span> Orders
                  </div>
                  <div
                    className="dropdown-item"
                    onClick={() => navigate("/user/wishlist")}
                  >
                    <span className="dropdown-icon">❤️</span> Wishlist
                  </div>
                  <div className="dropdown-item" onClick={handleLogout}>
                    <span className="dropdown-icon">🚪</span> Logout
                  </div>
                </div>
              )}
            </div>

            {/* Cart */}
            <div className="nav-item" onClick={() => navigate("/user/cart")}>
              <span className="nav-icon">🛒</span>
              <span>Cart</span>
            </div>

            {/* Become a Seller */}
            <div className="nav-item" onClick={() => navigate("/merchant")}>
              <span className="nav-icon">🏪</span>
              <span>Become a Seller</span>
            </div>

            {/* More Dropdown */}
            <div className="nav-item more-dropdown">
              <div
                className="nav-trigger"
                onMouseEnter={() => setShowMoreMenu(true)}
              >
                <span className="more-icon">⋮</span>
              </div>
              {showMoreMenu && (
                <div
                  className="dropdown-menu"
                  onMouseEnter={() => setShowMoreMenu(true)}
                  onMouseLeave={() => setShowMoreMenu(false)}
                >
                  <div className="dropdown-item">
                    <span className="dropdown-icon">🔔</span> Notifications
                  </div>
                  <div className="dropdown-item">
                    <span className="dropdown-icon">🎧</span> Customer Care
                  </div>
                  <div className="dropdown-item">
                    <span className="dropdown-icon">📱</span> Download App
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Categories Bar Below Navbar */}
        <div className="categories-bar">
          {categories.length === 0 ? (
            <div className="loading-categories">Loading categories...</div>
          ) : (
            categories.map((category) => (
              <div
                key={category.categoryid}
                className="category-item"
                onClick={() => handleCategoryClick(category.categoryid)}
              >
                <img
                  src={category.image || "https://via.placeholder.com/40"}
                  alt={category.name}
                  className="category-icon-img"
                />
                <span>{category.name}</span>
              </div>
            ))
          )}
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="content-area">
        {/* Banner Carousel */}
        <div className="banner-section">
          <button className="banner-nav-btn prev" onClick={goToPrevBanner}>
            ‹
          </button>
          <div
            className="banner-container"
            style={{ background: banners[currentBanner].bg }}
          >
            <div className="banner-content">
              <h1>{banners[currentBanner].title}</h1>
              <p>{banners[currentBanner].subtitle}</p>
              <div className="banner-price">
                <span className="price">{banners[currentBanner].price}</span>
                {banners[currentBanner].originalPrice && (
                  <span className="original-price">
                    {banners[currentBanner].originalPrice}
                  </span>
                )}
              </div>
              <button className="shop-now-btn">Shop Now</button>
            </div>
            <div className="banner-image">
              <img src={banners[currentBanner].image} alt="Banner" />
            </div>
          </div>
          <button className="banner-nav-btn next" onClick={goToNextBanner}>
            ›
          </button>
          <div className="banner-dots">
            {banners.map((_, index) => (
              <span
                key={index}
                className={`dot ${index === currentBanner ? "active" : ""}`}
                onClick={() => setCurrentBanner(index)}
              ></span>
            ))}
          </div>
        </div>

        {/* Product Sections by Category */}
        <div className="products-container">
          {loading ? (
            <div className="loading-products">
              <p>Loading products...</p>
            </div>
          ) : products.length === 0 ? (
            <div className="no-products">
              <p>No products available at the moment.</p>
              <p>Please add products from the merchant panel.</p>
              <button onClick={() => window.location.reload()}>Refresh</button>
            </div>
          ) : Object.keys(productsByCategory).length === 0 ? (
            <div className="no-products">
              <p>No products found with valid categories.</p>
            </div>
          ) : (
            Object.keys(productsByCategory).map((categoryId) => {
              const categoryName =
                categories.find(
                  (cat) => cat.categoryid === parseInt(categoryId)
                )?.name || `Category ${categoryId}`;

              return (
                <section key={categoryId} className="product-section">
                  <div className="section-header">
                    <h2>Best Deals on {categoryName}</h2>
                    <button
                      className="view-all-btn"
                      onClick={() => navigate(`/user/category/${categoryId}`)}
                    >
                      View All →
                    </button>
                  </div>
                  <div className="products-scroll">
                    {productsByCategory[categoryId].map((product) => (
                      <div
                        key={product.id}
                        className="product-card"
                        onClick={() => navigate(`/user/product/${product.id}`)}
                      >
                        <div className="product-image">
                          <img
                            src={
                              product.image || "https://via.placeholder.com/200"
                            }
                            alt={product.name}
                            onError={(e) => {
                              e.target.src = "https://via.placeholder.com/200";
                            }}
                          />
                        </div>
                        <div className="product-info">
                          <h3>{product.name}</h3>
                          <p className="product-brand">{product.brand}</p>
                          <div className="product-rating">
                            <span className="rating">⭐ 4.3</span>
                          </div>
                          <div className="product-price-info">
                            <span className="price">₹{product.price}</span>
                            {product.originalprice && (
                              <span className="original-price">
                                ₹{product.originalprice}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-section">
            <h4>ABOUT</h4>
            <p>Contact Us</p>
            <p>About Us</p>
            <p>Careers</p>
            <p>Corporate Information</p>
          </div>
          <div className="footer-section">
            <h4>HELP</h4>
            <p>Payments</p>
            <p>Shipping</p>
            <p>Cancellation & Returns</p>
            <p>FAQ</p>
          </div>
          <div className="footer-section">
            <h4>POLICY</h4>
            <p>Return Policy</p>
            <p>Terms Of Use</p>
            <p>Security</p>
            <p>Privacy</p>
          </div>
          <div className="footer-section">
            <h4>SOCIAL</h4>
            <p>Facebook</p>
            <p>Twitter</p>
            <p>YouTube</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2025 Flipkart.com</p>
        </div>
      </footer>
    </div>
  );
}

export default UserHome;
