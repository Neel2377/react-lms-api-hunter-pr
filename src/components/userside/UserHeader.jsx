/* eslint-disable react-hooks/set-state-in-effect */
import React, { useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import "./UserHeader.css";

function UserHeader({ onLogout }) {
  const [currentUser, setCurrentUser] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const isAuth = localStorage.getItem("isAuth") === "true";

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("currentUser"));
    setCurrentUser(saved);
  }, []);

  const userName = currentUser?.username || "User";

  const handleLogout = () => {
    onLogout();
    setMenuOpen(false);
    navigate("/login");
  };

  return (
    <header className="user-header">
      <div className="nav-container">

        {/* Logo */}
        <NavLink to="/" className="brand">
          📚 Digital Library
        </NavLink>

        {/* Desktop Links */}
        <nav className={`nav-links ${menuOpen ? "open" : ""}`}>
          {isAuth ? (
            <>
              
              <NavLink onClick={() => setMenuOpen(false)} to="/">Home</NavLink>
              <NavLink onClick={() => setMenuOpen(false)} to="/my-books">My Books</NavLink>
              <NavLink onClick={() => setMenuOpen(false)} to="/myprofile" className='me-1'>Profile</NavLink>
              <span className="user">Hello, {userName}</span>
              <button className="logout" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <NavLink onClick={() => setMenuOpen(false)} to="/login" className="login-btn">
              Login
            </NavLink>
          )}
        </nav>

        {/* Mobile Toggle */}
        <button
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </header>
  );
}

export default UserHeader;
