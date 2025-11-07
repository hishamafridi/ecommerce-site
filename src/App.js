import React, { useState, useEffect } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
} from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";
import SignUp from "./pages/SignUp";
import SignIn from "./pages/SignIn";

// ✅ ProtectedRoute component (only for checkout)
function ProtectedRoute({ element: Component, cart }) {
  const navigate = useNavigate();

  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (!isLoggedIn) {
      toast.warning("Please sign in to proceed to checkout!", {
        position: "top-right",
        autoClose: 2000,
      });
      navigate("/signin");
    }
  }, [navigate]);

  return <Component cart={cart} />;
}

function App() {
  const [cart, setCart] = useState([]);
  const [user, setUser] = useState(null);

  // ✅ Load user from localStorage when app starts
  useEffect(() => {
    const storedUser = localStorage.getItem("userName");
    if (storedUser) setUser(storedUser);
  }, []);

  // ✅ Add product to cart
  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
      toast.info(`${product.name} quantity updated!`, {
        position: "top-right",
        autoClose: 2000,
      });
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
      toast.success(`${product.name} added to cart!`, {
        position: "top-right",
        autoClose: 2000,
      });
    }
  };

  // ✅ Remove product from cart
  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // ✅ Update quantity in cart
  const updateQuantity = (id, quantity) => {
    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, quantity: Number(quantity) } : item
      )
    );
  };

  return (
    <Router>
      <Navbar cartCount={cart.length} user={user} setUser={setUser} />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/signup" element={<SignUp />} />

        {/* ✅ Pass setUser to SignIn */}
        <Route path="/signin" element={<SignIn setUser={setUser} />} />

        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route
          path="/products/:id"
          element={<ProductDetails addToCart={addToCart} />}
        />

        <Route
          path="/cart"
          element={
            <Cart
              cart={cart}
              removeFromCart={removeFromCart}
              updateQuantity={updateQuantity}
            />
          }
        />

        <Route
          path="/checkout"
          element={<ProtectedRoute element={Checkout} cart={cart} />}
        />

        <Route path="/order-success" element={<OrderSuccess />} />
      </Routes>

      <Footer />

      <ToastContainer position="top-right" autoClose={2000} />
    </Router>
  );
}

export default App;
