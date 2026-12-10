import React, { useState, useEffect, useRef } from "react";
import {
  User,
  LogOut,
  Bell,
  Moon,
  Sun,
  Settings,
} from "lucide-react";
import logo from "../assets/logo-b-app.png";
import "../style/nav.css";

function Nav() {
  const [showDropdown, setShowDropdown] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const dropdownRef = useRef(null);

  useEffect(() => {
    const closeDropdown = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setShowDropdown(false);
      }
    };

    document.addEventListener("mousedown", closeDropdown);

    return () => {
      document.removeEventListener("mousedown", closeDropdown);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.href = "/login";
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        {/* Logo Section */}
        <div className="navbar-logo">
          <img src={logo} alt="logo" className="logo-image" />

          <div>
            <h1 className="logo-title">B App</h1>
            <p className="logo-subtitle">
              Business • Budget • Bills
            </p>
          </div>
        </div>

        {/* Right Section */}
        <div className="navbar-actions">
          {/* Dark Mode */}
          <button
            className="icon-btn"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Notification */}
          <button className="icon-btn notification-btn">
            <Bell size={18} />
            <span className="notification-dot"></span>
          </button>

          {/* User Dropdown */}
          <div className="dropdown-wrapper" ref={dropdownRef}>
            <button
              className="profile-btn"
              onClick={() =>
                setShowDropdown(!showDropdown)
              }
            >
              <User size={20} />
            </button>

            {showDropdown && (
              <div className="dropdown-menu">
                <div className="dropdown-header">
                  <h3>Adil Inamdar</h3>
                  <p>Finance Manager</p>
                </div>

                <button className="dropdown-item">
                  <User size={18} />
                  Profile
                </button>

                <button className="dropdown-item">
                  <Settings size={18} />
                  Settings
                </button>

                <button
                  className="dropdown-item logout"
                  onClick={handleLogout}
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Nav;