import React, { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./SignIn.css";

function SignIn({ setUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter both email and password");
      return;
    }

    const userName = email.split("@")[0]; // get first part of email as name
    alert(`Welcome back, ${userName}!`);

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userName", userName);
    setUser(userName); // ✅ instantly update navbar

    const redirectPath = location.state?.from || "/";
    navigate(redirectPath);
  };

  return (
    <div className="signin-container">
      <h2>Sign In</h2>
      <form onSubmit={handleSubmit} className="signin-form">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <button type="submit" className="signin-btn">
          Sign In
        </button>
      </form>

      <p className="redirect-text">
        Don’t have an account? <a href="/signup">Sign Up</a>
      </p>
    </div>
  );
}

export default SignIn;
