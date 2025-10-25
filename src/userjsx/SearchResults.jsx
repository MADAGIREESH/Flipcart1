import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../API/userapi";
import "../usercss/searchresults.css";

function SearchResults() {
  const navigate = useNavigate();
  const { query } = useParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      fetchSearchResults();
    }
  }, [query, navigate]);

  const fetchSearchResults = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API.PRODUCTS}/search/${query}`);
      const data = await response.json();
      setProducts(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching search results:", error);
      setLoading(false);
    }
  };

  return (
    <div className="search-results-page">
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

      <div className="search-container">
        <h1>Search Results for "{query}"</h1>
        {loading ? (
          <p className="loading">Loading...</p>
        ) : products.length === 0 ? (
          <div className="empty-results">
            <p>No products found for "{query}"</p>
            <button onClick={() => navigate("/user/home")}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="products-grid">
            {products.map((product) => (
              <div
                key={product.id}
                className="product-card"
                onClick={() => navigate(`/user/product/${product.id}`)}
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

export default SearchResults;
