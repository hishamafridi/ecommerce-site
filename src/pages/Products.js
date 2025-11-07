import React, { useState } from "react";
import { Link } from "react-router-dom";
import productsData from "../data/products";
import "./Products.css";

function Products() {
  const [filter, setFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Filter by search term
  const filteredProducts = productsData.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Sort based on filter
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (filter === "highToLow") return b.price - a.price;
    if (filter === "lowToHigh") return a.price - b.price;
    return 0;
  });

  return (
    <div className="products-page">
      <h1>Products</h1>

      {/* Search Bar + Filter */}
      <div className="filter-container">
        <input
          type="text"
          placeholder="Search product by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-bar"
        />

        <select
          onChange={(e) => setFilter(e.target.value)}
          value={filter}
          className="filter-dropdown"
        >
          <option value="all">All</option>
          <option value="highToLow">High to Low</option>
          <option value="lowToHigh">Low to High</option>
        </select>
      </div>

      {/* Product List */}
      <div className="product-list">
        {sortedProducts.map((product) => (
          <div key={product.id} className="product-card">
            <Link to={`/products/${product.id}`}>
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <h3>{product.name}</h3>
              <p>PKR {product.price}</p>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
