import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../usercss/cart.css";

function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      fetchCart();
    }
  }, [navigate]);

  const fetchCart = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const response = await fetch(
        `http://localhost:8080/flipcart/cart/user/${userData.userid}`
      );
      const data = await response.json();
      setCartItems(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching cart:", error);
      setLoading(false);
    }
  };

  const updateQuantity = async (cartid, quantity) => {
    try {
      await fetch(`http://localhost:8080/flipcart/cart/${cartid}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      fetchCart();
    } catch (error) {
      console.error("Error updating quantity:", error);
    }
  };

  const removeItem = async (cartid) => {
    try {
      await fetch(`http://localhost:8080/flipcart/cart/${cartid}`, {
        method: "DELETE",
      });
      fetchCart();
    } catch (error) {
      console.error("Error removing item:", error);
    }
  };

  const calculateTotal = () => {
    return cartItems.reduce(
      (total, item) => total + item.productprice * item.quantity,
      0
    );
  };

  const proceedToCheckout = () => {
    const items = cartItems.map((item) => ({
      productid: item.productid,
      productname: item.productname,
      quantity: item.quantity,
      price: item.productprice,
    }));

    navigate("/user/address", {
      state: { items, total: calculateTotal() },
    });
  };

  return (
    <div className="cart-page">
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

      <div className="cart-container">
        <h1>My Cart</h1>
        {loading ? (
          <p className="loading">Loading cart...</p>
        ) : cartItems.length === 0 ? (
          <div className="empty-cart">
            <p>Your cart is empty!</p>
            <button onClick={() => navigate("/user/home")}>
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="cart-content">
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.cartid} className="cart-item">
                  <img
                    src={item.productimage || "https://via.placeholder.com/100"}
                    alt={item.productname}
                  />
                  <div className="item-details">
                    <h3>{item.productname}</h3>
                    <p className="item-brand">{item.brand}</p>
                    <p className="item-price">₹{item.productprice}</p>
                    <div className="quantity-controls">
                      <button
                        onClick={() =>
                          updateQuantity(
                            item.cartid,
                            Math.max(1, item.quantity - 1)
                          )
                        }
                      >
                        -
                      </button>
                      <span>{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.cartid, item.quantity + 1)
                        }
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <button
                    className="remove-btn"
                    onClick={() => removeItem(item.cartid)}
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>

            <div className="cart-summary">
              <h2>Price Details</h2>
              <div className="summary-row">
                <span>Price ({cartItems.length} items)</span>
                <span>₹{calculateTotal()}</span>
              </div>
              <div className="summary-row">
                <span>Delivery Charges</span>
                <span className="free">FREE</span>
              </div>
              <div className="summary-total">
                <span>Total Amount</span>
                <span>₹{calculateTotal()}</span>
              </div>
              <button className="checkout-btn" onClick={proceedToCheckout}>
                PLACE ORDER
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
