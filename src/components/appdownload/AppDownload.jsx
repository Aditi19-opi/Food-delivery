import React from "react";
import "./download.css";
import { assets } from "../../assets/frontend_assets/assets";
import { Reveal } from "../ui/Reveal";
import { FiSmartphone, FiZap, FiMapPin } from "react-icons/fi";

const AppDownload = () => {
  return (
    <Reveal>
      <section className="app-download" id="app-download">
        <div className="app-download-card">
          <div className="app-download-copy">
            <span className="app-download-eyebrow">
              <FiSmartphone /> Mobile Companion
            </span>
            <h2>Take Tomato everywhere you dine</h2>
            <p>
              Reorder your favorite dishes in seconds, save delivery
              addresses, and track kitchen prep to doorstep arrival from your
              phone.
            </p>
            <div className="app-download-features">
              <span>
                <FiZap /> One-tap reorders
              </span>
              <span>
                <FiMapPin /> Saved addresses
              </span>
            </div>
          </div>

          <div className="app-download-platforms">
            <img src={assets.play_store} alt="Get it on Google Play" />
            <img src={assets.app_store} alt="Download on the App Store" />
          </div>
        </div>
      </section>
    </Reveal>
  );
};

export default AppDownload;
