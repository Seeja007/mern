import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import './Login.css';

function Login() {
  const [formData, setFormData] = useState({ email: "", Password: "" });
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage("");

    try {
      const res = await fetch("http://localhost:6005/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await res.json();

    if (res.ok) {
  localStorage.setItem("user", JSON.stringify(result.user));
  localStorage.setItem("userId", result.user._id); // ✅ add this line
    localStorage.setItem("userEmail", result.user.email);
  console.log("login user", result);
  navigate("/orders");
}
else {
        setMessage(`❌ ${result.message}`);
      }
    } catch (error) {
      console.error("Login error:", error);
      setMessage("❌ Server error");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div className="card-header">
          <h4> Login to Your Account</h4>
        </div>
        <div className="card-body">
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="email" className="form-label">Email Address</label>
              <input
                type="email"
                id="email"
                className="form-control"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="input-group">
              <label htmlFor="Password" className="form-label">Password</label>
              <input
                type="password"
                id="Password"
                className="form-control"
                value={formData.Password}
                onChange={handleChange}
                required
              />
            </div>
            <button type="submit" className="btn-primary-custom">Login</button>

            <div className="link-group">
              <button
                type="button"
                className="btn-link-custom"
                onClick={() => navigate("/reset-password")}
              >
                Forgot Password?
              </button>
            </div>

            <div className="signup-group">
              <p>Don't have an account?</p>
              <button
                type="button"
                className="btn-outline-custom"
                onClick={() => navigate("/register")}
              >
                Sign Up
              </button>
            </div>
          </form>

          {message && <div className="message">{message}</div>}
        </div>
      </div>
    </div>
  );
}

export default Login;
