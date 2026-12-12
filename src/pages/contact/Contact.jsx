import React, { useState } from "react";
import "./contact.css";
import { Link } from "react-router-dom";
import {
  FiArrowRight,
  FiAward,
  FiCheckCircle,
  FiChevronDown,
  FiClock,
  FiHelpCircle,
  FiMail,
  FiMapPin,
  FiPackage,
  FiPhone,
  FiSend,
  FiTag,
  FiUsers,
} from "react-icons/fi";

const TOPICS = [
  {
    id: "Order Support",
    icon: <FiPackage />,
    title: "Order Support",
    hint: "Delivery updates or address tweaks",
  },
  {
    id: "Menu & Allergens",
    icon: <FiHelpCircle />,
    title: "Menu & Allergens",
    hint: "Ingredients & dietary prep",
  },
  {
    id: "Group Catering",
    icon: <FiUsers />,
    title: "Group Catering",
    hint: "Office lunches & events",
  },
  {
    id: "Chef Feedback",
    icon: <FiAward />,
    title: "Chef Feedback",
    hint: "Compliments & dish requests",
  },
];

const FAQS = [
  {
    tag: "Orders",
    q: "How do I track an order after Stripe checkout?",
    a: "Open My Orders from your account menu to see real-time status updates across Food Processing, Out for Delivery, and Delivered.",
  },
  {
    tag: "Promos",
    q: "Which promo codes are currently active?",
    a: "Apply code FREE12 inside Your Basket to deduct $10 from your order total, or check Deals & Offers for one-click meal combos.",
  },
  {
    tag: "Delivery",
    q: "Can I modify a delivery address after placing an order?",
    a: "Call our kitchen desk directly on +21-232-4678-876 within 5 minutes of placing your order and our dispatch team will update the courier route.",
  },
  {
    tag: "Orders",
    q: "Do you handle office lunches and group catering?",
    a: "Yes! Select Group Catering in the topic selector and share your headcount and preferred dishes so our kitchen lead can coordinate.",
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
  const [ticketId, setTicketId] = useState("");
  const [faqFilter, setFaqFilter] = useState("All");
  const [openFaq, setOpenFaq] = useState(0);

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "message" && value.length > 500) return;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const generated = `TM-${Math.floor(100000 + Math.random() * 900000)}`;
    setTicketId(generated);
  };

  const handleReset = () => {
    setForm({
      name: "",
      email: "",
      topic: "Order Support",
      orderId: "",
      message: "",
    });
    setTicketId("");
  };

  const visibleFaqs =
    faqFilter === "All" ? FAQS : FAQS.filter((f) => f.tag === faqFilter);

  return (
    <div className="contact-screen">
      <section className="contact-hero-banner">
        <div className="contact-hero-left">
          <span className="contact-live-badge">
            <span className="contact-live-dot" />
            Kitchen Support Online • 9:00 AM – 11:00 PM
          </span>
          <h1>We’re right here at the kitchen desk</h1>
          <p>
            Need a courier route update, allergen check, or catering quote?
            Connect with our hospitality &amp; dispatch team directly.
          </p>

          <div className="contact-hero-actions">
            <a href="tel:+212324678876" className="contact-hero-btn primary">
              <FiPhone />
              <span>Call +21-232-4678-876</span>
            </a>
            <a
              href="mailto:contact@tomato.com"
              className="contact-hero-btn secondary"
            >
              <FiMail />
              <span>contact@tomato.com</span>
            </a>
            <Link to="/myorders" className="contact-hero-btn secondary">
              <FiPackage />
              <span>Track Orders</span>
            </Link>
          </div>
        </div>

        <div className="contact-sla-grid">
          <div className="contact-sla-tile">
            <strong>&lt; 15 min</strong>
            <span>Live dispatch response</span>
          </div>
          <div className="contact-sla-tile">
            <strong>7 Days</strong>
            <span>Weekly kitchen hours</span>
          </div>
          <div className="contact-sla-tile">
            <strong>FREE12</strong>
            <span>Active $10 promo</span>
          </div>
        </div>
      </section>

      <div className="contact-workspace">
        <section className="contact-studio-card">
          {ticketId ? (
            <div className="contact-ticket-success">
              <div className="ticket-success-icon">
                <FiCheckCircle />
              </div>
              <span className="ticket-code-pill tabular-nums">
                Ticket {ticketId}
              </span>
              <h2>Your message is with our desk</h2>
              <p>
                Thanks, <strong>{form.name}</strong>. We’ve routed your{" "}
                <strong>{form.topic}</strong> note to our kitchen team and will
                follow up at <strong>{form.email}</strong>.
              </p>
              <div className="ticket-success-actions">
                <button
                  type="button"
                  className="ui-btn-primary"
                  onClick={handleReset}
                >
                  Submit Another Inquiry
                </button>
                <Link to="/menu" className="ticket-menu-link">
                  <span>Back to Menu</span>
                  <FiArrowRight />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="contact-studio-form">
              <div className="studio-header">
                <span className="ui-section-eyebrow">Inquiry Studio</span>
                <h2>Start a conversation</h2>
                <p>Select a topic below so your message reaches the right lead.</p>
              </div>

              <div className="topic-tiles-grid" role="radiogroup" aria-label="Inquiry topic">
                {TOPICS.map((item) => {
                  const selected = form.topic === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`topic-tile ${selected ? "is-selected" : ""}`}
                      onClick={() =>
                        setForm((prev) => ({ ...prev, topic: item.id }))
                      }
                    >
                      <span className="topic-tile-icon">{item.icon}</span>
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.hint}</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="studio-fields-row">
                <label className="studio-field">
                  <span>Full Name</span>
                  <input
                    required
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Alex Morgan"
                  />
                </label>

                <label className="studio-field">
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

              <label className="studio-field">
                <span>Order Reference (Optional)</span>
                <input
                  type="text"
                  name="orderId"
                  value={form.orderId}
                  onChange={handleChange}
                  placeholder="e.g. #8F3A1C (helps us pull your ticket faster)"
                />
              </label>

              <label className="studio-field">
                <div className="field-label-split">
                  <span>Message Details</span>
                  <small className="tabular-nums">
                    {form.message.length} / 500
                  </small>
                </div>
                <textarea
                  required
                  rows={5}
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how our kitchen or courier team can help..."
                />
              </label>

              <button type="submit" className="studio-submit-btn">
                <FiSend />
                <span>Send to {form.topic}</span>
              </button>
            </form>
          )}
        </section>

        <aside className="contact-side-column">
          <div className="kitchen-hub-card">
            <div className="kitchen-hub-head">
              <span className="hub-icon">
                <FiMapPin />
              </span>
              <div>
                <span className="hub-eyebrow">Flagship Kitchen</span>
                <h3>221 Culinary Ave, Suite 4</h3>
              </div>
            </div>

            <div className="kitchen-hub-rows">
              <div className="hub-row">
                <FiClock />
                <div>
                  <strong>Operating Hours</strong>
                  <span>Daily • 9:00 AM – 11:00 PM</span>
                </div>
              </div>
              <div className="hub-row">
                <FiTag />
                <div>
                  <strong>Active Kitchen Promo</strong>
                  <span>
                    Code <code>FREE12</code> • $10 off in basket
                  </span>
                </div>
              </div>
            </div>

            <Link to="/offers" className="hub-offers-link">
              <span>View Active Deals &amp; Combos</span>
              <FiArrowRight />
            </Link>
          </div>

          <section className="contact-faq-drawer" aria-label="Quick answers">
            <div className="faq-drawer-head">
              <h2>Quick Answers</h2>
              <div className="faq-filter-pills">
                {["All", "Orders", "Promos", "Delivery"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    className={faqFilter === tag ? "active" : ""}
                    onClick={() => {
                      setFaqFilter(tag);
                      setOpenFaq(0);
                    }}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            <div className="faq-drawer-list">
              {visibleFaqs.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    className={`faq-drawer-item ${isOpen ? "is-open" : ""}`}
                    key={item.q}
                  >
                    <button
                      type="button"
                      className="faq-drawer-q"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                    >
                      <span className="faq-tag">{item.tag}</span>
                      <span className="faq-q-text">{item.q}</span>
                      <FiChevronDown />
                    </button>
                    {isOpen && <p className="faq-drawer-a">{item.a}</p>}
                  </div>
                );
              })}
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
};

export default Contact;
