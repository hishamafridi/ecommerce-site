import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

function Home() {
  const navigate = useNavigate();
  const [currentImage, setCurrentImage] = useState(0);

  const images = [
    "/images/hero1.jpg",
    "/images/hero2.jpg",
    "/images/hero3.jpg",
  ];

  // Auto-slide background every 3 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="home-container">
      <div className="hero-slider">
        <img src={images[currentImage]} alt="Hero" />
      </div>

      <div className="overlay"></div>

      <div className="hero-content">
        <h1>Welcome to Our Store</h1>
        <p>Find the best products at unbeatable prices</p>
        <button className="shop-now-btn" onClick={() => navigate("/products")}>
          Shop Now
        </button>
      </div>
    </div>
  );
}

export default Home;
