import React from "react";
import { Link } from "react-router-dom";

const products = [
  {
    id: 1,
    name: "Wireless Headphones",
    price: 59.99,
    image: "/images/headphones.png",
    description: "High-quality wireless headphones with noise cancellation."
  },
  {
    id: 2,
    name: "Smart Watch",
    price: 99.99,
    image: "/images/smartwatch.png",
    description: "Stylish smartwatch with fitness tracking and notifications."
  },
  {
    id: 3,
    name: "Laptop",
    price: 799.99,
    image: "/images/laptop.png",
    description: "Powerful laptop for work and entertainment."
  }
];

function ProductList() {
  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>Products</h2>
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px"
        }}
      >
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: "10px",
              width: "250px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 4px 8px rgba(0,0,0,0.1)"
            }}
          >
            {/* Clickable image */}
            <Link to={`/product/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                style={{ width: "100%", height: "200px", objectFit: "contain" }}
              />
            </Link>

            {/* Product name */}
            <h3 style={{ margin: "10px 0" }}>{product.name}</h3>

            {/* Product price */}
            <p style={{ color: "green", fontWeight: "bold" }}>
              ${product.price}
            </p>

            {/* Add to cart button */}
            <button
              style={{
                backgroundColor: "#007bff",
                color: "white",
                border: "none",
                padding: "8px 16px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;
