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

const NAV_LINKS = [
  { to: "/", label: "Home", match: (p) => p === "/" },
  {
    to: "/menu",
    label: "Menu",
    match: (p) => p.startsWith("/menu") || p.startsWith("/dish"),
  },
  {
    to: "/mobile-app",
    label: "Mobile App",
    match: (p) => p === "/mobile-app",
  },
  {
    to: "/contact",
    label: "Contact Us",
    match: (p) => p === "/contact",
  },
];

const Navbar = ({ setshowLogin }) => {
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
  const isCheckoutFlow = ["/cart", "/order"].includes(location.pathname);

  const handleSearchJump = () => {
    setMobileOpen(false);
    const hasMenuOnPage =
      location.pathname === "/" || location.pathname.startsWith("/menu");
    if (!hasMenuOnPage) {
      navigate("/menu");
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
            onClick={() => setMobileOpen(false)}
          >
            <img src={assets.logo} alt="Tomato" className="logo" />
            <span className="brand-live-pill" aria-hidden="true">
              <span className="brand-live-dot" />
              Fresh Kitchen
            </span>
          </Link>
        </div>

        <nav aria-label="Primary" className="navbar-center">
          {!isCheckoutFlow && (
            <ul className="navbar-menu">
              {NAV_LINKS.map((item) => {
                const active = item.match(location.pathname);
                return (
                  <li key={item.to}>
                    <Link
                      to={item.to}
                      className={`nav-link ${active ? "active" : ""}`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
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

          <Link
            to="/favorites"
            className={`navbar-icon-btn navbar-fav-btn ${
              savedCount > 0 ? "has-saved" : ""
            } ${location.pathname === "/favorites" ? "is-current" : ""}`}
            aria-label={`Saved dishes (${savedCount})`}
            title="Saved dishes"
            onClick={() => setMobileOpen(false)}
          >
            <FiHeart />
            {savedCount > 0 && (
              <span className="icon-mini-badge tabular-nums">{savedCount}</span>
            )}
          </Link>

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
                <li>
                  <Link to="/favorites" className="dropdown-item">
                    <FiHeart />
                    <span>Saved Dishes</span>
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

          {!isCheckoutFlow && (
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

      {!isCheckoutFlow && mobileOpen && (
        <div className="mobile-drawer">
          {NAV_LINKS.map((item) => {
            const active = item.match(location.pathname);
            return (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={active ? "active" : ""}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            to="/favorites"
            onClick={() => setMobileOpen(false)}
            className={location.pathname === "/favorites" ? "active" : ""}
          >
            Saved Dishes ({savedCount})
          </Link>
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
