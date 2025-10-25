import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "../usercss/address.css";

function Address() {
  const navigate = useNavigate();
  const location = useLocation();
  const { items, total } = location.state || {};

  const [addresses, setAddresses] = useState([]);
  const [selectedAddress, setSelectedAddress] = useState(null);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAddress, setNewAddress] = useState({
    fullname: "",
    mobile: "",
    addressline: "",
    city: "",
    state: "",
    pincode: "",
    isdefault: false,
  });

  useEffect(() => {
    const userData = localStorage.getItem("user");
    if (!userData) {
      navigate("/user/login");
    } else {
      fetchAddresses();
    }
  }, [navigate]);

  const fetchAddresses = async () => {
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const response = await fetch(
        `http://localhost:8080/flipcart/addresses/user/${userData.userid}`
      );
      const data = await response.json();
      setAddresses(data);
    } catch (error) {
      console.error("Error fetching addresses:", error);
    }
  };

  const handleAddAddress = async (e) => {
    e.preventDefault();
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      await fetch(`http://localhost:8080/flipcart/addresses`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...newAddress,
          userid: userData.userid,
        }),
      });
      fetchAddresses();
      setShowAddForm(false);
      setNewAddress({
        fullname: "",
        mobile: "",
        addressline: "",
        city: "",
        state: "",
        pincode: "",
        isdefault: false,
      });
    } catch (error) {
      console.error("Error adding address:", error);
    }
  };

  const proceedToPayment = () => {
    if (!selectedAddress) {
      alert("Please select a delivery address");
      return;
    }

    navigate("/user/payment", {
      state: {
        items,
        total,
        shippingaddressid: selectedAddress,
      },
    });
  };

  return (
    <div className="address-page">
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

      <div className="address-container">
        <div className="address-section">
          <h1>Select Delivery Address</h1>

          {addresses.length > 0 && (
            <div className="address-list">
              {addresses.map((address) => (
                <div
                  key={address.id}
                  className={`address-card ${
                    selectedAddress === address.id ? "selected" : ""
                  }`}
                  onClick={() => setSelectedAddress(address.id)}
                >
                  <input
                    type="radio"
                    name="address"
                    checked={selectedAddress === address.id}
                    onChange={() => setSelectedAddress(address.id)}
                  />
                  <div className="address-details">
                    <h3>{address.fullname}</h3>
                    <p>{address.addressline}</p>
                    <p>
                      {address.city}, {address.state} - {address.pincode}
                    </p>
                    <p>Mobile: {address.mobile}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <button
            className="add-address-btn"
            onClick={() => setShowAddForm(!showAddForm)}
          >
            {showAddForm ? "Cancel" : "+ Add New Address"}
          </button>

          {showAddForm && (
            <form className="address-form" onSubmit={handleAddAddress}>
              <input
                type="text"
                placeholder="Full Name"
                value={newAddress.fullname}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, fullname: e.target.value })
                }
                required
              />
              <input
                type="tel"
                placeholder="Mobile Number"
                value={newAddress.mobile}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, mobile: e.target.value })
                }
                required
              />
              <textarea
                placeholder="Address Line"
                value={newAddress.addressline}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, addressline: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="City"
                value={newAddress.city}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, city: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="State"
                value={newAddress.state}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, state: e.target.value })
                }
                required
              />
              <input
                type="text"
                placeholder="Pincode"
                value={newAddress.pincode}
                onChange={(e) =>
                  setNewAddress({ ...newAddress, pincode: e.target.value })
                }
                required
              />
              <button type="submit">Save Address</button>
            </form>
          )}

          <button
            className="continue-btn"
            onClick={proceedToPayment}
            disabled={!selectedAddress}
          >
            CONTINUE TO PAYMENT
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

export default Address;
