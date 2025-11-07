import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Checkout.css";

function Checkout({ cart }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    payment: "Cash on Delivery",
    account: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.payment !== "Cash on Delivery" && !formData.account) {
      alert("Please enter your account or phone number for the selected payment method.");
      return;
    }
    // Navigate to Order Success page with formData and cartItems
    navigate("/order-success", { state: { formData, cartItems: cart } });
  };

  return (
    <div className="checkout-container">
      <h2>Checkout</h2>
      <form className="checkout-form" onSubmit={handleSubmit}>
        <label>Full Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your full name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <label>Address</label>
        <input
          type="text"
          name="address"
          placeholder="Enter your address"
          value={formData.address}
          onChange={handleChange}
          required
        />

        <label>Phone Number</label>
        <input
          type="text"
          name="phone"
          placeholder="Enter your phone number"
          value={formData.phone}
          onChange={handleChange}
          required
        />

        <label>Payment Method</label>
        <select name="payment" value={formData.payment} onChange={handleChange}>
          <option>Cash on Delivery</option>
          <option>Credit/Debit Card</option>
          <option>EasyPaisa</option>
          <option>JazzCash</option>
        </select>

        {formData.payment !== "Cash on Delivery" && (
          <>
            <label>Account / Phone Number</label>
            <input
              type="text"
              name="account"
              placeholder="Enter your account or phone number"
              value={formData.account}
              onChange={handleChange}
              required
            />
          </>
        )}

        <button type="submit" className="place-order-btn">
          Place Order
        </button>
      </form>
    </div>
  );
}

export default Checkout;
