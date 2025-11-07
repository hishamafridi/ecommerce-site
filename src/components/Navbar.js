import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, LogIn } from "lucide-react";
import "./Navbar.css";

function Navbar({ cartCount, user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("userName");
    setUser(null);
    navigate("/");
  };

  return (
    <nav className="navbar">
      <div className="nav-left">
        <Link to="/" className="logo">
          ShopEase
        </Link>
      </div>

      <div className="nav-center">
        <Link to="/">Home</Link>
        <Link to="/products">Products</Link>
      </div>

      <div className="nav-right">
        {/* ✅ Show user icon or sign in button */}
        {user ? (
          <div className="user-dropdown">
            <div className="user-circle">
              {user.charAt(0).toUpperCase()}
            </div>
            <div className="dropdown-content">
              <button onClick={handleLogout}>Logout</button>
            </div>
          </div>
        ) : (
          <div
            className="signin-icon"
            onClick={() => navigate("/signin")}
          >
            <LogIn size={20} /> Sign In
          </div>
        )}

        <Link to="/cart" className="cart-icon">
          <ShoppingCart size={22} />
          <span className="cart-count">{cartCount}</span>
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
