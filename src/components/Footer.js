import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-column">
          <h4>ShopEase</h4>
          <p>Your one-stop shop for amazing products. Quality and satisfaction guaranteed.</p>
        </div>
        <div className="footer-column">
          <h4>Customer Service</h4>
          <ul>
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Returns</a></li>
            <li><a href="#">Shipping Info</a></li>
            <li><a href="#">Track Order</a></li>
          </ul>
        </div>
        <div className="footer-column">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/products">Products</a></li>
            <li><a href="/cart">Cart</a></li>
            <li><a href="/checkout">Checkout</a></li>
          </ul>
        </div>
        <div className="footer-column newsletter">
          <h4>Subscribe</h4>
          <p>Get the latest updates and offers.</p>
          <form>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
          <div className="social-icons">
            <a href="#"><img src="/images/icon-facebook.png" alt="Facebook" /></a>
            <a href="#"><img src="/images/icon-instagram.png" alt="Instagram" /></a>
            <a href="#"><img src="/images/icon-twitter.png" alt="Twitter" /></a>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} ShopEase. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
