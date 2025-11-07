import React from "react";
import { useParams, Link } from "react-router-dom";
import productsData from "../data/products";
import "./ProductDetails.css";

function ProductDetails({ addToCart }) {
  const { id } = useParams();
  const product = productsData.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div className="product-details">
        <h2>Product not found.</h2>
        <Link to="/products" className="back-btn">← Back to Products</Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <img src={product.image} alt={product.name} className="product-image" />
      <div className="product-info">
        <h2>{product.name}</h2>
        <p><strong>Brand:</strong> {product.brand}</p>
        <p><strong>Model:</strong> {product.model}</p>
        <p><strong>Color:</strong> {product.color}</p>
        <p><strong>Warranty:</strong> {product.warranty}</p>
        <p><strong>Stock Status:</strong> {product.stock}</p>
        <p><strong>Delivery:</strong> {product.delivery}</p>
        <p><strong>Return Policy:</strong> {product.returnPolicy}</p>
        <p><strong>Description:</strong> {product.description}</p>
        <h3>Price: PKR {product.price}</h3>

        <button onClick={() => addToCart(product)} className="add-btn">
          Add to Cart
        </button>

        <Link to="/products" className="back-btn">
          ← Back to Products
        </Link>
      </div>
    </div>
  );
}

export default ProductDetails;
