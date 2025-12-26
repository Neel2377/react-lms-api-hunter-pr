import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import "./Signup.css";

const BASE_URL = "http://localhost:3000";

function Signup() {
  const navigate = useNavigate();
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    setErrors({ ...errors, [name]: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const res = await axios.get(`${BASE_URL}/users`);
    const exists = res.data.find((u) => u.email === formData.email.trim());

    if (exists) {
      setErrors({ email: "User already exists" });
      return;
    }

    if (!formData.username || !formData.email || !formData.password) {
      setErrors({ general: "All fields are required" });
      return;
    }

    await axios.post(`${BASE_URL}/users`, {
      ...formData,
      role: "User",
      isActive: true,
      myBooks: [],
    });

    navigate("/login");
  };

  return (
    <section className="signup-wrapper">
      <div className="signup-card">
        <h2 className="title text-center">Create Account</h2>
        <p className="subtitle text-center">
          Join the library and start reading
        </p>

        {errors.general && (
          <p className="error general-error">{errors.general}</p>
        )}

        <form className="signup-form" onSubmit={handleSubmit}>
          <label>Username :</label>
          <input
            name="username"
            placeholder="Enter Your Name"
            value={formData.username}
            onChange={handleChange}
          />
          {errors.username && <p className="error">{errors.username}</p>}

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
            placeholder="Create Your Password"
            value={formData.password}
            onChange={handleChange}
          />
          {errors.password && <p className="error">{errors.password}</p>}

          <button type="submit" className="btn-signup">
            Sign Up
          </button>
        </form>

        <p className="switch-auth">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </section>
  );
}

export default Signup;
