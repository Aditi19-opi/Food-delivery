import React, { useContext } from "react";
import "./header.css";
import { assets, menu_list } from "../../assets/frontend_assets/assets";
import { StoreContext } from "../context/StoreContext";
import { FiArrowRight, FiClock, FiStar, FiLayers } from "react-icons/fi";
import { Link } from "react-router-dom";

const Header = () => {
  const { food_list } = useContext(StoreContext);

  return (
    <section className="hero-section">
      <div
        className="header"
        style={{ backgroundImage: `url(${assets.header_img})` }}
      >
        <div className="header-scrim" aria-hidden="true" />
        <div className="header-contents">
          <span className="header-badge">
            <FiClock /> Freshly Prepared • Delivered Warm
          </span>
          <h2>Crafted meals, delivered straight to your table</h2>
          <p>
            Explore chef-prepared salads, handmade rolls, artisanal pasta, and
            comforting classics cooked fresh to order.
          </p>
          <div className="header-actions">
            <Link to="/menu" className="header-cta-primary">
              <span>Explore Menu</span>
              <FiArrowRight />
            </Link>
            <Link to="/offers" className="header-cta-secondary">
              Deals &amp; Offers
            </Link>
          </div>
        </div>
      </div>

      <div className="hero-highlights" aria-label="Kitchen highlights">
        <div className="highlight-card">
          <div className="highlight-icon">
            <FiStar />
          </div>
          <div>
            <p className="highlight-value tabular-nums">
              {food_list.length > 0 ? `${food_list.length} Dishes` : "Curated Menu"}
            </p>
            <p className="highlight-label">Freshly plated kitchen selections</p>
          </div>
        </div>

        <div className="highlight-card">
          <div className="highlight-icon">
            <FiLayers />
          </div>
          <div>
            <p className="highlight-value tabular-nums">
              {menu_list.length} Categories
            </p>
            <p className="highlight-label">From crisp salads to hot noodles</p>
          </div>
        </div>

        <div className="highlight-card">
          <div className="highlight-icon">
            <FiClock />
          </div>
          <div>
            <p className="highlight-value">Stripe Checkout</p>
            <p className="highlight-label">Secure online payment & live status</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Header;
