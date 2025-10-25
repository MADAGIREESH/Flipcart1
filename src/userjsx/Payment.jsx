import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../usercss/payment.css";

function Payment() {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, total, shippingaddressid } = location.state || {};

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [processing, setProcessing] = useState(false);

  const handlePayment = async () => {
    if (!paymentMethod) {
      alert("Please select a payment method!");
      return;
    }

    setProcessing(true);

    try {
      const userData = JSON.parse(localStorage.getItem("user"));

      const orderRequest = {
        userid: userData.userid,
        totalprice: total,
        paymentmethod: paymentMethod,
        shippingaddressid: shippingaddressid,
        items: items,
      };

      const response = await fetch(`http://localhost:8080/flipcart/orders`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(orderRequest),
      });

      const result = await response.json();

      if (result.success) {
        // Clear cart
        await fetch(
          `http://localhost:8080/flipcart/cart/clear/${userData.userid}`,
          {
            method: "DELETE",
          }
        );

        setProcessing(false);
        navigate("/user/ordersuccess", {
          state: { orderid: result.orderid },
        });
      } else {
        alert(result.message);
        setProcessing(false);
      }
    } catch (error) {
      console.error("Error processing payment:", error);
      alert("Payment failed!");
      setProcessing(false);
    }
  };

  return (
    <div className="payment-page">
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo" onClick={() => navigate("/user/home")}>
            <h2>Flipkart</h2>
            <span className="explore-plus">
              Explore <span className="plus">Plus</span>
            </span>
          </div>
        </div>
      </nav>

      <div className="payment-container">
        <div className="payment-section">
          <h1>Select Payment Method</h1>

          <div className="payment-methods">
            <div
              className={`payment-option ${
                paymentMethod === "COD" ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod("COD")}
            >
              <input
                type="radio"
                name="payment"
                value="COD"
                checked={paymentMethod === "COD"}
                onChange={() => setPaymentMethod("COD")}
              />
              <label>Cash on Delivery</label>
            </div>

            <div
              className={`payment-option ${
                paymentMethod === "UPI" ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod("UPI")}
            >
              <input
                type="radio"
                name="payment"
                value="UPI"
                checked={paymentMethod === "UPI"}
                onChange={() => setPaymentMethod("UPI")}
              />
              <label>UPI</label>
            </div>

            <div
              className={`payment-option ${
                paymentMethod === "Card" ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod("Card")}
            >
              <input
                type="radio"
                name="payment"
                value="Card"
                checked={paymentMethod === "Card"}
                onChange={() => setPaymentMethod("Card")}
              />
              <label>Credit/Debit Card</label>
            </div>

            <div
              className={`payment-option ${
                paymentMethod === "NetBanking" ? "selected" : ""
              }`}
              onClick={() => setPaymentMethod("NetBanking")}
            >
              <input
                type="radio"
                name="payment"
                value="NetBanking"
                checked={paymentMethod === "NetBanking"}
                onChange={() => setPaymentMethod("NetBanking")}
              />
              <label>Net Banking</label>
            </div>
          </div>

          <button
            className="pay-btn"
            onClick={handlePayment}
            disabled={processing}
          >
            {processing ? "Processing..." : `Pay ₹${total}`}
          </button>
        </div>

        <div className="order-summary">
          <h2>Order Summary</h2>
          <div className="summary-items">
            {items &&
              items.map((item, index) => (
                <div key={index} className="summary-item">
                  <span>{item.productname}</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
          </div>
          <div className="summary-total">
            <span>Total Amount</span>
            <span>₹{total}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Payment;
