import React, { useState } from "react";
import "./contact.css";
import {
  FiCheckCircle,
  FiChevronDown,
  FiClock,
  FiMail,
  FiMapPin,
  FiMessageSquare,
  FiPhone,
  FiSend,
} from "react-icons/fi";

const FAQS = [
  {
    q: "How do I track an order after Stripe checkout?",
    a: "Open My Orders from your account menu to see real-time status updates across Food Processing, Out for Delivery, and Delivered.",
  },
  {
    q: "Which promo codes are currently active?",
    a: "Apply code FREE12 inside Your Basket to unlock $10 off your order total before proceeding to delivery checkout.",
  },
  {
    q: "Can I modify a delivery address after placing an order?",
    a: "Call our kitchen desk directly on +21-232-4678-876 within 5 minutes of placing your order and our dispatch team will update the courier route.",
  },
  {
    q: "Do you handle office lunches and group catering?",
    a: "Yes! Choose Group & Catering in the inquiry form and share your headcount and preferred dishes so our kitchen lead can coordinate.",
  },
];

const Contact = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    topic: "Order Support",
    orderId: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      topic: "Order Support",
      orderId: "",
      message: "",
    });
    setSubmitted(false);
  };

  return (
    <div className="contact-page">
      <div className="ui-page-hero">
        <div>
          <span className="ui-section-eyebrow">Support &amp; Kitchen Desk</span>
          <h1>Contact Us</h1>
          <p>
            Questions about an active order, catering inquiries, or feedback for
            our chefs? Reach our kitchen support team directly.
          </p>
        </div>
      </div>

      <div className="contact-layout">
        <div className="contact-info-col">
          <div className="contact-cards-grid">
            <div className="contact-info-card">
              <div className="contact-card-icon">
                <FiPhone />
              </div>
              <h3>Kitchen Dispatch</h3>
              <p>+21-232-4678-876</p>
              <span>Fastest for live delivery changes</span>
            </div>

            <div className="contact-info-card">
              <div className="contact-card-icon">
                <FiMail />
              </div>
              <h3>Email Support</h3>
              <p>contact@tomato.com</p>
              <span>Typical reply within 2 hours</span>
            </div>

            <div className="contact-info-card">
              <div className="contact-card-icon">
                <FiClock />
              </div>
              <h3>Daily Kitchen Hours</h3>
              <p>9:00 AM – 11:00 PM</p>
              <span>Open 7 days a week</span>
            </div>

            <div className="contact-info-card">
              <div className="contact-card-icon">
                <FiMapPin />
              </div>
              <h3>Central Kitchen</h3>
              <p>221 Culinary Ave, Suite 4</p>
              <span>Freshly plated &amp; dispatched warm</span>
            </div>
          </div>

          <section className="contact-faq-card" aria-label="Frequently asked questions">
            <h2>Quick Answers</h2>
            <div className="faq-list">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div className={`faq-item ${isOpen ? "is-open" : ""}`} key={item.q}>
                    <button
                      type="button"
                      className="faq-question"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span>{item.q}</span>
                      <FiChevronDown />
                    </button>
                    {isOpen && <p className="faq-answer">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        <section className="contact-form-card">
          {submitted ? (
            <div className="contact-success-state">
              <div className="contact-success-icon">
                <FiCheckCircle />
              </div>
              <h2>Message Received</h2>
              <p>
                Thanks, <strong>{form.name}</strong>. Our support desk has logged
                your <strong>{form.topic}</strong> inquiry and will reply to{" "}
                <strong>{form.email}</strong> shortly.
              </p>
              <button
                type="button"
                className="ui-btn-primary"
                onClick={handleReset}
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-form">
              <div className="contact-form-head">
                <div className="contact-card-icon">
                  <FiMessageSquare />
                </div>
                <div>
                  <h2>Send a Message</h2>
                  <p>We read every note from our guests.</p>
                </div>
              </div>

              <div className="contact-field-row">
                <label className="contact-field">
                  <span>Your Name</span>
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                  />
                </label>

                <label className="contact-field">
                  <span>Email Address</span>
                  <input
                    required
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="alex@example.com"
                  />
                </label>
              </div>

              <div className="contact-field-row">
                <label className="contact-field">
                  <span>Topic</span>
                  <select
                    name="topic"
                    value={form.topic}
                    onChange={handleChange}
                  >
                    <option value="Order Support">Order Support</option>
                    <option value="Menu & Allergens">Menu &amp; Allergens</option>
                    <option value="Group & Catering">Group &amp; Catering</option>
                    <option value="Chef Feedback">Chef Feedback</option>
                  </select>
                </label>

                <label className="contact-field">
                  <span>Order # (Optional)</span>
                  <input
                    type="text"
                    name="orderId"
                    value={form.orderId}
                    onChange={handleChange}
                    placeholder="e.g. #8F3A1C"
                  />
                </label>
              </div>

              <label className="contact-field">
                <span>How can we help?</span>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share details about your order, dietary question, or event..."
                />
              </label>

              <button type="submit" className="contact-submit-btn">
                <FiSend />
                <span>Submit Inquiry</span>
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
};

export default Contact;
