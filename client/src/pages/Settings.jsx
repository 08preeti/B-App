import React, { useState } from "react";
import "../style/settings.css";

function Settings() {
  const [profile, setProfile] = useState({
    fullName: "Adil Inamdar",
    email: "adil@example.com",
    phone: "+91 9876543210",
    currency: "INR",
    notifications: true,
  });

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;

    setProfile({
      ...profile,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(profile);
  };

  return (
    <div className="settings-page">
      {/* Cover Section */}
      <div className="profile-cover">
        <div className="profile-avatar-wrapper">
          <img
            src="https://i.pravatar.cc/200"
            alt="Profile"
            className="profile-avatar"
          />

          <button className="change-photo-btn">
            Change Photo
          </button>
        </div>
      </div>

      <div className="settings-content">
        {/* Left Side */}
        <div className="profile-card">
          <h2>{profile.fullName}</h2>
          <p>{profile.email}</p>

          <div className="profile-stats">
            <div>
              <h3>128</h3>
              <span>Bills</span>
            </div>

            <div>
              <h3>12</h3>
              <span>Categories</span>
            </div>

            <div>
              <h3>₹52k</h3>
              <span>Spent</span>
            </div>
          </div>
        </div>

        {/* Right Side */}
        <form
          className="settings-form"
          onSubmit={handleSubmit}
        >
          <div className="settings-card">
            <h2>Personal Information</h2>

            <div className="form-grid">
              <div className="form-group">
                <label>Full Name</label>

                <input
                  type="text"
                  name="fullName"
                  value={profile.fullName}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Email</label>

                <input
                  type="email"
                  name="email"
                  value={profile.email}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Phone</label>

                <input
                  type="text"
                  name="phone"
                  value={profile.phone}
                  onChange={handleChange}
                />
              </div>

              <div className="form-group">
                <label>Currency</label>

                <select
                  name="currency"
                  value={profile.currency}
                  onChange={handleChange}
                >
                  <option value="INR">₹ INR</option>
                  <option value="USD">$ USD</option>
                  <option value="EUR">€ EUR</option>
                </select>
              </div>
            </div>
          </div>

          <div className="settings-card">
            <h2>Preferences</h2>

            <div className="toggle-row">
              <span>Email Notifications</span>

              <input
                type="checkbox"
                name="notifications"
                checked={profile.notifications}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="settings-card">
            <h2>Security</h2>

            <div className="security-buttons">
              <button
                type="button"
                className="secondary-btn"
              >
                Change Password
              </button>

              <button
                type="button"
                className="secondary-btn"
              >
                Enable 2FA
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="save-btn"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
}

export default Settings;