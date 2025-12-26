import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Login.css";

const BASE_URL = "http://localhost:3000";

function Login() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await axios.get(`${BASE_URL}/users`);
    const user = res.data.find(
      (u) =>
        u.email === formData.email.trim() &&
        u.password === formData.password.trim()
    );

    if (!user) {
      setErrors({
        email: "Invalid email or password",
        password: "Invalid email or password",
      });
      return;
    }

    localStorage.setItem("isAuth", "true");
    localStorage.setItem("currentUser", JSON.stringify(user));
    navigate("/");
  };

  return (
    <section className="login-wrapper">
      <div className="login-card">
        <h2 className="title text-center">Welcome Back</h2>
        <p className="subtitle text-center">
          Log in to continue your reading journey
        </p>

        <form onSubmit={handleSubmit} className="login-form">
          <label>Email :</label>
          <input
            name="email"
            placeholder="Enter Your Email"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <p className="error">{errors.email}</p>}

          <label>Password :</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Your Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="btn-login">
            Login
          </button>
        </form>

        <div className="auth-links">
          <p>
            Don't have an account? <Link to="/signup">Sign up</Link>
          </p>
          <p>
            Admin?{" "}
            <Link to="/admin-login" className="admin-link">
              Admin Login
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}

export default Login;
