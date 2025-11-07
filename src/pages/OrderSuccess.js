import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import "./OrderSuccess.css";

function OrderSuccess() {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve formData and cartItems from navigate state
  const { formData, cartItems } = location.state || {};

  // Calculate total price
  const totalPrice = cartItems
    ? cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
    : 0;

  if (!formData || !cartItems) {
    return (
      <div className="order-success-container">
        <h2>No order found.</h2>
        <button onClick={() => navigate("/")} className="back-home-btn">
          Back to Home
        </button>
      </div>
    );
  }

  return (
    <div className="order-success-container">
      <h2>🎉 Thank you! Your order has been placed successfully.</h2>

      <div className="order-details">
        <h3>Customer Details:</h3>
        <p><strong>Name:</strong> {formData.name}</p>
        <p><strong>Address:</strong> {formData.address}</p>
        <p><strong>Phone:</strong> {formData.phone}</p>
        <p><strong>Payment Method:</strong> {formData.payment}</p>
        {formData.payment !== "Cash on Delivery" && (
          <p><strong>Account / Phone Number:</strong> {formData.account}</p>
        )}

        <h3>Items Ordered:</h3>
        <ul>
          {cartItems.map((item) => (
            <li key={item.id}>
              {item.name} x {item.quantity} = PKR{" "}
              {(item.price * item.quantity).toFixed(2)}
            </li>
          ))}
        </ul>

        <p><strong>Total Price:</strong> PKR {totalPrice.toFixed(2)}</p>
        <p><strong>Estimated Delivery:</strong> 3–5 Business Days</p>

        <button onClick={() => navigate("/")} className="back-home-btn">
          Back to Home
        </button>
      </div>
    </div>
  );
}

export default OrderSuccess;
