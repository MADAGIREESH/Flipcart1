import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../API/userapi";
import "../usercss/categoryitems.css";

function CategoryItems() {
  const navigate = useNavigate();
  const { categoryid } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      fetchProducts();
    }
  }, [categoryid, navigate]);

  const fetchProducts = async () => {
    try {
      // Fetch all products and filter by category on frontend
      const response = await fetch(API.PRODUCTS);
      const allProducts = await response.json();

      // Filter products by categoryid
      const filteredProducts = allProducts.filter(
        (product) => product.categoryid === parseInt(categoryid)
      );

      setProducts(filteredProducts);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching products:", error);
      setLoading(false);
    }
  };

  const handleProductClick = (productId) => {
    navigate(`/user/product/${productId}`);
  };

  return (
    <div className="category-items-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => navigate("/user/home")}>
            <h2>Flipkart</h2>
            <span className="explore-plus">
              Explore <span className="plus">Plus</span>
            </span>
          </div>
          <button className="back-btn" onClick={() => navigate("/user/home")}>
            ← Back to Home
          </button>
        </div>
      </nav>

      <div className="category-container">
        <h1>Products</h1>
        {loading ? (
          <p className="loading">Loading products...</p>
        ) : products.length === 0 ? (
          <div className="empty-products">
            <p>No products found in this category!</p>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => handleProductClick(product.id)}
              >
                <div className="product-image">
                  <img
                    src={product.image || "https://via.placeholder.com/200"}
                    alt={product.name}
                  />
                </div>
                <div className="product-info">
                  <h3>{product.name}</h3>
                  <p className="product-brand">{product.brand}</p>
                  <div className="product-rating">
                    <span className="rating">⭐ 4.3</span>
                  </div>
                  <div className="product-price">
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
        )}
      </div>
    </div>
  );
}

export default CategoryItems;
