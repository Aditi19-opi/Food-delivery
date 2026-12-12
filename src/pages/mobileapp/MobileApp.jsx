import React, { useState } from "react";
import "./mobileapp.css";
import { assets } from "../../assets/frontend_assets/assets";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiBell,
  FiCheck,
  FiHeart,
  FiMapPin,
  FiSmartphone,
  FiTag,
  FiTruck,
  FiZap,
} from "react-icons/fi";

const FEATURES = [
  {
    icon: <FiTruck />,
    title: "Live Courier Tracking",
    desc: "Follow every stage from kitchen plating to doorstep arrival with instant push milestones.",
  },
  {
    icon: <FiZap />,
    title: "One-Tap Reorder",
    desc: "Repeat your favorite Friday dinner or lunch bowl in two seconds without re-building your basket.",
  },
  {
    icon: <FiMapPin />,
    title: "Saved Delivery Drops",
    desc: "Switch effortlessly between home, studio, and office addresses with custom courier notes.",
  },
  {
    icon: <FiTag />,
    title: "App-Only Perks",
    desc: "Unlock seasonal promo drops like FREE12 and priority kitchen dispatch during peak dinner hours.",
  },
];

const MobileApp = () => {
  const [contactInput, setContactInput] = useState("");
  const [linkSent, setLinkSent] = useState(false);

  const handleSendLink = (e) => {
    e.preventDefault();
    if (!contactInput.trim()) return;
    setLinkSent(true);
    setContactInput("");
  };

  return (
    <div className="mobileapp-page">
      <section className="mobileapp-hero">
        <div className="mobileapp-hero-copy">
          <span className="mobileapp-pill">
            <FiSmartphone />
            <span>Tomato iOS &amp; Android Companion</span>
          </span>
          <h1>Order warm, track live, dine effortlessly</h1>
          <p>
            Take Tomato everywhere you eat. Sync your saved favorites, checkout
            with Stripe in seconds, and receive live kitchen-to-doorstep
            updates straight to your lock screen.
          </p>

          <div className="mobileapp-badges">
            <a
              href="#get-app-link"
              className="store-badge-link"
              aria-label="Download on Google Play"
            >
              <img src={assets.play_store} alt="Get it on Google Play" />
            </a>
            <a
              href="#get-app-link"
              className="store-badge-link"
              aria-label="Download on the App Store"
            >
              <img src={assets.app_store} alt="Download on the App Store" />
            </a>
          </div>

          <form
            id="get-app-link"
            className="mobileapp-link-form"
            onSubmit={handleSendLink}
          >
            <label htmlFor="app-link-input">
              Send a direct download link to your phone or inbox
            </label>
            <div className="mobileapp-input-row">
              <input
                id="app-link-input"
                type="text"
                value={contactInput}
                onChange={(e) => {
                  setContactInput(e.target.value);
                  if (linkSent) setLinkSent(false);
                }}
                placeholder="you@example.com or +1 (555) 234-5678"
                required
              />
              <button type="submit">Send App Link</button>
            </div>
            {linkSent && (
              <p className="mobileapp-sent-note" role="status">
                <FiCheck />
                <span>Download link queued! Check your device shortly.</span>
              </p>
            )}
          </form>
        </div>

        <div className="mobileapp-device-stage" aria-hidden="true">
          <div className="phone-mockup">
            <div className="phone-notch" />
            <div className="phone-screen">
              <div className="phone-top-bar">
                <span>Live Order</span>
                <span className="phone-live-dot">On Time</span>
              </div>

              <div className="phone-status-card">
                <div className="phone-status-icon">
                  <FiBell />
                </div>
                <div>
                  <strong>Out for Delivery</strong>
                  <p>Arriving in 14 mins • Courier Elena</p>
                </div>
              </div>

              <div className="phone-progress">
                <span className="done" />
                <span className="done" />
                <span className="active" />
              </div>

              <div className="phone-mini-favs">
                <div className="phone-mini-title">
                  <FiHeart />
                  <span>Quick Reorder</span>
                </div>
                <div className="phone-mini-item">
                  <span>Greek Salad</span>
                  <strong>$12</strong>
                </div>
                <div className="phone-mini-item">
                  <span>Peri Peri Rolls</span>
                  <strong>$15</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mobileapp-features">
        <div className="mobileapp-features-head">
          <span className="ui-section-eyebrow">Built For Hungry Evenings</span>
          <h2>Everything you love on web, faster on mobile</h2>
        </div>

        <div className="mobileapp-features-grid">
          {FEATURES.map((feat) => (
            <article className="mobileapp-feature-card" key={feat.title}>
              <div className="mobileapp-feature-icon">{feat.icon}</div>
              <h3>{feat.title}</h3>
              <p>{feat.desc}</p>
            </article>
          ))}
        </div>

        <div className="mobileapp-bottom-cta">
          <div>
            <h3>Ready to order right now?</h3>
            <p>
              Your favorites and basket stay synced across desktop and mobile.
            </p>
          </div>
          <Link to="/menu" className="ui-btn-primary">
            <span>Browse Live Menu</span>
            <FiArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default MobileApp;
