import React from "react";
import "./navbar.css";
import { assets } from "../../assets/assets";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <header className="navbar">
      <div className="navbar-brand-group">
        <Link to="/" className="navbar-logo-link">
          <img className="logo" src={assets.logo} alt="Tomato Admin" />
        </Link>
        <span className="admin-console-badge">Operations Console</span>
      </div>

      <div className="navbar-right">
        <div className="admin-profile-pill">
          <img className="profile" src={assets.profile_image} alt="Admin profile" />
          <div className="admin-profile-meta">
            <strong>Kitchen Admin</strong>
            <span>Store Manager</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
