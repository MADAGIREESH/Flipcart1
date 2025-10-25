// src/merchantjsx/MerchantHome.jsx
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import productAPI from "../API/productapi";
import "../merchantcss/merchanthome.css";

function MerchantHome() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCats, setShowCats] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [merchantId, setMerchantId] = useState(null);

  const categories = [
    { id: 1, name: "Electrical" },
    { id: 2, name: "Accessories" },
    { id: 3, name: "Home Appliances" },
    { id: 4, name: "Gifts" },
    { id: 5, name: "Cloths" },
    { id: 6, name: "Others" },
  ];

  useEffect(() => {
    const storedMerchantId = sessionStorage.getItem("merchantId");
    if (!storedMerchantId) {
      navigate("/merchant/login");
      return;
    }
    setMerchantId(storedMerchantId);
    fetchAllProducts(storedMerchantId);
  }, [navigate]);

  const fetchAllProducts = async (merchantId) => {
    setLoading(true);
    try {
      const response = await fetch(
        productAPI.GET_PRODUCTS_BY_MERCHANT(merchantId),
        {
          credentials: "include",
        }
      );
      if (response.ok) {
        const data = await response.json();
        setProducts(data);
        setAllProducts(data);
      } else {
        setProducts([]);
        setAllProducts([]);
      }
    } catch (error) {
      console.error("Error fetching products:", error);
      setProducts([]);
      setAllProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const filterByCategory = (category) => {
    setSelectedCategory(category);
    setShowCats(false);

    if (category === "All") {
      setProducts(allProducts);
    } else {
      const categoryId = categories.find((cat) => cat.name === category)?.id;
      const filtered = allProducts.filter((p) => p.categoryid === categoryId);
      setProducts(filtered);
    }
  };

  const getCategoryName = (categoryId) => {
    const category = categories.find((cat) => cat.id === categoryId);
    return category ? category.name : "Unknown";
  };

  const handleAddProduct = () => {
    sessionStorage.removeItem("selectedCategoryId");
    sessionStorage.removeItem("selectedCategoryName");
    navigate("/merchant/category");
  };

  const handleUpdateProduct = (product) => {
    navigate("/merchant/product", { state: { product, isUpdate: true } });
  };

  const handleDeleteProduct = async (id) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      try {
        const response = await fetch(productAPI.DELETE_PRODUCT(id), {
          method: "DELETE",
          credentials: "include",
        });
        if (response.ok) {
          alert("Product deleted successfully!");
          fetchAllProducts(merchantId);
        } else {
          alert("Failed to delete product!");
        }
      } catch (error) {
        console.error("Error deleting product:", error);
        alert("An error occurred!");
      }
    }
  };

  const handleLogout = () => {
    sessionStorage.clear();
    navigate("/merchant/login");
  };

  return (
    <div className="merchant-home-wrapper">
      <nav className="merchant-navbar">
        <div className="navbar-container">
          <div className="navbar-left">
            <h1 className="logo">Flipcart</h1>
            <span className="logo-subtitle">Merchant Panel</span>
          </div>
          <div className="navbar-right">
            <div className="nav-dropdown">
              <button
                className="nav-btn"
                onClick={() => {
                  setShowCats(!showCats);
                  setShowMore(false);
                }}
              >
                Categories <span className="arrow">▼</span>
              </button>
              {showCats && (
                <div className="dropdown-content">
                  <div
                    className="dropdown-item"
                    onClick={() => filterByCategory("All")}
                  >
                    All Products
                  </div>
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="dropdown-item"
                      onClick={() => filterByCategory(cat.name)}
                    >
                      {cat.name}
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="nav-dropdown">
              <button
                className="nav-btn"
                onClick={() => {
                  setShowMore(!showMore);
                  setShowCats(false);
                }}
              >
                More <span className="arrow">▼</span>
              </button>
              {showMore && (
                <div className="dropdown-content">
                  <div
                    className="dropdown-item"
                    onClick={() => navigate("/merchant/account")}
                  >
                    My Account
                  </div>
                  <div className="dropdown-item" onClick={handleLogout}>
                    Logout
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="merchant-content">
        <div className="content-header">
          <h2 className="welcome-text">Welcome, Merchant</h2>
          {merchantId && (
            <p className="merchant-id-display">Merchant ID: {merchantId}</p>
          )}
          <p className="category-display">
            Showing: <strong>{selectedCategory}</strong>
          </p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <>
            <div className="products-grid">
              {products.map((product) => (
                <div key={product.id} className="product-card">
                  <div className="product-image">
                    {product.image ? (
                      <img src={product.image} alt={product.name} />
                    ) : (
                      <div className="placeholder-image">No Image</div>
                    )}
                  </div>
                  <div className="product-details">
                    <h3 className="product-name">{product.name}</h3>
                    <p className="product-brand">{product.brand}</p>
                    <p className="product-category">
                      {getCategoryName(product.categoryid)}
                    </p>
                    <p className="product-description">{product.description}</p>
                    <div className="product-footer">
                      <span className="product-price">₹{product.price}</span>
                      <span className="product-stock">
                        Stock: {product.stock}
                      </span>
                    </div>
                  </div>
                  <div className="product-actions">
                    <button
                      className="btn-update"
                      onClick={() => handleUpdateProduct(product)}
                    >
                      Update
                    </button>
                    <button
                      className="btn-delete"
                      onClick={() => handleDeleteProduct(product.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <button className="fab-add" onClick={handleAddProduct}>
              +
            </button>
          </>
        ) : (
          <div className="no-products-container">
            <div className="no-products-card">
              <div className="empty-icon">📦</div>
              <h2>No Products Found</h2>
              <p>Start adding products to showcase your inventory</p>
              <button className="btn-add-large" onClick={handleAddProduct}>
                + Add Product
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default MerchantHome;
