import React, { useContext, useEffect, useState } from "react";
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
  FiHeart,
} from "react-icons/fi";

const Navbar = ({ setshowLogin }) => {
  const [menu, setmenu] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const {
    getTotalCartAmount,
    cartItem,
    token,
    settoken,
    favorites,
    triggerSearchFocus,
  } = useContext(StoreContext);

  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 18);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const totalItems = Object.values(cartItem || {}).reduce(
    (sum, qty) => sum + (qty > 0 ? qty : 0),
    0
  );
  const subtotal = getTotalCartAmount();
  const hasItems = subtotal > 0 || totalItems > 0;
  const savedCount = favorites?.length || 0;
  const showSectionLinks = !["/cart", "/order"].includes(location.pathname);

  const handleSearchJump = () => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => triggerSearchFocus(), 120);
    } else {
      triggerSearchFocus();
    }
  };

  const logOut = () => {
    localStorage.removeItem("token");
    settoken("");
    setMobileOpen(false);
    navigate("/");
  };

  return (
    <header className={`navbar-shell ${scrolled ? "is-scrolled" : ""}`}>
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
            <span className="brand-live-pill" aria-hidden="true">
              <span className="brand-live-dot" />
              Fresh Kitchen
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="navbar-center">
          {showSectionLinks && (
            <ul className="navbar-menu">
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
            </ul>
          )}
        </nav>

        <div className="navbar-right">
          <button
            type="button"
            className="navbar-icon-btn"
            onClick={handleSearchJump}
            aria-label="Search dishes"
            title="Search menu"
          >
            <FiSearch />
          </button>

          <button
            type="button"
            className={`navbar-icon-btn navbar-fav-btn ${
              savedCount > 0 ? "has-saved" : ""
            }`}
            onClick={handleSearchJump}
            aria-label={`Saved dishes (${savedCount})`}
            title="View menu & saved dishes"
          >
            <FiHeart />
            {savedCount > 0 && (
              <span className="icon-mini-badge tabular-nums">{savedCount}</span>
            )}
          </button>

          <Link
            to="/cart"
            className={`navbar-cart-pill ${hasItems ? "has-items" : ""}`}
            aria-label={`Shopping cart with ${totalItems} items`}
          >
            <FiShoppingBag className="nav-icon" />
            <span className="cart-pill-label">
              {hasItems ? `$${subtotal}` : "Basket"}
            </span>
            {totalItems > 0 && (
              <span className="cart-count-badge tabular-nums">{totalItems}</span>
            )}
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
                <span className="profile-label">Account</span>
                <FiChevronDown className="profile-chevron" />
              </button>
              <ul className="nav-profile-dropdown">
                <li className="dropdown-header">Signed in</li>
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
            Explore Menu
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
          <button
            type="button"
            className="mobile-drawer-search"
            onClick={handleSearchJump}
          >
            <FiSearch />
            <span>Search Kitchen Menu</span>
          </button>
        </div>
      )}
    </header>
  );
};

export default Navbar;
