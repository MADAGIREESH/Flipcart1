import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../usercss/orders.css";

function Orders() {
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      fetchOrders();
    }
  }, [navigate]);

  const fetchOrders = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const response = await fetch(
        `http://localhost:8080/flipcart/orders/user/${userData.userid}`
      );
      const data = await response.json();
      setOrders(data);
      setLoading(false);
    } catch (error) {
      console.error("Error fetching orders:", error);
      setLoading(false);
    }
  };

  return (
    <div className="orders-page">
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

      <div className="orders-container">
        <h1>My Orders</h1>
        {loading ? (
          <p className="loading">Loading orders...</p>
        ) : orders.length === 0 ? (
          <div className="empty-orders">
            <p>No orders yet!</p>
            <button onClick={() => navigate("/user/home")}>
              Start Shopping
            </button>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <div key={order.orderid} className="order-card">
                <div className="order-header">
                  <div>
                    <h3>Order #{order.orderid}</h3>
                    <p className="order-date">
                      {new Date(order.createdat).toLocaleDateString()}
                    </p>
                  </div>
                  <span className={`status ${order.status.toLowerCase()}`}>
                    {order.status}
                  </span>
                </div>

                <div className="order-items">
                  {order.items.map((item, index) => (
                    <div key={index} className="order-item">
                      <img
                        src={
                          item.productimage || "https://via.placeholder.com/80"
                        }
                        alt={item.productname}
                      />
                      <div className="item-info">
                        <h4>{item.productname}</h4>
                        <p>Quantity: {item.quantity}</p>
                        <p className="item-price">₹{item.price}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="order-footer">
                  <div className="order-details">
                    <p>
                      <strong>Payment:</strong> {order.paymentmethod}
                    </p>
                    <p>
                      <strong>Address:</strong> {order.address}
                    </p>
                  </div>
                  <div className="order-total">
                    <strong>Total: ₹{order.totalprice}</strong>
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

export default Orders;
