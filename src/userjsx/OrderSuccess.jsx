import { useNavigate, useLocation } from "react-router-dom";
import "../usercss/ordersuccess.css";

function OrderSuccess() {
  const navigate = useNavigate();
  const location = useLocation();
  const { orderid } = location.state || {};

  return (
    <div className="order-success-page">
      <div className="success-container">
        <div className="success-icon">✓</div>
        <h1>Order Placed Successfully!</h1>
        <p>Your order ID is: #{orderid}</p>
        <p>Thank you for shopping with Flipkart</p>
        <div className="action-buttons">
          <button onClick={() => navigate("/user/orders")}>View Orders</button>
          <button onClick={() => navigate("/user/home")}>
            Continue Shopping
          </button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
