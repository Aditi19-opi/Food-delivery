import React, { useState } from "react";
import "./settings.css";
import { toast } from "react-toastify";

const SETTINGS_STORAGE_KEY = "tomato_admin_settings";

const DEFAULT_SETTINGS = {
  kitchenName: "Tomato Fresh Kitchen",
  supportEmail: "contact@tomato.com",
  supportPhone: "+21-232-4678-876",
  openingHours: "9:00 AM – 11:00 PM",
  deliveryFee: "29",
  freeDeliveryThreshold: "120",
  prepEstimateMins: "20",
  activePromoCode: "FREE12",
  acceptingOrders: true,
  soundNotifications: true,
  autoConfirmOrders: false,
};

const readStoredSettings = () => {
  try {
    const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
    if (!raw) return DEFAULT_SETTINGS;
    return { ...DEFAULT_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SETTINGS;
  }
};

const Settings = () => {
  const [settings, setSettings] = useState(readStoredSettings);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSave = (e) => {
    e.preventDefault();
    try {
      localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(settings));
      toast.success("Kitchen settings saved");
    } catch {
      toast.error("Could not save settings locally");
    }
  };

  const handleReset = () => {
    setSettings(DEFAULT_SETTINGS);
    try {
      localStorage.setItem(
        SETTINGS_STORAGE_KEY,
        JSON.stringify(DEFAULT_SETTINGS)
      );
    } catch {
      // ignore storage errors
    }
    toast.info("Restored default settings");
  };

  return (
    <div className="settings-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Console Configuration</span>
          <h1>Kitchen Settings</h1>
          <p>
            Configure storefront kitchen profile, delivery defaults, and order
            dispatch preferences.
          </p>
        </div>
      </div>

      <form onSubmit={handleSave} className="settings-layout">
        <section className="settings-card">
          <h2>Storefront Profile</h2>
          <p className="settings-card-desc">
            Contact details and operating hours shown across customer support
            surfaces.
          </p>

          <div className="settings-grid">
            <label className="settings-field">
              <span>Kitchen Display Name</span>
              <input
                type="text"
                name="kitchenName"
                value={settings.kitchenName}
                onChange={handleChange}
                required
              />
            </label>

            <label className="settings-field">
              <span>Support Email</span>
              <input
                type="email"
                name="supportEmail"
                value={settings.supportEmail}
                onChange={handleChange}
                required
              />
            </label>

            <label className="settings-field">
              <span>Dispatch Phone</span>
              <input
                type="text"
                name="supportPhone"
                value={settings.supportPhone}
                onChange={handleChange}
                required
              />
            </label>

            <label className="settings-field">
              <span>Daily Operating Hours</span>
              <input
                type="text"
                name="openingHours"
                value={settings.openingHours}
                onChange={handleChange}
                required
              />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <h2>Delivery &amp; Checkout Defaults</h2>
          <p className="settings-card-desc">
            Standard delivery pricing, preparation estimates, and active promo
            configuration.
          </p>

          <div className="settings-grid">
            <label className="settings-field">
              <span>Standard Delivery Fee ($)</span>
              <input
                type="number"
                min="0"
                name="deliveryFee"
                value={settings.deliveryFee}
                onChange={handleChange}
                required
              />
            </label>

            <label className="settings-field">
              <span>Free Delivery Threshold ($)</span>
              <input
                type="number"
                min="0"
                name="freeDeliveryThreshold"
                value={settings.freeDeliveryThreshold}
                onChange={handleChange}
                required
              />
            </label>

            <label className="settings-field">
              <span>Avg. Kitchen Prep (mins)</span>
              <input
                type="number"
                min="5"
                name="prepEstimateMins"
                value={settings.prepEstimateMins}
                onChange={handleChange}
                required
              />
            </label>

            <label className="settings-field">
              <span>Active Promo Code</span>
              <input
                type="text"
                name="activePromoCode"
                value={settings.activePromoCode}
                onChange={handleChange}
              />
            </label>
          </div>
        </section>

        <section className="settings-card">
          <h2>Dispatch Preferences</h2>
          <p className="settings-card-desc">
            Control live ordering availability and kitchen console alerts.
          </p>

          <div className="settings-toggles">
            <label className="settings-toggle-row">
              <div>
                <strong>Accepting Live Orders</strong>
                <span>Allow customers to complete Stripe checkouts</span>
              </div>
              <input
                type="checkbox"
                name="acceptingOrders"
                checked={settings.acceptingOrders}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Console Sound Alerts</strong>
                <span>Play an alert tone when a new order arrives</span>
              </div>
              <input
                type="checkbox"
                name="soundNotifications"
                checked={settings.soundNotifications}
                onChange={handleChange}
              />
            </label>

            <label className="settings-toggle-row">
              <div>
                <strong>Auto-Confirm Paid Orders</strong>
                <span>Move verified payments straight to kitchen prep</span>
              </div>
              <input
                type="checkbox"
                name="autoConfirmOrders"
                checked={settings.autoConfirmOrders}
                onChange={handleChange}
              />
            </label>
          </div>
        </section>

        <div className="settings-actions">
          <button
            type="button"
            className="settings-reset-btn"
            onClick={handleReset}
          >
            Reset Defaults
          </button>
          <button type="submit" className="settings-save-btn">
            Save Configuration
          </button>
        </div>
      </form>
    </div>
  );
};

export default Settings;
