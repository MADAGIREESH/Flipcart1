import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "../usercss/productdetails.css";

function ProductDetails() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      fetchProduct();
    }
  }, [id, navigate]);

  const fetchProduct = async () => {
    try {
      const response = await fetch(
        `http://localhost:8080/flipcart/products/${id}`
      );
      const data = await response.json();
      setProduct(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching product:", error);
      setLoading(false);
    }
  };

  const addToCart = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const response = await fetch(`http://localhost:8080/flipcart/cart`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userid: userData.userid,
          productid: parseInt(id),
          quantity: quantity,
        }),
      });

      const result = await response.text();
      alert(result);
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Failed to add to cart");
    }
  };

  const buyNow = () => {
    navigate("/user/address", {
      state: {
        items: [
          {
            productid: product.productid,
            productname: product.name,
            quantity: quantity,
            price: product.price,
          },
        ],
        total: product.price * quantity,
      },
    });
  };

  if (loading) {
    return <div className="loading-page">Loading product...</div>;
  }

  if (!product) {
    return <div className="error-page">Product not found!</div>;
  }

  return (
    <div className="product-details-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => navigate("/user/home")}>
            <h2>Flipkart</h2>
            <span className="explore-plus">
              Explore <span className="plus">Plus</span>
            </span>
          </div>
          <button className="back-btn" onClick={() => navigate(-1)}>
            ← Back
          </button>
        </div>
      </nav>

      <div className="product-details-container">
        <div className="product-image-section">
          <img
            src={product.image || "https://via.placeholder.com/400"}
            alt={product.name}
          />
        </div>

        <div className="product-info-section">
          <h1>{product.name}</h1>
          <p className="product-brand">{product.brand}</p>

          <div className="product-rating">
            <span className="rating">⭐ {product.rating || "4.3"}</span>
            <span className="reviews">
              ({product.reviews || "1,00,399"} Ratings)
            </span>
          </div>

          <div className="product-price-section">
            <span className="price">₹{product.price}</span>
            {product.originalprice && (
              <>
                <span className="original-price">₹{product.originalprice}</span>
                <span className="discount">{product.discount}% off</span>
              </>
            )}
          </div>

          <div className="product-description">
            <h3>Description</h3>
            <p>
              {product.description ||
                "High-quality product with excellent features."}
            </p>
          </div>

          <div className="quantity-selector">
            <label>Quantity:</label>
            <div className="quantity-controls">
              <button onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                -
              </button>
              <span>{quantity}</span>
              <button onClick={() => setQuantity(quantity + 1)}>+</button>
            </div>
          </div>

          <div className="action-buttons">
            <button className="add-to-cart-btn" onClick={addToCart}>
              🛒 ADD TO CART
            </button>
            <button className="buy-now-btn" onClick={buyNow}>
              ⚡ BUY NOW
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
