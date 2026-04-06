import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";   // ✅ axios for backend calls
import "bootstrap/dist/css/bootstrap.min.css";
import "./Login.css";

function Login({ onClose }) {
  const [isFlipped, setIsFlipped] = useState(false);

  // Local state for login & register forms
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    regEmail: "",
    regPassword: "",
  });

  // Flip card
  const handleFlipCard = (e) => {
    e.preventDefault();
    setIsFlipped(!isFlipped);
  };

  // Handle input change
  const handleChange = (e, type) => {
    const { id, value } = e.target;
    if (type === "login") {
      setLoginData({ ...loginData, [id]: value });
    } else {
      setRegisterData({ ...registerData, [id]: value });
    }
  };

  // ✅ Handle Login
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/login", {
        email: loginData.email,
        password: loginData.password,
      });
      alert(`✅ Logged in as ${response.data.name}`);

      // ✅ Redirect to another page (React route)
      window.location.href = "http://localhost:8081/dashboard"; // Change to your dashboard route
      // localStorage.setItem("token", response.data.token); // if JWT
    } catch (error) {
      console.error("Login error:", error);
      alert(error.response?.data?.message || "❌ Invalid credentials");
    }
  };

  // ✅ Handle Register
  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:8080/signup", {
        name: registerData.name,
        email: registerData.regEmail,
        password: registerData.regPassword,
      });
      alert(`✅ Registered successfully: ${response.data.name}`);
      setIsFlipped(false);
    } catch (error) {
      console.error("Register error:", error);
      alert(error.response?.data?.message || "❌ Registration failed");
    }
  };

  // OAuth
  const googleLogin = () => {
    window.location.href = "http://localhost:8080/oauth2/authorization/google";
  };


  return (
    <div className="login-modal-container">
      <div className="login-modal-content d-flex justify-content-center align-items-center">
        {/* Close button */}
        <button
          onClick={onClose}
          className="btn-close login-close-btn position-absolute top-0 end-0 m-3"
          aria-label="Close"
        ></button>

        {/* Card container for the flip effect */}
        <div className={`card-container ${isFlipped ? "is-flipped" : ""}`}>
          {/* Front of the card (Login Form) */}
          <div className="login-form-card card-face card-front p-4 p-md-5 text-center">
            <div className="mb-4">
              <span className="login-icon mb-2">🌾</span>
              <h2 className="fw-bold">Welcome Back</h2>
              <p className="login-subtitle">
                Login to your account to get expert advice.
              </p>
            </div>

            {/* ✅ Wired login form */}
            <form onSubmit={handleLogin}>
              <div className="mb-3 text-start">
                <label htmlFor="email" className="form-label">
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                  value={loginData.email}
                  onChange={(e) => handleChange(e, "login")}
                  required
                />
              </div>
              <div className="mb-3 text-start">
                <label htmlFor="password" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Enter your password"
                  value={loginData.password}
                  onChange={(e) => handleChange(e, "login")}
                  required
                />
              </div>
              <div className="d-flex justify-content-between align-items-center mb-4">
                <div className="form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="rememberMe"
                  />
                  <label className="form-check-label" htmlFor="rememberMe">
                    Remember me
                  </label>
                </div>
                <Link to="/forgot-password" className="forgot-password-link">
                  Forgot Password?
                </Link>
              </div>
              <button type="submit" className="btn btn-primary w-100 login-btn">
                Login
              </button>
            </form>

            <div className="social-login mt-4">
              <div className="divider-text mb-3">Or login with</div>
              <div className="d-flex justify-content-center gap-3">
                <button
                  onClick={googleLogin}
                  className="btn social-btn google-btn"
                >
                  <i className="bi bi-google me-2"></i>Google
                </button>
              </div>
            </div>

            <p className="text-center mt-3">
              Don&apos;t have an account?{" "}
              <a href="#" className="register-link" onClick={handleFlipCard}>
                Sign Up
              </a>
            </p>
          </div>

          {/* Back of the card (Registration Form) */}
          <div className="login-form-card card-face card-back p-4 p-md-5 text-center">
            <div className="mb-4">
              <span className="login-icon mb-2">🌾</span>
              <h2 className="fw-bold">Create Account</h2>
              <p className="login-subtitle">
                Join us to get the best farming advice.
              </p>
            </div>

            {/* ✅ Wired register form */}
            <form onSubmit={handleRegister}>
              <div className="mb-3 text-start">
                <label htmlFor="name" className="form-label">
                  Full Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter your full name"
                  value={registerData.name}
                  onChange={(e) => handleChange(e, "register")}
                  required
                />
              </div>
              <div className="mb-3 text-start">
                <label htmlFor="regEmail" className="form-label">
                  Email address
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="regEmail"
                  placeholder="Enter your email"
                  value={registerData.regEmail}
                  onChange={(e) => handleChange(e, "register")}
                  required
                />
              </div>
              <div className="mb-3 text-start">
                <label htmlFor="regPassword" className="form-label">
                  Password
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="regPassword"
                  placeholder="Create a password"
                  value={registerData.regPassword}
                  onChange={(e) => handleChange(e, "register")}
                  required
                />
              </div>
              <button type="submit" className="btn btn-primary w-100 login-btn">
                Register
              </button>
            </form>

            <div className="social-login mt-4">
              <div className="divider-text mb-3">Or sign up with</div>
              <div className="d-flex justify-content-center gap-3">
                <button
                  onClick={googleLogin}
                  className="btn social-btn google-btn"
                >
                  <i className="bi bi-google me-2"></i>Google
                </button>
              </div>
            </div>

            <p className="text-center mt-3">
              Already have an account?{" "}
              <a href="#" className="register-link" onClick={handleFlipCard}>
                Log In
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Login;
