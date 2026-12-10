import React, { useContext, useState } from "react";
import "./Navbar.css";
import { assets } from "../../assets/frontend_assets/assets";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { StoreContext } from "../context/StoreContext";
import {
  FiShoppingBag,
  FiUser,
  FiLogOut,
  FiPackage,
  FiMenu,
  FiX,
  FiChevronDown,
  FiSearch,
} from "react-icons/fi";

const Navbar = ({ setshowLogin }) => {
  const [menu, setmenu] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { getTotalCartAmount, cartItem, token, settoken, triggerSearchFocus } =
    useContext(StoreContext);

  const location = useLocation();
  const navigate = useNavigate();

  const handleSearchJump = () => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => triggerSearchFocus(), 120);
    } else {
      triggerSearchFocus();
    }
  };

  const totalItems = Object.values(cartItem || {}).reduce(
    (sum, qty) => sum + (qty > 0 ? qty : 0),
    0
  );
  const hasItems = getTotalCartAmount() > 0 || totalItems > 0;
  const showSectionLinks = !["/cart", "/order"].includes(location.pathname);

  const logOut = () => {
    localStorage.removeItem("token");
    settoken("");
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header className="navbar-shell">
      <div className="navbar">
        <div className="navbar-left">
          <Link
            to="/"
            className="navbar-brand"
            onClick={() => {
              setmenu("home");
              setMobileOpen(false);
            }}
          >
            <img src={assets.logo} alt="Tomato" className="logo" />
          </Link>
        </div>

        <nav aria-label="Primary">
          <ul className="navbar-menu">
            {showSectionLinks && (
              <>
                <li>
                  <Link
                    to="/"
                    onClick={() => setmenu("home")}
                    className={`nav-link ${menu === "home" ? "active" : ""}`}
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <a
                    href="#explore-menu"
                    onClick={() => setmenu("menu")}
                    className={`nav-link ${menu === "menu" ? "active" : ""}`}
                  >
                    Menu
                  </a>
                </li>
                <li>
                  <a
                    href="#app-download"
                    onClick={() => setmenu("mobile app")}
                    className={`nav-link ${menu === "mobile app" ? "active" : ""}`}
                  >
                    Mobile App
                  </a>
                </li>
                <li>
                  <a
                    href="#footer"
                    onClick={() => setmenu("contact us")}
                    className={`nav-link ${menu === "contact us" ? "active" : ""}`}
                  >
                    Contact Us
                  </a>
                </li>
              </>
            )}
          </ul>
        </nav>

        <div className="navbar-right">
          <button
            type="button"
            className="navbar-search-btn"
            onClick={handleSearchJump}
            aria-label="Search dishes"
            title="Search menu"
          >
            <FiSearch />
          </button>

          <Link
            to="/cart"
            className={`navbar-cart-pill ${hasItems ? "has-items" : ""}`}
            aria-label={`Shopping cart with ${totalItems} items`}
          >
            <FiShoppingBag className="nav-icon" />
            <span className="cart-pill-label">Cart</span>
            {totalItems > 0 && (
              <span className="cart-count-badge tabular-nums">{totalItems}</span>
            )}
            <span className={getTotalCartAmount() === 0 ? "" : "dot"} />
          </Link>

          {!token ? (
            <button
              type="button"
              className="navbar-signin-btn"
              onClick={() => setshowLogin(true)}
            >
              Sign In
            </button>
          ) : (
            <div className="navbar-profile">
              <button
                type="button"
                className="profile-trigger"
                aria-label="Account menu"
              >
                <span className="profile-avatar">
                  <FiUser />
                </span>
                <FiChevronDown className="profile-chevron" />
              </button>
              <ul className="nav-profile-dropdown">
                <li>
                  <Link to="/myorders" className="dropdown-item">
                    <FiPackage />
                    <span>My Orders</span>
                  </Link>
                </li>
                <li className="dropdown-divider" aria-hidden="true" />
                <li>
                  <button
                    type="button"
                    className="dropdown-item danger"
                    onClick={logOut}
                  >
                    <FiLogOut />
                    <span>Log Out</span>
                  </button>
                </li>
              </ul>
            </div>
          )}

          {showSectionLinks && (
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
            >
              {mobileOpen ? <FiX /> : <FiMenu />}
            </button>
          )}
        </div>
      </div>

      {showSectionLinks && mobileOpen && (
        <div className="mobile-drawer">
          <Link
            to="/"
            onClick={() => {
              setmenu("home");
              setMobileOpen(false);
            }}
            className={menu === "home" ? "active" : ""}
          >
            Home
          </Link>
          <a
            href="#explore-menu"
            onClick={() => {
              setmenu("menu");
              setMobileOpen(false);
            }}
            className={menu === "menu" ? "active" : ""}
          >
            Menu
          </a>
          <a
            href="#app-download"
            onClick={() => {
              setmenu("mobile app");
              setMobileOpen(false);
            }}
            className={menu === "mobile app" ? "active" : ""}
          >
            Mobile App
          </a>
          <a
            href="#footer"
            onClick={() => {
              setmenu("contact us");
              setMobileOpen(false);
            }}
            className={menu === "contact us" ? "active" : ""}
          >
            Contact Us
          </a>
        </div>
      )}
    </header>
  );
};

export default Navbar;
