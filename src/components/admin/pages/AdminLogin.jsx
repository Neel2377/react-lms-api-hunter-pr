import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./AdminLogin.css";

function AdminLogin() {
  const navigate = useNavigate();

  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const validateForm = () => {
    let err = {};
    if (!form.email.trim()) err.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      err.email = "Enter a valid email address";
    if (!form.password.trim()) err.password = "Password is required";
    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 800));

    if (form.email === "admin@gmail.com" && form.password === "admin123") {
      localStorage.setItem("isAdminLoggedIn", "true");
      navigate("/admin");
    } else {
      setErrors({
        email: "Invalid admin credentials",
        password: "Invalid admin credentials",
      });
    }
    setIsLoading(false);
  };

  return (
    <section className="admin-page">
      <div className="admin-card">
        <h2 className="admin-title">Admin Access</h2>
        <p className="admin-subtitle">Enter your admin credentials</p>

        <form onSubmit={handleSubmit} className="admin-form">
          <label className="label">Admin Email :</label>
          <input
            type="email"
            name="email"
            placeholder="Enter Admin Email"
            value={form.email}
            onChange={handleChange}
            disabled={isLoading}
            className={errors.email ? "input error" : "input"}
          />
          {errors.email && <p className="error-text">{errors.email}</p>}

          <label className="label">Admin Password :</label>
          <input
            type="password"
            name="password"
            placeholder="Enter Admin Password"
            value={form.password}
            onChange={handleChange}
            disabled={isLoading}
            className={errors.password ? "input error" : "input"}
          />
          {errors.password && <p className="error-text">{errors.password}</p>}

          <button type="submit" className="admin-btn" disabled={isLoading}>
            {isLoading ? "Authenticating..." : "Login as Admin"}
          </button>

          <p className="default-note">Default: admin@gmail.com / admin123</p>

          <NavLink to="/login" className="back-link">
            ← Back to User Login
          </NavLink>
        </form>
      </div>
    </section>
  );
}

export default AdminLogin;
