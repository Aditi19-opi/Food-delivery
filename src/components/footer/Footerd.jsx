import React from "react";
import "./footer.css";
import { assets } from "../../assets/frontend_assets/assets";
import { Link } from "react-router-dom";
import { FiMail, FiPhone, FiMapPin } from "react-icons/fi";

const Footerd = () => {
  return (
    <footer className="footer" id="footer">
      <div className="footer-inner">
        <div className="footer-content">
          <div className="footer-content-left">
            <img src={assets.logo} alt="Tomato" className="footer-logo" />
            <p>
              Freshly prepared dishes crafted with seasonal ingredients and
              delivered straight from our kitchen to your doorstep with
              real-time order updates.
            </p>
            <div className="footer-social-icons">
              <Link to="/contact" aria-label="Facebook">
                <img src={assets.facebook_icon} alt="Facebook" />
              </Link>
              <Link to="/contact" aria-label="Twitter">
                <img src={assets.twitter_icon} alt="Twitter" />
              </Link>
              <Link to="/contact" aria-label="LinkedIn">
                <img src={assets.linkedin_icon} alt="LinkedIn" />
              </Link>
            </div>
          </div>

          <div className="footer-content-center">
            <h3>Explore</h3>
            <ul>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li>
                <Link to="/menu">Full Menu</Link>
              </li>
              <li>
                <Link to="/favorites">Saved Dishes</Link>
              </li>
              <li>
                <Link to="/cart">Your Basket</Link>
              </li>
              <li>
                <Link to="/myorders">Order History</Link>
              </li>
              <li>
                <Link to="/offers">Deals &amp; Offers</Link>
              </li>
              <li>
                <Link to="/contact">Contact Us</Link>
              </li>
            </ul>
          </div>

          <div className="footer-content-right">
            <h3>Get in Touch</h3>
            <ul>
              <li>
                <FiPhone />
                <span>+21-232-4678-876</span>
              </li>
              <li>
                <FiMail />
                <Link to="/contact">contact@tomato.com</Link>
              </li>
              <li>
                <FiMapPin />
                <span>Daily Kitchen Hours: 9:00 AM – 11:00 PM</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            Copyright 2024 © Tomato.com — All Rights Reserved
          </p>
          <p className="footer-note">Powered by Stripe Checkout</p>
        </div>
      </div>
    </footer>
  );
};

export default Footerd;
